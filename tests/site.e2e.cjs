// Home page (site/src -> index.html): the age picker, first labs, "have a go", continue, the day/night switch, and the
// whole path from landing to an open lab. Desktop, iPhone 13 and a 320px phone, both looks, axe. Run: node tests/site.e2e.cjs
const path = require('path'), assert = require('assert'), http = require('http'), fs = require('fs');
const { chromium, devices } = require('playwright');
const AXE = require.resolve('axe-core/axe.min.js'), ROOT = path.resolve(__dirname, '..');
const GROUPS = JSON.parse(fs.readFileSync(path.join(ROOT, 'learn/goals.json'), 'utf8')).ageGroups;
const TOPICS = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'out/merged/data/topics.json'), 'utf8')).topics.map(t => [t.id, t]));
const LESSONS = new Map(fs.readdirSync(path.join(ROOT, 'learn/lessons')).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'learn/lessons', f), 'utf8'))).map(l => [l.topicId, l]));
let failures = 0;
async function test(name, fn) { try { await fn(); console.log('ok  ', name) } catch (e) { failures++; console.log('FAIL', name, '\n     ', e.message.split('\n').slice(0, 10).join('\n      ')) } }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.statusCode = 404; return s.end() } s.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s) });
const topicOf = href => decodeURIComponent((/#t=([^&]+)/.exec(href) || [])[1] || '');
const SCREENS = [['desktop', { viewport: { width: 1280, height: 900 } }], ['iPhone 13', devices['iPhone 13']], ['320px phone', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }]];

(async () => {
  await new Promise(r => server.listen(0, r)); const BASE = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const openPage = async (opts, seed) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' }), p = await ctx.newPage(), errors = [];
    if (seed) await ctx.addInitScript(s => { for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k]) }, seed);
    p.on('pageerror', e => errors.push(e.message)); await p.goto(BASE + '/index.html'); await p.waitForSelector('#age-bs[role=tablist]');
    return { ctx, p, errors };
  };

  for (const [vp, opts] of SCREENS) {
    const { ctx, p, errors } = await openPage(opts);
    await test(`${vp}: the six age groups are on the first screen, big enough for small fingers`, async () => {
      const tabs = await p.$$eval('#age-bs [role=tab]', ts => ts.map(t => { const r = t.getBoundingClientRect(); return { label: t.lastChild.textContent, h: r.height, w: r.width, bottom: r.bottom } }));
      assert.deepStrictEqual(tabs.map(t => t.label), GROUPS.map(g => g.label));
      const fold = await p.evaluate(() => innerHeight);
      for (const t of tabs) { assert.ok(t.h >= 56 && t.w >= 56, JSON.stringify(t)); assert.ok(t.bottom <= fold, `${t.label} is below the fold: ${t.bottom} > ${fold}`) }
    });
    await test(`${vp}: every age offers real labs for that age, and only the chosen age shows`, async () => {
      for (const g of GROUPS) {
        await p.click('#tab-' + g.id);
        assert.deepStrictEqual(await p.$$eval('.picks', ps => ps.filter(x => x.offsetParent).map(x => x.id)), ['ages-' + g.id]);
        const picks = await p.$$eval(`#ages-${g.id} a.pick`, as => as.map(a => ({ href: a.getAttribute('href'), title: a.querySelector('.pick-h').textContent, strand: a.dataset.strand, why: a.querySelector('.pick-why').textContent })));
        assert.deepStrictEqual(picks.map(x => x.strand), ['how', 'true', 'own']);
        for (const x of picks) {
          const t = TOPICS.get(topicOf(x.href)), les = LESSONS.get(topicOf(x.href));
          assert.ok(t && les && les.lab, 'not a lab: ' + x.href); assert.strictEqual(x.title, les.title); assert.match(x.href, /&go=lab$/);
          assert.ok(t.ageRangeStart >= g.from && t.ageRangeStart <= g.to, `${x.title} starts at ${t.ageRangeStart}, not ${g.label}`); assert.ok(x.why.length > 30);
        }
        assert.ok((await p.getAttribute(`#ages-${g.id} .picks-all a`, 'href')).endsWith('#age=' + g.id));
      }
    });
    await test(`${vp}: no sideways scroll, controls are at least 44px tall, axe is clean in both looks`, async () => {
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && innerWidth === screen.width || document.documentElement.scrollWidth <= innerWidth), 'page is wider than the screen');
      if (opts.viewport) assert.ok(await p.evaluate(() => document.documentElement.scrollWidth) <= opts.viewport.width);
      const small = await p.$$eval('.home button, .home a, .nav button, .nav a.btn', es => es.filter(e => { const r = e.getBoundingClientRect(); return r.height && r.height < 43.5 }).map(e => e.textContent.trim().slice(0, 30)));
      assert.deepStrictEqual(small, []);
      await p.addScriptTag({ path: AXE });
      for (const night of [false, true]) {
        await p.evaluate(n => { if ((document.documentElement.dataset.theme === '2052') !== n) document.querySelector('.look-btn').click() }, night);
        const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }));
        assert.deepStrictEqual(r.violations.map(v => `${night ? 'night' : 'day'} ${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 4).join(', ')}`), []);
      }
    });
    await test(`${vp}: no page errors`, async () => assert.deepStrictEqual(errors, []));
    await ctx.close();
  }

  {
    const { ctx, p } = await openPage(SCREENS[0][1]);
    await test('age tabs work with the arrow, Home and End keys', async () => {
      await p.focus('#age-bs [aria-selected=true]'); await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
      assert.strictEqual(await p.evaluate(() => document.activeElement.id), 'tab-' + GROUPS[2].id); assert.ok(await p.isVisible('#ages-' + GROUPS[2].id));
      await p.keyboard.press('End'); await p.keyboard.press('ArrowRight'); assert.strictEqual(await p.evaluate(() => document.activeElement.id), 'tab-' + GROUPS[0].id);
    });
    await test('have a go: each dot counts once, and the last number is the total', async () => {
      await p.click('[data-mode=count]'); const n = await p.$$eval('#dots button', b => b.length);
      await p.click('#dots button >> nth=0'); await p.click('#dots button >> nth=0'); assert.match(await p.textContent('#dots-fb'), /counted that one/);
      for (let i = 1; i < n; i++) await p.click(`#dots button >> nth=${i}`);
      assert.match(await p.textContent('#dots-fb'), new RegExp('^' + n + '!')); assert.deepStrictEqual(await p.$$eval('#dots button', b => b.map(x => +x.textContent)), [...Array(n)].map((_, i) => i + 1));
      await p.click('text=Count again'); assert.strictEqual(await p.$$eval('#dots .f', b => b.length), 0);
    });
    await test('have a go: the chatbot claim answers both choices with a reason', async () => {
      await p.click('[data-mode=claim]'); assert.ok(!(await p.isVisible('#dots')));
      await p.click('#claim-bs button >> nth=0'); assert.match(await p.getAttribute('#claim-fb', 'class'), /try/);
      await p.click('#claim-bs button >> nth=1'); assert.match(await p.getAttribute('#claim-fb', 'class'), /good/); assert.ok((await p.textContent('#claim-fb')).length > 40);
      for (const a of await p.$$eval('.play-next a', as => as.map(x => x.getAttribute('href')))) assert.ok(LESSONS.get(topicOf(a)).lab, a);
    });
    await test('subject columns show real lessons with ages from the map', async () => {
      const rows = await p.$$eval('.subj li', ls => ls.map(l => [l.querySelector('a').getAttribute('href'), l.querySelector('a').textContent, l.querySelector('em').textContent]));
      assert.ok(rows.length >= 9); for (const [h, title, age] of rows) { const t = TOPICS.get(topicOf(h)); assert.strictEqual(title, LESSONS.get(t.id).title); assert.strictEqual(age, `${t.ageRangeStart}–${t.ageRangeEnd}`) }
    });
    await ctx.close();
  }

  await test('"Continue your last lesson" shows only for a valid saved lesson; junk is ignored', async () => {
    const id = [...LESSONS.keys()][0], cases = [[null, false], ['{oops', false], ['null', false], ['[]', false], ['"x"', false], ['{"id":5,"t":1}', false], ['{"id":"javascript:1","t":1}', false], [`{"id":"${id}","t":"x"}`, false], [JSON.stringify({ id, t: 1 }), true]];
    for (const [saved, shown] of cases) {
      const { ctx, p, errors } = await openPage(SCREENS[0][1], saved === null ? null : { wn_last: saved });
      assert.strictEqual(await p.isVisible('#resume'), shown, 'saved: ' + saved); if (shown) assert.strictEqual(topicOf(await p.getAttribute('#resume a', 'href')), id);
      assert.deepStrictEqual(errors, []); await ctx.close();
    }
  });

  await test('without JavaScript every age is a jump link and all the labs show', async () => {
    const ctx = await browser.newContext({ javaScriptEnabled: false }), p = await ctx.newPage(); await p.goto(BASE + '/index.html');
    assert.strictEqual(await p.locator('.picks:visible').count(), GROUPS.length); assert.strictEqual(await p.getAttribute('#age-bs a >> nth=0', 'href'), '#ages-' + GROUPS[0].id); await ctx.close();
  });

  for (const [vp, opts] of SCREENS.slice(0, 2)) await test(`${vp}: landing -> age -> lab opens on the lab itself, and the night look carries over and survives a reopen`, async () => {
    const { ctx, p } = await openPage(opts);
    await p.evaluate(() => document.querySelector('.look-btn').click()); await p.click('#tab-' + GROUPS[3].id);
    const id = topicOf(await p.getAttribute(`#ages-${GROUPS[3].id} a.pick >> nth=0`, 'href'));
    await p.click(`#ages-${GROUPS[3].id} a.pick >> nth=0`); await p.waitForSelector('#lbox .fl-stage');
    assert.strictEqual(await p.getAttribute('html', 'data-theme'), '2052');
    await p.waitForFunction(() => { const r = document.getElementById('lbox').getBoundingClientRect(); return r.top > -40 && r.top < innerHeight / 3 });
    assert.ok(await p.evaluate(() => document.getElementById('lbox').contains(document.activeElement)), 'focus is not in the lab');
    await p.waitForFunction(() => /wn_last/.test(Object.keys(localStorage).join())); await p.goto(BASE + '/index.html');
    assert.strictEqual(await p.getAttribute('html', 'data-theme'), '2052'); assert.strictEqual(topicOf(await p.getAttribute('#resume a', 'href')), id); await ctx.close();
  });
  await browser.close(); server.close(); console.log(failures ? `${failures} failed` : 'all home page e2e tests passed'); process.exit(failures ? 1 : 0);
})();
