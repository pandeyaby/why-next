/* Flagship - One shadow can fool you (Waves, Light & Sound, ages 5-7). A real-time 3D garden at sunset.
   A toy stands between the low Sun and a hanging sheet. The child predicts, then turns the toy and walks round the sheet
   to check. A shadow is the outline of a thing as seen from the Sun, so one shadow is one clue, not the answer.
   The 3D engine is in learn/shadow3d_*.js. Without WebGL2 the same steps run on a flat picture. */
(() => {
const { TOYS, WORLD, gl, flat, outline, classify, cast, sunlines, stand, projector, turn, qmul, qangle, slerp, basis, POSE, MIXED, hands, clueCard, pictureFirst, keepInView, phone } = SHADOW3D;
const NAMES = Object.keys(TOYS), STEP = Math.PI / 6;
const say = n => TOYS[n].name, an = s => 'a ' + s;
const FRONT = { az: 0, el: .06 }, BEHIND = { az: 2.55, el: .16 }, FROM_SUN = { az: Math.PI, el: WORLD.SUN_EL };
const WIDE = .6, FAR_AWAY = .024;   // lens angles: a normal view, and one from so far off that sight lines are level like sunlight
const ROUNDS = [['hat', 'circle'], ['can', 'rectangle'], ['block', 'triangle'], ['ball', 'circle'], ['box', 'rectangle']];

VIS.reg('flagshadowclue', view => {
view.fig.classList.add('young');
let A, R, glass, bar, picker, quiz, readout, round = -1, plan = [], planAt = 0, still = 0, slow = 0, low = 0, drawn = '', drawnSize = '';
const cam = { ...BEHIND, zoom: 1, fov: WIDE }, goal = { ...cam };
const S = { toy: 'can', q: MIXED, to: MIXED, name: '', poly: [], lines: false, sunView: false, clues: [], turned: 0, made: {}, open: false };

/* ---------- what the child may do now ---------- */
const locked = () => { const x = STEPS[A.step]; return !!(x.predict && A.pred[A.step] == null) };
const mayPeek = () => A.step !== 5 || S.open;
const inFront = () => Math.cos(cam.az) > 0;

/* ---------- moving things ---------- */
function wake() { idle = false; A.cv.dataset.still = 'false'; A.kick() }
function place(spot) { Object.assign(goal, spot); goal.az = cam.az + Math.atan2(Math.sin(goal.az - cam.az), Math.cos(goal.az - cam.az)); buttons(); wake() }
function walk(az, el) {
  S.sunView = false; goal.fov = WIDE; goal.az += az; goal.el = Math.max(-.02, Math.min(.9, goal.el + el));
  if (!mayPeek()) {
    if (Math.abs(goal.az) > .5) view.say('No peeking yet. Use the shadow clues.');
    goal.az = Math.max(-.5, Math.min(.5, goal.az)); goal.el = Math.min(.17, goal.el);
  }
  buttons(); wake();
}
const zoom = k => { goal.zoom = Math.max(.75, Math.min(2.4, goal.zoom * k)); wake() };
function spin(axis, angle, now) {
  S.to = qmul(turn(axis, angle), S.to); S.turned += Math.abs(angle); if (now) S.q = S.to; wake();
}
// Buttons turn the toy in twelfths of a full turn. "Tip" uses the level axis that is nearest to the viewer's left-right.
function press(side, tip) {
  plan = [];
  if (side) return spin([0, 1, 0], side * STEP);
  const r = basis(stand(lens()).eye, lens().target).r;
  spin(Math.abs(r[0]) > Math.abs(r[2]) ? [Math.sign(r[0]), 0, 0] : [0, 0, Math.sign(r[2])], -tip * STEP);
}
// A short list of moves for "Show me". Each one starts when the last has finished and stayed still for a moment.
function play(moves) { plan = moves; planAt = 0; wake() }
const pose = q => () => { S.turned += qangle(S.to, q); S.to = q };
const lens = (c = cam) => {
  const back = (1 - Math.cos(c.az)) / 2, wide = Math.max(1.25, 1.6 * A.H / A.W);
  return { az: c.az, el: c.el, h: wide / c.zoom, fov: c.fov, target: [0, 1.2, -.5 * back] };
};
// Ease towards the goal by the same share of the gap in every equal slice of time, so the speed does not depend on the frame rate.
function follow(dt) {
  const k = view.reduced && view.reduced() ? 1 : 1 - Math.exp(-dt * 7), gap = qangle(S.q, S.to);
  let moving = gap > 1e-4;
  S.q = gap < .004 || k === 1 ? S.to : slerp(S.q, S.to, k);
  for (const [key, near] of [['az', .001], ['el', .001], ['zoom', .002], ['fov', .0005]]) {
    const d = goal[key] - cam[key]; if (!d) continue;
    moving = true; cam[key] = Math.abs(d) < near || k === 1 ? goal[key] : key === 'fov' ? cam.fov * Math.pow(goal.fov / cam.fov, k) : cam[key] + d * k;
  }
  return moving;
}
let last = 0, held = null, idle = false;
function tick(dt, now) {
  const gap = last ? now - last : 0, moving = follow(Math.min(.12, gap / 1000 || dt)) || held !== S.q; held = S.q;
  if (moving) { still = 0; idle = false; pace(gap); if (A.step === 0) judge() } else still += gap;
  last = moving || plan.length || still < 260 ? now : 0;
  if (!moving && plan.length && still >= planAt) { plan.shift()(); planAt = 450; still = 0 }
  if (!last && !idle) { idle = true; crisp(); A.redraw() }
  measureShadow(moving);
  return !!last || !!readout;
}
/* ---------- keeping it smooth ---------- */
// Slow frames while things move: draw fewer pixels and less grass. When everything is still, draw one picture with every pixel.
function pace(gap) {
  if (R.level !== low) R.quality(low, low);
  if (gap > 0 && gap < 1000) slow = slow * .8 + gap * .2;
  if (slow > 24 && ++pace.count > 8 && low < gl.LEVELS - 1) { low++; R.quality(low, low); pace.count = 0; slow = 0 }
}
pace.count = 0;
function crisp() { if (R.level) R.quality(0, low); pace.count = 0; slow = 0 }

/* ---------- the shadow is measured, not looked up ---------- */
function measureShadow(moving) {
  const key = S.toy + S.q.join(); if (key === measureShadow.key) { if (!moving && measureShadow.fresh) settled(); return }
  measureShadow.key = key; measureShadow.fresh = true;
  S.poly = outline(S.toy, S.q); S.name = classify(S.poly); S.rays = null;
  if (qangle(S.q, S.to) < .03) noteClue();
  if (!moving) settled();
}
function noteClue() {
  if (S.name !== 'other') {
    if (!S.clues.some(c => c.name === S.name)) S.clues.push({ name: S.name, poly: S.poly });
    (S.made[S.name] = S.made[S.name] || new Set()).add(S.toy);
  }
  judge();
}
function settled() { measureShadow.fresh = false; describe(); view.say(S.name === 'other' ? 'The shadow is not a simple shape now.' : 'The shadow is ' + an(S.name) + '.') }
function describe() {
  const where = inFront() ? 'You are in front of the sheet.' : S.sunView ? 'You are looking from the Sun. The ' + say(S.toy) + ' hides its own shadow.' : 'You can see the ' + say(S.toy) + ' and its shadow.';
  A.cv.setAttribute('aria-label', 'A sheet in the evening Sun. The shadow on it is ' + (S.name === 'other' ? 'not a simple shape' : an(S.name)) + '. ' + where);
}
function judge() {
  const x = STEPS[A.step]; if (locked() || A.isDone || !x.goal || !x.goal()) return;
  A.done(x.yay()); describe(); keepInView(A, glass);
}

/* ---------- drawing ---------- */
// The lines are left out of the view from the Sun: seen end-on they are only dots.
const showLines = () => S.lines && !S.sunView && !locked();
const scene = () => ({ cam: stand(lens()), toy: S.toy, turned: S.q, rays: showLines() ? (S.rays = S.rays || sunlines(S.toy, S.q)) : null });
function draw() {
  const size = [A.W, A.H, A.dpr].join(), key = [size, R.level, R.grass, S.toy, S.q, cam.az, cam.el, cam.zoom, cam.fov, showLines()].join();
  if (size !== drawnSize) { drawnSize = size; R.resize(A.W, A.H, A.dpr) }
  if (key !== drawn || readout) { drawn = key; const t = performance.now(); R.render(scene()); S.ms = performance.now() - t }
  A.cv.dataset.shadow = S.name; A.cv.dataset.still = String(idle);
  chips(); A.fx.draw(A.ctx);
}
// Cards on top of the picture: the shadow now, then each clue found so far.
function chips() {
  if (!S.poly.length) return;
  let x = 8; x += clueCard(A, x, 8, S.poly, S.name === 'other' ? 'mixed shape' : S.name, true);
  const past = A.step >= 3 ? S.clues.filter(c => c.name !== S.name || A.step === 3) : [];
  if (A.narrow) x = 8;
  for (const c of past) x += clueCard(A, x, A.narrow ? 54 : 8, c.poly, (A.step === 3 && !A.narrow ? '\u2713 ' : '') + c.name, false);
}

/* ---------- touch, mouse and keys ---------- */
// A drag that starts on the toy or its shadow turns the toy. Any other drag walks round the sheet.
function grabbed(p) {
  const see = projector(stand(lens()), A.W, A.H), reach = c => { const o = see(c), e = see([c[0], c[1] + .46, c[2]]); return Math.hypot(p.x - o[0], p.y - o[1]) < Math.max(44, Math.abs(o[1] - e[1])) };
  return reach([...cast(WORLD.toy), 0]) || (!inFront() && mayPeek() && reach(WORLD.toy));
}
function gestures() {
  hands(A.cv, {
    point: A.toT, off: locked, grabs: grabbed, start: () => { plan = [] }, zoomed: zoom,
    walked: (dx, dy) => walk(-dx / A.W * 3.2, dy / A.H * 1.6),
    // The surface under the finger keeps up with the finger: distance moved, divided by the size of the toy on the screen.
    turned(dx, dy) { const c = stand(lens()), b = basis(c.eye, c.target), px = A.H / 2 / lens().h * .36; spin(b.u, dx / px, true); spin(b.r, dy / px, true) }
  });
  // The mouse shows what a drag will do: a hand on the toy or its shadow, and arrows everywhere else.
  A.cv.addEventListener('pointermove', e => { if (!e.buttons) A.cv.style.cursor = locked() ? 'default' : grabbed(A.toT(e)) ? '' : 'move' });
}
function keys(e) {
  const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (locked() || e.ctrlKey || e.metaKey || e.altKey) return;
  if (move) { e.preventDefault(); e.shiftKey ? walk(move[0] * STEP, move[1] * .15) : press(...move) } else if (e.key === '+' || e.key === '=') zoom(1.25); else if (e.key === '-') zoom(.8);
}

/* ---------- buttons ---------- */
function group(label, items, word) {
  const box = view.el('div', { class: 'fl-pick s3-row', role: 'group', 'aria-label': label }, bar); if (word) view.el('b', { 'aria-hidden': 'true' }, box, word);
  return items.map(([text, name, run]) => { const b = view.el('button', { type: 'button', class: 'lbtn', ...(name ? { 'aria-label': name, title: name } : {}) }, box, text); b.onclick = () => { run(); buttons() }; return b });
}
let turners = [], walkers = [], views = [];
function makeButtons() {
  bar = view.el('div', { class: 'fl-ctl', role: 'group', 'aria-label': 'Move things. Arrow keys turn the toy. Shift and arrow keys walk.' }, A.below); bar.addEventListener('keydown', keys);
  turners = group('Turn the toy', [['\u21ba', 'Turn left', () => press(-1, 0)], ['\u21bb', 'Turn right', () => press(1, 0)], ['\u2191', 'Tip up', () => press(0, 1)], ['\u2193', 'Tip down', () => press(0, -1)]], 'Turn');
  walkers = group('Walk and zoom', [['\u2190', 'Walk left', () => walk(-STEP, 0)], ['\u2192', 'Walk right', () => walk(STEP, 0)], ['+', 'Zoom in', () => zoom(1.25)], ['\u2212', 'Zoom out', () => zoom(.8)]], 'Walk');
  views = group('Look', [['Behind', '', behindOrFront], ['From the Sun', '', fromSun], ['Light lines', '', () => { S.lines = !S.lines; if (S.lines && inFront()) place({ ...BEHIND, fov: WIDE }); A.redraw() }]]);
  picker = view.el('div', { class: 'fl-pick s3-row', role: 'group', 'aria-label': 'Pick a toy' }, A.below);
  for (const n of NAMES) view.el('button', { type: 'button', class: 'lbtn', 'data-toy': n }, picker, say(n)).onclick = () => { plan = []; setToy(n, MIXED); view.say('Now you have the ' + say(n) + '.') };
  quiz = view.el('div', { class: 'fl-chal' }, A.below);
}
function behindOrFront() { const back = inFront(); S.sunView = false; place({ ...(back ? BEHIND : FRONT), fov: WIDE }) }
function fromSun() { S.sunView = !S.sunView; place(S.sunView ? { ...FROM_SUN, fov: FAR_AWAY } : { ...BEHIND, fov: WIDE }); if (S.sunView) view.say('From the Sun, the ' + say(S.toy) + ' hides its own shadow.') }
function buttons() {
  if (!bar) return;
  const off = locked(), hush = !mayPeek();
  turners.forEach(b => { b.disabled = off || A.step === 0 }); walkers.forEach(b => { b.disabled = off }); views.forEach(b => { b.disabled = off || hush });
  views[0].textContent = Math.cos(goal.az) > 0 ? 'Look behind' : 'Look in front';
  views[1].setAttribute('aria-pressed', String(S.sunView)); views[2].setAttribute('aria-pressed', String(S.lines));
  views.slice(1).forEach(b => b.classList.toggle('ghost', b.getAttribute('aria-pressed') !== 'true'));
  picker.hidden = A.step !== 4; quiz.hidden = A.step !== 5;
  for (const b of picker.children) { const mine = b.dataset.toy === S.toy; b.setAttribute('aria-pressed', String(mine)); b.classList.toggle('ghost', !mine) }
}
function setToy(toy, q) { S.toy = toy; S.q = S.to = q; measureShadow.key = ''; buttons(); A.redraw() }
function open(toy, q, spot) {
  wake(); Object.assign(S, { clues: [], turned: 0, made: {}, lines: false, sunView: false, open: false });
  Object.assign(goal, spot, { zoom: 1, fov: WIDE }); Object.assign(cam, goal); setToy(toy, q);
}

/* ---------- challenge: name the hidden toy ---------- */
const enough = () => S.clues.length > 1 || S.turned > 2.6;
function why(pick, toy) {
  let m='';
  const never = S.clues.find(c => !TOYS[pick].can.includes(c.name)), more = TOYS[pick].can.find(n => !S.clues.some(c => c.name === n));
  if (pick === toy) m='It could be. But one shadow is only one clue. Turn the toy first, then pick.';
  else if (never) m='Look at your clues. The ' + say(pick) + ' can never make ' + an(never.name) + '.';
  else if (pick === 'ball') m='Not the ball. A ball makes a circle every way you turn it.';
  else m='That fits so far, but it is not the only one. The ' + say(pick) + ' can make ' + an(more || 'square') + ' too. Turn the toy and look for it.';
  return m;
}
function challenge() {
  round++; const [toy, first] = ROUNDS[round % ROUNDS.length]; open(toy, POSE[toy][first], FRONT); quiz.textContent = '';
  view.el('b', {}, view.el('p', {}, quiz), 'A toy hides behind the sheet. Turn it. Collect shadow clues. What is it?');
  const row = view.el('div', { class: 'fl-pick', role: 'group', 'aria-label': 'What is hiding?' }, quiz), out = view.el('p', { class: 'fl-fb', role: 'status', 'aria-live': 'polite' }, quiz);
  for (const n of NAMES) {
    const b = view.el('button', { type: 'button', class: 'lbtn', 'data-toy': n }, row, say(n));
    b.onclick = () => {
      const good = n === toy && enough(), msg = good ? 'Yes! It is the ' + say(toy) + '. More clues, better answer. Go and look!' : why(n, toy);
      out.textContent = (good ? '\u2713 ' : '\u2717 ') + msg + ' ';
      out.scrollIntoView({ block: 'nearest' });
      if (!good) return A.sound.miss();
      for (const z of row.children) z.disabled = true;
      A.win(); S.open = true; place({ ...BEHIND, fov: WIDE }); buttons(); describe();
      view.el('button', { type: 'button', class: 'linkish' }, out, 'Next mystery \u2192').onclick = challenge;
    };
  }
  buttons();
}

/* ---------- the story ---------- */
const guess = (n, yes, no) => (A.pred[n] === STEPS[n].predict.ans ? yes : no) + ' ';
const STEPS = [
 {h:'What is hiding?', p:'The evening Sun shines on a sheet. Something behind it makes a round shadow. Guess before you look!',
  predict:{q:'What is behind the sheet?', opts:['A ball','A can','I need more clues'], ans:2}, task:'Walk round the sheet and look', show:() => play([() => place(BEHIND)]),
  start:() => open('can', POSE.can.circle, FRONT), goal:() => Math.cos(cam.az) < -.45, yay:() => guess(0, 'Good thinking!', 'Now you have seen it.') + 'It is a can. One end points at the Sun, so its shadow is a circle.'},
 {h:'Turn the can', p:'The end of the can points at the Sun. The can blocks the light, so the sheet stays dark there.',
  predict:{q:'You turn the can sideways. What will its shadow be?', opts:['Still a circle','A rectangle','A triangle'], ans:1}, task:'Turn the can to make a rectangle', show:() => play([pose(POSE.can.rectangle)]),
  start:() => { open('can', POSE.can.circle, BEHIND); S.lines = true; buttons() }, goal:() => S.name === 'rectangle', yay:() => guess(1, 'You called it!', 'Surprise!') + 'Same can, new shadow. The Sun sees its side now, not its end.'},
 {h:'Ben has an idea', p:'Ben says, \u201cTurn the ball and its shadow will change, just like the can.\u201d',
  predict:{q:'Is Ben right about the ball?', opts:['Yes, it will change','No, it stays a circle'], ans:1}, task:'Turn the ball a long way and watch', show:() => play([1, 2, 3].map(() => () => spin([.6, 1, 0], 1.2))),
  start:() => open('ball', MIXED, BEHIND), goal:() => S.turned > 3, yay:() => guess(2, 'You were right!', 'Now you have tested it.') + 'A ball is round from every side, so its shadow stays a circle.'},
 {h:'The magic block', p:'This block has a round base, a flat side and a thin top edge.',
  predict:{q:'Can this one block make a circle, a square and a triangle?', opts:['No, you need three things','Yes, one is enough'], ans:1}, task:'Turn the block to find all 3 shadows', show:() => play(['square', 'triangle', 'circle'].map(n => pose(POSE.block[n]))),
  start:() => open('block', MIXED, BEHIND), goal:() => TOYS.block.can.every(n => S.clues.some(c => c.name === n)), yay:() => guess(3, 'You knew it!', 'One block did it!') + 'Three shadows, one thing. Each shadow is one side of the story.'},
 {h:'Trick a friend', p:'Pick any toy. Look for two toys that can make the very same shadow.',
  task:'Make the same shadow with 2 toys', show:() => play([() => { setToy('can', S.q); pose(POSE.can.circle)() }, () => { setToy('hat', MIXED); pose(POSE.hat.circle)() }]),
  start:() => open('hat', MIXED, BEHIND), goal:() => Object.values(S.made).some(s => s.size > 1), yay:() => { const [shape, s] = Object.entries(S.made).find(e => e[1].size > 1), [a, b] = [...s]; return 'The ' + say(a) + ' and the ' + say(b) + ' both made ' + an(shape) + '. One shadow could not tell them apart.' }},
 {h:'Challenge', p:'Never look straight at the real Sun. It can hurt your eyes. Look at the shadows instead.', start:() => challenge()}
];
for (const x of STEPS) { x.go = () => { plan = []; x.start() }; x.onPredict = () => { buttons(); keepInView(A, glass); A.redraw() } }

/* ---------- start and stop ---------- */
function useFlat() {
  const c = view.el('canvas', { 'aria-hidden': 'true', class: 's3-pic' }); (R ? glass.replaceChild(c, R.canvas) : glass.prepend(c));
  R = flat.create(c); R.canvas = c; drawn = drawnSize = ''; A.cv.dataset.renderer = 'flat';
  const note = view.el('p', { class: 'fl-fb s3-note', role: 'status' }); note.textContent = 'This device cannot show the 3D garden, so here is a flat picture. All the steps still work.'; A.below.prepend(note);
}
function useGl() {
  const c = view.el('canvas', { 'aria-hidden': 'true', class: 's3-pic' }); let made = null;
  try { made = gl.create(c) } catch (e) { made = null }
  if (!made) return false;
  glass.prepend(c); R = made; R.canvas = c; A.cv.dataset.renderer = 'webgl2';
  // Without a graphics chip, start at the lowest moving quality.
  if (/swiftshader|llvmpipe|software|basic render/i.test(R.renderer())) { low = gl.LEVELS - 1; R.quality(0, low) }
  c.addEventListener('webglcontextlost', () => { if (!gone) { useFlat(); A.redraw() } });
  return true;
}
let gone = false;
// ?fps=1 draws all the time and shows the real frame rate, for testing on a phone.
function showSpeed() {
  readout = view.el('pre', { class: 's3-fps' }, A.below); let n = 0, ms = 0, from = performance.now();
  A.every((dt, now) => { n++; ms += S.ms || 0; if (now - from > 1000) { S.fps = n * 1000 / (now - from); readout.textContent = `${S.fps.toFixed(1)} fps, script ${(ms / n).toFixed(2)} ms\n${R.width} x ${R.height}, level ${R.level}\n${R.renderer()}`; n = ms = 0; from = now } return true });
}
function init(a) {
  A = a; glass = view.el('div', { class: 's3-glass' }); A.cv.replaceWith(glass); glass.append(A.cv); pictureFirst(A, glass, view.stops);
  if (!useGl()) useFlat();
  makeButtons(); gestures(); A.every(tick); A.cv.__S = { S, cam, goal, scene, get R() { return R }, set low(v) { low = v }, get low() { return low } };
  if (/[?&]fps=1/.test(location.search)) showSpeed();
  view.stops.push(() => { gone = true; R.dispose() });
}
FK.shell(view, { steps: STEPS, ratio: .6, get tall() { return phone.matches ? .75 : 1 }, draw, onStep: () => { buttons(); keepInView(A, glass) }, init }).start();
});
})();
