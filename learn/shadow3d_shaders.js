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
