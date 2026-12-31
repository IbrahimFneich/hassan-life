// النفير: الكوفة، ذو قار، صفّين (al-Irshad 1:258; Nahj al-Balagha, sermon 207). Three places in one pinned film.
// I. Kufa before dawn: the courtyard of the great mosque, the columned hall lit by its lamps; he stands on the minbar
//    at the front of the hall (Holy.draw, who 'hasan', the straight sword at his side), Ammar and Qays beside him as
//    faceless robed men; the people sit in the courtyard, warm from the lamps before them and cool from the sky. He
//    calls; they rise and go out by the east gate. This close painting ("The mosque near") gives way to the far painter
//    while the camera climbs: whole up to p .262, gone from .35.
// II. The camera cranes up and back over the mosque and the town; the people stream through the streets and out on the
//    road south-east along the Euphrates, into the sunrise, toward the smoke of the camp at Dhu Qar on the horizon.
//    The dust of the march fills the frame and clears on another year and another river.
// III. Siffin: the plain by the Euphrates, the two hosts locked at the front in dust. Ali (Dhul-Fiqar at his side),
//    al-Hasan and al-Husayn stand before Ali's ranks. Al-Hasan draws his sword and hastens toward the fighting; Ali
//    stretches out his sleeve after him and four of his men come between al-Hasan and the battle; he sheathes the sword
//    and comes back to his father's side.
// Pinhole camera with pitch over worlds in metres (x right, y up, z away from the camera), keyed on p; t only moves
// lamps, smoke, cloth, dust and the sway of the crowd. No face is ever drawn.
//   -.05–.17 the courtyard before dawn, the call          .15–.33 they rise and go out by the east gate
//   .2–.4    the crane up and back: mosque, town, river    .4–.53  the glide over the market street with the
//            column, out to the road and the sunrise; Dhu Qar's smoke on the horizon
//   .535–.61 the dust (the cut to Siffin at .565)          .58–.66 Siffin, the three before Ali's ranks
//   .64–.74  al-Hasan hastens toward the front             .67–.8  Ali's sleeve; his men come between
//   .78–.9   he sheathes the sword and comes back          .86–1.05 the three together; the dust drifts
(() => {
  const R = rng(3607);
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const lerpAny = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => lerpAny(v, B[j + 1], k)); };
  const spline = (K, p) => {
    const n = K.length;
    if (p <= K[0][0]) return K[0].slice(1);
    if (p >= K[n - 1][0]) return K[n - 1].slice(1);
    let i = 0;
    while (p > K[i + 1][0]) i++;
    const u = (p - K[i][0]) / (K[i + 1][0] - K[i][0]), A = K[Math.max(0, i - 1)], B = K[i], C = K[i + 1], D = K[Math.min(n - 1, i + 2)];
    return B.slice(1).map((_, j) => { const p0 = A[j + 1], p1 = B[j + 1], p2 = C[j + 1], p3 = D[j + 1]; return .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u); });
  };
  const blob = (n, col) => { const c = mk(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); q.addColorStop(0, rgb(col, 1)); q.addColorStop(.5, rgb(col, .45)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; };
  const hash = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v); };
  let DUST = null, SMOKE = null, WARM = null;

  // ---------- the camera: position (EX, EY, EZ), pitch down (CP, SP = cos, sin), focal F, centre (CX, CY) ----------
  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, CP = 1, SP = 0, YC = 1, YS = 0, PX = 0, PY = 0, PS = 0, ZC = 0;
  const NEAR = .35;
  const pj = (x, y, z) => { const dx = x - EX, d0 = z - EZ, rx = dx * YC - d0 * YS, rz = dx * YS + d0 * YC, dy = y - EY, zc = rz * CP - dy * SP; if (zc < NEAR) return false; ZC = zc; PS = F / zc; PX = CX + rx * PS; PY = CY - (dy * CP + rz * SP) * PS; return true; };
  const depth = (x, y, z) => ((x - EX) * YS + (z - EZ) * YC) * CP - (y - EY) * SP;
  const setCam = (ex, ey, ez, pit, yaw) => { EX = ex; EY = ey; EZ = ez; CP = Math.cos(pit); SP = Math.sin(pit); YC = Math.cos(yaw); YS = Math.sin(yaw); };
  // a polygon in the world, clipped at the near plane; leaves the path on g and returns false when nothing is left
  function poly(g, pts) {
    const cs = pts.map(([x, y, z]) => { const dx = x - EX, d0 = z - EZ, rx = dx * YC - d0 * YS, rz = dx * YS + d0 * YC, dy = y - EY; return [rx, dy * CP + rz * SP, rz * CP - dy * SP]; }), out = [];
    for (let i = 0; i < cs.length; i++) {
      const a = cs[i], b = cs[(i + 1) % cs.length], ia = a[2] >= NEAR, ib = b[2] >= NEAR;
      if (ia) out.push(a);
      if (ia !== ib) { const k = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, NEAR]); }
    }
    if (out.length < 3) return false;
    g.beginPath(); out.forEach(([x, y, z], i) => { const X = CX + x * F / z, Y = CY - y * F / z; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath();
    return true;
  }
  const sunAt = (s) => { const rx = s[0] * YC - s[2] * YS, rz = s[0] * YS + s[2] * YC, zc = rz * CP - s[1] * SP; return zc > .01 ? [CX + rx * F / zc, CY - (s[1] * CP + rz * SP) * F / zc] : null; };

  // ---------- silhouettes (u across, v up, metres; side ones face +u), shared with the sister scenes ----------
  const MAN = [-.34, 0, -.27, .55, -.2, 1.0, -.25, 1.3, -.21, 1.42, -.17, 1.5, -.16, 1.62, -.1, 1.74, .02, 1.78, .11, 1.7, .12, 1.58, .08, 1.5, .2, 1.42, .24, 1.25, .19, 1.0, .26, .55, .32, 0];
  const MAN2 = [-.4, 0, -.3, .5, -.21, 1.0, -.26, 1.32, -.2, 1.44, -.1, 1.5, -.14, 1.58, -.13, 1.7, -.04, 1.79, .08, 1.78, .14, 1.68, .12, 1.56, .07, 1.5, .19, 1.44, .25, 1.28, .2, 1.0, .3, .5, .36, 0];
  const MANS = [-.3, 0, -.22, 1.3, -.12, 1.5, -.08, 1.76, .08, 1.76, .12, 1.5, .22, 1.3, .3, 0];
  const MANB = [-.28, 0, -.25, .5, -.22, 1.0, -.27, 1.3, -.21, 1.43, -.11, 1.49, -.12, 1.6, -.08, 1.73, 0, 1.79, .08, 1.73, .12, 1.6, .11, 1.49, .21, 1.43, .27, 1.3, .22, 1.0, .25, .5, .28, 0];
  const HORSE = [-1.14, 1.3, -.98, 1.5, -.3, 1.46, .42, 1.56, .66, 1.76, .9, 2.06, 1.02, 2.1, 1.3, 1.86, 1.3, 1.75, 1.16, 1.73, .96, 1.84, .82, 1.42, .78, 1.16, .2, 1.02, -.6, 1.05, -.96, 1.14, -1.04, .98, -1.2, 1.06];
  const RIDER = [-.32, 1.5, -.3, 1.9, -.22, 2.3, -.14, 2.42, -.12, 2.56, -.04, 2.68, .08, 2.64, .1, 2.5, .14, 2.4, .24, 2.26, .26, 1.9, .34, 1.5];
  const CAMEL = [-1.05, 1.36, -.95, 1.62, -.6, 1.95, -.2, 2.2, .15, 2.05, .45, 1.78, .72, 1.72, .95, 1.62, 1.18, 1.78, 1.32, 2.08, 1.42, 2.28, 1.62, 2.32, 1.72, 2.24, 1.66, 2.14, 1.46, 2.08, 1.3, 1.7, 1.08, 1.38, .85, 1.3, .3, 1.24, -.4, 1.24, -.9, 1.3];
  const shape = (pa, sh, bx, by, s, dir, lean = 0, sy = 1) => { for (let i = 0; i < sh.length; i += 2) { const X = bx + (sh[i] + lean * sh[i + 1]) * dir * s, Y = by - sh[i + 1] * s * sy; i ? pa.lineTo(X, Y) : pa.moveTo(X, Y); } pa.closePath(); };
  const legs = (pa, bx, by, s, dir, ph, moving, top) => [[.62, 0], [.74, 1.6], [-.74, 3.1], [-.86, 4.7]].forEach(([hu, o]) => { const a = Math.sin(ph + o) * (moving ? .45 : .05); pa.rect(bx + (hu + a * .3) * dir * s - .05 * s, by - top * s, .1 * s, top * s); });
  // a palm: trunk and a crown of fronds (from sabat)
  function palm(g, bx, by, hp, v, col) {
    const lean = (v - .5) * hp * .25, cx = bx + lean, cy = by - hp;
    g.strokeStyle = col; g.lineWidth = Math.max(.6, hp * .035); g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + lean * .2, by - hp * .5, cx, cy); g.stroke();
    if (hp < 3) return;
    g.fillStyle = col; g.beginPath();
    for (let j = 0; j < 11; j++) {
      const a = -Math.PI * (1.04 - j / 10 * 1.08) + (v - .5) * .3, L = hp * .34, ex = cx + Math.cos(a) * L * .55, ey = cy + Math.sin(a) * L * .55 - L * .12, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * .5 + L * (.2 + .6 * Math.abs(j / 10 - .5) * 2), wv = L * .07;
      g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey - wv, tx, ty); g.quadraticCurveTo(ex, ey + wv * 1.6, cx, cy + wv * .5);
    }
    g.fill();
  }

  // ======================================================================================================
  // I–II. Kufa. +z is south (toward the qibla and Dhu Qar), +x is west, so the east and the sunrise lie to the left.
  // Invented counts: 250 in the courtyard, 1400 on the road (one in nine mounted, one in forty with a banner), about
  // 430 houses, 420 palms, 26 hall lamps, 40 fields, 22 tents and 6 smokes at Dhu Qar, 9 morning fires in the town.
  // ======================================================================================================
  const WX = 45, ZH = 70.4, ZQ = 100, WALL = 8, ROOF = 7.3, COLH = 6.4;
  const MB = [0, 72.2], MBH = 1.15; // the minbar and the height he stands at
  const ROWS = [94.6, 88.6, 82.6, 76.6, 70.6];
  const COLX = []; for (let i = 0; i < 7; i++) COLX.push(-3 - 6 * i, 3 + 6 * i);
  const LAMPS = []; [91.6, 85.6, 79.6, 73.6].forEach((z) => [-6, 6, -18, 18, -30, 30].forEach((x) => LAMPS.push({ x, z, ph: R() * 9 }))); LAMPS.push({ x: 0, z: 97.8, ph: 1 }, { x: 0, z: 85.6, ph: 2 });
  const GATE = [-46.6, 30];
  const PATH = [GATE, [-125, 30], [-125, 440], [-160, 800], [-290, 1500], [-520, 2600], [-800, 4000], [-1150, 6000], [-1380, 7400]];
  const RIV = [[-360, -1400], [-380, 300], [-470, 1300], [-700, 2400], [-1050, 3800], [-1650, 5800], [-2300, 7800], [-3200, 11000], [-4600, 16000]];
  const CAMP = [-1380, 7600];
  const pathLen = (P) => { const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return cum; };
  const PCUM = pathLen(PATH), PL = PCUM[PCUM.length - 1];
  const along = (s) => { let i = 1; while (i < PATH.length - 1 && PCUM[i] < s) i++; const a = PATH[i - 1], b = PATH[i], L = PCUM[i] - PCUM[i - 1], k = c01((s - PCUM[i - 1]) / L); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  const KB = [], KPALM = [], KFIRE = [];
  {
    const box = (x0, x1, y0, y1, z0, z1, alb, o = {}) => KB.push({ x0, x1, y0, y1, z0, z1, alb, ...o });
    const BR = [.8, .67, .5];
    const segZ = (x0, x1, za, zb) => { for (let z = za; z < zb - .1; z += 12.5) box(x0, x1, 0, WALL, z, Math.min(zb, z + 12.5), BR, { m: 1 }); };
    const segX = (xa, xb, z0, z1) => { for (let x = xa; x < xb - .1; x += 12.5) box(x, Math.min(xb, x + 12.5), 0, WALL, z0, z1, BR, { m: 1 }); };
    [[-WX - 1.2, -WX], [WX, WX + 1.2]].forEach(([a, b]) => { segZ(a, b, -1.2, 26); segZ(a, b, 34, ZQ + 1.2); box(a, b, 5.8, WALL, 26, 34, BR, { m: 1 }); });
    segX(-WX - 1.2, -4, -1.2, 0); segX(4, WX + 1.2, -1.2, 0); box(-4, 4, 5.8, WALL, -1.2, 0, BR, { m: 1 });
    segX(-WX - 1.2, WX + 1.2, ZQ, ZQ + 1.2);
    for (let z = 6; z < ZQ; z += 11.6) { if (z > 21 && z < 39) continue; box(-WX - 2.8, -WX - 1.2, 0, WALL + .7, z - 1.2, z + 1.2, BR, { m: 1 }); box(WX + 1.2, WX + 2.8, 0, WALL + .7, z - 1.2, z + 1.2, BR, { m: 1 }); }
    for (let k = -3; k <= 3; k++) if (k) box(k * 12.6 - 1.2, k * 12.6 + 1.2, 0, WALL + .7, -2.8, -1.2, BR, { m: 1 });
    // the town: compounds between streets; the street from the east gate (z = 30) and the market street (x = -125) are wide
    const XL = [-250, -205, -160, -125, -88, -50, 50, 88, 125, 160, 205, 250], ZL = [-160, -105, -50, -6, 30, 70, 106, 150, 200, 255, 310, 370, 440];
    const hx = (v) => (v === -125 ? 5.5 : 2.4), hz = (v) => (v === 30 ? 5.5 : 2.4);
    const clay = () => { const v = R() * .06; return R() < .06 ? [.8, .75, .65] : [.62 + v, .52 + v * .8 + R() * .02, .4 + v * .6]; };
    for (let i = 0; i < XL.length - 1; i++) for (let j = 0; j < ZL.length - 1; j++) {
      if (XL[i] >= -50 && XL[i + 1] <= 50 && ZL[j] >= -50 && ZL[j + 1] <= 106) continue;
      const xa = XL[i] + hx(XL[i]), xb = XL[i + 1] - hx(XL[i + 1]), za = ZL[j] + hz(ZL[j]), zb = ZL[j + 1] - hz(ZL[j + 1]);
      for (let z0 = za; z0 < zb - 4;) {
        const z1 = Math.min(zb, z0 + 11 + R() * 9);
        for (let x0 = xa; x0 < xb - 4;) {
          const x1 = Math.min(xb, x0 + 10 + R() * 9);
          if (R() < .09) { for (let k = 0; k < 3; k++) KPALM.push({ x: mix(x0, x1, R()), z: mix(z0, z1, R()), h: 9 + R() * 6, v: R() }); } else {
            const s = () => R() * .6, h = R() < .2 ? 6 + R() * 1.5 : 3.4 + R() * 1.8;
            box(x0 + s(), x1 - s(), 0, h, z0 + s(), z1 - s(), clay(), { win: R() < .1, court: x1 - x0 > 13 && z1 - z0 > 13 && R() < .5 });
            if (R() < .02 && KFIRE.length < 9) KFIRE.push({ x: x0 + 2, z: z0 + 2, y: h, ph: R() * 9 });
          }
          x0 = x1 + (R() < .1 ? 1.4 : 0);
        }
        z0 = z1 + (R() < .15 ? 1.4 : 0);
      }
    }
    // palms: groves south and west of the town, along both banks of the river, by the road
    const grove = (cx, cz, rx, rz, n) => { for (let i = 0; i < n; i++) KPALM.push({ x: cx + (R() * 2 - 1) * rx, z: cz + (R() * 2 - 1) * rz, h: 10 + R() * 7, v: R() }); };
    grove(150, 560, 110, 90, 60); grove(-40, 600, 70, 80, 36); grove(320, 200, 50, 220, 40);
    for (let i = 0; i < RIV.length - 2; i++) { const [ax, az] = RIV[i], [bx, bz] = RIV[i + 1]; for (let k = 0; k < 18; k++) { const u = R(), x = mix(ax, bx, u), z = mix(az, bz, u), sd = R() < .5 ? -1 : 1; KPALM.push({ x: x + sd * (85 + R() * 70), z, h: 11 + R() * 6, v: R() }); } }
    for (let s = 700; s < PL - 400; s += 90) { const [x, z, dx, dz] = along(s); if (R() < .5) KPALM.push({ x: x - dz * (30 + R() * 60), z: z + dx * (30 + R() * 60), h: 10 + R() * 6, v: R() }); }
  }
  // the people in the courtyard: seated rows facing the minbar; each rises, then walks to the east gate
  const CROWD = Array.from({ length: 250 }, (_, i) => {
    const near = i < 80, x = (R() < .5 ? -1 : 1) * (near ? .9 + R() * 9 : 1 + R() ** 1.2 * 41), z = near ? 69.6 - R() ** 1.1 * 9.5 : 69.6 - R() ** 1.25 * 46;
    return { x, z, d: c01((69.6 - z) / 50 * .6 + R() * .4), ph: R() * TAU, hs: .92 + R() * .14, gz: GATE[1] - 3 + R() * 6 };
  });
  const COMP = [[-1.7, 71.3], [1.75, 71.4]]; // Ammar and Qays beside the minbar
  const WALKERS = Array.from({ length: 1400 }, (_, i) => { const r = R(); return { u: i / 1400 + R() * .0015, lane: (R() * 2 - 1), k: r < .05 ? 2 : r < .11 ? 1 : 0, ph: R() * TAU, hs: .9 + R() * .18, ban: i % 40 === 9 ? 1 + (i % 3) : 0 }; });
  const FIELDS = Array.from({ length: 40 }, () => { const s = 500 + R() * 2600, [x, z, dx, dz] = along(s), sd = R() < .65 ? -1 : 1, w = 50 + R() * 90, off = w + 18 + R() * 160, l = 80 + R() * 140, cx = x - dz * off * sd, cz = z + dx * off * sd; return { pts: [[-w, -l], [w, -l], [w, l], [-w, l]].map(([u, v]) => [cx + u * dz + v * dx, 0, cz - u * dx + v * dz]), c: R() < .55 ? [92, 104, 60] : [124, 98, 70] }; });
  const TENTS = Array.from({ length: 22 }, () => ({ x: CAMP[0] + (R() * 2 - 1) * 300, z: CAMP[1] + (R() * 2 - 1) * 260, w: 1 + R() * .6 }));
  const KSMOKE = Array.from({ length: 6 }, () => ({ x: CAMP[0] + (R() * 2 - 1) * 260, z: CAMP[1] + (R() * 2 - 1) * 200, ph: R() * 9 }));
  const RGL = Array.from({ length: 320 }, () => { const i = Math.floor(R() * 5) + 1, u = R(), a = RIV[i], b = RIV[i + 1], x = mix(a[0], b[0], u), z = mix(a[1], b[1], u); return [x + (R() * 2 - 1) * 55, z, 3 + R() * 9, R() * TAU]; });
  const KSTARS = Array.from({ length: 160 }, () => ({ x: R(), y: R() ** 1.5, r: .4 + R() * .9, a: .2 + R() * .6 }));
  const KCLOUD = Array.from({ length: 9 }, () => ({ x: R() * 1.4 - .2, y: .2 + R() * .6, rx: .14 + R() * .26, ry: .012 + R() * .02, a: .3 + R() * .45 }));

  // ======================================================================================================
  // The mosque near: the close painting of the first place, on the same measures as the far painter. The light is
  // worked out from the lamps where they hang, once, for each side of each column; the people are painted once as
  // tiles, one by the sky and one by the lamps, and each is laid down with his own share of the two.
  // ======================================================================================================
  const CEIL = 7, CR = .27, LC = [1, .6, .28], MARBLE = [.8, .74, .64], BRICK = [.62, .53, .43];
  let sd2 = 0x5bd1e995; // its own generator: core.js's rng falls on a lattice, and the order of R's numbers must not change
  const r2 = () => { sd2 = sd2 + 0x6d2b79f5 | 0; let q = Math.imul(sd2 ^ sd2 >>> 15, 1 | sd2); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
  const tone = (x) => 255 * (1 - Math.exp(-1.15 * x));
  const lampOn = (px, py, pz, nx, ny, nz) => { // lamplight on a surface; the last light is the one he stands in
    let s = 0;
    for (const l of [...LAMPS, { x: 0, y: 2.7, z: MB[1] + .3 }]) {
      const dx = l.x - px, dy = (l.y || 5) - py, dz = l.z - pz, d2 = dx * dx + dy * dy + dz * dz, lam = ((nx * dx + ny * dy + nz * dz) / Math.sqrt(d2) + .12) / 1.12;
      if (lam > 0) s += 1.15 * lam / (1 + d2 / 8);
    }
    return s;
  };
  const COLK = ROWS.map((z) => COLX.map((x) => { const l = lampOn(x - CR, 3, z, -1, 0, -.2), r = lampOn(x + CR, 3, z, 1, 0, -.2), far = Math.min(l, r) / Math.max(l, r), up = 1.7, dn = .25 + .5 * far; return [l * (l < r ? dn : up), lampOn(x, 3, z - CR, 0, 0, -1) * .75, r * (r <= l ? dn : up)]; }));
  const SX = Array.from({ length: 31 }, (_, i) => -WX + i * 3), WALLK = SX.map((x) => lampOn(x, 2.6, ZQ, 0, 0, -1)), BEAMK = ROWS.map((z) => SX.map((x) => lampOn(x, 6.7, z - .25, 0, -.35, -.94))), EAVEK = SX.map((x) => lampOn(x, COLH, ZH, 0, -1, .3));
  const lit = (alb, a, w) => rgb([0, 1, 2].map((i) => tone(alb[i] * (a[i] + LC[i] * w))));
  const NSTAR = Array.from({ length: 420 }, () => [r2() * 1.1, r2() ** 1.2, .35 + r2() ** 3 * 1.1, .25 + r2() * .7]);
  const MARK = Array.from({ length: 900 }, () => { const z = ZH - r2() ** 1.3 * 34; return [(r2() * 2 - 1) * 30, z, .05 + r2() ** 3 * .16]; });
  const WORN = Array.from({ length: 34 }, () => [(r2() * 2 - 1) * 24, ZH - 1 - r2() * 20, 1 + r2() * 3.5, r2()]);
  const ROBES = [[150, 120, 88], [104, 88, 78], [172, 150, 116], [88, 104, 122], [128, 84, 62], [138, 134, 122]];
  const WRAPS = [[226, 214, 188], [170, 140, 104], [206, 196, 176], [218, 204, 170], [164, 112, 82], [196, 178, 146]];
  CROWD.forEach((o) => { o.k = r2() * 6 | 0; o.f = r2() < .5; });
  let FIRE = null, PALE = null, TILES = null, TILED = 0, LAYER = null;

  // one of the people on a tile, U px to the metre, his ground point at the middle of its foot. pose: 'seat' and 'stand'
  // from behind, 'walk0' and 'walk1' going left, 'front' towards us; lamp: as the lamps light him, else as the sky does
  const TS = { seat: [1.04, 1.02], stand: [.9, 1.9], front: [.9, 1.9], walk0: [1.1, 1.9], walk1: [1.1, 1.9] };
  function tile(pose, kind, U, lamp) {
    const [tw, th] = TS[pose], cv = mk(Math.ceil(tw * U), Math.ceil(th * U)), g = cv.getContext('2d'), robe = ROBES[kind], wrap = WRAPS[kind], cloth = kind % 3 === 1;
    g.setTransform(U, 0, 0, -U, cv.width / 2, cv.height - .02 * U);
    const walk = pose[0] === 'w', wide = pose === 'walk0', B = new Path2D(), hd = new Path2D(), top = pose === 'seat' ? .95 : 1.8, hx = walk ? -.1 : kind * .012 - .03, hy = top - .125;
    const tint = lamp ? [.64, .5, .36] : [.24, .31, .47], dark = (c, m) => rgb(c.map((v, i) => v * tint[i] * m));
    if (pose === 'seat') {
      B.moveTo(-.4, 0); B.bezierCurveTo(-.46, .1, -.36, .2, -.3, .34); B.bezierCurveTo(-.32, .54, -.22, .64, -.07, .69); B.lineTo(.07, .69);
      B.bezierCurveTo(.22, .64, .31, .54, .29, .34); B.bezierCurveTo(.36, .2, .46, .1, .4, 0); B.quadraticCurveTo(0, -.03, -.4, 0);
    } else if (walk) {
      const a = wide ? .36 : .25, b = wide ? .4 : .24;
      B.moveTo(-.14, 1.54); B.bezierCurveTo(-.27, 1.5, -.29, 1.4, -.29, 1.22); B.bezierCurveTo(-.28, .8, -a + .04, .4, -a, .03); B.quadraticCurveTo(0, wide ? .09 : 0, b, .04);
      B.bezierCurveTo(b - .06, .5, .22, .9, .2, 1.25); B.bezierCurveTo(.2, 1.42, .12, 1.5, .02, 1.54);
    } else {
      B.moveTo(-.07, 1.53); B.bezierCurveTo(-.17, 1.5, -.25, 1.46, -.26, 1.34); B.bezierCurveTo(-.29, .9, -.29, .5, -.33, .02); B.quadraticCurveTo(0, -.03, .33, .02);
      B.bezierCurveTo(.29, .5, .29, .9, .26, 1.34); B.bezierCurveTo(.25, 1.46, .17, 1.5, .07, 1.53);
    }
    B.closePath();
    if (cloth) { hd.moveTo(hx - .21, top - .4); hd.bezierCurveTo(hx - .15, top - .32, hx - .13, top - .24, hx - .135, top - .14); hd.bezierCurveTo(hx - .14, top - .04, hx - .07, top, hx, top); hd.bezierCurveTo(hx + .07, top, hx + .14, top - .04, hx + .135, top - .14); hd.bezierCurveTo(hx + .13, top - .24, hx + .15, top - .32, hx + .21, top - .4); hd.quadraticCurveTo(hx + .02, top - .5, hx - .21, top - .4); } else hd.ellipse(hx, hy, .135, .1, walk ? .16 : kind * .03 - .06, 0, TAU);
    const paint = (path, col, y0, y1, edge) => {
      const q = g.createLinearGradient(0, y1, 0, y0);
      q.addColorStop(0, dark(col, 1.35)); q.addColorStop(.5, dark(col, .95)); q.addColorStop(1, dark(col, .4)); g.fillStyle = q; g.fill(path);
      // only the edges turned to the light catch it: a shade of the same shape, moved off the lit side, leaves a bright line
      g.save(); g.clip(path);
      const e = g.createLinearGradient(0, y1, 0, mix(y1, y0, .85)), rim = lamp ? [255, 208, 140] : [150, 172, 222], ra = lamp ? .9 : .34;
      e.addColorStop(0, rgb(rim, ra)); e.addColorStop(.45, rgb(rim, ra * .5)); e.addColorStop(1, rgb(rim, 0));
      const out = new Path2D(); out.rect(-3, -3, 6, 8); out.addPath(path, new DOMMatrix().translate(lamp ? 0 : .02, -edge));
      g.shadowColor = rgb(rim, ra * .6); g.shadowBlur = .035 * U; g.fillStyle = e; g.fill(out, 'evenodd');
      const side = g.createLinearGradient(-.4, 0, .4, 0); side.addColorStop(0, lamp ? 'rgba(20,8,4,.12)' : 'rgba(130,152,210,.16)'); side.addColorStop(.45, 'rgba(6,6,14,0)'); side.addColorStop(1, 'rgba(6,6,14,.42)');
      g.shadowBlur = 0; g.shadowColor = 'transparent'; g.fillStyle = side; g.fillRect(-1, -1, 2, 4); g.restore();
    };
    const lines = (w, col, L) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); L.forEach(([a, b, c, d, e, f]) => { g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); }); g.stroke(); };
    if (walk) { g.fillStyle = 'rgba(16,11,10,1)'; (wide ? [[-.3, .02], [.33, .05]] : [[-.12, .02], [.1, .02]]).forEach(([x, y]) => { g.beginPath(); g.ellipse(x - .03, y, .1, .035, 0, 0, TAU); g.fill(); }); }
    const sh = pose === 'seat' ? .69 : 1.54;
    paint(B, robe, 0, sh, .03);
    g.save(); g.clip(B);
    if (pose === 'front') { // the cloak hangs open over a paler robe
      const V = new Path2D(); V.moveTo(-.05, 1.54); V.lineTo(.05, 1.54); V.quadraticCurveTo(.08, .8, .15, -.02); V.lineTo(-.15, -.02); V.quadraticCurveTo(-.08, .8, -.05, 1.54);
      const q = g.createLinearGradient(-.15, 0, .15, 0); q.addColorStop(0, dark(wrap, .5)); q.addColorStop(.5, dark(wrap, .95)); q.addColorStop(1, dark(wrap, .5)); g.fillStyle = q; g.fill(V);
      g.fillStyle = 'rgba(30,16,12,.7)'; g.fillRect(-.15, 1.0, .3, .05);
    }
    if (kind === 2 || kind === 5) { // a mantle over one shoulder
      const M = new Path2D(); M.moveTo(-.5, sh + .05); M.lineTo(.06, sh); M.quadraticCurveTo(.16, sh * .62, .5, sh * .4); M.lineTo(.5, sh * .27); M.quadraticCurveTo(0, sh * .34, -.5, sh * .05); M.closePath();
      g.globalAlpha = .8; paint(M, robe.map((v, i) => mix(v, wrap[i], .45)), 0, sh, .02); g.globalAlpha = 1;
    }
    const fold = pose === 'seat' ? [[-.14, .6, -.25, .42, -.24, .2], [-.1, .52, -.14, .3, -.32, .06], [.02 + kind * .01, .56, -.02, .26, -.16 + kind * .02, .02], [.1, .54, .12, .3, .1 + kind * .02, .02], [.16, .58, .26, .4, .24, .18], [.2, .34, .24, .16, .36, .05]] : walk ? [[-.08, 1.35, -.1, .7, -.2, 0], [.02, 1.3, .06, .7, .04, 0], [.12, 1.2, .14, .6, .22, 0]] : [[-.15, 1.2, -.16, .6, -.21, 0], [-.05, 1.0, -.05, .5, -.08, 0], [.08, 1.1, .1, .6, .11, 0], [.17, 1.2, .19, .6, .24, 0]];
    lines(.055, 'rgba(0,0,0,.1)', fold); lines(.02, 'rgba(0,0,0,.14)', fold);
    lines(.026, lamp ? 'rgba(255,206,140,.07)' : 'rgba(170,190,235,.04)', fold.map((f) => f.map((v, i) => (i % 2 ? v : v - .03))));
    g.restore();
    if (pose !== 'seat') { // the sleeves
      const arm = (L, m) => { lines(.105, dark(robe, m), [L]); lines(.02, lamp ? 'rgba(255,200,130,.3)' : 'rgba(150,172,222,.2)', [L.map((v, i) => (i % 2 ? v + .03 : v - .03))]); };
      if (walk) arm(wide ? [-.05, 1.36, -.12, 1.1, -.3, .98] : [-.02, 1.36, .06, 1.1, .02, .92], 1.05); else { arm([-.24, 1.33, -.31, 1.1, -.27, .84], 1); arm([.24, 1.33, .31, 1.1, .27, .84], .7); }
      if (kind === 0 || kind === 4) lines(.03, 'rgba(14,8,8,.4)', [[-.2, 1.02, 0, .98, .2, 1.02]]);
    }
    if (!cloth) { // the nape under the turban, wrapped in its tail
      const n = new Path2D(); n.moveTo(hx - .095, hy); n.lineTo(hx + .095, hy); n.quadraticCurveTo(hx + .1, hy - .16, hx + .17, hy - .25); n.lineTo(hx - .17, hy - .25); n.quadraticCurveTo(hx - .1, hy - .16, hx - .095, hy);
      const q = g.createLinearGradient(0, hy, 0, hy - .25); q.addColorStop(0, dark(robe, .5)); q.addColorStop(.58, dark(robe, 1.15)); q.addColorStop(1, rgb(robe.map((v, i) => v * tint[i] * 1.2), 0)); g.fillStyle = q; g.fill(n);
    }
    paint(hd, wrap, cloth ? top - .45 : hy - .12, top, .035);
    g.save(); g.clip(hd);
    if (cloth) lines(.022, 'rgba(18,10,10,.55)', [[hx - .15, top - .125, hx, top - .1, hx + .15, top - .125]]);
    else lines(.012, 'rgba(0,0,0,.3)', [.045, 0, -.045].map((y) => [hx - .15, hy + y - .03, hx, hy + y + .035, hx + .15, hy + y - .01]));
    g.restore();
    return cv;
  }
  function nearKit(D) { // the sprites and the tiles, again only when the screen's density changes
    if (TILED === D) return; TILED = D;
    const spr = (stops) => { const c = mk(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, a, v]) => q.addColorStop(o, rgb(a, v))); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return c; };
    FIRE = spr([[0, [255, 206, 138], 1], [.25, [255, 150, 62], .5], [.6, [220, 92, 32], .12], [1, [200, 70, 20], 0]]);
    PALE = spr([[0, [255, 246, 222], 1], [.2, [255, 236, 196], .5], [.55, [240, 214, 160], .12], [1, [240, 214, 160], 0]]);
    const two = (pose, k, U) => [tile(pose, k, U * D, false), tile(pose, k, U * D, true)];
    TILES = { seat: [], stand: [], walk0: [], walk1: [], front: [two('front', 0, 190), two('front', 1, 190)] };
    for (let k = 0; k < 6; k++) { TILES.seat.push(two('seat', k, 250)); ['stand', 'walk0', 'walk1'].forEach((q) => TILES[q].push(two(q, k, 150))); }
  }
  const put = (g, pose, k, x, y, s, a, w, flip, up = 1) => {
    if (a <= .01) return; const [tw, th] = TS[pose], [sky, lamp] = TILES[pose][k];
    if (flip) { g.save(); g.translate(x * 2, 0); g.scale(-1, 1); }
    const X = x - tw * s / 2, Y = y - (th - .02) * s * up;
    g.globalAlpha = a; g.drawImage(sky, X, Y, tw * s, th * s * up);
    if (w > .01) { g.globalAlpha = a * w; g.drawImage(lamp, X, Y, tw * s, th * s * up); }
    g.globalAlpha = 1; if (flip) g.restore();
  };
  // how much of the lamps' light reaches a man in the courtyard
  const warmAt = (x, z) => { let k = 0; for (const lx of [-30, -18, -6, 6, 18, 30]) k += 1 / (1 + ((x - lx) ** 2 + (z - 73.6) ** 2) / 20); return k * 1.05 + .5 / (1 + (x * x + (z - 71) ** 2) / 16); };
  function nearMan(g, o, s, rise, go, ph, a, w) { // one pose gives way to the next, so nobody jumps
    const x = PX, y = PY, up = seg(rise, .3, .42), out = smooth(seg(go, 0, .02)), is = (k) => Math.min(1, 2 * k);
    if (up < 1) put(g, 'seat', o.k, x, y, s, a * is(1 - up), w, o.f, mix(1, 1.3, smooth(seg(rise, 0, .42))));
    if (up > 0 && out < 1) put(g, 'stand', o.k, x, y, s, a * is(up) * is(1 - out), w, o.f, mix(.62, 1, ease.out(seg(rise, .3, 1))));
    if (out > 0) { const st = .5 + .5 * Math.sin(ph * .8), b = y - Math.abs(Math.cos(ph * .8)) * .03 * s; put(g, 'walk0', o.k, x, b, s, a * is(out) * is(1 - st), w); put(g, 'walk1', o.k, x, b, s, a * is(out) * is(st), w); }
  }
  // a round of light lying flat at height y
  const pool = (g, img, x, y, z, r, a) => { if (a <= .01 || !pj(x, y, z + r * .8)) return; const y0 = PY; if (!pj(x, y, Math.max(EZ + .8, z - r * .8))) return; const y1 = PY; if (!pj(x, y, z)) return; const rx = r * PS, ry = Math.max(1, Math.abs(y1 - y0) / 1.6), my = (y0 + y1) / 2; g.globalAlpha = Math.min(1, a); g.drawImage(img, PX - rx, my - ry, rx * 2, ry * 2); g.globalAlpha = 1; };
  const halo = (g, img, x, y, r, a) => { g.globalAlpha = Math.min(1, a); g.drawImage(img, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };

  function nearSky(g, W, yH, t, starA, nk) { // the last of the night, and the first paleness in the east, to the left
    const h = Math.max(0, yH) + 2;
    g.fillStyle = '#dfe6f6';
    for (const [x, y, r, a] of NSTAR) { const Y = y * yH * .92; g.globalAlpha = nk * starA * a * (.7 + .3 * Math.sin(t * 1.4 + x * 90)) * c01(1.25 - y); g.beginPath(); g.arc(x * W, Y, r, 0, TAU); g.fill(); }
    g.globalAlpha = nk * c01(starA * 2);
    pj(0, ROOF + .7, ZH); const y0 = Math.min(PY + 30, yH), q = g.createRadialGradient(W * -.05, y0, 0, W * -.05, y0, W * .72);
    q.addColorStop(0, 'rgba(176,176,204,.62)'); q.addColorStop(.3, 'rgba(122,132,180,.36)'); q.addColorStop(.65, 'rgba(70,84,140,.13)'); q.addColorStop(1, 'rgba(50,64,120,0)');
    g.fillStyle = q; g.fillRect(0, 0, W, h); g.globalAlpha = 1;
  }

  function nearCourt(g, W, H, amb, lampI, people, nk) { // the packed earth of the courtyard, the light on it, the shadows
    if (!poly(g, [[-WX, 0, 0], [WX, 0, 0], [WX, 0, ZH], [-WX, 0, ZH]])) return;
    g.save(); g.clip(); g.globalAlpha = nk;
    pj(0, 0, ZH); const y0 = PY; let q = g.createLinearGradient(0, y0, 0, Math.max(H, y0 + 1));
    const E = [.6, .5, .4]; q.addColorStop(0, lit(E, amb, .1)); q.addColorStop(.4, lit(E, amb.map((v) => v * .9), .02)); q.addColorStop(1, lit(E, amb.map((v) => v * .62), 0));
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    const near = nk * c01(1.6 - EY / 14);
    for (const [x, z, r, k] of WORN) pool(g, k < .5 ? DUST : SMOKE, x, 0, z, r, .1 * near * (k < .5 ? 1 : .6));
    g.lineCap = 'round';
    if (near > 0) [0, 1].forEach((l) => { // pebbles and scuffs: a dark foot, a lit crown
      g.globalAlpha = near; g.strokeStyle = l ? 'rgba(200,170,140,.13)' : 'rgba(6,6,14,.4)'; g.lineWidth = l ? 1 : 1.5; g.beginPath();
      for (const [x, z, r] of MARK) { if (!pj(x, 0, z)) continue; const w = r * PS; if (w < .7) continue; const y = PY - l * 1.6; g.moveTo(PX - w / 2, y); g.lineTo(PX + w / 2, y); } g.stroke();
    });
    g.globalCompositeOperation = 'lighter';
    for (const x of [-30, -18, -6, 6, 18, 30]) { pool(g, WARM, x, 0, 69.3, 9, .6 * lampI * nk); pool(g, WARM, x * .97, 0, 63, 14, .2 * lampI * nk); }
    pool(g, PALE, 0, 0, 69.4, 4.6, .34 * lampI * nk);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = nk * c01(1.55 - EY / 14);
    // the front columns stand between the lamps and the courtyard, and stripe it
    pj(0, 0, Math.max(58.5, EZ + 1)); const y1 = Math.max(y0 + 2, Math.min(PY, H * 1.4)); q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(9,9,20,${(.24 * lampI ** 2).toFixed(3)})`); q.addColorStop(.35, `rgba(9,9,20,${(.13 * lampI ** 2).toFixed(3)})`); q.addColorStop(1, 'rgba(9,9,20,0)'); g.fillStyle = q;
    for (const x of COLX) { const lx = Math.sign(x) * [6, 6, 18, 18, 30, 30, 30][Math.round((Math.abs(x) - 3) / 6)], d = (x - lx) / 3, e = 12; for (const w of [.3, .7, 1.1, 1.6]) if (poly(g, [[x - .3, 0, ZH], [x + .3, 0, ZH], [x + w + d * e, 0, ZH - e], [x - w + d * e, 0, ZH - e]])) g.fill(); }
    // every man's shadow, thrown towards us by the lamps: one path, so shadows that cross do not stack
    g.globalAlpha = nk; g.beginPath();
    for (const { o, x, z, a, rise } of people) {
      if (a < .5) continue; const dx = x * .3, dz = z - 74.5, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, L = Math.min(3.4, l * mix(.2, .42, rise)) * o.hs, w = mix(.43, .3, rise), P = [];
      for (const [u, v] of [[-.18, -.7], [-.05, -1], [.3, -.9], [1, -.55], [1.1, 0], [1, .55], [.3, .9], [-.05, 1], [-.18, .7]]) if (pj(x + ux * u * L - uz * v * w, 0, z + uz * u * L + ux * v * w)) P.push(PX, PY);
      if (P.length === 18) { g.moveTo(P[0], P[1]); for (let i = 2; i < 18; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); }
    }
    g.fillStyle = 'rgba(7,7,16,.58)'; g.fill();
    g.restore();
  }

  function nearHall(g, W, H, t, amb, lampI, him) {
    const cool = (z) => .22 + .78 * Math.exp(-(z - ZH) / 12), at = (z, k = 1) => amb.map((v) => v * cool(z) * k), add = (on) => { g.globalCompositeOperation = on ? 'lighter' : 'source-over'; };
    const band = (z, y, K, alb, a, m = 1) => { pj(-WX, y, z); const x0 = PX; pj(WX, y, z); const q = g.createLinearGradient(x0, 0, PX, 0); SX.forEach((x, i) => q.addColorStop(i / 30, lit(alb, a, K[i] * lampI * m))); return q; };
    const fk = (L) => lampI * (.88 + .12 * Math.sin(t * 7 + L.ph) * Math.sin(t * 3.1 + L.ph * 2));
    const under = EY < CEIL; let q;
    // the qibla wall, the mihrab, the ceiling of palm beams, the mats
    if (poly(g, [[-WX, 0, ZQ], [WX, 0, ZQ], [WX, CEIL, ZQ], [-WX, CEIL, ZQ]])) {
      g.fillStyle = band(ZQ, 2.6, WALLK, [.66, .55, .43], at(ZQ), 1.25); g.fill();
      pj(0, 0, ZQ); const by = PY; pj(0, CEIL, ZQ); q = g.createLinearGradient(0, PY, 0, by); q.addColorStop(0, 'rgba(8,6,10,.72)'); q.addColorStop(.45, 'rgba(8,6,10,.1)'); q.addColorStop(1, 'rgba(8,6,10,.55)'); g.fillStyle = q; g.fill();
    }
    if (pj(0, 0, ZQ)) {
      const s = PS, x = PX, y = PY, arch = (o) => { g.beginPath(); g.moveTo(x - (1.15 + o) * s, y); g.lineTo(x - (1.15 + o) * s, y - 2.7 * s); g.arc(x, y - 2.7 * s, (1.15 + o) * s, Math.PI, 0); g.lineTo(x + (1.15 + o) * s, y); g.closePath(); };
      arch(.2); g.fillStyle = lit([.8, .68, .5], at(ZQ), .7 * lampI); g.fill(); arch(0);
      q = g.createLinearGradient(x - 1.15 * s, 0, x + 1.15 * s, 0); q.addColorStop(0, lit([.5, .42, .34], at(ZQ), .4 * lampI)); q.addColorStop(1, lit([.5, .42, .34], at(ZQ), .08 * lampI)); g.fillStyle = q; g.fill();
    }
    if (poly(g, [[-WX, 0, ZH], [WX, 0, ZH], [WX, 0, ZQ], [-WX, 0, ZQ]])) {
      pj(0, 0, ZQ); const fy = PY; pj(0, 0, ZH); q = g.createLinearGradient(0, fy, 0, PY); q.addColorStop(0, lit([.42, .26, .18], at(ZQ), .2 * lampI)); q.addColorStop(1, lit([.42, .28, .2], at(ZH), .12 * lampI)); g.fillStyle = q; g.fill();
      g.strokeStyle = 'rgba(8,5,8,.3)'; g.lineWidth = 1; g.beginPath(); for (let z = ZH + 1.4; z < ZQ; z += 1.4) { pj(-WX, 0, z); g.moveTo(PX, PY); pj(WX, 0, z); g.lineTo(PX, PY); } g.stroke();
    }
    if (under && poly(g, [[-WX, CEIL, ZH - .4], [WX, CEIL, ZH - .4], [WX, CEIL, ZQ], [-WX, CEIL, ZQ]])) {
      g.fillStyle = lit([.3, .2, .13], at(ZQ), .16 * lampI); g.fill();
      g.strokeStyle = `rgba(190,116,58,${(.2 * lampI).toFixed(3)})`; g.lineWidth = 1.4; g.beginPath(); for (let x = -WX + .7; x < WX; x += 1.4) { pj(x, CEIL, ZH - .4); g.moveTo(PX, PY); pj(x, CEIL, ZQ); g.lineTo(PX, PY); } g.stroke();
    }
    add(true);
    for (const L of LAMPS) { const f = fk(L); pool(g, WARM, L.x, 0, L.z, 4.6, .6 * f); if (under) pool(g, WARM, L.x, CEIL, L.z, 4, .16 * f); }
    pool(g, PALE, 0, 0, 72.6, 4, .4 * lampI);
    add(false);
    ROWS.forEach((z, ri) => {
      LAMPS.forEach((L) => { if (L.z > z && L.z < (ROWS[ri - 1] ?? 200)) lamp(L); });
      if (ri === 4) pulpit();
      row(z, ri);
    });
    front();

    function lamp(L) { // a small glass bowl on three chains
      if (!pj(L.x, 5.1, L.z) || PX < -4 * PS || PX > W + 4 * PS) return; const s = PS, x = PX, y = PY, f = fk(L);
      g.strokeStyle = 'rgba(96,66,40,.75)'; g.lineWidth = Math.max(.5, .018 * s); g.beginPath(); g.moveTo(x, y - 1.9 * s); g.lineTo(x, y - .62 * s); [-.17, 0, .17].forEach((d) => { g.moveTo(x, y - .62 * s); g.lineTo(x + d * s, y - .02 * s); }); g.stroke();
      g.fillStyle = '#5c4022'; g.beginPath(); g.ellipse(x, y, .19 * s, .13 * s, 0, 0, Math.PI); g.fill(); g.fillStyle = 'rgba(255,206,136,.9)'; g.fillRect(x - .19 * s, y - .02 * s, .38 * s, Math.max(.7, .03 * s));
      add(true); halo(g, WARM, x, y, 4.4 * s, .13 * f); halo(g, FIRE, x, y - .08 * s, 1.25 * s, .8 * f); halo(g, PALE, x, y - .1 * s, .24 * s, f); add(false);
    }
    function row(z, ri) {
      pj(0, 0, z); const yb = PY; pj(0, COLH, z); const yt = PY, v = g.createLinearGradient(0, yt, 0, yb), a = at(z), side = at(z, .55);
      v.addColorStop(0, 'rgba(8,6,12,.55)'); v.addColorStop(.16, 'rgba(8,6,12,.05)'); v.addColorStop(.55, 'rgba(8,6,12,.1)'); v.addColorStop(1, 'rgba(8,6,12,.62)');
      if (under && poly(g, [[-WX, COLH, z - .25], [WX, COLH, z - .25], [WX, CEIL, z - .25], [-WX, CEIL, z - .25]])) { // the beam on the column heads
        g.fillStyle = band(z - .25, 6.7, BEAMK[ri], [.42, .3, .2], a); g.fill(); pj(0, CEIL, z - .25); const t0 = PY; pj(0, COLH, z - .25); q = g.createLinearGradient(0, t0, 0, PY); q.addColorStop(0, 'rgba(8,5,8,.55)'); q.addColorStop(.8, 'rgba(8,5,8,0)'); g.fillStyle = q; g.fill();
        pj(-WX, COLH, z - .25); const x0 = PX, y0 = PY; pj(WX, COLH, z - .25); g.strokeStyle = `rgba(255,176,100,${(.3 * lampI).toFixed(3)})`; g.lineWidth = Math.max(1, .03 * PS); g.beginPath(); g.moveTo(x0, y0); g.lineTo(PX, PY); g.stroke();
      }
      COLX.forEach((x, ci) => {
        if (!pj(x, 0, z)) return; const s = PS, w = CR * s, X = PX, y1 = PY; if (X < -3 * w || X > W + 3 * w) return; pj(x, COLH, z); const y0 = PY, [kl, km, kr] = COLK[ri][ci];
        const L = lit(MARBLE, side, kl * lampI), M = lit(MARBLE, a, km * lampI), Rr = lit(MARBLE, side, kr * lampI);
        g.fillStyle = 'rgba(6,5,10,.42)'; g.beginPath(); g.ellipse(X, y1, w * 2.4, Math.max(1, w * .42), 0, 0, TAU); g.fill();
        q = g.createLinearGradient(X - w, 0, X + w, 0); q.addColorStop(0, L); q.addColorStop(.14, L); q.addColorStop(.5, M); q.addColorStop(.88, Rr); q.addColorStop(1, Rr); g.fillStyle = q;
        g.fillRect(X - w, y0, w * 2, y1 - y0); g.fillRect(X - w * 1.5, y1 - .24 * s, w * 3, .24 * s); g.fillRect(X - w * 1.25, y1 - .36 * s, w * 2.5, .12 * s); g.fillRect(X - w * 1.6, y0, w * 3.2, .18 * s);
        g.beginPath(); g.moveTo(X - w * 1.5, y0 + .18 * s); g.lineTo(X + w * 1.5, y0 + .18 * s); g.quadraticCurveTo(X + w * 1.05, y0 + .34 * s, X + w, y0 + .6 * s); g.lineTo(X - w, y0 + .6 * s); g.quadraticCurveTo(X - w * 1.05, y0 + .34 * s, X - w * 1.5, y0 + .18 * s); g.fill();
        g.fillStyle = v; g.fillRect(X - w * 1.6, y0, w * 3.2, .18 * s); g.fillRect(X - w, y0 + .18 * s, w * 2, y1 - y0 - .18 * s);
        if (s < 14) return; g.fillStyle = 'rgba(10,7,12,.3)'; const j = Math.max(.8, .022 * s); g.fillRect(X - w * 1.5, y0 + .18 * s, w * 3, j); g.fillRect(X - w, y0 + .6 * s, w * 2, j); g.globalAlpha = .5; [1.7, 3.3, 4.8].forEach((y) => g.fillRect(X - w, y1 - y * s, w * 2, j)); g.globalAlpha = 1; g.fillRect(X - w * 1.5, y1 - .24 * s, w * 3, j);
      });
    }
    function pulpit() { // plain wood: three steps, rails and posts; Ammar and Qays on its two sides, and him
      const [mx, mz] = MB, w = .58, WOOD = [.5, .32, .18], a = at(71), quad = (P, c) => { if (poly(g, P)) { g.fillStyle = c; g.fill(); } };
      quad([[mx - 1.5, 0, mz - 3], [mx + 1.5, 0, mz - 3], [mx + .8, 0, mz + .4], [mx - .8, 0, mz + .4]], 'rgba(8,6,12,.2)');
      COMP.forEach(([x, z], i) => { if (!pj(x, 0, z)) return; const s = PS * (i ? 1.02 : .97); g.fillStyle = 'rgba(6,5,10,.5)'; g.beginPath(); g.ellipse(PX, PY, .42 * s, .07 * s, 0, 0, TAU); g.fill(); put(g, 'front', i, PX, PY, s, 1, .82 * lampI, i === 1); });
      if (pj(mx, MBH + 1.2, mz)) { add(true); halo(g, PALE, PX, PY, 2.6 * PS, .46 * lampI); add(false); }
      for (let k = 2; k >= 0; k--) {
        const y0 = MBH * k / 3, y1 = MBH * (k + 1) / 3, z0 = mz - 1.5 + k * .5, l = (.42 + .2 * k) * lampI;
        if (EY > y1) quad([[mx - w, y1, z0], [mx + w, y1, z0], [mx + w, y1, z0 + .5], [mx - w, y1, z0 + .5]], lit(WOOD, a, l * 1.9));
        if (poly(g, [[mx - w, y0, z0], [mx + w, y0, z0], [mx + w, y1, z0], [mx - w, y1, z0]])) { pj(mx, y1, z0); const t0 = PY; pj(mx, y0, z0); q = g.createLinearGradient(0, t0, 0, PY); q.addColorStop(0, lit(WOOD, a, l)); q.addColorStop(1, lit(WOOD, a, l * .42)); g.fillStyle = q; g.fill(); }
        pj(mx - w, y1, z0); const x0 = PX, yy = PY; pj(mx + w, y1, z0); g.fillStyle = `rgba(255,206,136,${((.4 + .15 * k) * lampI).toFixed(3)})`; g.fillRect(x0, yy, PX - x0, Math.max(1, .03 * PS));
        g.strokeStyle = 'rgba(20,10,8,.4)'; g.lineWidth = Math.max(.6, .012 * PS); g.beginPath(); [-.3, 0, .3].forEach((d) => { pj(mx + d, y1 - .03, z0); g.moveTo(PX, PY); pj(mx + d, y0, z0); g.lineTo(PX, PY); }); g.stroke();
      }
      him(g);
      [-1, 1].forEach((d) => {
        const x = mx + d * (w + .03), zf = mz - 1.5;
        quad([[x, 0, zf], [x, .85, zf], [x, MBH + .75, mz + .2], [x, MBH - .1, mz + .2]], lit(WOOD, a.map((v) => v * .5), .26 * lampI));
        if (!pj(x, .88, zf)) return; const x0 = PX, y0 = PY, s = PS; pj(x, MBH + .78, mz + .2); g.strokeStyle = `rgba(236,170,98,${(.8 * lampI).toFixed(3)})`; g.lineWidth = Math.max(1, .045 * s); g.beginPath(); g.moveTo(x0, y0); g.lineTo(PX, PY); g.stroke();
        q = g.createLinearGradient(x0 - .07 * s, 0, x0 + .07 * s, 0); q.addColorStop(d < 0 ? 0 : 1, lit(WOOD, a, 1.2 * lampI)); q.addColorStop(d < 0 ? 1 : 0, lit(WOOD, a, .2 * lampI)); g.fillStyle = q; pj(x, 0, zf); g.fillRect(x0 - .065 * s, y0 - .12 * s, .13 * s, PY - y0 + .12 * s);
        g.fillStyle = lit(WOOD, a, 1.5 * lampI); g.beginPath(); g.arc(x0, y0 - .17 * s, .09 * s, 0, TAU); g.fill();
      });
    }
    function front() { // the eave over the front columns, the brick face of the roof, its merlons against the sky
      const zf = ZH - .4;
      if (EY < COLH && poly(g, [[-WX, COLH - .05, zf], [WX, COLH - .05, zf], [WX, COLH - .05, ZH + .6], [-WX, COLH - .05, ZH + .6]])) { g.fillStyle = band(ZH, COLH, EAVEK, [.42, .3, .2], at(ZH, .4), .9); g.fill(); pj(0, COLH, zf); const t0 = PY; pj(0, COLH, ZH + .6); q = g.createLinearGradient(0, t0, 0, PY); q.addColorStop(0, 'rgba(8,5,8,.6)'); q.addColorStop(1, 'rgba(8,5,8,0)'); g.fillStyle = q; g.fill(); }
      if (EY > ROOF && poly(g, [[-WX, ROOF, zf], [WX, ROOF, zf], [WX, ROOF, ZQ], [-WX, ROOF, ZQ]])) { // the roof from above: beaten clay over the beams, paler toward the east
        pj(-WX, ROOF, 85); const x0 = PX; pj(WX, ROOF, 85); q = g.createLinearGradient(x0, 0, PX, 0); [1.35, 1.1, .95].forEach((k, i) => q.addColorStop(i / 2, lit([.68, .57, .45], amb.map((v) => v * k), 0))); g.fillStyle = q; g.fill();
        g.lineWidth = Math.max(1, .5 * PS); [['rgba(8,8,18,.1)', 0], ['rgba(255,214,180,.045)', .7]].forEach(([c, o]) => { g.strokeStyle = c; g.beginPath(); for (let x = -42; x <= 42; x += 6) { pj(x + o, ROOF, zf); g.moveTo(PX, PY); pj(x + o, ROOF, ZQ); g.lineTo(PX, PY); } g.stroke(); });
        if (poly(g, [[-WX, ROOF, zf], [WX, ROOF, zf], [WX, ROOF, zf + 1.6], [-WX, ROOF, zf + 1.6]])) { g.fillStyle = 'rgba(8,8,18,.22)'; g.fill(); }
      }
      pj(-26, ROOF, zf); const xa = PX; pj(30, ROOF, zf); q = g.createLinearGradient(xa, 0, PX, 0); [1.75, 1.3, 1, .82, .7].forEach((k, i) => q.addColorStop(i / 4, lit(BRICK, amb.map((v) => v * k), 0)));
      g.fillStyle = q; if (poly(g, [[-WX, COLH - .05, zf], [WX, COLH - .05, zf], [WX, ROOF, zf], [-WX, ROOF, zf]])) g.fill();
      const M = []; for (let x = -WX + .4; x < WX - .5; x += 2.2) { if (!pj(x, ROOF, zf) || PX > W || PX < -1.2 * PS) continue; M.push(x); if (poly(g, [[x, ROOF - .01, zf], [x + 1.1, ROOF - .01, zf], [x + 1.1, ROOF + .55, zf], [x + .55, ROOF + .75, zf], [x, ROOF + .55, zf]])) g.fill(); }
      pj(0, COLH - .05, zf); const yb = PY, s = PS; pj(0, COLH + .6, zf); const e = g.createLinearGradient(0, yb, 0, PY); e.addColorStop(0, `rgba(255,146,70,${(.34 * lampI).toFixed(3)})`); e.addColorStop(1, 'rgba(255,146,70,0)');
      add(true); if (poly(g, [[-WX, COLH - .05, zf], [WX, COLH - .05, zf], [WX, COLH + .6, zf], [-WX, COLH + .6, zf]])) { g.fillStyle = e; g.fill(); } add(false);
      const run = (y, col, lw) => { pj(-WX, y, zf); const x0 = PX, y0 = PY; pj(WX, y, zf); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(PX, PY); g.stroke(); };
      if (s > 22) { // the courses of brick, and a saw-tooth band
        g.globalAlpha = c01((s - 22) / 20); g.strokeStyle = 'rgba(6,6,16,.26)'; g.lineWidth = Math.max(.6, .014 * s); g.beginPath();
        const x0 = EX - CX / s - 2, x1 = EX + (W - CX) / s + 2, line = (a, b, c, d) => { pj(a, b, zf); g.moveTo(PX, PY); pj(c, d, zf); g.lineTo(PX, PY); };
        [6.46, 6.58, 7.02, 7.14, 7.26].forEach((y, i) => { line(x0, y, x1, y); for (let x = Math.floor(x0 / .44) * .44 + (i & 1) * .22; x < x1; x += .44) line(x, y, x, Math.min(ROOF, y + .12)); });
        M.forEach((x) => [.14, .28, .42].forEach((y, i) => { line(x, ROOF + y, x + 1.1, ROOF + y); for (let u = .22 + (i & 1) * .22; u < 1.1; u += .44) line(x + u, ROOF + y, x + u, ROOF + y + .14); }));
        g.stroke(); g.fillStyle = 'rgba(6,6,16,.34)'; g.beginPath();
        for (let x = Math.floor(x0 / .3) * .3; x < x1; x += .3) { pj(x, 6.74, zf); g.moveTo(PX, PY); pj(x + .15, 6.92, zf); g.lineTo(PX, PY); pj(x + .3, 6.74, zf); g.lineTo(PX, PY); } g.fill(); g.globalAlpha = 1;
      }
      run(6.94, 'rgba(150,166,214,.2)', Math.max(1, .03 * s)); run(6.7, 'rgba(6,6,14,.4)', Math.max(1, .035 * s)); run(COLH - .04, `rgba(255,178,104,${(.55 * lampI).toFixed(3)})`, Math.max(1, .035 * s));
      g.strokeStyle = 'rgba(168,184,226,.28)'; g.lineWidth = Math.max(1, .035 * s); g.beginPath(); // the paling sky along their edges
      M.forEach((x) => { pj(x, ROOF, zf); g.moveTo(PX, PY); pj(x, ROOF + .55, zf); g.lineTo(PX, PY); pj(x + .55, ROOF + .75, zf); g.lineTo(PX, PY); pj(x + 1.1, ROOF + .55, zf); g.lineTo(PX, PY); pj(x + 1.1, ROOF, zf); g.moveTo(PX, PY); pj(x + 2.2, ROOF, zf); g.lineTo(PX, PY); }); g.stroke();
    }
  }

  // light over Kufa: sky top, middle, horizon; ambient; sun elevation; lamps; stars
  const KL = [
    [-.05, [8, 12, 28], [26, 34, 62], [78, 70, 92], [.16, .18, .3], -.11, 1, .85],
    [.14, [12, 18, 40], [40, 50, 86], [150, 108, 104], [.2, .22, .34], -.07, .95, .55],
    [.3, [26, 40, 72], [92, 100, 130], [232, 160, 116], [.32, .32, .42], -.025, .6, .12],
    [.42, [42, 66, 104], [128, 142, 164], [252, 204, 150], [.44, .44, .5], .02, .25, 0],
    [.56, [52, 82, 122], [146, 162, 180], [250, 222, 178], [.54, .54, .58], .07, .08, 0],
  ];
  const SUND = [-.42, 0, .9]; // the sunrise lies south-east: ahead and to the left

  function kufa(g, W, H, p, t, wide) {
    const [top, mid, hor, amb, elev, lampI, starA] = keyAt(KL, p);
    // camera keys: p, x, height, z, pitch, yaw, focal, centre x, centre y
    const C = wide
      ? [[-.05, 0, 1.75, 58.4, -.07, 0, 1.02, .37, .62], [.17, 0, 1.75, 59.4, -.075, 0, 1.06, .37, .62], [.25, -3, 11, 44, .1, -.03, 1, .39, .6], [.33, -16, 34, 4, .17, -.08, 1, .42, .55], [.4, -60, 78, -70, .2, -.1, 1, .44, .53], [.46, -112, 62, 170, .17, -.12, 1, .45, .52], [.51, -140, 44, 380, .12, -.15, 1, .46, .52], [.58, -150, 40, 470, .11, -.16, 1, .46, .52]]
      : [[-.05, 0, 1.75, 57.2, -.12, 0, 1.0, .5, .68], [.17, 0, 1.75, 58.2, -.12, 0, 1.03, .5, .68], [.25, -3, 11, 42, .06, -.03, 1, .5, .66], [.33, -16, 36, 0, .14, -.1, 1, .5, .62], [.4, -60, 85, -80, .18, -.12, 1, .5, .6], [.46, -112, 66, 160, .16, -.14, 1, .5, .6], [.51, -140, 46, 370, .12, -.16, 1, .5, .6], [.58, -150, 42, 460, .11, -.17, 1, .5, .6]];
    const [ex, ey, ez, pit, yaw, fm, cx, cy] = spline(C, p);
    setCam(ex, ey, ez, pit, yaw);
    F = (wide ? Math.min(H * 1.06, W * .9) : Math.min(H * .95, W * 1.9)) * fm; CX = W * cx; CY = H * cy;
    const yH = CY - F * Math.tan(pit), sunI = smooth(c01((elev + .025) / .07)), sd = [SUND[0], Math.sin(elev), SUND[2]], sun = sunAt(sd);
    const haze = mixc(mid, hor, .55), sunC = mixc([255, 150, 96], [255, 226, 176], c01(elev / .07));
    const fogOf = (zc) => Math.min(.94, 1 - Math.exp(-zc / 1500));
    const nk = 1 - smooth(seg(p, .262, .35)), D = g.canvas.width / W; // the weight of the close painting
    if (nk > 0) nearKit(D);

    // ---------- sky ----------
    let q = g.createLinearGradient(0, Math.min(0, yH - H), 0, yH);
    q.addColorStop(0, rgb(top)); q.addColorStop(.6, rgb(mid)); q.addColorStop(.92, rgb(mixc(mid, hor, .75))); q.addColorStop(1, rgb(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, Math.max(0, yH) + 2);
    if (starA > 0) for (const s of KSTARS) { g.fillStyle = `rgba(236,236,244,${(s.a * starA * (.75 + .25 * Math.sin(t * 1.7 + s.x * 40))).toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * yH * .85, s.r, 0, TAU); g.fill(); }
    if (sun) {
      g.globalCompositeOperation = 'lighter';
      const gr = .35 + .65 * c01((elev + .12) / .14);
      q = g.createRadialGradient(sun[0], Math.max(sun[1], yH - 4), 0, sun[0], Math.max(sun[1], yH - 4), W * .55);
      q.addColorStop(0, rgb(sunC, .55 * gr)); q.addColorStop(.06, rgb(sunC, .34 * gr)); q.addColorStop(.18, rgb(sunC, .16 * gr)); q.addColorStop(.45, rgb(sunC, .05 * gr)); q.addColorStop(1, rgb(sunC, 0));
      g.fillStyle = q; g.fillRect(0, 0, W, Math.max(0, yH) + 2);
      g.globalCompositeOperation = 'source-over';
    }
    for (const c of KCLOUD) { // stratus lit from below by the coming sun
      const cx2 = c.x * W, cy2 = yH - (1 - c.y) * Math.min(yH, H * .5), near = sun ? Math.exp(-Math.abs(cx2 - sun[0]) / (W * .4)) : 0;
      if (cy2 < -40) continue;
      g.save(); g.translate(cx2, cy2); g.scale(c.rx * W, c.ry * H);
      q = g.createRadialGradient(0, .3, 0, 0, 0, 1);
      q.addColorStop(0, rgb(mixc(mixc([70, 64, 96], [246, 178, 140], c01(elev + .12) * 4 * .3 + near * .5), [255, 232, 200], near * sunI * .5), c.a)); q.addColorStop(1, rgb(mid, 0));
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    if (sun && elev > -.012) { const sr = Math.max(6, F * .009); q = g.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], sr); q.addColorStop(0, '#fff6e2'); q.addColorStop(.8, rgb(sunC)); q.addColorStop(1, rgb(sunC, 0)); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(sun[0], sun[1], sr, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; }

    if (nk > 0) nearSky(g, W, yH, t, starA, nk);

    // ---------- the land below the horizon ----------
    const gNear = mixc([46, 38, 34], [116, 94, 70], sunI * .8 + c01(p * 2) * .2), gFar = mixc(haze, gNear, .35);
    q = g.createLinearGradient(0, yH, 0, H);
    q.addColorStop(0, rgb(mixc(haze, hor, .3))); q.addColorStop(.12, rgb(gFar)); q.addColorStop(1, rgb(gNear));
    g.fillStyle = q; g.fillRect(0, yH, W, H - yH);
    // Dhu Qar: the camp's tents and smokes far down the road, drawn large enough to read at this distance
    const camp = seg(p, .3, .44);
    if (camp > 0 && pj(CAMP[0], 0, CAMP[1])) {
      const s0 = PS * 5, col = rgb(mixc(mixc([60, 48, 40], haze, .55), [255, 214, 160], .12), camp);
      for (const o of TENTS) { if (!pj(o.x, 0, o.z)) continue; const w = 4.5 * o.w * s0, h = 3 * o.w * s0; g.fillStyle = col; g.beginPath(); g.moveTo(PX - w / 2, PY); g.lineTo(PX, PY - h); g.lineTo(PX + w / 2, PY); g.closePath(); g.fill(); }
      for (const o of KSMOKE) { if (!pj(o.x, 0, o.z)) continue; for (let i = 0; i < 12; i++) { const u = (i / 12 + t * .015 + o.ph) % 1, rr = (8 + u * 40) * s0; g.globalAlpha = camp * .24 * (1 - u) * c01(u * 6); g.drawImage(DUST, PX + (u * u * 140 + Math.sin(u * 5 + o.ph) * 6) * s0 - rr, PY - u * 120 * s0 - rr, rr * 2, rr * 2); } }
      g.globalAlpha = 1;
    }
    if (EY > 12) { // fields along the road and the river: winter green and ploughed earth
      g.globalAlpha = .3 * c01((EY - 12) / 30);
      for (const o of FIELDS) if (poly(g, o.pts)) { g.fillStyle = rgb(mixc(mixc(o.c, [255, 220, 170], sunI * .12), haze, fogOf(depth(o.pts[0][0], 0, o.pts[0][2])) * .9)); g.fill(); }
      g.globalAlpha = 1;
    }
    // the Euphrates: a long strip with its sheen toward the sun
    if (EY > 12) {
      const L = [], Rr = [];
      RIV.forEach(([x, z], i) => { const b = RIV[Math.min(RIV.length - 1, i + 1)], a = RIV[Math.max(0, i - 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), w = 70 + z * .006; L.push([x - dz / l * w, 0, z + dx / l * w]); Rr.push([x + dz / l * w, 0, z - dx / l * w]); });
      if (poly(g, [...L, ...Rr.reverse()])) {
        q = g.createLinearGradient(0, yH, 0, H);
        q.addColorStop(0, rgb(mixc(hor, [255, 236, 210], .3 * sunI))); q.addColorStop(.25, rgb(mixc(haze, [90, 104, 120], .4))); q.addColorStop(1, rgb(mixc([30, 38, 50], [70, 86, 100], sunI)));
        g.fillStyle = q; g.globalAlpha = c01((EY - 12) / 20); g.fill(); g.globalAlpha = 1;
      }
    }
    if (EY > 12 && sun && sunI > 0) { // the sun's path on the water
      g.globalCompositeOperation = 'lighter'; g.lineWidth = 1;
      for (const [x, z, l, ph] of RGL) { if (!pj(x, 0, z)) continue; const near = Math.exp(-(((PX - sun[0]) / (W * .12)) ** 2)); if (near < .05) continue; const L = l * PS * (.6 + .4 * Math.sin(t * 1.3 + ph)); g.strokeStyle = rgb([255, 236, 200], (.4 * near * sunI * (.5 + .5 * Math.sin(t * 2.1 + ph * 3))).toFixed(3)); g.beginPath(); g.moveTo(PX - L / 2, PY); g.lineTo(PX + L / 2, PY); g.stroke(); }
      g.globalCompositeOperation = 'source-over';
    }
    // the road south-east, trodden pale
    if (EY > 8) {
      const L = [], Rr = [];
      for (let i = 2; i < PATH.length; i++) { const [x, z] = PATH[i], b = PATH[Math.min(PATH.length - 1, i + 1)], a = PATH[i - 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, w = 7 + z * .002; L.push([x - dz / l * w, 0, z + dx / l * w]); Rr.push([x + dz / l * w, 0, z - dx / l * w]); }
      if (poly(g, [...L, ...Rr.reverse()])) { g.fillStyle = rgb(mixc(mixc(gNear, [200, 176, 140], .35), haze, .3), .55 * c01((EY - 8) / 20)); g.fill(); }
    }
    // the courtyard floor
    if (poly(g, [[-WX, 0, 0], [WX, 0, 0], [WX, 0, ZH], [-WX, 0, ZH]])) {
      q = g.createLinearGradient(0, yH, 0, H); q.addColorStop(0, rgb(mixc([120, 104, 90], hor, .25))); q.addColorStop(1, rgb(mixc([58, 52, 54], [168, 146, 112], sunI * .7 + c01(p * 3) * .15)));
      g.fillStyle = q; g.fill();
    }
    st_pat(g); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .05; g.fillStyle = PAT; g.fillRect(0, yH, W, H - yH); g.restore();
    if (lampI > .05 && pj(0, 0, ZH)) { // lamplight spilling from the hall onto the courtyard
      const r = 26 * PS; q = g.createRadialGradient(PX, PY, 0, PX, PY, r); q.addColorStop(0, `rgba(255,170,90,${(.3 * lampI).toFixed(3)})`); q.addColorStop(1, 'rgba(255,170,90,0)');
      g.save(); g.translate(PX, PY); g.scale(1, .35); g.translate(-PX, -PY); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(PX - r, PY - r, r * 2, r * 2); g.restore();
    }

    // where each of the people is now: seated, rising, walking to the gate
    const people = CROWD.map((o) => {
      const go = ease.io(seg(p, .19 + o.d * .09, .33 + o.d * .09)), rise = seg(p, .15 + o.d * .07, .19 + o.d * .07), sway = Math.sin(t * .7 + o.ph) * .05 * (1 - rise);
      return { o, go, rise, x: mix(o.x + sway, GATE[0] + 1.5, go), z: mix(o.z, o.gz, go), a: 1 - seg(go, .85, 1) };
    }).filter((m) => m.go < 1);
    if (nk > 0) nearCourt(g, W, H, amb, lampI, people, nk);

    // ---------- items, far to near ----------
    const items = [];
    // faces by hand: tops take the grazing sun, east faces the full low sun, faces away from it the cool sky
    const FK = { top: [1.1, .5, [1, 1, 1]], e: [.8, 1.25, [1, 1, 1]], s: [.85, .8, [1, 1, 1]], n: [.62, 0, [.86, .92, 1.16]], w: [.56, 0, [.84, .9, 1.18]] };
    const glowE = .16 * c01(p * 3) * (1 - sunI);
    const face = (alb, k, zc) => { const [ka, ks, tint] = FK[k], e = k === 'e' ? glowE : 0; return rgb(mixc([0, 1, 2].map((i) => alb[i] * 255 * (amb[i] * ka * tint[i] + ks * sunI * sunC[i] / 255 + e * [1, .7, .45][i])), haze, fogOf(zc))); };
    const town = EY > 6.5; // the houses are still hidden behind the roof at this height, so none of them pops in
    for (const b of KB) {
      if (!b.m && !town) continue;
      const cx3 = (b.x0 + b.x1) / 2, cz3 = (b.z0 + b.z1) / 2, zc = depth(cx3, b.y1 / 2, cz3);
      if (zc < -30 || zc > 4000) continue;
      items.push([zc, () => {
        const { x0, x1, y0, y1, z0, z1, alb } = b;
        if (EY > y1 && poly(g, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])) {
          g.fillStyle = face(alb, 'top', zc); g.fill();
          if (b.court && poly(g, [[x0 + 3, y1, z0 + 3], [x1 - 3, y1, z0 + 3], [x1 - 3, y1, z1 - 3], [x0 + 3, y1, z1 - 3]])) { g.fillStyle = face(mixc(alb, [40, 30, 30].map((v) => v / 255), .3), 'n', zc); g.fill(); if (poly(g, [[x0 + 3, y1, z1 - 3], [x1 - 3, y1, z1 - 3], [x1 - 3, y1, z1 - 4.2], [x0 + 3, y1, z1 - 4.2]])) { g.fillStyle = face(alb, 'e', zc); g.fill(); } }
        }
        if (EZ < z0 && poly(g, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]])) {
          g.fillStyle = face(alb, 'n', zc); g.fill();
          if (b.win && lampI > .05 && pj(mix(x0, x1, .4), y1 * .5, z0)) { g.fillStyle = `rgba(255,190,110,${(lampI * .8).toFixed(3)})`; const s = Math.max(1, PS * .6); g.fillRect(PX - s / 2, PY - s, s, s * 1.4); }
        }
        if (EX < x0 && poly(g, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]])) { g.fillStyle = face(alb, 'e', zc); g.fill(); }
        if (EX > x1 && poly(g, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])) { g.fillStyle = face(alb, 'w', zc); g.fill(); }
        if (EZ > z1 && poly(g, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])) { g.fillStyle = face(alb, 's', zc); g.fill(); }
        if (b.m && EY > y1 && poly(g, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])) { g.strokeStyle = rgb(mixc([255, 230, 190], haze, fogOf(zc)), .25 + .3 * sunI); g.lineWidth = 1; g.stroke(); }
      }]);
    }
    if (EY > 3) for (const o of KPALM) {
      const zc = depth(o.x, 0, o.z); if (zc < 5 || zc > 6000) continue;
      items.push([zc, () => { if (!pj(o.x, 0, o.z)) return; const hp = o.h * PS; if (hp < 1.2 || PX < -30 || PX > W + 30) return; palm(g, PX, PY, hp, o.v, rgb(mixc(mixc([30, 34, 26], [70, 64, 44], sunI * .5), haze, fogOf(zc) * .95))); }]);
    }
    if (town) for (const o of KFIRE) { // morning smoke from the roofs
      const zc = depth(o.x, o.y, o.z); if (zc < 5) continue;
      items.push([zc - 1, () => { for (let i = 0; i < 8; i++) { const u = (i / 8 + t * .03 + o.ph) % 1; if (!pj(o.x + u * 8 + Math.sin(u * 5 + o.ph), o.y + u * 22, o.z)) continue; const rr = (1 + u * 4) * PS; g.globalAlpha = .22 * (1 - u); g.drawImage(SMOKE, PX - rr, PY - rr, rr * 2, rr * 2); } g.globalAlpha = 1; }]);
    }

    // the hall: back wall, ceiling, floor, lamps and columns far to near, the minbar and him, the roof
    const zcHall = depth(0, 3, ZH + 1);
    items.push([zcHall, () => {
      if (nk === 1) { nearHall(g, W, H, t, amb, lampI, him); return; }
      if (nk > 0) { // the close hall on a copy of the frame so far; it is laid over the far one at its weight
        if (!LAYER) LAYER = mk(1, 1);
        if (LAYER.width !== g.canvas.width || LAYER.height !== g.canvas.height) { LAYER.width = g.canvas.width; LAYER.height = g.canvas.height; }
        const l = LAYER.getContext('2d'); l.setTransform(1, 0, 0, 1, 0, 0); l.drawImage(g.canvas, 0, 0); l.setTransform(D, 0, 0, D, 0, 0);
        nearHall(l, W, H, t, amb, lampI, him);
      }
      const warm = [255, 176, 96], day = c01(p * 2.2 - .1), inner = mixc(mixc([22, 16, 14], [92, 76, 62], day), [120, 74, 40], lampI * .35);
      if (poly(g, [[-WX, 0, ZQ], [WX, 0, ZQ], [WX, ROOF, ZQ], [-WX, ROOF, ZQ]])) {
        pj(0, 0, ZQ); const by = PY; pj(0, COLH, ZQ);
        q = g.createLinearGradient(0, PY, 0, by); q.addColorStop(0, rgb(mixc(inner, [0, 0, 0], .55))); q.addColorStop(1, rgb(mixc(inner, [0, 0, 0], .15)));
        g.fillStyle = q; g.fill();
      }
      if (pj(0, 0, ZQ)) { // the mihrab niche, a lamp before it
        const s = PS, x = PX, y = PY; g.fillStyle = rgb(mixc(inner, [0, 0, 0], .55)); g.beginPath(); g.moveTo(x - 1.1 * s, y); g.lineTo(x - 1.1 * s, y - 2.7 * s); g.quadraticCurveTo(x - 1.1 * s, y - 3.9 * s, x, y - 4 * s); g.quadraticCurveTo(x + 1.1 * s, y - 3.9 * s, x + 1.1 * s, y - 2.7 * s); g.lineTo(x + 1.1 * s, y); g.fill();
        g.strokeStyle = rgb(mixc(inner, warm, .25)); g.lineWidth = Math.max(.6, s * .05); g.stroke();
      }
      if (EY < COLH && poly(g, [[-WX, COLH, ZH - .4], [WX, COLH, ZH - .4], [WX, COLH, ZQ], [-WX, COLH, ZQ]])) { g.fillStyle = rgb(mixc(inner, [0, 0, 0], .3)); g.fill(); }
      if (EY > 0 && poly(g, [[-WX, 0, ZH], [WX, 0, ZH], [WX, 0, ZQ], [-WX, 0, ZQ]])) {
        pj(0, 0, ZQ); const fy = PY; pj(0, 0, ZH);
        q = g.createLinearGradient(0, fy, 0, PY); q.addColorStop(0, rgb(mixc(inner, [0, 0, 0], .5))); q.addColorStop(1, rgb(mixc(inner, [0, 0, 0], .2)));
        g.fillStyle = q; g.fill();
      }
      const lamp = (L) => {
        if (!pj(L.x, 5.1, L.z)) return; const s = PS, I = lampI * (.85 + .15 * Math.sin(t * 7 + L.ph) * Math.sin(t * 3.1 + L.ph * 2));
        g.strokeStyle = 'rgba(30,22,16,.7)'; g.lineWidth = Math.max(.5, s * .02); g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX, PY - 1.25 * s); g.stroke();
        g.globalCompositeOperation = 'lighter';
        let r = 4.2 * s; g.globalAlpha = Math.min(1, I) * .22; g.drawImage(WARM, PX - r, PY - r, r * 2, r * 2);
        r = 1.1 * s; g.globalAlpha = Math.min(1, I) * .9; g.drawImage(WARM, PX - r, PY - r, r * 2, r * 2);
        g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        g.fillStyle = rgb(mixc([90, 60, 34], [255, 214, 150], I)); g.beginPath(); g.ellipse(PX, PY, .15 * s, .09 * s, 0, 0, TAU); g.fill();
      };
      const col = (x, z) => {
        if (!pj(x, 0, z)) return; const bx = PX, by = PY, s = PS, w = .27 * s; pj(x, COLH, z); const ty = PY;
        const lamp2 = lampI * c01(1 - Math.abs(z - 80) / 30);
        const lt = mixc(mixc(mixc([40, 34, 32], [200, 182, 156], day), warm, lamp2 * .3), haze, fogOf(depth(x, 3, z)) * .3), dk = mixc(lt, [12, 9, 9], .66);
        q = g.createLinearGradient(bx - w, 0, bx + w, 0);
        q.addColorStop(0, rgb(mixc(dk, warm, lamp2 * .12))); q.addColorStop(.3, rgb(lt)); q.addColorStop(.55, rgb(mixc(lt, dk, .3))); q.addColorStop(1, rgb(dk));
        g.fillStyle = q; g.fillRect(bx - w, ty, w * 2, by - ty);
        g.fillStyle = rgb(mixc(lt, dk, .35)); g.fillRect(bx - w * 1.45, ty, w * 2.9, .26 * s); g.fillRect(bx - w * 1.2, ty + .26 * s, w * 2.4, .12 * s); g.fillRect(bx - w * 1.3, by - .22 * s, w * 2.6, .22 * s);
      };
      ROWS.forEach((z, ri) => {
        LAMPS.forEach((L) => { if (L.z > z && L.z < (ROWS[ri - 1] ?? 200)) lamp(L); });
        if (ri === ROWS.length - 1) minbar();
        COLX.forEach((x) => col(x, z));
      });
      // the roof over the arcade: its beam, a low parapet with merlons against the sky, then the roof seen from above
      const beam = mixc(mixc([34, 28, 28], [176, 154, 128], day), haze, fogOf(zcHall) * .5);
      if (poly(g, [[-WX, COLH - .05, ZH - .4], [WX, COLH - .05, ZH - .4], [WX, ROOF, ZH - .4], [-WX, ROOF, ZH - .4]])) { g.fillStyle = rgb(beam); g.fill(); }
      if (poly(g, [[-WX, COLH - .05, ZH - .4], [WX, COLH - .05, ZH - .4], [WX, COLH + .12, ZH - .4], [-WX, COLH + .12, ZH - .4]])) { g.fillStyle = rgb(mixc(beam, [0, 0, 0], .4)); g.fill(); }
      if (EY > ROOF && poly(g, [[-WX, ROOF, ZH - .4], [WX, ROOF, ZH - .4], [WX, ROOF, ZQ], [-WX, ROOF, ZQ]])) { g.fillStyle = face([.7, .6, .47], 'top', zcHall); g.fill(); }
      g.fillStyle = rgb(mixc(beam, [0, 0, 0], .12));
      for (let x = -WX + .4; x < WX - .5; x += 2.2) if (poly(g, [[x, ROOF, ZH - .4], [x + 1.1, ROOF, ZH - .4], [x + 1.1, ROOF + .55, ZH - .4], [x + .55, ROOF + .75, ZH - .4], [x, ROOF + .55, ZH - .4]])) g.fill();
      if (nk > 0) { g.globalAlpha = nk; g.drawImage(LAYER, 0, 0, W, H); g.globalAlpha = 1; }
    }]);
    // the minbar of three steps rising toward the qibla, Ammar and Qays beside it, and him standing at its top
    const ann = Math.max(0, seg(p, .05, .12) - seg(p, .24, .3)), amb2 = mix(.3, .7, c01(p * 2.4));
    function minbar() {
      const [mx, mz] = MB, day = c01(p * 2.4);
      const wood = mixc(mixc([58, 36, 24], [140, 96, 60], day), [255, 180, 110], lampI * .22), side = mixc(wood, [0, 0, 0], .35), tread = mixc(wood, [255, 230, 190], .12);
      for (let k = 0; k < 3; k++) { // each step: its riser, then its tread
        const y0 = MBH * k / 3, y1 = MBH * (k + 1) / 3, z0 = mz - 1.5 + k * .5;
        if (poly(g, [[mx - .58, y0, z0], [mx + .58, y0, z0], [mx + .58, y1, z0], [mx - .58, y1, z0]])) { g.fillStyle = rgb(wood); g.fill(); }
        if (EY > y1 && poly(g, [[mx - .58, y1, z0], [mx + .58, y1, z0], [mx + .58, y1, z0 + .5], [mx - .58, y1, z0 + .5]])) { g.fillStyle = rgb(tread); g.fill(); }
      }
      [[-1, -.58], [1, .58]].forEach(([sd, x]) => { // the side panels and rails
        if (poly(g, [[mx + x, 0, mz - 1.5], [mx + x, MBH / 3, mz - 1.5], [mx + x, MBH + .05, mz], [mx + x, MBH + .05, mz + .4], [mx + x, 0, mz + .4]])) { g.fillStyle = rgb(side); g.fill(); }
        if (pj(mx + x, MBH / 3 + .5, mz - 1.5)) { const a = PX, b = PY; if (pj(mx + x, MBH + .75, mz + .2)) { g.strokeStyle = rgb(mixc(side, [0, 0, 0], .3)); g.lineWidth = Math.max(1, PS * .05); g.beginPath(); g.moveTo(a, b); g.lineTo(PX, PY); g.stroke(); } }
      });
      COMP.forEach(([x, z], i) => { if (!pj(x, 0, z)) return; const pa = new Path2D(); shape(pa, MANB, PX, PY, PS * (i ? 1.02 : .97), 1); g.save(); g.translate(0, -Math.min(2, PS * .02)); g.fillStyle = `rgba(255,190,120,${(.4 * lampI).toFixed(3)})`; g.fill(pa); g.restore(); g.fillStyle = rgb(mixc(mixc([18, 14, 16], [62, 52, 46], c01(p * 2)), haze, fogOf(ZC) * .5)); g.fill(pa); });
      him(g);
    }
    function him(g) {
      if (!window.Holy || !pj(MB[0], MBH, MB[1])) return;
      const h = 1.78 * PS, a = c01((h - 6) / 10); if (a <= 0) return;
      Holy.draw(g, { who: 'hasan', pose: 'stand', x: PX, y: PY, h, t, amb: amb2, sword: true, plain: true, alpha: a, arms: ann > 0 ? [[mix(.14, .33, ease.out(ann)), mix(-.62, -.9, ease.out(ann))]] : [] });
    }
    // the courtyard: seated, rising, walking out by the east gate
    const body = (zc) => rgb(mixc(mixc([16, 12, 16], [54, 44, 40], c01(p * 2.2)), haze, fogOf(zc) * .9));
    const rimC = (zc) => rgb(mixc([255, 190, 120], sunC, sunI), (.55 * c01(1 - zc / 120) * (lampI * .6 + sunI * .8)).toFixed(3));
    people.forEach(({ o, go, rise, x, z, a }) => {
      const zc = depth(x, .8, z);
      items.push([zc, () => {
        if (!pj(x, 0, z)) return; const s = PS * o.hs; if (s * 1.8 < .8) return;
        const ph = o.ph + p * 260;
        if (nk < 1) {
          const pa = new Path2D();
          if (go > 0) shape(pa, s * 1.8 < 14 ? MANS : (ph * .5 | 0) & 1 ? MAN2 : MAN, PX, PY - Math.abs(Math.sin(ph * Math.PI * .5)) * .04 * s, s, -1, .08);
          else shape(pa, MANB, PX, PY, s, 1);
          g.globalAlpha = a;
          if (s * 1.8 > 16) { g.save(); g.translate(0, -Math.min(2, s * .03)); g.fillStyle = rimC(zc); g.fill(pa); g.restore(); }
          g.fillStyle = body(zc); g.fill(pa); g.globalAlpha = 1;
        }
        if (nk > 0 && PX > -s && PX < W + s) nearMan(g, o, s, rise, go, ph, a * nk * c01((zc - .8) * mix(4, 1, rise)), Math.min(1, warmAt(x, z) * lampI));
      }]);
    });
    // the column on the road: out of the gate, through the town, south-east into the sunrise
    const head = mix(-60, 3000, ease.io(seg(p, .22, .6))), span = 3100, dusty = [];
    WALKERS.forEach((o) => {
      const s = head - o.u * span; if (s < 0 || s > PL) return;
      const [px, pz, dx, dz] = along(s), w = s < PCUM[2] ? 3.4 : 9, x = px - dz * o.lane * w, z = pz + dx * o.lane * w, zc = depth(x, 1, z);
      if (zc < 2 || zc > 7000) return;
      const a = c01(s / 6) * (1 - seg(s, PL - 250, PL)), dir = dx < -.2 ? -1 : 1;
      if (s > PCUM[2] - 60 && o.u * 1400 % 7 < 1) { const j = o.u * 9e3; dusty.push([x + (hash(j) - .5) * 30, z + (hash(j + 1) - .5) * 20, zc, 2 + hash(j + 2) * 9, 6 + hash(j + 3) * 9]); }
      items.push([zc, () => {
        if (!pj(x, 0, z)) return; const sc = PS * o.hs, hp = 1.78 * sc;
        g.globalAlpha = a;
        if (hp < 3.5) { const hh = Math.max(1.6, hp * (o.k ? 1.3 : 1)), ww = Math.max(1.1, sc * (o.k ? 1.6 : .5)); g.fillStyle = body(zc); g.fillRect(PX - ww / 2, PY - hh, ww, hh); g.globalAlpha = 1; return; }
        const pa = new Path2D(), ph = o.ph + p * 300;
        if (o.k === 1) { shape(pa, HORSE, PX, PY, sc, dir); shape(pa, RIDER, PX, PY, sc, dir); legs(pa, PX, PY, sc, dir, ph, true, 1.12); }
        else if (o.k === 2) { shape(pa, CAMEL, PX, PY, sc, dir); shape(pa, RIDER, PX - .1 * dir * sc, PY - .55 * sc, sc, dir); legs(pa, PX, PY, sc, dir, ph, true, 1.28); }
        else if (s > PCUM[1]) shape(pa, MANB, PX, PY - Math.abs(Math.sin(ph * 1.6)) * .05 * sc, sc, 1);
        else shape(pa, hp < 14 ? MANS : (ph * .5 | 0) & 1 ? MAN2 : MAN, PX, PY, sc, dir, .08);
        if (hp > 12) { g.save(); g.translate(-Math.min(2, sc * .04), -Math.min(1.5, sc * .03)); g.fillStyle = rimC(zc); g.fill(pa); g.restore(); }
        g.fillStyle = body(zc); g.fill(pa);
        if (o.ban) { // a banner on its pole
          const top = PY - 3.6 * sc * (o.k ? 1.4 : 1); g.strokeStyle = body(zc); g.lineWidth = Math.max(.6, .06 * sc); g.beginPath(); g.moveTo(PX + .2 * dir * sc, PY - .9 * sc); g.lineTo(PX + .2 * dir * sc, top); g.stroke();
          const bc = [[46, 117, 88], [226, 220, 204], [24, 24, 28]][o.ban - 1], fl = .8 + .2 * Math.sin(t * 3 + o.ph);
          g.fillStyle = rgb(mixc(bc, haze, fogOf(zc) * .7)); g.fillRect(PX + .2 * dir * sc, top, -dir * 1.5 * sc * fl, .9 * sc);
        }
        g.globalAlpha = 1;
      }]);
    });
    items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
    // the dust of the march, lit by the low sun behind it
    const dA = seg(p, .3, .42);
    if (dA > 0) {
      for (const [x, z, zc, y, r] of dusty) { if (!pj(x, y, z)) continue; const rr = Math.min(300, r * PS * (1 + zc / 1400)); g.globalAlpha = dA * .13 * (1 - fogOf(zc) * .4); g.drawImage(DUST, PX - rr * 1.8, PY - rr, rr * 3.6, rr * 2); }
      g.globalAlpha = 1;
    }
    if (nk > 0) { g.globalCompositeOperation = 'overlay'; g.globalAlpha = .075 * nk; g.fillStyle = PAT; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    // haze on the horizon, and a vignette
    q = g.createLinearGradient(0, yH - H * .06, 0, yH + H * .1);
    q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.45, rgb(mixc(haze, hor, .5), .35 * c01((EY - 4) / 30))); q.addColorStop(1, rgb(haze, 0));
    g.fillStyle = q; g.fillRect(0, yH - H * .06, W, H * .16);
    q = g.createRadialGradient(W * .42, H * .55, Math.min(W, H) * .3, W * .42, H * .55, Math.hypot(W, H) * .62);
    q.addColorStop(0, 'rgba(10,8,14,0)'); q.addColorStop(1, 'rgba(10,8,14,.5)');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }

  // ======================================================================================================
  // III. Siffin: x across the field (the Sham host to the left), z away, the Euphrates across the back.
  // Invented counts: about 720 of Ali's men in six ranks and reserves, 760 of Mu'awiya's, 120 locked at the front, one
  // in thirty mounted, 44 banners, 4 of Ali's men who come between al-Hasan and the fighting; the hour (a hazy
  // afternoon), the river's place behind Ali's host, the stones and spent arrows.
  // ======================================================================================================
  const XF = -14, ZRIV = 330;
  const MEN = [];
  const rank = (ali, k, n, z0, z1, x0) => { for (let i = 0; i < n; i++) { const z = mix(z0, z1, (i + R() * .6) / n); MEN.push({ x: x0 + (ali ? 1 : -1) * (k * 1.7 + R() * .6) + (R() - .5) * z * .004, z, dir: ali ? -1 : 1, ali }); } };
  for (let k = 0; k < 6; k++) { rank(1, k, 100 - k * 6, 24 + k * 2, 300, XF + 2.5); rank(0, k, 104 - k * 6, 28 + k * 2, 320, XF - 2.5); }
  for (let i = 0; i < 200; i++) { const z = 60 + R() ** 1.2 * 260; MEN.push({ x: XF + 16 + R() * (30 + z * .25), z, dir: -1, ali: 1 }); } // Ali's reserves and the camp side
  for (let i = 0; i < 240; i++) { const z = 60 + R() ** 1.2 * 280; MEN.push({ x: XF - 16 - R() * (40 + z * .35), z, dir: 1, ali: 0 }); }
  for (let i = 0; i < 120; i++) { const ali = i % 2, z = 26 + R() ** 1.2 * 270; MEN.push({ x: XF + (ali ? 1 : -1) * (.3 + R() * 2.2), z, dir: ali ? -1 : 1, ali, front: 1 }); }
  MEN.forEach((m) => { m.ph = R() * TAU; m.hs = .92 + R() * .16; m.k = R() < .035 ? 1 : 0; m.spear = R() < .4; m.ban = 0; m.tone = R(); });
  for (let k = 0; k < 44; k++) { const m = MEN[Math.floor(R() * MEN.length)]; if (m.front) continue; m.ban = m.ali ? 1 + (k % 3) : 4 + (k % 2); }
  MEN.sort((a, b) => b.z - a.z);
  const ALI = [-.35, 7.4], HUS = [.62, 7.7], HAS0 = [-1.42, 7.85], HAS1 = [-4.35, 8.7], HAS2 = [-1.28, 7.95];
  const GUARD = [{ s: [2.4, 12.6], e: [-5.55, 8.5], d: 0 }, { s: [3.1, 14.2], e: [-6.05, 9.9], d: .02 }, { s: [1.8, 15.6], e: [-6.55, 11.5], d: .035 }, { s: [3.8, 13.4], e: [-5.15, 12.9], d: .05 }];
  // a near man in profile (faces +u): turban, shoulders, the arm forward on the spear, the cloak to the ground
  const NEARMAN = [-.23, 0, -.26, .35, -.29, .8, -.27, 1.12, -.23, 1.36, -.19, 1.47, -.11, 1.53, -.13, 1.6, -.14, 1.67, -.11, 1.75, -.03, 1.8, .07, 1.79, .13, 1.73, .13, 1.66, .1, 1.6, .1, 1.54, .16, 1.48, .22, 1.38, .3, 1.2, .33, 1.12, .27, 1.08, .19, 1.2, .17, .95, .21, .5, .3, .06, .34, 0];
  const SMARK = Array.from({ length: 900 }, () => [-140 + R() * 280, 3 + R() ** .9 * 320, R()]);
  const SREED = []; for (let x = -1500; x < 1500; x += 1 + R() * 2) SREED.push([x, ZRIV - 4 - R() * 12, 1.6 + R() * 2.2, R() * TAU]);
  const SGROVE = []; for (let x = -3000, h = 12; x < 3000; x += 6 + R() * 12) { h = mix(h, 8 + R() * 10 + (Math.sin(x * .004) > 0 ? 7 : 0), .5); SGROVE.push([x, h]); }
  const SRIDGE = []; for (let x = -16000, h = 140; x <= 16000; x += 260) { h = mix(h, 80 + 150 * Math.sin(x * .00025 + 2) ** 2 + R() * 60, .4); SRIDGE.push([x, h]); }
  const SCLOUD = Array.from({ length: 12 }, () => ({ x: R() * 1.4 - .2, y: R() * .8, rx: .2 + R() * .35, ry: .015 + R() * .03, a: .25 + R() * .3 }));
  const SPUFF = Array.from({ length: 90 }, () => ({ z: 24 + R() ** 1.1 * 280, dx: (R() * 2 - 1) * 6, y: 1 + R() * 4, r: 2 + R() * 5, ph: R() * TAU }));
  const ARROWS = Array.from({ length: 7 }, () => ({ x: -7 + R() * 10, z: 5 + R() * 7, a: -.45 + R() * .3, l: .5 + R() * .12 }));
  const TUFTS = Array.from({ length: 120 }, () => ({ x: -30 + R() * 50, z: 3 + R() ** 1.5 * 40, r: .2 + R() * .35, k: R() }));
  const PATCH = Array.from({ length: 26 }, () => ({ x: -40 + R() * 70, z: 4 + R() ** 1.3 * 60, rx: 2 + R() * 6, rz: 1 + R() * 3, d: R() < .6 }));

  function siffin(g, W, H, p, t, wide) {
    const C = wide
      ? [[.53, 1.2, 2.5, -1.6, -.02, 0, 1.0, .5, .58], [.62, .7, 2.4, -.8, -.02, 0, 1.02, .5, .58], [.72, -.35, 2.35, -.4, -.02, 0, 1.05, .52, .58], [.84, -.3, 2.3, .2, -.02, 0, 1.08, .52, .58], [1.05, -.1, 2.25, .5, -.02, 0, 1.12, .52, .58]]
      : [[.53, -.1, 2.5, -2.2, -.02, 0, 1.0, .5, .64], [.62, -.4, 2.4, -1.6, -.02, 0, 1.0, .5, .64], [.72, -2.2, 2.35, -1.8, -.02, 0, 1.0, .5, .64], [.82, -1.4, 2.3, -1.4, -.02, 0, 1.0, .5, .64], [.9, -.4, 2.25, -1.1, -.02, 0, 1.0, .5, .64], [1.05, -.35, 2.25, -1, -.02, 0, 1.01, .5, .64]];
    const [ex, ey, ez, pit, yaw, fm, cx, cy] = spline(C, p);
    setCam(ex, ey, ez, pit, yaw);
    F = (wide ? Math.min(H * 1.06, W * .9) : W * 2.15) * fm; CX = W * cx; CY = H * cy;
    const yH = CY - F * Math.tan(pit);
    const top = [70, 84, 104], mid = [160, 154, 140], hor = [216, 192, 152], haze = [198, 178, 146], sunC = [255, 232, 190];
    const fogOf = (zc) => Math.min(.92, 1 - Math.exp(-zc / 380));
    // ---------- sky: hazy afternoon, the sun high to the left behind the dust ----------
    let q = g.createLinearGradient(0, 0, 0, yH);
    q.addColorStop(0, rgb(top)); q.addColorStop(.55, rgb(mid)); q.addColorStop(1, rgb(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, yH + 2);
    g.globalCompositeOperation = 'lighter';
    q = g.createRadialGradient(W * .16, -H * .05, 0, W * .16, -H * .05, W * .8);
    q.addColorStop(0, rgb(sunC, .5)); q.addColorStop(.2, rgb(sunC, .2)); q.addColorStop(.6, rgb(sunC, .05)); q.addColorStop(1, rgb(sunC, 0));
    g.fillStyle = q; g.fillRect(0, 0, W, yH + 2); g.globalCompositeOperation = 'source-over';
    for (const c of SCLOUD) { // long dust streaks
      const x = ((c.x + t * .003) % 1.4) * W, y = c.y * yH * .9;
      g.save(); g.translate(x, y); g.scale(c.rx * W, c.ry * H); q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, rgb([236, 214, 178], c.a)); q.addColorStop(1, rgb([236, 214, 178], 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    // far hills, the grove on the far bank, the river
    const zq = 2600;
    g.fillStyle = rgb(mixc([126, 112, 96], hor, .55)); g.beginPath(); g.moveTo(-10, yH + 2);
    SRIDGE.forEach(([x, h]) => { pj(x, h, zq); g.lineTo(PX, PY); }); g.lineTo(W + 10, yH + 2); g.closePath(); g.fill();
    g.fillStyle = rgb(mixc([58, 64, 42], haze, .45)); g.beginPath(); pj(-3000, 0, ZRIV + 60); g.moveTo(-10, PY);
    SGROVE.forEach(([x, h]) => { if (!pj(x, h, ZRIV + 60)) return; if (PX < -40 || PX > W + 40) return; g.lineTo(PX, PY); }); pj(3000, 0, ZRIV + 60); g.lineTo(W + 10, PY); g.closePath(); g.fill();
    pj(0, 0, ZRIV + 50); const yb = PY; pj(0, 0, ZRIV); const yn = PY;
    q = g.createLinearGradient(0, yb, 0, yn + 1); q.addColorStop(0, rgb([226, 220, 202])); q.addColorStop(1, rgb([176, 176, 164]));
    g.fillStyle = q; g.fillRect(0, yb - .5, W, Math.max(1.5, yn - yb + 1));
    // the plain: a gradient, trampled patches, grain, marks that carry the perspective
    q = g.createLinearGradient(0, yn, 0, H);
    q.addColorStop(0, rgb(mixc([150, 128, 100], haze, .55))); q.addColorStop(.18, rgb([140, 118, 90])); q.addColorStop(1, rgb([92, 72, 52]));
    g.fillStyle = q; g.fillRect(0, yn, W, H - yn);
    for (const o of PATCH) { if (!pj(o.x, 0, o.z)) continue; const rx = o.rx * PS, rz = o.rz * PS * Math.max(.05, (EY * CP + o.z * SP) / o.z); g.save(); g.translate(PX, PY); g.scale(1, Math.max(.02, rz / rx)); q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, o.d ? 'rgba(60,44,30,.16)' : 'rgba(236,214,178,.12)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
    st_pat(g); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .08; g.fillStyle = PAT; g.fillRect(0, yn, W, H - yn); g.restore();
    g.lineWidth = 1;
    [0, 1].forEach((pass) => {
      g.strokeStyle = pass ? 'rgba(236,214,176,.16)' : 'rgba(46,32,22,.2)'; g.beginPath();
      for (const [x, z, k] of SMARK) { if ((k > .5) !== !!pass || !pj(x, 0, z)) continue; const l = (.6 + k * 1.6) * PS; if (PX < -l || PX > W + l) continue; g.moveTo(PX - l / 2, PY); g.lineTo(PX + l / 2, PY); }
      g.stroke();
    });
    g.strokeStyle = rgb(mixc([74, 82, 46], haze, .45), .9); g.beginPath();
    for (const [x, z, h, ph] of SREED) { if (!pj(x, 0, z)) continue; if (PX < -2 || PX > W + 2) continue; const bx = PX, by = PY; pj(x + Math.sin(t * .9 + ph) * .3, h, z); g.moveTo(bx, by); g.lineTo(PX, PY); }
    g.stroke();

    // ---------- the two hosts ----------
    const hostFog = (zc) => Math.min(.9, 1 - Math.exp(-zc / 640));
    const dark = (m, zc) => rgb(mixc(m.ali ? mixc([50, 42, 32], [74, 64, 48], m.tone) : mixc([50, 26, 24], [34, 26, 28], m.tone), haze, hostFog(zc) * .85));
    const rim = (zc) => rgb(sunC, (.55 * c01(1 - zc / 110)).toFixed(3));
    const BAN = [[46, 117, 88], [201, 165, 78], [226, 220, 204], [120, 38, 32], [26, 24, 26]];
    for (const m of MEN) {
      let x = m.x; const z = m.z, sw = Math.sin(t * 2.3 + m.ph);
      if (m.front) x += m.dir * (sw * .5 + .5) * .9;
      else x += Math.sin(t * .8 + m.ph) * .08;
      if (!pj(x, 0, z)) continue; const s = PS * m.hs, hp = 1.78 * s;
      if (PX < -20 || PX > W + 20) continue;
      const col = dark(m, ZC);
      if (hp < 4.5) { g.fillStyle = col; g.fillRect(PX - s * .26, PY - hp, Math.max(1, s * .52), hp); if (m.spear || m.ban) { g.fillRect(PX + .2 * m.dir * s, PY - 3.2 * s, Math.max(.6, .05 * s), 3.2 * s); if (m.ban) { g.fillStyle = rgb(mixc(BAN[m.ban - 1], haze, hostFog(ZC) * .7)); g.fillRect(PX + .2 * m.dir * s, PY - 3.2 * s, -m.dir * 1.3 * s, .8 * s); } } continue; }
      const pa = new Path2D(), lean = m.front ? .14 * (sw > 0 ? 1 : .2) : 0;
      if (m.k) { shape(pa, HORSE, PX, PY, s, m.dir); shape(pa, RIDER, PX, PY, s, m.dir); legs(pa, PX, PY, s, m.dir, m.ph + t * 3, m.front, 1.12); }
      else shape(pa, m.front && sw > .2 ? MAN2 : MAN, PX, PY, s, m.dir, lean);
      if (hp > 12) { g.save(); g.translate(-Math.min(1.6, s * .03), -Math.min(1.2, s * .025)); g.fillStyle = rim(ZC); g.fill(pa); g.restore(); }
      g.fillStyle = col; g.fill(pa);
      if (m.spear || m.ban) {
        const sx = PX + .22 * m.dir * s, top2 = PY - (m.k ? 4.4 : 3.2) * s - (m.front ? sw * .4 * s : 0), tx = sx + (m.front ? m.dir * .6 * s : 0);
        g.strokeStyle = col; g.lineWidth = Math.max(.6, .05 * s); g.beginPath(); g.moveTo(sx, PY - .4 * s); g.lineTo(tx, top2); g.stroke();
        if (m.ban) { // a pennant that lifts in the wind
          const fl = Math.sin(t * 3 + m.ph), L = -m.dir * 1.5 * s, hgt = .85 * s;
          g.fillStyle = rgb(mixc(BAN[m.ban - 1], haze, hostFog(ZC) * .7)); g.beginPath(); g.moveTo(tx, top2); g.quadraticCurveTo(tx + L * .5, top2 - hgt * .25 * fl, tx + L, top2 + hgt * .35); g.lineTo(tx + L * .55, top2 + hgt * .55 + hgt * .2 * fl); g.quadraticCurveTo(tx + L * .3, top2 + hgt * .9, tx, top2 + hgt); g.closePath(); g.fill();
        } else { g.fillStyle = 'rgba(232,226,210,.7)'; g.beginPath(); g.moveTo(tx, top2 - .3 * s); g.lineTo(tx - .05 * s, top2); g.lineTo(tx + .05 * s, top2); g.closePath(); g.fill(); }
      }
    }
    // dust over the front, and glints of steel
    for (const o of SPUFF) {
      if (!pj(XF + o.dx + Math.sin(t * .15 + o.ph) * 3, o.y + Math.sin(t * .2 + o.ph) * .6, o.z)) continue; const rr = o.r * PS * (1 + .15 * Math.sin(t * .3 + o.ph));
      g.globalAlpha = .2 * (1 - hostFog(ZC) * .35); g.drawImage(DUST, PX - rr * 1.8, PY - rr, rr * 3.6, rr * 2);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 40; j++) {
      const bl = hash(Math.floor(t * 6 + j * 1.7) + j * 13.1); if (bl > .25) continue;
      const z = 30 + hash(j + 2) * 200; if (!pj(XF + (hash(j + 5) - .5) * 3, 1 + hash(j + 9) * 1.4, z)) continue;
      const L = (.5 + hash(j + 3)) * PS, an = -.4 - hash(j + 7) * 2.2; g.strokeStyle = `rgba(255,248,232,${(.45 * (1 - bl / .25)).toFixed(3)})`; g.lineWidth = 1;
      g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX + Math.cos(an) * L, PY + Math.sin(an) * L); g.stroke();
    }
    g.globalCompositeOperation = 'source-over';
    // the air between: haze in front of the hosts, thicker toward the river
    q = g.createLinearGradient(0, yH - H * .04, 0, yH + H * .2);
    q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.3, rgb(haze, .24)); q.addColorStop(1, rgb(haze, 0));
    g.fillStyle = q; g.fillRect(0, yH - H * .04, W, H * .24);

    // ---------- near: camel-thorn, spent arrows, Ali's men, the three ----------
    for (const o of TUFTS) {
      if (!pj(o.x, 0, o.z)) continue; const r = o.r * PS; if (r < .6 || PX < -r || PX > W + r) continue;
      const col = rgb(mixc([66, 54, 36], haze, fogOf(ZC) * .7), .85);
      if (o.k < .7) { g.strokeStyle = col; g.lineWidth = Math.max(.5, r * .08); g.beginPath(); for (let j = 0; j < 7; j++) { const a = -Math.PI * (.12 + .76 * j / 6); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.cos(a) * r * .5, PY + Math.sin(a) * r * .9, PX + Math.cos(a) * r, PY + Math.sin(a) * r * .75); } g.stroke(); }
      else { g.fillStyle = 'rgba(120,98,74,.7)'; g.beginPath(); g.ellipse(PX, PY - r * .1, r * .35, r * .16, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(240,222,190,.35)'; g.beginPath(); g.ellipse(PX - r * .1, PY - r * .2, r * .18, r * .06, 0, 0, TAU); g.fill(); }
    }
    for (const o of ARROWS) { if (!pj(o.x, 0, o.z)) continue; const bx = PX, by = PY, s = PS; pj(o.x + Math.sin(o.a) * o.l, Math.cos(o.a) * o.l, o.z); g.strokeStyle = 'rgba(52,38,26,.85)'; g.lineWidth = Math.max(.6, s * .012); g.beginPath(); g.moveTo(bx, by); g.lineTo(PX, PY); g.stroke(); g.strokeStyle = 'rgba(200,190,170,.7)'; g.lineWidth = Math.max(.8, s * .03); g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX + (bx - PX) * .14, PY + (by - PY) * .14); g.stroke(); }
    const items = [];
    const shadowAt = (x, z, w) => { if (!pj(x, 0, z)) return; g.fillStyle = 'rgba(44,28,16,.26)'; g.beginPath(); g.ellipse(PX + .4 * PS, PY + .02 * PS, w * PS * 1.4, .12 * PS, 0, 0, TAU); g.fill(); };
    // al-Hasan: by Ali; hastens left with the sword raised; held; sheathes it and comes back
    const go = ease.io(seg(p, .645, .735)), back = ease.io(seg(p, .8, .885)), draw = seg(p, .625, .65), sheath = seg(p, .77, .8);
    const hx = back > 0 ? mix(HAS1[0], HAS2[0], back) : mix(HAS0[0], HAS1[0], go), hz = back > 0 ? mix(HAS1[1], HAS2[1], back) : mix(HAS0[1], HAS1[1], go);
    const hBob = (go > 0 && go < 1) ? Math.abs(Math.sin(p * 520)) * .03 : 0;
    // Ali's men: from behind the three to a line between al-Hasan and the fighting; then they turn to face the front
    GUARD.forEach((o, i) => {
      const k = ease.io(seg(p, .69 + o.d, .78 + o.d)), turn = seg(p, .88 + o.d, .9 + o.d), x = mix(o.s[0], o.e[0], k), z = mix(o.s[1], o.e[1], k), moving = k > 0 && k < 1, dir = moving ? -1 : turn > .5 || k === 0 ? -1 : 1;
      items.push([z, () => {
        shadowAt(x, z, .3);
        if (!pj(x, 0, z)) return; const s = PS * (1 + i * .02), pa = new Path2D(), ph = p * 300 + o.d * 50, bob = moving ? Math.abs(Math.sin(ph)) * .03 * s : 0;
        shape(pa, s * 1.8 > 60 ? NEARMAN : moving && (ph * .5 | 0) & 1 ? MAN2 : MAN, PX, PY - bob, s, dir, moving ? .06 : 0);
        g.save(); g.translate(-Math.min(2.4, s * .025), -Math.min(1.6, s * .018)); g.fillStyle = 'rgba(255,226,180,.55)'; g.fill(pa); g.restore();
        g.fillStyle = rgb(mixc([40, 32, 24], haze, fogOf(ZC) * .5)); g.fill(pa);
        const sx = PX + .3 * dir * s, sy = PY - bob; g.strokeStyle = rgb(mixc([40, 32, 24], haze, fogOf(ZC) * .5)); g.lineWidth = Math.max(1, .04 * s); g.beginPath(); g.moveTo(sx - .04 * dir * s, sy - .02 * s); g.lineTo(sx + .06 * dir * s, sy - 3 * s); g.stroke();
        g.fillStyle = 'rgba(226,220,204,.9)'; g.beginPath(); g.moveTo(sx + .065 * dir * s, sy - 3.32 * s); g.lineTo(sx + .03 * dir * s, sy - 2.98 * s); g.lineTo(sx + .1 * dir * s, sy - 2.98 * s); g.closePath(); g.fill();
      }]);
    });
    const amb = .86;
    items.push([HUS[1], () => { shadowAt(HUS[0], HUS[1], .3); if (!window.Holy || !pj(HUS[0], 0, HUS[1])) return; Holy.draw(g, { who: 'husayn', pose: 'stand', x: PX, y: PY, h: 1.78 * PS, t, amb, seed: 2 }); }]);
    items.push([hz, () => {
      shadowAt(hx, hz, .3); if (!window.Holy || !pj(hx, 0, hz)) return; const h = 1.78 * PS, x = PX, y = PY - hBob * PS, armed = Math.min(1, draw * (1 - sheath));
      if (armed < 1) Holy.draw(g, { who: 'hasan', pose: back > 0 && back < 1 ? 'walk' : 'stand', phase: p * 22, x, y, h, t, amb, sword: true, plain: true, seed: 1, alpha: 1 - armed });
      if (armed > 0) Holy.draw(g, { who: 'hasan', pose: 'fight', phase: mix(.4, .06, ease.out(draw)), x, y, h, t, amb, plain: true, seed: 1, alpha: armed });
    }]);
    items.push([ALI[1], () => {
      shadowAt(ALI[0], ALI[1], .32); if (!window.Holy) return;
      let arms = [];
      const reach = ease.out(seg(p, .665, .715));
      if (reach > 0 && pj(hx + .22, 1.36, hz)) { // the sleeve stretched out after him, resting toward his shoulder when he is back
        const tx = PX, ty = PY; pj(ALI[0], 0, ALI[1]); const h = 1.78 * PS, shx = PX - h * .13, shy = PY - h * .74;
        let dx = tx - shx, dy = ty - shy - h * .06 * (1 - back); const L = Math.hypot(dx, dy), Lm = h * .44; if (L > Lm) { dx *= Lm / L; dy *= Lm / L; }
        arms = [[(shx + dx * reach - PX) / h, (shy + dy * reach - PY) / h]];
      }
      if (!pj(ALI[0], 0, ALI[1])) return;
      Holy.draw(g, { who: 'ali', pose: 'stand', x: PX, y: PY, h: 1.78 * PS, t, amb, sword: true, arms, seed: 3 });
    }]);
    items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
    // dust drifting low across the near field, then a vignette
    for (let i = 0; i < 7; i++) { const u = ((i / 7) + t * .006) % 1, x = mix(-30, 20, u), z = 14 + (i % 3) * 6; if (!pj(x, .6, z)) continue; const rr = 4 * PS; g.globalAlpha = .1 * Math.sin(u * Math.PI); g.drawImage(DUST, PX - rr * 2, PY - rr, rr * 4, rr * 2); }
    g.globalAlpha = 1;
    q = g.createRadialGradient(W * .4, H * .55, Math.min(W, H) * .32, W * .4, H * .55, Math.hypot(W, H) * .62);
    q.addColorStop(0, 'rgba(20,12,8,0)'); q.addColorStop(1, 'rgba(20,12,8,.45)');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }

  // the dust between the two: the march's dust thickens over the frame and thins on Siffin
  function wipe(g, W, H, a, t) {
    if (a <= 0) return;
    g.fillStyle = `rgba(186,160,124,${(a * .92).toFixed(3)})`; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) { const u = hash(i + 1), v = hash(i + 7), rr = (.25 + hash(i + 3) * .35) * Math.max(W, H); g.globalAlpha = a * .5; g.drawImage(i % 2 ? DUST : SMOKE, u * W - rr + Math.sin(t * .2 + i) * 20, v * H - rr * .6, rr * 2, rr * 1.2); }
    g.globalAlpha = 1;
  }

  let PAT = null;
  const st_pat = (g) => { PAT = PAT || g.createPattern(grainTile(), 'repeat'); };

  S.nafir = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      if (!DUST) { DUST = blob(64, [222, 196, 156]); SMOKE = blob(64, [160, 152, 150]); WARM = blob(64, [255, 176, 96]); }
      const g = st.g, d = cv.width / W, wide = W >= 820;
      g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      const cut = .565;
      if (p < cut) kufa(g, W, H, p, t, wide); else siffin(g, W, H, p, t, wide);
      wipe(g, W, H, p < cut ? smooth(seg(p, .535, cut)) : 1 - smooth(seg(p, cut, .61)), t);
    },
  };
})();
