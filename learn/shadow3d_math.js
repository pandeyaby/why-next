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
