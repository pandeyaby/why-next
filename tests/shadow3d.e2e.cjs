// "One shadow can fool you" 3D lab: the lesson opens on the lab, every step can be finished, the shadow the graphics card
// draws is the shadow the lab names, and the lab works with keys, touch, reduced motion and without WebGL.
const path = require('path'), assert = require('assert'), { chromium, devices } = require('playwright');
const AXE = require.resolve('axe-core/axe.min.js'), URL = 'file://' + path.resolve(__dirname, '../out/viewer.html') + '?seed=3';
const LESSON = require('../learn/lessons/1322-one-shadow-can-fool-you.json'), ID = LESSON.topicId;
let failures = 0;
async function test(name, fn) { try { await fn(); console.log('ok  ', name) } catch (e) { failures++; console.log('FAIL', name, '\n     ', e.message.split('\n').slice(0, 10).join('\n      ')) } }

const still = p => p.waitForFunction(() => document.querySelector('.fl-cv').dataset.still === 'true', null, { timeout: 20000 });
const go = async (p, step) => { await p.evaluate(s => document.querySelector('.fl-cv').__A.go(s), step); const guess = await p.$('.fl-pred button:not([disabled])'); if (guess) await guess.click(); await still(p) };
const shadow = p => p.$eval('.fl-cv', c => c.dataset.shadow);
const state = p => p.$eval('.fl-cv', c => { const { S, goal } = c.__S; return { q: S.q, toy: S.toy, az: goal.az, zoom: goal.zoom, clues: S.clues.map(x => x.name) } });
async function openLab(browser, options = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, ...options }), p = await ctx.newPage(); p.errors = [];
  p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errors.push(m.text()) });
  await p.goto(URL); await p.waitForFunction('window.WN_WARM'); await p.evaluate(id => select(id), ID);
  await p.waitForSelector('.vis.flag .fl-cv', { timeout: 15000 }); await still(p); return p;
}
// Every step that has a task is finished with "Show me". Step numbers come from the lab, not from this test.
async function finishAll(p) {
  const steps = await p.$$eval('.fl-dot', d => d.length); let tasks = 0;
  for (let s = 0; s < steps; s++) {
    await go(p, s); const show = await p.$('.fl-show'); if (!show) continue;
    await show.click(); await p.waitForFunction(() => /✓/.test(document.querySelector('.fl-task').textContent), null, { timeout: 10000 }); tasks++;
  }
  return { steps, tasks };
}

(async () => {
  const browser = await chromium.launch(), p = await openLab(browser);

  await test('the lesson opens on the 3D lab, drawn with WebGL2, before the reading text', async () => {
    assert.strictEqual(await p.$eval('.fl-cv', c => c.dataset.renderer), 'webgl2');
    const top = await p.evaluate(() => { const lab = document.querySelector('.vis.flag'), text = [...document.querySelectorAll('#detail p')].find(e => e.className === 'key'); return [lab.getBoundingClientRect().top, text ? text.getBoundingClientRect().top : Infinity] });
    assert.ok(top[0] < top[1], 'lab comes first: ' + top);
  });

  await test('the child must guess first: nothing turns or moves before the prediction', async () => {
    await p.evaluate(() => document.querySelector('.fl-cv').__A.go(1)); await still(p); const before = await state(p);
    assert.strictEqual(await p.$$eval('.fl-ctl button:not([disabled])', b => b.length), 0, 'controls are off');
    const box = await p.locator('.fl-cv').boundingBox(); await p.mouse.move(box.x + box.width * .4, box.y + box.height * .5); await p.mouse.down(); await p.mouse.move(box.x + box.width * .7, box.y + box.height * .6, { steps: 5 }); await p.mouse.up();
    const after = await state(p); assert.deepStrictEqual(after.q, before.q); assert.strictEqual(after.az, before.az);
  });

  await test('every step with a task can be finished, and the last step is the challenge', async () => {
    const r = await finishAll(p); assert.ok(r.steps >= 5 && r.tasks >= 3, JSON.stringify(r)); assert.ok(await p.$('.fl-chal:not([hidden]) p'));
  });

  await test('the shadow in the picture matches the outline that the lab measures, for every toy and pose', async () => {
    await go(p, 4);
    const bad = await p.evaluate(() => {
      const { S, R, cam } = document.querySelector('.fl-cv').__S, { TOYS, POSE, MIXED, WORLD, outline, stand, projector, cast } = SHADOW3D, g = R.gl, out = []; let checked = 0;
      const inside = (poly, x, y) => poly.every((a, i) => { const b = poly[(i + 1) % poly.length]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) > 0 });
      const edge = (poly, x, y) => Math.min(...poly.map((a, i) => { const b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) }));
      const view = stand({ az: 0, el: .06, h: 1.25, fov: .6, target: [0, 1.2, 0] }), see = projector(view, R.width, R.height), foot = cast(WORLD.toy);
      for (const toy of Object.keys(TOYS)) for (const q of [...Object.values(POSE[toy]), MIXED]) {
        const poly = outline(toy, q); R.render({ cam: view, toy, turned: q });
        const px = new Uint8Array(R.width * R.height * 4); g.readPixels(0, 0, R.width, R.height, g.RGBA, g.UNSIGNED_BYTE, px);
        for (let x = -1.1; x <= 1.1; x += .055) for (let y = .4; y <= 1.85; y += .05) {
          if (edge(poly, x, y) < .02 || (Math.abs(x) < .03 && y < foot[1])) continue;   // the soft rim and the stick
          const [u, v] = see([x, y, 0]), i = ((R.height - 1 - Math.round(v)) * R.width + Math.round(u)) * 4, dark = px[i] + px[i + 1] + px[i + 2] < 450;
          checked++; if (dark !== inside(poly, x, y)) out.push([toy, x.toFixed(2), y.toFixed(2), dark]);
        }
      }
      return { checked, wrong: out.length, first: out.slice(0, 4) };
    });
    assert.ok(bad.checked > 5000, 'points checked: ' + bad.checked); assert.strictEqual(bad.wrong, 0, JSON.stringify(bad));
  });

  await test('seen from the Sun, each toy hides its own shadow', async () => {
    const share = await p.evaluate(() => {
      const { R } = document.querySelector('.fl-cv').__S, { TOYS, MIXED, WORLD, stand, projector } = SHADOW3D, g = R.gl, dark = (az, el, fov, toy) => {
        const view = stand({ az, el, h: 1.25, fov, target: [0, 1.2, -.5] }), see = projector(view, R.width, R.height); R.render({ cam: view, toy, turned: MIXED });
        const px = new Uint8Array(R.width * R.height * 4); g.readPixels(0, 0, R.width, R.height, g.RGBA, g.UNSIGNED_BYTE, px); let n = 0, all = 0;
        for (let x = -1.1; x <= 1.1; x += .01) for (let y = .4; y <= 1.85; y += .01) { const [u, v] = see([x, y, 0]).map(Math.round); if (u < 0 || v < 0 || u >= R.width || v >= R.height) continue; const i = ((R.height - 1 - v) * R.width + u) * 4; all++; if (Math.abs(px[i] - 150) < 14 && Math.abs(px[i + 1] - 138) < 14 && Math.abs(px[i + 2] - 133) < 14) n++ }
        return n / all;
      };
      return Object.keys(TOYS).map(t => [t, dark(Math.PI, WORLD.SUN_EL, .024, t), dark(2.55, .16, .6, t)]);
    });
    for (const [toy, sun, side] of share) { assert.ok(side > .03, `${toy}: the shadow is in plain view from the side (${side})`); assert.ok(sun < .006, `${toy}: ${(sun * 100).toFixed(2)}% shadow still visible from the Sun`) }
  });

  await test('each toy makes exactly the shadows on its list, over thousands of random turns', async () => {
    const r = await p.evaluate(() => {
      const { TOYS, POSE, outline, classify } = SHADOW3D, out = {}; let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.2832 * rnd());
      for (const t in TOYS) { const seen = new Set(Object.values(POSE[t]).map(q => classify(outline(t, q)))); for (let i = 0; i < 3000; i++) { const q = [bell(), bell(), bell(), bell()], n = Math.hypot(...q), name = classify(outline(t, q.map(v => v / n))); if (name !== 'other' || t === 'ball') seen.add(name) } out[t] = [[...seen].sort(), [...TOYS[t].can].sort(), Object.entries(POSE[t]).every(([n, q]) => classify(outline(t, q)) === n)] }
      return out;
    });
    for (const [toy, [seen, listed, posesRight]] of Object.entries(r)) { assert.deepStrictEqual(seen, listed, toy); assert.ok(posesRight, toy + ' poses make the shadows they are named for') }
  });

  await test('arrow keys turn the toy, Shift and arrows walk, + and - zoom', async () => {
    await go(p, 1); assert.strictEqual(await shadow(p), 'circle'); await p.focus('.fl-ctl button[aria-label="Turn right"]');
    for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight');
    await still(p); assert.strictEqual(await shadow(p), 'rectangle', 'a quarter turn shows the side of the can'); assert.match(await p.textContent('.fl-task'), /✓/);
    const a = await state(p); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('+'); await still(p); const b = await state(p);
    assert.ok(Math.abs(b.az - a.az) > .4 && b.zoom > a.zoom, 'walked and zoomed'); assert.deepStrictEqual(b.q, a.q, 'walking leaves the toy alone');
    await p.keyboard.press('-'); await still(p); assert.ok((await state(p)).zoom < b.zoom);
  });

  await test('dragging the toy turns it by about the distance dragged; dragging the grass walks round', async () => {
    await go(p, 4); const box = await p.locator('.fl-cv').boundingBox(), at = await p.evaluate(() => { const c = document.querySelector('.fl-cv'), { cam } = c.__S, A = c.__A, { projector, WORLD } = SHADOW3D; return projector(c.__S.scene().cam, A.W, A.H)(WORLD.toy).map((v, i) => v / [A.W, A.H][i]) });
    const drag = async (x, y, dx) => { await p.mouse.move(box.x + x, box.y + y); await p.mouse.down(); await p.mouse.move(box.x + x + dx, box.y + y, { steps: 6 }); await p.mouse.up(); await still(p) };
    const a = await state(p); await drag(at[0] * box.width, at[1] * box.height, 60); const b = await state(p);
    const turned = await p.evaluate(([u, v]) => SHADOW3D.qangle(u, v), [a.q, b.q]); assert.ok(turned > .4 && turned < 2.5, 'turned ' + turned); assert.strictEqual(a.az, b.az);
    await drag(20, box.height - 20, 90); const c = await state(p); assert.ok(Math.abs(c.az - b.az) > .2, 'walked'); assert.deepStrictEqual(c.q, b.q);
  });

  await test('the challenge gives useful feedback, stops peeking, and every mystery can be solved', async () => {
    const steps = await p.$$eval('.fl-dot', d => d.length); await go(p, steps - 1); const toys = await p.evaluate(() => Object.keys(SHADOW3D.TOYS)), solved = [];
    const pick = async t => { await p.click(`.fl-chal [data-toy="${t}"]`); return p.textContent('.fl-chal .fl-fb') };
    for (let round = 0; round < toys.length; round++) {
      const { toy } = await state(p), wrong = toys.filter(t => t !== toy);
      assert.match(await pick(toy), /only one clue/, 'the right toy is not accepted from one shadow');
      for (const t of wrong) { const said = await pick(t); assert.match(said, /^✗/); assert.ok(said.length > 40, said) }
      for (let i = 0; i < 6; i++) await p.click('.fl-ctl [aria-label="Walk right"]');
      await still(p); assert.ok(Math.abs((await state(p)).az) <= .5, 'no peeking'); assert.ok(await p.$eval('.fl-cv', c => { const { cam } = c.__S; return Math.cos(cam.az) > 0 }));
      for (let i = 0; i < 3; i++) { await p.click('.fl-ctl [aria-label="Tip up"]'); await still(p) } for (let i = 0; i < 3; i++) { await p.click('.fl-ctl [aria-label="Turn right"]'); await still(p) }
      const won = await pick(toy); assert.match(won, /^✓/, `${toy}: ${won}`); solved.push(toy); await p.waitForFunction(() => document.querySelector('.fl-cv').__S.cam.az !== 0 && Math.cos(document.querySelector('.fl-cv').__S.cam.az) < 0);
      await p.click('.fl-chal .linkish'); await still(p);
    }
    assert.deepStrictEqual(solved.sort(), toys.sort(), 'each toy hides once');
  });

  await test('nothing is drawn while nothing moves', async () => {
    await go(p, 4); const a = await p.evaluate(() => document.querySelector('.fl-cv').__S.R.frames); await p.waitForTimeout(700); assert.strictEqual(await p.evaluate(() => document.querySelector('.fl-cv').__S.R.frames), a);
  });

  await test('no accessibility problems in either theme, and buttons are big enough', async () => {
    await p.addScriptTag({ path: AXE });
    for (let k = 0; k < 2; k++) {
      for (const s of [1, 4, await p.$$eval('.fl-dot', d => d.length - 1)]) {
        await go(p, s); await p.evaluate(() => Promise.race([new Promise(r => setTimeout(r, 1500)), Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().iterations !== Infinity).map(a => a.finished.catch(() => 0)))]));
        const r = await p.evaluate(() => axe.run('.vis.flag', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })); assert.deepStrictEqual(r.violations.map(v => v.id + ': ' + v.nodes[0].html), [], 'step ' + s);
        const small = await p.$$eval('.fl-below button', b => b.filter(e => e.offsetParent).map(e => [e.textContent, e.offsetWidth, e.offsetHeight]).filter(x => x[1] < 44 || x[2] < 44)); assert.deepStrictEqual(small, []);
      }
      await p.evaluate(() => document.getElementById('themeBtn').click());
    }
  });

  await test('leaving the lesson frees the graphics memory, and coming back works', async () => {
    const lost = await p.evaluate(async other => { const g = document.querySelector('.fl-cv').__S.R.gl; select(other); await new Promise(r => setTimeout(r, 300)); return g.isContextLost() }, 'mt_oa6bzrjUCU'); assert.ok(lost);
    await p.evaluate(id => select(id), ID); await p.waitForSelector('.fl-cv[data-renderer="webgl2"]', { timeout: 15000 }); await still(p);
  });
  await test('if the graphics card gives up, the flat picture takes over', async () => {
    await p.evaluate(() => document.querySelector('.fl-cv').__S.R.gl.getExtension('WEBGL_lose_context').loseContext()); await p.waitForSelector('.fl-cv[data-renderer="flat"]'); await go(p, 1);
    await p.click('.fl-show'); await p.waitForFunction(() => /✓/.test(document.querySelector('.fl-task').textContent));
  });
  await test('no page errors on desktop', async () => assert.deepStrictEqual(p.errors, []));
  await p.context().close();

  const m = await openLab(browser, devices['Pixel 5']), cdp = await m.context().newCDPSession(m);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  const swipe = async (from, to) => { await touch('touchStart', from); for (let i = 1; i <= 8; i++) { await touch('touchMove', from.map((f, k) => f.map((v, j) => v + (to[k][j] - v) * i / 8))); await m.evaluate(() => new Promise(requestAnimationFrame)) } await touch('touchEnd', []) };
  const spots = async () => { await m.evaluate(() => { document.querySelector('.fl-cv').scrollIntoView({ block: 'center', behavior: 'instant' }) }); return m.evaluate(() => { const c = document.querySelector('.fl-cv'), A = c.__A, r = c.getBoundingClientRect(), [x, y] = SHADOW3D.projector(c.__S.scene().cam, A.W, A.H)(SHADOW3D.WORLD.toy); return { toy: [r.left + x * r.width / A.W, r.top + y * r.height / A.H], grass: [r.left + 40, r.bottom - 30], r: [r.left, r.top, r.width, r.height] } }) };
  await test('phone: a straight up-and-down swipe on the toy turns it and does not scroll the page', async () => {
    await go(m, 4); const { toy } = await spots(), a = await state(m), y0 = await m.evaluate(() => scrollY); await swipe([toy], [[toy[0], toy[1] - 80]]); await still(m);
    assert.notDeepStrictEqual((await state(m)).q, a.q); assert.strictEqual(await m.evaluate(() => scrollY), y0);
  });
  await test('phone: the same swipe on the grass scrolls the page', async () => {
    const { grass } = await spots(), a = await state(m), y0 = await m.evaluate(() => scrollY); await swipe([grass], [[grass[0], grass[1] - 120]]);
    await m.waitForFunction(y => scrollY > y + 30, y0, { timeout: 5000 }); assert.deepStrictEqual((await state(m)).q, a.q);
  });
  await test('phone: a sideways swipe walks round, and a two-finger pinch zooms', async () => {
    let at = await spots(); const a = await state(m); await swipe([at.grass], [[at.grass[0] + 120, at.grass[1]]]); await still(m); const b = await state(m); assert.ok(Math.abs(b.az - a.az) > .3, 'walked');
    at = await spots(); const x = at.r[0] + at.r[2] / 2, y = at.r[1] + at.r[3] / 2; await swipe([[x - 30, y], [x + 30, y]], [[x - 75, y], [x + 75, y]]); await still(m); assert.ok((await state(m)).zoom > b.zoom * 1.4, 'zoomed');
  });
  await test('phone: nothing is cut off at any step', async () => {
    const steps = await m.$$eval('.fl-dot', d => d.length);
    for (let s = 0; s < steps; s++) { await go(m, s); const w = await m.evaluate(() => { const f = document.querySelector('.vis.flag'); return [f.scrollWidth, f.clientWidth, document.documentElement.scrollWidth, innerWidth] }); assert.ok(w[0] <= w[1] + 1 && w[2] <= w[3] + 1, `step ${s}: ${w}`) }
  });
  await test('phone: the reply to a wrong pick scrolls into view when it would be below the screen', async () => {
    await go(m, await m.$$eval('.fl-dot', d => d.length - 1)); const { toy } = await state(m), other = await m.evaluate(t => Object.keys(SHADOW3D.TOYS).findLast(n => n !== t), toy), b = await m.$(`.fl-chal [data-toy="${other}"]`);
    // put the answer buttons at the bottom of what the child can see, just above the search bar
    await b.evaluate(e => { e.scrollIntoView({ block: 'end', behavior: 'instant' }); scrollBy({ top: 90, behavior: 'instant' }) }); await b.click();
    await m.waitForFunction(() => { const f = document.querySelector('.fl-chal .fl-fb'), r = f.getBoundingClientRect(); return [r.top + 4, r.bottom - 4].every(y => f.contains(document.elementFromPoint(r.left + 12, y))) }, null, { timeout: 4000 });
  });
  await test('no page errors on the phone', async () => assert.deepStrictEqual(m.errors, []));
  await m.context().close();

  const calm = await openLab(browser, { reducedMotion: 'reduce' });
  await test('reduced motion: things jump to their new place in one step, and every task can still be finished', async () => {
    await go(calm, 1); const poses = await calm.evaluate(async () => { const { S } = document.querySelector('.fl-cv').__S, seen = new Set([S.q.join()]); document.querySelector('.fl-ctl [aria-label="Turn right"]').click(); for (let i = 0; i < 20; i++) { await new Promise(requestAnimationFrame); seen.add(S.q.join()) } return seen.size });
    assert.strictEqual(poses, 2, 'one jump, no in-between poses'); const r = await finishAll(calm); assert.ok(r.tasks >= 3); assert.deepStrictEqual(calm.errors, []);
  });
  await calm.context().close(); await browser.close();

  const plain = await chromium.launch({ args: ['--disable-3d-apis'] }), f = await openLab(plain);
  await test('without WebGL: a clear message, a flat picture, and every task can still be finished', async () => {
    assert.strictEqual(await f.$eval('.fl-cv', c => c.dataset.renderer), 'flat'); assert.match(await f.textContent('.s3-note'), /cannot show the 3D garden/);
    const r = await finishAll(f); assert.ok(r.tasks >= 3); assert.deepStrictEqual(f.errors, []);
  });
  await plain.close();
  if (failures) { console.log(failures, 'failed'); process.exit(1) } console.log('shadow3d ok') })();
