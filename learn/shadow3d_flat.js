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
