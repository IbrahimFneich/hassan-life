// حديقة بني النجّار (al-Amali of al-Saduq 1:528–530, h.717, from al-Sadiq). A storm at night over Medina: thunder,
// lightning, rain in sheets. The two small boys leave their grandfather's house hand in hand (al-Hasan's right hand on
// al-Husayn's left, so al-Husayn walks on the screen's left), inside a light that shines for them; they reach the
// garden of Banu al-Najjar, lose their way, lie down embracing and sleep. The sky clears over them like a plate (a
// round hole in the clouds, stars in it) while the rain keeps pouring all around: a column of clear air down to a dry
// patch of ground. A winged snake coils behind them and covers each with a wing. The Prophet comes in his own light;
// the snake folds its wings and slides away; he lifts al-Hasan onto his right shoulder (the screen's left) and
// al-Husayn onto his left, and walks out of the garden with them.
// A pinhole camera over a small world in metres (x right, y up, z away from the camera), keyed on p. Everything follows
// from p; t only drives the rain's fall, the splashes, the palms in the wind, the stars and a faint far flicker.
//   -.05–.1  the town in the storm; they come out of the door   .04–.3   the walk, hand in hand, in their light
//   .3–.41   lost in the garden; al-Hasan speaks                  .41–.47  they lie down, embracing, and sleep
//   .43–.56  the clouds part over them like a plate; the snake    .55–.72  the Prophet comes in his light
//   .7–.8    the snake folds its wings and slides away            .78–.84  he lifts them to his shoulders
//   .83–1.05 he carries them out of the garden; the plate closes at the very end
(() => {
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const R = rng(717);

  // ---------- the world. Invented: the town's houses (a seeded grid, kept behind the walk), 4 lit windows and the
  // lamp at the door, about 70 palms, the low garden wall and its post, 40 puddles, 11 lightning strokes, the boys'
  // heights 1.05 and 0.95 m ----------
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
  const PUD = Array.from({ length: 60 }, () => { const x = -26 + R() * 62, z = 6 + R() * 52; return { x, z, rx: .4 + R() * 1.4, rz: .25 + R() * .5, ph: R() * 9 }; })
    .filter((o) => Math.hypot(o.x - SPOT[0], o.z - SPOT[1]) > RS + .8 && (o.z < WZ - 1 || o.x > WX + 1) && !inHouse(o.x, o.z));
  const TUFT = Array.from({ length: 140 }, () => ({ x: -40 + R() * 42, z: 8 + R() * 22, r: .15 + R() * .3, k: R() })).filter((o) => Math.hypot(o.x - SPOT[0], o.z - SPOT[1]) > RS + .2);
  const BAND = [[520, 26], [260, 32]].map(([z, n]) => Array.from({ length: n }, () => ({ x: -500 + R() * 1100, w: 8 + R() * 22, h: R() < .35 ? 0 : 3 + R() * 5, ph: 6 + R() * 5 })));
  // lightning: [p, screen x], each a brief stroke as the page passes p
  const FL = [[.012, .62], [.06, .18], [.108, .8], [.152, .4], [.205, .08], [.252, .58], [.33, .84], [.395, .12], [.6, .78], [.745, .1], [.885, .7]];
  const STARS = Array.from({ length: 90 }, () => { const a = R() * TAU, r = Math.sqrt(R()) * 1.25; return { u: Math.cos(a) * r, v: Math.sin(a) * r, r: .5 + R() ** 2 * 1.3, a: .4 + R() * .6, sp: .5 + R() * 1.5, ph: R() * TAU }; });
  const BLOB = Array.from({ length: 9 }, (_, i) => ({ a: (i + R() * .6) / 9 * TAU, d: .5 + R() * .25, s: .38 + R() * .2 }));
  const SPL = Array.from({ length: 90 }, () => ({ x: R(), y: R(), ph: R(), sp: 1.2 + R() * 1.4 }));

  // ---------- cached sprites ----------
  function palmSprite(seed) { // a storm-bent palm, base at (200, 600), 600 px tall; white so it can be tinted
    const c = document.createElement('canvas'); c.width = 400; c.height = 640;
    const g = c.getContext('2d'), r = rng(seed), H = 600, lean = (r() - .5) * 50, cx = 200 + lean, cy = H * .15 + 40;
    g.fillStyle = g.strokeStyle = '#fff';
    g.beginPath(); g.moveTo(186, 640); g.quadraticCurveTo(200 + lean * .2 - 11, 340, cx - 6, cy); g.lineTo(cx + 6, cy); g.quadraticCurveTo(200 + lean * .2 + 11, 340, 214, 640); g.fill();
    for (let y = 600; y > cy + 30; y -= 17) { const u = (640 - y) / (640 - cy), x = mix(200, cx, u * u); g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x + 13, y - 6); g.lineWidth = 2; g.stroke(); }
    const N = 15;
    for (let i = 0; i < N; i++) {
      const a = -Math.PI * (.02 + .96 * i / (N - 1)) + (r() - .5) * .2, L = H * (.22 + r() * .09), up = -Math.sin(a);
      const tx = cx + Math.cos(a) * L - L * .3, ty = cy - up * L * .5 + L * (.32 + .35 * (1 - up)), ex = cx + Math.cos(a) * L * .55 - L * .1, ey = cy - up * L * .45;
      g.lineWidth = 3.4; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke();
      g.lineWidth = 2;
      for (let j = 2; j <= 16; j++) {
        const s = j / 16, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty, l = L * .17 * Math.sin(Math.PI * Math.min(1, s * 1.1)) ** .6;
        g.beginPath(); g.moveTo(px, py); g.lineTo(px - l * .55, py + l * .8); g.moveTo(px, py); g.lineTo(px + l * .25, py + l * .9); g.stroke();
      }
    }
    return c;
  }
  const tint = (src, col) => { const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; };
  function rainTile(n, l0, l1) { // slanted streaks, wrapped so the tile repeats
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = rng(n * 31);
    for (let i = 0; i < n; i++) {
      const x = r() * 256, y = r() * 256, l = l0 + r() * (l1 - l0), dx = -l * .2;
      g.strokeStyle = `rgba(206,216,236,${(.25 + r() * .6).toFixed(2)})`; g.lineWidth = .6 + r() * .9;
      for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + dx, y + oy + l); g.stroke(); }
    }
    return c;
  }
  function mudTex() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = rng(5150);
    for (let i = 0; i < 26; i++) { const x = r() * 256, y = r() * 256, rr = 10 + r() * 40; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rr); const a = r() < .5 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.06)'; q.addColorStop(0, a); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x + ox - rr, y + oy - rr, rr * 2, rr * 2); } }
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.2;
    for (let y = 8; y < 256; y += 16) { g.beginPath(); g.moveTo(0, y + Math.sin(y) * 1.5); for (let x = 16; x <= 256; x += 16) g.lineTo(x, y + Math.sin(y + x * .1) * 1.5); g.stroke(); const o = (y / 16) % 2 ? 0 : 20; g.beginPath(); for (let x = o; x < 256; x += 40) { g.moveTo(x, y); g.lineTo(x + (r() - .5) * 2, y + 16); } g.stroke(); }
    return c;
  }
  function cloudTex(w, h) { // a wide, horizontally tiling storm deck (CSS px w × h, drawn at half scale)
    const c = document.createElement('canvas'); c.width = Math.ceil(w / 2); c.height = Math.ceil(h / 2);
    const g = c.getContext('2d'), r = rng(9101), W = c.width, H = c.height;
    let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#06080f'); q.addColorStop(.5, '#111624'); q.addColorStop(1, '#2c344a'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const puff = (x, y, rx, ry, col, a) => { for (const ox of [-W, 0, W]) { g.save(); g.translate(x + ox, y); g.scale(rx, ry); q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, rgb(col, a)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); } };
    for (let i = 0; i < 70; i++) { const y = r() ** .8 * H, s = 1.4 - y / H; puff(r() * W, y, (60 + r() * 140) * s * W / 900, (14 + r() * 26) * s * H / 300, [4, 5, 10], .55); }
    for (let i = 0; i < 90; i++) { const y = r() ** 1.1 * H, s = 1.3 - y / H; puff(r() * W, y, (40 + r() * 110) * s * W / 900, (8 + r() * 18) * s * H / 300, mixc([46, 52, 74], [70, 76, 98], r()), .22 + r() * .2); }
    return c;
  }

  S.hadiqa = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      const g = st.g, d = cv.width / W, wide = W >= 820;
      if (!st.palm) {
        st.palm = [11, 23, 37].map((s) => { const w = palmSprite(s); return [tint(w, '#07080d'), tint(w, '#3a4460')]; });
        st.tileC = [rainTile(120, 10, 22), rainTile(90, 18, 40), rainTile(36, 40, 90)];
        st.pat = g.createPattern(grainTile(), 'repeat'); st.mud = g.createPattern(mudTex(), 'repeat');
        st.rc = document.createElement('canvas'); st.rg = st.rc.getContext('2d'); st.tiles = st.tileC.map((c) => st.rg.createPattern(c, 'repeat'));
        st.sc = document.createElement('canvas'); st.sg = st.sc.getContext('2d');
      }
      if (st.W !== W || st.H !== H) { st.W = W; st.H = H; st.cloud = cloudTex(W * 1.4, H * .8); }
      for (const c of [st.rc, st.sc]) if (c.width !== cv.width || c.height !== cv.height) { c.width = cv.width; c.height = cv.height; }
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
      let PX = 0, PY = 0, PS = 0;
      const pj = (x, y, z) => { const zc = z - EZ; if (zc < .4) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
      const FOG = [46, 54, 76], fogK = (z) => 1 - Math.exp(-Math.max(0, z - EZ) / 50);

      // ---------- light: lightning keyed on p, a faint far flicker on t ----------
      let fl = 0, flX = .5, fi = 0;
      FL.forEach(([fp, x], i) => { const f = Math.exp(-(((p - fp) / .0042) ** 2)) + .5 * Math.exp(-(((p - fp - .0075) / .0025) ** 2)); if (f > fl) { fl = f; flX = x; fi = i; } });
      fl = c01(fl);
      const tf = t > 0 ? c01((Math.sin(t * 1.3) * Math.sin(t * 3.7 + 2) * Math.sin(t * .53 + 1) - .5) * 3) * .3 : 0;
      const open = ease.io(seg(p, .43, .56)) * (1 - smooth(seg(p, .97, 1.05))); // the plate of clear sky
      const beamB = smooth(seg(p, .035, .085)) * (1 - smooth(seg(p, .43, .5))), beamP = proOn;
      const spot = pj(SPOT[0], 0, SPOT[1]) ? [PX, PY, PS] : [W * .4, H * .8, 1];
      const hx = spot[0], hy = Y0 + (wide ? Hc * .15 : Hc * .5), hrx = (wide ? W * .17 : W * .36) * (.25 + .75 * open), hry = hrx * .3;

      // ---------- sky: the clear night behind, the storm deck over it, the plate cut out of the deck ----------
      let q = g.createLinearGradient(0, hy - hry * 1.5, 0, hy + hry * 1.5);
      q.addColorStop(0, '#0c1430'); q.addColorStop(1, '#1d2c58');
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      if (open > 0) for (const s of STARS) { const a = s.a * (t > 0 ? .65 + .35 * Math.sin(t * s.sp + s.ph) : .85); g.fillStyle = `rgba(236,240,255,${a.toFixed(3)})`; g.beginPath(); g.arc(hx + s.u * hrx, hy + s.v * hry, s.r, 0, TAU); g.fill(); }
      const sg = st.sg; sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-over'; sg.globalAlpha = 1; sg.clearRect(0, 0, st.sc.width, st.sc.height); sg.setTransform(d, 0, 0, d, 0, 0);
      { const cw = W * 1.4, ox = -(((EX * 2 + t * 2.5) % cw) + cw) % cw, ch = CY + H * .06;
        sg.drawImage(st.cloud, ox, 0, cw, ch); sg.drawImage(st.cloud, ox + cw, 0, cw, ch);
        if (fl + tf > .01) { sg.globalCompositeOperation = 'lighter'; sg.globalAlpha = c01(fl * 1.1 + tf * .5); sg.drawImage(st.cloud, ox, 0, cw, ch); sg.drawImage(st.cloud, ox + cw, 0, cw, ch); sg.globalAlpha = 1; }
      }
      if (open > 0) {
        sg.save(); sg.translate(hx, hy); sg.scale(hrx, hry);
        sg.globalCompositeOperation = 'destination-out';
        const blob = (x, y, r, a) => { q = sg.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(.55, `rgba(0,0,0,${a})`); q.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = q; sg.fillRect(x - r, y - r, r * 2, r * 2); };
        blob(0, 0, .82, c01(open * 1.5));
        BLOB.forEach((b) => blob(Math.cos(b.a) * b.d, Math.sin(b.a) * b.d, b.s, c01(open * 1.5 - .2)));
        sg.globalCompositeOperation = 'source-atop'; // the cloud edge round the plate takes the starlight: a silver rim
        q = sg.createRadialGradient(0, 0, .55, 0, 0, 1.8); q.addColorStop(0, 'rgba(206,218,248,0)'); q.addColorStop(.2, `rgba(206,218,248,${(.55 * open).toFixed(3)})`); q.addColorStop(.45, `rgba(170,186,226,${(.16 * open).toFixed(3)})`); q.addColorStop(1, 'rgba(170,186,226,0)');
        sg.fillStyle = q; sg.fillRect(-2, -2, 4, 4);
        sg.restore();
      }
      g.drawImage(st.sc, 0, 0, W, H);
      if (fl > .02) { // the stroke: a jagged channel from the cloud base to beyond the town, and a fork
        const r = rng(fi * 97 + 5), x0 = flX * W, y0 = CY * .22, pts = [[x0, y0]], step = (CY - y0) / 12;
        let x = x0, y = y0; while (y < CY - 3) { y = Math.min(CY - 2, y + step * (.7 + r() * .6)); x += (r() - .5) * W * .028; pts.push([x, y]); }
        const dir = r() < .5 ? -1 : 1, b0 = pts[3 + (r() * 3 | 0)], br = [b0]; let bx = b0[0], by = b0[1];
        for (let i = 0; i < 5; i++) { bx += dir * W * (.012 + r() * .014); by += step * (.5 + r() * .5); br.push([bx, by]); }
        g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
        q = g.createRadialGradient(x0, y0, 0, x0, y0, W * .55); q.addColorStop(0, `rgba(170,180,230,${(.4 * fl).toFixed(3)})`); q.addColorStop(1, 'rgba(170,180,230,0)'); g.fillStyle = q; g.fillRect(0, 0, W, CY);
        for (const [lw, a] of [[8, .14], [3, .45], [1.2, 1]]) {
          g.strokeStyle = `rgba(226,232,255,${(a * fl).toFixed(3)})`; g.lineWidth = lw;
          g.beginPath(); pts.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.stroke();
          g.lineWidth = lw * .55; g.beginPath(); br.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.stroke();
        }
        g.globalCompositeOperation = 'source-over';
      }
      if (tf > 0) { g.globalCompositeOperation = 'lighter'; q = g.createRadialGradient(W * .8, CY, 0, W * .8, CY, W * .4); q.addColorStop(0, `rgba(150,160,210,${(.22 * tf).toFixed(3)})`); q.addColorStop(1, 'rgba(150,160,210,0)'); g.fillStyle = q; g.fillRect(0, 0, W, CY); g.globalCompositeOperation = 'source-over'; }

      // ---------- far bands: the town and the gardens fading into the rain ----------
      BAND.forEach((band, bi) => {
        const z = [520, 260][bi], s = F / (z - EZ), col = mixc(mixc([16, 18, 26], FOG, [.66, .4][bi]), [130, 138, 170], fl * .25);
        g.fillStyle = rgb(col);
        for (const o of band) {
          const x = CX + (o.x - EX) * s; if (x < -o.w * s - 60 || x > W + 60) continue;
          if (o.h) g.fillRect(x, CY - (o.h - EY) * s, o.w * s, o.h * s + 2);
          else { const ph = o.ph * s, by = CY + EY * s; g.drawImage(tint1(st, st.palm[(o.x | 0) & 1 ? 1 : 2][0], col), x - ph / 3, by - ph * 640 / 600, ph * 400 / 600, ph * 640 / 600); }
        }
      });

      // ---------- ground: wet earth, the garden's grass, puddles, the dry patch, reflections ----------
      q = g.createLinearGradient(0, CY, 0, H);
      q.addColorStop(0, rgb(mixc([44, 52, 72], [110, 118, 150], fl * .4))); q.addColorStop(.06, rgb(mixc([22, 25, 34], [70, 76, 100], fl * .35))); q.addColorStop(1, rgb(mixc([9, 10, 14], [40, 44, 58], fl * .3)));
      g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();
      for (const o of PUD) {
        if (o.z - EZ < 3.5 || !pj(o.x, 0, o.z) || PS < 2) continue; const rx = o.rx * PS, ry = Math.max(.6, o.rz * PS * EY / (o.z - EZ) * 2.2);
        if (PX + rx < 0 || PX - rx > W || rx > W * .12) continue;
        g.save(); g.translate(PX, PY); g.scale(rx, ry); q = g.createRadialGradient(0, -.25, 0, 0, 0, 1);
        q.addColorStop(0, rgb(mixc([40, 48, 70], [170, 180, 214], fl * .7), .75)); q.addColorStop(.75, rgb(mixc([30, 36, 54], [150, 160, 196], fl * .7), .6)); q.addColorStop(1, rgb([30, 36, 54], 0));
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill();
        g.strokeStyle = rgb(mixc([84, 96, 126], [200, 210, 240], fl), .22); g.lineWidth = 1.2 / ry; g.beginPath(); g.ellipse(0, 0, .82, .7, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.restore();
        g.strokeStyle = 'rgba(150,164,196,.22)'; g.lineWidth = .7;
        for (let j = 0; j < 2; j++) { const u = (t * .9 + o.ph + j * .5) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.ellipse(PX + Math.sin(o.ph * 3 + j * 2) * rx * .5, PY, rx * .3 * u + 1, ry * .3 * u + .4, 0, 0, TAU); g.stroke(); }
        g.globalAlpha = 1;
      }
      for (const o of TUFT) { // the garden's grass, beaten flat by the rain
        if (!pj(o.x, 0, o.z)) continue; const r = o.r * PS; if (r < .5 || r > 30 || PX + r < 0 || PX - r > W) continue;
        g.strokeStyle = rgb(mixc(mixc([20, 30, 24], FOG, fogK(o.z) * .8), [90, 100, 120], fl * .3)); g.lineWidth = Math.max(.5, r * .1); g.beginPath();
        for (let j = 0; j < 6; j++) { const a = -Math.PI * (.2 + .6 * j / 5) - .25; g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.cos(a) * r * .5, PY + Math.sin(a) * r * .8, PX + Math.cos(a) * r - r * .3, PY + Math.sin(a) * r * .6); }
        g.stroke();
      }
      if (open > 0 && pj(SPOT[0], 0, SPOT[1])) { // the dry ground under the plate
        g.save(); g.translate(PX, PY); g.scale(RS * PS, RS * PS * EY / (SPOT[1] - EZ) * 1.15);
        q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(112,104,96,${open})`); q.addColorStop(.6, `rgba(92,88,88,${(.8 * open).toFixed(3)})`); q.addColorStop(1, 'rgba(50,52,62,0)');
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
      g.globalCompositeOperation = 'lighter';
      const pool = (x, z, r, col, a) => { if (a <= 0 || !pj(x, 0, z)) return; g.save(); g.translate(PX, PY); g.scale(r * PS, r * PS * EY / (z - EZ) * 1.15); q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, rgb(col, a)); q.addColorStop(.45, rgb(col, a * .3)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
      const refl = (x, z, ht, w, col, a) => { if (a <= 0 || !pj(x, 0, z)) return; const L = ht * PS * 1.2, hw = w * PS; q = g.createLinearGradient(0, PY, 0, PY + L); q.addColorStop(0, rgb(col, a)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.filter = `blur(${Math.max(2, hw * .35).toFixed(1)}px)`; g.beginPath(); g.moveTo(PX - hw, PY); g.lineTo(PX + hw, PY); g.lineTo(PX + hw * .3, PY + L); g.lineTo(PX - hw * .3, PY + L); g.fill(); g.filter = 'none'; };
      pool(boys[0], boys[1], 2.4, [255, 214, 150], .3 * beamB); refl(boys[0], boys[1] - .2, 1.1, .5, [255, 214, 150], .22 * beamB);
      pool(pro[0], pro[1], 3, [255, 222, 164], .32 * beamP); refl(pro[0], pro[1] - .2, 1.9, .5, [255, 222, 164], .2 * beamP);
      pool(HOUSE0.door, HOUSE0.z0 - .4, 3, [255, 160, 80], .45); refl(HOUSE0.door, HOUSE0.z0 - .5, 1.9, .5, [255, 160, 80], .3);
      if (open > 0) { pool(SPOT[0], SPOT[1], RS * 1.1, [170, 186, 230], .2 * open); }
      g.globalCompositeOperation = 'source-over';

      // ---------- rain curtains in the middle distance ----------
      for (let i = 0; i < 6; i++) {
        const u = ((i / 6 + p * .9 + t * .012) % 1) * 1.6 - .3, x = u * W, w = W * (.12 + .05 * Math.sin(i * 4.1));
        q = g.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, rgb(FOG, 0)); q.addColorStop(.5, rgb(mixc(FOG, [140, 150, 180], fl * .5), .13)); q.addColorStop(1, rgb(FOG, 0));
        g.fillStyle = q; g.beginPath(); g.moveTo(x - w, 0); g.lineTo(x + w, 0); g.lineTo(x + w - CY * .2, CY + H * .04); g.lineTo(x - w - CY * .2, CY + H * .04); g.fill();
      }

      // ---------- far to near: houses, the wall, palms, people ----------
      const items = [];
      const lit = (base, z, lift = 0) => mixc(mixc(base, FOG, fogK(z)), [140, 148, 180], c01(fl * .32 + tf * .1 + lift));
      const quad = (pts) => { g.beginPath(); let y0 = 1e9, y1 = -1e9; pts.forEach(([x, y, z], i) => { pj(x, y, z); y0 = Math.min(y0, PY); y1 = Math.max(y1, PY); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); return [y0, y1]; };
      const face = (pts, cTop, cBot) => { const [y0, y1] = quad(pts); if (cBot) { q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, rgb(cTop)); q.addColorStop(1, rgb(cBot)); g.fillStyle = q; } else g.fillStyle = rgb(cTop); g.fill(); };
      const mud = (x0, z, k) => { // the brick tile over the face just traced, scaled to its distance (64 px a metre)
        if (k < .05 || !pj(x0, 0, z)) return; const sc = PS / 64; st.mud.setTransform(new DOMMatrix([sc, 0, 0, sc, PX, PY]));
        g.globalAlpha = k * .9; g.fillStyle = st.mud; g.fill(); g.globalAlpha = 1;
      };
      const rect = (x0, x1, y0, y1, z, col) => { quad([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]); g.fillStyle = col; g.fill(); };
      for (const o of HOUSES) {
        if (o.z0 - EZ < 1.5) continue;
        items.push([o.z0 + .01, () => {
          if (!pj(o.x0, 0, o.z0)) return; const xl = PX; pj(o.x1, 0, o.z0); if (PX < -40 || xl > W + 40) return;
          const z = o.z0, side = lit([16, 16, 22], z);
          if (EX < o.x0) face([[o.x0, 0, o.z0], [o.x0, o.h, o.z0], [o.x0, o.h, o.z1], [o.x0, 0, o.z1]], side);
          if (EX > o.x1) face([[o.x1, 0, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x1, 0, o.z1]], side);
          if (EY > o.h) face([[o.x0, o.h, o.z0], [o.x1, o.h, o.z0], [o.x1, o.h, o.z1], [o.x0, o.h, o.z1]], lit([44, 48, 64], z));
          face([[o.x0, 0, o.z0], [o.x1, 0, o.z0], [o.x1, o.h, o.z0], [o.x0, o.h, o.z0]], lit([40, 37, 42], z), lit([11, 11, 14], z));
          mud(o.x0, o.z0, 1 - fogK(z));
          rect(o.x0 - .1, o.x1 + .1, o.h - .24, o.h, o.z0 - .05, rgb(lit([40, 40, 50], z))); // the parapet, its edge catching the sky
          if (pj(o.x0 - .1, o.h, o.z0 - .05)) { const ax = PX, ay = PY; pj(o.x1 + .1, o.h, o.z0 - .05); g.strokeStyle = rgb(lit([92, 100, 128], z, .05), .7); g.lineWidth = 1; g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); }
          const dark = rgb(lit([6, 6, 9], z)), wk = o.x1 - o.x0;
          g.fillStyle = rgb(lit([8, 8, 11], z), .35); // rain stains down the plaster, and the ends of the roof beams under the parapet
          for (let i = 0; i < 4; i++) { const u = ((o.x0 * 7.3 + i * 3.7) % 1 + 1) % 1, a = o.x0 + wk * (.08 + u * .84); quad([[a, o.h - .24, o.z0 - .03], [a + .25, o.h - .24, o.z0 - .03], [a + .2, o.h - 1.1 - u * 1.2, o.z0 - .03], [a + .05, o.h - 1.1 - u * 1.2, o.z0 - .03]]); g.fill(); }
          if (pj(o.x0, o.h - .32, o.z0 - .04) && PS > 6) { const s = PS; g.fillStyle = dark; for (let a = o.x0 + .5; a < o.x1 - .3; a += .9) { pj(a, o.h - .32, o.z0 - .04); g.fillRect(PX - .07 * s, PY - .07 * s, .14 * s, .12 * s); } }
          if (pj(EX < o.x0 ? o.x0 : o.x1, 0, o.z0)) { const bx = PX, by = PY; pj(EX < o.x0 ? o.x0 : o.x1, o.h, o.z0); g.strokeStyle = rgb(lit([70, 76, 98], z, .04), .5); g.lineWidth = 1; g.beginPath(); g.moveTo(bx, by); g.lineTo(PX, PY); g.stroke(); }
          if (o.door && !o.lit) rect(o.door - .45, o.door + .45, 0, 1.85, o.z0 - .02, dark);
          if (o.win) rect(o.x0 + (o.x1 - o.x0) * o.win - .3, o.x0 + (o.x1 - o.x0) * o.win + .3, 2.2, 2.65, o.z0 - .02, dark);
          if (o.lit && pj((o.x0 + o.x1) / 2, 1.9, o.z0 - .02)) { const s = PS, k = 1 - fogK(z) * .8; g.fillStyle = rgb(mixc([255, 170, 90], FOG, 1 - k)); g.fillRect(PX - .28 * s, PY - .3 * s, .56 * s, .5 * s); g.globalCompositeOperation = 'lighter'; q = g.createRadialGradient(PX, PY, 0, PX, PY, 2 * s); q.addColorStop(0, `rgba(255,160,80,${(.3 * o.lit * k).toFixed(3)})`); q.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = q; g.fillRect(PX - 2 * s, PY - 2 * s, 4 * s, 4 * s); g.globalCompositeOperation = 'source-over'; }
          if (o === HOUSE0 && pj(o.door, 0, o.z0 - .02)) { // the door they come out of, a lamp inside
            const s = PS; q = g.createLinearGradient(0, PY - 1.9 * s, 0, PY); q.addColorStop(0, 'rgb(150,80,40)'); q.addColorStop(.35, 'rgb(255,184,104)'); q.addColorStop(1, 'rgb(255,206,140)');
            g.fillStyle = q; g.fillRect(PX - .45 * s, PY - 1.9 * s, .9 * s, 1.9 * s);
            g.globalCompositeOperation = 'lighter'; q = g.createRadialGradient(PX, PY - s, 0, PX, PY - s, 3.4 * s); q.addColorStop(0, 'rgba(255,160,80,.4)'); q.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = q; g.fillRect(PX - 3.4 * s, PY - 4.4 * s, 6.8 * s, 6.8 * s); g.globalCompositeOperation = 'source-over';
          }
        }]);
      }
      items.push([WZ, () => { // the garden wall: mud courses, its top edge catching the sky, a post at its end
        const a = Math.max(-70, EX - 120), b = WX; if (a >= b || WZ - EZ < 1) return;
        face([[a, 0, WZ], [b, 0, WZ], [b, WH, WZ], [a, WH, WZ]], lit([34, 31, 34], WZ), lit([11, 11, 14], WZ)); mud(a, WZ, 1 - fogK(WZ));
        if (EY > WH) face([[a, WH, WZ], [b, WH, WZ], [b, WH, WZ + .45], [a, WH, WZ + .45]], lit([52, 56, 72], WZ));
        g.strokeStyle = rgb(lit([22, 22, 26], WZ)); g.lineWidth = 1; g.beginPath();
        for (let y = .3; y < WH; y += .3) { pj(a, y, WZ); g.moveTo(PX, PY); pj(b, y, WZ); g.lineTo(PX, PY); } g.stroke();
        g.strokeStyle = rgb(lit([86, 94, 120], WZ, .05), .7); g.beginPath(); pj(a, WH, WZ); g.moveTo(PX, PY); pj(b, WH, WZ); g.lineTo(PX, PY); g.stroke();
        face([[WX - .1, 0, WZ - .1], [WX + .55, 0, WZ - .1], [WX + .55, WH + .45, WZ - .1], [WX - .1, WH + .45, WZ - .1]], lit([34, 32, 38], WZ), lit([12, 12, 15], WZ));
      }]);
      for (const o of PALMS) {
        if (o.z - EZ < 2.2) continue;
        items.push([o.z, () => {
          if (!pj(o.x, 0, o.z)) return; const hp = o.h * PS; if (hp > H * 3.5 || PX + hp * .6 < 0 || PX - hp * .6 > W) return;
          const [dk, fg] = st.palm[o.v], k = fogK(o.z), sw = .1 + .05 * Math.sin(t * 1.6 + o.s) + .03 * Math.sin(t * 4.1 + o.s * 2);
          g.save(); g.translate(PX, PY); g.transform(1, 0, sw, 1, 0, 0);
          g.drawImage(dk, -hp / 3, -hp * 640 / 600, hp * 400 / 600, hp * 640 / 600);
          g.globalAlpha = Math.min(1, k * 1.05 + fl * .25); g.drawImage(fg, -hp / 3, -hp * 640 / 600, hp * 400 / 600, hp * 640 / 600);
          g.restore();
        }]);
      }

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
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

      // ---------- light: their light, his light (soft shafts from above), the plate's starlight ----------
      const shaft = (x, z, w0, w1, col, a) => {
        if (a <= 0 || !pj(x, 0, z)) return null; const s = PS, bx = PX, by = PY + .1 * s, path = new Path2D();
        path.moveTo(bx - w0 * s - .5 * s, -10); path.lineTo(bx + w0 * s - .5 * s, -10); path.lineTo(bx + w1 * s, by); path.lineTo(bx - w1 * s, by); path.closePath();
        g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${Math.max(4, w1 * s * .22).toFixed(1)}px)`;
        q = g.createLinearGradient(0, 0, 0, by); q.addColorStop(0, rgb(col, a * .06)); q.addColorStop(.5, rgb(col, a * .2)); q.addColorStop(.9, rgb(col, a * .34)); q.addColorStop(1, rgb(col, a * .1)); g.fillStyle = q; g.fill(path);
        g.filter = 'none'; q = g.createRadialGradient(bx, by - .6 * s, 0, bx, by - .6 * s, 1.6 * s); q.addColorStop(0, rgb(col, a * .22)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.fillRect(bx - 1.6 * s, by - 2.2 * s, 3.2 * s, 3.2 * s);
        g.restore();
        return path;
      };
      const litB = shaft(boys[0], boys[1], .35, 1.2, [255, 226, 176], beamB);
      const litP = shaft(pro[0], pro[1], .55, 1.7, [255, 230, 186], beamP);
      let col = null, colX = null;
      if (open > 0) { // the column of clear air from the plate down to them, and a little of the starlight in it
        const bx = spot[0], by = spot[1], brx = RS * spot[2] * .95, trx = hrx * .7;
        col = new Path2D(); col.moveTo(hx - trx, hy); col.lineTo(hx + trx, hy); col.lineTo(bx + brx, by); col.ellipse(bx, by, brx, brx * .2, 0, 0, Math.PI); col.closePath();
        g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${Math.round(brx * .12)}px)`;
        q = g.createLinearGradient(0, hy, 0, by); q.addColorStop(0, `rgba(150,170,226,${(.26 * open).toFixed(3)})`); q.addColorStop(.6, `rgba(160,180,232,${(.14 * open).toFixed(3)})`); q.addColorStop(1, `rgba(180,198,240,${(.24 * open).toFixed(3)})`);
        g.fillStyle = q; g.fill(col); g.restore();
        colX = new Path2D(); colX.moveTo(hx - trx * 1.18, hy); colX.lineTo(hx + trx * 1.18, hy); colX.lineTo(bx + brx * 1.16, by + 2); colX.ellipse(bx, by + 2, brx * 1.16, brx * .25, 0, 0, Math.PI); colX.closePath();
      }

      // ---------- the rain: three depths of streaks, swept in sheets, none inside the column ----------
      const rg = st.rg; rg.setTransform(1, 0, 0, 1, 0, 0); rg.globalCompositeOperation = 'source-over'; rg.globalAlpha = 1; rg.clearRect(0, 0, st.rc.width, st.rc.height); rg.setTransform(d, 0, 0, d, 0, 0);
      [[.55, .55, 1], [1, .55, 1.7], [1.9, .45, 2.8]].forEach(([sc, a, sp], i) => {
        const T = 256 * sc, oy = ((p * 7 + t * 1.5) * sp * T + i * 97) % T, ox = -oy * .2;
        rg.save(); rg.translate(ox, oy); rg.scale(sc, sc); rg.globalAlpha = a; rg.fillStyle = st.tiles[i]; rg.fillRect(-ox / sc - 256, -oy / sc - 256, W / sc + 512, H / sc + 512); rg.restore();
      });
      rg.globalCompositeOperation = 'destination-in'; // sheets: the rain thickens and thins in broad bands driven by the wind
      q = rg.createLinearGradient(0, 0, W, H * .3);
      for (let i = 0; i <= 8; i++) { const u = i / 8, v = .78 + .22 * Math.sin(u * 9 + p * 14 + t * .6); q.addColorStop(u, `rgba(0,0,0,${v.toFixed(3)})`); }
      rg.fillStyle = q; rg.fillRect(0, 0, W, H);
      if (col) { rg.globalCompositeOperation = 'destination-out'; rg.filter = `blur(${Math.max(3, hrx * .025).toFixed(1)}px)`; rg.fillStyle = `rgba(0,0,0,${c01(open * 1.3).toFixed(3)})`; rg.fill(col); rg.beginPath(); rg.ellipse(hx, hy, hrx * .8, hry * .8, 0, 0, TAU); rg.fill(); rg.filter = 'none'; }
      g.globalAlpha = .85; g.drawImage(st.rc, 0, 0, W, H); g.globalAlpha = 1;
      g.globalCompositeOperation = 'lighter';
      for (const [path, a] of [[litB, beamB], [litP, beamP * .6]]) if (path && a > 0) { g.save(); g.clip(path); g.globalAlpha = .9 * a; g.drawImage(st.rc, 0, 0, W, H); g.restore(); }
      if (colX) { g.save(); g.clip(colX); g.globalAlpha = .9 * open; g.drawImage(st.rc, 0, 0, W, H); g.restore(); } // the walls of rain round the column, lit from inside it
      if (fl > .02) { g.globalAlpha = .7 * fl; g.drawImage(st.rc, 0, 0, W, H); }
      g.globalAlpha = 1;
      // splashes on the ground, none on the dry patch
      g.strokeStyle = 'rgba(200,210,232,.5)'; g.lineWidth = 1;
      for (const o of SPL) {
        const y = CY + 6 + o.y ** .7 * (H - CY), x = o.x * W, u = (o.ph + t * o.sp) % 1, s = (y - CY) / H * 9 + 1;
        if (col && Math.hypot((x - spot[0]) / (RS * spot[2] * 1.05), (y - spot[1]) / (RS * spot[2] * .3)) < 1) continue;
        g.globalAlpha = (1 - u) * .8; g.beginPath(); g.moveTo(x - s * u * 1.2, y - s * u); g.lineTo(x - s * u * .4, y); g.moveTo(x + s * u * 1.2, y - s * u); g.lineTo(x + s * u * .4, y); g.stroke();
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

      // ---------- haze on the horizon, the flash, a vignette, grain ----------
      q = g.createLinearGradient(0, CY - H * .07, 0, CY + H * .05);
      q.addColorStop(0, rgb(FOG, 0)); q.addColorStop(.6, rgb(mixc(FOG, [120, 128, 160], fl * .5), .4)); q.addColorStop(1, rgb(FOG, 0));
      g.fillStyle = q; g.fillRect(0, CY - H * .07, W, H * .12);
      if (fl > .01) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(120,130,170,${(.08 * fl).toFixed(3)})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
      q = g.createRadialGradient(W * .42, H * .55, Math.min(W, H) * .3, W * .42, H * .55, Math.hypot(W, H) * .62);
      q.addColorStop(0, 'rgba(4,6,12,0)'); q.addColorStop(1, 'rgba(4,6,12,.55)');
      g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
    },
  };
  // a far-band palm, tinted once per colour step (the band colour only changes with the flash)
  function tint1(st, spr, col) {
    const key = col.map((v) => (v / 8) | 0).join(','); st.tc = st.tc || new Map();
    let c = st.tc.get(spr)?.get(key);
    if (!c) { if (!st.tc.has(spr)) st.tc.set(spr, new Map()); const m = st.tc.get(spr); if (m.size > 40) m.clear(); c = tint(spr, rgb(col)); m.set(key, c); }
    return c;
  }
})();
