// Phone layout of the 3D shadow lab (flagshadowclue), at 390 and 360 px wide: the picture comes first and stays on the screen
// with the question, the task, the buttons and the replies. The rest of the lab is tested in shadow3d.e2e.cjs.
const path = require('path'), assert = require('assert'), { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '../out/viewer.html') + '?seed=3';
const LESSON = require('../learn/lessons/1322-one-shadow-can-fool-you.json'), ID = LESSON.topicId;
let failures = 0;
async function test(name, fn) { try { await fn(); console.log('ok  ', name) } catch (e) { failures++; console.log('FAIL', name, '\n     ', e.message.split('\n').slice(0, 10).join('\n      ')) } }
const still = p => p.waitForFunction(() => document.querySelector('.fl-cv').dataset.still === 'true', null, { timeout: 20000 });
const state = p => p.$eval(".fl-cv", c => ({ toy: c.__S.S.toy }));
async function openLab(browser, options = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, ...options }), p = await ctx.newPage(); p.errors = [];
  p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errors.push(m.text()) });
  await p.goto(URL); await p.waitForFunction('window.WN_WARM'); await p.evaluate(id => select(id), ID);
  await p.waitForSelector('.vis.flag .fl-cv', { timeout: 15000 }); await still(p); return p;
}

(async () => {
  const browser = await chromium.launch();
  // The two phone widths that matter most, with the height that is left when the browser bars show.
  for (const [width, height] of [[390, 664], [360, 640]]) await test(`phone ${width}px: the picture comes first, and the picture and the question are on the screen together`, async () => {
    const n = await openLab(browser, { viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    // A part counts as seen when it is inside the screen and nothing (the search bar, another part) lies on top of its corners.
    const seen = sel => n.waitForFunction(q => { const e = document.querySelector(q), r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && [[r.left + 14, r.top + 14], [r.right - 30, r.top + 14], [r.left + 14, r.bottom - 14], [r.right - 30, r.bottom - 14]].every(([x, y]) => e.contains(document.elementFromPoint(x, y))) }, sel, { timeout: 2500 }).then(() => true, () => false);
    const together = async (step, parts) => { await still(n); for (const sel of parts) assert.ok(await seen(sel), `step ${step}: ${sel} is not in full view: ` + await n.evaluate(q => JSON.stringify(document.querySelector(q).getBoundingClientRect()), sel)); assert.ok(await seen(parts[0]), `step ${step}: the picture left the screen`) };
    assert.ok(await n.evaluate(() => { const [a, b, c] = ['.s3-glass', '.fl-pred', '.s3-row'].map(q => document.querySelector(q)); return !!(a.compareDocumentPosition(b) & 4 && b.compareDocumentPosition(c) & 4) }), 'reading order: picture, question, buttons');
    assert.ok(await n.evaluate(() => scrollY + innerHeight) < await n.evaluate(() => scrollY + document.querySelector('.vis.flag').getBoundingClientRect().bottom), 'opening the lesson does not scroll down to the lab');
    await n.tap('button:has-text("Jump to the lab")'); await n.waitForFunction(() => { const t = document.querySelector('.vis.flag').getBoundingClientRect().top, same = window.__top === t; window.__top = t; return same && t >= 0 && t < 40 }, null, { polling: 200 });
    await together(0, ['.s3-glass', '.fl-h', '.fl-pred']);
    // Play on with taps only, as a child would. Each new question must come up beside the picture without any scrolling.
    const steps = await n.$$eval('.fl-dot', d => d.length); let asked = 0;
    for (let s = 0; s < steps - 1; s++) {
      if (await n.$('.fl-pred button')) { await together(s, ['.s3-glass', '.fl-pred']); asked++; await n.tap('.fl-pred button'); await together(s, ['.s3-glass', '.fl-task']) }
      await n.tap('.fl-show'); await n.waitForFunction(() => /✓/.test(document.querySelector('.fl-task').textContent), null, { timeout: 15000 });
      await together(s, ['.s3-glass', '.fl-task']); await n.tap('.fl-nav button:last-child');
    }
    assert.ok(asked >= 3, 'questions asked: ' + asked);
    const { toy } = await state(n), other = await n.evaluate(t => Object.keys(SHADOW3D.TOYS).find(x => x !== t), toy);
    await n.tap('.fl-ctl [aria-label="Tip up"]'); await together(steps - 1, ['.s3-glass', '.fl-ctl [aria-label="Tip up"]']);
    await n.tap(`.fl-chal [data-toy="${other}"]`); await together(steps - 1, ['.s3-glass', '.fl-chal .fl-fb']);
    // Turning the phone on its side puts the picture back next to the story, and nothing is lost.
    await n.setViewportSize({ width: 844, height: 390 }); await n.waitForFunction(() => document.querySelector('.fl-stage > .s3-glass') && document.querySelector('.fl-story > .fl-top')); assert.strictEqual((await state(n)).toy, toy);
    assert.deepStrictEqual(n.errors, []); await n.context().close();
  });
  await test('wider screens keep the big picture beside the story: only a phone gets the lower one', async () => {
    const d = await openLab(browser), size = () => d.$eval('.fl-cv', c => { const r = c.getBoundingClientRect(); return r.height / r.width });
    assert.ok(!await d.$('.s3-first'), 'desktop layout'); assert.ok(Math.abs(await size() - 1) < .02, 'the narrow desktop column has a square picture, got ' + await size());
    await d.setViewportSize({ width: 390, height: 664 }); await d.waitForFunction(() => { const r = document.querySelector('.s3-first .fl-cv')?.getBoundingClientRect(); return r && Math.abs(r.height / r.width - .75) < .02 });
    await d.setViewportSize({ width: 1200, height: 900 }); await d.waitForFunction(() => { const r = document.querySelector('.fl-stage > .s3-glass .fl-cv')?.getBoundingClientRect(); return r && Math.abs(r.height / r.width - 1) < .02 });
    assert.deepStrictEqual(d.errors, []); await d.context().close();
  });
  await browser.close(); console.log(failures ? `${failures} failed` : 'shadow3d phone layout ok'); process.exit(failures ? 1 : 0);
})();
