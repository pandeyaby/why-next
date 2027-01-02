// Start page and lab finder (learn/finder.js, boot in ext/viewer_app.js): welcome first, age + subject -> labs with a reason,
// one tap into the lab, lesson-first order once a topic is picked, "continue" never overwritten. Run: node tests/finder.e2e.cjs
// WN_ROOT=<checkout> runs the same checks against another build (used to show the bug-fix tests fail on the old one).
const path = require('path'), assert = require('assert'), http = require('http'), fs = require('fs');
const { chromium, devices } = require('playwright');
const AXE = require.resolve('axe-core/axe.min.js'), ROOT = path.resolve(process.env.WN_ROOT || path.resolve(__dirname, '..'));
let failures = 0;
async function test(name, fn) { try { await fn(); console.log('ok  ', name) } catch (e) { failures++; console.log('FAIL', name, '\n     ', e.message.split('\n').slice(0, 10).join('\n      ')) } }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.statusCode = 404; return s.end() } s.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s) });
const SCREENS = [['desktop', { viewport: { width: 1280, height: 900 } }], ['iPhone 13', devices['iPhone 13']]];

(async () => {
  await new Promise(r => server.listen(0, r)); const BASE = `http://127.0.0.1:${server.address().port}/out/viewer.html`;
  const browser = await chromium.launch();
  const openPage = async (opts, hash = '', seed = null) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' }), p = await ctx.newPage(), errors = []; p.setDefaultTimeout(15000);
    if (seed) await ctx.addInitScript(s => { for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k]) }, seed);
    p.on('pageerror', e => errors.push(e.message)); await p.goto(BASE + '?seed=3' + hash); await p.waitForSelector('#learn .lhead'); return { ctx, p, errors };
  };
  const topOf = (p, sel) => p.evaluate(s => Math.round(document.querySelector(s).getBoundingClientRect().top), sel);
  /* Notes where the lesson title is on every frame. Looking once is not enough: a late scroll can move a title that was in place a moment ago. */
  const watchTitle = p => p.evaluate(() => {
    const seen = window.__title = { path: [], still: 0 };
    const look = () => { const h = document.querySelector('#dcard h2'), y = h && Math.round(h.getBoundingClientRect().top); if (y === seen.path.at(-1)) seen.still++; else { seen.path.push(y); seen.still = 0 } requestAnimationFrame(look) }; look();
  });
  /* Waits until the lesson has loaded in full and the title has not moved for 60 frames and half a second, then checks that it is at the top.
     On a phone the button to the lab must be in full view too, with nothing on top of it. */
  const titleStays = async (p, vp) => {
    await p.waitForFunction(() => window.WN_WARM && document.querySelector('#learn .ux-lab, #dcard .ux-lab') && !/Loading (the lesson|the lab|details)/.test(document.getElementById('dcard').innerText + document.getElementById('learn').innerText));
    await p.evaluate(() => { window.__title.still = 0 }); await p.waitForTimeout(500); await p.waitForFunction(() => window.__title.still > 60);
    const { y, path, jump } = await p.evaluate(() => { const r = document.querySelector('.ux-lab').getBoundingClientRect(), hit = y => document.elementFromPoint(r.x + r.width / 2, y)?.className || '';
      return { y: document.querySelector('#dcard h2').getBoundingClientRect().top, path: __title.path, jump: { top: r.top, height: r.height, clear: [r.top + 3, r.bottom - 3].every(v => hit(v).includes('ux-lab')) } } });
    assert.ok(y > -5 && y < 200, `the title ended at y=${Math.round(y)}; it went ${path.join(' -> ')}`);
    if (vp !== 'desktop') assert.ok(jump.top > y && jump.clear && jump.height >= 44, 'Jump to the lab is not in full view: ' + JSON.stringify(jump));
  };

  for (const [vp, opts] of SCREENS) {
    await test(`${vp}: a first visit starts at the welcome question, not in the middle of a lesson`, async () => {
      const { ctx, p } = await openPage(opts); await p.waitForSelector('.ux-welcome'); await p.waitForFunction('window.WN_WARM');
      const y = await topOf(p, '.ux-welcome'); assert.ok(y >= 0 && y < 200, 'welcome is at y=' + y); await ctx.close();
    });
    await test(`${vp}: reopening the viewer keeps "continue where you left off"`, async () => {
      const first = await openPage(opts), id = await first.p.evaluate(() => DATA.nodes.filter(n => LEARN.has(n.id))[200].id);
      const { ctx, p } = await openPage(opts, '', { wn_last: JSON.stringify({ id, t: 1 }), wn_onboard: '"done"' });
      await p.waitForSelector('.ux-resume'); await p.waitForFunction('window.WN_WARM');
      assert.strictEqual(await p.evaluate(() => UX.last().id), id); assert.strictEqual(await p.getAttribute('.ux-resume [data-ux-go]', 'data-ux-go'), id);
      await first.ctx.close(); await ctx.close();
    });
    await test(`${vp}: picking a topic from the list shows its lesson at the top`, async () => {
      const { ctx, p } = await openPage(opts); if (vp !== 'desktop') await p.click('#sheetBtn'); await watchTitle(p);
      await p.click('#list .item >> nth=6'); await titleStays(p, vp); await ctx.close();
    });
    await test(`${vp}: a link to a topic opens with its title at the top`, async () => {
      const { ctx, p } = await openPage(opts, '#t=mt_x68PoRveI0'); await watchTitle(p); await titleStays(p, vp); await ctx.close();
    });
    await test(`${vp}: the title stays at the top when the lesson arrives late, and after the screen gets wider and narrow again`, async () => {
      const { ctx, p } = await openPage(opts); await p.waitForFunction('window.WN_WARM'); await watchTitle(p);
      /* the longest title, in a lesson with a lab, as if its file had not loaded yet; the page then redraws it the way a slow connection would */
      const id = await p.evaluate(() => Object.keys(LEARN.L).filter(i => LEARN.L[i].lab && N.has(i)).sort((a, b) => N.get(b).n.length - N.get(a).n.length)[0]);
      await p.evaluate(id => { const real = LEARN.L[id], load = WN.lbload; LEARN.L[id] = { ...real, _lz: 1 }; WN.lbload = () => new Promise(r => { window.__arrive = () => { LEARN.L[id] = real; WN.lbload = load; r() } }); select(id, true) }, id);
      await p.waitForSelector('#lzwait'); assert.strictEqual(await p.$('.ux-lab'), null); await p.evaluate(() => __arrive()); await titleStays(p, vp);
      if (vp !== 'desktop') { const { width, height } = opts.viewport; await p.setViewportSize({ width: 900, height: width }); await p.waitForFunction(() => document.querySelector('#learn .lhead > .ux-lab')); await p.setViewportSize({ width, height }); await p.waitForFunction(() => document.querySelector('#dcard h2 + .ux-lab')) }
      assert.strictEqual(await p.$$eval('.ux-lab', b => b.length), 1); await p.click('.ux-lab'); assert.ok(await p.evaluate(() => document.getElementById('lbox').contains(document.activeElement)), 'the button goes to the lab'); await ctx.close();
    });
    await test(`${vp}: the button to the lab keeps its focus when the topic's details arrive late`, async () => {
      const { ctx, p } = await openPage(opts); await p.waitForFunction('window.WN_WARM');
      await p.evaluate(() => { const has = WN.has, load = WN.load; WN.has = () => false; WN.load = () => new Promise(r => { window.__arrive = () => { WN.has = has; WN.load = load; load(needFor(sel)).then(r) } });
        select(DATA.nodes.find(n => n.id !== sel && FINDER.hasLab(n.id) && !LEARN.L[n.id]._lz).id, true) });
      await p.waitForSelector('.ux-lab'); assert.match(await p.textContent('#dtree'), /Loading/); await p.focus('.ux-lab'); await p.evaluate(() => { window.__drawn = document.getElementById('dopens') || document.querySelector('#dcard .teach'); __arrive() });
      await p.waitForFunction(() => !__drawn.isConnected); assert.ok(await p.evaluate(() => document.activeElement.classList.contains('ux-lab')), 'focus was lost when the details were drawn'); await ctx.close();
    });
  }
  await test('a long prerequisite chain stays inside its card, clear of what comes next', async () => {
    const { ctx, p } = await openPage(SCREENS[0][1]); await p.waitForFunction('window.WN_WARM');
    /* a skipped card keeps the height of the lesson before, so open a short chain first; two frames let the browser settle on a size */
    for (const id of ['mt_yYs2sYPwjl', 'mt_x68PoRveI0']) { await p.evaluate(id => select(id, true), id); await p.waitForSelector('#dtree .tree'); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))) }
    const over = await p.evaluate(() => { const t = document.getElementById('dtree'); return Math.round(t.getBoundingClientRect().bottom - t.closest('.card').getBoundingClientRect().bottom) });
    assert.ok(over <= 0, `the chain runs ${over}px past its card`); await ctx.close();
  });
  if (process.env.WN_ROOT) { await browser.close(); server.close(); process.exit(failures ? 1 : 0) }

  for (const [vp, opts] of SCREENS) {
    const { ctx, p, errors } = await openPage(opts, '#age=5-7');
    await test(`${vp}: #age= opens the finder on that age, with labs that start in it and say what they lead to`, async () => {
      assert.ok(await topOf(p, '#finder') < 100); assert.strictEqual(await p.getAttribute('[data-age="5-7"]', 'aria-pressed'), 'true'); assert.strictEqual(await p.$('.ux-welcome'), null);
      const cards = await p.$$eval('.fd-card', cs => cs.map(c => { const n = N.get(c.dataset.lab), g = FINDER.AGES.find(x => x.id === '5-7'); return { ok: n.a[0] >= g.from && n.a[0] <= g.to, lab: FINDER.hasLab(n.id), why: !!c.querySelector('.fd-why'), next: (POST.get(n.id) || []).length } }));
      assert.ok(cards.length >= 3); for (const c of cards) assert.ok(c.ok && c.lab && (c.why || !c.next), JSON.stringify(c));
    });
    await test(`${vp}: a subject narrows the labs, "show more" adds some and moves focus to the first new one`, async () => {
      await p.click('[data-subject=science]'); assert.ok(await p.$$eval('.fd-card', cs => cs.every(c => N.get(c.dataset.lab).s === 'Science')));
      const n = await p.$$eval('.fd-card', c => c.length); await p.click('[data-more]'); const m = await p.$$eval('.fd-card', c => c.length); assert.ok(m > n);
      assert.strictEqual(await p.evaluate(() => [...document.querySelectorAll('.fd-card')].indexOf(document.activeElement)), n);
    });
    await test(`${vp}: finder targets are 44px, nothing overflows, axe is clean in both looks`, async () => {
      assert.deepStrictEqual(await p.$$eval('#finder button, #ageSel, #homeBtn', es => es.filter(e => { const r = e.getBoundingClientRect(); return r.height && r.height < 43.5 }).map(e => e.textContent.slice(0, 20))), []);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)); await p.addScriptTag({ path: AXE });
      for (let k = 0; k < 2; k++) { const r = await p.evaluate(() => axe.run('#finder, #detail, #side', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }));
        assert.deepStrictEqual(r.violations.map(v => v.id + ': ' + v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(', ')), []); await p.evaluate(() => document.getElementById('themeBtn').click()) }
    });
    await test(`${vp}: a card opens its lesson on the lab, and the lesson says why it matters`, async () => {
      const id = await p.getAttribute('.fd-card >> nth=0', 'data-lab'); await p.click('.fd-card >> nth=0'); await p.waitForSelector('#lbox .vis');
      await p.waitForFunction(() => { const r = document.getElementById('lbox').getBoundingClientRect(); return r.top > -40 && r.top < innerHeight / 3 && document.getElementById('lbox').contains(document.activeElement) });
      assert.strictEqual(await p.evaluate(() => decodeURIComponent(location.hash.slice(3))), id); assert.strictEqual(await p.evaluate(() => UX.last().id), id);
      const want = await p.evaluate(id => FINDER.unlocks(id).slice(0, 2).map(e => e.t), id);
      assert.deepStrictEqual(await p.$$eval('#dopens li [data-id]', b => b.map(x => x.dataset.id)), want); if (want.length) await p.waitForSelector('#dopens li .why');
    });
    await test(`${vp}: scrolling away while the lab settles is not undone`, async () => {
      await p.evaluate(() => { const c = DATA.nodes.find(n => n.id !== sel && FINDER.hasLab(n.id)); select(c.id, true); UX.landOnLab(c.id) }); await p.waitForSelector('#lbox .vis');
      await p.evaluate(() => { dispatchEvent(new WheelEvent('wheel')); document.getElementById('main').scrollTop = 0; scrollTo(0, 0) }); await p.waitForTimeout(400); assert.ok(await topOf(p, '#dcard') > -5);
      /* and a scroll straight after picking, before the phone's delayed "show the heading" step, also wins */
      const moves = await p.evaluate(async () => { const c = DATA.nodes.filter(n => n.id !== sel && FINDER.hasLab(n.id))[5], own = window.scrollBy; let n = 0; select(c.id, true); UX.landOnLab(c.id);
        await new Promise(r => setTimeout(r, 30)); dispatchEvent(new WheelEvent('wheel')); document.getElementById('main').scrollTop = 0; scrollTo(0, 0); window.scrollBy = (...a) => { n++; own.apply(window, a) };
        await new Promise(r => setTimeout(r, 400)); window.scrollBy = own; return n });
      assert.strictEqual(moves, 0, 'the page moved after the learner scrolled');
    });
    await test(`${vp}: "Find a lab" goes back to the start page with the finder in view`, async () => {
      if (vp !== 'desktop') await p.click('#sheetBtn'); await p.click('#homeBtn');
      await p.waitForFunction(() => { const y = document.getElementById('finder').getBoundingClientRect().top; return y > -30 && y < 200 }); assert.strictEqual(await p.evaluate(() => location.hash), '');
      if (vp !== 'desktop') assert.deepStrictEqual([await p.textContent('#sheetBtn'), await p.getAttribute('#sheetBtn', 'aria-expanded')], ['All topics', 'false']);
    });
    await test(`${vp}: the age filter narrows the topic list and its empty state clears it`, async () => {
      if (vp !== 'desktop') await p.click('#sheetBtn'); const g = await p.evaluate(() => FINDER.AGES[0]); await p.selectOption('#ageSel', g.id);
      assert.ok(await p.$$eval('#list .item', (is, g) => is.length > 0 && is.every(i => { const a = N.get(i.dataset.id).a[0]; return a >= g.from && a <= g.to }), g));
      await p.fill('#q', 'calculus'); await p.waitForSelector('[data-allages]'); await p.click('[data-allages]'); assert.strictEqual(await p.$eval('#ageSel', s => s.value), ''); assert.ok(await p.$('#list .item'));
    });
    await test(`${vp}: no page errors`, async () => assert.deepStrictEqual(errors, [])); await ctx.close();
  }

  await test('an unknown age, a broken link or an unknown topic falls back to the start page', async () => {
    for (const h of ['#age=99', '#subject=%3Cb%3E', '#t=%E0%A4%A', '#t=mt_nope&go=lab']) { const { ctx, p, errors } = await openPage(SCREENS[0][1], h); await p.waitForSelector('.ux-welcome'); assert.ok(await topOf(p, '.ux-welcome') < 200, h); assert.deepStrictEqual(errors, []); await ctx.close() }
  });
  await test('an age is enough to start: the goal can be skipped', async () => {
    const { ctx, p } = await openPage(SCREENS[0][1]); await p.click('[data-band="7-9"]'); assert.match(await p.textContent('.fd-count'), /7–11/); await p.click('[data-ux=start]');
    assert.deepStrictEqual(await p.evaluate(() => [document.getElementById('pAge').value, document.getElementById('pGoal').value]), ['7-9', 'explore']); await ctx.close();
  });
  await test('the progress ring beside a lesson title keeps its own size', async () => {
    const { ctx, p } = await openPage(SCREENS[0][1]); assert.ok(await p.$eval('.lhead svg.pring', s => s.getBoundingClientRect().width) < 40); await ctx.close();
  });
  await browser.close(); server.close(); console.log(failures ? `${failures} failed` : 'all finder e2e tests passed'); process.exit(failures ? 1 : 0);
})();
