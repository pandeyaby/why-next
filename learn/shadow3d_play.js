/* Shadow lab 3D engine, part 6 of 6: poses for each named shadow, light lines, clue cards, the phone layout, and touch and mouse handling.
   The poses are only used to set a scene up. The outline maths in shadow3d_shapes.js still decides what each shadow is called. */
Object.assign(SHADOW3D, (() => {
  const { WORLD, between, turn, qmul, firstHit } = SHADOW3D, UP = [0, 0, 0, 1], QUARTER = turn([0, 1, 0], Math.PI / 2);
  const AIM = between([0, 1, 0], WORLD.sun), BASE = between([0, -1, 0], WORLD.sun);   // top at the Sun, base at the Sun
  const POSE = {
    can: { circle: AIM, rectangle: qmul(QUARTER, AIM) }, ball: { circle: UP }, hat: { circle: AIM, triangle: UP },
    block: { circle: BASE, square: UP, triangle: QUARTER }, box: { rectangle: UP, square: turn([0, 1, 0], Math.PI / 4) }
  };
  const MIXED = qmul(turn([1, 0, 0], .5), turn([0, 1, 0], .6));

  // Fifteen level lines of sunlight, as [from, to, stopped]. Each ends where it meets the toy, or else where it meets the sheet.
  function sunlines(toy, q) {
    const { sun } = WORLD, dir = sun.map(v => -v), out = [], back = 2.2;
    for (const y of [-.42, -.21, 0, .21, .42]) for (const x of [-.44, 0, .44]) {
      const from = [x, y, 0].map((v, i) => v + WORLD.toy[i] + sun[i] * back), hit = firstHit(toy, q, from, dir), far = hit || -from[2] / dir[2];
      out.push([from, from.map((v, i) => v + dir[i] * far), hit ? 1 : 0]);
    }
    return out;
  }

  // One finger or the mouse turns the toy (when `grabs` says it started there) or walks round. Two fingers zoom.
  function hands(cv, { point, off, grabs, start, turned, walked, zoomed }) {
    const on = new Map(); let mode = '', apart = 0;
    const spread = () => { const [a, b] = [...on.values()]; return Math.hypot(a.x - b.x, a.y - b.y) };
    // Up and down swipes that start away from the toy still scroll the page. touch-action alone cannot tell toy from grass.
    cv.style.touchAction = 'pan-y';
    cv.addEventListener('touchstart', e => { if (!off() && (e.touches.length > 1 || grabs(point(e.touches[0])))) e.preventDefault() }, { passive: false });
    cv.addEventListener('pointerdown', e => {
      if (off()) return;
      const p = point(e); on.set(e.pointerId, p);
      try { cv.setPointerCapture(e.pointerId) } catch (_) { /* the pointer has already gone */ }
      if (on.size === 2) { mode = 'pinch'; apart = spread(); return }
      mode = grabs(p) ? 'turn' : 'walk'; start();
    });
    cv.addEventListener('pointermove', e => {
      const was = on.get(e.pointerId); if (!was || !mode) return;
      const p = point(e), dx = p.x - was.x, dy = p.y - was.y; on.set(e.pointerId, p);
      if (mode === 'pinch') { const d = spread(); if (apart > 0) zoomed(d / apart); apart = d }
      else if (mode === 'turn') turned(dx, dy);
      else walked(dx, e.pointerType === 'touch' ? 0 : dy);
    });
    // After a pinch, the finger that is still down does nothing until it lifts, so the view does not jump.
    const up = e => { if (on.delete(e.pointerId)) mode = '' };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  // A small card on top of the picture: the true outline of a shadow, and its name. Returns the width it used.
  function clueCard(A, x, y, poly, label, lit) {
    const g = A.ctx, pic = A.narrow ? (lit ? 30 : 22) : 40; g.font = `700 ${A.narrow ? 14 : 16}px Nunito,system-ui,sans-serif`;
    const w = pic + g.measureText(label).width + (A.narrow ? 20 : 26), h = pic + 10;
    A.paint.rrect(x, y, w, h, 12); g.fillStyle = lit ? 'rgba(255,247,228,.95)' : 'rgba(30,26,40,.82)'; g.fill();
    const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = (pic - 4) / Math.max(x1 - x0, y1 - y0), cx = x + 7 + pic / 2, cy = y + h / 2;
    g.beginPath(); poly.forEach(([u, v]) => g.lineTo(cx + (u - (x0 + x1) / 2) * k, cy - (v - (y0 + y1) / 2) * k)); g.closePath();
    g.fillStyle = lit ? '#4a5068' : '#c9cfe6'; g.fill();
    g.fillStyle = lit ? '#2a2118' : '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(label, x + pic + (A.narrow ? 11 : 14), y + h / 2 + 1);
    return w + 6;
  }

  // On a phone the picture comes first and stays in view (vis.css, .s3-first) while the question, buttons and answers scroll under it.
  // The parts are moved in the page, not just drawn in another order, so reading and tab order match what the child sees.
  const phone = matchMedia('(max-width:760px)');
  function pictureFirst(A, glass, stops) {
    const wrap = A.stage.parentElement, story = wrap.querySelector('.fl-story'), dots = wrap.querySelector('.fl-top');
    const arrange = () => {
      A.fig.classList.toggle('s3-first', phone.matches);
      if (phone.matches) { wrap.prepend(glass); wrap.append(dots) } else { A.stage.prepend(glass); story.prepend(dots) }
    };
    // The page only scrolls by itself once the child has used the lab, never while the lesson is opening.
    A.fig.addEventListener('click', () => { A.used = true }, { capture: true, once: true });
    arrange(); phone.addEventListener('change', arrange); stops.push(() => phone.removeEventListener('change', arrange));
  }
  // Keep what the child needs next beside the picture on a phone: the heading of a new step, and always the question or the task.
  // Waits for the next frame, because the kit adds the question and the task after it has told the lab about them.
  function keepInView(A, glass) {
    if (!A.fig.classList.contains('s3-first')) return;
    requestAnimationFrame(() => {
      const edge = glass.getBoundingClientRect().bottom, title = A.fig.querySelector('.fl-h'), card = [...A.fig.querySelectorAll('.fl-pred,.fl-task')].pop();
      if (title.getBoundingClientRect().top < edge) title.scrollIntoView({ block: 'start' });
      if (card && A.used) card.scrollIntoView({ block: 'nearest' });
    });
  }
  return { POSE, MIXED, sunlines, hands, clueCard, pictureFirst, keepInView, phone };
})());
