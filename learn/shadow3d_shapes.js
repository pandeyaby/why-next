/* Shadow lab 3D engine, part 2 of 6: the toys, and the true outline of each toy's shadow.
   Every toy is convex, so the outline of its shadow is the convex hull of its corners slid along the light onto the sheet.
   The lab names a shadow by measuring that outline. It never looks up an answer from the toy's pose. */
Object.assign(SHADOW3D, (() => {
  const { sub, cross, unit, dot, rotate, WORLD } = SHADOW3D, TAU = Math.PI * 2, ROUND = 56;

  // A mesh is a flat list of triangles: position (3) and normal (3) for each corner.
  function builder() {
    const v = [];
    const tri = (a, b, c, na, nb, nc) => {
      const flat = unit(cross(sub(b, a), sub(c, a)));
      [[a, na], [b, nb || na], [c, nc || na]].forEach(([p, n]) => v.push(...p, ...(n || flat)));
    };
    return { v, tri, quad(a, b, c, d, n) { tri(a, b, c, n); tri(a, c, d, n) } };
  }
  const ringPoint = (r, y, k) => [r * Math.cos(k * TAU / ROUND), y, r * Math.sin(k * TAU / ROUND)];

  // Tins, cones and thin rods: two rings joined by a smooth side, with flat ends. A ring of radius 0 is a point.
  function tube(r0, r1, h, m = builder(), at = [0, 0, 0]) {
    const lift = p => [p[0] + at[0], p[1] + at[1], p[2] + at[2]], tilt = (r0 - r1) / h;
    for (let k = 0; k < ROUND; k++) {
      const a = lift(ringPoint(r0, -h / 2, k)), b = lift(ringPoint(r0, -h / 2, k + 1));
      const c = lift(ringPoint(r1, h / 2, k + 1)), d = lift(ringPoint(r1, h / 2, k));
      const n = j => { const p = ringPoint(1, tilt, j); return unit(p) };
      if (r1 > 0) { m.tri(a, d, c, n(k), n(k), n(k + 1)); m.tri(a, c, b, n(k), n(k + 1), n(k + 1)) } else m.tri(a, d, b, n(k), n(k + .5), n(k + 1));
      if (r0 > 0) m.tri(lift([0, -h / 2, 0]), a, b, [0, -1, 0]);
      if (r1 > 0) m.tri(lift([0, h / 2, 0]), c, d, [0, 1, 0]);
    }
    return m;
  }
  function ball(r) {
    const m = builder(), rows = 28, at = (i, k) => {
      const t = i * Math.PI / rows, p = ringPoint(Math.sin(t), Math.cos(t), k);
      return [p.map(x => x * r), p];
    };
    for (let i = 0; i < rows; i++) for (let k = 0; k < ROUND; k++) {
      const [a, na] = at(i, k), [b, nb] = at(i, k + 1), [c, nc] = at(i + 1, k + 1), [d, nd] = at(i + 1, k);
      if (i > 0) m.tri(a, b, c, na, nb, nc);
      if (i < rows - 1) m.tri(a, c, d, na, nc, nd);
    }
    return m;
  }
  function box(x, y, z, m = builder(), at = [0, 0, 0]) {
    const half = [x / 2, y / 2, z / 2];
    for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) {
      const u = (ax + 1) % 3, w = (ax + 2) % 3, n = [0, 0, 0]; n[ax] = s;
      const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
        const p = at.slice(); p[ax] += s * half[ax]; p[u] += i * half[u]; p[w] += j * half[w]; return p;
      });
      m.quad(...(s > 0 ? c : c.reverse()), n);
    }
    return m;
  }
  // The magic block: a round base and a straight top edge as long as the base is wide, joined by the tightest skin.
  // From below it is a circle, from the front a square, from the side a triangle.
  function plug(r) {
    const m = builder(), top = s => [s * r, r, 0], base = a => [r * Math.cos(a), -r, r * Math.sin(a)];
    for (const s of [-1, 1]) for (let k = 0; k < ROUND / 2; k++) {
      const a0 = -Math.PI / 2 + k * TAU / ROUND, at = a => (s > 0 ? a : Math.PI - a);
      const skin = a => { const n = unit(cross(sub(top(s), base(at(a))), [-Math.sin(at(a)), 0, Math.cos(at(a))])); return dot(n, base(at(a))) + n[1] * r > 0 ? n : n.map(x => -x) };
      const a1 = a0 + TAU / ROUND, [p, q] = s > 0 ? [a1, a0] : [a0, a1];
      m.tri(top(s), base(at(p)), base(at(q)), skin((p + q) / 2), skin(p), skin(q));
    }
    for (const z of [-1, 1]) m.tri(top(z), top(-z), [0, -r, z * r], unit([0, 1, 2 * z]));
    for (let k = 0; k < ROUND; k++) m.tri([0, -r, 0], base(k * TAU / ROUND), base((k + 1) * TAU / ROUND), [0, -1, 0]);
    return m;
  }

  // `can` lists every named shadow a toy is able to make; tests check the lists by trying thousands of poses.
  const TOYS = {
    can: { name: 'can', mat: 10, mesh: tube(.3, .3, .74), can: ['circle', 'rectangle'] },
    ball: { name: 'ball', mat: 11, mesh: ball(.34), can: ['circle'] },
    hat: { name: 'party hat', mat: 12, mesh: tube(.34, 0, .76), can: ['circle', 'triangle'] },
    block: { name: 'magic block', mat: 13, mesh: plug(.34), can: ['circle', 'square', 'triangle'] },
    box: { name: 'box', mat: 14, mesh: box(.54, .72, .44), can: ['square', 'rectangle'] }
  };
  for (const t of Object.values(TOYS)) {
    const seen = new Map(), v = t.mesh.v;
    for (let i = 0; i < v.length; i += 6) seen.set([0, 1, 2].map(j => v[i + j].toFixed(4)).join(), v.slice(i, i + 3));
    t.points = [...seen.values()];
  }

  // Slide a world point along the light until it meets the sheet (z = 0). Returns [x, y] on the sheet.
  const cast = p => [p[0], p[1] + p[2] * Math.tan(WORLD.SUN_EL)];

  function hull(points) {
    const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = list => {
      const o = [];
      for (const q of list) {
        while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (q[1] - o[o.length - 2][1]) <= (o[o.length - 1][1] - o[o.length - 2][1]) * (q[0] - o[o.length - 2][0])) o.pop();
        o.push(q);
      }
      return o.slice(0, -1);
    };
    return half(p).concat(half(p.reverse()));
  }
  const outline = (toy, q) => hull(TOYS[toy].points.map(p => { const r = rotate(q, p); return cast([r[0] + WORLD.toy[0], r[1] + WORLD.toy[1], r[2] + WORLD.toy[2]]) }));

  const triArea = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
  function measure(poly) {
    let area = 0, edge = 0, box = { area: Infinity, ratio: 1 }, tri = 0;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      area += (a[0] * b[1] - b[0] * a[1]) / 2; edge += len;
      if (len < 1e-6) continue;
      // The tightest box round a convex outline always lies along one of its edges.
      const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of poly) { const s = p[0] * ux + p[1] * uy, t = p[1] * ux - p[0] * uy; x0 = Math.min(x0, s); x1 = Math.max(x1, s); y0 = Math.min(y0, t); y1 = Math.max(y1, t) }
      const w = x1 - x0, h = y1 - y0;
      if (w * h < box.area) box = { area: w * h, ratio: Math.max(w, h) / Math.min(w, h) };
    }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) tri = Math.max(tri, triArea(poly[i], poly[j], poly[k]));
    return { round: 4 * Math.PI * area / (edge * edge), fillsBox: area / box.area, ratio: box.ratio, fillsTri: tri / area };
  }
  // Name an outline by how round it is and how well it fills a box or a triangle. The limits allow a turn that is
  // about 8 to 11 degrees off, so a child does not need perfect aim. Anything between two shapes is 'other'.
  function classify(poly) {
    const m = measure(poly);
    if (m.round > .985 && m.ratio < 1.16) return 'circle';
    if (m.fillsTri > .88) return 'triangle';
    if (m.fillsBox > .965) return m.ratio < 1.15 ? 'square' : 'rectangle';
    return 'other';
  }

  // Where a straight ray from `from` along `dir` first meets the turned toy, or null when it misses.
  function firstHit(toy, q, from, dir) {
    const back = [-q[0], -q[1], -q[2], q[3]], o = rotate(back, sub(from, WORLD.toy)), d = rotate(back, dir), v = TOYS[toy].mesh.v;
    let best = Infinity;
    for (let i = 0; i < v.length; i += 18) {
      const a = [v[i], v[i + 1], v[i + 2]], e1 = [v[i + 6] - a[0], v[i + 7] - a[1], v[i + 8] - a[2]], e2 = [v[i + 12] - a[0], v[i + 13] - a[1], v[i + 14] - a[2]];
      const h = cross(d, e2), det = dot(e1, h); if (Math.abs(det) < 1e-9) continue;
      const s = sub(o, a), u = dot(s, h) / det; if (u < 0 || u > 1) continue;
      const c = cross(s, e1), w = dot(d, c) / det; if (w < 0 || u + w > 1) continue;
      const t = dot(e2, c) / det; if (t > 0 && t < best) best = t;
    }
    return best < Infinity ? best : null;
  }
  return { TOYS, tube, box, cast, hull, outline, measure, classify, firstHit };
})());
