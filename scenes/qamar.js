// الغلاف: المدينة ليلة النصف من شهر رمضان سنة ٣ هـ، تحت البدر. A pinhole camera over the town in metres (x across, y up,
// z away from the camera, looking north): flat-roofed mudbrick houses in clusters with a few lamps, palm groves between
// them, mist lying in the groves, the long ridge of Uhud far off, and the full moon low in the west (left) behind thin
// moonlit cloud. On a near roof, on a small mat by an oil lamp, al-Hasan (Holy.draw, who 'hasan': veil and gold disc)
// prays: standing under the title, then bowing, prostrate and seated while the camera moves in toward the roof.
// Everything follows from p; t only twinkles the stars and the lamps and sways the cloth.
//   -.05–.12  the town, still            .12–1.05  the camera moves in toward the roof
//   -.05–.45  standing in prayer         .47–.6 bowing   .63–.82 prostrate   .85– seated
(() => {
  const R = rng(1503);
  const STARS = Array.from({ length: 170 }, () => ({ x: R(), y: Math.pow(R(), 1.5), r: .4 + R() * 1.1, a: .15 + R() * .55, sp: .3 + R() * 1.4, ph: R() * TAU }));
  // the town (metres): a close quarter of courtyard houses round his roof, clusters further off, palm groves between.
  // Invented counts: a 13 × 9 grid of plots (about a quarter left open), 16 far clusters, 30 groves.
  const FX = -3.2, FZ = 12, RH = 5.6; // his roof: the figure's ground point, the roof's height
  let ITEMS = [];
  const house = (x, z, w, d, hg) => ITEMS.push({ k: 0, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, z: z - d / 2, hg, lit: R() < .38 ? .2 + R() * .6 : -1, door: R() < .5, dark: R(), ph: R() * TAU, up: R() < .16 ? [R() < .5 ? .08 : .45, 2 + R() * .6] : null });
  const palm = (x, z, hg) => ITEMS.push({ k: 1, x, z, hg, v: (R() * 5) | 0 });
  for (let gx = -6; gx <= 6; gx++) for (let gz = 0; gz < 9; gz++) {
    const x = gx * 11.5 + (R() - .5) * 3, z = 20 + gz * 11 + (R() - .5) * 3, w = 7 + R() * 3.5, dd = 7 + R() * 3, hg = (gz < 2 ? 2.4 : 2.7) + R() * (gz < 2 ? 1.4 : 2) + (gz > 1 && R() < .1 ? 1.4 : 0);
    if (R() < .26 || (Math.abs(x - FX) < 9 && z < 21)) { if (R() < .45) palm(x + (R() - .5) * 4, z + (R() - .5) * 4, 9 + R() * 6); continue; }
    house(x, z, w, dd, hg);
  }
  for (let c = 0; c < 16; c++) {
    const cz = 110 + Math.pow(R(), 1.2) * 600, cx = (R() * 2 - 1) * (cz * .85 + 25), n = 5 + (R() * 16 | 0);
    for (let i = 0; i < n; i++) house(cx + (R() * 2 - 1) * (8 + n * 2.2), cz + (R() * 2 - 1) * (6 + n * 1.6), 6 + R() * 8, 6 + R() * 7, 2.8 + R() * 2.6 + (R() < .12 ? 2.4 : 0));
  }
  for (let c = 0; c < 30; c++) {
    const cz = 60 + Math.pow(R(), 1.05) * 1300, cx = (R() * 2 - 1) * (cz * .95 + 30), n = 6 + (R() * 22 | 0), rr = 6 + n * 1.4;
    for (let i = 0; i < n; i++) palm(cx + (R() * 2 - 1) * rr, cz + (R() * 2 - 1) * rr * .7, 8 + R() * 8);
  }
  ITEMS = ITEMS.filter((o) => o.z > 13 && !(o.k === 1 && o.z < 46));
  ITEMS.sort((a, b) => b.z - a.z);

  const FOG = [26, 40, 56];
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  // ---------- palm sprites: 5 shapes × 4 haze levels, a silver rim on the moon's side (left) ----------
  const PW = 230, PH = 256;
  let SPR = null;
  // a date palm: a slim leaning trunk, a skirt of old fronds, and arching feathered fronds (each a serrated filled blade)
  function palmShape(g, v, ox, oy) {
    const r = rng(40 + v * 7), lean = (r() - .5) * 50, cx = PW / 2 + lean + ox, cy = PH * .27 + oy, bx = PW / 2 + ox, by = PH + oy;
    g.beginPath(); g.moveTo(bx - 5.5, by); g.quadraticCurveTo(bx + lean * .15 - 4.5, (by + cy) / 2, cx - 3, cy + 6); g.lineTo(cx + 3, cy + 6); g.quadraticCurveTo(bx + lean * .15 + 4.5, (by + cy) / 2, bx + 5.5, by); g.closePath(); g.fill();
    const frond = (a, L, droop, wk) => {
      const ex = cx + Math.cos(a) * L * .5, ey = cy + Math.sin(a) * L * .5 - L * .1, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * .55 + droop * L * .6;
      const A = [], B = [], n = 16;
      for (let j = 0; j <= n; j++) {
        const s = j / n, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty;
        const dx = 2 * (1 - s) * (ex - cx) + 2 * s * (tx - ex), dy = 2 * (1 - s) * (ey - cy) + 2 * s * (ty - ey), dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const l = L * .16 * wk * Math.sin(Math.PI * Math.min(1, s * 1.15)) ** .7 * (1 - .35 * s) * (j % 2 ? 1 : .55);
        A.push([px + (-uy * .75 + ux * .35) * l, py + (ux * .75 + uy * .35) * l + l * .45]);
        B.push([px + (uy * .75 + ux * .35) * l, py + (-ux * .75 + uy * .35) * l + l * .45]);
      }
      g.beginPath(); g.moveTo(cx, cy); A.forEach(([x, y]) => g.lineTo(x, y)); B.reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill();
      g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke();
    };
    for (let i = 0; i < 5; i++) frond(Math.PI * (.3 + i * .1) + (r() - .5) * .2, PH * .17, 1.1, .5); // the skirt of old fronds
    const N = 12 + (r() * 4 | 0);
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      frond(-Math.PI * (1.06 - u * 1.12) + (r() - .5) * .22, PH * (.33 + r() * .12), .25 + .85 * (Math.abs(u - .5) * 2) ** 1.4 * (.7 + r() * .3), .9 + r() * .3);
    }
  }
  function sprites() {
    SPR = [0, 1, 2, 3].map((l) => [0, 1, 2, 3, 4].map((v) => {
      const cv = mk(PW, PH), g = cv.getContext('2d'), k = l / 3.4, tone = rgb(mixc([6, 9, 14], FOG, k)), rim = rgb(mixc([150, 172, 190], FOG, k), .55 * (1 - k));
      g.lineCap = 'round';
      g.fillStyle = g.strokeStyle = rim; palmShape(g, v, -1.6, -1.2);
      g.fillStyle = g.strokeStyle = tone; palmShape(g, v, 0, 0);
      return cv;
    }));
  }

  // ---------- the moon (cached) and the sky (cached per size) ----------
  function moonCanvas(mr) {
    const n = Math.ceil(mr * 2 + 4), cv = mk(n, n), g = cv.getContext('2d'), c = n / 2;
    let q = g.createRadialGradient(c - mr * .3, c - mr * .3, 0, c, c, mr);
    q.addColorStop(0, '#fbfcfb'); q.addColorStop(.75, '#e4ebec'); q.addColorStop(1, '#c3cfd3');
    g.fillStyle = q; g.beginPath(); g.arc(c, c, mr, 0, TAU); g.fill();
    g.save(); g.clip();
    [[.22, -.25, .3, .13], [-.25, .12, .26, .12], [.08, .3, .2, .1], [-.38, -.32, .15, .09], [.42, .18, .14, .08], [-.05, -.02, .12, .06]].forEach(([dx, dy, r, a]) => {
      q = g.createRadialGradient(c + dx * mr, c + dy * mr, 0, c + dx * mr, c + dy * mr, r * mr);
      q.addColorStop(0, `rgba(118,134,146,${a * 1.6})`); q.addColorStop(1, 'rgba(118,134,146,0)');
      g.fillStyle = q; g.fillRect(0, 0, n, n);
    });
    g.restore();
    return cv;
  }
  function skyCanvas(st, W, H, d, L) {
    const cv = mk(Math.ceil(W * d), Math.ceil(H * d)), g = cv.getContext('2d');
    g.scale(d, d);
    let q = g.createLinearGradient(0, 0, 0, L.cy);
    q.addColorStop(0, '#03060f'); q.addColorStop(.45, '#091429'); q.addColorStop(.82, '#16263d'); q.addColorStop(1, '#22344a');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    const { mx, my, mr } = L;
    q = g.createRadialGradient(mx, my, mr, mx, my, mr * 9);
    q.addColorStop(0, 'rgba(206,220,228,.3)'); q.addColorStop(.25, 'rgba(170,190,206,.1)'); q.addColorStop(1, 'rgba(150,170,190,0)');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    // thin cloud streaks, silvered near the moon
    const r = rng(77);
    for (let i = 0; i < 9; i++) {
      const cx = mx + (r() - .35) * W * .9, cy = my + (r() - .3) * L.cy * .7, rx = W * (.12 + r() * .2), ry = Math.max(4, L.cy * (.01 + r() * .018));
      if (cy > L.cy - 10) continue;
      const near = Math.exp(-Math.hypot((cx - mx) / rx, (cy - my) / (mr * 4)) * 1.2);
      g.save(); g.translate(cx, cy); g.scale(rx, ry);
      q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      q.addColorStop(0, `rgba(${150 + near * 60 | 0},${166 + near * 56 | 0},${186 + near * 44 | 0},${.1 + near * .3})`); q.addColorStop(1, 'rgba(150,166,186,0)');
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    // the haze over the horizon
    q = g.createLinearGradient(0, L.cy - H * .12, 0, L.cy);
    q.addColorStop(0, 'rgba(40,58,78,0)'); q.addColorStop(1, 'rgba(40,58,78,.55)');
    g.fillStyle = q; g.fillRect(0, L.cy - H * .12, W, H * .12);
    st.moon = moonCanvas(mr * d);
    return cv;
  }

  // ---------- projection ----------
  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .25) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const quad = (g, a) => { g.beginPath(); a.forEach(([x, y, z], i) => { pj(x, y, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); };
  // a box seen from the south: front face, the top, the side that faces the camera; west faces (left) take the moon
  const C_FRONT = [17, 19, 25], C_WEST = [46, 50, 58], C_EAST = [10, 12, 17], C_TOP = [64, 70, 80], C_IN = [44, 48, 56];
  function box(g, x0, x1, z0, z1, y0, y1, f) {
    if (x0 > EX) { quad(g, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]); g.fillStyle = rgb(mixc(C_WEST, FOG, f)); g.fill(); }
    else if (x1 < EX) { quad(g, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]]); g.fillStyle = rgb(mixc(C_EAST, FOG, f)); g.fill(); }
    quad(g, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]); g.fillStyle = rgb(mixc(C_FRONT, FOG, f)); g.fill();
    if (y1 < EY) {
      quad(g, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]); g.fillStyle = rgb(mixc(C_TOP, FOG, f)); g.fill();
      if (PS > 1.2 && x1 - x0 > 1.4) { const e = .32; quad(g, [[x0 + e, y1, z0 + e], [x1 - e, y1, z0 + e], [x1 - e, y1, z1 - e], [x0 + e, y1, z1 - e]]); g.fillStyle = rgb(mixc(C_IN, FOG, f)); g.fill(); } // the parapet round the roof
    }
    pj(x0, y1, z0); const ax = PX, ay = PY; pj(x1, y1, z0);
    g.strokeStyle = rgb(mixc([120, 140, 158], FOG, f), .5); g.lineWidth = Math.max(.6, PS * .06); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke();
  }

  S.qamar = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      if (!SPR) sprites();
      const g = st.g, d = cv.width / W, wide = W >= 820;
      const L = wide
        ? { cy: H * .52, F: H * 1.2, mx: W * .17, my: H * .2, mr: Math.max(24, Math.min(58, H * .06)), x0: .27, x1: .31 }
        : { cy: H * .62, F: H * .8, mx: W * .76, my: H * .53, mr: Math.max(20, Math.min(40, W * .07)), x0: .36, x1: .42 };
      const key = `${cv.width}x${cv.height}`;
      if (st.key !== key) { st.key = key; st.sky = skyCanvas(st, W, H, d, L); }
      g.setTransform(d, 0, 0, d, 0, 0);

      // the camera: still, then in toward the roof, keeping him at the same place on screen
      const push = ease.io(seg(p, .12, 1.05));
      CX = W * .5; CY = L.cy; F = L.F; EY = RH + mix(3.4, 2.2, push); EZ = mix(0, 5.6, push);
      EX = FX - (mix(L.x0, L.x1, push) * W - CX) * (FZ - EZ) / F;

      // sky, stars, moon
      g.drawImage(st.sky, 0, 0, W, H);
      for (const s of STARS) {
        const x = s.x * W, y = s.y * CY * .95, dm = Math.hypot(x - L.mx, y - L.my) / L.mr;
        if (dm < 5) continue;
        const a = s.a * (.55 + .45 * Math.sin(t * s.sp + s.ph)) * Math.min(1, (dm - 5) / 8) * (1 - .6 * (y / CY) ** 2);
        g.fillStyle = `rgba(228,236,242,${a.toFixed(3)})`; g.beginPath(); g.arc(x, y, s.r, 0, TAU); g.fill();
      }
      g.drawImage(st.moon, L.mx - st.moon.width / d / 2, L.my - st.moon.height / d / 2, st.moon.width / d, st.moon.height / d);

      // Uhud far off, a nearer low ridge on the west
      const ridge = (z, hf, col, rimA) => {
        g.beginPath(); g.moveTo(-4, CY + 2);
        for (let X = -4; X <= W + 12; X += 8) { const x = EX + (X - CX) * (z - EZ) / F, h = hf(x); g.lineTo(X, CY + (EY - h) * F / (z - EZ)); }
        g.lineTo(W + 12, CY + 2); g.closePath(); g.fillStyle = rgb(col); g.fill();
        if (rimA) { g.strokeStyle = `rgba(170,190,206,${rimA})`; g.lineWidth = 1; g.stroke(); }
      };
      ridge(5600, (x) => 20 + 210 * smooth(c01(1 - Math.abs(x - 500) / 4600)) * (.62 + .22 * Math.sin(x * .0012 + .4) + .12 * Math.sin(x * .0041 + 1.3) + .05 * Math.sin(x * .013)), [24, 35, 49], .14);
      ridge(2100, (x) => 6 + 52 * smooth(c01(1 - Math.abs(x + 1500) / 1300)) * (.7 + .2 * Math.sin(x * .006) + .1 * Math.sin(x * .021)), [18, 27, 38], .1);

      // the ground
      let q = g.createLinearGradient(0, CY, 0, H);
      q.addColorStop(0, '#18263a'); q.addColorStop(.12, '#0d1520'); q.addColorStop(1, '#04070b');
      g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
      st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();

      // the town, far to near, with mist lying in the groves
      const MIST = [620, 230, 80];
      let mi = 0;
      const mist = (z, a) => {
        if (!pj(0, 0, z)) return; const y = PY, hb = 9 * PS + 6;
        q = g.createLinearGradient(0, y - hb, 0, y + hb * .25);
        q.addColorStop(0, 'rgba(120,142,164,0)'); q.addColorStop(.75, `rgba(120,142,164,${a})`); q.addColorStop(1, 'rgba(120,142,164,0)');
        g.fillStyle = q; g.fillRect(0, y - hb, W, hb * 1.25);
      };
      const lamps = [];
      for (const o of ITEMS) {
        while (mi < MIST.length && o.z < MIST[mi]) mist(MIST[mi], [.2, .16, .1][mi++]);
        if (o.z - EZ < 1) continue;
        const f = 1 - Math.exp(-(o.z - EZ) / 430);
        if (o.k === 1) {
          if (!pj(o.x, 0, o.z)) continue;
          const hp = o.hg * PS; if (hp < 1.2) continue;
          const sw = hp * PW / PH; if (PX + sw < 0 || PX - sw > W) continue;
          g.drawImage(SPR[Math.min(3, f * 4.2 | 0)][o.v], PX - sw / 2, PY - hp, sw, hp);
        } else {
          pj(o.x1, 0, o.z0); if (PX < -2) continue; pj(o.x0, 0, o.z0); if (PX > W + 2) continue;
          box(g, o.x0, o.x1, o.z0, o.z1, 0, o.hg, f);
          if (o.dark < .45 && o.lit < 0) { // an unlit doorway
            const lx = mix(o.x0 + .8, o.x1 - .8, o.dark * 2.2); pj(lx - .45, 1.9, o.z0); const ax = PX, ay = PY; pj(lx + .45, 0, o.z0);
            g.fillStyle = rgb(mixc([4, 5, 8], FOG, f)); g.fillRect(ax, ay, Math.max(.6, PX - ax), Math.max(.6, PY - ay));
          }
          if (o.up) { const [u, uh] = o.up, w = o.x1 - o.x0; box(g, o.x0 + w * u, o.x0 + w * (u + .45), o.z0 + (o.z1 - o.z0) * .4, o.z1 - .4, o.hg, o.hg + uh, f); }
          if (o.lit >= 0) {
            const lx = mix(o.x0 + .6, o.x1 - .6, o.lit), [ww, wh, wy] = o.door ? [.9, 1.9, 0] : [.6, .7, 1.4];
            pj(lx - ww / 2, wy + wh, o.z0); const ax = PX, ay = PY; pj(lx + ww / 2, wy, o.z0);
            const a = (1 - f * .7) * (.72 + .28 * Math.sin(t * 1.3 + o.ph) * Math.sin(t * 2.1 + o.ph * 2));
            g.fillStyle = `rgba(255,196,118,${a.toFixed(3)})`; g.fillRect(ax, ay, Math.max(.8, PX - ax), Math.max(.8, PY - ay));
            lamps.push([(ax + PX) / 2, (ay + PY) / 2, Math.max(4, PS * 1.3), a * (1 - f * .5)]);
          }
        }
      }
      while (mi < MIST.length) mist(MIST[mi], [.2, .16, .1][mi++]);
      g.globalCompositeOperation = 'lighter';
      for (const [x, y, r, a] of lamps) {
        q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,170,90,${(.3 * a).toFixed(3)})`); q.addColorStop(1, 'rgba(255,170,90,0)');
        g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      g.globalCompositeOperation = 'source-over';

      // the moon's haze over the roofs toward the west
      g.globalCompositeOperation = 'screen';
      g.save(); g.translate(L.mx, CY); g.scale(1, .32);
      q = g.createRadialGradient(0, 0, 0, 0, 0, W * .6);
      q.addColorStop(0, 'rgba(96,116,138,.34)'); q.addColorStop(.5, 'rgba(70,88,110,.12)'); q.addColorStop(1, 'rgba(60,80,100,0)');
      g.fillStyle = q; g.fillRect(-W * .6, -W * .6, W * 1.2, W * 1.2); g.restore();
      g.globalCompositeOperation = 'source-over';
      // his roof: the slab, a low parapet on the far and west sides, the mat, the lamp
      const rx0 = FX - 2.6, rx1 = FX + 3.4, rz0 = Math.max(FZ - 1.7, EZ + .5), rz1 = FZ + 2.4;
      box(g, rx0, rx1, rz0, rz1, 0, RH, 0);
      quad(g, [[rx0, RH, rz0], [rx1, RH, rz0], [rx1, RH, rz1], [rx0, RH, rz1]]);
      pj(0, RH, rz1); const ty0 = PY; pj(0, RH, rz0);
      q = g.createLinearGradient(0, ty0, 0, PY); q.addColorStop(0, '#34455a'); q.addColorStop(1, '#141c26');
      g.fillStyle = q; g.fill();
      g.save(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.fillStyle = st.pat; g.fillRect(0, ty0, W, H); g.restore();
      box(g, rx0, rx1, rz1 - .35, rz1, RH, RH + .55, 0);
      box(g, rx0, rx0 + .35, rz0, rz1 - .35, RH, RH + .55, 0);
      // his moon shadow falls toward us and to the right (the moon is low in the west, ahead)
      const stand = 1 - seg(p, .45, .47) * (1 - seg(p, .85, .87) * .5);
      quad(g, [[FX - .22, RH, FZ + .05], [FX + .22, RH, FZ + .05], [FX + 1.5, RH, FZ - 2.7], [FX + .95, RH, FZ - 2.8]]);
      g.fillStyle = `rgba(4,6,10,${(.42 * stand).toFixed(3)})`; g.fill();
      quad(g, [[FX - .75, RH, FZ - .5], [FX + 1.2, RH, FZ - .5], [FX + 1.2, RH, FZ + .5], [FX - .75, RH, FZ + .5]]);
      g.fillStyle = '#4a201c'; g.fill(); g.strokeStyle = 'rgba(201,165,78,.55)'; g.lineWidth = Math.max(1, PS * .04); g.stroke();
      // the oil lamp at the mat's corner, and its warm pool on the roof
      pj(FX + 1.55, RH, FZ - .35); const lx = PX, ly = PY, ls = PS, fl = .85 + .15 * Math.sin(t * 7.3) * Math.sin(t * 4.1);
      g.globalCompositeOperation = 'lighter';
      q = g.createRadialGradient(lx, ly - ls * .1, 0, lx, ly - ls * .1, ls * 1.6);
      q.addColorStop(0, `rgba(255,178,96,${(.34 * fl).toFixed(3)})`); q.addColorStop(1, 'rgba(255,178,96,0)');
      g.fillStyle = q; g.fillRect(lx - ls * 1.6, ly - ls * 1.7, ls * 3.2, ls * 3.2);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#2a1c14'; g.beginPath(); g.ellipse(lx, ly - ls * .03, ls * .1, ls * .045, 0, 0, TAU); g.fill();
      g.fillStyle = `rgba(255,214,140,${fl.toFixed(3)})`; g.beginPath(); g.ellipse(lx + ls * .06, ly - ls * .09, ls * .018, ls * .04 * fl, 0, 0, TAU); g.fill();

      // al-Hasan at prayer: each posture fades into the next
      if (window.Holy) {
        pj(FX, RH, FZ); const fx = PX, fy = PY, fh = 1.78 * PS;
        [['stand', -1, .45], ['ruku', .47, .6], ['sujud', .63, .82], ['sit', .85, 2]].forEach(([pose, a0, a1]) => {
          const a = seg(p, a0 - .02, a0) * (1 - seg(p, a1, a1 + .02));
          if (a > 0) Holy.draw(g, { who: 'hasan', pose, x: fx, y: fy, h: fh, t, amb: .3, alpha: a });
        });
      }

      // a soft vignette
      q = g.createRadialGradient(W * .45, H * .55, Math.min(W, H) * .35, W * .45, H * .55, Math.hypot(W, H) * .62);
      q.addColorStop(0, 'rgba(2,4,9,0)'); q.addColorStop(1, 'rgba(2,4,9,.55)');
      g.fillStyle = q; g.fillRect(0, 0, W, H);
    },
  };
})();
