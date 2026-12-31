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
