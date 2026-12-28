// ساباط، دون القنطرة، قرب المدائن (al-Irshad 2:11–12). First light over the camp on the plain of the Sawad, looking
// east: the great arch of al-Mada'in far off in the haze with the sun coming up beside it, palm lines on the horizon,
// palm groves, the camp's tents and smoke, and in front the striped fustat. He sits on his
// mat in its open front (Holy.draw, who 'hasan'; the straight sword at his side is drawn here, Holy's sit pose draws
// none). The crowd that heard him rushes the fustat and plunders it; the far pole falls; the mat is pulled from under
// him; a man pulls the mantle from his shoulder; he stays seated, the sword at his side. Most leave; a man of his leads
// in his horse; he mounts and his own close round him with spears (al-Irshad 2:12, told in the prose after the scene).
// A pinhole camera over a small world in metres (x across, y up, z east toward the sun), keyed on p. Everyone but him
// is a faceless silhouette, rimmed by the low sun. Everything follows from p; t only moves smoke, cloth and dust.
//   -.05–.15  first light; the crowd before the fustat         .2–.34   they rush the fustat; dust
//   .28–.42   the far pole falls; plunder carried off           .34–.44  the mat pulled from under him
//   .46–.54   the mantle pulled from his shoulder               .54–.68  he stays seated, the sword at his side
//   .64–.82   most leave; his horse is led in                   .8–.84   he mounts   .8–.95 the ring with spears
(() => {
  const R = rng(4111);
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const blob = (n, col) => { const c = mk(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); q.addColorStop(0, rgb(col, 1)); q.addColorStop(.5, rgb(col, .45)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; };
  let DUST = null, SMOKE = null;

  // ---------- the world (metres). Invented counts: 46 in the crowd (9 of his own among them), 10 more of his who come
  // at the end, 34 tents, 7 horses, 5 camels, 6 fires, about 200 palms on the horizon and in four groves. ----------
  const HX = -6, HZ = 28.4;                         // where he sits
  const TX0 = -10.4, TX1 = -1.6, TZ0 = 27.8, TZ1 = 33.6; // the fustat
  const AX = -150, AZ = 1500, AS = 2.2;             // the arch of al-Mada'in (drawn AS times its size, to read at this distance)
  const MX = HX + 3.2, MZ = HZ - 4.6;                // where his horse stands when he mounts, in front of the fustat
  const RING = Array.from({ length: 19 }, (_, i) => { const a = (1.62 + 1.76 * (i + .5) / 19) * Math.PI; return [MX + Math.cos(a) * 4.4, MZ + Math.sin(a) * 3.1]; }); // round him, open toward us
  const CROWD = Array.from({ length: 46 }, (_, i) => {
    const loyal = i < 9, side = R();
    return {
      loyal, x0: -.5 + R() * 21, z0: 21 + R() * 18, d: R(), ph: R() * TAU, hs: .92 + R() * .16, loot: !loyal && R() < .4, spear: R() < .25,
      xr: side < .25 ? TX0 - 1 - R() * 3 : side < .45 ? mix(TX0 + .4, HX - 2.3, R()) : TX1 + 1.4 + R() * 7, zr: side < .25 ? TZ0 + R() * 6 : side < .45 ? TZ0 - .7 - R() * 2 : 24.5 + R() * 9,
      xl: 26 + R() * 60, zl: 40 + R() * 110, ring: loyal ? RING[[0, 2, 4, 6, 9, 12, 14, 16, 18][i]] : null,
    };
  });
  const COME = Array.from({ length: 10 }, (_, i) => ({ x0: 34 + R() * 26, z0: 26 + R() * 40, d: R(), ph: R() * TAU, hs: .94 + R() * .14, ring: RING[[1, 3, 5, 7, 8, 10, 11, 13, 15, 17][i]] }));
  const TENTS = Array.from({ length: 34 }, () => { const z = 46 + R() ** 1.2 * 120; return { x: (R() * 2 - 1) * (z * .8 + 10), z, w: 3.6 + R() * 3, h: 1.9 + R() * 1.2, k: R() < .55 ? 0 : 1 }; }).filter((o) => !(o.x > 20 && o.x < 38));
  const FIRES = TENTS.filter((_, i) => i % 6 === 2).map((o) => ({ x: o.x + o.w * .8, z: o.z - 2, ph: R() * TAU }));
  const BEASTS = Array.from({ length: 12 }, (_, i) => ({ x: (R() * 2 - 1) * 60, z: 40 + R() * 70, k: i < 7 ? 0 : i < 10 ? 1 : 2, dir: R() < .5 ? 1 : -1 }));
  const PALMS = [];
  for (let i = 0; i < 150; i++) { const z = 500 + R() * 1400; PALMS.push({ x: (R() * 2 - 1) * z * .9, z, h: 9 + R() * 7, v: R() }); }
  [[60, 240], [-110, 300], [130, 420], [-40, 380]].forEach(([gx, gz]) => { for (let i = 0; i < 14; i++) PALMS.push({ x: gx + (R() * 2 - 1) * 22, z: gz + (R() * 2 - 1) * 16, h: 10 + R() * 6, v: R() }); });
  PALMS.sort((a, b) => b.z - a.z);
  const TUFT = Array.from({ length: 140 }, () => ({ x: (R() * 2 - 1) * 70, z: 4 + R() ** 1.6 * 120, r: .25 + R() * .5, k: R() }));
  const CLOUDS = Array.from({ length: 8 }, () => ({ x: R(), y: .08 + R() * .5, rx: .12 + R() * .22, ry: .012 + R() * .02, a: .35 + R() * .45 }));
  const STARS = Array.from({ length: 70 }, () => ({ x: R(), y: R() ** 1.4 * .5, r: .4 + R() * .9, a: .2 + R() * .5 }));

  // ---------- silhouettes (u across, v up, metres; facing +u), from the sister sites ----------
  const MAN = [-.34, 0, -.27, .55, -.2, 1.0, -.25, 1.3, -.21, 1.42, -.17, 1.5, -.16, 1.62, -.1, 1.74, .02, 1.78, .11, 1.7, .12, 1.58, .08, 1.5, .2, 1.42, .24, 1.25, .19, 1.0, .26, .55, .32, 0];
  const MAN2 = [-.4, 0, -.3, .5, -.21, 1.0, -.26, 1.32, -.2, 1.44, -.1, 1.5, -.14, 1.58, -.13, 1.7, -.04, 1.79, .08, 1.78, .14, 1.68, .12, 1.56, .07, 1.5, .19, 1.44, .25, 1.28, .2, 1.0, .3, .5, .36, 0];
  const MANS = [-.3, 0, -.22, 1.3, -.12, 1.5, -.08, 1.76, .08, 1.76, .12, 1.5, .22, 1.3, .3, 0];
  const HORSE = [-1.14, 1.3, -.98, 1.5, -.3, 1.46, .42, 1.56, .66, 1.76, .9, 2.06, 1.02, 2.1, 1.3, 1.86, 1.3, 1.75, 1.16, 1.73, .96, 1.84, .82, 1.42, .78, 1.16, .2, 1.02, -.6, 1.05, -.96, 1.14, -1.04, .98, -1.2, 1.06];
  const CAMEL = [-1.05, 1.36, -.95, 1.62, -.6, 1.95, -.2, 2.2, .15, 2.05, .45, 1.78, .72, 1.72, .95, 1.62, 1.18, 1.78, 1.32, 2.08, 1.42, 2.28, 1.62, 2.32, 1.72, 2.24, 1.66, 2.14, 1.46, 2.08, 1.3, 1.7, 1.08, 1.38, .85, 1.3, .3, 1.24, -.4, 1.24, -.9, 1.3];
  const KNEEL = [-1.1, 0, -1.08, .55, -.8, .85, -.35, 1.18, .05, 1.12, .4, .86, .75, .78, 1.0, 1.05, 1.15, 1.4, 1.38, 1.48, 1.48, 1.4, 1.36, 1.3, 1.18, 1.0, 1.0, .55, .95, .3, 1.05, 0];

  // ---------- projection ----------
  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .3) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const shape = (pa, sh, bx, by, s, dir, lean = 0) => { for (let i = 0; i < sh.length; i += 2) { const X = bx + (sh[i] + lean * sh[i + 1]) * dir * s, Y = by - sh[i + 1] * s; i ? pa.lineTo(X, Y) : pa.moveTo(X, Y); } pa.closePath(); };
  const quad = (g, a) => { g.beginPath(); a.forEach(([x, y, z], i) => { pj(x, y, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); };

  // a straight sword in its scabbard, the hilt at (x0, y0): the plain sword's colours from holy.js
  function sword(g, x0, y0, x1, y1, w) {
    const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    g.save(); g.translate(x0, y0); g.rotate(a);
    g.fillStyle = '#2b1f16'; g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(L - w * .6, -w * .42); g.quadraticCurveTo(L, 0, L - w * .6, w * .42); g.lineTo(0, w / 2); g.closePath(); g.fill();
    g.fillStyle = '#c9a54e'; g.fillRect(0, -w * .55, L * .07, w * 1.1); g.fillRect(L * .9, -w * .45, L * .07, w * .9);
    g.fillStyle = '#e8e2d2'; g.fillRect(-w * .1, -w * .3, w * .35, w * .6);
    g.fillStyle = '#c9a54e'; g.fillRect(-w * .45, -w * 1.7, w * .55, w * 3.4);
    g.fillStyle = '#9c7a34'; g.fillRect(-L * .2, -w * .42, L * .2 - w * .4, w * .84);
    g.fillStyle = '#c9a54e'; g.beginPath(); g.arc(-L * .2, 0, w * .62, 0, TAU); g.fill();
    g.restore();
  }
  // the mantle round his shoulders (x, y: his ground point, h: his standing height), drawn before him so he stays on top
  function mantle(g, x, y, h, fill) {
    const r = h * .072, ny = y - h * .6 + r * 2.35, sw = h * .1425;
    g.beginPath(); g.moveTo(x - sw * 1.32, ny + r);
    g.quadraticCurveTo(x - h * .38, ny + h * .14, x - h * .36, y - h * .02); g.lineTo(x + h * .36, y - h * .02);
    g.quadraticCurveTo(x + h * .38, ny + h * .14, x + sw * 1.32, ny + r); g.quadraticCurveTo(x, ny - r * 1.2, x - sw * 1.32, ny + r); g.closePath();
    g.fillStyle = fill; g.fill();
    g.save(); g.clip(); g.strokeStyle = 'rgba(122,62,40,.75)'; g.lineWidth = Math.max(1, h * .014);
    g.beginPath(); g.moveTo(x - h * .4, y - h * .06); g.lineTo(x + h * .4, y - h * .06); g.moveTo(x - h * .4, y - h * .09); g.lineTo(x + h * .4, y - h * .09); g.stroke(); g.restore();
  }

  S.sabat = {
    init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const cv = st.cv;
      fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (W < 2 || H < 2) return;
      if (!DUST) { DUST = blob(64, [214, 184, 146]); SMOKE = blob(64, [150, 146, 150]); }
      const g = st.g, d = cv.width / W, wide = W >= 820;
      g.setTransform(d, 0, 0, d, 0, 0);

      // ---------- camera: first light wide, in close on him, back out for the leaving ----------
      const K = wide
        ? [[-.05, .27, 3.4, -10], [.15, .29, 3, -3], [.32, .32, 2.3, 8], [.46, .35, 1.9, 14], [.64, .37, 1.65, 17], [.75, .33, 2.5, 9], [.86, .34, 2.2, 13], [1.05, .35, 2, 15.5]]
        : [[-.05, .4, 3.4, -16], [.15, .4, 3, -8], [.32, .42, 2.3, 4], [.46, .45, 1.9, 12], [.64, .46, 1.65, 15], [.75, .42, 2.5, 6], [.86, .43, 2.2, 10], [1.05, .44, 2, 13]];
      const [xt, ey, ez] = keyAt(K, p);
      CX = W * .5; CY = H * (wide ? .6 : .66); F = H * (wide ? 1.1 : .95); EY = ey; EZ = ez;
      const tw = smooth(seg(p, .74, .88)), TXw = mix(HX, MX, tw), TZw = mix(HZ, MZ, tw); // the camera follows him to his horse
      EX = TXw - (xt * W - CX) * (TZw - EZ) / F;

      // ---------- light: before sunrise to a low morning sun beside the arch ----------
      const k = smooth(seg(p, -.05, .95)), elev = mix(-.035, .12, k), sunX = W * (wide ? .55 : .66), sunY = CY - Math.tan(elev) * F;
      const top = mixc([20, 26, 48], [52, 78, 116], k), mid = mixc([74, 74, 104], [146, 150, 162], k), hor = mixc([214, 140, 102], [246, 206, 156], k);
      const haze = mixc([150, 118, 108], [214, 190, 160], k), sunC = mixc([255, 160, 100], [255, 222, 170], k);
      let q = g.createLinearGradient(0, 0, 0, CY);
      q.addColorStop(0, rgb(top)); q.addColorStop(.55, rgb(mid)); q.addColorStop(.9, rgb(mixc(mid, hor, .7))); q.addColorStop(1, rgb(hor));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      for (const s of STARS) { const a = s.a * (1 - seg(p, -.05, .12)); if (a <= 0) break; g.fillStyle = `rgba(236,236,240,${a.toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * CY, s.r, 0, TAU); g.fill(); }
      g.globalCompositeOperation = 'lighter';
      q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, W * .5);
      q.addColorStop(0, rgb(sunC, .6)); q.addColorStop(.04, rgb(sunC, .42)); q.addColorStop(.12, rgb(sunC, .22)); q.addColorStop(.3, rgb(sunC, .09)); q.addColorStop(.6, rgb(sunC, .025)); q.addColorStop(1, rgb(sunC, 0));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      g.globalCompositeOperation = 'source-over';
      for (const c of CLOUDS) { // stratus lit from below
        const cx = c.x * W, cy = c.y * CY, rx = c.rx * W, ry = c.ry * H, near = Math.exp(-Math.abs(cx - sunX) / (W * .35));
        g.save(); g.translate(cx, cy); g.scale(rx, ry);
        q = g.createRadialGradient(0, .25, 0, 0, 0, 1);
        q.addColorStop(0, rgb(mixc(mixc([120, 96, 120], [250, 196, 150], k * .6 + near * .4), [255, 236, 210], near * k * .5), c.a)); q.addColorStop(1, rgb(mid, 0));
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
      if (elev > -.012) { // the sun's disc on the horizon
        const sr = Math.max(7, F * .011);
        q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr); q.addColorStop(0, '#fff6e0'); q.addColorStop(.8, rgb(mixc([255, 200, 140], [255, 240, 210], k))); q.addColorStop(1, rgb(sunC, 0));
        g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(sunX, sunY, sr, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
      }

      // ---------- far: al-Mada'in and its arch, the palm lines ----------
      const fogOf = (z) => Math.min(.92, 1 - Math.exp(-(z - EZ) / 520)), rimOf = (z) => rgb(sunC, (.75 * c01(1 - (z - EZ) / 90) * (.35 + .65 * k)).toFixed(3));
      if (pj(AX, 0, AZ)) {
        const s = PS * AS, ax = PX, ab = PY, col = rgb(mixc([84, 62, 54], haze, .55)), dark = rgb(mixc([30, 20, 22], haze, .38));
        g.fillStyle = col;
        for (let i = -3; i <= 3; i++) if (i) { const bw = 14 + (i * 7 % 5); g.fillRect(ax + i * 38 * s - bw * s / 2, ab - (8 + (i * 13 % 7)) * s, bw * s, (8 + (i * 13 % 7)) * s); }
        g.beginPath(); g.moveTo(ax - 50 * s, ab); g.lineTo(ax - 50 * s, ab - 30 * s); g.lineTo(ax - 16 * s, ab - 31 * s); g.lineTo(ax - 15.5 * s, ab - 33 * s);
        g.quadraticCurveTo(ax - 15 * s, ab - 54 * s, ax, ab - 58 * s); g.quadraticCurveTo(ax + 15 * s, ab - 54 * s, ax + 15.5 * s, ab - 33 * s); g.lineTo(ax + 16 * s, ab - 31 * s); g.lineTo(ax + 50 * s, ab - 30 * s); g.lineTo(ax + 50 * s, ab); g.closePath(); g.fill();
        g.fillStyle = dark; g.beginPath(); g.moveTo(ax - 12.5 * s, ab); g.lineTo(ax - 12.5 * s, ab - 16 * s); g.quadraticCurveTo(ax - 12 * s, ab - 50 * s, ax, ab - 53 * s); g.quadraticCurveTo(ax + 12 * s, ab - 50 * s, ax + 12.5 * s, ab - 16 * s); g.lineTo(ax + 12.5 * s, ab); g.closePath(); g.fill();
        g.strokeStyle = dark; g.lineWidth = Math.max(.5, s * .45);
        for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const bx = ax + sd * (20 + i * 5) * s, by = ab - (2 + row * 7.4) * s; g.beginPath(); g.moveTo(bx - 1.5 * s, by); g.lineTo(bx - 1.5 * s, by - 3.8 * s); g.quadraticCurveTo(bx, by - 5.8 * s, bx + 1.5 * s, by - 3.8 * s); g.lineTo(bx + 1.5 * s, by); g.stroke(); }
      }
      // the ground, then the palms (far to near) over it
      q = g.createLinearGradient(0, CY, 0, H);
      q.addColorStop(0, rgb(mixc(haze, hor, .25))); q.addColorStop(.1, rgb(mixc([150, 118, 92], haze, .45 * (1 - k * .3)))); q.addColorStop(.45, rgb(mixc([104, 80, 62], [140, 112, 84], k))); q.addColorStop(1, rgb(mixc([54, 42, 36], [84, 66, 50], k)));
      g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
      st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();
      g.globalCompositeOperation = 'screen'; // the sheen of the low sun on the plain
      g.save(); g.translate(sunX, CY); g.scale(1, .22); q = g.createRadialGradient(0, 0, 0, 0, 0, W * .55);
      q.addColorStop(0, rgb(sunC, .5)); q.addColorStop(.4, rgb(sunC, .14)); q.addColorStop(1, rgb(sunC, 0)); g.fillStyle = q; g.fillRect(-W * .6, -W * .6, W * 1.2, W * 1.2); g.restore();
      g.globalCompositeOperation = 'source-over';
      for (const o of TUFT) { // camel-thorn tufts and stones on the trampled plain, rimmed by the sun
        if (o.z - EZ < 5 || !pj(o.x, 0, o.z)) continue; const r = o.r * PS; if (r < .4 || r > 16 || PX + r < 0 || PX - r > W) continue;
        const col = rgb(mixc([46, 36, 28], haze, fogOf(o.z) * .8));
        if (o.k < .55) { g.strokeStyle = col; g.lineWidth = Math.max(.5, r * .12); g.beginPath(); for (let j = 0; j < 7; j++) { const a = -Math.PI * (.15 + .7 * j / 6); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.cos(a) * r * .5, PY + Math.sin(a) * r * .9, PX + Math.cos(a) * r, PY + Math.sin(a) * r * .8); } g.stroke(); }
        else { g.fillStyle = col; g.beginPath(); g.ellipse(PX, PY - r * .12, r * .4, r * .22, 0, 0, TAU); g.fill(); g.fillStyle = rimOf(o.z); g.beginPath(); g.ellipse(PX - r * .08, PY - r * .24, r * .2, r * .07, 0, 0, TAU); g.fill(); }
      }
      for (const o of PALMS) {
        if (!pj(o.x, 0, o.z)) continue; const s = PS, hp = o.h * s; if (hp < 1 || PX < -20 || PX > W + 20) continue;
        const col = rgb(mixc([40, 34, 32], haze, fogOf(o.z) * .9)), lean = (o.v - .5) * hp * .25, cx = PX + lean, cy = PY - hp;
        g.strokeStyle = col; g.lineWidth = Math.max(.6, .45 * s); g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + lean * .2, PY - hp * .5, cx, cy); g.stroke();
        g.fillStyle = col; g.beginPath();
        for (let j = 0; j < 11; j++) { const a = -Math.PI * (1.04 - j / 10 * 1.08) + (o.v - .5) * .3, L = hp * .34, ex = cx + Math.cos(a) * L * .55, ey = cy + Math.sin(a) * L * .55 - L * .12, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * .5 + L * (.2 + .6 * Math.abs(j / 10 - .5) * 2), wv = L * .07;
          g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey - wv, tx, ty); g.quadraticCurveTo(ex, ey + wv * 1.6, cx, cy + wv * .5); }
        g.fill();
      }

      // ---------- the people and the camp: shadows first, then far to near ----------
      const shL = Math.min(4.2, 1 / Math.tan(Math.max(.02, elev))), shA = .2 * c01(elev / .03);
      const shadowP = new Path2D(), items = [];
      const shadow = (x, z, ht) => { if (shA <= 0 || !pj(x, 0, z)) return; const ax = PX, ay = PY, w = .3 * PS; if (!pj(x + .3 * shL * ht, 0, z - shL * ht)) return; shadowP.moveTo(ax - w, ay); shadowP.lineTo(ax + w, ay); shadowP.lineTo(PX + w * .5, PY); shadowP.lineTo(PX - w * .5, PY); shadowP.closePath(); };
      const body = (z) => rgb(mixc([30, 22, 20], haze, fogOf(z) * .85));
      // a person: walking alternates the two outlines; far ones use the plain outline
      const person = (x, z, dir, moving, ph, hs, o = {}) => {
        if (!pj(x, 0, z)) return; const s = PS * hs, bx = PX, by = PY, hp = 1.78 * s;
        if (bx < -40 || bx > W + 40) return;
        const pa = new Path2D(), alt = moving ? ((ph * 2 | 0) & 1) : 0, bob = moving ? Math.abs(Math.sin(ph * Math.PI)) * .05 * s : 0;
        shape(pa, hp < 18 ? MANS : alt ? MAN2 : MAN, bx, by - bob, s, dir, (moving ? .1 : 0) + (o.lean || 0));
        if (o.loot) pa.ellipse(bx - .05 * dir * s, by - bob - 1.55 * s, .36 * s, .24 * s, .3 * dir, 0, TAU);
        g.globalAlpha = o.a ?? 1;
        if (hp > 14) { g.save(); g.translate(-Math.min(2, Math.max(.8, s * .035)), -Math.min(1.6, Math.max(.6, s * .03))); g.fillStyle = rimOf(z); g.fill(pa); g.restore(); }
        g.fillStyle = body(z); g.fill(pa);
        if (o.spear) { g.strokeStyle = body(z); g.lineWidth = Math.max(.7, .045 * s); g.beginPath(); g.moveTo(bx + .24 * dir * s, by - .15 * s); g.lineTo(bx + .34 * dir * s, by - 2.95 * s); g.stroke(); g.fillStyle = rgb([200, 196, 186], .8); g.beginPath(); g.moveTo(bx + .34 * dir * s, by - 3.25 * s); g.lineTo(bx + .3 * dir * s, by - 2.92 * s); g.lineTo(bx + .38 * dir * s, by - 2.92 * s); g.closePath(); g.fill(); }
        g.globalAlpha = 1;
      };
      const beast = (x, z, kind, dir, ph = 0, moving = false, col) => {
        if (!pj(x, 0, z)) return; const s = PS, bx = PX, by = PY; if (bx < -60 || bx > W + 60) return;
        const pa = new Path2D();
        if (kind === 2) shape(pa, KNEEL, bx, by, s, dir);
        else {
          shape(pa, kind ? CAMEL : HORSE, bx, by, s, dir);
          const top = kind ? 1.28 : 1.12, sw = moving ? .45 : .05;
          [[.62, 0], [.74, 1.6], [-.74, 3.1], [-.86, 4.7]].forEach(([hu, o]) => { const a = Math.sin(ph + o) * sw; pa.rect(bx + (hu + a * .3) * dir * s - .05 * s, by - top * s, .1 * s, top * s); });
        }
        if (s > 9) { g.save(); g.translate(-Math.min(2, Math.max(.8, s * .03)), -Math.min(1.6, Math.max(.6, s * .025))); g.fillStyle = rimOf(z); g.fill(pa); g.restore(); }
        g.fillStyle = col || body(z); g.fill(pa);
      };

      // the crowd's movement
      const rushK = (o) => ease.io(seg(p, .19 + o.d * .05, .3 + o.d * .05));
      const lootK = (o) => ease.io(seg(p, .38 + o.d * .06, .56 + o.d * .06));
      const leaveK = (o) => ease.io(seg(p, .62 + o.d * .08, .8 + o.d * .08));
      const ringK = (o) => ease.io(seg(p, .7 + o.d * .05, .82 + o.d * .05));
      CROWD.forEach((o, i) => {
        let x = o.x0, z = o.z0, dir = -1, moving = false, a = 1, loot = false;
        const sway = Math.sin(t * .8 + o.ph) * .15 * seg(p, .08, .2) * (1 - seg(p, .19, .22)); x += sway;
        const r = rushK(o) * (o.loyal ? .25 : 1); x = mix(x, o.xr, r); z = mix(z, o.zr, r); moving = r > 0 && r < (o.loyal ? .25 : 1);
        if (r >= .6 && !o.loyal) x += Math.sin(t * 2.4 + o.ph + p * 90) * .25 * (1 - seg(p, .44, .5));
        if (o.loyal) {
          const g2 = ringK(o); if (g2 > 0) { x = mix(x, o.ring[0], g2); z = mix(z, o.ring[1], g2); moving = moving || g2 < 1; dir = o.ring[0] > MX ? 1 : -1; }
        } else {
          const l = o.loot ? lootK(o) : leaveK(o);
          if (l > 0) { x = mix(x, o.xl, l); z = mix(z, o.zl, l); moving = l < 1; dir = 1; loot = o.loot; a = 1 - seg(l, .7, 1); }
        }
        if (a <= 0) return;
        shadow(x, z, 1.78 * o.hs);
        items.push([z, () => person(x, z, dir, moving, o.ph + p * 140, o.hs, { loot, a, spear: o.loyal ? ringK(o) > .5 || o.spear : o.spear && !loot })]);
      });
      COME.forEach((o) => {
        const c = ease.io(seg(p, .8 + o.d * .06, .93 + o.d * .05)); if (c <= 0) return;
        const x = mix(o.x0, o.ring[0], c), z = mix(o.z0, o.ring[1], c), a = c01(c * 4);
        shadow(x, z, 1.78 * o.hs);
        items.push([z, () => person(x, z, -1, c < 1, o.ph + p * 140, o.hs, { a, spear: true })]);
      });
      TENTS.forEach((o) => items.push([o.z, () => {
        const col = mixc(o.k ? [150, 126, 102] : [44, 32, 26], haze, fogOf(o.z) * .85), w = o.w / 2;
        if (o.k) { quad(g, [[o.x - w, 0, o.z], [o.x, o.h, o.z], [o.x + w, 0, o.z]]); g.fillStyle = rgb(mixc(col, [30, 24, 20], .35)); g.fill(); quad(g, [[o.x - w * .2, 0, o.z], [o.x, o.h * .45, o.z], [o.x + w * .2, 0, o.z]]); g.fillStyle = rgb(mixc([30, 22, 18], haze, fogOf(o.z) * .8)); g.fill(); }
        else { quad(g, [[o.x - w, 0, o.z], [o.x - w, o.h * .5, o.z], [o.x - w * .55, o.h, o.z], [o.x + w * .55, o.h, o.z], [o.x + w, o.h * .5, o.z], [o.x + w, 0, o.z]]); g.fillStyle = rgb(col); g.fill(); }
        g.strokeStyle = rimOf(o.z); g.lineWidth = Math.max(.6, PS * .06); g.stroke();
      }]));
      BEASTS.forEach((o) => items.push([o.z, () => beast(o.x, o.z, o.k, o.dir)]));
      FIRES.forEach((o) => items.push([o.z, () => { // a cooking fire and its smoke leaning with the air
        if (!pj(o.x, 0, o.z)) return; const s = PS, fx = PX, fy = PY, fa = 1 - k * .6;
        g.globalCompositeOperation = 'lighter'; g.drawImage(DUST, fx - s * 1.2, fy - s * 1.5, s * 2.4, s * 2.4); g.globalCompositeOperation = 'source-over';
        g.fillStyle = `rgba(255,170,90,${(.8 * fa).toFixed(3)})`; g.beginPath(); g.ellipse(fx, fy - s * .2, s * .25, s * .3, 0, 0, TAU); g.fill();
        for (let i = 0; i < 9; i++) { const u = ((i / 9) + t * .03 + o.ph) % 1, hh = u * 16, r = (1 + u * 4) * s; g.globalAlpha = .28 * (1 - u) * (.6 + .4 * k); g.drawImage(SMOKE, fx + (hh * .5 + Math.sin(u * 6 + o.ph) * .8) * s - r, fy - hh * s - r, r * 2, r * 2); }
        g.globalAlpha = 1;
      }]));

      // the fustat: two poles, striped cloth, the open front; it shakes in the rush, then the far pole falls
      const rush = seg(p, .2, .34), fall = ease.out(seg(p, .29, .4)), shake = rush * (1 - fall) * Math.sin(t * 22) * .08;
      items.push([TZ1, () => {
        const zm = (TZ0 + TZ1) / 2, th = 4.4, wallH = 2.1, p1 = [-8.3 + shake, mix(th, th * .94, fall)], p2 = [-3.7 + shake, mix(th, .7, fall)];
        quad(g, [[TX0, 0, TZ1], [TX1, 0, TZ1], [TX1, mix(wallH, .6, fall), TZ1], [TX0, wallH, TZ1]]); g.fillStyle = '#2a1e18'; g.fill(); // the back wall
        const pts = [[TX0, 0, TZ0], [TX0 + .2, wallH, TZ0], [p1[0], p1[1], zm], [(p1[0] + p2[0]) / 2, mix(p1[1], p2[1], .5) - .5 - fall * .6, zm], [p2[0], p2[1], zm], [TX1 - .2, mix(wallH, .5, fall), TZ0], [TX1, 0, TZ0]];
        quad(g, pts);
        pj(TX0, 0, TZ0); const l0 = PX; pj(TX1, 0, TZ0); const l1 = PX;
        q = g.createLinearGradient(l0, 0, l1, 0); q.addColorStop(0, '#d9c8a4'); q.addColorStop(.5, '#bfa982'); q.addColorStop(1, '#8e7a5c');
        g.fillStyle = q; g.fill();
        g.save(); g.clip();
        for (let x = TX0 + .3; x < TX1; x += 1.1) { quad(g, [[x, 0, TZ0], [x + .45, 0, TZ0], [x + .45, 6, zm], [x, 6, zm]]); g.fillStyle = 'rgba(128,46,34,.55)'; g.fill(); }
        q = g.createLinearGradient(0, 0, l1, 0); q.addColorStop(0, rgb(sunC, .0)); q.addColorStop(1, 'rgba(20,12,10,.35)'); g.fillStyle = q; g.fillRect(l0, 0, l1 - l0, H); // the cloth darkens away from the sun
        quad(g, [[HX - 1.45, 0, TZ0], [HX - 1.3, 1.85, TZ0], [HX, mix(2.35, 1.95, fall), TZ0], [HX + 1.3, mix(1.85, 1.3, fall), TZ0], [HX + 1.45, 0, TZ0]]);
        g.fillStyle = 'rgba(24,16,12,.88)'; g.fill(); // the open front, dark inside
        g.restore();
        g.strokeStyle = 'rgba(255,214,160,.45)'; g.lineWidth = Math.max(.8, PS * .03); quad(g, pts.slice(1, 6)); g.stroke();
        g.strokeStyle = '#3a2a1e'; g.lineWidth = Math.max(1.2, PS * .09);
        [[p1, 0], [p2, 1]].forEach(([[px, py], j]) => { const ang = j ? fall * 1.15 : 0; pj(px, 0, zm); const bx = PX, by = PY; pj(px, py + .45, zm); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.sin(ang) * (by - PY), by - Math.cos(ang) * (by - PY)); g.stroke(); });
        g.strokeStyle = 'rgba(60,44,32,.6)'; g.lineWidth = 1;
        [[p1, TX0 - 2.5], [p2, TX1 + 2.5]].forEach(([[px, py], gx], j) => { if (j && fall > .5) return; pj(px, py, zm); const ax = PX, ay = PY; pj(gx, 0, TZ0 - 1); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke(); });
      }]);

      // the mat under him, then pulled away to the right
      const pull = ease.in(seg(p, .34, .46)), matDx = pull * 13, matA = 1 - seg(p, .44, .5);
      // he: seated with the mantle; the mantle pulled; mounted at the end
      const mpull = seg(p, .47, .53), mount = seg(p, .8, .84), amb = mix(.42, .85, k);
      const puller = (x0, x1, z0, z1, a, b, c, lean) => { const u = seg(p, a, b), v = ease.in(seg(p, b, c)); return { x: mix(mix(x0, x1, ease.out(u)), x1 + 16, v), z: mix(z0, z1, u) - v * 3, on: p > a - .02 && v < 1, moving: (u > 0 && u < 1) || (v > 0 && v < 1), lean, a: (1 - seg(v, .7, 1)) * c01((p - a + .02) / .02) }; };
      const MP = puller(HX + 9, HX + 1.9, HZ - 3, HZ - .2, .3, .34, .47, -.12), AP = puller(HX + 10, HX + 1.15, HZ + 4, HZ + .9, .41, .47, .6, -.1);
      [MP, AP].forEach((o, j) => { if (!o.on) return; shadow(o.x, o.z, 1.78); items.push([o.z, () => person(o.x, o.z, j && mpull < 1 ? -1 : 1, o.moving, p * 150 + j, 1, { lean: o.lean, a: o.a })]); });
      const lead = ease.io(seg(p, .68, .8)), LX = mix(MX + 16, MX + 2, lead), LZ = mix(MZ + 4, MZ - .5, lead); // his horse led in
      if (lead > 0) { shadow(LX, LZ, 1.78); items.push([LZ, () => person(LX, LZ, -1, lead < 1, p * 140, 1.02, { a: c01(lead * 5) })]); }
      if (lead > 0 && mount < 1) items.push([MZ, () => { g.globalAlpha = 1 - mount; beast(MX + (1 - lead) * 15, MZ + (1 - lead) * 4.5, 0, -1, p * 160, lead < 1, '#4a3526'); g.globalAlpha = 1; }]);
      if (mount > 0) items.push([MZ, () => { if (!pj(MX, 0, MZ) || !window.Holy) return; Holy.draw(g, { who: 'hasan', pose: 'ride', mount: 'horse', x: PX, y: PY, h: 1.78 * PS, t, amb, sword: true, plain: true, flip: true, alpha: mount }); }]);
      items.push([HZ, () => {
        if (!pj(HX, 0, HZ)) return; const hx = PX, hy = PY, hs = PS, fh = 1.78 * hs;
        if (matA > 0) { g.globalAlpha = matA; quad(g, [[HX - .95 + matDx, 0, HZ - .55], [HX + .95 + matDx, 0, HZ - .55], [HX + .95 + matDx, 0, HZ + .5], [HX - .95 + matDx, 0, HZ + .5]]); g.fillStyle = '#6a2a22'; g.fill(); g.strokeStyle = 'rgba(201,165,78,.7)'; g.lineWidth = Math.max(1, hs * .05); g.stroke(); g.globalAlpha = 1; }
        
        if (mount < 1) {
          g.globalAlpha = 1 - mount;
          if (mpull < 1) { // the mantle on his shoulders, then in the puller's hands
            g.save();
            if (mpull > 0) { pj(AP.x, 0, AP.z); const tx = PX + .2 * PS, ty = PY - 1.35 * PS, cx = hx, cy = hy - fh * .3; g.translate(mix(0, tx - cx, mpull), mix(0, ty - cy, mpull)); g.translate(cx, cy); g.rotate(mpull * .7); g.scale(1 - mpull * .4, 1 - mpull * .45); g.translate(-cx, -cy); }
            mantle(g, hx, hy, fh, rgb(mixc([206, 192, 160], [120, 100, 84], 1 - amb)));
            g.restore();
          }
          if (window.Holy) Holy.draw(g, { who: 'hasan', pose: 'sit', x: hx, y: hy, h: fh, t, amb });
          sword(g, hx + fh * .17, hy - fh * .34, hx + fh * .46, hy + fh * .02, Math.max(2.5, fh * .036));
          g.globalAlpha = 1;
        }
      }]);
      // the carried mantle after the pull
      if (mpull >= 1 && AP.on) items.push([AP.z - .01, () => { if (!pj(AP.x, 0, AP.z)) return; g.globalAlpha = AP.a; g.save(); const cx = PX + .2 * PS, cy = PY - 1.35 * PS; pj(HX, 0, HZ); const fh = 1.78 * PS; g.translate(cx, cy); g.rotate(.7); g.scale(.6, .55); g.translate(-PX, -(PY - fh * .3)); mantle(g, PX, PY, fh, rgb(mixc([206, 192, 160], [120, 100, 84], 1 - amb))); g.restore(); g.globalAlpha = 1; }]);

      const dustA = .5 * seg(p, .2, .3) * (1 - seg(p, .52, .66)); // dust raised by the rush and the plunder, lit by the sun
      if (dustA > 0) {
        const r2 = rng(9);
        for (let i = 0; i < 30; i++) {
          const x = mix(TX0 - 3, TX1 + 9, r2()), z = mix(TZ0 - 3, TZ1 + 4, r2()), rise = seg(p, .2 + r2() * .1, .7) * 1.6, rr = (1.6 + r2() * 2.4) * (1 + rise * .3), a = dustA * (.3 + r2() * .25);
          if (z < HZ + 1 && Math.abs(x - HX) < 3) continue;
          items.push([z, () => { if (!pj(x + Math.sin(t * .4 + i) * .6, rise * .5, z)) return; g.globalAlpha = a; g.drawImage(DUST, PX - rr * PS, PY - rr * PS * 1.3, rr * PS * 2, rr * PS * 2); g.globalAlpha = 1; }]);
        }
      }
      g.fillStyle = `rgba(30,18,12,${shA.toFixed(3)})`; g.fill(shadowP);
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

      // morning haze low on the plain, and a vignette
      q = g.createLinearGradient(0, CY - H * .05, 0, CY + H * .08);
      q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.5, rgb(haze, .32)); q.addColorStop(1, rgb(haze, 0));
      g.fillStyle = q; g.fillRect(0, CY - H * .05, W, H * .13);
      q = g.createRadialGradient(W * .42, H * .55, Math.min(W, H) * .3, W * .42, H * .55, Math.hypot(W, H) * .62);
      q.addColorStop(0, 'rgba(14,8,8,0)'); q.addColorStop(1, 'rgba(14,8,8,.5)');
      g.fillStyle = q; g.fillRect(0, 0, W, H);
    },
  };
})();
