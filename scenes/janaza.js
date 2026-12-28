// التشييع (al-Irshad 2:17–19), Safar 50 AH, Medina. A pinhole camera over a small Medina in metres, keyed on p, looking
// west: x north (right), y up, z west (away). The open court of al-Balat east of the Prophet's mosque; the mosque's east
// wall of mud brick with its gate, and against it the low rooms of the Prophet's wives (no dome and no minaret: both came
// later). On the court's north side his house. Morning: the bier, draped in green with a gold edge, on four bearers'
// shoulders, comes out of the door; al-Husayn walks before it (Holy.draw, who 'husayn'); Banu Hashim follow. The body is
// never drawn: a draped bier only. Banu Umayya gather at the gate in arms, swords and spears, and come out to block the
// way; a woman on a mule (a faceless cloaked silhouette) rides up from the lane on the left; Marwan lifts his sword; Ibn
// 'Abbas steps between them, then turns to her; al-Husayn steps before the bier for his oath. The procession turns from
// the mosque and goes east through the town and the gardens to al-Baqi', the camera backing before it while the sun
// crosses to the west; by the grave of Fatima bint Asad the bier is set down, the mourners close round, and a fresh mound
// stands beside hers at sunset. Everyone but al-Husayn is a faceless silhouette. No arrows (al-Irshad has none).
// Everything follows from p; t only moves cloth, smoke and the glint of iron.
//   -.05–.02  morning over the court, the house door        .02–.30  the bier comes out and goes toward the gate
//   .11–.21   Banu Umayya gather at the gate in arms          .215–.29 they come out and block the way
//   .305–.375 the woman on the mule rides up                  .415–.44 Marwan steps out, sword raised (lowered .62–.66)
//   .50–.535  Ibn 'Abbas steps between                       .655–.68 he turns to her
//   .765–.79  al-Husayn steps before the bier (the oath)      .845–.94 out through the town to al-Baqi', the sun going west
//   .845–.9   she rides back the way she came                 .94–.955 the bier set down by the open grave
//   .955–.99  the mourners close round; the grave becomes a mound beside hers      .97–1.05 sunset, the first stars
(() => {
  const R = rng(5050);
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const mulc = (a, l) => [a[0] * l[0] / 255, a[1] * l[1] / 255, a[2] * l[2] / 255];
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const blob = (n, col) => { const c = mk(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); q.addColorStop(0, rgb(col, 1)); q.addColorStop(.5, rgb(col, .45)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; };
  const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  let DUST = null, SMOKE = null, GPD = null, GPL = null;

  // ---------- routes: polylines in (x, z) ----------
  const route = (P) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, len: L[L.length - 1] }; };
  const along = (r, s) => {
    s = Math.max(0, Math.min(r.len, s)); let i = 1; while (i < r.P.length - 1 && r.L[i] < s) i++;
    const a = r.P[i - 1], b = r.P[i], k = (s - r.L[i - 1]) / ((r.L[i] - r.L[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  const tang = (r, s) => { const a = along(r, s - 1.3), b = along(r, s + 1.3), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };

  // ---------- the place. Invented: the court's size, 16 mourners, 4 bearers, 26 armed men besides Marwan, about 120
  // houses, about 230 palms, about 110 graves at al-Baqi', 28 gharqad bushes. ----------
  const WALLZ = 60, WALLH = 3.7, GX = -5;           // the mosque's east wall and its gate
  const PZ = 44.4, HALT = 2.2;                      // the procession's line across the court, where al-Husayn stops
  const R1 = route([[17.5, 50.5], [17.5, PZ], [HALT, PZ]]); // out of his door, then south along the court toward the gate
  const R2 = route([[5.6, 42.4], [5.3, 34], [5, 6], [4.4, -20], [-1.6, -40], [-5.04, -63.17]]); // east to al-Baqi' (each joins it from where he stood)
  const GRAVE = [-6.6, -57.5], FBA = [-8.95, -57.3]; // his grave, beside his grandmother Fatima bint Asad's
  const BIER_OFF = 2.7;
  const AISHA = [[-46, 48.6], [-7.8, 46.0]];
  const MARWAN = { s: [GX + .4, 61.6], g: [-3, 51.4], f: [-1.6, 45.8], st: [-.9, 45.55] };
  const IA_TO = [[.35, 45.1], [-3.7, 44.85]];        // Ibn 'Abbas: between them, then toward her

  const COLS = [[60, 48, 40], [42, 40, 46], [88, 72, 58], [196, 186, 166], [66, 58, 52], [36, 34, 40], [118, 98, 78], [54, 50, 60], [150, 138, 118]];
  const MOURN = Array.from({ length: 16 }, (_, i) => ({ off: 5.0 + i * .42 + R() * .2, side: (R() * 2 - 1) * 1.15, off2: 6.6 + i * .58 + R() * .3, side2: (R() * 2 - 1) * 1.05, col: COLS[i % COLS.length], hs: .93 + R() * .13, ph: R() * TAU, d: R() }));
  const IA = 1; // Ibn 'Abbas walks second among them
  Object.assign(MOURN[IA], { off: 5.2, side: -.7, col: [84, 70, 58], hs: 1.0 });
  const BEAR = [[.84, .44], [.84, -.44], [-.84, .44], [-.84, -.44]].map(([f, s], i) => ({ f, s, col: COLS[(i * 3 + 1) % COLS.length], ph: i * .5 }));
  const RING = (() => { // where the mourners stand round the grave at the end
    const out = [], cx = -7.6, cz = -56.8;
    for (let i = 0; i < 24; i++) { const a = mix(.08, .92, i / 23) * Math.PI + (R() - .5) * .06, r = 2.7 + (i % 3) * .75 + R() * .3; out.push([cx + Math.cos(a) * r * 1.3, cz + .6 + Math.sin(a) * r]); } // behind the two graves, in an arc
    return out;
  })();
  const ORD = RING.map((_, i) => [R(), i]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
  MOURN.forEach((o, i) => { o.ring = RING[ORD[i % ORD.length]]; });
  BEAR.forEach((o, i) => { o.ring = RING[ORD[(16 + i) % ORD.length]]; });
  const ARMED = [];
  for (let i = 0; i < 26; i++) {
    const col = i % 5, row = (i / 5) | 0;
    let fx = -10.2 + col * 1.85 + (R() - .5) * .6, fz = 47.0 + row * 1.6 + (R() - .5) * .6;
    if (Math.abs(fx + 7.8) < 1.9 && fz < 48.4) fz = 48.6 + R() * .5;   // keep the mule's place clear
    if (Math.abs(fx + 1.6) < 1 && fz < 46.9) fz = 47.3;               // and Marwan's
    const gate = R() < .5;
    ARMED.push({ fx, fz, gate, sx: gate ? GX + (R() - .5) * 1.4 : -44 - R() * 9, sz: gate ? 61.5 + R() * 3 : 47.2 + R() * 6, gx: fx - .8 + (R() - .5) * 1.2, gz: fz + 4.4 + R() * .8, d: R(), ph: R() * TAU, hs: .95 + R() * .1, spear: R() < .42, shield: R() < .45, col: mixc([40, 30, 28], [70, 52, 40], R()) });
  }

  // the town: boxes x0..x1 (south..north), z0..z1 (east face..west face), h
  const HOUSES = [];
  const addH = (x0, x1, z0, z1, h, o = {}) => HOUSES.push({ x0, x1, z0, z1, h, col: o.col || mixc([178, 154, 124], [148, 126, 102], R()), door: o.door !== undefined ? o.door : (R() < .45 ? x0 + 1 + R() * Math.max(.1, x1 - x0 - 2) : null), sdoor: o.sdoor ?? null, win: R(), beams: o.beams ?? R() < .8, frond: o.frond || 0, open: o.open || 0, roof: o.roof || 0 });
  const row = (xa, xb, za, zb, street, hmin, hmax) => { // a row of houses along z; street: -1 the south face is on a street, 1 the north face
    for (let z = za; z < zb;) {
      const len = 5 + R() * 7, z1 = Math.min(zb, z + len);
      if (z1 - z > 2.6) { const j = R() * 1.4, x0 = xa + (street > 0 ? j : 0), x1 = xb - (street < 0 ? j : 0); addH(x0, x1, z, z1, hmin + R() * (hmax - hmin), { sdoor: street && R() < .7 ? z + 1 + R() * (z1 - z - 2) : null }); }
      z = z1 + (R() < .3 ? 2.2 + R() * 2.5 : .12);
    }
  };
  addH(12, 23, 46.6, 58, 5.6, { door: 17.5, col: [172, 148, 118] }); // his house
  [[-27, -22.5, 3], [-22.1, -17.5, 3.15], [-17.1, -12.4, 2.95], [-12, -7.6, 3.1]].forEach(([a, b, h]) => addH(a, b, 55.4, WALLZ, h, { col: [166, 140, 110], frond: 1, door: null, beams: true }));
  addH(26.5, 31.5, 49, 59.5, 4.2);
  row(-40, -22.5, -1.5, 42.8, 1, 3.1, 5.8); row(-44, -28.5, 54.4, 59.6, 0, 3.2, 4.6); row(-62, -45, -21, 60, 0, 3, 5.5);
  row(32, 48, -1.5, 60, -1, 3.2, 6); row(52, 70, -21, 60, 0, 3, 5.5);
  row(-22, -2, -21.5, -2.5, 1, 3, 5.6); row(12, 32, -21.5, -2.5, -1, 3, 5.8);
  row(-44, -24, -21.5, -3, 0, 3, 4.8); row(34, 50, -21.5, -3, 0, 3, 4.8);
  // inside the mosque, seen over its east wall: the roofed hall along the qibla wall (left), the portico on the north, the west wall
  addH(-34, -20, WALLZ + .2, 112, 3.5, { col: [150, 126, 96], beams: false, door: null, open: 1, roof: 1 });
  addH(22, 30, WALLZ + .2, 112, 3.3, { col: [150, 126, 96], beams: false, door: null, open: -1, roof: 1 });
  addH(-34, 30, 112, 113.2, 3.7, { col: [176, 150, 118], door: null });
  for (let i = 0; i < 70; i++) { const z = 116 + R() ** 1.2 * 150, x = (R() * 2 - 1) * (60 + z * .5), w = 6 + R() * 9; addH(x, x + w, z, z + 5 + R() * 8, 3 + R() * 3.4, { door: R() < .5 ? null : x + 1 + R() * (w - 2) }); } // the town west of the mosque
  // gardens east of the town: low mud walls round palm groves
  const WALLS = [];
  const garden = (x0, x1, z0, z1) => { const t = .45, h = 1.7; WALLS.push([x0, x1, z0, z0 + t, h], [x0, x1, z1 - t, z1, h], [x0, x0 + t, z0, z1, h], [x1 - t, x1, z0, z1, h]); };
  garden(-58, -34, -40, -26); garden(-30, -12, -41, -27); garden(14, 34, -40, -26); garden(38, 62, -42, -27);
  const PALMS = [];
  const addP = (x, z, h) => PALMS.push({ x, z, h: h || 8 + R() * 6, v: R(), seed: (R() * 9999) | 0 });
  for (let i = 0; i < 95; i++) { const z = 110 + R() ** 1.3 * 1100; addP((R() * 2 - 1) * (z * .75 + 30), z, 9 + R() * 7); } // the groves west of the town
  for (let i = 0; i < 26; i++) { const z = -30 + R() * 300; addP((R() < .5 ? -1 : 1) * (75 + R() * 160), z); }
  [[27.8, 57.6, 10], [-48, 58, 11], [41, 20, 9.5], [-35, 30, 10.5], [-17, 64, 11.5], [24.5, 62, 12], [-30, 8, 9], [40, -8, 10], [-12, -12, 9.5], [18, 70, 11]].forEach(([x, z, h]) => addP(x, z, h));
  [[-58, -34, -40, -26], [-30, -12, -41, -27], [14, 34, -40, -26], [38, 62, -42, -27]].forEach(([x0, x1, z0, z1]) => { for (let i = 0; i < 15; i++) addP(mix(x0 + 1.5, x1 - 1.5, R()), mix(z0 + 1.5, z1 - 1.5, R()), 7 + R() * 6); });
  for (let i = 0; i < 22; i++) { const left = R() < .5; addP(left ? -46 - R() * 26 : 32 + R() * 26, -100 + R() * 56); }
  PALMS.sort((a, b) => b.z - a.z);
  const GRAVES = [];
  for (let i = 0; i < 140 && GRAVES.length < 110; i++) {
    const x = -42 + R() * 70, z = -100 + R() * 56;
    if (Math.abs(x - mix(-1.6, -4.6, c01((-40 - z) / 20))) < 2.2 && z > -60) continue;     // the path in
    if (Math.abs(x - GRAVE[0]) < 4.2 && Math.abs(z - GRAVE[1]) < 3.2) continue;            // round his grave
    if (z < -65 && Math.abs(x + 5) < 16) continue;                                           // the camera's place
    GRAVES.push({ x, z, l: .9 + R() * .35, w: .38 + R() * .12, h: .2 + R() * .14, st: R() < .45, age: R() });
  }
  const GHARQAD = Array.from({ length: 28 }, () => { let x, z; do { x = -46 + R() * 78; z = -102 + R() * 60; } while ((Math.abs(x + 5) < 10 && z > -86) || (Math.abs(x + 4) < 7 && z > -66)); return { x, z, r: .8 + R() * .9, h: 1.2 + R() * 1.4, seed: R() * 99 }; });
  const GP = Array.from({ length: 110 }, () => ({ x: (R() * 2 - 1) * 52, z: -100 + R() * 162, r: 1.2 + R() * 5, k: R() })); // darker and paler patches of the trodden ground
  const ONLOOK = [[-15.5, 31], [-14.2, 32.4], [-16.4, 33.6], [-13.4, 34.8], [-15, 36.2], [-12.6, 30.4], [24.5, 30.6], [26, 32], [23.6, 33.8], [25.4, 35.4], [27.2, 29.6]].map(([x, z], i) => ({ x, z, col: COLS[(i * 5 + 2) % COLS.length], hs: .9 + R() * .15, ph: R() * TAU })); // people of the town watching
  const TUFT = Array.from({ length: 300 }, () => ({ x: (R() * 2 - 1) * 46, z: -100 + R() * 160, r: .18 + R() * .35, k: R() }));
  const CLOUDS = Array.from({ length: 9 }, () => ({ x: R() * 1.4 - .2, y: .06 + R() * .42, rx: .14 + R() * .24, ry: .01 + R() * .018, a: .3 + R() * .45 }));
  const BANKS = Array.from({ length: 6 }, (_, i) => ({ x: (i + R() * .6) / 5.6, y: .03 + R() * .05, a: .2 + R() * .16, puffs: Array.from({ length: 7 }, (_, j) => [(j - 3) * .028 + (R() - .5) * .02, -R() * .025, .022 + R() * .03]) }));
  const STARS = Array.from({ length: 90 }, () => ({ x: R(), y: R() ** 1.5 * .55, r: .4 + R() * .9, a: .25 + R() * .55 }));
  const SMOKES = [[-31, 5, 20], [36, 5.5, 34], [-24, 4.8, -10], [22, 5, -14], [6, 5.4, 78]];
  const ridge = (seed, x0, x1, n, amp, base) => { const r = rng(seed), ph = [r() * 9, r() * 9, r() * 9], out = []; for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n), u = i / n; out.push([x, base + amp * (.5 + .3 * Math.sin(x * .0009 + ph[0]) + .14 * Math.sin(x * .0041 + ph[1]) + .06 * Math.sin(x * .017 + ph[2])) * Math.sin(Math.PI * u) ** .4]); } return out; };
  const FAR = [ // [z, profile, colour]: the far hills of the west, the black lava of the harrah, Sal' to the north-west
    [16000, ridge(11, -16000, 16000, 80, 420, 60), [118, 116, 132]],
    [4200, ridge(12, -4500, 4500, 90, 28, 6), [70, 62, 62]],
    [1150, ridge(13, 380, 1050, 40, 85, 0), [74, 62, 58]],
  ];

  // ---------- silhouettes (u across, v up, metres; facing +u), from the sister sites ----------
  const MAN = [-.34, 0, -.27, .55, -.2, 1.0, -.25, 1.3, -.21, 1.42, -.17, 1.5, -.16, 1.62, -.1, 1.74, .02, 1.78, .11, 1.7, .12, 1.58, .08, 1.5, .2, 1.42, .24, 1.25, .19, 1.0, .26, .55, .32, 0];
  const MAN2 = [-.4, 0, -.3, .5, -.21, 1.0, -.26, 1.32, -.2, 1.44, -.1, 1.5, -.14, 1.58, -.13, 1.7, -.04, 1.79, .08, 1.78, .14, 1.68, .12, 1.56, .07, 1.5, .19, 1.44, .25, 1.28, .2, 1.0, .3, .5, .36, 0];
  const FRONT = [-.31, 0, -.28, .6, -.25, 1.1, -.27, 1.34, -.2, 1.45, -.11, 1.5, -.12, 1.62, -.08, 1.74, 0, 1.79, .08, 1.74, .12, 1.62, .11, 1.5, .2, 1.45, .27, 1.34, .25, 1.1, .28, .6, .31, 0];
  const HELM = [-.15, 1.64, -.12, 1.8, -.04, 1.92, .03, 1.97, .08, 1.9, .15, 1.78, .16, 1.64];
  const MULE = [-1.02, 1.0, -1.1, 1.12, -1.08, 1.3, -.95, 1.4, -.5, 1.38, .1, 1.36, .42, 1.42, .6, 1.55, .78, 1.74, .84, 1.82, .83, 2.12, .88, 2.13, .92, 1.86, .96, 2.1, 1.02, 2.1, 1.0, 1.84, 1.1, 1.78, 1.3, 1.56, 1.38, 1.42, 1.34, 1.34, 1.2, 1.34, 1.04, 1.42, .86, 1.38, .72, 1.18, .62, .98, .3, .92, -.2, .9, -.7, .94];
  const RIDER = [-.44, 1.06, -.38, 1.46, -.28, 1.82, -.2, 2.04, -.13, 2.2, -.03, 2.29, .08, 2.28, .16, 2.18, .19, 2.02, .26, 1.84, .35, 1.47, .47, 1.08, .36, .94, .08, .86, -.26, .88];
  const shape = (pa, sh, bx, by, s, dir, lean = 0) => { for (let i = 0; i < sh.length; i += 2) { const X = bx + (sh[i] + lean * sh[i + 1]) * dir * s, Y = by - sh[i + 1] * s; i ? pa.lineTo(X, Y) : pa.moveTo(X, Y); } pa.closePath(); };

  // ---------- projection ----------
  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, PX = 0, PY = 0, PS = 0;
  const NEAR = .35;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < NEAR) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  // a 3D polygon, clipped at the near plane, as the current path
  function poly(g, P) {
    const out = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], za = a[2] - EZ - NEAR, zb = b[2] - EZ - NEAR;
      if (za >= 0) out.push(a);
      if ((za >= 0) !== (zb >= 0)) { const k = za / (za - zb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); }
    }
    if (out.length < 3) return false;
    g.beginPath();
    out.forEach((v, i) => { const s = F / (v[2] - EZ), X = CX + (v[0] - EX) * s, Y = CY + (EY - v[1]) * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
    g.closePath(); return true;
  }
  const hull = (pts) => { // monotone chain, for the mounds
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const q of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = pts.length - 1; i >= 0; i--) { const q = pts[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };

  // ---------- a date palm in screen space (base bx, by; height hp px), after nakhla's ----------
  function palm(g, bx, by, hp, o, L) {
    const r = rng(o.seed), lean = hp * ((o.seed % 3) - 1) * .05, cx = bx + lean, cy = by - hp;
    const tw0 = Math.max(.6, hp * .04), tw1 = Math.max(.5, hp * .03);
    g.beginPath(); g.moveTo(bx - tw0, by); g.quadraticCurveTo(bx + lean * .3 - tw0 * .85, by - hp * .5, cx - tw1, cy + hp * .05); g.lineTo(cx + tw1, cy + hp * .05); g.quadraticCurveTo(bx + lean * .3 + tw0 * .85, by - hp * .5, bx + tw0, by); g.closePath();
    g.fillStyle = rgb(L.trunk); g.fill();
    if (hp > 120) { g.save(); g.clip(); g.strokeStyle = rgb(mixc(L.trunk, [0, 0, 0], .35), .6); g.lineWidth = Math.max(.6, hp * .004); for (let y = by - hp * .02; y > cy + hp * .06; y -= hp * .03) { const u = (by - y) / hp, x = mix(bx, cx, u * u); g.beginPath(); g.moveTo(x - tw0, y + hp * .012); g.lineTo(x + tw0, y - hp * .006); g.stroke(); } g.restore(); }
    if (L.rim > 0 && hp > 30) { g.strokeStyle = rgb(L.sun, L.rim * .6); g.lineWidth = Math.max(.6, hp * .004); g.beginPath(); g.moveTo(bx + tw0 * L.side, by); g.quadraticCurveTo(bx + lean * .3 + tw0 * .85 * L.side, by - hp * .5, cx + tw1 * L.side, cy + hp * .05); g.stroke(); }
    const frond = (a, Lf, droop, col) => {
      const sw = Math.sin(o.t * .7 + a * 3 + o.seed) * .02 * Lf;
      const ex = cx + Math.cos(a) * Lf * .5, ey = cy + Math.sin(a) * Lf * .5 - Lf * .12, tx = cx + Math.cos(a) * Lf + sw, ty = cy + Math.sin(a) * Lf * .55 + droop * Lf * .62;
      if (Lf < 14) { g.strokeStyle = rgb(col); g.lineWidth = Math.max(.7, Lf * .14); g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke(); return; }
      const A = [], B = [], n = Lf > 70 ? 26 : 12;
      for (let j = 0; j <= n; j++) {
        const s = j / n, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty;
        const dx = 2 * (1 - s) * (ex - cx) + 2 * s * (tx - ex), dy = 2 * (1 - s) * (ey - cy) + 2 * s * (ty - ey), dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const l = Lf * .16 * Math.sin(Math.PI * Math.min(1, s * 1.12)) ** .7 * (1 - .3 * s) * (Lf > 70 ? .9 + .1 * Math.sin(j * 2.3) : 1);
        A.push([px + (-uy * .72 + ux * .38) * l, py + (ux * .72 + uy * .38) * l + l * .45]);
        B.push([px + (uy * .72 + ux * .38) * l, py + (-ux * .72 + uy * .38) * l + l * .45]);
      }
      g.beginPath(); g.moveTo(cx, cy); A.forEach(([x, y]) => g.lineTo(x, y)); [...B].reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath();
      if (Lf > 70) {
        g.fillStyle = rgb(col, .45); g.fill();
        g.strokeStyle = rgb(col); g.lineWidth = Math.max(1, Lf * .012); g.lineCap = 'round'; g.beginPath();
        for (let j = 1; j <= n; j++) { const s = j / n, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty; g.moveTo(px, py); g.lineTo(A[j][0], A[j][1]); g.moveTo(px, py); g.lineTo(B[j][0], B[j][1]); }
        g.stroke();
      } else { g.fillStyle = rgb(col); g.fill(); }
      if (L.rim > 0) { g.strokeStyle = rgb(L.sun, L.rim * .7); g.lineWidth = Math.max(.6, Lf * .01); g.beginPath(); A.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
    };
    for (let i = 0; i < 5; i++) frond(Math.PI * (.34 + i * .08) + (r() - .5) * .15, hp * .2, 1.15, mixc(L.dead, L.frond, .2)); // the skirt of dry fronds
    const n = hp > 60 ? 14 : 10;
    for (let i = 0; i < n; i++) { const a = -Math.PI * (1.08 - i / (n - 1) * 1.16) + (r() - .5) * .12 + (o.v - .5) * .2, back = i % 2; frond(a, hp * (.36 + r() * .1), .25 + Math.abs(i / (n - 1) - .5) * 1.1, back ? mixc(L.frond, [0, 0, 0], .22) : L.frond); }
  }

  S.janaza = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      if (!DUST) { DUST = blob(64, [206, 180, 146]); SMOKE = blob(64, [170, 166, 170]); GPD = blob(64, [84, 62, 44]); GPL = blob(64, [255, 240, 214]); }
      const g = st.g, d = cv.width / W, wide = W >= 820;
      g.setTransform(d, 0, 0, d, 0, 0);

      // ---------- the procession: along R1 out of the door to the halt, then R2 to al-Baqi' ----------
      const u1 = seg(p, -.01, .3), s1 = R1.len * (smooth(u1) * .55 + u1 * .45), s2 = R2.len * ease.io(seg(p, .845, .94));
      const ring = smooth(seg(p, .952, .988)), setDown = ease.io(seg(p, .94, .955));
      const perp = (h, sd) => [-h[1] * sd, h[0] * sd];
      // a member of the column: off/side on the way to the mosque, off2/side2 on the way out; adj moves the halt place
      const member = (off, side, off2, side2, adj) => {
        const a = s1 - off, h1 = tang(R1, a), P1 = along(R1, a), q1 = perp(h1, side);
        let x = P1[0] + q1[0], z = P1[1] + q1[1], hx = h1[0], hz = h1[1], moving = p > .02 && p < .3 && a > 0, ph = a * 1.25, vis = c01((46.75 - z) / .5);
        if (a < 0) { vis = 0; }
        if (adj) { x = adj[0] ?? x; z = adj[1] ?? z; }
        if (s2 > 0) {
          const d2 = s2 - off2, h2 = tang(R2, Math.max(0, d2)), P2 = along(R2, Math.max(0, d2)), q2 = perp(h2, side2);
          if (d2 >= 0) { x = P2[0] + q2[0]; z = P2[1] + q2[1]; hx = h2[0]; hz = h2[1]; }
          else { const k = ease.io(c01(s2 / off2)), tx = P2[0] + q2[0], tz = P2[1] + q2[1]; hx = tx - x; hz = tz - z; const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l; x = mix(x, tx, k); z = mix(z, tz, k); }
          moving = p < .94; ph = s2 * 1.25 + off2; vis = 1;
        }
        return { x, z, hx, hz, moving, ph, vis };
      };
      // al-Husayn at the head: he stops at HALT, steps forward for the oath, leads out, and stands at the grave's foot
      const oath = ease.io(seg(p, .765, .79));
      const HU = member(0, 0, 3, 0, p > .3 ? [HALT - oath * 1.0, PZ] : null);
      const huEnd = ease.io(seg(p, .955, .975)); HU.x = mix(HU.x, -4.7, huEnd); HU.z = mix(HU.z, -59.0, huEnd);
      const BI = member(BIER_OFF, 0, 3 + BIER_OFF, 0, null); // the bier's centre
      const bierA = BI.vis * (1 - seg(p, .965, .985));

      // ---------- camera ----------
      const K = [ // p, screen x of the target, eye height, eye z, target x, target z
        [-.05, .36, 6.8, 4, 6.5, 50], [.06, .38, 6.4, 12, 10, 47.5], [.18, .4, 6.2, 19, 6, 47], [.29, .4, 6.0, 23, 0, 47.5],
        [.36, .4, 5.8, 25, -3.5, 47.2], [.45, .42, 5.6, 28.5, -2, 46.6], [.58, .4, 5.7, 27, -.5, 46.2], [.71, .4, 5.7, 26.5, -3.5, 46.2],
        [.8, .42, 5.4, 28.5, 2.2, 45], [.845, .42, 5.4, 24, 4, 44], [.94, .42, 4.0, -79, -4.6, -60.2], [1.05, .42, 3.0, -73.5, -5.8, -57.4]];
      let [xt, ey, ez, tx, tz] = keyAt(K, p);
      const wf = smooth(seg(p, .845, .87)) * (1 - smooth(seg(p, .935, .96)));
      if (wf > 0) { const w2 = wf * (1 - smooth(seg(p, .915, .94))); tx = mix(tx, HU.x, wf); tz = mix(tz, HU.z, wf); ez = mix(ez, HU.z - mix(20, 15, w2), wf); ey = mix(ey, 3.4, w2); }
      if (!wide) { xt = .5; ez -= 1; ey += 1.4; }
      CX = W * .5; CY = H * (wide ? .5 : .52); F = wide ? Math.min(H * 1.1, W * .69) : Math.min(H * 1.1, W * 1.6); EY = ey; EZ = ez; // a tall still (all the words stacked) keeps the field of view
      EX = tx - (xt * W - CX) * (tz - EZ) / F;

      // ---------- light: a March day from morning (the sun behind us, east) to sunset ahead (west) ----------
      const [phi, el0] = keyAt([[-.05, .85, .3], [.3, .92, .42], [.8, 1.05, .56], [.87, 1.5, .6], [.92, 2.3, .34], [.97, 2.9, .07], [1.0, 3.0, .012], [1.05, 3.05, -.035]], p);
      const ce = Math.cos(el0), SX = -Math.sin(phi) * ce, SY = Math.sin(el0), SZ = -Math.cos(phi) * ce;
      const dk = smooth(seg(p, .88, .995)), night = smooth(seg(p, .99, 1.06)), early = 1 - smooth(seg(p, -.05, .16));
      const low = 1 - c01(el0 / .45), sunI = c01((el0 + .01) / .05);
      const sunC = mixc([255, 246, 228], mixc([255, 196, 130], [255, 140, 78], dk), low * .9);
      let top = mixc([92, 132, 178], [46, 58, 104], dk), mid = mixc([170, 194, 214], [190, 128, 122], dk), hor = mixc([226, 222, 212], [255, 184, 112], dk);
      if (early > 0) { top = mixc(top, [74, 96, 146], early * .6); mid = mixc(mid, [198, 176, 196], early * .55); hor = mixc(hor, [238, 206, 196], early * .5); }
      top = mixc(top, [14, 18, 40], night); mid = mixc(mid, [56, 50, 82], night); hor = mixc(hor, [170, 92, 72], night * .8);
      const haze = mixc(mixc(hor, mid, .35), [140, 120, 130], night * .5);
      const amb = mixc(mixc([150, 158, 176], [118, 100, 120], dk), [60, 58, 80], night);
      const bounce = mixc([74, 58, 42], [60, 40, 34], dk), lightN = (n) => { const l = Math.max(0, n[0] * SX + n[1] * SY + n[2] * SZ) * sunI * .66, b = (1 - Math.abs(n[1])) * .8; return [amb[0] * .64 + bounce[0] * b + sunC[0] * l, amb[1] * .64 + bounce[1] * b + sunC[1] * l, amb[2] * .64 + bounce[2] * b + sunC[2] * l]; };
      const fogOf = (z) => Math.min(.92, 1 - Math.exp(-Math.max(0, z - EZ) / 420));
      const backlit = c01(SZ * 1.5) * sunI, rimA = backlit * (.35 + .65 * low), rimSide = SX > 0 ? 1 : -1;
      const sunVis = SZ > .05;
      const sunX = sunVis ? CX + F * (SX / SZ) : W * (SX > 0 ? 1.3 : -.3), sunY = CY - F * Math.tan(el0);

      // ---------- sky ----------
      let q = g.createLinearGradient(0, 0, 0, CY);
      q.addColorStop(0, rgb(top)); q.addColorStop(.55, rgb(mid)); q.addColorStop(.88, rgb(mixc(mid, hor, .7))); q.addColorStop(1, rgb(hor));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      if (early > 0) { // the pink band over the west at sunrise
        q = g.createLinearGradient(0, CY * .55, 0, CY); q.addColorStop(0, 'rgba(236,190,200,0)'); q.addColorStop(.6, `rgba(236,190,200,${(.35 * early).toFixed(3)})`); q.addColorStop(.86, `rgba(150,150,190,${(.25 * early).toFixed(3)})`); q.addColorStop(1, 'rgba(150,150,190,0)');
        g.fillStyle = q; g.fillRect(0, CY * .55, W, CY * .45 + 2);
      }
      const starA = Math.max(night, smooth(seg(p, .975, 1.03)) * .6);
      if (starA > 0) for (const s of STARS) { g.fillStyle = `rgba(236,236,244,${(s.a * starA).toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * CY, s.r, 0, TAU); g.fill(); }
      const glowA = sunVis ? c01(SZ * 1.2) * (.3 + .7 * low) : 0;
      if (glowA > 0) {
        g.globalCompositeOperation = 'lighter';
        q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, W * .6);
        q.addColorStop(0, rgb(sunC, .55 * glowA)); q.addColorStop(.05, rgb(sunC, .38 * glowA)); q.addColorStop(.16, rgb(sunC, .18 * glowA)); q.addColorStop(.4, rgb(sunC, .06 * glowA)); q.addColorStop(1, rgb(sunC, 0));
        g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
        g.globalCompositeOperation = 'source-over';
      }
      if (SZ < 0 && sunI > 0) { // the morning sun behind us on the left: warm air on that side
        q = g.createLinearGradient(0, 0, W * .7, 0); const wa = .16 * c01(-SZ * 1.4) * (1 - dk);
        q.addColorStop(0, rgb([255, 214, 160], wa)); q.addColorStop(1, rgb([255, 214, 160], 0));
        g.globalCompositeOperation = 'screen'; g.fillStyle = q; g.fillRect(0, 0, W, CY + 2); g.globalCompositeOperation = 'source-over';
      }
      for (const c of BANKS) { // low cumulus banks on the horizon, lit from the sun's side
        const bx = c.x * W, by = CY - c.y * Math.min(H, W * .62), near = sunVis ? Math.exp(-Math.abs(bx - sunX) / (W * .4)) : 0;
        const cc = mixc(mixc(mixc([250, 246, 240], [236, 214, 200], early * .6), [255, 170, 120], dk * (.5 + .5 * near)), [80, 62, 92], night), sh = mixc(mixc([176, 186, 204], [150, 110, 130], dk), [40, 36, 60], night);
        for (const [dx, dy, r] of c.puffs) { const U = Math.min(H, W * .62), R0 = r * U; q = g.createRadialGradient(bx + dx * U, by + dy * U - R0 * .25, 0, bx + dx * U, by + dy * U, R0); q.addColorStop(0, rgb(cc, c.a)); q.addColorStop(.6, rgb(mixc(cc, sh, .6), c.a * .7)); q.addColorStop(1, rgb(sh, 0)); g.fillStyle = q; g.beginPath(); g.arc(bx + dx * U, by + dy * U, R0, 0, TAU); g.fill(); }
      }
      for (const c of CLOUDS) { // thin stratus, lit from the sun's side
        const cx = c.x * W, cy = c.y * CY, rx = c.rx * W, ry = c.ry * H, near = sunVis ? Math.exp(-Math.abs(cx - sunX) / (W * .35)) : 0;
        g.save(); g.translate(cx, cy); g.scale(rx, ry);
        q = g.createRadialGradient(0, .3, 0, 0, 0, 1);
        const cc = mixc(mixc([248, 248, 250], [255, 186, 140], dk * .7 + near * dk * .3), [90, 70, 100], night);
        q.addColorStop(0, rgb(cc, c.a * (.7 + .3 * dk))); q.addColorStop(1, rgb(mid, 0));
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
      if (sunVis && el0 > -.02) { // the sun's disc
        const sr = Math.max(7, F * .0095);
        q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr); q.addColorStop(0, '#fff6e2'); q.addColorStop(.8, rgb(mixc([255, 200, 140], [255, 240, 214], 1 - dk))); q.addColorStop(1, rgb(sunC, 0));
        g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(sunX, sunY, sr, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
      }

      // ---------- far: the hills of the west, the harrah, Sal' ----------
      for (const [z, P, col] of FAR) {
        const f = Math.min(.9, .35 + z / 26000), c = mixc(mulc(col, mixc(amb, sunC, .4)), haze, f);
        g.beginPath(); let first = true;
        for (const [x, h] of P) { const s = F / (z - EZ), X = CX + (x - EX) * s, Y = CY + (EY - h) * s; if (first) { g.moveTo(X, CY + 4); first = false; } g.lineTo(X, Y); }
        g.lineTo(CX + (P[P.length - 1][0] - EX) * F / (z - EZ), CY + 4); g.closePath(); g.fillStyle = rgb(c); g.fill();
      }
      // the ground
      const topL = lightN([0, 1, 0]), earth = mixc(mulc([206, 180, 146], topL), mulc([196, 176, 150], mixc(amb, sunC, .5)), .35);
      q = g.createLinearGradient(0, CY, 0, H);
      q.addColorStop(0, rgb(mixc(haze, hor, .3))); q.addColorStop(.05, rgb(mixc(earth, haze, .55))); q.addColorStop(.35, rgb(mixc(earth, haze, .12))); q.addColorStop(1, rgb(mixc(earth, [40, 30, 26], .35)));
      g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
      st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();
      if (glowA > 0) { // the sheen of the low sun on the ground
        g.globalCompositeOperation = 'screen';
        g.save(); g.translate(sunX, CY); g.scale(1, .22); q = g.createRadialGradient(0, 0, 0, 0, 0, W * .55);
        q.addColorStop(0, rgb(sunC, .45 * glowA)); q.addColorStop(.4, rgb(sunC, .12 * glowA)); q.addColorStop(1, rgb(sunC, 0)); g.fillStyle = q; g.fillRect(-W * .6, -W * .6, W * 1.2, W * 1.2); g.restore();
        g.globalCompositeOperation = 'source-over';
      }

      for (const o of GP) {
        if (o.z - EZ < 2 || !pj(o.x, 0, o.z)) continue; const rx = o.r * PS, ry = rx * Math.min(.9, EY / (o.z - EZ)); if (rx < 2 || PX + rx < 0 || PX - rx > W || PY - ry > H) continue;
        g.globalAlpha = (o.k < .55 ? .16 : .13) * (1 - fogOf(o.z)) * c01((o.z - EZ - 6) / 10); g.drawImage(o.k < .55 ? GPD : GPL, PX - rx, PY - ry, rx * 2, ry * 2); g.globalAlpha = 1;
      }

      // ---------- shadows on the ground (drawn first, under everything) ----------
      const shLen = Math.min(5, 1 / Math.tan(Math.max(.03, el0))), shDX = -SX / (Math.hypot(SX, SZ) || 1), shDZ = -SZ / (Math.hypot(SX, SZ) || 1), shA = .26 * sunI;
      const shadowP = new Path2D();
      const shadowAt = (x, z, ht, w = .3) => { if (shA <= 0 || !pj(x, 0, z)) return; const ax = PX, ay = PY, ww = w * PS; if (!pj(x + shDX * shLen * ht, 0, z + shDZ * shLen * ht)) return; shadowP.moveTo(ax - ww, ay); shadowP.lineTo(ax + ww, ay); shadowP.lineTo(PX + ww * .5, PY); shadowP.lineTo(PX - ww * .5, PY); shadowP.closePath(); };
      const items = [];

      // ---------- houses, walls ----------
      const nF = [0, 0, -1], nS = [-1, 0, 0], nN = [1, 0, 0], nT = [0, 1, 0];
      const face = (base, n, z) => rgb(mixc(mulc(base, lightN(n)), haze, fogOf(z)));
      const vigas = (y, xa, xb, z, s) => { if (s < 9) return; g.fillStyle = 'rgba(48,34,24,.55)'; for (let x = xa + .4; x < xb - .2; x += .62) { if (!pj(x, y, z)) continue; g.beginPath(); g.arc(PX, PY, Math.max(.6, .065 * PS), 0, TAU); g.fill(); } };
      const hole = (pts, col) => { if (poly(g, pts)) { g.fillStyle = col; g.fill(); } };
      const house = (o) => {
        if (o.z1 - EZ < NEAR) return;
        const zf = Math.max(o.z0, EZ + 1), fog = fogOf(zf), dark = rgb(mixc([36, 26, 22], haze, fog * .8));
        if (o.open && (o.open > 0 ? EX > o.x1 : EX < o.x0)) { // the open side of a roofed hall: shade, and the palm-trunk columns
          const xf = o.open > 0 ? o.x1 : o.x0;
          if (poly(g, [[xf, 0, o.z0], [xf, 0, o.z1], [xf, o.h, o.z1], [xf, o.h, o.z0]])) { g.fillStyle = rgb(mixc([46, 36, 30], haze, fog * .8)); g.fill(); }
          g.fillStyle = face(mixc(o.col, [120, 92, 64], .4), nF, zf); for (let z = o.z0 + 1.5; z < o.z1; z += 3.2) { if (poly(g, [[xf, 0, z], [xf, 0, z + .4], [xf, o.h, z + .4], [xf, o.h, z]])) g.fill(); }
          if (poly(g, [[xf, o.h - .45, o.z0], [xf, o.h - .45, o.z1], [xf, o.h, o.z1], [xf, o.h, o.z0]])) { g.fillStyle = face(o.col, nN, zf); g.fill(); }
        }
        if (!(o.open < 0) && EX < o.x0 && poly(g, [[o.x0, 0, o.z0], [o.x0, 0, o.z1], [o.x0, o.h, o.z1], [o.x0, o.h, o.z0]])) {
          g.fillStyle = face(o.col, nS, zf); g.fill();
          if (o.sdoor != null && o.sdoor - EZ > 2) { hole([[o.x0, 0, o.sdoor - .55], [o.x0, 0, o.sdoor + .55], [o.x0, 2, o.sdoor + .55], [o.x0, 2, o.sdoor - .55]], dark); hole([[o.x0, o.h - 1.3, o.sdoor + 1.6], [o.x0, o.h - 1.3, o.sdoor + 2.1], [o.x0, o.h - .8, o.sdoor + 2.1], [o.x0, o.h - .8, o.sdoor + 1.6]], dark); }
        }
        if (!(o.open > 0) && EX > o.x1 && poly(g, [[o.x1, 0, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x1, 0, o.z1]])) {
          g.fillStyle = face(o.col, nN, zf); g.fill();
          if (o.sdoor != null && o.sdoor - EZ > 2) { hole([[o.x1, 0, o.sdoor - .55], [o.x1, 2, o.sdoor - .55], [o.x1, 2, o.sdoor + .55], [o.x1, 0, o.sdoor + .55]], dark); hole([[o.x1, o.h - 1.3, o.sdoor + 1.6], [o.x1, o.h - .8, o.sdoor + 1.6], [o.x1, o.h - .8, o.sdoor + 2.1], [o.x1, o.h - 1.3, o.sdoor + 2.1]], dark); }
        }
        if (EY > o.h && poly(g, [[o.x0, o.h, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x0, o.h, o.z1]])) { g.fillStyle = face(o.roof ? [128, 108, 78] : mixc(o.col, [120, 96, 76], .3), nT, zf); g.fill(); if (o.roof) { g.save(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .35; g.fillStyle = st.pat; g.fill(); g.restore(); } }
        if (o.z0 - EZ > NEAR && poly(g, [[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1, o.h, o.z0], [o.x0, o.h, o.z0]])) {
          g.fillStyle = face(o.col, nF, o.z0); g.fill();
          if (poly(g, [[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1, .8, o.z0], [o.x0, .8, o.z0]])) { g.fillStyle = `rgba(70,48,32,${(.16 * (1 - fog)).toFixed(3)})`; g.fill(); } // dust and damp at the foot of the wall
          pj(o.x0, 0, o.z0); const s = PS;
          g.strokeStyle = rgb(mixc(mulc(mixc(o.col, [255, 240, 220], .25), lightN(nT)), haze, fog), .8); g.lineWidth = Math.max(.6, s * .05);
          if (pj(o.x0, o.h, o.z0)) { const a = [PX, PY]; pj(o.x1, o.h, o.z0); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(PX, PY); g.stroke(); }
          if (s > 6) {
            if (o.door != null) hole([[o.door - .6, 0, o.z0], [o.door + .6, 0, o.z0], [o.door + .6, 2.05, o.z0], [o.door - .6, 2.05, o.z0]], dark);
            if (o.win > .3 && o.x1 - o.x0 > 4) { const wx = mix(o.x0 + 1, o.x1 - 1.5, o.win); hole([[wx, o.h - 1.35, o.z0], [wx + .5, o.h - 1.35, o.z0], [wx + .5, o.h - .85, o.z0], [wx, o.h - .85, o.z0]], dark); }
            if (o.beams) vigas(o.h - .4, o.x0, o.x1, o.z0, s);
            if (o.frond) { // the palm-frond roof edge
              g.strokeStyle = rgb(mixc([92, 74, 50], haze, fog)); g.lineWidth = Math.max(.6, s * .04);
              g.beginPath(); for (let x = o.x0; x < o.x1; x += .22) { if (!pj(x, o.h + .1, o.z0 - .15)) continue; const a = PX, b = PY; pj(x + .12, o.h - .32 - ((x * 7.3) % 1) * .2, o.z0 - .2); g.moveTo(a, b); g.lineTo(PX, PY); } g.stroke();
            }
          }
        }
      };
      const groundSh = [];
      HOUSES.forEach((o) => {
        if (o.z1 - EZ < NEAR) return; items.push([Math.max(o.z0, EZ + .5), () => house(o)]);
        if (shA > 0) { const L = o.h * shLen * .9; groundSh.push(shDZ > 0 ? [[o.x0, 0, o.z1], [o.x1, 0, o.z1], [o.x1 + shDX * L, 0, o.z1 + shDZ * L], [o.x0 + shDX * L, 0, o.z1 + shDZ * L]] : [[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1 + shDX * L, 0, o.z0 + shDZ * L], [o.x0 + shDX * L, 0, o.z0 + shDZ * L]]); if (Math.abs(shDX) > .2) groundSh.push(shDX > 0 ? [[o.x1, 0, o.z0], [o.x1, 0, o.z1], [o.x1 + shDX * L, 0, o.z1 + shDZ * L], [o.x1 + shDX * L, 0, o.z0 + shDZ * L]] : [[o.x0, 0, o.z0], [o.x0, 0, o.z1], [o.x0 + shDX * L, 0, o.z1 + shDZ * L], [o.x0 + shDX * L, 0, o.z0 + shDZ * L]]); }
      });
      // the mosque's east wall, its gate, the roof's frond edge
      items.push([WALLZ, () => {
        const fog = fogOf(WALLZ), col = [176, 150, 118];
        if (!poly(g, [[-34, 0, WALLZ], [30, 0, WALLZ], [30, WALLH, WALLZ], [-34, WALLH, WALLZ]])) return;
        g.fillStyle = face(col, nF, WALLZ); g.fill();
        if (EX > 30 && poly(g, [[30, 0, WALLZ], [30, WALLH, WALLZ], [30, WALLH, WALLZ + 40], [30, 0, WALLZ + 40]])) { g.fillStyle = face(col, nN, WALLZ); g.fill(); }
        if (EX < -34 && poly(g, [[-34, 0, WALLZ], [-34, 0, WALLZ + 40], [-34, WALLH, WALLZ + 40], [-34, WALLH, WALLZ]])) { g.fillStyle = face(col, nS, WALLZ); g.fill(); }
        const dark = rgb(mixc([30, 22, 18], haze, fog * .8));
        hole([[GX - 1.25, 0, WALLZ], [GX + 1.25, 0, WALLZ], [GX + 1.25, 2.9, WALLZ], [GX - 1.25, 2.9, WALLZ]], dark);
        hole([[GX - 1.55, 2.9, WALLZ - .05], [GX + 1.55, 2.9, WALLZ - .05], [GX + 1.55, 3.12, WALLZ - .05], [GX - 1.55, 3.12, WALLZ - .05]], rgb(mixc([90, 62, 40], haze, fog)));
        for (const bx of [-30, -24, -18, -12, 6, 12, 18, 24]) hole([[bx, 0, WALLZ - .3], [bx + .7, 0, WALLZ - .3], [bx + .7, WALLH, WALLZ - .3], [bx, WALLH, WALLZ - .3]], face(mixc(col, [255, 240, 220], .08), nF, WALLZ));
        vigas(WALLH - .35, -34, 30, WALLZ, F / (WALLZ - EZ));
        if (poly(g, [[-34, WALLH - .22, WALLZ - .02], [30, WALLH - .22, WALLZ - .02], [30, WALLH, WALLZ - .02], [-34, WALLH, WALLZ - .02]])) { g.fillStyle = rgb(mixc([120, 92, 66], haze, fog)); g.fill(); }
        g.strokeStyle = rgb(mixc([110, 90, 62], haze, fog), .7); g.lineWidth = Math.max(.5, F / (WALLZ - EZ) * .035); g.beginPath(); // the dry fronds of the roof showing over the wall
        for (let x = -33.6; x < 29.6; x += .9) { const r1 = ((x * 7.31) % 1 + 1) % 1, r2 = ((x * 3.17) % 1 + 1) % 1; for (let j = 0; j < 3; j++) { if (!pj(x + j * .2, WALLH, WALLZ + .3)) continue; const a = PX, b = PY; pj(x + j * .2 + (j - 1) * .25 + r2 * .1, WALLH + .12 + r1 * .28 * (j === 1 ? 1.3 : .8), WALLZ + .3); g.moveTo(a, b); g.lineTo(PX, PY); } }
        g.stroke();
      }]);
      WALLS.forEach(([x0, x1, z0, z1, h]) => { if (z1 - EZ < NEAR) return; items.push([Math.max(z0, EZ + .5), () => house({ x0, x1, z0, z1, h, col: [170, 138, 104], beams: false, frond: 0, door: null, sdoor: null, win: 0 })]); });

      // ---------- palms, graves, bushes, tufts ----------
      const frondC = mixc(mulc([86, 112, 70], mixc(amb, sunC, .5 * sunI)), [40, 34, 40], backlit * .55), trunkC = mixc(mulc([112, 88, 66], lightN(nF)), [40, 32, 32], backlit * .5);
      PALMS.forEach((o) => {
        if (o.z - EZ < 1.2) return;
        shadowAt(o.x, o.z, o.h * .9, .25);
        items.push([o.z, () => {
          if (!pj(o.x, 0, o.z)) return; const hp = o.h * PS; if (hp < 2 || PX < -hp * .6 || PX > W + hp * .6) return;
          const f = fogOf(o.z);
          palm(g, PX, PY, hp, { seed: o.seed, v: o.v, t }, { trunk: mixc(trunkC, haze, f), frond: mixc(frondC, haze, f), dead: mixc(mixc([120, 96, 70], frondC, .4), haze, f), sun: sunC, rim: rimA * (1 - f), side: rimSide });
        }]);
      });
      const pitA = seg(p, .9, .93) * (1 - seg(p, .965, .985)), moundA = seg(p, .965, .99);
      const mound = (x, z, hl, hw, ht, col, a, stones) => {
        if (z + hl - EZ < 1) return; const pts = [];
        for (let i = 0; i < 18; i++) { const an = i / 18 * TAU, c = Math.cos(an), s = Math.sin(an); if (pj(x + c * hw, 0, z + s * hl)) pts.push([PX, PY]); if (pj(x + c * hw * .75, ht * .7, z + s * hl * .9)) pts.push([PX, PY]); if (pj(x + c * hw * .35, ht, z + s * hl * .66)) pts.push([PX, PY]); }
        if (pts.length < 8) return; const hp = hull(pts);
        g.globalAlpha = a; g.beginPath(); hp.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.closePath();
        const f = fogOf(z); g.fillStyle = rgb(mixc(mulc(col, lightN([0, .8, -.6])), haze, f)); g.fill();
        if (pj(x, ht * .98, z - hl * .7)) { const ax = PX, ay = PY; if (pj(x, ht * .98, z + hl * .7)) { g.strokeStyle = rgb(mixc(mixc(mulc(mixc(col, [255, 240, 220], .3), topL), sunC, rimA * .8), haze, f), .85); g.lineWidth = Math.max(.6, PS * .07); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); } }
        if (stones) for (const sz of [-hl * .95, hl * .95]) { if (!pj(x, 0, z + sz)) continue; const w = .16 * PS, h = .42 * PS; g.fillStyle = rgb(mixc(mulc([120, 110, 104], lightN(nF)), haze, f)); g.fillRect(PX - w / 2, PY - h, w, h); }
        g.globalAlpha = 1;
      };
      GRAVES.forEach((o) => { if (o.z - EZ < 1) return; items.push([o.z, () => mound(o.x, o.z, o.l, o.w, o.h, mixc([176, 150, 118], [140, 120, 98], o.age), 1, o.st)]); });
      items.push([FBA[1], () => mound(FBA[0], FBA[1], 1.1, .52, .32, [168, 142, 112], 1, true)]);
      if (pitA > 0) {
        items.push([GRAVE[1] + 1.1, () => { // the open grave and the earth taken from it
          g.globalAlpha = pitA;
          if (poly(g, [[GRAVE[0] - .4, 0, GRAVE[1] - 1.05], [GRAVE[0] + .4, 0, GRAVE[1] - 1.05], [GRAVE[0] + .4, 0, GRAVE[1] + 1.05], [GRAVE[0] - .4, 0, GRAVE[1] + 1.05]])) {
            g.fillStyle = 'rgba(30,20,16,.95)'; g.fill(); g.save(); g.clip();
            if (poly(g, [[GRAVE[0] - .4, 0, GRAVE[1] + 1.05], [GRAVE[0] + .4, 0, GRAVE[1] + 1.05], [GRAVE[0] + .4, -1.2, GRAVE[1] + 1.05], [GRAVE[0] - .4, -1.2, GRAVE[1] + 1.05]])) { g.fillStyle = rgb(mulc([120, 88, 64], lightN(nF))); g.fill(); }
            g.restore();
          }
          g.globalAlpha = 1;
          mound(GRAVE[0] - 1.15, GRAVE[1] + .2, 1.0, .42, .36, [156, 116, 84], pitA, false);
        }]);
      }
      if (moundA > 0) items.push([GRAVE[1], () => { // his grave: fresh earth, wetted
        if (pj(GRAVE[0], 0, GRAVE[1])) { const r = 2.2 * PS; g.globalAlpha = .22 * moundA; g.drawImage(GPD, PX - r, PY - r * .35, r * 2, r * .7); g.globalAlpha = 1; }
        mound(GRAVE[0], GRAVE[1], 1.08, .52, .38, [150, 104, 76], moundA, false);
      }]);
      GHARQAD.forEach((o) => { if (o.z - EZ < 1.5) return; shadowAt(o.x, o.z, o.h, .5); items.push([o.z, () => { // a thorny bush
        if (!pj(o.x, 0, o.z)) return; const s = PS, r = o.r * s, h = o.h * s; if (r < .6 || PX + r < 0 || PX - r > W) return;
        const f = fogOf(o.z), rr = rng(o.seed * 1000 | 0); g.fillStyle = rgb(mixc(mixc(mulc([70, 78, 58], mixc(amb, sunC, .4 * sunI)), [34, 30, 34], backlit * .5), haze, f));
        g.beginPath(); for (let i = 0; i < 9; i++) { const bx = PX + (rr() - .5) * r * 1.6, by = PY - h * (.35 + rr() * .5), br = r * (.32 + rr() * .3); g.moveTo(bx + br, by); g.ellipse(bx, by, br, br * .8, 0, 0, TAU); } g.fill();
        g.strokeStyle = g.fillStyle; g.lineWidth = Math.max(.5, s * .03); g.beginPath(); for (let i = 0; i < 4; i++) { g.moveTo(PX, PY); g.lineTo(PX + (rr() - .5) * r, PY - h * .5); } g.stroke();
      }]); });
      for (const o of TUFT) {
        if (o.z - EZ < 3 || o.z - EZ > 70 || !pj(o.x, 0, o.z)) continue; const r = o.r * PS; if (r < .5 || PX + r < 0 || PX - r > W) continue;
        const col = rgb(mixc(mulc([96, 80, 62], topL), haze, fogOf(o.z) * .8));
        items.push([o.z, () => { if (!pj(o.x, 0, o.z)) return; const r = o.r * PS; if (r > 14) return; if (o.k < .45) { g.strokeStyle = col; g.lineWidth = Math.max(.5, r * .12); g.beginPath(); for (let j = 0; j < 6; j++) { const a = -Math.PI * (.15 + .7 * j / 5); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.cos(a) * r * .5, PY + Math.sin(a) * r * .9, PX + Math.cos(a) * r, PY + Math.sin(a) * r * .8); } g.stroke(); } else { g.fillStyle = col; g.beginPath(); g.ellipse(PX, PY - r * .1, r * .4, r * .2, 0, 0, TAU); g.fill(); } }]);
      }

      // ---------- people ----------
      const pL = (() => { const l = (Math.max(0, -SZ) * .7 + SY * .4) * sunI; return [amb[0] * .55 + sunC[0] * l, amb[1] * .55 + sunC[1] * l, amb[2] * .55 + sunC[2] * l]; })();
      const bodyCol = (col, z) => rgb(mixc(mixc(mulc(col, pL), [24, 20, 26], backlit * .55), haze, fogOf(z) * .85));
      const rimFill = (pa, s) => { if (rimA <= .02 || s < 8) return; g.save(); g.translate(Math.min(2, Math.max(.7, s * .03)) * rimSide, -Math.min(1.6, Math.max(.6, s * .025))); g.fillStyle = rgb(sunC, (.8 * rimA).toFixed(3)); g.fill(pa); g.restore(); };
      const blade = (x0, y0, a, len, w) => { // a drawn sword, its steel catching the light
        g.save(); g.translate(x0, y0); g.rotate(a);
        g.fillStyle = rgb(mixc([196, 200, 206], sunC, .3)); g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(len * .92, -w * .35); g.lineTo(len, 0); g.lineTo(len * .92, w * .35); g.lineTo(0, w / 2); g.closePath(); g.fill();
        g.fillStyle = 'rgba(60,44,30,.95)'; g.fillRect(-w * 2.2, -w * .5, w * 2.2, w); g.fillRect(-w * .3, -w * 1.6, w * .6, w * 3.2);
        const gl = .5 + .5 * Math.sin(t * 1.3 + x0 * .05); g.strokeStyle = `rgba(255,250,236,${(.25 + .35 * gl).toFixed(3)})`; g.lineWidth = Math.max(.5, w * .25); g.beginPath(); g.moveTo(w, -w * .1); g.lineTo(len * .9, -w * .1); g.stroke();
        g.restore();
      };
      const sleeve = (x0, y0, x1, y1, w, col) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2; g.fillStyle = col; g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx * .6, y1 + ny * .6); g.lineTo(x1 - nx * .6, y1 - ny * .6); g.lineTo(x0 - nx, y0 - ny); g.closePath(); g.fill(); };
      // a person: o = { col, hs, dir, moving, ph, a, front, helm, spear, sword (angle or null), shield, arm: [u, v] }
      const person = (x, z, o) => {
        if (!pj(x, 0, z)) return; const s = PS * (o.hs || 1), bx = PX, by = PY, dir = o.dir || 1; if (bx < -60 || bx > W + 60) return;
        const alt = o.moving ? ((o.ph * 2 | 0) & 1) : 0, bob = o.moving ? Math.abs(Math.sin(o.ph * Math.PI)) * .05 * s : 0, y0 = by - bob;
        g.globalAlpha = o.a ?? 1;
        const col = bodyCol(o.col, z);
        if (o.spear) { const sx = bx + .22 * dir * s, lean = .05 + Math.sin(t * .6 + x) * .01; g.strokeStyle = rgb(mixc([62, 46, 34], haze, fogOf(z) * .8)); g.lineWidth = Math.max(.6, .045 * s); g.beginPath(); g.moveTo(sx, y0 - .1 * s); g.lineTo(sx + lean * dir * s * 3, y0 - 2.75 * s); g.stroke(); g.fillStyle = rgb(mixc([206, 208, 212], sunC, .3)); g.beginPath(); g.moveTo(sx + lean * dir * s * 3.2, y0 - 3.08 * s); g.lineTo(sx + (lean * 3 - .045) * dir * s, y0 - 2.74 * s); g.lineTo(sx + (lean * 3 + .045) * dir * s, y0 - 2.74 * s); g.closePath(); g.fill(); }
        const pa = new Path2D(); shape(pa, o.front ? FRONT : alt ? MAN2 : MAN, bx, y0, s, dir, o.lean || 0);
        if (o.helm) shape(pa, HELM, bx, y0, s, dir);
        rimFill(pa, s);
        g.fillStyle = col; g.fill(pa);
        if (o.shield && !o.front) { const cx = bx + .02 * dir * s, cy = y0 - 1.08 * s, r = .3 * s; g.fillStyle = rgb(mixc(mulc([96, 60, 40], pL), haze, fogOf(z) * .85)); g.beginPath(); g.ellipse(cx, cy, r * .82, r, 0, 0, TAU); g.fill(); g.strokeStyle = rgb(mixc([170, 160, 150], sunC, .3), .7); g.lineWidth = Math.max(.5, s * .02); g.stroke(); g.fillStyle = rgb(mixc([180, 176, 170], sunC, .3)); g.beginPath(); g.arc(cx, cy, r * .16, 0, TAU); g.fill(); }
        if (o.arm) { const hx = bx + o.arm[0] * dir * s, hy = y0 - o.arm[1] * s; sleeve(bx + .08 * dir * s, y0 - 1.42 * s, hx, hy, .13 * s, col); }
        if (o.sword != null) { const hx = bx + (o.arm ? o.arm[0] : .3) * dir * s, hy = y0 - (o.arm ? o.arm[1] : 1.0) * s; if (!o.arm) sleeve(bx + .08 * dir * s, y0 - 1.42 * s, hx, hy, .12 * s, col); blade(hx, hy, dir > 0 ? o.sword : Math.PI - o.sword, .82 * s, Math.max(1, .045 * s)); }
        g.globalAlpha = 1;
      };
      const dirOf = (hx, hz, i) => (Math.abs(hx) < Math.abs(hz) * .8 ? (i % 2 ? 1 : -1) : hx > 0 ? 1 : -1);

      // al-Husayn
      if (HU.vis > 0) { shadowAt(HU.x, HU.z, 1.78); items.push([HU.z, () => { if (!window.Holy || !pj(HU.x, 0, HU.z)) return; Holy.draw(g, { who: 'husayn', pose: HU.moving ? 'walk' : 'stand', phase: HU.ph * .5, x: PX, y: PY, h: 1.78 * PS, t, amb: mix(.95, .4, dk) * (1 - night * .4), alpha: HU.vis, arms: p > .77 && p < .835 ? [[-.2, -.95]] : undefined }); }]); }
      // the bier and its bearers
      if (bierA > 0) {
        const hx = BI.hx, hz = BI.hz, sx = -hz, sz = hx, lift = mix(1.47, .5, setDown);
        const bearOn = 1 - seg(p, .955, .97);
        BEAR.forEach((b, i) => {
          let x = BI.x + hx * b.f + sx * b.s, z = BI.z + hz * b.f + sz * b.s;
          const r2 = ring; if (r2 > 0) { x = mix(x, b.ring[0], r2); z = mix(z, b.ring[1], r2); }
          shadowAt(x, z, 1.78);
          items.push([z, () => person(x, z, { col: b.col, hs: 1, dir: r2 > .5 ? 1 : dirOf(hx, hz, i), moving: BI.moving || (r2 > 0 && r2 < 1), ph: BI.ph + b.ph, a: BI.vis, front: r2 > .5 || Math.abs(hx) < Math.abs(hz) * .8, arm: bearOn > .5 && r2 < .2 ? [b.f * Math.sign(hx || 1) * .1 + .12, lift / 1.0] : null })]);
        });
        items.push([BI.z, () => { // the bier: poles, the frame, the green pall with a gold edge; under it nothing is shown
          g.globalAlpha = bierA;
          const L = 1.1, Wd = .37, yH = lift - .3, yT = lift + .07, yC = lift + .3;
          const P = (u, v, y) => [BI.x + hx * u + sx * v, y, BI.z + hz * u + sz * v];
          g.strokeStyle = rgb(mixc([58, 40, 26], haze, fogOf(BI.z) * .8)); g.lineWidth = Math.max(1, F / (BI.z - EZ) * .06);
          for (const v of [-.3, .3]) { const a = P(-1.55, v, lift - .04), b = P(1.55, v, lift - .04); if (pj(...a)) { const ax = PX, ay = PY; if (pj(...b)) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); } } }
          if (lift < 1.2) for (const [u, v] of [[-L + .1, -Wd + .05], [L - .1, -Wd + .05], [-L + .1, Wd - .05], [L - .1, Wd - .05]]) { const a = P(u, v, 0), b = P(u, v, yH + .05); if (pj(...a)) { const ax = PX, ay = PY; if (pj(...b)) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); } } }
          const faces = [
            [[P(-L, -Wd, yH), P(L, -Wd, yH), P(L, -Wd, yT), P(-L, -Wd, yT)], [-sx, 0, -sz], 1],
            [[P(-L, Wd, yH), P(-L, Wd, yT), P(L, Wd, yT), P(L, Wd, yH)], [sx, 0, sz], 1],
            [[P(L, -Wd, yH), P(L, Wd, yH), P(L, Wd, yT), P(L, -Wd, yT)], [hx, 0, hz], 1],
            [[P(-L, -Wd, yH), P(-L, -Wd, yT), P(-L, Wd, yT), P(-L, Wd, yH)], [-hx, 0, -hz], 1],
            [[P(-L, -Wd, yT), P(L, -Wd, yT), P(L - .32, 0, yC), P(-L + .32, 0, yC)], nrm([-sx * .6, .8, -sz * .6]), 0],
            [[P(-L, Wd, yT), P(-L + .32, 0, yC), P(L - .32, 0, yC), P(L, Wd, yT)], nrm([sx * .6, .8, sz * .6]), 0],
            [[P(L, -Wd, yT), P(L, Wd, yT), P(L - .32, 0, yC)], nrm([hx * .6, .8, hz * .6]), 0],
            [[P(-L, -Wd, yT), P(-L + .32, 0, yC), P(-L, Wd, yT)], nrm([-hx * .6, .8, -hz * .6]), 0],
          ];
          const f = fogOf(BI.z);
          for (const [pts, n, side] of faces) {
            const v0 = pts[0]; if (n[0] * (EX - v0[0]) + n[1] * (EY - v0[1]) + n[2] * (EZ - v0[2]) <= 0) continue;
            if (!poly(g, pts)) continue;
            g.fillStyle = rgb(mixc(mixc(mulc(side ? [30, 84, 62] : [44, 110, 82], lightN(n)), [18, 30, 26], backlit * .3), haze, f)); g.fill();
            if (side) { g.strokeStyle = `rgba(230,190,90,${(.85 * (1 - f)).toFixed(3)})`; g.lineWidth = Math.max(.8, F / (BI.z - EZ) * .045); const a = pts[0], b = n === faces[0][1] || n === faces[3][1] ? pts[1] : pts[3]; if (pj(...a)) { const ax = PX, ay = PY; if (pj(...b)) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); } } }
          }
          g.strokeStyle = `rgba(226,186,92,${(.7 * (1 - f)).toFixed(3)})`; g.lineWidth = Math.max(.6, F / (BI.z - EZ) * .03); // gold bands across the pall
          for (const u of [-.62, 0, .62]) { const pts = [P(u, -Wd, yH + .02), P(u, -Wd, yT), P(u, 0, yC), P(u, Wd, yT), P(u, Wd, yH + .02)].filter((v) => v[0] * 0 === 0); g.beginPath(); let on = false; for (const v of pts) { if (!pj(...v)) { on = false; continue; } on ? g.lineTo(PX, PY) : g.moveTo(PX, PY); on = true; } g.stroke(); }
          if (rimA > .05 && pj(...P(-L + .32, 0, yC))) { const ax = PX, ay = PY; if (pj(...P(L - .32, 0, yC))) { g.strokeStyle = rgb(sunC, (.7 * rimA).toFixed(3)); g.lineWidth = Math.max(.8, PS * .03); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); } }
          g.globalAlpha = 1;
        }]);
      }
      // the mourners of Banu Hashim, Ibn 'Abbas among them
      MOURN.forEach((o, i) => {
        let adj = null;
        if (i === IA && p > .3) { const a = ease.io(seg(p, .5, .535)), b = ease.io(seg(p, .655, .68)); const h = member(o.off, o.side, 0, 0, null); adj = [mix(mix(h.x, IA_TO[0][0], a), IA_TO[1][0], b), mix(mix(h.z, IA_TO[0][1], a), IA_TO[1][1], b)]; }
        const m = member(o.off, o.side, o.off2, o.side2, adj);
        if (m.vis <= 0) return;
        let { x, z } = m; if (ring > 0) { x = mix(x, o.ring[0], ring); z = mix(z, o.ring[1], ring); }
        let dir = dirOf(m.hx, m.hz, i), arm = null, moving = m.moving || (ring > 0 && ring < 1);
        if (i === IA && p > .3 && p < .845) {
          dir = -1; moving = moving || (p > .5 && p < .535) || (p > .655 && p < .68);
          const g1 = seg(p, .53, .55) * (1 - seg(p, .64, .655)), g2 = seg(p, .68, .7) * (1 - seg(p, .74, .76));
          if (g1 > 0) arm = [mix(.2, .58, g1), mix(1.15, 1.42, g1)]; if (g2 > 0) arm = [mix(.2, .52, g2), mix(1.15, 1.72, g2)];
        }
        if (ring > .5) { dir = x < -6.3 ? 1 : -1; }
        shadowAt(x, z, 1.78 * o.hs);
        items.push([z, () => person(x, z, { col: o.col, hs: o.hs, dir, moving, ph: m.ph + o.ph, a: m.vis, front: ring > .6 || (Math.abs(m.hx) < Math.abs(m.hz) * .8 && s2 > 0), arm })]);
      });
      // Banu Umayya in arms: gather at the gate, come out to block the way
      const drawn = ease.out(seg(p, .2, .27)), lift2 = seg(p, .42, .45) * (1 - seg(p, .62, .68)), away = seg(p, .86, .93);
      ARMED.forEach((o, i) => {
        const t0 = .11 + o.d * .05, k1 = ease.io(seg(p, t0, t0 + .07)), k2 = ease.io(seg(p, .215 + o.d * .03, .275 + o.d * .015));
        if (p < t0) return;
        let x, z;
        if (o.gate) { const a = c01(k1 * 2), b = c01(k1 * 2 - 1); x = mix(mix(o.sx, GX + (o.d - .5) * 1.4, a), o.gx, b); z = mix(mix(o.sz, 58.4, a), o.gz, b); }
        else { x = mix(o.sx, o.gx, k1); z = mix(o.sz, o.gz, k1); }
        x = mix(x, o.fx, k2); z = mix(z, o.fz, k2);
        if (away > 0) { x = mix(x, o.fx - 2 - o.d * 4, away); z = mix(z, o.fz + 3 + o.d * 3, away); }
        const moving = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (away > 0 && away < 1), dir = k1 < 1 && !o.gate ? 1 : k1 < 1 ? (o.gx > x ? 1 : -1) : 1;
        const a = c01((WALLZ - .3 - z) / .6) * (1 - away * .6);
        if (a <= 0) return;
        shadowAt(x, z, 1.85 * o.hs);
        const sw = o.spear ? null : drawn > 0 ? mix(1.3, (i % 3 ? .9 : -1.0) * lift2 + (1 - lift2) * mix(1.2, .55, drawn), drawn) : null;
        items.push([z, () => person(x, z, { col: o.col, hs: o.hs, dir, moving, ph: o.ph + p * 160, a, helm: true, spear: o.spear, shield: o.shield, sword: sw })]);
      });
      // Marwan: out in front; at his verse he steps forward and lifts the sword over his head
      {
        const o = MARWAN, t0 = .13, k1 = ease.io(seg(p, t0, t0 + .07)), k2 = ease.io(seg(p, .22, .28)), st2 = ease.io(seg(p, .415, .44)), lo = ease.io(seg(p, .62, .66));
        if (p >= t0) {
          const a1 = c01(k1 * 2), b1 = c01(k1 * 2 - 1);
          let x = mix(mix(o.s[0], GX, a1), o.g[0], b1), z = mix(mix(o.s[1], 58.4, a1), o.g[1], b1);
          x = mix(x, o.f[0], k2); z = mix(z, o.f[1], k2); x = mix(x, o.st[0], st2 * (1 - lo * .7)); z = mix(z, o.st[1], st2 * (1 - lo * .7));
          if (away > 0) { x = mix(x, -4, away); z = mix(z, 52, away); }
          const up = st2 * (1 - lo), a = c01((WALLZ - .3 - z) / .6);
          shadowAt(x, z, 1.85);
          items.push([z, () => person(x, z, { col: [52, 36, 30], hs: 1.03, dir: 1, moving: (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (st2 > 0 && st2 < 1), ph: p * 160, a, helm: true, lean: -.04 * up, arm: up > 0 ? [mix(.3, .14, up), mix(1.0, 2.05, up)] : [.3, 1.0], sword: drawn > 0 ? mix(mix(1.2, .55, drawn), -1.95, up) : null })]);
        }
      }
      // the woman on the mule, from the lane on the left; back the same way when they go
      {
        const k = ease.io(seg(p, .305, .375)), back = ease.io(seg(p, .845, .905));
        if (k > 0 && back < 1) {
          const x = back > 0 ? mix(AISHA[1][0], AISHA[0][0], back) : mix(AISHA[0][0], AISHA[1][0], k), z = back > 0 ? mix(AISHA[1][1], AISHA[0][1], back) : mix(AISHA[0][1], AISHA[1][1], k);
          const dir = back > 0 ? -1 : 1, moving = (k > 0 && k < 1) || (back > 0 && back < 1), ph = (k + back) * 40;
          shadowAt(x, z, 2.2, .7);
          items.push([z, () => {
            if (!pj(x, 0, z)) return; const s = PS * .92, bx = PX, by = PY; if (bx < -80 || bx > W + 80) return;
            const pa = new Path2D(); shape(pa, MULE, bx, by, s, dir);
            [[.52, 0], [.38, 1.6], [-.72, 3.1], [-.86, 4.7]].forEach(([hu, o2]) => { const sw = moving ? Math.sin(ph + o2) * .22 : 0, x0 = bx + hu * dir * s, x1 = bx + (hu + sw) * dir * s; pa.moveTo(x0 - .08 * s, by - 1.0 * s); pa.lineTo(x0 + .08 * s, by - 1.0 * s); pa.lineTo(x1 + .045 * s, by - .08 * s); pa.lineTo(x1 + .06 * s, by); pa.lineTo(x1 - .06 * s, by); pa.lineTo(x1 - .045 * s, by - .08 * s); pa.closePath(); });
            pa.moveTo(bx - 1.06 * dir * s, by - 1.28 * s); pa.quadraticCurveTo(bx - 1.2 * dir * s, by - 1.0 * s, bx - 1.16 * dir * s, by - .62 * s); pa.lineTo(bx - 1.1 * dir * s, by - .64 * s); pa.quadraticCurveTo(bx - 1.12 * dir * s, by - 1.0 * s, bx - 1.0 * dir * s, by - 1.24 * s); pa.closePath();
            const rider = new Path2D(); shape(rider, RIDER, bx - .08 * dir * s, by - .22 * s, s, dir);
            rimFill(pa, s); rimFill(rider, s);
            g.fillStyle = bodyCol([78, 70, 64], z); g.fill(pa);
            g.fillStyle = bodyCol([34, 30, 36], z); g.fill(rider);
            g.strokeStyle = bodyCol([58, 44, 34], z); g.lineWidth = Math.max(.6, s * .03); g.beginPath(); g.moveTo(bx + 1.2 * dir * s, by - 1.42 * s); g.quadraticCurveTo(bx + .7 * dir * s, by - 1.2 * s, bx + .38 * dir * s, by - 1.45 * s); g.stroke(); // the rein
          }]);
        }
      }
      ONLOOK.forEach((o, i) => { if (o.z - EZ < 1) return; shadowAt(o.x, o.z, 1.75 * o.hs); items.push([o.z, () => person(o.x, o.z, { col: o.col, hs: o.hs, dir: o.x < 5 ? 1 : -1, moving: false, ph: o.ph, front: i % 4 === 3, lean: .06 })]); });
      // dust under the armed men as they come out, and under the procession on the way out
      const dustA = .32 * seg(p, .21, .24) * (1 - seg(p, .3, .36)) + .22 * seg(p, .85, .87) * (1 - seg(p, .93, .95));
      if (dustA > 0) {
        const r2 = rng(17), near = p > .8;
        for (let i = 0; i < 22; i++) {
          const x = near ? HU.x + (r2() - .5) * 5 : mix(-12, 1, r2()), z = near ? HU.z + 2 + r2() * 12 : mix(46, 54, r2()), rr = 1.2 + r2() * 1.8, a = dustA * (.3 + r2() * .3);
          items.push([z, () => { if (!pj(x + Math.sin(t * .4 + i) * .4, .3, z)) return; g.globalAlpha = a; g.drawImage(DUST, PX - rr * PS, PY - rr * PS * 1.1, rr * PS * 2, rr * PS * 1.6); g.globalAlpha = 1; }]);
        }
      }
      // smoke from cooking fires on the roofs, leaning with the evening air
      const smA = .22 + .25 * dk;
      SMOKES.forEach(([x, y, z], j) => items.push([z + .1, () => { if (!pj(x, y, z)) return; const s = PS; for (let i = 0; i < 8; i++) { const u = ((i / 8) + t * .025 + j * .37) % 1, hh = u * 14, r = (.5 + u * 3.2) * s; g.globalAlpha = smA * (1 - u) * (1 - fogOf(z) * .6); if (!pj(x + hh * .35 + Math.sin(u * 5 + j) * .6, y + hh, z)) continue; g.drawImage(SMOKE, PX - r, PY - r, r * 2, r * 2); } g.globalAlpha = 1; }]));

      g.fillStyle = `rgba(40,30,32,${(shA * .75).toFixed(3)})`; groundSh.forEach((pts) => { if (poly(g, pts)) g.fill(); });
      g.fillStyle = `rgba(36,26,26,${shA.toFixed(3)})`; g.fill(shadowP);
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, CY - H * .14, W, H); g.restore(); // grain over the walls, palms and people
      // haze low over the ground, and a vignette
      q = g.createLinearGradient(0, CY - H * .05, 0, CY + H * .07);
      q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.5, rgb(haze, .3)); q.addColorStop(1, rgb(haze, 0));
      g.fillStyle = q; g.fillRect(0, CY - H * .05, W, H * .12);
      q = g.createRadialGradient(W * .42, H * .55, Math.min(W, H) * .3, W * .42, H * .55, Math.hypot(W, H) * .62);
      q.addColorStop(0, 'rgba(10,10,18,0)'); q.addColorStop(1, `rgba(10,10,18,${(.38 + .2 * dk).toFixed(3)})`);
      g.fillStyle = q; g.fillRect(0, 0, W, H);
    },
  };
})();
