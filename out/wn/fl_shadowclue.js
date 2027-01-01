/* Shadow lab 3D engine, part 1 of 6: small vector, matrix and quaternion helpers.
   The engine is written for the "One shadow can fool you" lab only: no libraries, no network, no textures.
   Parts load together, on demand, with learn/flag_shadowclue.js (LAB_PARTS in ext/learn_js_labs.py).
   World units are metres. x is right, y is up, the sheet hangs in the plane z = 0 and the Sun is on the -z side. */
const SHADOW3D = (() => {
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));

  // 4 x 4 matrices are column-major, as WebGL wants them.
  function mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
    return o;
  }
  function perspective(fovY, aspect, near, far) {
    const f = 1 / Math.tan(fovY / 2), d = near - far;
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / d, -1, 0, 0, 2 * far * near / d, 0]);
  }
  function ortho(halfW, halfH, near, far) {
    const d = near - far;
    return new Float32Array([1 / halfW, 0, 0, 0, 0, 1 / halfH, 0, 0, 0, 0, 2 / d, 0, 0, 0, (far + near) / d, 1]);
  }
  // Right, up and forward axes of a viewer at `eye` who looks at `target`.
  function basis(eye, target) {
    const f = unit(sub(target, eye)), r = unit(cross(f, [0, 1, 0]));
    return { r, u: cross(r, f), f };
  }
  function lookAt(eye, target) {
    const { r, u, f } = basis(eye, target);
    return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1]);
  }

  // Where a viewer stands: `az` is the walk round the sheet (0 = in front), `el` the height angle, `h` half the height in view.
  function stand({ az, el, h, fov, target }) {
    const d = h / Math.tan(fov / 2);
    return { fov, target, eye: add(target, scale([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], d)) };
  }
  // Returns a function that takes a world point to [x, y] on a W x H picture.
  function projector(cam, W, H) {
    const { r, u, f } = basis(cam.eye, cam.target), k = H / 2 / Math.tan(cam.fov / 2);
    return p => { const v = sub(p, cam.eye), z = Math.max(.01, dot(v, f)); return [W / 2 + k * dot(v, r) / z, H / 2 - k * dot(v, u) / z] };
  }

  // Quaternions are [x, y, z, w]. turn(axis, angle) follows the right-hand rule.
  function turn(axis, angle) {
    const a = unit(axis), s = Math.sin(angle / 2);
    return [a[0] * s, a[1] * s, a[2] * s, Math.cos(angle / 2)];
  }
  function qmul(a, b) {
    const q = [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
      a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
    const n = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    return q.map(v => v / n);
  }
  function rotate(q, v) {
    const t = scale(cross(q, v), 2);
    return add(add(v, scale(t, q[3])), cross(q, t));
  }
  // The angle of the turn that takes orientation a to orientation b.
  const qangle = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3])));
  function slerp(a, b, t) {
    let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    const s = d < 0 ? -1 : 1; d *= s;
    const th = Math.acos(Math.min(1, d));
    if (th < 1e-4) return b.slice();
    const wa = Math.sin((1 - t) * th) / Math.sin(th), wb = s * Math.sin(t * th) / Math.sin(th);
    return a.map((v, i) => v * wa + b[i] * wb);
  }
  // The shortest turn that takes direction a to direction b.
  function between(a, b) {
    const d = dot(unit(a), unit(b));
    if (d < -.99999) return turn([1, 0, 0], Math.PI);
    return turn(d > .99999 ? [1, 0, 0] : cross(a, b), Math.acos(Math.max(-1, Math.min(1, d))));
  }
  function mat3(q) {
    return new Float32Array([...rotate(q, [1, 0, 0]), ...rotate(q, [0, 1, 0]), ...rotate(q, [0, 0, 1])]);
  }

  // The fixed layout of the garden. The Sun is 4 degrees above the horizon: a real evening Sun, almost level.
  const SUN_EL = 4 * Math.PI / 180;
  const WORLD = {
    SUN_EL,
    sun: [0, Math.sin(SUN_EL), -Math.cos(SUN_EL)], // unit vector that points at the Sun
    SUN_RADIUS: .00465,                            // half of the Sun's 0.53 degree width, in radians
    toy: [0, 1.22, -1.05],                         // the middle of the toy, on top of its stick
    sheet: { x: 1.25, y0: .28, y1: 2 },
    post: { x: 1.52, h: 2.16, r: .034 }, line: 2.035
  };
  return { add, sub, scale, dot, cross, unit, mul, perspective, ortho, basis, lookAt, stand, projector, turn, qmul, qangle, rotate, slerp, between, mat3, WORLD };
})();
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
/* Shadow lab 3D engine, part 3 of 6: the GLSL ES 3.00 programs.
   Colours are worked out in linear light, then tone-mapped and gamma-encoded once at the end of each fragment shader. */
SHADOW3D.GLSL = (() => {
  const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
`;
  // Shared by every lit surface: the sky, the Sun's colour and the tone curve.
  const LIGHT = `
uniform vec3 uSun, uEye;
const vec3 SUNLIGHT = vec3(5.2, 3.05, 1.45);          // low Sun: blue light has been scattered out on the long path
const vec3 SKYFILL = vec3(.42, .50, .74), WARMFILL = vec3(1.0, .58, .34);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 sky(vec3 d) {
  float mu = dot(d, uSun), h = max(d.y, 0.), side = pow(.5 + .5 * mu, 3.);
  vec3 low = mix(vec3(.50, .40, .52), vec3(1.75, .86, .40), side), high = mix(vec3(.10, .17, .36), vec3(.17, .25, .46), side);
  vec3 c = mix(low, high, 1. - exp(-h * 4.2));
  c += vec3(1.5, .62, .2) * pow(max(mu, 0.), 24.) * .55 + vec3(2.6, 1.5, .7) * pow(max(mu, 0.), 700.);
  return c;
}
// Light from the whole sky that lands on a surface facing n: blue from above, warm from the sunset side, green from the grass.
vec3 fill(vec3 n) {
  vec3 c = mix(vec3(.10, .12, .05), SKYFILL, .5 + .5 * n.y);
  return c + WARMFILL * .34 * pow(max(.5 + .5 * dot(n, uSun), 0.), 2.);
}
vec3 haze(vec3 c, vec3 p) {
  vec3 d = p - uEye; d.y = .02 * length(d.xz);
  return mix(c, sky(normalize(d)) * .82, smoothstep(9., 70., length(p.xz)) * .92);
}
vec3 tone(vec3 c) { c *= .72; return pow(clamp(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0., 1.), vec3(1. / 2.2)); }
`;
  // The final colour of a pixel. A touch of noise hides the steps between neighbouring shades in the sky.
  const FILM = `vec4 film(vec3 c) { return vec4(tone(c) + (hash(gl_FragCoord.xy) - .5) / 255., 1.); }
`;
  // How much of the Sun's disc a point can see, from 0 to 1. The Sun is half a degree wide, so the soft edge of a shadow
  // grows by about 9 mm for every metre between the thing and its shadow. The blur below uses that real angle.
  const SHADE = `
uniform mat4 uLight; uniform vec4 uMap; // uMap: map width and height in metres, depth range in metres, one texel in metres
uniform sampler2DShadow uShadow; uniform sampler2D uDepth;
const vec2 DISC[8] = vec2[8](vec2(.35, .0), vec2(-.45, .41), vec2(.08, -.79), vec2(.57, .74), vec2(-.96, -.17), vec2(.84, -.42), vec2(-.32, .92), vec2(-.42, -.61));
// One quick look, used for each corner of a blade of grass.
float sunHere(vec3 p, float bias) {
  vec3 q = (uLight * vec4(p, 1.)).xyz * .5 + .5;
  return any(lessThan(q, vec3(.001))) || any(greaterThan(q, vec3(.999))) ? 1. : textureLod(uShadow, vec3(q.xy, q.z - bias / uMap.z), 0.);
}
float sunSeen(vec3 p, float bias) {
  vec3 q = (uLight * vec4(p, 1.)).xyz * .5 + .5;
  if (q.x < .001 || q.y < .001 || q.x > .999 || q.y > .999 || q.z < 0.) return 1.;
  float here = q.z - bias / uMap.z, front = 0., n = 0.;
  vec2 wide = min(.00465 * (q.z * uMap.z), .05) / uMap.xy;
  for (int i = 0; i < 8; i++) { float z = texture(uDepth, q.xy + DISC[i] * wide).r; if (z < here) { front += z; n += 1.; } }
  if (n < .5) return 1.;
  vec2 blur = max(.00465 * (q.z - front / n) * uMap.z, uMap.w * .9) / uMap.xy;
  float s = 0.;
  for (int i = 0; i < 8; i++) s += texture(uShadow, vec3(q.xy + DISC[i] * blur, min(here, .9999)));
  return s / 8.;
}
`;
  const SURFACE_VS = HEAD + `
layout(location = 0) in vec3 aPos; layout(location = 1) in vec3 aNor; layout(location = 2) in float aMat;
uniform mat4 uView; uniform mat3 uTurn; uniform vec3 uMove;
out vec3 vPos, vNor, vObj, vObjN; flat out float vMat;
void main() { vObj = aPos; vObjN = aNor; vMat = aMat; vPos = uTurn * aPos + uMove; vNor = uTurn * aNor; gl_Position = uView * vec4(vPos, 1.); }`;

  // Paint on the toys, worked out from the toy's own coordinates, so the pattern turns with the toy.
  const PAINT = `
void paint(int m, vec3 o, vec3 n, out vec3 c, out float gloss) {
  float a = atan(o.z, o.x), e = max(fwidth(o.y), .001); gloss = .25;
  if (m == 10) {
    if (abs(n.y) > .9) { float r = length(o.xz); c = vec3(.62, .64, .66) * (.86 + .14 * smoothstep(.3, .7, abs(sin(r * 62.)))); gloss = .8; }
    else { float band = smoothstep(.15 + e, .15, abs(o.y)); c = mix(vec3(.66, .06, .05), vec3(.92, .86, .70), band);
      float dots = smoothstep(.085, .075, length(vec2((fract(a * 8. / 6.28318) - .5) * .2356, o.y))); c = mix(c, vec3(.09, .30, .36), dots);
      float rim = smoothstep(.345, .35, abs(o.y)); c = mix(c, vec3(.62, .64, .66), rim); }
  } else if (m == 11) {
    float s = floor(mod(a / 6.28318 * 6. + 6., 6.)); c = s == 0. || s == 3. ? vec3(.80, .08, .06) : s == 1. || s == 4. ? vec3(.92, .88, .78) : vec3(.05, .26, .58);
    c = mix(c, vec3(.92, .70, .12), smoothstep(.30, .305, abs(o.y))); gloss = .6;
  } else if (m == 12) {
    if (n.y < -.9) c = vec3(.30, .10, .34);
    else { float s = fract(a / 6.28318 * 2. + o.y * 4.6), w = fwidth(o.y) * 5. + .01; c = mix(vec3(.05, .42, .40), vec3(.95, .84, .52), smoothstep(.5 - w, .5 + w, abs(s - .5) * 2.)); }
  } else if (m == 13) {
    float grain = .93 + .07 * noise(vec2(o.x * 9., o.y * 60. + o.z * 40.));
    c = n.y < -.9 ? vec3(.90, .62, .10) : abs(n.x) < .02 ? vec3(.06, .30, .56) : vec3(.82, .22, .07); c *= grain;
  } else {
    vec3 k = abs(n); vec2 r = k.x > .5 ? vec2(o.z, 9.) : k.y > .5 ? o.xz : vec2(o.x, 9.); float d = min(abs(r.x), abs(r.y)), w = max(fwidth(d), .001);
    c = mix(vec3(.95, .80, .30), vec3(.30, .13, .46), smoothstep(.045 - w, .045 + w, d)); gloss = .35;
  }
}`;
  const IN = `
in vec3 vPos, vNor, vObj, vObjN; flat in float vMat; out vec4 frag;
`;
  const GROUND_FS = HEAD + LIGHT + FILM + SHADE + IN + `
vec3 grassFloor(vec3 p) {
  float n = noise(p.xz * 1.3) * .6 + noise(p.xz * 5.7) * .4, far = smoothstep(2., 14., length(p.xz));
  vec3 c = mix(vec3(.035, .060, .018), vec3(.085, .110, .030), n);
  return mix(c * .8, c * 1.9 + vec3(.03, .012, 0.), far);
}
void main() {
  vec3 c = grassFloor(vPos) * (SUNLIGHT * (.16 + max(uSun.y, 0.)) * sunSeen(vPos, .012) + fill(vec3(0, 1, 0)) * .9);
  frag = film(haze(c, vPos));
}`;
  const CLOTH_FS = HEAD + LIGHT + FILM + SHADE + IN + `
// Thin cotton: about half the light bounces back and about a third comes through, spread in every direction.
vec3 cotton(vec3 p, bool sunny) {
  vec2 q = vec2(p.x, p.y); float w = max(fwidth(q.x), fwidth(q.y));
  float edge = min(min(1.25 - abs(q.x), q.y - .28), 2. - q.y), hem = 1. - smoothstep(.030, .030 + w, edge), stitch = (1. - smoothstep(.0015, .0015 + w, abs(edge - .027))) * .5;
  float weave = 1. + .05 * sin(q.x * 1570.) * sin(q.y * 1570.) * (1. - smoothstep(.0008, .002, w));
  float fold = exp(-pow((abs(q.x) - .42) * 60., 2.)) + exp(-pow((q.y - 1.14) * 60., 2.));
  float soft = 1. + .035 * (noise(q * vec2(5., 1.6)) - .5) + .05 * smoothstep(1.7, 2., q.y) * sin(q.x * 15.7);
  float sun = sunSeen(p, .05) * max(dot(uSun, vec3(0, 0, -1)), 0.);
  vec3 white = vec3(.93, .90, .84) * weave * soft;
  if (sunny) return white * (.55 * SUNLIGHT * .40 * sun + .55 * fill(vec3(0, 0, -1))) * (1. - .05 * fold) * (1. + .06 * hem - .25 * stitch);
  return white * (.36 * SUNLIGHT * .74 * sun * (1. - .42 * hem) * (1. - .10 * fold) + .50 * fill(vec3(0, 0, 1))) * (1. - .2 * stitch);
}
void main() { frag = film(cotton(vPos, uEye.z < 0.)); }`;
  // Wood, rope, pegs and the toys.
  const SOLID_FS = HEAD + LIGHT + FILM + PAINT + IN + `
void main() {
  int m = int(vMat + .5); vec3 n = normalize(vNor), v = normalize(uEye - vPos), c;
  vec3 base; float gloss = .15;
  if (m == 2) base = vec3(.30, .17, .085) * (.75 + .5 * noise(vec2(atan(vNor.z, vNor.x) * 5., vPos.y * 2.5)) + .12 * noise(vec2(vPos.x * 90., vPos.y * 9.)));
  else if (m == 3) base = vec3(.55, .50, .42);
  else if (m == 4) base = vec3(.42, .27, .14);
  else if (m == 5) base = vec3(.62, .40, .18);
  else paint(m, vObj, vObjN, base, gloss);
  // The toys are convex and nothing stands between them and the Sun, so the side that faces the Sun is fully lit.
  float lit = max(dot(n, uSun), 0.);
  vec3 glow = SUNLIGHT * .10 * max(n.z, 0.) * smoothstep(-2.2, -.2, vPos.z) * step(vPos.z, -.05);   // light bounced back by the sheet
  c = base * (SUNLIGHT * .42 * lit + fill(n) * .8 + glow);
  vec3 h = normalize(v + uSun); float shine = mix(12., 90., gloss);
  c += SUNLIGHT * lit * gloss * .12 * pow(max(dot(n, h), 0.), shine) * (shine + 2.) / 8.;
  c += sky(reflect(-v, n)) * (.03 + .25 * pow(1. - max(dot(n, v), 0.), 5.)) * gloss;
  frag = film(c);
}`;
  const DEPTH_VS = HEAD + `
layout(location = 0) in vec3 aPos; uniform mat4 uLight; uniform mat3 uTurn; uniform vec3 uMove;
void main() { gl_Position = uLight * vec4(uTurn * aPos + uMove, 1.); }`;
  const DEPTH_FS = HEAD + `void main() {}`;

  // One triangle covers the screen; each pixel looks along its own ray into the sky.
  const SKY_VS = HEAD + `
uniform vec3 uRight, uUp, uFwd; out vec3 vRay;
void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); vRay = uFwd + uRight * p.x + uUp * p.y; gl_Position = vec4(p, 1., 1.); }`;
  const SKY_FS = HEAD + LIGHT + FILM + `
in vec3 vRay; out vec4 frag;
float ridge(vec2 a, float f, float s) { return noise(a * f + s) * .6 + noise(a * f * 2.7 + s) * .3 + noise(a * f * 9. + s) * .1; }
void main() {
  vec3 d = normalize(vRay), c = sky(d); vec2 a = normalize(d.xz);
  float w = max(fwidth(d.y), .0004), streak = smoothstep(.55, .95, noise(vec2(atan(d.x, -d.z) * 2.2 + d.y * 3., d.y * 34.))) * smoothstep(.05, .16, d.y) * smoothstep(.55, .2, d.y);
  c += mix(vec3(.22, .13, .15), vec3(.95, .42, .20), pow(.5 + .5 * dot(d, uSun), 3.)) * streak * .42;
  c += vec3(60., 38., 18.) * smoothstep(cos(.0053), cos(.0046), dot(d, uSun));                       // the Sun, at its true width
  float far = .016 + .034 * ridge(a, 2.6, 3.1), near = .004 + .030 * ridge(a, 6.3, 8.7);
  vec3 low = sky(normalize(vec3(d.x, .02, d.z)));
  c = mix(c, low * .50 + vec3(.02, .02, .04), smoothstep(far + w, far - w, d.y));
  c = mix(c, low * .24 + vec3(.012, .02, .012), smoothstep(near + w, near - w, d.y));
  if (d.y < 0.) c = low * .82;
  frag = film(c);
}`;

  // Grass: each blade is a five-corner strip placed by its number alone, so no per-blade data is stored or uploaded.
  // Blades are only a few pixels wide, so the light is worked out at the corners and each pixel just takes a colour.
  const GRASS_VS = HEAD + LIGHT + SHADE + `
uniform mat4 uView; uniform float uBlades; out vec3 vCol;
float rnd(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float id = float(gl_InstanceID), u = (id + .5) / uBlades, r = .1 + 11. * pow(u, .68), a = id * 2.399963 + rnd(id) * .9;
  vec3 p = vec3(cos(a) * r, 0., sin(a) * r - .4);
  float t = float(gl_VertexID / 2) * .5, side = gl_VertexID == 4 ? 0. : float(gl_VertexID % 2) * 2. - 1., turn = rnd(id + 7.) * 6.28318;
  float tall = (.045 + .07 * rnd(id + 3.)) * (1. + .02 * r), wide = (.0042 + .0011 * r) * (1. - t * .55), lean = (rnd(id + 11.) - .3) * .07;
  vec3 across = vec3(cos(turn), 0., sin(turn)), over = vec3(-across.z, 0., across.x);
  p += across * side * wide + over * lean * t * t + vec3(0., tall * t, 0.);
  float s = sunHere(p, .012), through = pow(max(dot(normalize(p - uEye), uSun), 0.), 3.);
  vec3 c = mix(vec3(.050, .085, .022), vec3(.125, .150, .040), rnd(id + 5.)) * (.55 + .85 * t);
  c *= SUNLIGHT * s * (.24 + .60 * through * t) + fill(vec3(0, 1, 0)) * .95;
  vCol = tone(haze(c, p)); gl_Position = uView * vec4(p, 1.);
}`;
  const GRASS_FS = HEAD + `in vec3 vCol; out vec4 frag; void main() { frag = vec4(vCol, 1.); }`;

  // Light lines: flat ribbons that always face the viewer. One instance per line: start, end, and whether the toy stopped it.
  const LINE_VS = HEAD + `
layout(location = 0) in vec3 aFrom; layout(location = 1) in vec3 aTo; layout(location = 2) in float aStop;
uniform mat4 uView; uniform vec3 uEye; uniform float uWide; out float vSide; out float vStop;
void main() {
  float s = float(gl_VertexID % 2) * 2. - 1.; vec3 p = gl_VertexID < 2 ? aFrom : aTo;
  vec3 side = normalize(cross(aTo - aFrom, uEye - p)); vSide = s; vStop = aStop;
  gl_Position = uView * vec4(p + side * s * uWide * length(uEye - p), 1.);
}`;
  const LINE_FS = HEAD + `
in float vSide; in float vStop; out vec4 frag;
void main() { frag = vec4(mix(vec3(1., .90, .45), vec3(1., .42, .16), vStop), (1. - vSide * vSide * .6) * .85); }`;
  return { SURFACE_VS, GROUND_FS, CLOTH_FS, SOLID_FS, DEPTH_VS, DEPTH_FS, SKY_VS, SKY_FS, GRASS_VS, GRASS_FS, LINE_VS, LINE_FS };
})();
/* Shadow lab 3D engine, part 4 of 6: the WebGL2 renderer.
   One frame = the shadow map (only when the toy has moved) + the garden + the toy + grass + sky + optional light lines.
   Nothing is drawn while nothing changes. create() returns null when WebGL2 is missing, and the lab uses the flat picture. */
SHADOW3D.gl = (() => {
  const { GLSL, TOYS, WORLD, tube, box, mul, perspective, ortho, lookAt, basis, mat3, add, scale } = SHADOW3D;
  const STILL = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  // The shadow map looks along the light and fits tightly round everything that can cast a shadow.
  const MAP = { w: 1024, h: 768, halfW: 1.72, halfH: 1.24, near: 0, far: 6 };
  // Each level draws fewer pixels and less grass. A slow device moves at a lower level. When the picture is still it is drawn
  // once with every pixel, but with the same grass, so blades do not pop in and out.
  const QUALITY = [{ res: 1, blades: 14000 }, { res: .85, blades: 6000 }, { res: .7, blades: 2500 }, { res: .5, blades: 0 }];
  const MAX_PIXELS = 2.2e6;

  function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error('shader: ' + gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join(' ') + gl.getProgramInfoLog(p));
    }
    const at = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(p, i); at[u.name] = gl.getUniformLocation(p, u.name) }
    return { p, at };
  }

  // Everything that never moves, as [mesh, material] pairs: the cloth first, then solid things, then the ground.
  function gardenParts() {
    const { sheet, post, line, toy } = WORLD, parts = [], cloth = [], ground = [];
    const quad = (o, a, b, c, d, n) => [a, b, c, a, c, d].forEach(p => o.push(...p, ...n));
    quad(cloth, [-sheet.x, sheet.y0, 0], [sheet.x, sheet.y0, 0], [sheet.x, sheet.y1, 0], [-sheet.x, sheet.y1, 0], [0, 0, -1]);
    parts.push([cloth, 1]);
    for (const s of [-1, 1]) {
      parts.push([tube(post.r, post.r * .9, post.h, undefined, [s * post.x, post.h / 2, 0]).v, 2]);
      parts.push([tube(post.r * 1.35, 0, .06, undefined, [s * post.x, post.h + .03, 0]).v, 2]);
    }
    parts.push([box(post.x * 2, .009, .009, undefined, [0, line, 0]).v, 3]);
    parts.push([box(sheet.x * 2 + .1, .022, .022, undefined, [0, sheet.y0, 0]).v, 4]);   // a rod keeps the sheet flat
    for (const x of [-1.2, -.6, 0, .6, 1.2]) parts.push([box(.026, .1, .034, undefined, [x, sheet.y1 + .012, 0]).v, 5]);
    parts.push([tube(.012, .011, toy[1], undefined, [toy[0], toy[1] / 2, toy[2]]).v, 4]);
    quad(ground, [-90, 0, -90], [90, 0, -90], [90, 0, 90], [-90, 0, 90], [0, 1, 0]);
    parts.push([ground, 0]);
    return parts;
  }
  function pack(parts) {
    const data = [], range = [];
    for (const [v, mat] of parts) {
      range.push([data.length / 7, v.length / 6]);
      for (let i = 0; i < v.length; i += 6) data.push(v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5], mat);
    }
    return { data: new Float32Array(data), range };
  }
  function upload(gl, data, sizes, perInstance) {
    const vao = gl.createVertexArray(), buf = gl.createBuffer(), stride = sizes.reduce((a, b) => a + b, 0) * 4;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, perInstance ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    let off = 0;
    sizes.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride, off); if (perInstance) gl.vertexAttribDivisor(i, 1); off += n * 4 });
    gl.bindVertexArray(null);
    return { vao, buf };
  }

  function create(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const P = { cloth: program(gl, GLSL.SURFACE_VS, GLSL.CLOTH_FS), solid: program(gl, GLSL.SURFACE_VS, GLSL.SOLID_FS), ground: program(gl, GLSL.SURFACE_VS, GLSL.GROUND_FS),
      depth: program(gl, GLSL.DEPTH_VS, GLSL.DEPTH_FS), sky: program(gl, GLSL.SKY_VS, GLSL.SKY_FS), grass: program(gl, GLSL.GRASS_VS, GLSL.GRASS_FS), line: program(gl, GLSL.LINE_VS, GLSL.LINE_FS) };
    const garden = pack(gardenParts()), names = Object.keys(TOYS), toys = pack(names.map(k => [TOYS[k].mesh.v, TOYS[k].mat]));
    // The ground is left out of the shadow map: nothing lies below it.
    const solidAt = garden.range[1][0], groundAt = garden.range[garden.range.length - 1][0], gardenEnd = garden.data.length / 7;
    const gardenVao = upload(gl, garden.data, [3, 3, 1]).vao, toyVao = upload(gl, toys.data, [3, 3, 1]).vao;
    const lines = upload(gl, new Float32Array(7 * 400), [3, 3, 1], true), empty = gl.createVertexArray();

    // The same depth texture is read two ways: compared (for soft shadow edges) and raw (to find what blocks the Sun).
    const map = gl.createTexture(), fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, map); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, MAP.w, MAP.h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('shadow map not supported');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const reader = (filter, compare) => {
      const s = gl.createSampler();
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.samplerParameteri(s, k, filter);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.samplerParameteri(s, k, gl.CLAMP_TO_EDGE);
      if (compare) { gl.samplerParameteri(s, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.samplerParameteri(s, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL) }
      return s;
    };
    [[0, reader(gl.LINEAR, true)], [1, reader(gl.NEAREST, false)]].forEach(([unit, s]) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, map); gl.bindSampler(unit, s) });

    const middle = [0, 1.1, -.4], light = mul(ortho(MAP.halfW, MAP.halfH, MAP.near, MAP.far), lookAt(add(middle, scale(WORLD.sun, 3)), middle));
    for (const k of ['cloth', 'ground', 'grass']) {
      const { p, at } = P[k]; gl.useProgram(p);
      gl.uniform1i(at.uShadow, 0); gl.uniform1i(at.uDepth, 1); gl.uniformMatrix4fv(at.uLight, false, light);
      gl.uniform4f(at.uMap, MAP.halfW * 2, MAP.halfH * 2, MAP.far - MAP.near, MAP.halfW * 2 / MAP.w);
    }
    for (const k of ['cloth', 'solid', 'ground', 'grass', 'sky']) { gl.useProgram(P[k].p); gl.uniform3fv(P[k].at.uSun, WORLD.sun) }
    gl.useProgram(P.depth.p); gl.uniformMatrix4fv(P.depth.at.uLight, false, light);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);

    const G = { gl, level: 0, grass: 0, frames: 0, mapDraws: 0, width: 0, height: 0 };
    let mapKey = '', cssW = 0, cssH = 0, ratio = 1;

    G.resize = (w, h, dpr) => {
      cssW = w; cssH = h; ratio = Math.min(2, dpr);
      const k = Math.min(ratio, Math.sqrt(MAX_PIXELS / (w * h))) * QUALITY[G.level].res, W = Math.max(1, Math.round(w * k)), H = Math.max(1, Math.round(h * k));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H }
      G.width = W; G.height = H;
    };
    G.quality = (level, grass) => { G.level = level; G.grass = grass; if (cssW) G.resize(cssW, cssH, ratio) };

    function drawToy(at, toy, m) {
      const [first, count] = toys.range[names.indexOf(toy)];
      gl.bindVertexArray(toyVao); gl.uniformMatrix3fv(at.uTurn, false, m); gl.uniform3fv(at.uMove, WORLD.toy); gl.drawArrays(gl.TRIANGLES, first, count);
    }
    function drawMap(toy, m) {
      const { p, at } = P.depth;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, MAP.w, MAP.h); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(p); gl.uniformMatrix3fv(at.uTurn, false, STILL); gl.uniform3f(at.uMove, 0, 0, 0);
      gl.bindVertexArray(gardenVao); gl.drawArrays(gl.TRIANGLES, 0, groundAt);
      drawToy(at, toy, m);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); G.mapDraws++;
    }

    // cam: {eye, target, fov}. toy: a key of TOYS, or null. turned: its quaternion. rays: [[from, to, stopped], ...]
    G.render = ({ cam, toy, turned, rays }) => {
      if (gl.isContextLost()) return;
      const m = mat3(turned), key = toy + turned.map(v => v.toFixed(5)).join(), aspect = G.width / G.height, away = Math.hypot(...cam.eye);
      if (key !== mapKey) { gl.depthMask(true); drawMap(toy, m); mapKey = key }
      const view = mul(perspective(cam.fov, aspect, Math.max(.1, away - 14), away + 120), lookAt(cam.eye, cam.target));
      gl.viewport(0, 0, G.width, G.height); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // Near things first, so hidden ground and sky pixels are never shaded.
      const use = k => { gl.useProgram(P[k].p); gl.uniformMatrix4fv(P[k].at.uView, false, view); gl.uniform3fv(P[k].at.uEye, cam.eye); return P[k].at };
      const part = (at, from, to) => { gl.uniformMatrix3fv(at.uTurn, false, STILL); gl.uniform3f(at.uMove, 0, 0, 0); gl.bindVertexArray(gardenVao); gl.drawArrays(gl.TRIANGLES, from, to - from) };
      let at = use('solid');
      drawToy(at, toy, m); part(at, solidAt, groundAt);
      part(use('cloth'), 0, solidAt);
      at = use('grass'); gl.uniform1f(at.uBlades, QUALITY[G.grass].blades);
      gl.bindVertexArray(empty); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 5, QUALITY[G.grass].blades);
      part(use('ground'), groundAt, gardenEnd);

      const b = basis(cam.eye, cam.target), t = Math.tan(cam.fov / 2);
      at = P.sky.at; gl.useProgram(P.sky.p); gl.bindVertexArray(empty); gl.uniform3fv(at.uFwd, b.f); gl.uniform3fv(at.uRight, scale(b.r, t * aspect)); gl.uniform3fv(at.uUp, scale(b.u, t));
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (rays && rays.length) {
        at = use('line'); gl.uniform1f(at.uWide, .0042 * Math.tan(cam.fov / 2));
        gl.bindVertexArray(lines.vao); gl.bindBuffer(gl.ARRAY_BUFFER, lines.buf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(rays.flatMap(r => [...r[0], ...r[1], r[2]])));
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, rays.length);
        gl.disable(gl.BLEND); gl.depthMask(true);
      }
      gl.bindVertexArray(null); G.frames++;
    };
    G.renderer = () => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) };
    G.dispose = () => { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext() };
    return G;
  }
  return { create, LEVELS: QUALITY.length };
})();
/* Shadow lab 3D engine, part 5 of 6: the flat picture, for browsers without WebGL2.
   It has the same small interface as the WebGL renderer and uses the same true outlines, so every step still works. */
SHADOW3D.flat = (() => {
  const { TOYS, WORLD, cast, outline, projector, rotate, add, sub, dot, cross } = SHADOW3D;
  const PAINT = { can: [196, 52, 42], ball: [52, 122, 190], hat: [38, 140, 130], block: [226, 118, 44], box: [128, 74, 160] };
  const { sheet, post, line, toy: at } = WORLD;

  function create(canvas) {
    const g = canvas.getContext('2d'), F = { flat: true, level: 0, frames: 0, mapDraws: 0, width: 0, height: 0 };
    let W = 1, H = 1;
    F.resize = (w, h, dpr) => { const k = Math.min(2, dpr); W = w; H = h; F.width = canvas.width = Math.round(w * k); F.height = canvas.height = Math.round(h * k); g.setTransform(k, 0, 0, k, 0, 0) };
    F.quality = () => {}; F.dispose = () => {}; F.renderer = () => '2D canvas (no WebGL)';

    function shape(points, fill) {
      g.beginPath(); points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill();
    }
    function rod(a, b, width, colour) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineWidth = width; g.strokeStyle = colour; g.stroke() }

    F.render = ({ cam, toy, turned, rays }) => {
      const see = projector(cam, W, H), behind = cam.eye[2] < 0, px = see([0, 1, 0])[1] - see([0, 2, 0])[1];
      const horizon = Math.max(0, Math.min(H, H / 2 - (cam.eye[1] - cam.target[1]) / Math.hypot(...sub(cam.eye, cam.target)) * H / 2 / Math.tan(cam.fov / 2)));
      g.fillStyle = behind ? '#a9a2c4' : '#efc79a'; g.fillRect(0, 0, W, horizon);
      g.fillStyle = '#5d6b2c'; g.fillRect(0, horizon, W, H - horizon);

      const drawSheet = () => {
        for (const s of [-1, 1]) rod(see([s * post.x, 0, 0]), see([s * post.x, post.h, 0]), Math.max(3, post.r * 2 * px), '#6d4522');
        rod(see([-post.x, line, 0]), see([post.x, line, 0]), 2, '#4a3a2a');
        shape([[-1, sheet.y0], [1, sheet.y0], [1, sheet.y1], [-1, sheet.y1]].map(([s, y]) => see([s * sheet.x, y, 0])), '#f3e6cc');
        const dark = behind ? '#94867d' : '#566072', foot = cast([at[0], .2, at[2]]);
        rod(see([foot[0], Math.max(sheet.y0, foot[1]), 0]), see([...cast(at), 0]), Math.max(2, .024 * px), dark);
        shape(outline(toy, turned).map(([x, y]) => see([x, y, 0])), dark);
      };
      const drawToy = () => {
        rod(see([at[0], 0, at[2]]), see(at), Math.max(2, .026 * px), '#8a5a2c');
        // The toys are convex, so the faces that point at the viewer never hide each other.
        const v = TOYS[toy].mesh.v, corner = i => add(rotate(turned, [v[i], v[i + 1], v[i + 2]]), at), base = PAINT[toy];
        for (let i = 0; i < v.length; i += 18) {
          const a = corner(i), b = corner(i + 6), c = corner(i + 12), n = cross(sub(b, a), sub(c, a));
          if (dot(n, sub(cam.eye, a)) <= 0) continue;
          const light = .62 + .5 * Math.max(0, dot(n, WORLD.sun) / Math.hypot(...n)), fill = `rgb(${base.map(x => Math.min(255, Math.round(x * light)))})`;
          shape([a, b, c].map(see), fill); g.lineWidth = .8; g.strokeStyle = fill; g.stroke();
        }
      };
      if (behind) { drawSheet(); drawToy() } else { drawToy(); drawSheet() }
      for (const [from, to, stopped] of rays || []) rod(see(from), see(to), 2, stopped ? '#ff9d5c' : '#ffe27a');
      F.frames++;
    };
    return F;
  }
  return { create };
})();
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
