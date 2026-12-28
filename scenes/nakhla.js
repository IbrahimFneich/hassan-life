// النخلة اليابسة (al-Kafi 1:462 h.4, from al-Sadiq). Sunset going to dusk at a water stop on the road of an umra:
// a small pool ringed with stones, two palms dead of thirst, a mat under each. He sits under one (Holy.draw, who
// 'hasan'), the man of the Zubayr family under the other (a faceless silhouette); the cameleer stands by his couched
// camels behind. The Zubayri lifts his head to the dry crown; he raises his sleeve to the sky; the palm turns green from
// the heart of the crown outward, comes back to life, fills with leaf and hangs with clusters of fresh dates; the
// cameleer says «سحرٌ والله» and is answered; at the end a man climbs to cut the dates (told in the prose after).
// A pinhole camera over a small world in metres (x across, y up, z north; the sun sets on the left), keyed on p; the
// camera tilts up to the crown during the miracle. Everything follows from p; t only sways the fronds and the cloth.
//   -.05–.2  the water stop at sunset              .2–.36  the Zubayri lifts his head to the crown
//   .3–.42   he raises his sleeve; the camera tilts up  .42–.54  the palm turns green
//   .5–.66   it lives again: the fronds lift and fill   .6–.74   clusters of fresh dates hang and ripen
//   .72–.9   the cameleer, and the reply             .86–1.05 a man climbs to cut the dates; dusk, the first stars
(() => {
  const R = rng(4624);
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };

  // ---------- the world (metres). Invented: two palms 7.5 and 7 m tall, two couched camels, one cameleer, five date
  // clusters, the pool, 90 tufts and stones, 3 ranges of hills. ----------
  const HX = -3, HZ = 16, P1 = [-4.9, 17.6, 7.5], ZX = 4.4, ZZ = 18.2, P2 = [6.3, 19.6, 7], POOL = [1.1, 13.6, 1.8];
  const CM = [1.6, 27], CAMELS = [[3.8, 28.6, -1], [-.6, 30.5, 1]];
  const TUFT = Array.from({ length: 90 }, () => ({ x: (R() * 2 - 1) * 40, z: 3 + R() ** 1.3 * 70, r: .2 + R() * .45, k: R() }));
  const RIPPLE = []; for (let i = 0; i < 16; i++) { const x = (R() * 2 - 1) * 22, z = 3 + R() ** 1.4 * 30, w = 2 + R() * 3.5, ph = R() * 9; for (let j = 0; j < 7; j++) RIPPLE.push({ x: x + j * .15, z: z + j * .38, w: w * (1 - Math.abs(j - 3) * .12), ph: ph + j * .6 }); }
  const STARS = Array.from({ length: 120 }, () => ({ x: R(), y: R() ** 1.3 * .55, r: .4 + R() * 1, a: .2 + R() * .6, sp: .3 + R() * 1.2, ph: R() * TAU }));
  const CLOUDS = Array.from({ length: 7 }, () => ({ x: R() * 1.1 - .05, y: .1 + R() * .45, rx: .1 + R() * .2, ry: .01 + R() * .016, a: .4 + R() * .4 }));
  const ridgeH = (seed, amp) => { const r = rng(seed), ph = [r() * 9, r() * 9, r() * 9]; return (x) => amp * (.55 + .3 * Math.sin(x * .0011 + ph[0]) + .18 * Math.sin(x * .0037 + ph[1]) + .08 * Math.sin(x * .011 + ph[2])); };
  const RIDGES = [[3800, ridgeH(1, 300)], [2000, ridgeH(2, 140)], [900, ridgeH(3, 46)]];

  const SITM = [-.42, 0, -.4, .3, -.27, .66, -.2, .86, -.16, .95, -.15, 1.03, -.08, 1.12, .03, 1.14, .1, 1.06, .1, .95, .17, .86, .26, .55, .42, .28, .46, 0];
  const MAN = [-.34, 0, -.27, .55, -.2, 1.0, -.25, 1.3, -.21, 1.42, -.17, 1.5, -.16, 1.62, -.1, 1.74, .02, 1.78, .11, 1.7, .12, 1.58, .08, 1.5, .2, 1.42, .24, 1.25, .19, 1.0, .26, .55, .32, 0];
  const KNEEL = [-1.1, 0, -1.08, .55, -.8, .85, -.35, 1.18, .05, 1.12, .4, .86, .75, .78, 1.0, 1.05, 1.15, 1.4, 1.38, 1.48, 1.48, 1.4, 1.36, 1.3, 1.18, 1.0, 1.0, .55, .95, .3, 1.05, 0];

  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .3) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const shape = (pa, sh, bx, by, s, dir, lean = 0) => { for (let i = 0; i < sh.length; i += 2) { const X = bx + (sh[i] + lean * sh[i + 1]) * dir * s, Y = by - sh[i + 1] * s; i ? pa.lineTo(X, Y) : pa.moveTo(X, Y); } pa.closePath(); };

  // ---------- a date palm in screen space: base (bx, by), height hp px. o: green (0 dry → 1), life (the crown lifts),
  // leaf (the leaflets fill), fruit (0..1), sun (rim colour), dusk (0..1 darkens), seed, t ----------
  function palm(g, bx, by, hp, o) {
    const r = rng(o.seed), lean = hp * (o.seed % 2 ? .06 : -.05), cx = bx + lean, cy = by - hp, dk = o.dusk;
    const shade = (c) => mixc(c, [24, 18, 26], dk * .55);
    // the trunk, with the stubs of old leaf bases
    const tw0 = hp * .05, tw1 = hp * .036;
    g.beginPath(); g.moveTo(bx - tw0, by); g.quadraticCurveTo(bx + lean * .3 - tw0 * .85, by - hp * .5, cx - tw1, cy + hp * .05); g.lineTo(cx + tw1, cy + hp * .05); g.quadraticCurveTo(bx + lean * .3 + tw0 * .85, by - hp * .5, bx + tw0, by); g.closePath();
    let q = g.createLinearGradient(bx - tw0, 0, bx + tw0, 0); q.addColorStop(0, rgb(shade(mixc([150, 112, 80], [140, 108, 76], o.green)))); q.addColorStop(.45, rgb(shade([96, 72, 54]))); q.addColorStop(1, rgb(shade([52, 40, 34])));
    g.fillStyle = q; g.fill();
    g.save(); g.clip(); g.strokeStyle = rgb(shade([40, 30, 26]), .55); g.lineWidth = Math.max(.6, hp * .004);
    for (let y = by - hp * .02; y > cy + hp * .06; y -= hp * .028) { const u = (by - y) / hp, x = mix(bx, cx, u * u) + lean * .3 * Math.sin(u * Math.PI) * 0; g.beginPath(); g.moveTo(x - tw0, y + hp * .012); g.lineTo(x + tw0, y - hp * .006); g.moveTo(x - tw0, y - hp * .006); g.lineTo(x + tw0, y + hp * .012); g.stroke(); }
    g.restore();
    g.strokeStyle = rgb(o.sun, .5 * (1 - dk)); g.lineWidth = Math.max(.8, hp * .005); g.beginPath(); g.moveTo(bx - tw0, by); g.quadraticCurveTo(bx + lean * .3 - tw0 * .85, by - hp * .5, cx - tw1, cy + hp * .05); g.stroke();
    // a frond: a serrated blade along a curve; dry ones hang, thin and torn
    const frond = (a, L, droop, wk, col, rimA) => {
      const sw = Math.sin(o.t * .8 + a * 3) * .025 * L;
      const ex = cx + Math.cos(a) * L * .5, ey = cy + Math.sin(a) * L * .5 - L * .12, tx = cx + Math.cos(a) * L + sw, ty = cy + Math.sin(a) * L * .55 + droop * L * .62;
      const A = [], B = [], n = L > 70 ? 30 : 18;
      for (let j = 0; j <= n; j++) {
        const s = j / n, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty;
        const dx = 2 * (1 - s) * (ex - cx) + 2 * s * (tx - ex), dy = 2 * (1 - s) * (ey - cy) + 2 * s * (ty - ey), dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const l = L * .17 * wk * Math.sin(Math.PI * Math.min(1, s * 1.12)) ** .7 * (1 - .3 * s) * (L > 70 ? .9 + .1 * Math.sin(j * 2.3) : j % 2 ? 1 : .5 + .2 * wk);
        const hang = .45 + (1 - wk) * .5;
        A.push([px + (-uy * .72 + ux * .38) * l, py + (ux * .72 + uy * .38) * l + l * hang]);
        B.push([px + (uy * .72 + ux * .38) * l, py + (-ux * .72 + uy * .38) * l + l * hang]);
      }
      g.beginPath(); g.moveTo(cx, cy); A.forEach(([x, y]) => g.lineTo(x, y)); [...B].reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath();
      if (L > 70) { // near: a faint blade, then each leaflet as a stroke, so the frond reads as feathered
        g.fillStyle = rgb(col, mix(1, .4, c01((wk - .3) * 1.6))); g.fill();
        g.strokeStyle = rgb(col, c01((wk - .3) * 2)); g.lineWidth = Math.max(1, L * .012); g.lineCap = 'round'; g.beginPath();
        for (let j = 1; j <= n; j++) { if (wk < .6 && (j * 7 + (a * 10 | 0)) % 3 === 0) continue; const s = j / n, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty; g.moveTo(px, py); g.lineTo(A[j][0], A[j][1]); g.moveTo(px, py); g.lineTo(B[j][0], B[j][1]); }
        g.stroke();
      } else { g.fillStyle = rgb(col); g.fill(); }
      g.strokeStyle = rgb(mixc(col, [255, 240, 200], .25), .8); g.lineWidth = Math.max(.7, L * .012); g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke();
      if (rimA > 0) { g.strokeStyle = rgb(o.sun, rimA); g.lineWidth = Math.max(.6, L * .01); g.beginPath(); A.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
    };
    for (let i = 0; i < 6; i++) frond(Math.PI * (.32 + i * .075) + (r() - .5) * .15, hp * .2, 1.2, .35, shade([108, 82, 58]), 0); // the skirt of old dead fronds
    // date clusters hang under the crown (drawn before the fronds over them)
    if (o.fruit > 0) for (let c = 0; c < 5; c++) {
      const f = c01(o.fruit * 1.6 - c * .15); if (f <= 0) continue;
      const a = mix(-.95, .95, c / 4), sx = cx + Math.sin(a) * hp * .05, sy = cy + hp * .03, ex = sx + Math.sin(a) * hp * .11, ey = sy + hp * .2 * f;
      g.strokeStyle = rgb(shade([178, 140, 60])); g.lineWidth = Math.max(1, hp * .006); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + Math.sin(a) * hp * .1, sy + hp * .02, ex, ey); g.stroke();
      const rr = rng(c * 13 + 5), ripe = c01(o.fruit * 1.4 - .3);
      for (let dd = 0; dd < 34; dd++) {
        const u = rr(), px = mix(sx + Math.sin(a) * hp * .07, ex, u) + (rr() - .5) * hp * .05 * u, py = mix(sy + hp * .04, ey, u) + (rr() - .5) * hp * .02;
        const col = mixc(mixc([196, 176, 70], [222, 150, 52], c01(ripe * 1.4)), [146, 62, 34], c01(ripe * 1.6 - .5 + rr() * .3));
        g.fillStyle = rgb(shade(col), f); g.beginPath(); g.ellipse(px, py, hp * .0075 * f, hp * .011 * f, a * .3, 0, TAU); g.fill();
      }
    }
    const N = 17;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), gk = c01(o.green * 1.7 - Math.abs(u - .5) * 1.3), lift = c01(o.life * 1.3 - Math.abs(u - .5) * .4);
      const dry = mixc([132, 100, 66], [160, 124, 82], r()), live = mixc([58, 104, 52], [92, 140, 64], u * .6 + r() * .3);
      const col = shade(mixc(mixc(dry, [120, 150, 70], gk * (1 - lift) * .6), live, Math.min(gk, .35 + lift * .65) * c01(gk * 1.4)));
      const a = -Math.PI * (1.04 - u * 1.08) + (r() - .5) * .2;
      const droop = mix(1.05 + .35 * r() + .3 * (1 - Math.abs(u - .5) * 2), .15 + .85 * (Math.abs(u - .5) * 2) ** 1.4, lift);
      frond(a, hp * mix(.4, .5, lift) * (.86 + r() * .2), droop, mix(.32 + r() * .15, 1, o.leaf * lift), col, .45 * (1 - dk) * (u < .5 ? 1 : .3));
    }
    return { cx, cy };
  }

  S.nakhla = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      const g = st.g, d = cv.width / W, wide = W >= 820;
      g.setTransform(d, 0, 0, d, 0, 0);

      // ---------- camera ----------
      const K = wide
        ? [[-.05, .3, 1.7, -7, 0], [.2, .3, 1.6, -1, 0], [.36, .32, 1.5, 4, .15], [.5, .36, 1.4, 5, .82], [.68, .36, 1.4, 5.5, .78], [.8, .3, 1.7, 1, .2], [1.05, .3, 1.8, -1, .3]]
        : [[-.05, .38, 1.7, -12, 0], [.2, .38, 1.6, -6, 0], [.36, .4, 1.5, 0, .15], [.5, .46, 1.4, 1, .8], [.68, .46, 1.4, 1.5, .76], [.8, .38, 1.7, -4, .2], [1.05, .38, 1.8, -6, .3]];
      const [xt, ey, ez, tilt] = keyAt(K, p);
      F = H * (wide ? 1.1 : .9); CX = W * .5; CY = H * ((wide ? .6 : .66) + tilt * (wide ? .24 : .2)); EY = ey; EZ = ez;
      EX = HX - (xt * W - CX) * (HZ - EZ) / F;

      // ---------- light: sunset going to dusk ----------
      const k = smooth(seg(p, -.05, 1.05)), elev = mix(.035, -.06, k), sunX = W * (wide ? .14 : .2), sunY = CY - Math.tan(elev) * F;
      const top = mixc([46, 58, 104], [10, 16, 40], k), mid = mixc([178, 130, 132], [62, 58, 96], k), hor = mixc([252, 176, 104], [196, 104, 76], k);
      const sunC = mixc([255, 196, 130], [255, 140, 90], k), haze = mixc([214, 160, 136], [104, 84, 104], k), dusk = c01(k * 1.15);
      let q = g.createLinearGradient(0, 0, 0, CY);
      q.addColorStop(0, rgb(top)); q.addColorStop(.55, rgb(mid)); q.addColorStop(.88, rgb(mixc(mid, hor, .7))); q.addColorStop(1, rgb(hor));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      for (const s of STARS) { const a = s.a * seg(p, .55 + s.y * .4, .95) * (.6 + .4 * Math.sin(t * s.sp + s.ph)); if (a <= 0) continue; g.fillStyle = `rgba(236,236,244,${a.toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * CY, s.r, 0, TAU); g.fill(); }
      { const a = seg(p, .42, .7); if (a > 0) { const vx = sunX + W * .06, vy = CY - H * .2; g.globalCompositeOperation = 'lighter'; q = g.createRadialGradient(vx, vy, 0, vx, vy, 9); q.addColorStop(0, `rgba(255,250,236,${a})`); q.addColorStop(1, 'rgba(255,250,236,0)'); g.fillStyle = q; g.fillRect(vx - 9, vy - 9, 18, 18); g.globalCompositeOperation = 'source-over'; } } // the evening star
      g.globalCompositeOperation = 'lighter';
      q = g.createRadialGradient(sunX, CY, 0, sunX, CY, W * .6);
      q.addColorStop(0, rgb(sunC, .55 * (1 - k * .6))); q.addColorStop(.06, rgb(sunC, .36 * (1 - k * .6))); q.addColorStop(.2, rgb(sunC, .14 * (1 - k * .5))); q.addColorStop(.5, rgb(sunC, .04)); q.addColorStop(1, rgb(sunC, 0));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      g.globalCompositeOperation = 'source-over';
      for (const c of CLOUDS) {
        const cx = c.x * W, cy = c.y * CY, rx = c.rx * W, ry = c.ry * H, near = Math.exp(-Math.abs(cx - sunX) / (W * .4));
        g.save(); g.translate(cx, cy); g.scale(rx, ry); q = g.createRadialGradient(0, .3, 0, 0, 0, 1);
        q.addColorStop(0, rgb(mixc(mixc([250, 170, 120], [140, 70, 90], k), [255, 220, 170], near * (1 - k) * .6), c.a)); q.addColorStop(1, rgb(mid, 0));
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
      if (elev > -.012) { const sr = Math.max(7, F * .011); q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr); q.addColorStop(0, '#fff2d8'); q.addColorStop(.8, rgb(sunC)); q.addColorStop(1, rgb(sunC, 0)); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(sunX, sunY, sr, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; }

      // ---------- the hills, the sand ----------
      RIDGES.forEach(([z, hf], i) => {
        const col = mixc(mixc([92, 64, 72], [36, 28, 44], k), haze, [.62, .4, .2][i]);
        g.beginPath(); g.moveTo(-4, CY + 2);
        for (let X = -4; X <= W + 12; X += 6) { const x = EX + (X - CX) * (z - EZ) / F; g.lineTo(X, CY + (EY - hf(x)) * F / (z - EZ)); }
        g.lineTo(W + 12, CY + 2); g.closePath(); g.fillStyle = rgb(col); g.fill();
        g.strokeStyle = rgb(sunC, .3 * (1 - k) * (1 - i * .25)); g.lineWidth = 1; g.stroke();
      });
      q = g.createLinearGradient(0, CY, 0, H);
      q.addColorStop(0, rgb(mixc(haze, hor, .3))); q.addColorStop(.12, rgb(mixc([196, 146, 104], [96, 76, 82], k)));
      q.addColorStop(.5, rgb(mixc([170, 124, 88], [70, 56, 64], k))); q.addColorStop(1, rgb(mixc([120, 86, 64], [40, 32, 40], k)));
      g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
      st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();
      g.globalCompositeOperation = 'screen';
      g.save(); g.translate(sunX, CY); g.scale(1, .2); q = g.createRadialGradient(0, 0, 0, 0, 0, W * .7);
      q.addColorStop(0, rgb(sunC, .45 * (1 - k * .7))); q.addColorStop(.4, rgb(sunC, .12 * (1 - k * .7))); q.addColorStop(1, rgb(sunC, 0)); g.fillStyle = q; g.fillRect(-W * .7, -W * .7, W * 1.4, W * 1.4); g.restore();
      g.globalCompositeOperation = 'source-over';
      // dune swells across the middle ground, lit on their western faces
      [[140, 3.2, 7], [70, 1.6, 3]].forEach(([z, amp, sd]) => {
        if (z - EZ < 2) return;
        const top2 = [], f2 = (x) => amp * (.5 + .5 * Math.sin(x * .05 + sd) * Math.sin(x * .013 + sd * 2));
        g.beginPath(); for (let X = -4; X <= W + 10; X += 6) { const x = EX + (X - CX) * (z - EZ) / F, Y = CY + (EY - f2(x)) * F / (z - EZ); top2.push([X, Y]); X === -4 ? g.moveTo(X, Y) : g.lineTo(X, Y); }
        const yb = CY + EY * F / (z - EZ) + 2; g.lineTo(W + 10, yb); g.lineTo(-4, yb); g.closePath();
        q = g.createLinearGradient(0, CY, 0, yb); q.addColorStop(0, rgb(mixc([206, 156, 112], [92, 74, 82], k))); q.addColorStop(1, rgb(mixc([176, 128, 92], [70, 56, 64], k), 0));
        g.fillStyle = q; g.fill();
        g.strokeStyle = rgb(sunC, .35 * (1 - k)); g.lineWidth = 1.2; g.beginPath(); top2.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.stroke();
      });

      // ---------- the ground things: shadows (to the east, right), tufts, the pool ----------
      const shL = Math.min(5, 1 / Math.tan(Math.max(.015, elev))), shA = .26 * c01(elev / .02);
      const shadow = (x, z, ht, w = .3) => { if (shA <= 0 || !pj(x, 0, z)) return; const ax = PX, ay = PY, ww = w * PS; if (!pj(x + shL * ht, 0, z - .25 * shL * ht)) return; g.beginPath(); g.moveTo(ax, ay - ww * .3); g.lineTo(PX, PY - ww * .15); g.lineTo(PX, PY + ww * .15); g.lineTo(ax, ay + ww * .3); g.closePath(); g.fill(); };
      g.fillStyle = `rgba(40,24,30,${shA.toFixed(3)})`;
      shadow(P1[0], P1[1], P1[2], .35); shadow(P2[0], P2[1], P2[2], .35); shadow(HX, HZ, 1.1, .5); shadow(ZX, ZZ - .3, 1.1, .5); shadow(CM[0], CM[1], 1.78);
      for (const o of RIPPLE) { // wind ripples on the sand in small fields, lit on the sun's side
        if (o.z - EZ < 2.5 || !pj(o.x, 0, o.z)) continue; if (PX < -200 || PX > W + 200) continue;
        const lw = Math.max(.4, PS * .02); g.lineWidth = lw;
        for (const [dy, c] of [[0, rgb(sunC, .16 * (1 - k * .7))], [lw * 1.5, 'rgba(40,24,30,.1)']]) {
          g.strokeStyle = c; g.beginPath();
          for (let i = 0; i <= 8; i++) { const u = i / 8, x = o.x - o.w / 2 + u * o.w, z = o.z + Math.sin(u * 6 + o.ph) * .12; pj(x, 0, z); i ? g.lineTo(PX, PY + dy) : g.moveTo(PX, PY + dy); }
          g.stroke();
        }
      }
      for (const o of TUFT) {
        if (o.z - EZ < 3 || !pj(o.x, 0, o.z)) continue; const r = o.r * PS; if (r < .4 || r > 18 || PX + r < 0 || PX - r > W) continue;
        const col = rgb(mixc(mixc([82, 60, 44], [34, 26, 32], k), haze, c01((o.z - EZ) / 120) * .6));
        if (o.k < .6) { g.strokeStyle = col; g.lineWidth = Math.max(.5, r * .12); g.beginPath(); for (let j = 0; j < 7; j++) { const a = -Math.PI * (.15 + .7 * j / 6); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.cos(a) * r * .5, PY + Math.sin(a) * r * .9, PX + Math.cos(a) * r, PY + Math.sin(a) * r * .8); } g.stroke(); }
        else { g.fillStyle = col; g.beginPath(); g.ellipse(PX, PY - r * .12, r * .42, r * .22, 0, 0, TAU); g.fill(); g.fillStyle = rgb(sunC, .4 * (1 - k)); g.beginPath(); g.ellipse(PX - r * .14, PY - r * .24, r * .16, r * .07, 0, 0, TAU); g.fill(); }
      }
      if (pj(POOL[0], 0, POOL[1])) { // the pool takes the sky; a ring of stones
        const rx = POOL[2] * PS, ry = rx * EY / (POOL[1] - EZ) * 1.1, px = PX, py = PY;
        q = g.createLinearGradient(0, py - ry, 0, py + ry); q.addColorStop(0, rgb(mixc(hor, mid, .3))); q.addColorStop(1, rgb(mixc(top, mid, .4)));
        g.fillStyle = 'rgba(60,44,40,.7)'; g.beginPath(); g.ellipse(px, py, rx * 1.18, ry * 1.25, 0, 0, TAU); g.fill();
        g.fillStyle = q; g.beginPath(); g.ellipse(px, py, rx, ry, 0, 0, TAU); g.fill();
        g.strokeStyle = rgb(sunC, .25 * (1 - k)); g.lineWidth = 1; g.beginPath(); g.ellipse(px - rx * .1, py - ry * .2, rx * .5, ry * .18, 0, 0, TAU); g.stroke();
        for (let i = 0; i < 13; i++) { if (i % 5 === 3) continue; const a = (i + .3 * Math.sin(i * 5.1)) / 13 * TAU, sx = px + Math.cos(a) * rx * 1.13, sy = py + Math.sin(a) * ry * 1.18, sr = rx * (.045 + (i * 7 % 5) * .012); g.fillStyle = rgb(mixc([110, 84, 66], [44, 36, 42], k)); g.beginPath(); g.ellipse(sx, sy, sr, sr * .6, 0, 0, TAU); g.fill(); g.fillStyle = rgb(sunC, .35 * (1 - k)); g.beginPath(); g.ellipse(sx - sr * .3, sy - sr * .3, sr * .4, sr * .18, 0, 0, TAU); g.fill(); }
      }

      // ---------- far to near: the cameleer and his camels, the Zubayri and his palm, his palm and he ----------
      const body = mixc([44, 30, 30], [20, 16, 24], k), rim = (a) => rgb(sunC, a * (1 - k * .8));
      const sil = (pa, z) => { const s = F / (z - EZ); g.save(); g.translate(-Math.min(1.8, Math.max(.7, s * .03)), -Math.min(1.2, Math.max(.5, s * .02))); g.fillStyle = rim(.75); g.fill(pa); g.restore(); g.fillStyle = rgb(body); g.fill(pa); };
      const items = [];
      CAMELS.forEach(([x, z, dir]) => items.push([z, () => {
        if (!pj(x, 0, z)) return; const s = PS, pa = new Path2D(); shape(pa, KNEEL, PX, PY, s * 1.05, dir); sil(pa, z);
        g.fillStyle = rgb(mixc([150, 52, 40], [60, 24, 30], k)); g.fillRect(PX - .35 * s, PY - 1.24 * s, .7 * s, .2 * s); // a saddle cloth
        g.fillStyle = rgb(mixc([120, 92, 62], [46, 36, 38], k)); g.beginPath(); g.ellipse(PX - .55 * dir * s, PY - .95 * s, .3 * s, .22 * s, 0, 0, TAU); g.fill(); // a bag
      }]));
      const say = seg(p, .72, .76) * (1 - seg(p, .8, .84)); // the cameleer throws up his hand
      items.push([CM[1], () => {
        if (!pj(CM[0], 0, CM[1])) return; const s = PS, pa = new Path2D(); shape(pa, MAN, PX, PY, s, -1, -.04 * say); sil(pa, CM[1]);
        g.strokeStyle = rgb(body); g.lineCap = 'round'; g.lineWidth = .16 * s; g.beginPath(); g.moveTo(PX - .1 * s, PY - 1.42 * s); g.lineTo(PX + mix(-.18, -.5, say) * s, PY - mix(.95, 1.95, say) * s); g.stroke();
      }]);
      const looks = smooth(seg(p, .2, .28)) * (1 - smooth(seg(p, .5, .6)) * .6); // the Zubayri lifts his head to the crown
      const climb = smooth(seg(p, .88, 1.02)), stand = smooth(seg(p, .84, .9));
      items.push([P2[1], () => {
        if (!pj(P2[0], 0, P2[1])) return;
        palm(g, PX, PY, P2[2] * PS, { green: 0, life: 0, leaf: 0, fruit: 0, sun: sunC, dusk, seed: 7, t });
      }]);
      items.push([ZZ, () => {
        if (!pj(ZX - 1.2, 0, ZZ - .3)) return; const s = PS;
        const m = [[ZX - 1.2, ZZ - .8], [ZX + .5, ZZ - .8], [ZX + .5, ZZ + .2], [ZX - 1.2, ZZ + .2]]; g.beginPath(); m.forEach(([x, z], i) => { pj(x, 0, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); g.fillStyle = rgb(mixc([120, 98, 70], [52, 42, 46], k)); g.fill(); // his mat
        if (!pj(ZX, 0, ZZ - .3)) return; const pa = new Path2D();
        if (stand < 1) { shape(pa, SITM, PX, PY, s * 1.12, -1, -.12 * looks); g.globalAlpha = 1 - stand; sil(pa, ZZ); g.globalAlpha = 1; }
      }]);
      // his palm, with the light that comes onto it while he prays
      const pray = smooth(seg(p, .3, .4)) * (1 - smooth(seg(p, .7, .8)));
      const green = ease.io(seg(p, .42, .54)), life = ease.io(seg(p, .5, .63)), leaf = ease.io(seg(p, .55, .67)), fruit = ease.io(seg(p, .6, .75));
      items.push([P1[1], () => {
        if (!pj(P1[0], 0, P1[1])) return; const bx = PX, by = PY, hp = P1[2] * PS;
        const glow = Math.sin(Math.PI * seg(p, .38, .74));
        if (glow > 0) { // a soft light from above onto the crown
          g.globalCompositeOperation = 'lighter';
          q = g.createRadialGradient(bx, by - hp, 0, bx, by - hp, hp * .7); q.addColorStop(0, `rgba(255,222,150,${(.3 * glow).toFixed(3)})`); q.addColorStop(.5, `rgba(255,222,150,${(.1 * glow).toFixed(3)})`); q.addColorStop(1, 'rgba(255,222,150,0)');
          g.fillStyle = q; g.fillRect(bx - hp * .7, by - hp * 1.7, hp * 1.4, hp * 1.4);
          g.globalCompositeOperation = 'source-over';
        }
        palm(g, bx, by, hp, { green, life, leaf, fruit, sun: sunC, dusk, seed: 4, t });
        if (climb > 0) { // a man climbs to cut the dates
          const y = by - hp * mix(.05, .68, climb), x = bx + hp * .06 * climb * climb, s = PS, pa = new Path2D();
          shape(pa, MAN, x + .22 * s, y, s * .95, -1, .18); g.globalAlpha = c01(climb * 6); sil(pa, P1[1] - .4); g.globalAlpha = 1;
        }
      }]);
      if (stand > 0) items.push([ZZ - 1.6, () => { // the Zubayri stands below to take them
        const x = mix(ZX, P1[0] + 1.3, smooth(seg(p, .88, .98))), z = mix(ZZ - .3, P1[1] - 1.6, smooth(seg(p, .88, .98)));
        if (!pj(x, 0, z)) return; const pa = new Path2D(); shape(pa, MAN, PX, PY, PS, -1, 0); g.globalAlpha = stand; sil(pa, z); g.globalAlpha = 1;
      }]);
      items.push([HZ, () => {
        if (!pj(HX - 1, 0, HZ - .6)) return;
        const m = [[HX - 1, HZ - .6], [HX + 1, HZ - .6], [HX + 1, HZ + .5], [HX - 1, HZ + .5]]; g.beginPath(); m.forEach(([x, z], i) => { pj(x, 0, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath();
        g.fillStyle = rgb(mixc([126, 46, 36], [58, 24, 30], k)); g.fill(); g.strokeStyle = rgb(mixc([201, 165, 78], [110, 90, 60], k), .8); g.lineWidth = Math.max(1, PS * .04); g.stroke(); // his mat
        if (!pj(HX, 0, HZ) || !window.Holy) return;
        const fh = 1.78 * PS, lift = pray;
        Holy.draw(g, { who: 'hasan', pose: 'sit', x: PX, y: PY, h: fh, t, amb: mix(.75, .35, k), arms: lift > 0 ? [[mix(.14, .2, lift), mix(-.3, -.74, lift)]] : undefined });
      }]);
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

      // dusk haze low on the sand, and a vignette
      q = g.createLinearGradient(0, CY - H * .04, 0, CY + H * .07);
      q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.5, rgb(haze, .3)); q.addColorStop(1, rgb(haze, 0));
      g.fillStyle = q; g.fillRect(0, CY - H * .04, W, H * .11);
      q = g.createRadialGradient(W * .4, H * .55, Math.min(W, H) * .3, W * .4, H * .55, Math.hypot(W, H) * .62);
      q.addColorStop(0, 'rgba(14,8,14,0)'); q.addColorStop(1, `rgba(14,8,14,${(.4 + .2 * k).toFixed(3)})`);
      g.fillStyle = q; g.fillRect(0, 0, W, H);
    },
  };
})();
