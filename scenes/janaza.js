// التشييع (al-Irshad 2:17–19), Safar 50 AH, Medina, painted as one place through one day. World in metres, the camera always
// looks west: x north (right), y up, z west (away). The open court of al-Balat east of the Prophet's mosque; the mosque's east
// wall of mud brick with its gate, and against it the low rooms of the Prophet's wives under eaves of palm fronds (no dome and
// no minaret: both came later). On the court's north side his house. The bier, draped in green with a gold edge, comes out of
// the door on four bearers' shoulders; the body is never drawn. Al-Husayn walks before it (Holy.draw, who 'husayn'); Banu
// Hashim follow. Banu Umayya gather at the gate in arms, swords and spears, and come out to block the way; a woman on a mule
// (a faceless cloaked figure) rides up from the left; Marwan lifts his sword; Ibn 'Abbas steps between them, then turns to
// her; al-Husayn steps before the bier for his oath. The procession turns from the mosque and goes east through the town and
// the gardens to al-Baqi', the camera backing before it while the sun goes west; by the grave of Fatima bint Asad the bier is
// set down, the mourners close round, and a fresh mound stands beside hers at sunset. Everyone but al-Husayn is a faceless
// robed figure. No arrows (al-Irshad has none). The sun is composed for the picture, not surveyed: it rakes the court from the
// left, then stands low ahead. Everything follows from p; t only moves cloth, dust and the glint of iron.
//   -.05–.02  low morning sun on the court and the house      .02–.30  the bier comes out and goes toward the gate
//   .11–.21   Banu Umayya gather at the gate in arms          .215–.29 they come out and block the way
//   .305–.375 the woman on the mule rides up                  .415–.44 Marwan steps out, sword raised (lowered .62–.66)
//   .50–.535  Ibn 'Abbas steps between                        .655–.68 he turns to her
//   .765–.79  al-Husayn steps before the bier (the oath)      .845–.94 out through the town to al-Baqi', the sun going west
//   .845–.9   she rides back the way she came                 .94–.955 the bier set down by the open grave
//   .955–.99  ten mourners close before the bier and hide it, then file off: a mound beside hers      .97–1.05 sunset, the first stars
// Because the camera never turns, a wall that faces east stays a plain rectangle on the screen: walls are painted once into an
// atlas and laid in place, the ground is one tile laid in rows by its distance, and the hour's light is multiplied over both.
(() => {
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const tone = (x) => 255 * (1 - Math.exp(-1.15 * x));
  const hx = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const sprite = (stops, n = 64) => { const c = mk(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([o, col]) => q.addColorStop(o, col)); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; };
  const hull = (P) => { // convex hull of points
    const s = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = [], up = [];
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    for (const q of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = s.length - 1; i >= 0; i--) { const q = s[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    lo.pop(); up.pop();
    return lo.concat(up);
  };
  // core.js's rng is a plain LCG and lays scattered points on a lattice: this scene has its own generator
  const rand = (sd) => () => { sd = sd + 0x6d2b79f5 | 0; let q = Math.imul(sd ^ sd >>> 15, 1 | sd); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
  const R = rand(5050);

  // ---------- routes: polylines in (x, z) ----------
  const route = (P) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, len: L[L.length - 1] }; };
  const along = (r, s) => {
    s = Math.max(0, Math.min(r.len, s)); let i = 1; while (i < r.P.length - 1 && r.L[i] < s) i++;
    const a = r.P[i - 1], b = r.P[i], k = (s - r.L[i - 1]) / ((r.L[i] - r.L[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  const tang = (r, s) => { const a = along(r, s - 1.3), b = along(r, s + 1.3), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };

  // ---------- the place and the people ----------
  const WALLZ = 55, WALLH = 3.8, GX = -5;           // the mosque's east wall and its gate
  const DOORZ = 46.6, PZ = 44.6, HALT = 2.2;        // the front of his house; the procession's line across the court, where al-Husayn stops
  const R1 = route([[17.5, 50.5], [17.5, PZ], [HALT, PZ]]); // out of his door, then south along the court toward the gate
  const R2 = route([[5.4, 42], [5, 34], [5, 6], [4.6, -20], [3.6, -42], [2.4, -52], [-1.6, -59.4], [-11.4, -59.9]]); // east to al-Baqi' (each joins it from where he stood)
  const GRAVE = [-7, -57], FBA = [-9.2, -56.8];     // his grave, beside his grandmother Fatima bint Asad's
  const BIER_OFF = 2.5;
  const AISHA = [[-14, 45.2], [-5.7, 44.7]];
  const MARWAN = { s: [GX + .4, 56.6], g: [-3, 50.4], f: [-1.7, 45.7], st: [-1.15, 45.2] };
  const IA_TO = [[.5, 44.95], [-3, 44.35]];         // Ibn 'Abbas: between them, then toward her
  const CLOAK = ['#8a6a48', '#5b4632', '#a88a5e', '#6d3f2c', '#4a4442', '#74603f', '#b79c72', '#4f5548', '#94603c', '#5a4636', '#6a6a62', '#c4ad86'].map(hx);
  const TUNIC = ['#d8c6a2', '#c2a878', '#a5835a', '#b9ab92', '#8d765a', '#cdb58c'].map(hx);
  const HEAD = ['#cfc0a0', '#b59f7a', '#8c7452', '#d9ccb0', '#7b3f2d', '#a39274', '#4c5a4a'].map(hx);
  const ARMOUR = ['#5a2f26', '#3f3230', '#6b4a30', '#46382e', '#702f24', '#54483c', '#39404a'].map(hx);
  const pick = (A) => A[(R() * A.length) | 0];
  const dress = (o = {}) => ({ h: 1.64 + R() * .16, w: .95 + R() * .14, kind: (R() * 3) | 0, turban: R() < .62, cloak: pick(CLOAK), tunic: pick(TUNIC), head: pick(HEAD), ph: R() * TAU, ...o });
  const MOURN = Array.from({ length: 16 }, (_, i) => ({ ...dress(), off: 5.0 + i * .44 + R() * .2, side: (i % 2 ? .75 : -.55) + (R() - .5) * .9, off2: 6.4 + i * .56 + R() * .3, side2: (i % 2 ? .75 : -.75) + (R() - .5) * .6 }));
  const IA = 1; // Ibn 'Abbas walks second among them
  Object.assign(MOURN[IA], { off: 5.2, side: -.7, kind: 0, turban: true, cloak: hx('#7d6a4c'), tunic: hx('#dccdaa'), head: hx('#ddd2b8'), h: 1.76 });
  const BEAR = [[1.3, .32], [1.3, -.32], [-1.3, .32], [-1.3, -.32]].map(([f, s], i) => ({ ...dress({ h: 1.7, turban: true, kind: 1, tunic: TUNIC[[1, 4, 0, 2][i]] }), f, s, ph0: i * .5 }));
  const RING = Array.from({ length: 24 }, (_, i) => { const a = mix(.06, .94, i / 23) * Math.PI + (R() - .5) * .06, r = 1.9 + (i % 3) * .85 + R() * .3; return [-8.1 + Math.cos(a) * r * 1.4, -55.9 + Math.sin(a) * r]; }); // where the mourners stand at the end: an arc behind the two graves
  const ORD = RING.map((_, i) => [R(), i]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
  MOURN.forEach((o, i) => { o.ring = RING[ORD[i % ORD.length]]; });
  BEAR.forEach((o, i) => { o.ring = RING[ORD[(16 + i) % ORD.length]]; });
  // ten of them first close shoulder to shoulder on our side of the bier: while they hide it wholly it is gone and the mound is made; then they file off to the right
  const SWAP = .9715;
  [BEAR[0], ...MOURN.slice(0, 8), BEAR[2]].forEach((o, i) => { const k = 9 - i; Object.assign(o, { wall: [-7.68 + i * .39, -61.2 + (i % 2) * .14], side3: [-1.2 - (k % 5) * .6, -59.9 + (k / 5 | 0) * 1.15 + (k * .37 % 1) * .3], off3: k * .0008 }); });
  const ARMED = Array.from({ length: 26 }, (_, i) => {
    let fx = -10.6 + (i % 5) * 1.95 + (R() - .5) * .7 + ((i / 5 | 0) % 2) * .7, fz = 46.3 + ((i / 5) | 0) * 1.05 + (R() - .5) * .5;
    if (Math.abs(fx + 5.7) < 1.9 && fz < 47) fz = 47 + R() * .5;    // keep the mule's place clear
    if (Math.abs(fx + 1.6) < 1.2 && fz < 47) fz = 47.2;             // and Marwan's
    if (fx < -7 && fz > 50.2) fz = 49.2 + R();                      // and stay out of the rooms
    const gate = R() < .5;
    return { ...dress({ kind: R() < .5 ? 1 : 0, cloak: pick(ARMOUR), tunic: mixc(pick(ARMOUR), pick(TUNIC), .25) }), fx, fz, gate, sx: gate ? GX + (R() - .5) * 1.4 : -44 - R() * 9, sz: gate ? 56.5 + R() * 3 : 46.4 + R() * 3.6, gx: fx - .8 + (R() - .5) * 1.2, gz: Math.min(fx < -7 ? 50.3 : 53.6, fz + 2.6 + R() * .8), d: R(), spear: R() < .46, shield: R() < .5, helm: R() < .72 };
  });
  const CHIEF = dress({ kind: 0, helm: true, cloak: hx('#7a2c20'), tunic: hx('#b08a58'), h: 1.78 });
  const ONLOOK = [[-1.4, 49.6, 1], [10.6, 45.6, 1], [11.2, 46.8, 1], [21.4, 44.4, -1], [22.3, 45.3, -1], [20.8, 45.9, -1], [8.8, 19.4, -1], [2, 9.4, 1], [2.1, -6, 1], [7.9, -13, -1]].map(([x, z, dir]) => ({ ...dress(), x, z, dir })); // people of the town watching

  // the houses: boxes x0..x1 (south..north), z0..z1 (east face..west face), h; tex = which painted wall
  const HOUSES = [];
  const addH = (x0, x1, z0, z1, h, o = {}) => HOUSES.push({ x0, x1, z0, z1, h, tex: (R() * 3) | 0, k: .92 + R() * .16, door: R() < .5 ? x0 + 1 + R() * Math.max(.1, x1 - x0 - 2) : null, win: R(), sdoor: R() < .65 ? z0 + 1.2 + R() * Math.max(.1, z1 - z0 - 2.4) : null, ...o });
  const row = (xa, xb, za, zb, street, hmin, hmax) => { // houses along a street: street -1, their south side stands on it; 1, their north side
    for (let z = za; z < zb;) {
      const z1 = Math.min(zb, z + 5 + R() * 5);
      if (z1 - z > 2.6) { const j = R() * .8; addH(xa + (street < 0 ? j : 0), xb - (street > 0 ? j : 0), z, z1, hmin + R() * (hmax - hmin)); }
      z = z1 + (R() < .25 ? 1.6 + R() * 1.6 : .1);
    }
  };
  addH(12, 23, DOORZ, 53.4, 5.5, { door: 17.5, wide: 1, tex: 0, k: 1.04, sdoor: null, win: .42 }); // his house
  [[-27, -22.2, 3], [-22, -17.2, 3.1], [-17, -12.4, 2.95], [-12.2, -7.6, 3.05]].forEach(([a, b, h], i) => addH(a, b, 51, WALLZ, h, { frond: 1, tex: i % 3, door: a + 1.6, sdoor: null, win: .75 })); // the rooms of the Prophet's wives
  addH(-34, -9, 57, 62, 4.7, { frond: 1, door: null, sdoor: null, win: 0 }); // the palm-frond roof of the mosque's hall, over its wall
  addH(24.4, 31, 47.6, 54, 4.3);
  row(-9.5, 1.5, -21, 26, 1, 3.4, 5.6); row(9.4, 20, -21, 26, -1, 3.4, 5.6);
  row(-24, -11, -21, 26, 0, 4, 6); row(21, 33, -21, 26, 0, 4, 6);
  for (let i = 0; i < 17; i++) { const x = -62 + i * 7.6 + R() * 3, z = 74 + R() * 34; addH(x, x + 6 + R() * 5, z, z + 6, 6 + R() * 4.2, { far: 1 }); } // tall houses of the town beyond the mosque
  const garden = (x0, x1, z0, z1) => { const t = .45, o = { tex: 3, door: null, sdoor: null, win: 0, k: .95 }; addH(x0, x1, z0, z0 + t, 1.7, o); addH(x0, x1, z1 - t, z1, 1.7, o); addH(x0, x0 + t, z0, z1, 1.7, { ...o, key: z1 - .6 }); addH(x1 - t, x1, z0, z1, 1.7, { ...o, key: z1 - .6 }); }; // the palms inside stand behind the side walls
  garden(-34, .6, -42, -24); garden(8, 40, -43, -24);
  const PALMS = [];
  const addP = (x, z, h, lv = 0) => PALMS.push({ x, z, h, lv, kind: (R() * 3) | 0, ph: R() * TAU });
  [[5.2, 53.2, 9.4], [8.9, 52.2, 11.6], [-13.4, 49.4, 10.8], [25.6, 45.2, 10.2], [-23, 47, 11.8]].forEach(([x, z, h]) => addP(x, z, h));
  [[-14, 40.4, 9.8], [-8.6, 39.4, 11], [-2, 38.8, 11.4], [10.4, 38.8, 9.6]].forEach(([x, z, h]) => addP(x, z, h, 1)); // these stand behind the camera on the court: only their shade is seen
  for (let i = 0; i < 26; i++) addP(-66 + i * 5.2 + R() * 4, 62 + R() * 26, 10 + R() * 5, 2);
  for (let i = 0; i < 34; i++) addP(-130 + i * 7.8 + R() * 6, 112 + R() * 60, 15 + R() * 8, 3);
  for (let i = 0; i < 15; i++) { addP(mix(-33, -1, R()), mix(-40, -26, R()), 7 + R() * 5); addP(mix(9.5, 39, R()), mix(-41, -26, R()), 7 + R() * 5); }
  [[-19, -50, 9], [9.4, -49, 10.4], [14, -55, 8.4], [-24, -57, 10]].forEach(([x, z, h]) => addP(x, z, h));
  const GRAVES = [];
  for (let i = 0; i < 300 && GRAVES.length < 74; i++) {
    const x = -34 + R() * 56, z = -74 + R() * 29;
    if (Math.abs(x - 3) < 2.6 && z > -56) continue;                                          // the path in
    if (Math.abs(x + 7.6) < 6.4 && z > -62 && z < -52) continue;                             // round the two graves
    if (z < -60 && Math.abs(x + 5) < 9) continue;                                        // the camera's place
    if (GRAVES.some((o) => Math.hypot(o.x - x, (o.z - z) * .6) < 1.5)) continue;
    GRAVES.push({ x, z, l: 1 + R() * .3, w: .42 + R() * .1, h: .15 + R() * .1, st: R() < .5, age: R() });
  }
  const BUSH = [[-15.4, -53, 1.5], [6.4, -55.4, 1.3], [-21, -61, 1.7], [10.6, -60, 1.5], [-13.8, -48, 1.2], [16, -51, 1.8], [-28, -52, 1.9]]; // gharqad
  const BLOT = Array.from({ length: 150 }, () => [-24 + R() * 48, -74 + R() * 130, 1.2 + R() * 3.4, R()]);
  const STONES = Array.from({ length: 520 }, () => [-22 + R() * 44, -72 + R() * 126, .025 + .06 * R() ** 3, R()]);
  const TUFT = Array.from({ length: 170 }, () => [-26 + R() * 46, -73 + R() * 28, .12 + R() * .26, R()]);
  const COMB = (() => { const A = [[0, .01]]; for (let i = 1; i < 27; i++) { const u = i / 27; const w = Math.sin(Math.PI * (.12 + .82 * u)) ** .7; A.push([u, .035 * w], [u + .05, .14 * w]); } return [...A, [1, 0], ...A.slice().reverse().map(([u, v]) => [u, -v])]; })(); // the shade of a frond, leaflet by leaflet
  const STARS = Array.from({ length: 420 }, () => [R(), R() ** 1.3, R() ** 2.6, R()]);
  const MOTES = Array.from({ length: 60 }, () => [R(), R(), R(), R()]);
  const HILLS = [[.062, 2.3, .4, .5], [.036, 3.4, 2.2, .3]].map(([e, f, ph, fog]) => ({ fog, E: Array.from({ length: 91 }, (_, i) => { const a = i / 90 * 3; return e * Math.max(.1, .55 + .34 * Math.sin(a * f + ph) + .17 * Math.sin(a * f * 2.9 + ph * 2) + .06 * Math.sin(a * f * 7.7 + ph) + .03 * Math.sin(a * 47)); }) }));

  // ---------- the three painted sheets, made once ----------
  const WP = 72, TM = 12, TN = 1024, PW = 360, PH = 520;  // wall pixels per metre; the ground tile in metres and in pixels; a palm's cell
  const FACE = [[0, 0], [864, 0], [0, 432], [864, 432]], MOSQ = [0, 868, 2016, 274], FROND = [0, 1146, 864, 80], DOOR = [1740, 0, 187, 275], WIN = [1935, 0, 77, 88], GATE = [1740, 290, 299, 299];
  const WBASE = [226, 192, 150], GBASE = [214, 180, 138];
  let WA = null, GR = null, SP = null;

  function paintSheets() {
    // a small tile of cloudy grey, the grain of every surface
    const N = 256, V = new Float32Array(N * N), r = rand(77);
    [[8, .5], [16, .27], [32, .15], [64, .08]].forEach(([n, a]) => {
      const L = Float32Array.from({ length: n * n }, () => r()), q = N / n;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = x / q | 0, j = y / q | 0, u = smooth(x / q - i), v = smooth(y / q - j), i1 = (i + 1) % n, j1 = (j + 1) % n;
        V[y * N + x] += a * mix(mix(L[j * n + i], L[j * n + i1], u), mix(L[j1 * n + i], L[j1 * n + i1], u), v);
      }
    });
    const nse = (x, y) => V[(((y | 0) % N + N) % N) * N + ((x | 0) % N + N) % N];
    const NC = mk(N, N), ng = NC.getContext('2d'), id = ng.createImageData(N, N);
    for (let i = 0; i < N * N; i++) { const v = c01((V[i] - .5) * 2.1 + .5) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
    ng.putImageData(id, 0, 0);
    const cloud = (g, x, y, w, h, s, a) => { g.globalCompositeOperation = 'soft-light'; g.globalAlpha = a; for (let v = 0; v < h; v += s) for (let u = 0; u < w; u += s) g.drawImage(NC, x + u, y + v, s, s); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };

    // ---- walls: mud brick under a coat of mud plaster that has fallen away in places ----
    WA = mk(2048, 1230);
    let g = WA.getContext('2d');
    const wall = (X, Y, w, h, seed, beams) => {
      const q = rand(seed), M = WP;
      g.save(); g.beginPath(); g.rect(X, Y, w, h); g.clip(); g.translate(X, Y);
      g.fillStyle = rgb(WBASE); g.fillRect(0, 0, w, h);
      cloud(g, -seed * 31 % 200, -seed * 17 % 200, w + 200, h + 200, 512, .4); cloud(g, 0, 0, w, h, 128, .28);
      const bw = .44 * M, bh = .155 * M; // the bricks, where the plaster has gone
      for (let j = 0; j * bh < h; j++) for (let i = -1; i * bw < w; i++) {
        const x = i * bw + (j % 2) * bw / 2 + (q() - .5) * 3, y = j * bh, m = nse(x * .55 + seed * 40, y * .8 + seed * 90) + .1 * (y / h) ** 2 + (q() - .5) * .07, a = c01((m - .535) * 14);
        if (a <= 0) continue;
        const c = mixc([196, 150, 106], [232, 192, 146], q());
        g.globalAlpha = a * .8; g.fillStyle = 'rgb(158,116,78)'; g.fillRect(x, y, bw + 1, bh + 1);
        g.fillStyle = rgb(c); g.beginPath(); g.roundRect(x + 1.5, y + 1.5, bw - 3, bh - 3, 2.5); g.fill();
        g.fillStyle = 'rgba(255,238,206,.5)'; g.fillRect(x + 3, y + 1.6, bw - 7, 1.3);
        g.fillStyle = 'rgba(84,50,30,.4)'; g.fillRect(x + 3, y + bh - 3, bw - 6, 1.6);
      }
      g.globalAlpha = 1;
      for (let i = 0; i < w / 26; i++) { // rain has run down from the top
        const x = q() * w, l = (.3 + q() * 1.5) * M, z = 2 + q() * 9, s = g.createLinearGradient(0, 0, 0, l); s.addColorStop(0, `rgba(96,62,38,${(.1 + q() * .16).toFixed(3)})`); s.addColorStop(1, 'rgba(96,62,38,0)'); g.fillStyle = s; g.fillRect(x, 0, z, l);
      }
      g.lineWidth = 1.2; for (let i = 0; i < w / 110; i++) { let x = q() * w, y = q() * h * .8; g.strokeStyle = 'rgba(88,54,34,.4)'; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (q() - .5) * 22; y += 6 + q() * 14; g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(255,236,190,.3)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < w * h / 1500; i++) { const x = q() * w, y = q() * h, a = q() * TAU; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); } g.stroke(); // straw in the mud
      if (beams) for (let x = .35 * M; x < w - 10; x += (.7 + q() * .12) * M) { // the ends of the roof beams, each with its shadow
        const y = .52 * M + (q() - .5) * 5, z = 5.4 + q() * 1.6;
        g.fillStyle = 'rgba(66,40,28,.34)'; g.beginPath(); g.moveTo(x - z, y); g.lineTo(x + z, y - 2); g.lineTo(x + z + 17, y + 27); g.lineTo(x + 8, y + 29); g.closePath(); g.fill();
        g.fillStyle = 'rgb(74,50,34)'; g.beginPath(); g.arc(x, y, z, 0, TAU); g.fill(); g.fillStyle = 'rgb(142,104,70)'; g.beginPath(); g.arc(x - 1.2, y - 1.2, z * .66, 0, TAU); g.fill();
      }
      let s = g.createLinearGradient(0, 0, 0, .2 * M); s.addColorStop(0, 'rgba(255,240,208,.75)'); s.addColorStop(.35, 'rgba(255,236,200,.3)'); s.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = s; g.fillRect(0, 0, w, .2 * M);
      g.restore();
    };
    FACE.forEach(([x, y], i) => wall(x, y, 864, 432, i + 3, i < 3));
    wall(...MOSQ, 9, true);
    const frond = (x0, y0, w, h) => { // the edge of a roof of palm fronds: a thatch in shade, dry ends hanging over it
      const q = rand(31); g.fillStyle = 'rgb(112,80,48)'; g.fillRect(x0, y0 + 14, w, 22);
      [[74, 50, 30], [134, 98, 56], [206, 164, 100], [232, 196, 130]].forEach((c, k) => { g.strokeStyle = rgb(c); g.lineWidth = [3.4, 2.6, 1.9, 1.4][k]; g.beginPath(); for (let i = 0; i < 230; i++) { const x = x0 + 8 + q() * (w - 16), y = y0 + 10 + q() * 14, l = 14 + q() ** 1.6 * 42, dx = (q() - .5) * 22; g.moveTo(x, y); g.quadraticCurveTo(x + dx * .9, y + l * .4, x + dx, y + l); if (i % 3 === 0) { g.moveTo(x, y + 6); g.lineTo(x + (q() - .5) * 34, y - 3 - q() * 7); } } g.stroke(); });
    };
    frond(...FROND);
    const hole = ([x, y, w, h], j, lint, deep) => { // an opening: the lit reveal on the right, the dark, a wooden lintel over it
      const s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, 'rgb(28,18,16)'); s.addColorStop(.7, 'rgb(48,32,25)'); s.addColorStop(1, deep);
      g.fillStyle = 'rgb(150,112,78)'; g.fillRect(x, y + lint, w, h - lint);
      g.fillStyle = 'rgb(240,208,162)'; g.fillRect(x + w - j, y + lint, j, h - lint);
      g.fillStyle = s; g.fillRect(x + j * .4, y + lint, w - j * 1.4, h - lint);
      if (lint) { g.fillStyle = 'rgb(98,68,44)'; g.fillRect(x, y, w, lint); g.fillStyle = 'rgb(160,118,78)'; g.fillRect(x, y, w, lint * .3); g.fillStyle = 'rgba(20,12,10,.75)'; g.fillRect(x + j * .4, y + lint, w - j * 1.4, lint * 1.1); }
    };
    hole(DOOR, 15, 16, 'rgb(104,74,50)'); hole(WIN, 9, 8, 'rgb(50,34,28)'); hole(GATE, 20, 22, 'rgb(150,110,72)');
    g.strokeStyle = 'rgba(20,12,10,.8)'; g.lineWidth = 3; g.beginPath(); [.34, .66].forEach((u) => { g.moveTo(WIN[0] + WIN[2] * u, WIN[1] + 8); g.lineTo(WIN[0] + WIN[2] * u, WIN[1] + WIN[3]); }); g.stroke();

    // ---- the ground: trodden earth, twelve metres square, meeting itself at the edges; two smaller copies for the distance ----
    GR = mk(1536, 1152); g = GR.getContext('2d');
    g.fillStyle = rgb(GBASE); g.fillRect(0, 0, TN, TN);
    cloud(g, 0, 0, TN, TN, 512, .3); cloud(g, 0, 0, TN, TN, 128, .24);
    const q = rand(404), nine = (x, y, m, f) => { for (const a of x < m ? [0, TN] : x > TN - m ? [0, -TN] : [0]) for (const b of y < m ? [0, TN] : y > TN - m ? [0, -TN] : [0]) f(x + a, y + b); };
    g.save(); g.beginPath(); g.rect(0, 0, TN, TN); g.clip();
    for (let i = 0; i < 260; i++) nine(q() * TN, q() * TN, 40, ((w, a, d) => (x, y) => { // tracks pressed into the earth: a hollow, its near lip in the light
      g.fillStyle = `rgba(104,70,46,${d})`; g.beginPath(); g.ellipse(x, y, w, w * .42, a, 0, TAU); g.fill(); g.strokeStyle = `rgba(255,234,196,${d * 1.3})`; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + 1.6, w, w * .42, a, .2, 2.6); g.stroke();
    })(5 + q() * 9, q() * TAU, .12 + q() * .16));
    for (let i = 0; i < 900; i++) nine(q() * TN, q() * TN, 14, ((s, c) => (x, y) => { // grit and small stones
      g.fillStyle = 'rgba(70,44,34,.42)'; g.beginPath(); g.ellipse(x + s * .9, y - s * .3, s * 1.3, s * .6, 0, 0, TAU); g.fill(); g.fillStyle = rgb(c); g.beginPath(); g.ellipse(x, y, s, s * .72, 0, 0, TAU); g.fill();
    })(.7 + q() ** 5 * 5, mixc([160, 126, 98], [242, 220, 186], q())));
    g.lineWidth = 1.1; for (let i = 0; i < 300; i++) nine(q() * TN, q() * TN, 14, ((a, l) => (x, y) => { g.strokeStyle = 'rgba(248,222,160,.5)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); })(q() * TAU, 5 + q() * 8));
    g.restore();
    g.drawImage(GR, 0, 0, TN, 128, 0, TN, TN, 128);
    g.imageSmoothingQuality = 'high';
    g.drawImage(GR, 0, 0, TN, 1152, TN, 0, 512, 576); g.drawImage(GR, 0, 0, TN, 1152, TN, 576, 256, 288);

    // ---- palms by day and against the evening light, and two banks of high cloud ----
    SP = mk(PW * 3, PH * 2 + 420); g = SP.getContext('2d');
    for (let k = 0; k < 3; k++) for (let e = 0; e < 2; e++) {
      g.save(); g.translate(k * PW, e * PH); g.beginPath(); g.rect(0, 0, PW, PH); g.clip(); g.scale(PW / 440, PH / 640);
      const s = rand(11 + k * 7), tx = 220 + (s() - .5) * 60, ty = 190, bend = (s() - .5) * 50, at = (u) => [(1 - u) * (1 - u) * 220 + 2 * u * (1 - u) * (220 + bend) + u * u * tx, 640 + (ty - 640) * u];
      for (let i = 0; i < 74; i++) { // the trunk, ring on ring of cut frond bases
        const u = i / 74, [x, y] = at(u), w = 11 - 3.5 * u + (i % 2) * 1.8, l = g.createLinearGradient(x - w, 0, x + w, 0);
        if (e) { l.addColorStop(0, '#a8603a'); l.addColorStop(.25, '#4a2f28'); l.addColorStop(1, '#241a20'); } else { l.addColorStop(0, '#dcae78'); l.addColorStop(.45, '#96704c'); l.addColorStop(1, '#4a382e'); }
        g.fillStyle = l; g.beginPath(); g.moveTo(x - w * .82, y + 5); g.lineTo(x - w, y - 4); g.lineTo(x + w, y - 4); g.lineTo(x + w * .82, y + 5); g.fill();
      }
      const F = Array.from({ length: 36 }, (_, i) => { const a = (-238 + 296 * ((i * .618) % 1) + s() * 8) * Math.PI / 180; return { a, L: 128 + s() * 66, d: 20 + 74 * Math.abs(Math.cos(a)) * (Math.sin(a) < .2 ? 1 : .35) + s() * 24, z: i / 36 }; });
      F.forEach((f, n) => {
        const ex = tx + Math.cos(f.a) * f.L, ey = ty + Math.sin(f.a) * f.L * .94, mx = tx + Math.cos(f.a) * f.L * .55, my = ty + Math.sin(f.a) * f.L * .9 - 34;
        const v = (u) => [(1 - u) * (1 - u) * tx + 2 * u * (1 - u) * mx + u * u * ex, (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * my + u * u * (ey + f.d * .62)];
        const li = c01(.34 - .45 * Math.cos(f.a) - .3 * Math.sin(f.a)) * (.35 + .65 * f.z), dry = n < 5 ? 1 : 0;
        const col = e ? mixc([26, 26, 30], [120, 74, 44], li * .7) : dry ? [150, 116, 74] : mixc([44, 64, 40], [168, 176, 96], li);
        g.strokeStyle = rgb(mixc(col, [20, 26, 22], .22)); g.lineWidth = 1.6; g.beginPath();
        for (let j = 2; j < 34; j++) { // leaflets, hanging a little
          const u = j / 34, [x, y] = v(u), [x2, y2] = v(Math.min(1, u + .03)), an = Math.atan2(y2 - y, x2 - x), l = 34 * Math.sin(Math.PI * (.16 + .8 * u)) ** .8 * (.85 + s() * .3);
          [-1, 1].forEach((z) => { const b = an + z * .75; g.moveTo(x, y); g.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l + l * .24); });
        }
        g.stroke();
        g.strokeStyle = rgb(mixc(col, e ? [255, 176, 104] : [246, 236, 170], .45 * li)); g.lineWidth = 2; g.beginPath(); for (let j = 0; j <= 14; j++) { const w = v(j / 14); j ? g.lineTo(w[0], w[1]) : g.moveTo(w[0], w[1]); } g.stroke();
      });
      g.restore();
    }
    for (let e = 0; e < 2; e++) { // cloud: long combed threads, thicker in the middle of the bank
      const s = rand(606), Y = PH * 2 + e * 210; g.save(); g.beginPath(); g.rect(0, Y, PW * 3, 206); g.clip(); g.lineCap = 'round';
      for (let i = 0; i < 1500; i++) {
        const u = s(), x = 120 + u * 840, b = Y + 104 + 34 * Math.sin(u * 5.2) + 16 * Math.sin(u * 13), y = b + (s() + s() + s() - 1.5) * 62 * Math.sin(Math.PI * u) ** .7, l = 20 + s() * 90, k = c01((y - b + 40) / 80);
        g.strokeStyle = rgb(e ? mixc([255, 196, 138], [206, 104, 104], k) : mixc([255, 255, 252], [206, 214, 228], k), (.02 + s() * .05) * Math.sin(Math.PI * u)); g.lineWidth = 2 + s() * 9; g.beginPath(); g.moveTo(x - l, y + l * .1); g.quadraticCurveTo(x, y, x + l, y - l * .13); g.stroke();
      }
      g.restore();
    }
  }

  S.janaza = {
    init(el, st) {
      st.cv = el.querySelector('.cv'); st.ctx = st.cv.getContext('2d');
      st.dark = sprite([[0, 'rgba(34,20,20,1)'], [.4, 'rgba(34,20,20,.5)'], [1, 'rgba(34,20,20,0)']]);
      st.pale = sprite([[0, 'rgba(255,232,190,1)'], [.4, 'rgba(255,232,190,.45)'], [1, 'rgba(255,232,190,0)']]);
      st.sun = sprite([[0, 'rgba(255,250,232,1)'], [.1, 'rgba(255,226,160,.7)'], [.32, 'rgba(255,180,104,.22)'], [.65, 'rgba(255,150,84,.05)'], [1, 'rgba(255,150,84,0)']], 256);
      st.veil = mk(128, 128); { const g = st.veil.getContext('2d'), id = g.createImageData(128, 128); for (let i = 0; i < 128 * 128; i++) { const v = (i / 128 | 0) / 63.5, a = mix(.7, .84, c01(v)) * (1 - smooth(c01(v - 1))) * smooth(c01((i % 128) / 54)); id.data.set([12, 14, 32, a * 255], i * 4); } g.putImageData(id, 0, 0); } // the dark behind the words: full above, fading below, soft on its left
      if (!WA) paintSheets();
    },

    frame(p, t, el, st) {
      fit(st.cv);
      const c = st.ctx, W = st.cv.width, H = st.cv.height, d = W / (st.cv.clientWidth || W);
      if (st.cv.clientWidth < 2) return;
      const wide = W / d >= 820, pp = Math.min(1.05, Math.max(-.05, p));

      // ---------- the procession: along R1 out of the door to the halt, then R2 to al-Baqi' ----------
      const u1 = seg(p, -.03, .3), s1 = 2.4 + (R1.len - 2.4) * (smooth(u1) * .55 + u1 * .45), s2 = R2.len * ease.io(seg(p, .845, .94));
      const ringAll = smooth(seg(p, .952, .988)), setDown = ease.io(seg(p, .94, .955));
      // a member of the column: off/side on the way to the mosque, off2/side2 on the way out; adj moves the halt place
      const member = (off, side, off2, side2, adj) => {
        const a = s1 - off, h1 = tang(R1, a), P1 = along(R1, a);
        let x = P1[0] - h1[1] * side, z = P1[1] + h1[0] * side, hx = h1[0], hz = h1[1], moving = p < .3 && a > 0, ph = a * 1.25, vis = a < 0 ? 0 : c01((DOORZ + .15 - z) / .5);
        if (adj) { x = adj[0]; z = adj[1]; }
        if (s2 > 0) {
          const d2 = s2 - off2, h2 = tang(R2, Math.max(0, d2)), P2 = along(R2, Math.max(0, d2)), tx = P2[0] - h2[1] * side2, tz = P2[1] + h2[0] * side2;
          if (d2 >= 0) { x = tx; z = tz; hx = h2[0]; hz = h2[1]; }
          else { const k = ease.io(c01(s2 / off2)); hx = tx - x; hz = tz - z; const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l; x = mix(x, tx, k); z = mix(z, tz, k); }
          moving = p < .94; ph = s2 * 1.25 + off2; vis = 1;
        }
        return { x, z, hx, hz, moving, ph, vis };
      };
      // al-Husayn at the head: he stops at HALT, steps forward for the oath, leads out, and stands at the grave's foot
      const oath = ease.io(seg(p, .765, .79)), HU = member(0, 0, 3, 0, p > .3 ? [HALT - oath * 1.1, PZ - oath * .3] : null);
      const huEnd = smooth(seg(p, .948, .966)); HU.x = mix(HU.x, -10.35, huEnd); HU.z = mix(HU.z, -57.6, huEnd); // a few steps on, beside the two graves
      const BI = member(BIER_OFF, 0, 3 + BIER_OFF, 0, null), bierA = p < SWAP ? BI.vis : 0;


      // ---------- camera: [p, target x, target z, distance, eye height, column of the target]; it never turns ----------
      const K = wide ? [
        [-.05, 14.6, 46.6, 16.5, 2.9, .5], [.05, 14.6, 46, 14, 2.6, .5], [.12, 11.6, 45, 12.4, 2.4, .5], [.18, 5.6, 45, 14.6, 2.6, .5], [.25, .4, 45, 12.6, 2.4, .5], [.3, -.8, 45, 11.6, 2.3, .5],
        [.36, -2.2, 45, 10.6, 2.2, .46], [.45, .4, 45, 9.6, 2.1, .5], [.58, 1.3, 45, 9.7, 2.1, .5], [.645, 1.3, 45, 9.7, 2.1, .5], [.7, -2.1, 45, 9.8, 2.1, .46], [.745, -2.1, 45, 9.8, 2.1, .46],
        [.8, 2, 45, 8.8, 2, .5], [.845, 2.4, 45, 9.6, 2.1, .5], [.94, -5.6, -58, 11.4, 2.5, .44], [1.05, -6.6, -57, 9.8, 2.2, .44]]
        : [
          [-.05, 16.8, 46.6, 13, 2.6, .5], [.05, 16.6, 46, 11, 2.4, .5], [.13, 12.6, 45, 10.4, 2.2, .5], [.18, 7.2, 45, 11, 2.3, .5], [.25, 1.5, 45, 12.4, 2.3, .5], [.292, .9, 45, 11.4, 2.2, .5],
          [.34, -5.6, 45, 10.4, 2.1, .5], [.392, -4.4, 45, 10.2, 2.1, .5], [.44, -.1, 45, 9.6, 2.1, .5], [.5, 0, 45, 9.6, 2.1, .5], [.545, 2, 45, 12, 2.2, .5], [.645, 2, 45, 12, 2.2, .5], [.69, -3.7, 45, 9.6, 2.1, .5], [.745, -3.7, 45, 9.6, 2.1, .5],
          [.79, 2.7, 45, 9.4, 2.1, .5], [.845, 2.7, 45, 9.6, 2.1, .5], [.94, -6, -58, 11.4, 2.5, .5], [.955, -7.1, -58, 11.4, 2.5, .5], [.965, -7.8, -57.6, 11.6, 2.5, .5], [1.05, -7.8, -57, 11.2, 2.3, .5]];
      let [tx, tz, dist, EY, xt] = keyAt(K, pp);
      const wf = smooth(seg(p, .845, .862)) * (1 - smooth(seg(p, .932, .955)));
      if (wf > 0) { tx = mix(tx, HU.x, wf); tz = mix(tz, HU.z, wf); dist = mix(dist, 7.6, wf); EY = mix(EY, 2.5, wf); xt = mix(xt, wide ? .33 : .3, wf); }
      if (wide && reduced) xt = .3; // the tall still: the bier stays clear of the stacked words
      const F = d * Math.min(H / d * 1.1, W / d * (wide ? .69 : 1.6)); // a tall still (all the words stacked) keeps the field of view
      const en = document.documentElement.classList.contains('en'); // with the English under the Arabic the words reach further down
      const CX = W / 2, CY = H * (wide ? .585 : en ? .7 : .64), EZ = tz - dist, EX = tx - (xt * W - CX) * dist / F, NEAR = .5;
      const PJ = (x, y, z) => { const s = F / (z - EZ); return [CX + (x - EX) * s, CY + (EY - y) * s, z - EZ]; };

      // ---------- the hour: [p, the sun's bearing from east through south to west, its height] ----------
      const [phi, el0] = keyAt([[-.05, 1.22, .2], [.12, 1.2, .3], [.3, 1.16, .62], [.45, 1.12, .78], [.8, 1.2, .74], [.86, 1.7, .5], [.895, 2.3, .33], [.94, 2.9, .17], [.975, 3.09, .085], [1.01, 3.1, .02], [1.05, 3.1, -.04]], pp);
      const ce = Math.cos(el0), SX = -Math.sin(phi) * ce, SY = Math.sin(el0), SZ = -Math.cos(phi) * ce;
      const sunK = smooth(seg(el0, -.02, .05)), low = 1 - smooth(seg(el0, .08, .66)), dusk = smooth(seg(p, .87, .965)), night = smooth(seg(p, .985, 1.06));
      const sunC = mixc([1.75, 1.52, 1.18], mixc([1.95, 1.32, .8], [1.75, .84, .4], dusk), low), amb = mixc(mixc(mixc([.44, .48, .56], [.34, .36, .46], low * (1 - dusk)), [.36, .28, .37], dusk), [.17, .16, .28], night);
      const lit = (a, nx, ny, nz, k = 1) => { const q = Math.max(0, nx * SX + ny * SY + nz * SZ) * sunK * k, s = .74 + .26 * ny; return [tone(a[0] * (amb[0] * s + sunC[0] * q)), tone(a[1] * (amb[1] * s + sunC[1] * q)), tone(a[2] * (amb[2] * s + sunC[2] * q))]; };
      const [a0, a1, a2, b0, b1, b2, c0, c1, c2] = keyAt([ // the sky: top, middle, horizon
        [-.05, 62, 86, 138, 178, 164, 178, 250, 208, 162], [.12, 58, 100, 156, 158, 178, 198, 246, 220, 182], [.36, 46, 96, 158, 128, 164, 200, 222, 214, 194], [.8, 46, 92, 152, 132, 160, 192, 228, 212, 184],
        [.88, 46, 78, 136, 152, 150, 168, 246, 206, 152], [.93, 40, 56, 110, 170, 124, 132, 254, 184, 112], [.97, 30, 38, 86, 144, 88, 114, 252, 148, 84], [1.0, 21, 28, 68, 104, 68, 106, 236, 116, 78], [1.05, 12, 17, 44, 56, 46, 86, 184, 88, 78]], pp);
      const top = [a0, a1, a2], mid = [b0, b1, b2], hor = [c0, c1, c2], fogC = mixc(hor, mid, .22);
      const fogOf = (zc) => .88 * (1 - Math.exp(-Math.max(0, zc - 10) / mix(190, 110, dusk))), fg = (col, zc) => mixc(col, fogC, fogOf(zc));
      const back = c01(SZ * 1.3) * sunK, side = SX < 0 ? -1 : 1; // how far the sun stands ahead of us; the side of a figure it lights
      const sunX = SZ > .05 ? CX + F * SX / SZ : -W, sunY = CY - F * Math.tan(el0) / Math.max(.05, Math.abs(Math.cos(phi)));

      // ---------- paths in the world ----------
      const path = (P) => { // a polygon in the world, cut at the near plane, added to the path; always wound one way, so shadows join
        const o = [];
        for (let i = 0; i < P.length; i++) {
          const A = P[i], B = P[(i + 1) % P.length], a = A[2] - EZ - NEAR, b = B[2] - EZ - NEAR;
          if (a >= 0) o.push(PJ(A[0], A[1], A[2]));
          if ((a >= 0) !== (b >= 0)) { const k = a / (a - b); o.push(PJ(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k)); }
        }
        if (o.length < 3) return false;
        let ar = 0; for (let i = 0; i < o.length; i++) { const q = o[(i + 1) % o.length]; ar += o[i][0] * q[1] - q[0] * o[i][1]; }
        if (ar < 0) o.reverse();
        c.moveTo(o[0][0], o[0][1]); for (let i = 1; i < o.length; i++) c.lineTo(o[i][0], o[i][1]); c.closePath();
        return true;
      };
      const fill = (P, style) => { c.beginPath(); if (path(P)) { c.fillStyle = style; c.fill(); } };
      const flat = (x, z, r, img, a) => { const zc = z - EZ; if (zc < 1.5 || a < .004) return; const q = PJ(x, 0, z), w = r * F / zc, h = w * Math.min(.9, EY / zc); if (q[0] + w < 0 || q[0] - w > W || q[1] - h > H) return; c.globalAlpha = a; c.drawImage(img, q[0] - w, q[1] - h, w * 2, h * 2); };

      // ---------- sky ----------
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.lineCap = 'butt'; c.lineJoin = 'round';
      let g = c.createLinearGradient(0, CY - Math.min(CY, H * .62), 0, CY);
      g.addColorStop(0, rgb(top)); g.addColorStop(.52, rgb(mid)); g.addColorStop(.86, rgb(mixc(mid, hor, .72))); g.addColorStop(1, rgb(hor));
      c.fillStyle = g; c.fillRect(0, 0, W, CY + 2);
      const starA = smooth(seg(p, .975, 1.04));
      if (starA > 0) { c.fillStyle = '#f4efe2'; STARS.forEach(([x, y, m, k]) => { const s = (.8 + 1.7 * m) * d; c.globalAlpha = starA * (.25 + .75 * m) * (1 - y) * (.8 + .2 * Math.sin(t * (1 + k * 2) + k * 60)); c.fillRect(x * W, y * CY * .8, s, s); }); c.globalAlpha = 1; }
      if (back <= 0 || sunX < -W * .5) { // the morning sun, off the left edge
        const r = Math.max(W, H) * .8, q = c.createRadialGradient(-W * .05, CY - H * .26, 0, -W * .05, CY - H * .26, r), a = mix(.34, .85, low) * sunK; q.addColorStop(0, `rgba(255,236,190,${a})`); q.addColorStop(.3, `rgba(255,208,146,${a * .5})`); q.addColorStop(1, 'rgba(255,190,130,0)');
        c.fillStyle = q; c.fillRect(0, 0, W, CY + 2);
      }
      { const w = Math.max(W, H * .9), dr = (EX * .004 + p * .25) * w; [[.3, .3, .95, .6], [.98, .2, .8, .5], [-.12, .52, .7, .38]].forEach(([x, y, s, a]) => { const ww = w * s, hh = ww * .19, X = x * w - ww / 2 - dr + w * .12, Y = CY * y - hh / 2; c.globalAlpha = a * (1 - dusk) * .8; if (dusk < 1) c.drawImage(SP, 0, PH * 2, PW * 3, 206, X, Y, ww, hh); c.globalAlpha = a * dusk * (1 - .65 * night); if (dusk > 0) c.drawImage(SP, 0, PH * 2 + 210, PW * 3, 206, X, Y, ww, hh); }); c.globalAlpha = 1; }
      if (back > 0 && sunX > -W) { // the sun ahead of us, low over the town
        const r = Math.max(W, H * .8), a = back * mix(.5, 1, low);
        c.globalAlpha = .8 * a; c.drawImage(st.sun, sunX - r * .8, sunY - r * .62, r * 1.6, r * 1.24); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .34 * a; c.drawImage(st.sun, sunX - r * .13, sunY - r * .13, r * .26, r * .26);
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
        const s = 13 * d; c.fillStyle = rgb([255, 255, 246]); c.save(); c.beginPath(); c.rect(0, 0, W, CY); c.clip(); c.beginPath(); c.arc(sunX, sunY, s, 0, TAU); c.fill(); c.restore();
      }
      HILLS.forEach(({ E, fog }) => { // the far hills, and the black lava of the harrah before them
        c.beginPath(); c.moveTo(0, CY + 2); let yt = CY;
        for (let i = 0; i <= 90; i++) { const x = CX + (i / 90 * 3 - 1.5) * F, y = CY - E[i] * F; yt = Math.min(yt, y); c.lineTo(x, y); }
        c.lineTo(W, CY + 2); c.closePath();
        const b = mixc(mixc([112, 104, 124], [92, 58, 78], dusk), [40, 34, 60], night), q = c.createLinearGradient(0, yt, 0, CY); q.addColorStop(0, rgb(mixc(b, fogC, fog))); q.addColorStop(1, rgb(mixc(b, fogC, .82))); c.fillStyle = q; c.fill();
      });

      // ---------- the ground: the tile in rows, each at its distance, then the hour's light and the haze over it ----------
      const gl = lit([.7, .55, .39], 0, 1, 0);
      { c.fillStyle = rgb(fg(gl, 200)); c.fillRect(0, CY, W, H - CY);
        const y0 = Math.ceil(CY + F * EY / 46), st2 = Math.round(2 * d);
        c.fillStyle = rgb(GBASE); c.fillRect(0, y0, W, H - y0);
        for (let y = y0; y < H; y += st2) {
          const za = F * EY / (y + st2 - CY), zb = F * EY / (y - CY), lv = zb > 15 ? 2 : zb > 7.5 ? 1 : 0, n = TN >> lv, ox = lv ? TN : 0, oy = lv === 2 ? 576 : 0, m = n / TM;
          const v = (1 - (((EZ + zb) / TM) % 1 + 1) % 1) * n, dv = Math.min(n / 8 - 1, Math.max(1, (zb - za) * m)), s = F / ((za + zb) / 2), tw = TM * s;
          for (let i = Math.floor((EX - CX / s) / TM), x = CX + (i * TM - EX) * s; x < W; x += tw) c.drawImage(GR, ox, oy + v, n, dv, Math.floor(x), y, Math.ceil(tw) + 1, st2);
        }
        g = c.createLinearGradient(0, CY, 0, H); const L = gl.map((v, i) => v / GBASE[i] * 255); // the hour
        c.globalCompositeOperation = 'multiply'; c.fillStyle = rgb(L); c.fillRect(0, y0, W, H - y0); c.globalCompositeOperation = 'source-over';
        [400, 90, 46, 30, 20, 14, 10].forEach((D) => { const o = EY * F / (D * (H - CY)); if (o < 1) g.addColorStop(o, rgb(mixc(fg(gl, 200), fogC, c01((D - 40) / 60)), Math.min(1, fogOf(D) * 1.15 + c01((D - 28) / 16)))); });
        c.fillStyle = g; c.fillRect(0, CY, W, H - CY);
      }
      BLOT.forEach(([x, z, r, k]) => flat(x, z, r, k < .55 ? st.dark : st.pale, (k < .55 ? .15 : .12) * (1 - night * .6))); c.globalAlpha = 1;
      if (p < .9) [[42.6, .5], [43.7, .5], [48.6, .8], [49.8, .8]].forEach(([z0, w], i) => { // cart ruts across the court
        const A = [], B = []; for (let x = -24; x <= 30; x += 1.5) { const z = z0 + .3 * Math.sin(x * .34 + i * .1) + .12 * Math.sin(x * .9); if (z - EZ < 1) return; A.push(PJ(x, 0, z)); B.push(PJ(x, 0, z + .16)); }
        [[A, 'rgba(255,232,190,.1)'], [B, 'rgba(70,42,34,.15)']].forEach(([P, col]) => { c.strokeStyle = col; c.lineWidth = Math.max(1, .3 * w * F / A[0][2] * EY / A[0][2]); c.beginPath(); P.forEach((q, j) => (j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); });
      });
      if (back > .02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .3 * back * low; c.drawImage(st.sun, sunX - W * .5, CY - H * .22, W, H * .62); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; } // the low sun along the ground

      // ---------- shadows on the ground, all in one path; what falls on the mosque's wall is kept for the wall ----------
      const cot = Math.min(6, ce / Math.max(.02, SY)), hz = Math.hypot(SX, SZ) || 1, ox = -SX / hz * cot, oz = -SZ / hz * cot, onWall = [];
      const cast = (x, z, h) => { // a standing body laid along the ground: hem, shoulders, head
        if (z - EZ < -8) return; const L = Math.hypot(ox, oz) || 1, px = -oz / L, pz = ox / L, at = (u, v) => [x + ox * h * u + px * h * v, 0, z + oz * h * u + pz * h * v];
        path([at(0, -.16), at(.45, -.145), at(.8, -.13), at(.86, -.05), at(.9, -.08), at(.96, -.07), at(1, 0), at(.96, .07), at(.9, .08), at(.86, .05), at(.8, .13), at(.45, .145), at(0, .16)]);
      };
      const crown = (o) => { // a palm's shade: the trunk, and every frond a leaf
        if (o.lv > 1 || o.z - EZ < -16 || o.z - EZ > (p > .85 ? 20 : 30)) return; const n = p > .85 ? 11 : 17;
        const drop = (x, y, z) => { const zz = z + oz * y; if (zz < WALLZ || z > WALLZ || p > .87) return [x + ox * y, 0, zz]; const y2 = y - (WALLZ - z) / Math.max(.05, oz); return [x + ox * (y - y2), y2, WALLZ - .02]; };
        const put = (P) => (P.every((q) => q[1] > 0) ? onWall.push(P) : P.some((q) => q[1] > 0) ? 0 : path(P)), b = [[o.x - .16, 0, o.z], [o.x + .16, 0, o.z]], h = o.h * .74, L = o.h * .29;
        const tp = drop(o.x, h, o.z); if (tp[1] > 0) { const f = drop(o.x, (WALLZ - o.z) / oz - .01, o.z); path([...b, [f[0] + .14, 0, f[2]], [f[0] - .14, 0, f[2]]]); onWall.push([[f[0] - .14, 0, WALLZ - .02], [f[0] + .14, 0, WALLZ - .02], [tp[0] + .1, tp[1], tp[2]], [tp[0] - .1, tp[1], tp[2]]]); } else path([...b, [tp[0] + .1, 0, tp[2]], [tp[0] - .1, 0, tp[2]]]);
        for (let i = 0; i < n; i++) {
          const a = i / n * TAU + o.ph + .01 * Math.sin(t * .7 + i), ca = Math.cos(a), sa = Math.sin(a), l = L * (.82 + .18 * Math.sin(i * 5 + o.ph)), q = (u, v) => drop(o.x + ca * l * u - sa * v * l, h + l * (.5 * u - .95 * u * u), o.z + sa * l * u + ca * v * l);
          put(o.lv ? COMB.map(([u, v]) => q(u, v)) : [q(0, 0), q(.3, .06), q(.6, .075), q(1, 0), q(.6, -.075), q(.3, -.06)]);
        }
      };
      const folk = []; // everyone of this moment: [x, z, what he is]
      const near = HOUSES.filter((o) => o.z1 - EZ > 1 && !(o.far && p > .87)), boxShade = (o) => { if (o.z1 - EZ > 46 || o.far) return; const B = [[o.x0, o.z0], [o.x1, o.z0], [o.x1, o.z1], [o.x0, o.z1]], h = Math.min(o.h, 5); path(hull(B.concat(B.map(([x, z]) => [x + ox * h, z + oz * h]))).map(([x, z]) => [x, 0, z])); };
      gather();
      c.beginPath();
      if (sunK > 0) { HOUSES.forEach((o) => { if (o.z1 - EZ > -12) boxShade(o); }); PALMS.forEach(crown); folk.forEach(([x, z, o]) => cast(x, z, o.shade || o.h)); }
      c.fillStyle = `rgba(48,28,44,${(.5 * sunK * mix(1, .72, dusk)).toFixed(3)})`; c.fill();
      STONES.forEach(([x, z, s, k]) => { const zc = z - EZ; if (zc < 1.6 || zc > 22) return; const q = PJ(x, 0, z), r = s * F / zc; if (r < .8 * d || q[0] < 0 || q[0] > W || q[1] > H + r) return; c.fillStyle = 'rgba(40,24,30,.4)'; c.beginPath(); c.ellipse(q[0] - side * r * .9, q[1], r * 1.5, r * .4, 0, 0, TAU); c.fill(); c.fillStyle = rgb(lit(mixc([.4, .34, .3], [.62, .52, .42], k), side * .3, .5, -.6)); c.beginPath(); c.ellipse(q[0], q[1] - r * .35, r, r * .66, 0, 0, TAU); c.fill(); });

      // ---------- everything that stands, far to near ----------
      const factor = (alb, nx, nz, k) => lit(alb, nx, 0, nz).map((v, i) => v / WBASE[i] * 255 * k);
      const foot = (x0, x1, z, zc, a) => { const A = PJ(x0, .9, z), B = PJ(x1, 0, z), q = c.createLinearGradient(0, A[1], 0, B[1]); q.addColorStop(0, 'rgba(50,28,24,0)'); q.addColorStop(1, `rgba(50,28,24,${(a * (1 - fogOf(zc))).toFixed(3)})`); c.fillStyle = q; c.fillRect(A[0], A[1], B[0] - A[0], B[1] - A[1]); };
      const put = ([sx, sy, sw, sh], x0, y1, z, w, h) => { const A = PJ(x0, y1, z), s = F / A[2]; c.drawImage(WA, sx, sy, sw, sh, A[0], A[1], w * s, h * s); };
      const ALB = [.92, .74, .55];
      const items = [];
      near.forEach((o) => { if (o.z0 - EZ < 120) items.push([o.key ?? o.z1 + (o.frond ? .1 : 0), () => house(o)]); });
      items.push([WALLZ + .3, mosque]);
      PALMS.forEach((o) => { if (o.lv !== 1 || p > .845) items.push([o.z < -25 && o.z > -42 ? -24.52 + o.z * .001 : o.z, () => palm(o)]); });
      if (p > .87) {
        GRAVES.forEach((o) => items.push([o.z, () => mound(o.x, o.z, o.l, o.w, o.h, mixc([.62, .5, .38], [.5, .43, .36], o.age), 1, o.st)]));
        BUSH.forEach(([x, z, s]) => items.push([z, () => bush(x, z, s)]));
        const pit = p < SWAP ? seg(p, .9, .925) : 0;
        items.push([FBA[1], () => mound(FBA[0], FBA[1], 1.25, .66, .32, [.74, .61, .48], 1, 1)]);
        if (pit > 0) items.push([GRAVE[1] + 1, () => grave(pit)]);
        if (p >= SWAP) items.push([GRAVE[1], () => { flat(GRAVE[0], GRAVE[1], 2, st.dark, .4); c.globalAlpha = 1; mound(GRAVE[0], GRAVE[1], 1.25, .72, .38, [.7, .47, .33], 1, 0); }]); // his grave: fresh earth, still dark
        c.lineWidth = Math.max(1, .02 * F / 8);
        TUFT.forEach(([x, z, s, k]) => items.push([z, () => { const zc = z - EZ; if (zc < 2.4 || zc > 26) return; const q = PJ(x, 0, z), r = s * F / zc; if (q[0] < -r || q[0] > W + r) return; c.strokeStyle = rgb(fg(lit(mixc([.4, .38, .24], [.62, .52, .32], k), side * .5, .5, -.4), zc)); c.lineWidth = Math.max(1, r * .06); c.beginPath(); for (let j = 0; j < 7; j++) { const a = -Math.PI * (.12 + .76 * j / 6), l = r * (.7 + .3 * Math.sin(j * 4 + k * 9)); c.moveTo(q[0] + (j - 3) * r * .05, q[1]); c.quadraticCurveTo(q[0] + Math.cos(a) * l * .4, q[1] + Math.sin(a) * l * .8, q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l * .85); } c.stroke(); }]));
      }
      folk.forEach(([x, z, o]) => { if (z - EZ > 1.4) items.push([z, () => o.draw(x, z, o)]); });
      if (bierA > 0) items.push([BI.z, bier]);
      { // dust under the armed men as they come out, and under the procession on the way out
        const a1 = .3 * seg(p, .21, .24) * (1 - seg(p, .3, .36)), a2 = .13 * seg(p, .855, .875) * (1 - seg(p, .93, .95)), q = rand(17);
        if (a1 + a2 > 0) for (let i = 0; i < 18; i++) { const x = a2 > a1 ? HU.x + (q() - .5) * 5 : mix(-11, 0, q()), z = a2 > a1 ? HU.z + 1.5 + q() * 11 : mix(46, 52, q()), r = 1 + q() * 1.6; items.push([z, () => { const w = PJ(x + Math.sin(t * .4 + i) * .3, .4, z), s = r * F / w[2]; if (w[2] < 2) return; c.globalAlpha = Math.max(a1, a2) * .5; c.drawImage(st.pale, w[0] - s, w[1] - s * .8, s * 2, s * 1.2); c.globalAlpha = 1; }]); }
      }
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

      // ---------- the air and the frame ----------
      c.fillStyle = rgb(mixc([255, 236, 196], [255, 190, 130], dusk));
      MOTES.forEach(([a, b, e, k]) => { const s = (.8 + 1.4 * k) * d; c.globalAlpha = (.1 + .3 * k) * mix(.6, 1, low) * (1 - night); c.fillRect(((a + Math.sin(t * .1 + k * 9) * .01 - EX * .02 * (1 + e)) % 1 + 1) % 1 * W, CY + (b - .3) * (H - CY) * .9 + Math.sin(t * .2 + a * 30) * 4 * d, s, s); });
      c.globalAlpha = 1;
      g = c.createRadialGradient(W * .46, H * .62, Math.max(W, H) * .34, W * .46, H * .62, Math.max(W, H) * .82); g.addColorStop(0, 'rgba(14,10,18,0)'); g.addColorStop(1, 'rgba(14,10,18,.46)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      // behind the words: [appears, full, still full, gone, how far down the page they reach]
      let sa = 0, sh = 0; [[-.05, -.02, .075, .087, .34, .24], [.1, .112, .18, .192, .36, .3], [.205, .217, .28, .292, .31, .27], [.305, .317, .385, .397, .31, .21], [.41, .422, .49, .502, .42, .29], [.515, .527, .635, .647, .56, .42], [.66, .672, .735, .747, .39, .31], [.76, .772, .835, .847, .51, .32], [.9, .915, 2, 3, .28, .24]].forEach(([a, b, e, f, h, m]) => { const k = Math.min(seg(p, a, b), 1 - seg(p, e, f)); if (k > 0) { sa = smooth(k); sh = (wide ? h : m) * (en ? 1.55 : 1); } });
      g = c.createLinearGradient(0, 0, 0, H * .5); g.addColorStop(0, `rgba(10,14,34,${wide ? mix(.16, .34, low) : .4})`); g.addColorStop(1, 'rgba(10,14,34,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H * .5);
      if (sa > 0 && !reduced) { // as dark behind the last line as behind the first, deeper where the pale walls stand behind it, then a soft end
        const y = Math.round(H * Math.min(.86, sh)), x = wide ? Math.round(W * (sh < .5 ? .34 : .46)) : 0, f = Math.round(H * (!wide ? .17 : sh < .5 ? .28 : .12)), // a long caption ends quickly: al-Husayn and the bier stand just under it
          n = st.veil.height / 2, w = st.veil.width, sx = wide ? 0 : w - 1;
        c.globalAlpha = sa * mix(1, .85, dusk); c.drawImage(st.veil, sx, 0, w - sx, n, x, 0, W - x, y); c.drawImage(st.veil, sx, n, w - sx, n, x, y, W - x, f); c.globalAlpha = 1;
      }
      st.pat = st.pat || c.createPattern(grainTile(), 'repeat');
      c.globalCompositeOperation = 'overlay'; c.globalAlpha = .075; c.fillStyle = st.pat; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;

      // ================= who stands where =================
      function gather() {
        const put = (x, z, o) => folk.push([x, z, { draw: man, ...o }]);
        const dirOf = (h1, h2, i) => (Math.abs(h1) < Math.abs(h2) * .5 ? (i % 2 ? 1 : -1) : h1 > 0 ? 1 : -1), facing = (m) => m.hz < -.7;
        if (HU.vis > 0) put(HU.x, HU.z, { h: 1.8, draw: husayn });
        if (bierA > 0) folk.push([BI.x, BI.z, { h: 0, shade: 1.5, draw: () => {} }]);
        const bearOn = 1 - seg(p, .955, .97), lift = mix(1, .3, setDown);
        const close = (o, x, z, q) => { // the ten who close before the bier, and file off again: q is what he is while he does
          const a = smooth(seg(p, .956, .968)), b = smooth(seg(p, .975 + o.off3, .985 + o.off3)); if (a <= 0) return [x, z, q];
          return [mix(mix(x, o.wall[0], a), o.side3[0], b), mix(mix(z, o.wall[1], a), o.side3[1], b), { ...q, dir: b > 0 && b < 1 ? 1 : -1, front: false, back: a > .8 && b < .15, step: a < 1 || (b > 0 && b < 1) ? (a + b * 1.5) * 7 + o.ph : null, bow: 1, arm: null }];
        };
        BEAR.forEach((b, i) => { // the four under the poles
          const ring = b.wall ? 0 : ringAll;
          let x = BI.x + BI.hx * b.f - BI.hz * b.s, z = BI.z + BI.hz * b.f + BI.hx * b.s;
          x = mix(x, b.ring[0], ring); z = mix(z, b.ring[1], ring);
          const q = { ...b, dir: ring > .5 ? (x < -8 ? 1 : -1) : dirOf(BI.hx, BI.hz, i), front: ring > .6 || facing(BI), step: BI.moving || (ring > 0 && ring < 1) ? BI.ph + b.ph0 : null, a: BI.vis, bow: ring, arm: bearOn > .5 && ring < .2 ? [mix(.1, .16, lift), mix(-.4, -.86, lift)] : null };
          if (BI.vis > 0) put(...(b.wall ? close(b, x, z, q) : [x, z, q]));
        });
        MOURN.forEach((o, i) => { // Banu Hashim, Ibn 'Abbas among them
          let adj = null; const said = i === IA && p > .3, ring = o.wall ? 0 : ringAll;
          if (said) { const a = ease.io(seg(p, .5, .535)), b = ease.io(seg(p, .655, .68)), h = member(o.off, o.side, 0, 0, null); adj = [mix(mix(h.x, IA_TO[0][0], a), IA_TO[1][0], b), mix(mix(h.z, IA_TO[0][1], a), IA_TO[1][1], b)]; }
          const m = member(o.off, o.side, o.off2, o.side2, adj);
          if (m.vis <= 0) return;
          let x = mix(m.x, o.ring[0], ring), z = mix(m.z, o.ring[1], ring), dir = dirOf(m.hx, m.hz, i), arm = null, walk = m.moving || (ring > 0 && ring < 1), ph = m.ph;
          if (said && p < .845) {
            dir = -1; const a = seg(p, .5, .535), b = seg(p, .655, .68); if ((a > 0 && a < 1) || (b > 0 && b < 1)) { walk = true; ph = (a + b) * 6; }
            const g1 = seg(p, .53, .55) * (1 - seg(p, .64, .655)), g2 = seg(p, .68, .7) * (1 - seg(p, .74, .76)), k = Math.max(g1, g2); if (k > 0) arm = [mix(.12, .33, k), mix(-.44, g2 > g1 ? -.86 : -.74, k)];
          }
          if (ring > .5) dir = x < -8 ? 1 : -1;
          const q = { ...o, dir, front: ring > .6 ? Math.abs(x + 8) < 2.6 : s2 > 0 && facing(m), step: walk ? ph + o.ph : null, a: m.vis, arm, bow: ring };
          put(...(o.wall ? close(o, x, z, q) : [x, z, q]));
        });
        // Banu Umayya in arms: gather at the gate, come out to block the way
        const drawn = ease.out(seg(p, .2, .27)), up2 = seg(p, .42, .45) * (1 - seg(p, .62, .68)), away = seg(p, .86, .9);
        if (away < 1) ARMED.forEach((o, i) => {
          const t0 = .11 + o.d * .05, k1 = ease.io(seg(p, t0, t0 + .07)), k2 = ease.io(seg(p, .215 + o.d * .03, .275 + o.d * .015));
          if (p < t0) return;
          const A = c01(k1 * 2), B = c01(k1 * 2 - 1);
          let x = o.gate ? mix(mix(o.sx, GX + (o.d - .5) * 1.4, A), o.gx, B) : mix(o.sx, o.gx, k1), z = o.gate ? mix(mix(o.sz, 54.2, A), o.gz, B) : mix(o.sz, o.gz, k1);
          x = mix(mix(x, o.fx, k2), o.fx - 2 - o.d * 4, away); z = mix(mix(z, o.fz, k2), o.fz + 1 + o.d, away);
          const walk = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || away > 0, a = c01((WALLZ - .2 - z) / .5) * (1 - away);
          if (a > 0) put(x, z, { ...o, dir: away > 0 || (k1 < 1 && o.gate && o.gx < x) ? -1 : 1, step: walk ? o.ph + p * 150 : null, a, spear: o.spear, shield: o.shield, sword: o.spear || drawn <= 0 ? null : mix(1.35, mix(mix(1.35, .75 - o.d * .9, drawn), i % 3 ? .25 - o.d * .5 : -1 - o.d * .3, up2), drawn) });
        });
        if (p >= .13 && away < 1) { // Marwan: out in front; at his verse he steps forward and lifts the sword over his head
          const o = MARWAN, k1 = ease.io(seg(p, .13, .2)), k2 = ease.io(seg(p, .22, .28)), s = ease.io(seg(p, .415, .44)), lo = ease.io(seg(p, .62, .66)), A = c01(k1 * 2), B = c01(k1 * 2 - 1), f = s * (1 - lo * .7), up = s * (1 - lo);
          let x = mix(mix(o.s[0], GX, A), o.g[0], B), z = mix(mix(o.s[1], 54.2, A), o.g[1], B);
          x = mix(mix(mix(x, o.f[0], k2), o.st[0], f), -4, away); z = mix(mix(mix(z, o.f[1], k2), o.st[1], f), 50, away);
          const a = c01((WALLZ - .2 - z) / .5) * (1 - away);
          if (a > 0) put(x, z, { ...CHIEF, dir: away > 0 ? -1 : 1, step: (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (s > 0 && s < 1) || away > 0 ? p * 150 : null, a, arm: [mix(.2, .15, up), mix(-.52, -1.1, up)], sword: drawn > 0 ? mix(mix(1.35, .45, drawn), -1.22, up) : null });
        }
        const k = ease.io(seg(p, .305, .375)), bk = ease.io(seg(p, .845, .905)); // the woman on the mule; back the same way when they go
        if (k > 0 && bk < 1) folk.push([mix(mix(AISHA[0][0], AISHA[1][0], k), AISHA[0][0], bk), mix(mix(AISHA[0][1], AISHA[1][1], k), AISHA[0][1], bk), { h: 2.2, draw: mule, dir: bk > 0 ? -1 : 1, step: (k > 0 && k < 1) || bk > 0 ? (k + bk) * 40 : null }]);
        ONLOOK.forEach((o, i) => { if (o.z - EZ > -3 && (p > .84 || o.z > 40)) put(o.x, o.z, { ...o, back: i % 3 === 1 }); });
      }

      // ================= painters =================
      function lightWall(P, L, zc, y0, y1) { // the hour's light over a painted wall (already a path): paler where the sun comes from, the ground's warmth at its foot
        const f = fogOf(zc), q = c.createLinearGradient(P[0], y0, P[1], y1);
        q.addColorStop(0, rgb(L.map((v) => Math.min(255, v * 1.08)))); q.addColorStop(1, rgb(L.map((v) => v * .88)));
        c.globalCompositeOperation = 'multiply'; c.fillStyle = q; c.fill(); c.globalCompositeOperation = 'source-over';
        if (f > .02) { c.fillStyle = rgb(fogC, f.toFixed(3)); c.fill(); }
      }
      function house(o) {
        const L = factor(ALB, 0, -1, o.k), z = o.z0, zf = z - EZ, T = FACE[o.tex];
        if (EX < o.x0) flank(o, o.x0, -1); else if (EX > o.x1) flank(o, o.x1, 1);
        if (o.h < EY) fill([[o.x0, o.h, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x0, o.h, o.z1]], rgb(fg(lit([.78, .63, .47], 0, 1, 0), Math.max(1, zf))));
        if (zf < NEAR) return;
        const A = PJ(o.x0, o.h, z).map(Math.round), B = PJ(o.x1, 0, z).map(Math.round), s = F / zf; if (A[0] > W || B[0] < 0) return;
        for (let x = o.x0, i = 0; x < o.x1 - .01; x += 12, i++) { const w = Math.min(12, o.x1 - x); const X = Math.round(PJ(x, 0, z)[0]); c.drawImage(WA, T[0], T[1], w * WP, o.h * WP, X, A[1], Math.round(PJ(x + w, 0, z)[0]) - X, B[1] - A[1]); }
        if (o.door != null) put(DOOR, o.door - (o.wide ? 1 : .6), o.wide ? 2.6 : 2.15, z, o.wide ? 2 : 1.2, o.wide ? 2.6 : 2.15);
        if (o.win > .25) { const n = o.wide ? [.14, .72, .9] : [o.win * .7 + .1]; n.forEach((u) => put(WIN, mix(o.x0, o.x1 - .7, u), o.h - 1.25, z, .62, .74)); }
        c.beginPath(); c.rect(A[0], A[1], B[0] - A[0], B[1] - A[1]); lightWall([A[0], B[0]], L, zf, A[1], B[1]);
        if (zf < 60) foot(o.x0, o.x1, z, zf, .34);
        lip(o.x0, o.x1, o.h, z, zf);
        if (o.frond) { // the eave of fronds and the shade under it
          const e = .55 * SY / Math.max(.12, -SZ), k = c01(-SZ * 6) * sunK, y = o.h - .28; if (k > .02) fill([[o.x0, y, z], [o.x1, y, z], [o.x1, Math.max(0, y - e), z], [o.x0, Math.max(0, y - e), z]], `rgba(48,28,40,${(.42 * k).toFixed(3)})`);
          for (let x = o.x0 - .2; x < o.x1; x += 12) { const w = Math.min(12, o.x1 + .2 - x), q = PJ(x, o.h + .22, z - .4), m = F / q[2], f = fogOf(zf); c.globalAlpha = 1; c.drawImage(WA, FROND[0], FROND[1], w * WP, FROND[3], q[0], q[1], w * m, 1.1 * m); if (f > .1) { c.globalAlpha = f * .7; c.fillStyle = rgb(fogC); c.fillRect(q[0], q[1] + .2 * m, w * m, .3 * m); c.globalAlpha = 1; } }
        }
      }
      function lip(x0, x1, h, z, zc) { // the top of a mud wall is never straight: worn, and catching the light
        if (zc > 70) return; const n = Math.ceil((x1 - x0) / .7); c.beginPath(); let q = PJ(x0, h - .03, z); c.moveTo(q[0], q[1]);
        for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n); q = PJ(x, h + .03 + .03 * Math.sin(x * 2.1 + z) + .025 * Math.sin(x * 5.3), z); c.lineTo(q[0], q[1]); }
        q = PJ(x1, h - .03, z); c.lineTo(q[0], q[1]); c.closePath(); c.fillStyle = rgb(fg(lit([.76, .61, .45], -.25, .8, -.3), zc)); c.fill();
      }
      function flank(o, x, n) { // the side of a house, running away from us: the painted wall in upright slices
        const za = Math.max(o.z0, EZ + NEAR), zb = o.z1, A = PJ(x, o.h, za), B = PJ(x, o.h, zb), A0 = PJ(x, 0, za), B0 = PJ(x, 0, zb), l = Math.min(A[0], B[0]), r = Math.max(A[0], B[0]); if (r < 0 || l > W || r - l < .5) return;
        const L = factor(ALB, n, 0, o.k), zc = (Math.min(zb, za + 6) + za) / 2 - EZ, trace = () => { c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(B0[0], B0[1]); c.lineTo(A0[0], A0[1]); c.closePath(); };
        if (r - l < 3 * d) { trace(); c.fillStyle = rgb(fg(lit(ALB, n, 0, 0), zc)); c.fill(); return; }
        c.save(); trace(); c.fillStyle = rgb(WBASE); c.fill(); c.clip();
        const sp = Math.round((A0[1] - A[1] > H * .6 ? 2 : 4) * d), T = FACE[o.tex], k = (x - EX) * F, away = k < 0; // the left walls run away from us rightward, the right ones towards us
        for (let X = Math.max(0, Math.floor(l)); X < Math.min(W, r); X += sp) {
          const q = k / (X + sp / 2 - CX), z = EZ + q, s = F / q; if (!(q > 0)) continue;
          const zl = EZ + k / (X - CX), zr = EZ + k / (X + sp - CX), at = (v) => Math.min(863, Math.max(0, (away ? v - o.z0 : o.z1 - v) * WP)), u = Math.max(0, at(zl)), w = Math.max(1, Math.min(860 - u, at(zr) - u)); c.drawImage(WA, T[0] + u, T[1], w * (1 + 1 / sp), o.h * WP, X, CY + (EY - o.h) * s, sp + 1, o.h * s);
        }
        c.restore();
        if (o.sdoor != null && o.sdoor - .6 > za) { const D = o.sdoor; fill([[x, 0, D - .6], [x, 0, D + .6], [x, 2.1, D + .6], [x, 2.1, D - .6]], 'rgb(44,30,25)'); fill([[x, 2.1, D - .75], [x, 2.1, D + .75], [x, 2.28, D + .75], [x, 2.28, D - .75]], 'rgb(104,74,48)'); fill([[x, 0, D + .44], [x, 0, D + .6], [x, 2.1, D + .6], [x, 2.1, D + .44]], 'rgb(214,176,130)'); }
        trace(); lightWall([A[0], B[0]], L, zc, A[1], A0[1]);
        { const q = c.createLinearGradient(0, B0[1] - .8 * F / (zb - EZ), 0, A0[1]); q.addColorStop(0, 'rgba(46,26,26,0)'); q.addColorStop(1, 'rgba(46,26,26,.4)'); fill([[x, 0, za], [x, 0, zb], [x, .8, zb], [x, .8, za]], q); }
        c.strokeStyle = rgb(fg(lit([.9, .74, .55], n * .4, .8, -.2), zc), .9); c.lineWidth = Math.max(1, .09 * F / zc); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
        c.strokeStyle = rgb(fg(lit(ALB, n, 0, 0), zb - EZ)); c.lineWidth = 1.6 * d; c.beginPath(); c.moveTo(B[0], B[1]); c.lineTo(B0[0], B0[1]); c.stroke();
      }
      function mosque() { // the mosque's east wall and its gate, the fronds of its roof showing over it
        const z = WALLZ, zc = z - EZ, A = PJ(-34, WALLH, z).map(Math.round), B = PJ(30, 0, z).map(Math.round), s = F / zc; if (zc < NEAR || zc > 130) return;
        for (let x = -34; x < 30; x += 28) { const w = Math.min(28, 30 - x), X = Math.round(PJ(x, 0, z)[0]); c.drawImage(WA, MOSQ[0], MOSQ[1], w * WP, MOSQ[3], X, A[1], Math.round(PJ(x + w, 0, z)[0]) - X, B[1] - A[1]); }
        for (const x of [-31, -1.4, 3.4, 9.6]) { const q = PJ(x, WALLH, z), w = .8 * s; c.drawImage(WA, 1000 + (x * 40 | 0) % 60, 440, 58, 274, q[0], A[1], w, B[1] - A[1]); c.fillStyle = 'rgba(60,34,30,.3)'; c.fillRect(q[0] + w, A[1], w * .5, B[1] - A[1]); } // buttresses
        put(GATE, GX - 1.55, 3.1, z, 3.1, 3.1);
        c.beginPath(); c.rect(A[0], A[1], B[0] - A[0], B[1] - A[1]); lightWall([Math.max(-W, A[0]), Math.min(W * 2, B[0])], factor(ALB, 0, -1, 1), zc, A[1], B[1]);
        if (onWall.length && sunK > 0) { c.beginPath(); onWall.forEach(path); c.fillStyle = 'rgba(48,28,44,.42)'; c.save(); const q = new Path2D(); q.rect(0, A[1], W, B[1] - A[1]); c.clip(q); c.fill(); c.restore(); }
        if (zc < 60) foot(-34, 30, z, zc, .38);
        for (let x = -33; x < 30; x += 12) { const q = PJ(x, WALLH + .3, z + .3), m = F / q[2]; c.save(); c.beginPath(); c.rect(q[0], q[1], 12 * m, .34 * m); c.clip(); c.drawImage(WA, ...FROND, q[0], q[1], 12 * m, 1.1 * m); c.restore(); }
        lip(-34, 30, WALLH, z, zc);
      }
      function palm(o) {
        const zc = o.z - EZ; if (zc < 2.6) return; const q = PJ(o.x, 0, o.z), h = o.h * F / zc, w = h * PW / PH * (440 / 640) / (PW / PH); if (q[0] + w < 0 || q[0] - w > W) return;
        const a = c01((zc - 2.6) / 2) * (o.lv === 3 ? .5 : 1 - fogOf(zc) * .62);
        c.setTransform(1, 0, .008 * Math.sin(t * .7 + o.ph), 1, q[0], q[1]);
        const e = Math.max(c01(back * 1.25), dusk); if (e < 1) { c.globalAlpha = a; c.drawImage(SP, o.kind * PW, 0, PW, PH, -w / 2, -h, w, h); } if (e > 0) { c.globalAlpha = a * e; c.drawImage(SP, o.kind * PW, PH, PW, PH, -w / 2, -h, w, h); }
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
      }
      function mound(x, z, hl, hw, ht, alb, a, stones) { // a grave: earth heaped long, a lit shoulder and a shaded one
        const zc = z - EZ; if (zc - hl < 1.2) return; const q = PJ(x, 0, z), s = F / zc; if (q[0] < -2 * s || q[0] > W + 2 * s) return;
        const pts = []; for (let i = 0; i < 20; i++) { const an = i / 20 * TAU, C = Math.cos(an), S1 = Math.sin(an); [[1, 0], [.74, .42], [.44, .8], [.14, 1]].forEach(([r, y]) => { const v = PJ(x + C * hw * r, ht * y, z + S1 * hl * (1 - (1 - r) * .45)); pts.push([v[0], v[1]]); }); }
        const P = hull(pts), xs = P.map((v) => v[0]), l = Math.min(...xs), r = Math.max(...xs), y0 = Math.min(...P.map((v) => v[1])), y1 = Math.max(...P.map((v) => v[1]));
        c.globalAlpha = a; c.drawImage(st.dark, l - (r - l) * .3, y1 - (y1 - y0) * .5, (r - l) * 1.6, (y1 - y0) * .8);
        c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath();
        const Q = c.createLinearGradient(l, 0, r, 0), n = (u) => rgb(fg(lit(alb, u * .8, .5, -.35), zc)); Q.addColorStop(0, n(-1)); Q.addColorStop(.4, n(-.35)); Q.addColorStop(.7, n(.3)); Q.addColorStop(1, n(1)); c.fillStyle = Q; c.fill();
        const V = c.createLinearGradient(0, y0, 0, y1), lt = lit(alb.map((v) => v * 1.15), 0, .9, .4); V.addColorStop(0, rgb(fg(lt, zc), .85)); V.addColorStop(.3, rgb(fg(lt, zc), .12)); V.addColorStop(.6, 'rgba(34,18,24,.05)'); V.addColorStop(1, 'rgba(34,18,24,.42)'); c.fillStyle = V; c.fill();
        if (s > 40 * d) { const k = rand(x * 91 + z * 7 | 0); c.save(); c.clip(); for (let i = 0; i < 46; i++) { const X = mix(l, r, k()), Y = mix(y0, y1, k()), m = (.8 + k() * 2.6) * s / 90; c.fillStyle = 'rgba(30,16,20,.14)'; c.beginPath(); c.ellipse(X, Y, m * 1.4, m * .8, 0, 0, TAU); c.fill(); } c.restore(); }
        if (stones) for (const sz of [hl, -hl]) { const v = PJ(x, 0, z + sz), m = F / v[2], w = .17 * m, h = .42 * m, G = c.createLinearGradient(v[0] - w, 0, v[0] + w, 0); G.addColorStop(0, rgb(fg(lit([.66, .6, .54], -.8, .2, -.4), zc))); G.addColorStop(1, rgb(fg(lit([.42, .38, .36], .8, .1, -.4), zc))); c.fillStyle = G; c.beginPath(); c.moveTo(v[0] - w, v[1]); c.quadraticCurveTo(v[0] - w * 1.05, v[1] - h * .9, v[0] - w * .2, v[1] - h); c.quadraticCurveTo(v[0] + w, v[1] - h * .95, v[0] + w * .9, v[1]); c.closePath(); c.fill(); }
        c.globalAlpha = 1;
      }
      function grave(a) { // the open grave and the earth taken from it
        const [x, z] = GRAVE; c.globalAlpha = a;
        fill([[x - .45, 0, z - 1.1], [x + .45, 0, z - 1.1], [x + .45, 0, z + 1.1], [x - .45, 0, z + 1.1]], 'rgb(34,20,20)');
        c.save(); c.clip(); fill([[x - .45, 0, z - 1.1], [x - .45, 0, z + 1.1], [x - .45, -.55, z + 1.1], [x - .45, -.55, z - 1.1]], rgb(lit([.6, .4, .28], .3, .5, -.5))); fill([[x - .45, 0, z + 1.1], [x + .45, 0, z + 1.1], [x + .45, -.4, z + 1.1], [x - .45, -.4, z + 1.1]], rgb(lit([.5, .33, .23], 0, .3, -.6))); c.restore();

        c.globalAlpha = 1; mound(x + 1.35, z + .5, 1, .5, .42, [.56, .38, .27], a, 0);
      }
      function bush(x, z, s) { // a gharqad: a low thorny bush
        const zc = z - EZ; if (zc < 2) return; const q = PJ(x, 0, z), m = s * F / zc, r = rand(x * 13 + 400 | 0); if (q[0] < -m || q[0] > W + m) return;
        c.lineWidth = Math.max(1, m * .012);
        for (let k = 0; k < 3; k++) { c.strokeStyle = rgb(fg(mixc(lit([.3, .33, .22], side * .5, .5, -.3), [26, 20, 28], [.6, .3, 0][k]), zc)); c.beginPath(); for (let i = 0; i < 70; i++) { const a = -Math.PI * (.03 + .94 * r()), l = m * (.45 + .4 * r()), X = q[0] + (r() - .5) * m * .4, ex = X + Math.cos(a) * l, ey = q[1] + Math.sin(a) * l * .8; c.moveTo(X, q[1] - m * .04); c.quadraticCurveTo(mix(X, ex, .3), mix(q[1], ey, .8), ex, ey); for (let j = 0; j < 4; j++) { const u = .45 + j * .15, ux = mix(X, ex, u), uy = mix(q[1], ey, u ** .8); c.moveTo(ux, uy); c.lineTo(ux + (r() - .5) * m * .16, uy - r() * m * .1); } } c.stroke(); }
      }
      function contact(q, h) { c.globalAlpha *= .75; c.drawImage(st.dark, q[0] - h * .3, q[1] - h * .055, h * .6, h * .11); }
      function husayn(x, z) {
        const q = PJ(x, 0, z), h = 1.8 * F / q[2]; c.globalAlpha = HU.vis; contact(q, h); c.globalAlpha = 1;
        Holy.draw(c, { who: 'husayn', pose: HU.moving || (huEnd > 0 && huEnd < 1) || (oath > 0 && oath < 1) ? 'walk' : 'stand', phase: HU.ph * .5 + huEnd * 2 + oath, x: q[0], y: q[1], h, t, amb: mix(1, .5, dusk) * (1 - night * .4), alpha: HU.vis, arms: p > .77 && p < .835 ? [[-.24, -.9]] : undefined });
      }

      // the bier: two poles, the frame, the green pall with its gold edge; under it nothing is shown
      function bier() {
        const { hx, hz, x: bx, z: bz } = BI, zc = bz - EZ; if (zc < 1.6) return;
        const y = mix(1.44, .42, setDown) + (BI.moving ? .012 * Math.sin(BI.ph * 6) : 0), L = 1.02, s = F / zc, P = (u, v, h) => PJ(bx + hx * u - hz * v, h, bz + hz * u + hx * v);
        const line = (A, w, col) => { c.strokeStyle = col; c.lineWidth = Math.max(1, w * s); c.beginPath(); A.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); };
        c.globalAlpha = bierA;
        const wood = rgb(fg(lit([.42, .29, .19], side * .4, .5, -.5), zc)), sd = (-hz * (EX - bx) + hx * (EZ - bz)) > 0 ? 1 : -1, en = (hx * (EX - bx) + hz * (EZ - bz)) > 0 ? 1 : -1;
        if (setDown > .2) [[-.9, -sd], [.9, -sd], [-.9, sd], [.9, sd]].forEach(([u, v]) => line([P(u, v * .32, 0), P(u, v * .32, y)], .07, wood));
        [-sd, sd].forEach((v) => line([P(-1.75, v * .32, y), P(1.75, v * .32, y)], .075, wood));
        const yh = y - .3, yT = y + .2, PR = [[.42, yh], [.41, y + .02], [.33, yT - .05], [.16, yT + .03], [0, yT + .06]], G = [.13, .42, .28];
        const face = (pts, a, b, n1, n2) => { c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); const q = c.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, rgb(fg(lit(G.map((v) => v * 1.25), ...n1), zc))); q.addColorStop(.36, rgb(fg(lit(G, ...n2), zc))); q.addColorStop(1, rgb(fg(lit(G.map((v) => v * .5), ...n2), zc))); c.fillStyle = q; c.fill(); };
        const nS = [-hz * sd, 0, hx * sd], nE = [hx * en, 0, hz * en], gold = rgb(fg(lit([.98, .74, .3], nS[0] * .5, .5, nS[2] * .5 - .3), zc));
        const hem = Array.from({ length: 25 }, (_, i) => P(mix(-L, L, i / 24), sd * .42, yh + .022 * Math.cos(i * Math.PI / 2))), endOn = Math.abs(hx) < .8;
        if (endOn) { const Q = PR.map(([v, h]) => P(en * L, v, h)).concat(PR.slice(0, -1).reverse().map(([v, h]) => P(en * L, -v, h))); face(Q, P(en * L, 0, yT + .06), P(en * L, 0, yh), [0, .9, -.4], [nE[0], .1, nE[2]]); line([P(en * L, -.42, yh + .06), P(en * L, .42, yh + .06)], .045, gold); }
        face([...hem, ...PR.slice(1).map(([v, h], i) => P(L - i * .03, sd * v, h)), P(L - .1, -sd * .2, yT + .02), P(-L + .1, -sd * .2, yT + .02), ...PR.slice(1).reverse().map(([v, h], i) => P(-L + (3 - i) * .03, sd * v, h))], P(0, 0, yT + .06), P(0, sd * .42, yh), [0, 1, 0], [nS[0] * .9, .3, nS[2] * .9]);
        if (s > 24 * d) { c.lineCap = 'round'; for (let i = 0; i < 13; i++) { const u = -L + .1 + i * .155; [[.03, 'rgba(6,24,18,.36)', 0], [.014, `rgba(190,240,190,${(.2 * sunK).toFixed(3)})`, -.03]].forEach(([w, col, o]) => { const a = P(u + o, sd * .38, y + .06), b = P(u + o + .02, sd * .42, yh + .04), m = P(u + o - .02, sd * .42, y - .1); c.strokeStyle = col; c.lineWidth = w * s; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.stroke(); }); } c.lineCap = 'butt'; }
        for (const u of [-.6, 0, .6]) line(PR.map(([v, h]) => P(u, sd * v, h)), .05, gold); // gold bands across the pall
        line(Array.from({ length: 13 }, (_, i) => P(mix(-L, L, i / 12), sd * .42, yh + .07)), .05, gold); line(Array.from({ length: 13 }, (_, i) => P(mix(-L, L, i / 12), sd * .42, yh + .13)), .014, gold);
        if (back > .05) line([P(-L + .1, 0, yT + .06), P(L - .1, 0, yT + .06)], .03, `rgba(255,206,140,${(.8 * back).toFixed(3)})`);
        c.globalAlpha = 1;
      }

      // a person: robe, cloak, wrapped head or helmet, never a face. Drawn in units of his height, facing right (dir -1 mirrors him), up is negative
      function man(x, z, o) {
        const q = PJ(x, 0, z), h = o.h * F / q[2], D = o.dir || 1; if (q[0] < -h || q[0] > W + h) return;
        const f = fogOf(q[2]), step = o.step == null ? 0 : Math.sin(o.step * Math.PI), ab = Math.abs(step), sw = .004 * Math.sin(t * .8 + o.ph), big = h > 44 * d, fr = o.front || o.back;
        const col = (a, nx, nz, k = 1) => { const v = lit(a, nx * D, .14, nz, k); return rgb(f > .02 ? mixc(v, fogC, f) : v); }; // nx toward his front, nz away from us
        const tri = (a, w, k = 1) => { const v = c.createLinearGradient(-w, 0, w, 0); v.addColorStop(0, col(a, -.95, -.15, k)); v.addColorStop(.42, col(a, -.2, -.95, k * .9)); v.addColorStop(.62, col(a, .3, -.9, k * .9)); v.addColorStop(1, col(a, .95, -.1, k)); return v; };
        c.globalAlpha = o.a ?? 1; contact(q, h); c.globalAlpha = o.a ?? 1;
        c.setTransform(h * o.w * D, 0, -(.025 * ab + .03 * (o.bow || 0) * !fr) * h * D, h, q[0], q[1] - ab * .01 * h);
        const hf = (fr ? .155 : .125) + ab * .05, hb = (fr ? .155 : .16) + ab * .04, sf = fr ? .118 : .088, sb = fr ? .118 : .112, y0 = o.kind === 1 ? -.05 : 0, cl = o.kind === 1 ? o.tunic : o.cloak;
        if (o.kind === 1 || ab > .3) { c.fillStyle = 'rgba(44,28,24,.95)'; c.beginPath(); c.ellipse(.05 + ab * .07, -.012, .045, .016, 0, 0, TAU); c.ellipse(-.05 - ab * .06, -.012, .042, .016, 0, 0, TAU); c.fill(); }
        const body = () => {
          c.beginPath(); c.moveTo(.035, -.845); c.quadraticCurveTo(sf * .9, -.825, sf, -.755); c.bezierCurveTo(sf * 1.25, -.5, hf * .92 + sw, -.25, hf + sw, y0);
          c.quadraticCurveTo(0, y0 + .022, -hb + sw, y0); c.bezierCurveTo(-hb * .94 + sw, -.25, -sb * 1.2, -.5, -sb, -.755); c.quadraticCurveTo(-sb * .85, -.83, -.035, -.845); c.closePath();
        };
        if (back > .04) { c.save(); c.beginPath(); c.rect(-.3, -.72, .6, .74); c.clip(); c.translate(side * D * .01, 0); body(); c.fillStyle = `rgba(150,82,50,${(.5 * back).toFixed(3)})`; c.fill(); c.restore(); } // the low sun on the edge of the robe, below the shoulder: no ring of light round a head
        body(); c.fillStyle = tri(cl, hb); c.fill();
        c.save(); c.clip();
        const tx = fr ? .01 : .06;
        if (o.kind === 0 && !o.back) { c.beginPath(); c.moveTo(tx - .02, -.83); c.lineTo(tx + .035, -.83); c.quadraticCurveTo(tx + .05, -.4, tx + .075, .03); c.lineTo(tx - .05, .03); c.quadraticCurveTo(tx - .03, -.4, tx - .02, -.83); c.fillStyle = tri(o.tunic, .14, .95); c.fill(); c.strokeStyle = 'rgba(24,14,14,.4)'; c.lineWidth = .011; c.beginPath(); c.moveTo(tx - .02, -.8); c.quadraticCurveTo(tx - .03, -.4, tx - .05, .03); c.stroke(); } // a cloak hanging open over a paler robe
        if (o.kind === 1) { c.fillStyle = 'rgba(58,32,22,.75)'; c.fillRect(-.2, -.52, .4, .03); c.strokeStyle = 'rgba(58,32,22,.7)'; c.lineWidth = .014; c.beginPath(); c.moveTo(tx, -.5); c.lineTo(tx + .012, -.36); c.stroke(); } // a girdle
        if (o.kind === 2) { c.beginPath(); c.moveTo(-.22, -.86); c.lineTo(.06, -.86); c.quadraticCurveTo(.1, -.58, .2, -.4); c.lineTo(.2, -.33); c.quadraticCurveTo(0, -.32, -.22, -.12); c.closePath(); c.fillStyle = tri(o.tunic, .17); c.fill(); c.strokeStyle = 'rgba(24,14,14,.32)'; c.lineWidth = .01; c.beginPath(); c.moveTo(-.1, -.78); c.quadraticCurveTo(0, -.5, .19, -.34); c.moveTo(-.13, -.62); c.quadraticCurveTo(-.02, -.42, .17, -.29); c.stroke(); } // a mantle thrown over one shoulder
        if (big) {
          c.strokeStyle = 'rgba(24,12,18,.28)'; c.lineWidth = .013; c.beginPath(); [-.1, -.055, -.01, .06].forEach((v, i) => { c.moveTo(v * .7, -.54 + i * .03); c.quadraticCurveTo(v, -.26, v * 1.35 + sw - ab * .03, .02); }); c.stroke();
          c.strokeStyle = `rgba(255,232,186,${(.17 * sunK * (1 - back)).toFixed(3)})`; c.lineWidth = .009; c.beginPath(); [-.115, -.07, -.025].forEach((v) => { c.moveTo(v * .7, -.58); c.quadraticCurveTo(v, -.3, v * 1.35 + sw - ab * .03, .02); }); c.stroke();
        }
        { const v = c.createLinearGradient(0, -.34, 0, 0); v.addColorStop(0, 'rgba(44,22,24,0)'); v.addColorStop(1, 'rgba(44,22,24,.36)'); c.fillStyle = v; c.fillRect(-.3, -.34, .6, .36); }
        c.restore();
        // the head
        const HX = fr ? 0 : .014, by = (o.bow || 0) * .012, hy = -.905 + by, face = o.head.map((v) => v * .55);
        if (o.helm) { // a curtain of mail to the shoulders under a conical helmet: no face to be seen
          c.beginPath(); c.moveTo(-.085, -.765); c.quadraticCurveTo(-.066, -.85, -.06, hy - .01); c.lineTo(HX + .06, hy - .01); c.quadraticCurveTo(HX + .064, -.85, HX + .075, -.77); c.quadraticCurveTo(0, -.735, -.085, -.765); c.fillStyle = tri([.34, .33, .35], .08); c.fill();
          if (big) { c.strokeStyle = 'rgba(16,14,20,.4)'; c.lineWidth = .006; c.beginPath(); for (let i = 0; i < 5; i++) { c.moveTo(-.075, -.79 - i * .022); c.quadraticCurveTo(0, -.77 - i * .022, HX + .068, -.79 - i * .022); } c.stroke(); }
          c.beginPath(); c.moveTo(-.066, hy); c.bezierCurveTo(-.064, hy - .07, -.02, hy - .1, HX * .5, hy - .135); c.bezierCurveTo(.034, hy - .1, HX + .062, hy - .07, HX + .066, hy); c.quadraticCurveTo(0, hy + .018, -.066, hy); c.fillStyle = tri([.72, .7, .68], .07); c.fill();
          c.strokeStyle = col([.62, .44, .22], 0, -.9); c.lineWidth = .013; c.beginPath(); c.moveTo(-.066, hy); c.quadraticCurveTo(0, hy + .018, HX + .066, hy); c.stroke();
          if (big && sunK > .3) { c.fillStyle = `rgba(255,250,232,${(.55 * sunK).toFixed(3)})`; c.beginPath(); c.ellipse(side * D * .03, hy - .05, .008, .026, side * D * .4, 0, TAU); c.fill(); }
        } else if (o.turban) {
          c.beginPath(); c.moveTo(-.038, -.82); c.lineTo(HX + .036, -.82); c.quadraticCurveTo(HX + .055, -.87, HX + .05, hy - .005); c.lineTo(-.048, hy - .005); c.quadraticCurveTo(-.05, -.87, -.038, -.82); c.fillStyle = tri(o.back ? o.head : face, .06, .8); c.fill();
          if (!o.front) { c.beginPath(); c.moveTo(-.055, hy); c.lineTo(-.012, hy + .01); c.quadraticCurveTo(-.02, -.8, -.03, -.69); c.lineTo(-.085, -.7); c.quadraticCurveTo(-.062, -.8, -.055, hy); c.fillStyle = tri(o.head.map((v) => v * .9), .07); c.fill(); } // its tail down his back
          c.beginPath(); c.ellipse(HX * .6, hy - .026, .074, .052, -.1, 0, TAU); c.fillStyle = tri(o.head, .075); c.fill();
          if (big) { c.strokeStyle = 'rgba(30,16,14,.32)'; c.lineWidth = .008; c.beginPath(); c.moveTo(-.066, hy - .012); c.quadraticCurveTo(0, hy + .01, .072, hy - .045); c.moveTo(-.062, hy - .044); c.quadraticCurveTo(0, hy - .026, .056, hy - .07); c.stroke(); }
        } else { // a cloth that falls to the shoulders
          c.beginPath(); c.moveTo(-.112, -.745); c.quadraticCurveTo(-.07, -.83, -.064, hy); c.bezierCurveTo(-.062, hy - .08, HX + .058, hy - .08, HX + .06, hy); c.quadraticCurveTo(HX + .058, -.84, .07, -.775); c.quadraticCurveTo(-.01, -.72, -.112, -.745); c.fillStyle = tri(o.head, .078); c.fill();
          if (!fr) { c.beginPath(); c.moveTo(HX + .05, hy - .012); c.quadraticCurveTo(HX + .062, -.86, HX + .036, -.815); c.quadraticCurveTo(HX + .008, -.85, HX + .02, hy - .012); c.closePath(); c.fillStyle = col(face, .5, -.7, .7); c.fill(); }
          if (big) { c.strokeStyle = 'rgba(30,16,14,.6)'; c.lineWidth = .013; c.beginPath(); c.moveTo(-.064, hy - .022); c.quadraticCurveTo(0, hy - .006, HX + .06, hy - .022); c.stroke(); }
        }
        // the near arm, and what it carries
        const A = o.arm || (o.spear ? [.13, -.6] : o.sword != null ? [.17, -.53] : [.03 + step * .06, -.42]), sx = fr ? .1 : -.02, wood = col([.24, .16, .11], -.2, -.9);
        if (o.spear) { c.strokeStyle = wood; c.lineWidth = .02; c.beginPath(); c.moveTo(A[0] - .03, .0); c.lineTo(A[0] + .035, -1.58); c.stroke(); c.save(); c.translate(A[0] + .035, -1.58); c.rotate(.02); c.beginPath(); c.moveTo(0, -.17); c.quadraticCurveTo(.034, -.06, .01, 0); c.lineTo(-.01, 0); c.quadraticCurveTo(-.034, -.06, 0, -.17); c.fillStyle = tri([.86, .86, .88], .03, 1.2); c.fill(); c.restore(); }
        if (o.sword != null) { // straight steel, its edge taking the light
          c.save(); c.translate(A[0], A[1]); c.rotate(o.sword); const gl = c01(.55 + .45 * Math.sin(t * 1.3 + o.ph * 7)) * sunK;
          c.beginPath(); c.moveTo(0, -.014); c.lineTo(.5, -.011); c.lineTo(.56, 0); c.lineTo(.5, .011); c.lineTo(0, .014); c.closePath(); c.fillStyle = col([.86, .87, .9], -.3, -.8, 1.2); c.fill(); c.strokeStyle = `rgba(255,252,238,${(.35 + .5 * gl).toFixed(3)})`; c.lineWidth = .006; c.beginPath(); c.moveTo(.02, -.006); c.lineTo(.54, -.003); c.stroke();
          c.fillStyle = 'rgb(140,100,52)'; c.fillRect(-.012, -.045, .02, .09); c.fillStyle = 'rgb(62,42,30)'; c.fillRect(-.085, -.011, .075, .022); c.restore();
          if (gl > .7 && big) { const u = .36, gx = A[0] + Math.cos(o.sword) * u, gy = A[1] + Math.sin(o.sword) * u; c.globalCompositeOperation = 'lighter'; c.globalAlpha = (gl - .7) * 1.6 * (o.a ?? 1); c.drawImage(st.sun, gx - .09, gy - .09, .18, .18); c.globalCompositeOperation = 'source-over'; c.globalAlpha = o.a ?? 1; }
        }
        const ex = mix(sx, A[0], .5) - (A[1] < -.8 ? -.04 : .05), ey = mix(-.76, A[1], .5) + (A[1] < -.8 ? .05 : .02), sl = o.kind === 1 ? o.tunic : o.cloak;
        const arm = (w, s) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, -.755); c.quadraticCurveTo(ex, ey, A[0], A[1]); c.stroke(); c.lineCap = 'butt'; };
        if (!o.back || o.arm) { arm(.074, 'rgba(26,14,18,.3)'); arm(.06, col(sl, side * D * .2, -.9, .9)); }
        if (o.shield) { const r = .15, v = c.createRadialGradient(-.05, -.66, .01, 0, -.6, r * 1.2); v.addColorStop(0, col([.66, .4, .24], -.3, -.8, 1.15)); v.addColorStop(1, col([.32, .18, .12], .3, -.8)); c.beginPath(); c.ellipse(.02, -.6, r * .84, r, 0, 0, TAU); c.fillStyle = v; c.fill(); c.strokeStyle = col([.7, .6, .46], -.4, -.8); c.lineWidth = .013; c.stroke(); c.strokeStyle = 'rgba(30,16,12,.35)'; c.lineWidth = .006; c.beginPath(); c.ellipse(.02, -.6, r * .55, r * .66, 0, 0, TAU); c.stroke(); c.fillStyle = col([.9, .84, .74], -.4, -.7, 1.2); c.beginPath(); c.ellipse(.02, -.6, .026, .03, 0, 0, TAU); c.fill(); }
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
      }

      // the woman on the mule: a figure wrapped in a dark cloak from head to foot, no face. In metres, facing right
      function mule(x, z, o) {
        const q = PJ(x, 0, z), s = F / q[2] * 1.04; if (q[0] < -2 * s || q[0] > W + 2 * s) return;
        const D = o.dir, st3 = o.step, f = fogOf(q[2]), col = (a, nx, ny, k = 1) => rgb(mixc(lit(a, nx * D, ny, -.7, k), fogC, f)), HIDE = [.5, .43, .37];
        c.drawImage(st.dark, q[0] - 1.3 * s, q[1] - .16 * s, 2.6 * s, .32 * s);
        c.setTransform(s * D, 0, 0, s, q[0], q[1] - (st3 == null ? 0 : Math.abs(Math.sin(st3)) * .02 * s));
        const leg = (x0, ph, k) => { const a = st3 == null ? 0 : Math.sin(st3 + ph) * .24, kx = x0 + a * .5, fx = x0 + a + (x0 < 0 ? -.03 : .02); c.fillStyle = col(HIDE.map((v) => v * k), 0, .1); c.beginPath(); c.moveTo(x0 - .12, -.92); c.quadraticCurveTo(kx - .09, -.6, kx - .045, -.46); c.lineTo(fx - .035, -.09); c.lineTo(fx + .035, -.09); c.lineTo(kx + .05, -.46); c.quadraticCurveTo(kx + .1, -.6, x0 + .13, -.92); c.closePath(); c.fill(); c.fillStyle = 'rgb(42,32,30)'; c.beginPath(); c.moveTo(fx - .045, -.1); c.lineTo(fx + .045, -.1); c.lineTo(fx + .065, 0); c.lineTo(fx - .05, 0); c.closePath(); c.fill(); };
        leg(-.56, 3.1, .62); leg(.5, 1.6, .62);
        c.strokeStyle = 'rgb(58,46,42)'; c.lineWidth = .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(-.8, -1.14); c.quadraticCurveTo(-.98, -1, -.92, -.56 + .02 * Math.sin(t * 2)); c.stroke(); c.lineWidth = .1; c.beginPath(); c.moveTo(-.93, -.72); c.lineTo(-.92, -.54); c.stroke(); c.lineCap = 'butt';
        c.beginPath(); c.moveTo(-.82, -1.02); c.bezierCurveTo(-.86, -1.3, -.62, -1.36, -.42, -1.31); c.quadraticCurveTo(0, -1.22, .36, -1.33); c.bezierCurveTo(.56, -1.42, .68, -1.64, .84, -1.76); c.lineTo(.8, -2.02); c.quadraticCurveTo(.88, -1.98, .91, -1.8); c.lineTo(.95, -2.02); c.quadraticCurveTo(1.02, -1.94, .99, -1.76);
        c.quadraticCurveTo(1.14, -1.66, 1.27, -1.42); c.quadraticCurveTo(1.33, -1.32, 1.25, -1.28); c.quadraticCurveTo(1.14, -1.26, 1.06, -1.38); c.quadraticCurveTo(.96, -1.44, .88, -1.42); c.bezierCurveTo(.8, -1.2, .76, -1, .6, -.86); c.quadraticCurveTo(.1, -.7, -.42, -.8); c.quadraticCurveTo(-.76, -.8, -.82, -1.02); c.closePath();
        let g2 = c.createLinearGradient(0, -1.5, 0, -.74); g2.addColorStop(0, col(HIDE.map((v) => v * 1.12), -.2, .8)); g2.addColorStop(.5, col(HIDE, -.2, .2)); g2.addColorStop(1, col(HIDE.map((v) => v * .6), 0, -.3)); c.fillStyle = g2; c.fill();
        c.fillStyle = 'rgba(222,206,182,.5)'; c.beginPath(); c.ellipse(1.23, -1.34, .06, .07, .5, 0, TAU); c.fill(); // the pale muzzle
        c.strokeStyle = 'rgba(48,36,34,.85)'; c.lineWidth = .06; c.beginPath(); c.moveTo(.4, -1.36); c.quadraticCurveTo(.64, -1.62, .85, -1.78); c.stroke(); // the mane
        leg(-.68, 0, 1); leg(.4, 4.7, 1);
        c.fillStyle = col([.56, .2, .15], -.2, .3); c.beginPath(); c.moveTo(-.46, -1.32); c.quadraticCurveTo(-.05, -1.24, .34, -1.33); c.lineTo(.38, -.86); c.quadraticCurveTo(-.05, -.76, -.5, -.86); c.closePath(); c.fill(); // the saddle cloth
        c.strokeStyle = col([.86, .7, .42], -.2, .3); c.lineWidth = .025; c.beginPath(); c.moveTo(.375, -.9); c.quadraticCurveTo(-.05, -.8, -.495, -.9); c.stroke(); c.lineWidth = .012; c.beginPath(); for (let i = 0; i < 15; i++) { const X = -.48 + i * .06; c.moveTo(X, -.85 + .05 * Math.sin(i / 14 * Math.PI)); c.lineTo(X, -.79 + .05 * Math.sin(i / 14 * Math.PI)); } c.stroke();
        c.strokeStyle = 'rgba(52,34,26,.9)'; c.lineWidth = .02; c.beginPath(); c.moveTo(1.12, -1.5); c.quadraticCurveTo(.7, -1.34, .28, -1.52); c.moveTo(1.06, -1.7); c.lineTo(1.16, -1.36); c.stroke(); // rein and bridle
        const cloak = () => { c.beginPath(); c.moveTo(-.03, -2.36); c.bezierCurveTo(.13, -2.35, .16, -2.2, .14, -2.06); c.bezierCurveTo(.3, -1.96, .32, -1.66, .4, -1.44); c.quadraticCurveTo(.44, -1.1, .3, -.88); c.quadraticCurveTo(.02, -.94, -.36, -1.02); c.bezierCurveTo(-.42, -1.4, -.36, -1.9, -.2, -2.06); c.bezierCurveTo(-.22, -2.24, -.16, -2.36, -.03, -2.36); c.closePath(); };
        const NAVY = [.27, .25, .33];
        if (back > .04) { c.save(); c.beginPath(); c.rect(-1, -1.95, 2, 2); c.clip(); c.translate(side * D * .02, 0); cloak(); c.fillStyle = `rgba(150,82,50,${(.5 * back).toFixed(3)})`; c.fill(); c.restore(); }
        cloak(); g2 = c.createLinearGradient(-.4, 0, .4, 0); g2.addColorStop(0, col(NAVY.map((v) => v * 1.2), -.95, .2)); g2.addColorStop(.45, col(NAVY, -.2, .2)); g2.addColorStop(1, col(NAVY.map((v) => v * .75), .9, .1)); c.fillStyle = g2; c.fill();
        c.save(); c.clip(); c.strokeStyle = 'rgba(8,6,14,.45)'; c.lineWidth = .022; c.beginPath(); [[-.12, -.3], [-.03, -.14], [.05, .04], [.1, .2]].forEach(([a, b]) => { c.moveTo(a, -2.02); c.quadraticCurveTo(a - .02, -1.6, b, -.9); }); c.moveTo(-.18, -2.04); c.quadraticCurveTo(0, -1.94, .15, -2.04); c.moveTo(.1, -1.66); c.quadraticCurveTo(.24, -1.5, .38, -1.5); c.stroke();
        c.strokeStyle = `rgba(214,206,226,${(.22 * sunK).toFixed(3)})`; c.lineWidth = .014; c.beginPath(); [[-.15, -.34], [-.06, -.18], [.02, 0]].forEach(([a, b]) => { c.moveTo(a, -2); c.quadraticCurveTo(a - .02, -1.6, b, -.9); }); c.stroke();
        c.fillStyle = 'rgba(10,8,16,.5)'; c.beginPath(); c.ellipse(.075, -2.18, .055, .11, .08, 0, TAU); c.fill(); c.restore(); // the fold of the hood: shadow, no face
        c.setTransform(1, 0, 0, 1, 0, 0);
      }
    },
  };
})();
