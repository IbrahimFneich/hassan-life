// حديقة بني النجّار (al-Amali of al-Saduq 1:528–530, h.717, from al-Sadiq). A storm at night over Medina: thunder,
// lightning, rain in sheets. The two small boys leave their grandfather's house hand in hand (al-Hasan's right hand on
// al-Husayn's left, so al-Husayn walks on the screen's left), inside a light that shines for them; they come through the
// gate of the garden of Banu al-Najjar, lose their way, lie down embracing and sleep. The sky clears over them like a
// plate (a round opening in the cloud, stars in it) while the rain keeps pouring all around: a column of still air down
// to dry ground. A winged snake coils behind them and covers each with a wing. The Prophet comes in his own light;
// the snake folds its wings and slides away; he lifts al-Hasan onto his right shoulder (the screen's left) and
// al-Husayn onto his left, and walks out of the garden with them.
// A pinhole camera over a small world in metres (x right, y up, z away from the camera), keyed on p. Everything follows
// from p; t only drives the rain's fall, the splashes, the palms in the wind, the stars and a faint far flicker.
//   -.05–.1  the town in the storm; they come out of the door   .04–.3   the walk, hand in hand, in their light
//   .3–.41   lost in the garden; al-Hasan speaks                  .41–.47  they lie down, embracing, and sleep
//   .43–.56  the clouds part over them like a plate; the snake    .55–.72  the Prophet comes in his light
//   .7–.8    the snake folds its wings and slides away            .78–.84  he lifts them to his shoulders
//   .83–1.05 he carries them out of the garden; the plate closes at the very end
// The ground is painted per pixel (groundRaster): wet earth lit by the sky, the lightning and the lights that walk on
// it. Where water stands it is left clear, and the world drawn upside down underneath (the mirror) shows through.
(() => {
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const own = (sd) => () => { sd = sd + 0x6d2b79f5 | 0; let q = Math.imul(sd ^ sd >>> 15, 1 | sd); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
  const R = rng(717);

  // ---------- the world. Invented: the town's houses (a seeded grid, kept behind the walk), 4 lit windows and the
  // lamp at the door, about 70 palms, the low garden wall, its gate and the broken stretch beside it, the irrigation
  // channel, the beds of low growth, the puddles, 11 lightning strokes, the boys' heights 1.05 and 0.95 m ----------
  const SPOT = [-4, 24], RS = 1.8; // where they sleep; the radius of the dry ground under the clear sky
  const mkPath = (P) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, len: L[L.length - 1] }; };
  const at = (pa, s) => { s = Math.max(0, Math.min(pa.len, s)); let i = 1; while (i < pa.L.length - 1 && pa.L[i] < s) i++; const k = (s - pa.L[i - 1]) / (pa.L[i] - pa.L[i - 1] || 1); return [mix(pa.P[i - 1][0], pa.P[i][0], k), mix(pa.P[i - 1][1], pa.P[i][1], k)]; };
  const BP = mkPath([[30.2, 53.6], [26, 50.2], [17, 43], [9, 36.4], [2.8, 31], [-1, 27.2], [-3.7, 24.6]]);
  const PP = mkPath([[30.2, 53.6], [26, 50.2], [17, 43], [9, 36.4], [2.8, 31], [.2, 27.6], [-1.7, 25.2]]);
  const STP = PP.P[PP.P.length - 1], HOME = [3.6, 16.4];
  const segD = (x, z, P) => { let m = 1e9; for (let i = 1; i < P.length; i++) { const [ax, az] = P[i - 1], [bx, bz] = P[i], dx = bx - ax, dz = bz - az, u = c01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); m = Math.min(m, Math.hypot(x - ax - u * dx, z - az - u * dz)); } return m; };
  const pathZ = (x) => { const P = BP.P; if (x >= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x >= P[i][0]) return mix(P[i][1], P[i - 1][1], (x - P[i][0]) / (P[i - 1][0] - P[i][0])); return P[P.length - 1][1]; };
  const HOUSE0 = { x0: 26.6, x1: 34, z0: 54.4, z1: 61, h: 3.7, door: 30.2, win: .82 }; // the house they leave, a lamp at its door
  const HOUSES = [HOUSE0];
  for (let gz = 38; gz < 160; gz += 9.5) for (let gx = 4.5; gx < 110; gx += 8.5) {
    const w = 5 + R() * 3, dp = 5 + R() * 3, x0 = gx + R() * 1.5, z0 = gz + R() * 2, h = 3 + R() * 2.4, lit = R() < .05, dr = R(), wn = R();
    if (R() < .18 || z0 < Math.max(pathZ(x0), pathZ(x0 + w)) + 3.2) continue;
    if (x0 < HOUSE0.x1 + 1 && x0 + w > HOUSE0.x0 - 1 && z0 < HOUSE0.z1 + 1 && z0 + dp > HOUSE0.z0 - 1) continue;
    HOUSES.push({ x0, x1: x0 + w, z0, z1: z0 + dp, h, lit: lit ? .3 + R() * .6 : 0, door: dr < .65 ? x0 + w * (.18 + dr * .9) : 0, win: wn < .5 && h > 3.5 ? .15 + wn * 1.4 : 0 });
  }
  const inHouse = (x, z) => HOUSES.some((o) => x > o.x0 - 1.2 && x < o.x1 + 1.2 && z > o.z0 - 1.2 && z < o.z1 + 1.2);
  const PALMS = [{ x: -8.2, z: 27.6, h: 8.6, v: 0, s: 1 }, { x: .2, z: 30.2, h: 7.8, v: 1, s: 2 }, { x: -12.5, z: 24.5, h: 9.4, v: 2, s: 3 }, { x: 23, z: 52, h: 8.8, v: 1, s: 4 }];
  const addPalms = (n, fx, fz, ok) => { for (let i = 0; i < n; i++) { const x = fx(), z = fz(); if (!ok(x, z)) continue; PALMS.push({ x, z, h: 7 + R() * 3.2, v: i % 3, s: R() * 9 }); } };
  const clear = (x, z) => Math.hypot(x - SPOT[0], z - SPOT[1]) > 4.2 && segD(x, z, BP.P) > 2 && !(z < 25 && x > -10 && x < 9) && !inHouse(x, z);
  addPalms(30, () => -55 + R() * 55, () => 9 + R() * 21, clear); // the garden
  addPalms(28, () => -80 + R() * 82, () => 33 + R() * 55, clear); // the gardens beyond the wall
  addPalms(30, () => 4 + R() * 100, () => 37 + R() * 120, (x, z) => clear(x, z) && z > pathZ(x) + 2); // the town, behind the walk
  const WX = 1.4, WZ = 31.2, WH = 1.25; // the garden's low mud wall along z = WZ, from far left to its post at x = WX
  const GX = 3.95, WALL = (x) => WH * (1 - .1 * Math.abs(Math.sin(x * .7) * Math.sin(x * 1.9 + 1)) - .16 * smooth(c01(Math.sin(x * .37 + 2) * 3 - 2))); // the gate's far post; the worn top of the wall
  const STUB = (x) => .36 * (1 - (x - GX) / 5) * (.8 + .2 * Math.sin(x * 5)); // the broken stretch past the gate
  const DITCH = [[-44, 30], [-20, 28.9], [-9.4, 27], [-6.7, 24.4], [-5.35, 22.1], [-4.7, 20], [-4.4, 4]]; // the irrigation channel
  const r2 = own(90210);
  const PLANTS = []; // low growth, beaten by the rain: [x, z, height m, shape]
  const grow = (x, z, h) => { if (Math.hypot(x - SPOT[0], z - SPOT[1]) > RS + .35 && !(z < SPOT[1] && z > 17 && Math.abs(x - SPOT[0] - .2) < 2.6) && segD(x, z, BP.P) > .75 && segD(x, z, [STP, HOME]) > 1 && segD(x, z, DITCH) > .42 && !inHouse(x, z)) PLANTS.push({ x, z, h, v: r2() * 4 | 0 }); };
  for (let i = 0; i < 110; i++) grow(-34 + r2() * 38, 13 + r2() * 17.5, .16 + r2() * .3);
  for (let i = 0; i < 90; i++) { const u = r2(), k = 1 + (r2() * 5 | 0), a = DITCH[k - 1], b = DITCH[k]; grow(mix(a[0], b[0], u) + (r2() < .5 ? -1 : 1) * (.5 + r2() * .35), mix(a[1], b[1], u) + (r2() - .5) * .8, .25 + r2() * .4); }
  for (let i = 0; i < 80; i++) grow(-34 + r2() * 35, WZ - .15 - r2() * .5, .2 + r2() * .4);
  for (let k = 0; k < 6; k++) for (let x = 5.2; x < 17; x += .42) if (r2() < .86) grow(x + r2() * .2, 19.4 + k * 1.75 + (r2() - .5) * .2, .2 + r2() * .16); // the beds
  for (let i = 0; i < 90; i++) grow(5 + r2() * 45, 33 + r2() * 18, .12 + r2() * .22);
  PALMS.forEach((o) => { if (o.z < 40) for (let i = 0; i < 3; i++) grow(o.x + (r2() - .5) * 1.5, o.z + (r2() - .7) * .8, .2 + r2() * .35); });
  const BAND = [[520, 26], [260, 32]].map(([z, n]) => Array.from({ length: n }, () => ({ x: -500 + r2() * 1100, w: 8 + r2() * 22, h: r2() < .35 ? 0 : 3 + r2() * 5, ph: 6 + r2() * 5, v: r2() * 3 | 0 })));
  // lightning: [p, screen x], each a brief stroke as the page passes p
  const FL = [[.012, .62], [.06, .18], [.108, .8], [.152, .4], [.205, .08], [.252, .58], [.33, .84], [.395, .12], [.6, .78], [.745, .1], [.885, .7]];
  const STARS = Array.from({ length: 240 }, () => { const a = r2() * TAU, q = Math.sqrt(r2()) * 1.05; return { u: Math.cos(a) * q, v: Math.sin(a) * q, r: .3 + r2() ** 4 * 1.1, a: .35 + r2() * .65, sp: .5 + r2() * 1.5, ph: r2() * TAU }; });
  const RIM = Array.from({ length: 26 }, (_, i) => ({ a: (i + r2() * .7) / 26 * TAU, d: .8 + r2() * .1, s: .14 + r2() * .1 }));
  const MIST = Array.from({ length: 22 }, (_, i) => ({ a: (i + r2() * .6) / 22 * TAU, d: 1.05 + r2() * .22, s: .5 + r2() * .5, ph: r2() * TAU }));
  const TS = 12, SPL = Array.from({ length: 230 }, () => ({ x: r2() * TS, z: r2() * TS, ph: r2(), sp: 1.3 + r2() * 1.3, k: .6 + r2() * .7 })); // splashes, on a tile of ground repeated under the camera

  // ---------- the earth: one tile of noise (6 m) with its slopes, in halved copies for the distance, and a map of the
  // ground (15 cm cells) saying where water lies, where the ground is grown over and where it is trodden ----------
  const TN = 512, PXM = TN / 6;
  function noiseTile() {
    const h = new Float32Array(TN * TN), r = own(5150);
    for (const [per, a] of [[4, .3], [8, .25], [16, .2], [32, .17], [64, .12], [128, .04]]) {
      const L = new Float32Array(per * per).map(() => r()), st = TN / per;
      for (let y = 0; y < TN; y++) {
        const gy = y / st, y0 = gy | 0, fy = smooth(gy - y0), ra = y0 * per, rb = ((y0 + 1) % per) * per;
        for (let x = 0; x < TN; x++) { const gx = x / st, x0 = gx | 0, x1 = (x0 + 1) % per, fx = smooth(gx - x0); const p = L[ra + x0], q = L[rb + x0]; h[y * TN + x] += a * mix(p + (L[ra + x1] - p) * fx, q + (L[rb + x1] - q) * fx, fy); }
      }
    }
    let m = 0, s = 0; for (const v of h) m += v; m /= h.length; for (const v of h) s += (v - m) ** 2; s = Math.sqrt(s / h.length);
    for (let i = 0; i < h.length; i++) h[i] = c01(.5 + (h[i] - m) / s * .2);
    return h;
  }
  function mips(h0) {
    const nx = new Float32Array(TN * TN), nz = new Float32Array(TN * TN), M = TN - 1;
    for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) { const i = y * TN + x; nx[i] = (h0[y * TN + ((x - 1) & M)] - h0[y * TN + ((x + 1) & M)]) * 5; nz[i] = (h0[((y - 1) & M) * TN + x] - h0[((y + 1) & M) * TN + x]) * 5; }
    const out = [{ n: TN, h: h0, nx, nz }];
    const half = (a, n) => { const m = n / 2, b = new Float32Array(m * m); for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const i = y * 2 * n + x * 2; b[y * m + x] = (a[i] + a[i + 1] + a[i + n] + a[i + n + 1]) / 4; } return b; };
    for (let n = TN; n > 16; n /= 2) { const l = out[out.length - 1]; out.push({ n: n / 2, h: half(l.h, n), nx: half(l.nx, n), nz: half(l.nz, n) }); }
    return out;
  }
  const MX = -42, MZ = 4, MC = 1 / .15, MW = 660, MH = 440;
  function groundMap(h) {
    const wat = new Float32Array(MW * MH), grn = new Float32Array(MW * MH), M = TN - 1;
    for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) {
      const x = MX + i / MC, z = MZ + j / MC, k = j * MW + i;
      const n = h[((z * 23 & M) * TN) + (x * 17 & M)] * .7 + h[((z * 61 + 90 & M) * TN) + (x * 47 + 200 & M)] * .3; // where the ground dips
      let w = (n - .565) * 6, g = 0;
      const d = segD(x, z, BP.P);
      if (d < 1.6) { const rut = Math.exp(-(((d - .55) / .2) ** 2)); w = Math.max(w - .4, -1.1 + rut * (1.15 + (n - .5) * 5)); } // the trodden way, water in its ruts
      const c = z < 31 && x < -3.5 ? segD(x, z, DITCH) : 9;
      if (c < 1) w = Math.max(c < .55 ? 2.4 * (1 - c / .4) : -1.2, c < .62 ? -1.2 : w); // the channel between its banks
      if (x > 4.6 && x < 17.5 && z > 18.4 && z < 29.4) { const f = Math.cos((z - 19.4) / 1.75 * TAU); w = -.35 - f * .75 + (n - .5) * 3; g = c01(f - .2 + (n - .5) * 3) * .5; } // furrows between the beds
      if (x < 1.4 && z < WZ && c > .5 && d > .8) g = Math.max(g, c01((n - .3) * 1.6) * (w > 0 ? 0 : .75));
      const s = Math.hypot(x - SPOT[0], z - SPOT[1]); if (s < RS + .7) { w -= 3 * (1 - smooth(seg(s, RS, RS + .7))); g *= smooth(seg(s, RS, RS + .7)); }
      wat[k] = w; grn[k] = g;
    }
    for (const o of HOUSES) for (let j = Math.max(0, (o.z0 - MZ) * MC | 0); j < Math.min(MH, (o.z1 - MZ) * MC); j++) for (let i = Math.max(0, (o.x0 - MX) * MC | 0); i < Math.min(MW, (o.x1 - MX) * MC); i++) wat[j * MW + i] = -9; // no rain lands inside a house
    return { wat, grn };
  }

  // the wet ground as pixels, from the horizon down. L: the lights [x, z, colour, strength, reach in m]
  function groundRaster(st, C, L, sky, fl, open) {
    const { W, H, CY, CX, F, EX, EY, EZ } = C, top = Math.ceil(CY), gh = H - top; if (gh < 4) return;
    const q = Math.min(.62, Math.sqrt(118e3 / (W * H * .42))), BW = Math.ceil(W * q), BM = Math.ceil(H * .52 * q), BH = Math.min(BM, Math.ceil(gh * q)); // one buffer for every camera height
    if (!st.gr || st.gr.width !== BW || st.gr.height !== BM) { st.gr = mk(BW, BM); st.grg = st.gr.getContext('2d'); st.gri = st.grg.createImageData(BW, BM); st.grp = new Uint32Array(st.gri.data.buffer); }
    const px = st.grp, { wat, grn } = st.map, ls = L.filter((l) => l[3] > .005).map(([x, z, c, a, reach]) => ({ x, z, r: c[0] * a / 62, g: c[1] * a / 62, b: c[2] * a / 62, R2: reach * reach, sx: (CX + (x - EX) * F / Math.max(.5, z - EZ)) * q, sw: .42 * F / Math.max(.5, z - EZ) * q }));
    const nl = ls.length, sr = sky[0], sg = sky[1], sb = sky[2], dry = open > .01, R2 = RS * RS;
    const ar = .82 + fl * 1.1, ag = .92 + fl * 1.22, ab = 1.2 + fl * 1.45;
    for (let j = 0; j < BH; j++) {
      const y = top + (j + .5) / q, zc = EY * F / (y - CY), z = EZ + zc, stp = zc / (F * q), fog = 1 - Math.exp(-zc / 46);
      const foot = Math.sqrt(stp * (zc * stp / EY + .001)) * PXM, lv = Math.max(0, Math.min(5, Math.round(Math.log2(foot + .001) + .7))), T = st.mip[lv], n = T.n, m = n - 1, sc = n / 6, th = T.h, tx = T.nx, tz = T.nz;
      const uz = z * sc + n * 64, fv = uz - (uz | 0), fine = zc < 11, vj = ((uz | 0) & m) * n, vk = ((uz | 0) + 1 & m) * n, fz = (z - MZ) * MC, mj = Math.min(MH - 2, fz | 0) * MW, kz = fz - (fz | 0), inz = fz >= 0 && fz < MH - 1, near = zc < 22;
      const graze = Math.min(1, .25 + zc * .035), dz0 = z - SPOT[1], fr = FOG[0], fg = FOG[1], fb = FOG[2], K = 1 - fog;
      let x = EX + (.5 / q - CX) * zc / F;
      for (let i = 0, o = j * BW; i < BW; i++, x += stp, o++) {
        const ux = x * sc + n * 64, a = vj + ((ux | 0) & m), nx = tx[a], nz = tz[a], mx = (x - MX) * MC; let h = th[a];
        if (fine) { const f = ux - (ux | 0), b = vj + ((ux | 0) + 1 & m), c = vk + (a - vj), e = vk + (b - vj), t0 = h + (th[b] - h) * f; h = t0 + (th[c] + (th[e] - th[c]) * f - t0) * fv; }
        let w = -.6 + (h - .5) * 2, gr = 0;
        if (inz && mx >= 0 && mx < MW - 1) { const mi = mx | 0, k = mj + mi; if (near) { const f = mx - mi, A = wat[k], B = wat[k + MW]; w = A + (wat[k + 1] - A) * f; w += (B + (wat[k + MW + 1] - B) * f - w) * kz; } else w = wat[k]; gr = grn[k]; }
        let wl = w * .8 + (.5 - h) * 1.5, dk = 0;
        if (dry) { const dx = x - SPOT[0], d2 = (dx * dx + dz0 * dz0) / R2 + (h - .5) * .5; if (d2 < 1.25) { dk = d2 < .75 ? 1 : (1.25 - d2) * 2; dk *= open; wl -= dk * 3; } }
        const wa = wl <= 0 ? 0 : wl >= .3 ? 1 : wl / .3, up = .62 + h * .55 + (nz * .5 - nx * .16);
        // wet earth: the sky's own light, a sheen where a slope leans away from us toward the bright horizon
        const lum = up > 0 ? up : 0, sheen = (nz > 0 ? nz * nz * 1.5 : 0) * graze * (1 - dk) + .1 * graze;
        const b0 = .55 + h * .8;
        let r = (50 - 18 * gr + 34 * dk) * b0, g = (45 + 6 * gr + 32 * dk) * b0, b = (43 - 14 * gr + 34 * dk) * b0;
        let lr = ar * lum, lg = ag * lum, lb = ab * lum, pr = 0, pg = 0, pb = 0;
        if (dk > 0) { const k = dk * (1 - fl * .75); lr += .92 * k; lg += 1.02 * k; lb += 1.2 * k; }
        for (let k = 0; k < nl; k++) {
          const l = ls[k], dx = l.x - x, dz = l.z - z, d2 = dx * dx + dz * dz; let e = 0;
          if (d2 < l.R2) { const f = 1 - d2 / l.R2, iv = 1 / Math.sqrt(d2 + .8), nd = (dx * nx + .9 + dz * nz) * iv; e = f * f / (1 + d2 * .3) * (nd > 0 ? nd : 0); lr += l.r * e; lg += l.g * e; lb += l.b * e; }
          if (dz > -.3) { const s = (i - l.sx) / (l.sw * (1 + dz * .1)), v = s * s; if (v < 8) { const gl = (1 - v / 8) ** 3 * (.1 + (nz > .12 ? (nz - .12) * 2.2 : 0)) * Math.exp(-dz * .22) * (1 - dk); pr += l.r * gl; pg += l.g * gl; pb += l.b * gl; } }
        }
        const ed = wa * (1 - wa) * 2.2; // the bright lip of a puddle
        r = r * lr + sr * (sheen + ed * .5) + pr * 46; g = g * lg + sg * (sheen + ed * .5) + pg * 46; b = b * lb + sb * (sheen + ed * .5) + pb * 46;
        if (wa > 0) { r += (16 - r) * wa * .8; g += (19 - g) * wa * .8; b += (28 - b) * wa * .8; }
        r = r * K + fr * fog; g = g * K + fg * fog; b = b * K + fb * fog;
        if (r > 170) r = 170 + (r - 170) * .4; if (g > 170) g = 170 + (g - 170) * .4; if (b > 176) b = 176 + (b - 176) * .4; // a soft shoulder on the brightest earth
        const al = 255 - wa * 205 * K;
        px[o] = al << 24 | (b > 255 ? 255 : b) << 16 | (g > 255 ? 255 : g) << 8 | (r > 255 ? 255 : r);
      }
    }
    st.grg.putImageData(st.gri, 0, 0, 0, 0, BW, BH);
    st.g.drawImage(st.gr, 0, 0, W * q, BH, 0, top, W, BH / q);
  }

  // ---------- cached sprites ----------
  // a date palm bent by the storm, base at (270, 600) of 470 × 640, its fronds swept to the left. ink: [trunk, trunk's lit
  // edge, far fronds, near fronds, the fronds the sky catches]; a missing ink leaves that part out
  function palmSprite(seed, sc, ink) {
    const c = mk(470 * sc, 640 * sc), g = c.getContext('2d'), r = own(seed), lean = -14 - r() * 26, cx = 270 + lean, cy = 142 + r() * 14;
    g.scale(sc, sc); g.lineCap = 'round';
    const tx = (u) => 270 + lean * u * u + Math.sin(u * 3 + seed) * 3, ty = (u) => mix(640, cy + 4, u), tw = (u) => mix(15, 7.5, u ** .7) + (u < .08 ? (.08 - u) * 90 : 0);
    const frond = (a, L, col, wt) => {
      const ux = Math.cos(a), up = -Math.sin(a), ex = cx + ux * L * .5 - L * .06, ey = cy - up * L * .5 - L * .06, qx = cx + ux * L * .86 - L * .36, qy = cy - up * L * .5 + L * (.2 + .42 * (1 - Math.abs(up)));
      g.strokeStyle = col; g.lineWidth = 2.6 * wt; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, qx, qy); g.stroke();
      g.lineWidth = 1.25 * wt; g.beginPath();
      for (let j = 3; j <= 30; j++) {
        const s = j / 30, i = 1 - s, X = i * i * cx + 2 * i * s * ex + s * s * qx, Y = i * i * cy + 2 * i * s * ey + s * s * qy, dx = 2 * i * (ex - cx) + 2 * s * (qx - ex), dy = 2 * i * (ey - cy) + 2 * s * (qy - ey), dl = Math.hypot(dx, dy) || 1, tX = dx / dl, tY = dy / dl;
        const l = L * .27 * Math.sin(Math.PI * Math.min(1, .12 + s * .93)) ** .7 * (.8 + r() * .35);
        for (const sd of [-1, 1]) { const vx = tX * .62 - tY * sd * .72 - .26, vy = tY * .62 + tX * sd * .72 + .34; g.moveTo(X, Y); g.quadraticCurveTo(X + vx * l * .55, Y + vy * l * .45, X + vx * l, Y + vy * l + l * .16); }
      }
      g.stroke();
    };
    const N = 15, F1 = Array.from({ length: N }, (_, i) => [-Math.PI * (-.12 + 1.24 * i / (N - 1)) + (r() - .5) * .16, 150 + r() * 34]);
    if (ink[2]) for (let i = 0; i < 11; i++) frond(-Math.PI * (-.2 + 1.4 * i / 10) + (r() - .5) * .2, 118 + r() * 30, ink[2], 1.1);
    if (ink[0]) { // the trunk: a round of old leaf bases, darker to the left
      g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(tx(i / 20) - tw(i / 20), ty(i / 20)); for (let i = 20; i >= 0; i--) g.lineTo(tx(i / 20) + tw(i / 20), ty(i / 20)); g.closePath(); g.fillStyle = ink[0]; g.fill();
      if (ink[1]) for (let y = 636, k = 0; y > cy + 12; y -= 11, k++) {
        const u = (640 - y) / (636 - cy), x = tx(u), w = tw(u); g.fillStyle = ink[1];
        for (let i = -1; i <= 1; i++) { const X = x + (i + (k % 2 ? .5 : 0)) * w * .72; if (Math.abs(X - x) > w) continue; g.globalAlpha = c01(.32 + (X - x) / w * .4); g.beginPath(); g.moveTo(X - w * .34, y - 3); g.lineTo(X, y - 12); g.lineTo(X + w * .34, y - 3); g.lineTo(X, y); g.fill(); }
      }
      g.globalAlpha = 1;
    } else if (ink[1]) for (const sd of [-1, 1]) { g.strokeStyle = ink[1]; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(tx(i / 20) + sd * (tw(i / 20) - 1), ty(i / 20)); g.stroke(); }
    if (ink[3]) { F1.forEach(([a, L]) => frond(a, L, ink[3], 1)); for (let i = 0; i < 9; i++) { g.strokeStyle = ink[3]; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + (i - 4) * 4, cy + 14, cx + (i - 4) * 5 - 6, cy + 30 + r() * 18); g.stroke(); } }
    if (ink[4]) F1.forEach(([a, L], i) => { if (i > 3 && i < 13) frond(a, L * .97, ink[4], .5); });
    return c;
  }
  const FOG = [50, 59, 84], HAZE = [.05, .32, .58, .8], PSC = [.9, .5, .34, .24];
  const palmInks = (k) => [[17, 17, 23], [70, 72, 90], [13, 18, 25], [24, 34, 41], [66, 84, 102]].map((c) => rgb(mixc(c, FOG, k)));
  function tuftSprite(seed, a, b) { // a clump of low growth, blades bent to the left
    const c = mk(125, 94), g = c.getContext('2d'), r = own(seed); g.scale(1.3, 1.3);
    for (let i = 0; i < 52; i++) { const x = 34 + r() * 30, h = 20 + r() ** .7 * 46, tx = x - 6 - r() * 24 + (x - 48) * .8, w = .7 + r() * .9; const y = 70 - Math.abs(x - 48) * .22 - r() * 4; g.fillStyle = r() < .6 ? a : b; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - 1, y - h * .8, tx, y - h * .8 + r() * 10); g.quadraticCurveTo(x + 3, y - h * .62, x + w, y); g.fill(); }
    return c;
  }
  const soft = (col, stops) => { const c = mk(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, a]) => q.addColorStop(o, rgb(col, a))); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return c; };
  // one row of pixels: how light (or its absence) falls off across a round shaft seen from the side
  const profile = (col, f) => { const c = mk(256, 1), g = c.getContext('2d'), d = g.createImageData(256, 1); for (let i = 0; i < 256; i++) d.data.set([...col, 255 * c01(f(Math.abs((i + .5) / 128 - 1)))], i * 4); g.putImageData(d, 0, 0); return c; };
  // stretch that row down a leaning shaft, from (x0, y0) half-width w0 to (x1, y1) half-width w1
  function shaft(g, row, x0, y0, w0, x1, y1, w1, alpha) {
    const n = Math.max(1, Math.round((y1 - y0) / 5)), a0 = g.globalAlpha;
    for (let i = 0; i < n; i++) { const ya = Math.round(mix(y0, y1, i / n)), yb = Math.round(mix(y0, y1, (i + 1) / n)), u = (i + .5) / n, w = mix(w0, w1, u), a = alpha(u); if (a > .002) { g.globalAlpha = a0 * c01(a); g.drawImage(row, mix(x0, x1, u) - w, ya, w * 2, yb - ya); } }
    g.globalAlpha = a0;
  }
  function rainTile(n, l0, l1) { // slanted streaks, wrapped so the tile repeats; each fades in toward its lower end
    const c = mk(256, 256), g = c.getContext('2d'), r = own(n * 31);
    for (let i = 0; i < n; i++) {
      const x = r() * 256, y = r() * 256, l = l0 + r() * (l1 - l0), dx = -l * .2, a = .22 + r() * .6; g.lineWidth = .6 + r() * .8;
      for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const X = x + ox, Y = y + oy; if (X < -60 || X > 320 || Y < -120 || Y > 260) continue; const q = g.createLinearGradient(X, Y, X + dx, Y + l); q.addColorStop(0, 'rgba(206,216,236,0)'); q.addColorStop(1, `rgba(206,216,236,${a.toFixed(2)})`); g.strokeStyle = q; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + dx, Y + l); g.stroke(); }
    }
    return c;
  }
  function brickTex() {
    const c = mk(256, 256), g = c.getContext('2d'), r = own(5151);
    for (let i = 0; i < 26; i++) { const x = r() * 256, y = r() * 256, rr = 10 + r() * 40; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rr); const a = r() < .5 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.07)'; q.addColorStop(0, a); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x + ox - rr, y + oy - rr, rr * 2, rr * 2); } }
    for (let y = 0; y < 256; y += 16) { const o = (y / 16) % 2 ? 0 : 20; for (let x = o - 40; x < 256; x += 40) { g.fillStyle = r() < .5 ? `rgba(255,240,225,${(r() * .07).toFixed(3)})` : `rgba(0,0,0,${(r() * .16).toFixed(3)})`; g.fillRect(x + 1, y + 1, 38, 14); g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(x + 1, y + 14 + r(), 39, 1.4); g.fillRect(x + 39 + r(), y + 1, 1.3, 14); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x + 1, y + 1, 38, 1); } }
    return c;
  }
  // the storm deck, tiling across: billows large overhead and pressed into bars toward the horizon. lit: the same cloud
  // with lightning inside it, bright where it is thin
  function cloudTex(w, h, tile, lit) {
    const c = mk(w / 2.6, h / 2.6), g = c.getContext('2d'), W = c.width, H = c.height, d = g.createImageData(W, H), M = TN - 1;
    const at = (u, v) => { u = u * TN + TN * 8; v = v * TN + TN * 8; const x = u | 0, y = v | 0, fx = u - x, fy = v - y, a = (y & M) * TN, b = (y + 1 & M) * TN, x0 = x & M, x1 = x + 1 & M; return mix(mix(tile[a + x0], tile[a + x1], fx), mix(tile[b + x0], tile[b + x1], fx), fy); };
    for (let y = 0; y < H; y++) {
      const v = y / H, dp = .3 / (1.16 - v) * Math.max(1, h / w / .31) ** .8, lo = mixc([13, 17, 29], [42, 50, 73], v ** 1.5), hi = mixc([48, 57, 84], [78, 89, 120], v);
      for (let x = 0; x < W; x++) {
        const u = x / W, wob = at(u, dp * .5 + .4) - .5, n = at(u + wob * .05, dp + wob * .06) * .62 + at(u * 2 + .3, dp * 2.1 + wob * .1) * .38, k = smooth(c01((n - .33) * 2.7)), i = (y * W + x) * 4;
        const C = lit ? mixc([44, 48, 84], [196, 206, 250], k ** 1.6) : mixc(lo, hi, k * .85);
        d.data[i] = C[0]; d.data[i + 1] = C[1]; d.data[i + 2] = C[2]; d.data[i + 3] = 255;
      }
    }
    g.putImageData(d, 0, 0); return c;
  }

  const WARM = [255, 206, 138], LAMP = [255, 160, 80], STAR = [176, 194, 240];
  function kit(st, g) { // everything painted once
    st.tile = noiseTile(); st.mip = mips(st.tile); st.map = groundMap(st.tile);
    st.palm = [11, 23, 37].map((s) => HAZE.map((k, i) => palmSprite(s, PSC[i], palmInks(k))));
    st.palmRim = [11, 23, 37].map((s) => palmSprite(s, .5, [null, 'rgba(206,218,255,.9)', null, null, 'rgba(206,218,255,.8)']));
    st.palmWarm = [11, 23, 37].map((s) => { // the light of the walkers climbing a trunk
      const c = palmSprite(s, .34, ['rgb(46,32,18)', 'rgb(150,108,58)', null, null, 'rgba(120,96,56,.6)']), w = c.getContext('2d'), q = w.createLinearGradient(0, 640, 0, 190);
      q.addColorStop(0, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); w.globalCompositeOperation = 'destination-in'; w.fillStyle = q; w.fillRect(0, 0, 470, 640); return c;
    });
    st.tuft = [3, 5, 7, 9].map((s) => ({ base: [.04, .3].map((k) => tuftSprite(s, rgb(mixc([25, 36, 38], FOG, k)), rgb(mixc([39, 54, 57], FOG, k)))), warm: tuftSprite(s, 'rgba(60,46,24,.5)', 'rgb(168,146,82)'), rim: tuftSprite(s, 'rgba(120,132,170,.3)', 'rgba(200,212,250,.9)') }));
    const fall = [[0, 1], [.25, .4], [.55, .1], [1, 0]];
    st.warmDot = soft(WARM, fall); st.lampDot = soft(LAMP, fall); st.flashDot = soft([186, 196, 250], fall); st.mistDot = soft([150, 166, 208], [[0, .8], [.4, .34], [1, 0]]);
    st.hole = soft([0, 0, 0], [[0, 1], [.8, 1], [.97, 0], [1, 0]]); st.puff = soft([0, 0, 0], [[0, 1], [.4, .8], [1, 0]]);
    const round = (e) => (u) => Math.max(0, 1 - u * u) ** e;
    st.rowWarm = profile(WARM, round(1.6)); st.rowStar = profile(STAR, round(1.5)); st.rowRain = profile([74, 86, 118], round(2)); st.rowCut = profile([0, 0, 0], (u) => 1 - smooth(seg(u, .84, 1)));
    st.grain = g.createPattern(grainTile(), 'repeat'); st.brick = g.createPattern(brickTex(), 'repeat');
    for (const k of ['r', 's', 'm']) { st[k + 'c'] = mk(1, 1); st[k + 'g'] = st[k + 'c'].getContext('2d'); } // the rain, the sky, the mirror
    st.tiles = [rainTile(130, 9, 20), rainTile(80, 18, 40), rainTile(26, 40, 84)].map((c) => st.rg.createPattern(c, 'repeat'));
  }

  S.hadiqa = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      let g = st.g; // the mirror pass points this at the mirror's own canvas for a moment
      const d = cv.width / W, wide = W >= 820;
      if (!st.palm) kit(st, g);
      if (st.W !== W || st.H !== H) { st.W = W; st.H = H; st.cloud = cloudTex(W * 1.4, H * .7, st.tile, false); st.cloudL = cloudTex(W * 1.4, H * .7, st.tile, true); }
      for (const [c, k] of [[st.rc, 1], [st.sc, .5], [st.mc, .35]]) { const w = Math.ceil(cv.width * k), h = Math.ceil(cv.height * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }
      g.setTransform(d, 0, 0, d, 0, 0);

      // ---------- who is where ----------
      const sB = BP.len * ease.io(seg(p, .045, .3)), boys = at(BP, sB);
      const sit = smooth(seg(p, .415, .432)), lie = smooth(seg(p, .44, .458)), lift = smooth(seg(p, .785, .83));
      const sP = PP.len * ease.io(seg(p, .555, .705)), carry = ease.io(seg(p, .835, 1.08));
      const pro = p < .835 ? at(PP, sP) : [mix(STP[0], HOME[0], carry), mix(STP[1], HOME[1], carry)];
      const proOn = smooth(seg(p, .54, .57));

      // ---------- camera ----------
      const K = wide
        ? [[-.05, 15, 3.6, .5], [.04, 12.5, 2.8, .54], [.12, 9.5, 2, .58], [.27, 8.4, 1.6, .6], [.36, 7.6, 1.4, .62], [.46, 6.2, 1.12, .66], [.54, 6.5, 1.12, .66], [.62, 9.4, 1.35, .64], [.74, 8.6, 1.4, .64], [.82, 7.8, 1.5, .62], [.92, 8.4, 1.55, .61], [1.05, 9.4, 1.6, .6]]
        : [[-.05, 17, 3.8, .62], [.04, 14, 3, .66], [.12, 11, 2.1, .7], [.27, 9.6, 1.7, .72], [.46, 7.6, 1.2, .76], [.54, 7.8, 1.2, .76], [.62, 10.6, 1.4, .75], [.82, 9.4, 1.6, .73], [1.05, 10.8, 1.7, .71]];
      const [dist, ey, cyf] = keyAt(K, p);
      const kS = smooth(seg(p, .27, .38)), kA = smooth(seg(p, .6, .72)) * .3 * (1 - smooth(seg(p, .78, .86))), kC = smooth(seg(p, .8, .92));
      let fx = mix(boys[0], SPOT[0], kS), fz = mix(boys[1], SPOT[1], kS);
      fx = mix(fx, pro[0], kA + kC * (1 - kA)); fz = mix(fz, pro[1], kC);
      const Hc = Math.min(H, Math.max(innerHeight, W * .75)), Y0 = H - Hc; // the frame: the lowest viewport-high band of a taller (reduced-motion) canvas
      const F = wide ? Hc * 1.08 : Math.min(Hc * .9, W * 1.9), CX = W * .5, CY = Y0 + Hc * cyf, EY = ey, EZ = fz - dist, xt = wide ? .37 : .5;
      const EX = fx - (xt * W - CX) * dist / F;
      let PX = 0, PY = 0, PS = 0, q;
      const pj = (x, y, z) => { const zc = z - EZ; if (zc < .4) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
      const fogK = (z) => 1 - Math.exp(-Math.max(0, z - EZ) / 50);
      const glow = (img, x, y, rx, ry, a) => { if (a <= .003) return; g.save(); g.globalAlpha *= Math.min(1, a); g.globalCompositeOperation = 'lighter'; g.drawImage(img, x - rx, y - ry, rx * 2, ry * 2); g.restore(); };

      // ---------- light: lightning keyed on p, a faint far flicker on t ----------
      let fl = 0, flX = .5, fi = 0;
      FL.forEach(([fp, x], i) => { const f = Math.exp(-(((p - fp) / .0042) ** 2)) + .5 * Math.exp(-(((p - fp - .0075) / .0025) ** 2)); if (f > fl) { fl = f; flX = x; fi = i; } });
      fl = c01(fl);
      const tf = t > 0 ? c01((Math.sin(t * 1.3) * Math.sin(t * 3.7 + 2) * Math.sin(t * .53 + 1) - .5) * 3) * .3 : 0;
      const open = ease.io(seg(p, .43, .56)) * (1 - smooth(seg(p, .97, 1.05))); // the plate of clear sky
      const beamB = smooth(seg(p, .035, .085)) * (1 - smooth(seg(p, .43, .5))), beamP = proOn;
      const WALK = [[boys[0], boys[1], WARM, beamB * .95, 6.5], [pro[0], pro[1], WARM, beamP * 1.05, 7.5]]; // the lights that walk: x, z, colour, strength, reach
      // the plate: it stands over the sleepers, leaning the way the rain falls
      const spot = pj(SPOT[0], 0, SPOT[1]) ? [PX, PY] : [W * .4, H * .8], brx = RS * PS;
      const hy = Y0 + (wide ? Hc * .15 : Hc * .5), hx = spot[0] + (spot[1] - hy) * (wide ? .11 : .05), hrx = (wide ? W * .165 : W * .36) * (.25 + .75 * open), hry = hrx * (wide ? .33 : .3);

      // ---------- sky: the clear night behind, the storm deck over it, the plate cut out of the deck ----------
      if (open > 0) {
        q = g.createLinearGradient(0, hy - hry, 0, hy + hry); q.addColorStop(0, '#0a1230'); q.addColorStop(1, '#21336a'); g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
        g.save(); g.translate(hx, hy); g.rotate(-.35); q = g.createLinearGradient(0, -hry * .6, 0, hry * .6); q.addColorStop(0, 'rgba(160,178,236,0)'); q.addColorStop(.5, 'rgba(160,178,236,.2)'); q.addColorStop(1, 'rgba(160,178,236,0)'); g.fillStyle = q; g.fillRect(-hrx * 1.1, -hry * .6, hrx * 2.2, hry * 1.2); g.restore(); // a pale band of the far stars
        g.fillStyle = '#eef2ff';
        for (const s of STARS) { const x = hx + s.u * hrx, y = hy + s.v * hry, r = s.r * (wide ? 1 : .8); g.globalAlpha = s.a * (t > 0 ? .7 + .3 * Math.sin(t * s.sp + s.ph) : .9); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (s.r > .9) glow(st.flashDot, x, y, 6, 6, .6); }
        g.globalAlpha = 1;
      }
      const sg = st.sg, cw = W * 1.4, ch = CY + H * .05, ox = -(((EX * 2 + t * 2.5) % cw) + cw) % cw;
      sg.setTransform(d / 2, 0, 0, d / 2, 0, 0); sg.clearRect(0, 0, W, H);
      const deck = (img, a) => { sg.globalAlpha = a; sg.drawImage(img, ox, 0, cw, ch); sg.drawImage(img, ox + cw, 0, cw, ch); sg.globalAlpha = 1; };
      deck(st.cloud, 1); if (fl + tf > .01) deck(st.cloudL, c01(fl * .62 + tf * .3));
      if (open > 0) {
        sg.save(); sg.translate(hx, hy); sg.scale(hrx, hry); sg.globalCompositeOperation = 'destination-out'; sg.globalAlpha = c01(open * 1.6);
        sg.drawImage(st.hole, -1, -1, 2, 2); RIM.forEach((b) => sg.drawImage(st.puff, Math.cos(b.a) * b.d - b.s, Math.sin(b.a) * b.d - b.s * 1.2, b.s * 2, b.s * 2.4));
        sg.globalCompositeOperation = 'source-atop'; sg.globalAlpha = 1; // the cloud round the plate takes the starlight: a silver lip, thicker on its far side
        q = sg.createRadialGradient(0, .1, .74, 0, .16, 1.75); q.addColorStop(0, `rgba(232,238,255,${(1 * open).toFixed(3)})`); q.addColorStop(.18, `rgba(192,206,246,${(.66 * open).toFixed(3)})`); q.addColorStop(.45, `rgba(136,154,206,${(.24 * open).toFixed(3)})`); q.addColorStop(1, 'rgba(130,148,200,0)');
        sg.fillStyle = q; sg.fillRect(-2, -2, 4, 4); sg.restore();
      }
      g.drawImage(st.sc, 0, 0, W, H);
      const bolt = () => { // a jagged channel from the cloud base to beyond the town, with forks; the cloud glows round its root
        if (fl <= .02) return;
        const r = rng(fi * 97 + 5), x0 = flX * W, y0 = CY * .22, pts = [[x0, y0]], step = (CY - y0) / 26;
        let x = x0, y = y0; while (y < CY - 3) { y = Math.min(CY - 2, y + step * (.6 + r() * .8)); x += (r() - .5) * Math.min(W, H) * .034; pts.push([x, y]); }
        const forks = [4, 9, 14].map((k0, j) => { const dir = r() < .5 ? -1 : 1, b0 = pts[Math.min(pts.length - 2, k0 + (r() * 4 | 0))], br = [b0]; let [bx, by] = b0; for (let i = 0; i < 9 - j * 2; i++) { bx += dir * W * (.003 + r() * .012); by += step * (.3 + r() * .8); br.push([bx, by]); } return br; });
        glow(st.flashDot, x0, y0, W * .5, CY * .75, .75 * fl); glow(st.flashDot, x, CY, W * .3, CY * .3, .5 * fl);
        g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
        const run = (P) => { g.beginPath(); P.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.stroke(); };
        for (const [lw, a] of [[11, .1], [4.5, .3], [1.6, 1]]) { g.strokeStyle = `rgba(226,232,255,${(a * fl).toFixed(3)})`; g.lineWidth = lw; run(pts); g.lineWidth = lw * .5; g.strokeStyle = `rgba(214,222,255,${(a * fl * .7).toFixed(3)})`; forks.forEach(run); }
        g.globalCompositeOperation = 'source-over';
      };
      bolt(); glow(st.flashDot, W * .8, CY, W * .4, CY * .6, .4 * tf);

      // ---------- far bands: the town and the gardens fading into the rain ----------
      BAND.forEach((band, bi) => {
        const z = [520, 260][bi], s = F / (z - EZ);
        g.fillStyle = rgb(mixc(mixc([18, 21, 31], FOG, [.72, .5][bi]), [130, 138, 170], fl * .25));
        for (const o of band) {
          const x = CX + (o.x - EX) * s; if (x < -o.w * s - 60 || x > W + 60) continue;
          if (o.h) g.fillRect(x, CY - (o.h - EY) * s, o.w * s, o.h * s + 2);
          else { const ph = o.ph * s; g.drawImage(st.palm[o.v][3], x - ph * .45, CY + EY * s - ph, ph * 470 / 600, ph * 640 / 600); }
        }
      });

      // ---------- what stands: houses, the wall and its gate, palms, low growth. Each item: [z, painter, left out of the water] ----------
      const items = [];
      const lit = (base, z) => mixc(mixc(base, FOG, fogK(z)), [140, 148, 180], c01(fl * .3 + tf * .1));
      const quad = (pts) => { g.beginPath(); let y0 = 1e9, y1 = -1e9; pts.forEach(([x, y, z], i) => { pj(x, y, z); y0 = Math.min(y0, PY); y1 = Math.max(y1, PY); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); return [y0, y1]; };
      const face = (pts, cTop, cBot) => { const [y0, y1] = quad(pts); q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, rgb(cTop)); q.addColorStop(1, rgb(cBot || cTop)); g.fillStyle = q; g.fill(); };
      const mud = (x0, z, k) => { // the brick tile over the face just traced, scaled to its distance (64 px a metre)
        if (k < .05 || !pj(x0, 0, z)) return; const sc = PS / 64; st.brick.setTransform(new DOMMatrix([sc, 0, 0, sc, PX, PY]));
        g.globalAlpha = k * .9; g.fillStyle = st.brick; g.fill(); g.globalAlpha = 1;
      };
      const warmed = (z) => { for (const [x, lz, , a] of WALK) { const dz = z - lz, k = a * Math.exp(-dz / 4.5); if (dz < -.2 || k < .02 || !pj(x, .8, z)) continue; g.save(); g.clip(); glow(st.warmDot, PX, PY, (3.4 + dz * .5) * PS, (2.8 + dz * .4) * PS, k * .5); g.restore(); } }; // the walkers' light on the face just traced
      const near = (x, z, r) => c01(WALK.reduce((k, [lx, lz, , a]) => k + a * c01(1 - Math.hypot(x - lx, z - lz) / r), 0));
      const rect = (x0, x1, y0, y1, z, col) => { quad([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]); g.fillStyle = col; g.fill(); };
      const edge = (P, a, w) => { g.beginPath(); P.forEach(([x, y, z], i) => { pj(x, y, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.strokeStyle = rgb(mixc(lit([104, 114, 146], P[0][2]), [226, 234, 255], fl * .8 * (1 - fogK(P[0][2]))), a + fl * .3 * (1 - fogK(P[0][2]))); g.lineWidth = Math.max(1, w * PS); g.stroke(); }; // an edge that catches the sky
      for (const o of HOUSES) {
        if (o.z0 - EZ < 1.5) continue;
        items.push([o.z0 + .01, () => {
          if (!pj(o.x0, 0, o.z0)) return; const xl = PX; pj(o.x1, 0, o.z0); if (PX < -40 || xl > W + 40) return;
          const z = o.z0, wk = o.x1 - o.x0, sx = EX < o.x0 ? o.x0 : EX > o.x1 ? o.x1 : null;
          if (sx !== null) face([[sx, 0, o.z0], [sx, o.h, o.z0], [sx, o.h, o.z1], [sx, 0, o.z1]], lit([22, 22, 31], z), lit([10, 10, 15], z));
          if (EY > o.h) face([[o.x0, o.h, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x0, o.h, o.z1]], lit([54, 60, 80], z));
          face([[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1, o.h, o.z0], [o.x0, o.h, o.z0]], lit([54, 51, 60], z), lit([16, 16, 22], z)); mud(o.x0, o.z0, 1 - fogK(z)); warmed(z);
          rect(o.x0 - .1, o.x1 + .1, o.h - .24, o.h, o.z0 - .05, rgb(lit([50, 51, 65], z))); edge([[o.x0 - .1, o.h, o.z0 - .05], [o.x1 + .1, o.h, o.z0 - .05]], .7, .03);
          const dark = rgb(lit([7, 7, 11], z));
          g.fillStyle = rgb(lit([8, 8, 11], z), .35); // rain stains down the plaster, and the ends of the roof beams under the parapet
          for (let i = 0; i < 4; i++) { const u = ((o.x0 * 7.3 + i * 3.7) % 1 + 1) % 1, a = o.x0 + wk * (.08 + u * .84); quad([[a, o.h - .24, o.z0 - .03], [a + .25, o.h - .24, o.z0 - .03], [a + .2, o.h - 1.1 - u * 1.2, o.z0 - .03], [a + .05, o.h - 1.1 - u * 1.2, o.z0 - .03]]); g.fill(); }
          if (pj(o.x0, o.h - .32, o.z0 - .04) && PS > 6) { const s = PS; g.fillStyle = dark; for (let a = o.x0 + .5; a < o.x1 - .3; a += .9) { pj(a, o.h - .32, o.z0 - .04); g.fillRect(PX - .07 * s, PY - .07 * s, .14 * s, .12 * s); } }
          if (o.door && !o.lit) rect(o.door - .45, o.door + .45, 0, 1.85, o.z0 - .02, dark);
          if (o.win) rect(o.x0 + wk * o.win - .3, o.x0 + wk * o.win + .3, 2.2, 2.65, o.z0 - .02, dark);
          if (o.lit && pj((o.x0 + o.x1) / 2, 1.9, o.z0 - .02)) { const s = PS, k = 1 - fogK(z) * .8; g.fillStyle = rgb(mixc([255, 170, 90], FOG, 1 - k)); g.fillRect(PX - .28 * s, PY - .3 * s, .56 * s, .5 * s); glow(st.lampDot, PX, PY, 2.4 * s, 2.4 * s, .5 * o.lit * k); }
          if (o === HOUSE0 && pj(o.door, 0, o.z0 - .02)) { // the door they come out of, a lamp inside
            const s = PS; glow(st.lampDot, PX, PY - 1.1 * s, 4.4 * s, 3.4 * s, .55);
            q = g.createRadialGradient(PX + .1 * s, PY - 1.15 * s, 0, PX, PY - 1.05 * s, 1.25 * s); q.addColorStop(0, 'rgb(255,226,166)'); q.addColorStop(.4, 'rgb(246,168,88)'); q.addColorStop(1, 'rgb(120,62,34)');
            g.fillStyle = q; g.fillRect(PX - .45 * s, PY - 1.9 * s, .9 * s, 1.9 * s);
            g.strokeStyle = 'rgb(34,24,20)'; g.lineWidth = .09 * s; g.beginPath(); g.moveTo(PX - .49 * s, PY); g.lineTo(PX - .49 * s, PY - 1.94 * s); g.lineTo(PX + .49 * s, PY - 1.94 * s); g.lineTo(PX + .49 * s, PY); g.stroke();
          }
        }]);
      }
      const wallRun = (xa, xb, top, tone) => { // a stretch of mud wall with a worn top
        const a = Math.max(xa, EX - (CX + 60) * (WZ - EZ) / F), b = Math.min(xb, EX + (W - CX + 60) * (WZ - EZ) / F); if (a >= b) return;
        const T = [[a, top(a), WZ]]; for (let x = Math.ceil(a / .45) * .45; x < b; x += .45) T.push([x, top(x), WZ]); T.push([b, top(b), WZ]);
        face([...T, ...T.slice().reverse().map(([x, y]) => [x, y, WZ + .5])], lit(tone, WZ));
        face([[a, 0, WZ], ...T, [b, 0, WZ]], lit([62, 56, 62], WZ), lit([18, 17, 22], WZ)); mud(-60, WZ, 1 - fogK(WZ)); warmed(WZ);
        edge(T, .6, .035);
      };
      if (WZ - EZ > 1.8) items.push([WZ, () => {
        wallRun(-90, WX, WALL, [70, 77, 102]); wallRun(GX + .5, GX + 5, STUB, [46, 47, 58]);
        const ZF = WZ - .12, post = (x0, x1, h) => { const sx = EX > x1 ? x1 : x0; face([[sx, 0, ZF], [sx, h, ZF], [sx, h, WZ + .5], [sx, 0, WZ + .5]], lit([24, 23, 30], WZ)); face([[x0, 0, ZF], [x1, 0, ZF], [x1, h, ZF], [x0, h, ZF]], lit([72, 65, 70], WZ), lit([22, 20, 26], WZ)); mud(x0, WZ, 1 - fogK(WZ)); warmed(ZF); edge([[x0, h, ZF], [x1, h, ZF]], .7, .035); };
        post(WX - .1, WX + .5, 2.15); post(GX, GX + .55, 2.05);
        quad([[WX - .35, 2.13, WZ - .16], [GX + .85, 2.03, WZ - .16], [GX + .85, 2.24, WZ - .16], [WX - .35, 2.36, WZ - .16]]); g.fillStyle = rgb(lit([34, 28, 28], WZ)); g.fill(); warmed(WZ - .16); edge([[WX - .35, 2.36, WZ - .16], [GX + .85, 2.24, WZ - .16]], .7, .03); // a palm log over the gate
        const L = (u, y) => [WX + .52 + u * .34, y, WZ - .1 - u * 1.5]; // its leaf, swung back into the garden
        face([L(0, .08), L(1, .08), L(1, 1.72), L(0, 1.8)], lit([58, 46, 42], WZ), lit([26, 21, 22], WZ)); warmed(WZ - .8);
        g.strokeStyle = 'rgba(8,7,10,.6)'; g.lineWidth = Math.max(1, .02 * PS); g.beginPath(); for (let i = 1; i < 5; i++) { pj(...L(i / 5, .08)); g.moveTo(PX, PY); pj(...L(i / 5, 1.76)); g.lineTo(PX, PY); } for (const y of [.45, 1.4]) { pj(...L(0, y)); g.moveTo(PX, PY); pj(...L(1, y)); g.lineTo(PX, PY); } g.stroke();
      }]);
      for (const [z, hm, a] of [[WZ + 5, 4.6, .34], [WZ + 26, 9, .4]]) items.push([z, () => { // rain haze lying in the gardens beyond the wall
        if (!pj(0, 0, z)) return; const y = PY, h = hm * PS; q = g.createLinearGradient(0, y - h, 0, y + h * .1); q.addColorStop(0, rgb(FOG, 0)); q.addColorStop(.7, rgb(mixc(FOG, [140, 150, 190], fl * .5), a)); q.addColorStop(1, rgb(FOG, 0)); g.fillStyle = q; g.fillRect(0, y - h, W, h * 1.1);
      }, 1]);
      for (const o of PALMS) {
        if (o.z - EZ < 2.2) continue;
        items.push([o.z, () => {
          if (!pj(o.x, 0, o.z)) return; const hp = o.h * PS; if (hp > H * 3.5 || PX + hp * .5 < 0 || PX - hp * .6 > W) return;
          const k = fogK(o.z), i = k < .2 ? 0 : k < .46 ? 1 : k < .7 ? 2 : 3, sw = .035 + .03 * Math.sin(t * 1.6 + o.s) + .014 * Math.sin(t * 4.1 + o.s * 2), wk = near(o.x, o.z, 7);
          g.save(); g.translate(PX, PY); g.transform(1, 0, sw, 1, 0, 0);
          const put = (img, a) => { g.globalAlpha = a; g.drawImage(img, -hp * .45, -hp, hp * 470 / 600, hp * 640 / 600); };
          put(st.palm[o.v][i], 1); g.globalCompositeOperation = 'lighter';
          if (fl > .02) put(st.palmRim[o.v], fl * .62 * (1 - k * .7)); if (wk > .02) put(st.palmWarm[o.v], wk * .85);
          g.restore();
        }]);
      }
      for (const o of PLANTS) {
        if (o.z - EZ < 1.1 || !pj(o.x, 0, o.z) || PX < -80 || PX > W + 80 || PS < 14) continue;
        const x = PX, y = PY, h = o.h * PS, s = st.tuft[o.v], k = fogK(o.z), wk = near(o.x, o.z, 4.5), sw = .1 * Math.sin(t * 2.6 + o.x * 3), sk = open * c01(1.8 - Math.hypot(o.x - SPOT[0], o.z - SPOT[1]) / 2.4);
        items.push([o.z, () => {
          g.save(); g.translate(x, y); g.transform(1, 0, sw, 1, 0, 0); const put = (img, a) => { g.globalAlpha = a; g.drawImage(img, -h * .67, -h * .97, h * 1.34, h); };
          put(s.base[k > .22 ? 1 : 0], 1); g.globalCompositeOperation = 'lighter'; if (wk > .02) put(s.warm, wk * .55); if (fl > .02 || sk > .02) put(s.rim, c01(fl * .2 + sk * .26) * (1 - k)); g.restore();
        }, 1]);
      }

      const people = items.length;
      // the two boys: walking hand in hand, standing lost, then lying embraced under the wings
      const amb0 = .26 + fl * .35 + tf * .1, BOY = { hasan: 1.05, husayn: .95 };
      const wing = smooth(seg(p, .47, .53)) * (1 - smooth(seg(p, .69, .735))), coil = smooth(seg(p, .455, .5)), slide = ease.io(seg(p, .72, .8));
      items.push([(lie > .5 ? SPOT[1] : boys[1]) + .05, () => {
        if (lift >= 1 || !window.Holy) return;
        const ambB = Math.min(1, amb0 + beamB * .32 + open * .22), phase = sB / 1.0, walking = p < .3, stand = 1 - lie;
        if (stand > 0) {
          const k = smooth(seg(p, .3, .42)), cx = mix(boys[0], SPOT[0] + .08, k), cz = mix(boys[1], SPOT[1] + .1, k);
          const speak = Math.sin(Math.PI * seg(p, .305, .38));
          if (!pj(cx, 0, cz)) return; const mx = PX, s = PS;
          [[cx - .27, 'husayn'], [cx + .27, 'hasan']].forEach(([x, who]) => {
            pj(x, 0, cz); const hm = BOY[who], h = hm * s, arms = [[(mx - PX) / h, -.43 / hm]];
            if (who === 'hasan' && speak > 0) arms.push([.3, mix(-.42, -.66, speak)]);
            const a0 = stand * smooth(seg(p, -.03, .03)); // they sit down, then lie down
            if (sit < 1) Holy.draw(g, { who, pose: walking ? 'walk' : 'stand', x: PX, y: PY, h, t, phase: phase + (who === 'hasan' ? .5 : 0), child: true, amb: ambB, alpha: a0 * (1 - sit), seed: who === 'hasan' ? 1 : 2, arms });
            if (sit > 0) Holy.draw(g, { who, pose: 'sit', x: PX, y: PY, h, t, child: true, amb: ambB, alpha: a0 * sit, seed: who === 'hasan' ? 1 : 2, arms: [[(mx - PX) / h, -.3 / hm]] });
          });
        }
        if (lie > 0) drawSleep(ambB);
      }]);
      function snakePath(u) { // u 0..1 the coil behind them, 1..2 the way out into the dark garden (to the left)
        if (u <= 1) { const a = mix(-.12, 1.12, u) * Math.PI; return [SPOT[0] + .05 + Math.cos(a) * 1.0, SPOT[1] + .1 + Math.sin(a) * .62]; }
        const v = u - 1, a0 = 1.12 * Math.PI, x0 = SPOT[0] + .05 + Math.cos(a0), z0 = SPOT[1] + .1 + Math.sin(a0) * .62;
        return [x0 - v * 7.5 + Math.sin(v * 9) * .25, z0 + v * 3.2];
      }
      function drawSnake(behind) {
        const a = coil * (1 - slide * .9); if (a <= 0) return;
        const n = 48, pts = [];
        for (let i = 0; i <= n; i++) { const u = slide + i / n, [x, z] = snakePath(u); if (!pj(x, .07, z)) return; pts.push((z > SPOT[1] + .1 || u > 1) === behind ? [PX, PY, PS, i / n] : null); }
        g.lineCap = 'round'; g.globalAlpha = a;
        for (let i = 1; i < pts.length; i++) {
          const A = pts[i - 1], B = pts[i]; if (!A || !B) continue;
          const f = A[3], w = .13 * A[2] * Math.min(1, (f * 3.2) ** .7) * (f > .86 ? mix(1, .75, (f - .86) / .14) : 1);
          g.strokeStyle = 'rgb(16,22,21)'; g.lineWidth = w; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke();
          if (i % 2) { g.strokeStyle = `rgba(150,178,170,${(.3 * (.35 + open * .65)).toFixed(3)})`; g.lineWidth = Math.max(.6, w * .16); g.beginPath(); g.moveTo(A[0], A[1] - w * .26); g.lineTo(B[0], B[1] - w * .26); g.stroke(); }
        }
        g.globalAlpha = 1; g.lineCap = 'butt';
      }
      function drawWing(wx, wz, hm, k) { // a soft dark wing laid over one sleeper, from behind his shoulders to his feet
        if (k <= 0 || !pj(wx, 0, wz)) return; const h = hm * PS, x = PX, y = PY, rx = x - .18 * h, ry = y - .2 * h;
        g.save(); g.translate(rx, ry); g.scale(k, .5 + .5 * k); g.translate(-rx, -ry);
        g.beginPath(); g.moveTo(rx, ry);
        g.bezierCurveTo(x - .06 * h, y - .33 * h, x + .38 * h, y - .25 * h, x + .54 * h, y - .03 * h);
        const nf = 7, x0 = x + .54 * h, x1 = x - .16 * h;
        for (let i = 1; i <= nf; i++) { const u = i / nf, X = mix(x0, x1, u), Y = y + .01 * h - .06 * h * u * u; g.quadraticCurveTo(X + (x0 - x1) / nf * .55, Y + .055 * h, X, Y); }
        g.quadraticCurveTo(x - .22 * h, y - .1 * h, rx, ry); g.closePath();
        q = g.createLinearGradient(0, ry - .1 * h, 0, y + .05 * h); q.addColorStop(0, 'rgba(34,50,48,.97)'); q.addColorStop(1, 'rgba(12,20,20,.97)');
        g.fillStyle = q; g.fill();
        g.strokeStyle = `rgba(184,206,202,${(.34 * k * (.45 + open * .55)).toFixed(3)})`; g.lineWidth = Math.max(.6, h * .008); g.stroke();
        g.clip(); g.strokeStyle = `rgba(150,180,176,${(.18 * k).toFixed(3)})`; g.beginPath();
        for (let i = 1; i < 9; i++) { const X = mix(x1, x0, i / 9); g.moveTo(rx, ry); g.quadraticCurveTo(mix(rx, X, .55), y - .26 * h, X, y + .06 * h); } g.stroke();
        g.restore();
      }
      function drawSleep(ambB) {
        const al = lie * (1 - lift);
        g.save(); g.globalAlpha = al;
        drawSnake(true);
        [[SPOT[0] + .14, SPOT[1] + .34, 'husayn'], [SPOT[0], SPOT[1] - .1, 'hasan']].forEach(([x, z, who]) => { // al-Husayn behind, al-Hasan in front
          if (!pj(x, 0, z)) return;
          Holy.draw(g, { who, pose: 'lie', x: PX, y: PY, h: BOY[who] * PS, t, child: true, amb: ambB, alpha: al, raise: who === 'husayn' ? .15 : 0 });
          drawWing(x, z, BOY[who], wing);
        });
        drawSnake(false);
        g.restore();
      }
      // the Prophet: comes in his light, stands by them, lifts them, carries them out
      if (proOn > 0) items.push([pro[1], () => {
        if (!window.Holy || !pj(pro[0], 0, pro[1])) return;
        const s = PS, Hp = 1.85 * s, x = PX, y = PY, ambP = Math.min(1, amb0 + .38 * beamP + open * .1);
        const walking = (p > .555 && p < .705) || p > .835, phase = p < .8 ? sP / 1.3 : (PP.len + carry * 9.6) / 1.3;
        if (lift <= 0) { Holy.draw(g, { who: 'prophet', pose: walking ? 'walk' : 'stand', x, y, h: Hp, t, phase, amb: ambP, alpha: proOn }); return; }
        Holy.draw(g, { who: 'prophet', pose: walking ? 'walk' : 'stand', x, y, h: Hp, t, phase, amb: ambP, arms: [[-.2, -.56], [.2, -.56]] });
        // the two boys seated on his shoulders: al-Hasan on his right (the screen's left), al-Husayn on his left. Each seat is
        // on his shoulder line (y - .737 Hp), the robe ends there, the legs hang in front of his chest and upper arm; the
        // heads stand clear above his disc. While he lifts them (.785–.83) they rise from below into the seat.
        const bob = walking ? Math.abs(Math.sin(phase * TAU)) * Hp * .012 : 0, ysh = y - Hp * .737 + (1 - lift) * Hp * .16 - bob, top = y - Hp * 1.0 - bob;
        [['hasan', -1, .99], ['husayn', 1, 1.05]].forEach(([who, sd, k]) => {
          const hc = BOY[who] * s * k, cx = x + sd * Hp * .175, cy = ysh + hc * .1;
          g.save(); g.beginPath(); // the boy down to his seat, less his grandfather's turban and veil, which stay in front
          g.rect(cx - hc, cy - hc * 1.6, hc * 2, ysh + Hp * .012 - (cy - hc * 1.6));
          const hy = y - Hp * .91 - bob; g.moveTo(x - Hp * .1, hy); g.arc(x, hy, Hp * .1, Math.PI, 0); g.lineTo(x + Hp * .118, y - Hp * .64 - bob); g.lineTo(x - Hp * .118, y - Hp * .64 - bob); g.closePath();
          g.clip('evenodd');
          Holy.draw(g, { who, pose: 'stand', x: cx, y: cy, h: hc, t, child: true, amb: ambP, alpha: lift, seed: sd + 3, arms: [[-sd * .14, -.5]] });
          g.restore();
          const P = Holy.PAL[who].cloak[1], col = mixc([parseInt(P.slice(1, 3), 16), parseInt(P.slice(3, 5), 16), parseInt(P.slice(5, 7), 16)], [6, 7, 12], (1 - ambP) * .8);
          g.globalAlpha = lift; g.lineCap = 'round'; // the legs from the seat: the near one over his chest, the far one over his upper arm
          g.strokeStyle = rgb(mixc(col, [0, 0, 0], .55)); g.lineWidth = Math.max(1, hc * .025); const h0 = cx - hc * .2, h1 = cx + hc * .2, vz = x + sd * Hp * .118; g.beginPath(); g.moveTo(sd < 0 ? h0 : Math.max(h0, vz), ysh + Hp * .01); g.lineTo(sd < 0 ? Math.min(h1, vz) : h1, ysh + Hp * .01); g.stroke(); // the hem on his shoulder
          [[.13, .16, 0], [.2, .12, .35]].forEach(([u, L, dk]) => {
            const lx = x + sd * Hp * u, ex = lx - sd * Hp * .01, ey = ysh + Hp * L;
            g.strokeStyle = rgb(mixc(col, [0, 0, 0], dk)); g.lineWidth = hc * .11; g.beginPath(); g.moveTo(lx, ysh - hc * .03); g.quadraticCurveTo(lx + sd * Hp * .01, ysh + Hp * L * .55, ex, ey); g.stroke();
            g.fillStyle = rgb(mixc([226, 218, 198], [6, 7, 12], (1 - ambP) * .7 + dk * .3)); g.beginPath(); g.ellipse(ex, ey + hc * .035, hc * .05, hc * .035, 0, 0, TAU); g.fill();
          });
          g.globalAlpha = 1; g.lineCap = 'butt';
        });
      }]);
      if (lie > 0) items[people][2] = 1; // asleep on dry ground: no water shows them

      // ---------- the rain: three depths of streaks, swept in sheets, none inside the column of still air ----------
      const rg = st.rg; rg.setTransform(d, 0, 0, d, 0, 0); rg.globalCompositeOperation = 'source-over'; rg.clearRect(0, 0, W, H);
      [[.55, .6, 1], [1, .55, 1.7], [1.9, .36, 2.8]].forEach(([sc, a, sp], i) => {
        const T = 256 * sc, oy = ((p * 7 + t * 1.5) * sp * T + i * 97) % T, rx = -oy * .2;
        rg.save(); rg.translate(rx, oy); rg.scale(sc, sc); rg.globalAlpha = a; rg.fillStyle = st.tiles[i]; rg.fillRect(-rx / sc - 256, -oy / sc - 256, W / sc + 512, H / sc + 512); rg.restore();
      });
      rg.globalCompositeOperation = 'destination-in'; // sheets: the rain thickens and thins in broad bands driven by the wind
      q = rg.createLinearGradient(0, 0, W, H * .3); for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, `rgba(0,0,0,${(.76 + .24 * Math.sin(i / 8 * 9 + p * 14 + t * .6)).toFixed(3)})`);
      rg.fillStyle = q; rg.fillRect(0, 0, W, H);
      const flat = brx * EY / (SPOT[1] - EZ) * 1.15; // half the height of the dry round on the screen
      if (open > 0) { rg.globalCompositeOperation = 'destination-out'; shaft(rg, st.rowCut, hx, hy, hrx * .98, spot[0], spot[1], brx * 1.08, () => open * 1.3); rg.globalAlpha = c01(open * 1.3); rg.drawImage(st.hole, hx - hrx, hy - hry, hrx * 2, hry * 2); rg.beginPath(); rg.rect(0, spot[1], W, H); rg.save(); rg.clip(); rg.drawImage(st.hole, spot[0] - brx * 1.1, spot[1] - flat, brx * 2.2, flat * 2); rg.restore(); rg.globalAlpha = 1; }
      const rainIn = (P, a) => { g.save(); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.clip(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = c01(a); g.drawImage(st.rc, 0, 0, W, H); g.restore(); };

      // the air that is lit: each walker's light coming down through the rain, and the starlight in the still column
      for (const [x, z, , a, r] of WALK) if (a > .01) items.push([z + .3, () => {
        if (!pj(x, 0, z)) return; const s = PS, bx = PX, by = PY, k = r / 6.5, tx = bx + by * .16;
        shaft(g, st.rowWarm, tx, 0, .5 * k * s, bx, by, 1.45 * k * s, (u) => a * (.03 + .2 * u * u) * (u > .94 ? (1 - u) / .06 : 1));
        glow(st.warmDot, bx, by - .7 * k * s, 2.3 * k * s, 2 * k * s, .34 * a);
        rainIn([[tx - .4 * k * s, 0], [tx + .4 * k * s, 0], [bx + 1.1 * k * s, by], [bx - 1.1 * k * s, by]], .8 * a);
      }, 1]);
      const mist = (front) => MIST.forEach((m) => { const s = Math.sin(m.a); if (s > 0 === front) glow(st.mistDot, spot[0] + Math.cos(m.a + Math.sin(t * .15 + m.ph) * .08) * brx * m.d, spot[1] + s * flat * m.d - brx * .05 * m.s, brx * .42 * m.s, brx * .13 * m.s, open * (front ? .16 : .3)); }); // mist curling where the wet meets the dry
      if (open > 0) items.push([SPOT[1] + RS, () => {
        shaft(g, st.rowStar, hx, hy, hrx * .95, spot[0], spot[1], brx, (u) => open * smooth(c01(u * 4.5)) * (.3 * (1 - u) ** 1.6 + .05));
        for (const sd of [-1, 1]) for (const w of [0, .2]) rainIn([[hx + sd * hrx * .86, hy], [hx + sd * hrx * (1.1 + w), hy], [spot[0] + sd * brx * (1.28 + w), spot[1]], [spot[0] + sd * brx * .95, spot[1]]], open); // the wall of rain round it, lit from inside
        mist(false);
      }, 1]);
      const splash = (z0, z1) => { // where the drops land, between two depths
        g.lineWidth = 1; g.lineCap = 'round'; z0 = Math.max(z0, EZ + 2); z1 = Math.min(z1, EZ + 16);
        for (let ix = Math.floor((EX - 11) / TS); ix <= (EX + 11) / TS; ix++) for (let iz = Math.floor(z0 / TS); iz <= z1 / TS; iz++) for (const o of SPL) {
          const x = ix * TS + o.x, z = iz * TS + o.z; if (z < z0 || z >= z1 || !pj(x, 0, z) || PX < -9 || PX > W + 9 || PY > H + 9 || (open > .3 && Math.hypot(x - SPOT[0], z - SPOT[1]) < RS * 1.05)) continue;
          const i = (x - MX) * MC | 0, j = (z - MZ) * MC | 0, w = i >= 0 && i < MW && j >= 0 && j < MH ? st.map.wat[j * MW + i] : 0; if (w < -5) continue;
          const u = (o.ph + t * o.sp) % 1, s = Math.min(PS * .06, 11) * o.k, X = PX, Y = PY, lk = near(x, z, 3.6), v = o.ph * 7 % 1 - .4, X1 = X + v * s * 1.8 * u, Y1 = Y - s * 4.4 * (u - u * u) * o.k;
          g.strokeStyle = rgb(mixc([172, 186, 220], [255, 226, 176], lk), (1 - u) * (.42 + .4 * lk + .3 * fl)); g.beginPath();
          if (w > .1) { const rr = s * (.5 + u * 3); g.ellipse(X, Y, rr, rr * Math.min(.5, EY / (z - EZ) * 1.1), 0, 0, TAU); } else g.ellipse(X, Y, s * (.3 + u * .8), s * (.1 + u * .14), 0, Math.PI * 1.1, Math.PI * 1.9);
          g.moveTo(X1, Y1); g.lineTo(X1 + v * 1.5, Y1 - 1.5); g.stroke();
        }
        g.lineCap = 'butt';
      };
      [EZ, ...[lie > .5 ? SPOT[1] - .3 : boys[1], WZ, HOUSE0.z0, ...(proOn ? [pro[1]] : [])].filter((z) => z > EZ + 2 && z < EZ + 16).sort((a, b) => a - b), EZ + 16].forEach((z, i, Z) => { if (i) items.push([Z[i - 1] - .02 * (i < 2) + (i > 1 ? .4 : 0), () => splash(Z[i - 1] + (i > 1 ? .4 : 0), z + .4), 1]); });
      items.sort((a, b) => b[0] - a[0]);

      // ---------- the water: the sky and all that stands, painted small, then laid upside down below the horizon ----------
      g = st.mg; g.setTransform(d * .35, 0, 0, d * .35, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#1a2850'; g.fillRect(0, 0, W, H); g.drawImage(st.sc, 0, 0, W, H); g.fillStyle = rgb(mixc([86, 100, 140], [190, 200, 240], fl), .3); g.fillRect(0, 0, W, H); bolt();
      for (const it of items) {
        if (it[2] || it[0] - EZ > 46) continue; pj(0, 0, it[0]); if (PY > H * 1.3) continue;
        g.save(); g.translate(0, 2 * (CY - PY)); it[1](); g.restore(); // the picture of a thing hangs from its own foot
      }
      g = st.g;
      for (let y = Math.floor(CY), dy = 2 / d; y < H; y += dy) {
        const dd = y - CY, sy = Math.max(0, (CY - dd - dy) * d * .35), sh = Math.sin(y * .21 + t * 2.1) * (.5 + dd * .012) + Math.sin(y * .083 - t * 1.3) * dd * .014;
        g.drawImage(st.mc, 0, sy, st.mc.width, 1, sh - 6, y, W + 12, dy + .5 / d);
      }

      // ---------- the wet ground over it, and what falls on the ground: shadows, haze ----------
      const skyC = mixc([92, 106, 148], [232, 238, 255], fl);
      groundRaster(st, { W, H, CY, CX, F, EX, EY, EZ }, [...WALK, [HOUSE0.door, HOUSE0.z0 - .5, LAMP, .8, 6.5]], skyC, fl, open);
      const cast = (x, z, lx, lz, w, len, a) => { // the shadow a trunk throws away from a light
        if (a < .02) return; let dx = x - lx, dz = z - lz; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; if (dz < 0) len = Math.min(len, (z - EZ - .7) / -dz); if (len <= .2 || !pj(x, 0, z)) return;
        const X = PX, Y = PY, s = PS, nx = -dz * w, nz = dx * w, P = [[x + nx, z + nz], [x + dx * len + nx * 1.8, z + dz * len + nz * 1.8], [x + dx * len - nx * 1.8, z + dz * len - nz * 1.8], [x - nx, z - nz]];
        if (X < -W || X > W * 2 || s < 8) return; g.beginPath(); P.forEach(([a2, b2], i) => { pj(a2, 0, b2); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath();
        pj(x + dx * len, 0, z + dz * len); q = g.createLinearGradient(X, Y, PX, PY); q.addColorStop(0, `rgba(5,6,12,${a.toFixed(3)})`); q.addColorStop(1, 'rgba(5,6,12,0)'); g.fillStyle = q; g.fill();
      };
      for (const o of PALMS) {
        if (o.z - EZ < 1.5 || o.z - EZ > 40) continue;
        if (fl > .05) for (const w of [.12, .22, .34]) cast(o.x, o.z, EX + (flX * W - CX) * 90 / F, EZ + 90, w, 8, .22 * fl);
        for (const [lx, lz, , a] of WALK) for (const w of [.13, .24]) cast(o.x, o.z, lx, lz, w, 6, .42 * a * c01(1.3 - Math.hypot(o.x - lx, o.z - lz) / 6));
      }
      q = g.createLinearGradient(0, CY - H * .06, 0, CY + H * .05); q.addColorStop(0, rgb(FOG, 0)); q.addColorStop(.6, rgb(mixc(FOG, [120, 128, 160], fl * .5), .5)); q.addColorStop(1, rgb(FOG, 0)); g.fillStyle = q; g.fillRect(0, CY - H * .06, W, H * .11);
      for (let i = 0; i < 6; i++) { const u = ((i / 6 + p * .9 + t * .012) % 1) * 1.6 - .3, w = W * (.12 + .05 * Math.sin(i * 4.1)); shaft(g, st.rowRain, u * W + CY * .2, 0, w, u * W, CY + H * .03, w, () => .2 + fl * .2); } // curtains of rain in the distance

      for (const it of items) it[1]();
      if (open > 0) mist(true);

      // ---------- the rain in front, and where it lands ----------
      g.globalAlpha = 1; g.drawImage(st.rc, 0, 0, W, H); g.globalAlpha = 1;
      if (fl > .02) rainIn([[0, 0], [W, 0], [W, H], [0, H]], .5 * fl);

      // ---------- the flash, a vignette, grain ----------
      if (fl > .01) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(120,130,170,${(.07 * fl).toFixed(3)})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
      q = g.createRadialGradient(W * .42, H * .58, Math.min(W, H) * .36, W * .42, H * .58, Math.hypot(W, H) * .66); q.addColorStop(0, 'rgba(4,6,12,0)'); q.addColorStop(1, 'rgba(4,6,12,.55)');
      g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'overlay'; g.globalAlpha = .075; g.fillStyle = st.grain; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    },
  };
})();
