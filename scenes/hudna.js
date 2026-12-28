// الصلح، المدائن، سنة ٤١ هـ (al-Irshad 2:13–14; Kamal al-Din 1:316). Three shots, cross-faded, keyed on p:
//   W  dusk to night on a high terrace over the Tigris at al-Mada'in. He sits wounded on his mat (Holy.draw, who
//      'hasan'; his straight sword laid down beside him, a basin and cloths for the wound), a few of his men by the
//      parapet. Across the river the tents of a vast host stand against the afterglow; its fires come alight to the
//      horizon and glow on the haze. A boat with a lantern crosses: Mu'awiya's messenger walks onto the terrace,
//      bows, sets down a bundle, goes. The letters fan out on the mat in the lamplight; the camera comes down to them.
//   D  straight down on a sheet on the mat by the lamp: a scribe's sleeve writes the four terms line by line in
//      al-Mufid's words (al-Irshad 2:14, the dropped harakat aside); then a second sleeve presses a clay seal at its foot.
//   K  the parable, objects only (Khidr and Musa are never drawn; the prose after the scene tells it): dawn on still
//      water, a moored boat with a hole broken in its plank, a mud-brick wall on the shore set straight (Kamal al-Din 1:316).
//   -.05–.14  W wide, the afterglow      .12–.27  the boat crosses       .25–.36  the messenger, the bundle
//   .33–.46   W the letters fan out; down to them                        .44–.81  D: .49–.65 the terms, .68–.72 the seal
//   .77–1.05  K: the sun comes up out of the water; under the Khidr caption the wall straightens .91–.965
// Everyone but him is a faceless silhouette. Everything follows from p; t only moves fire, smoke, water and cloth.
(() => {
  const R = rng(4141);
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
  const blob = (n, stops) => { const c = mk(n, n), g = c.getContext('2d'), q = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([o, s]) => q.addColorStop(o, s)); g.fillStyle = q; g.fillRect(0, 0, n, n); return c; };
  let FIRE = null, HALO = null, SMOKE = null, SMOKEW = null;

  // ---------- W: the world in metres (x across, y up, z across the river). Invented counts: 7 of his men, 13
  // letters, about 340 tents, 760 fires, 34 banners, 24 horses, 70 palms on the far bank. ----------
  const HX = -1.3, HZ = 3.1;                 // where he sits
  const QZ = 4.5, QH = .85;                   // the parapet: its face at QZ, its height
  const RIV = -18, FB = 168;                  // the river's level; the far bank's waterline (z)
  const LX = HX + 1.15, LZ = HZ - .2;         // the lamp
  const LCX = HX + .9, LCZ = HZ - 1.25;       // the letters
  const MSX = HX + 2.05, MSZ = HZ - 1.05;     // where the messenger stands to bow
  const LET = Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - .5) * 2.4 + (R() - .5) * .3, rr = .2 + R() * .26; return { x: LCX + Math.sin(a) * rr * 1.5, z: LCZ + Math.cos(a) * rr * .5 - .12, r: a * .7 + (R() - .5) * .7, w: .2 + R() * .05, h: .27 + R() * .05, d: i / 13, seal: R() < .8, ph: R() * 9 }; });
  const MEN = [[-6.9, 3.85, 1, 0], [-5.2, 3.5, 0, 0], [-3.7, 4.15, 1, 0], [.95, 3.95, 0, 2], [2.6, 3.6, 0, 1], [3.9, 4.2, 1, 0], [5.6, 3.4, 0, 0], [7.2, 4.05, 1, 0]].map(([x, z, sp, ty]) => ({ x, z, sp, ty, ph: R() * 9, hs: .94 + R() * .1 })); // ty 0 from behind, 1 turned toward him, 2 seated
  const HOST = [];
  for (let i = 0; i < 340; i++) { const z = FB + 24 + R() ** 1.7 * 1500; HOST.push({ k: 0, x: (R() * 2 - 1) * (z * 1.5 + 80), z, w: 4 + R() * 5, h: 2.6 + R() * 2.2, ty: R() < .72 ? 0 : 1, s: R() < .5 ? -1 : 1, on: R() }); }
  for (let i = 0; i < 760; i++) { const z = 1 / mix(1 / (FB + 22), 1 / 5200, R() ** .85); HOST.push({ k: 1, x: (R() * 2 - 1) * (z * 1.6 + 60), z, ph: R() * TAU, on: R() * .95, r: .8 + R() * .9 }); }
  for (let i = 0; i < 34; i++) { const z = FB + 28 + R() * 380; HOST.push({ k: 2, x: (R() * 2 - 1) * (z * 1.2 + 60), z, h: 7 + R() * 4, ph: R() * TAU, c: R() < .5 }); }
  for (let i = 0; i < 24; i++) { const z = FB + 22 + R() * 70; HOST.push({ k: 3, x: (R() * 2 - 1) * (z * .9 + 40), z, dir: R() < .5 ? 1 : -1 }); }
  HOST.sort((a, b) => b.z - a.z);
  const SMOKES = HOST.filter((o) => o.k === 1 && o.z < 650).slice(0, 26);
  const PALMS = Array.from({ length: 70 }, () => ({ x: (R() * 2 - 1) * 520, z: FB + 3 + R() * 14, h: 9 + R() * 7, v: R() })).sort((a, b) => b.z - a.z);
  const REEDS = Array.from({ length: 160 }, () => ({ x: (R() * 2 - 1) * 560, h: .8 + R() * 1.6, v: R() }));
  const STARS = Array.from({ length: 150 }, () => ({ x: R(), y: R() ** 1.5, r: .35 + R() * .9, a: .25 + R() * .55, ph: R() * 9 }));
  const CLOUDS = Array.from({ length: 7 }, () => ({ x: R(), y: .12 + R() * .5, rx: .14 + R() * .24, ry: .01 + R() * .016, a: .35 + R() * .4 }));

  // silhouettes (u across, v up, metres; facing +u), from the sister sites; BACK is a man seen from behind
  const MAN = [-.34, 0, -.27, .55, -.2, 1.0, -.25, 1.3, -.21, 1.42, -.17, 1.5, -.16, 1.62, -.1, 1.74, .02, 1.78, .11, 1.7, .12, 1.58, .08, 1.5, .2, 1.42, .24, 1.25, .19, 1.0, .26, .55, .32, 0];
  const MAN2 = [-.4, 0, -.3, .5, -.21, 1.0, -.26, 1.32, -.2, 1.44, -.1, 1.5, -.14, 1.58, -.13, 1.7, -.04, 1.79, .08, 1.78, .14, 1.68, .12, 1.56, .07, 1.5, .19, 1.44, .25, 1.28, .2, 1.0, .3, .5, .36, 0];
  const SITB = [-.44, 0, -.42, .16, -.32, .38, -.25, .6, -.22, .72, -.12, .78, -.1, .84, -.12, .92, -.1, .99, -.05, 1.03, 0, 1.04, .05, 1.03, .1, .99, .12, .92, .1, .84, .12, .78, .22, .72, .25, .6, .32, .38, .42, .16, .44, 0];
  const BACK = [-.33, 0, -.3, .5, -.26, 1.0, -.29, 1.3, -.25, 1.41, -.14, 1.48, -.11, 1.54, -.13, 1.62, -.12, 1.7, -.07, 1.76, 0, 1.78, .07, 1.76, .12, 1.7, .13, 1.62, .11, 1.54, .14, 1.48, .25, 1.41, .29, 1.3, .26, 1.0, .3, .5, .33, 0];
  const HORSE = [-1.14, 1.3, -.98, 1.5, -.3, 1.46, .42, 1.56, .66, 1.76, .9, 2.06, 1.02, 2.1, 1.3, 1.86, 1.3, 1.75, 1.16, 1.73, .96, 1.84, .82, 1.42, .78, 1.16, .2, 1.02, -.6, 1.05, -.96, 1.14, -1.04, .98, -1.2, 1.06];

  // ---------- projection: a pinhole camera pitched down by a ----------
  let CX = 0, CY = 0, F = 1, EX = 0, EY = 0, EZ = 0, CA = 1, SA = 0, PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const dy = y - EY, dz = z - EZ, zc = dz * CA - dy * SA; if (zc < .15) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY - (dy * CA + dz * SA) * PS; return true; };
  const shape = (pa, sh, bx, by, s, dir, lean = 0) => { for (let i = 0; i < sh.length; i += 2) { const X = bx + (sh[i] + lean * sh[i + 1]) * dir * s, Y = by - sh[i + 1] * s; i ? pa.lineTo(X, Y) : pa.moveTo(X, Y); } pa.closePath(); };
  const flat = (g, pts) => { g.beginPath(); let ok = true; pts.forEach(([x, y, z], i) => { if (!pj(x, y, z)) ok = false; i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); }); g.closePath(); return ok; };

  // a straight sword in its scabbard, hilt at (x0, y0): the plain sword's colours (as in sabat)
  function sword(g, x0, y0, x1, y1, w) {
    const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    g.save(); g.translate(x0, y0); g.rotate(a);
    g.fillStyle = '#2b1f16'; g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(L - w * .6, -w * .42); g.quadraticCurveTo(L, 0, L - w * .6, w * .42); g.lineTo(0, w / 2); g.closePath(); g.fill();
    g.fillStyle = '#c9a54e'; g.fillRect(0, -w * .55, L * .07, w * 1.1); g.fillRect(L * .9, -w * .45, L * .07, w * .9);
    g.fillStyle = '#c9a54e'; g.fillRect(-w * .45, -w * 1.7, w * .55, w * 3.4);
    g.fillStyle = '#9c7a34'; g.fillRect(-L * .2, -w * .42, L * .2 - w * .4, w * .84);
    g.fillStyle = '#c9a54e'; g.beginPath(); g.arc(-L * .2, 0, w * .62, 0, TAU); g.fill();
    g.restore();
  }
  // the arch of al-Mada'in (sabat's drawing), base centre (ax, ab), s px per metre
  function arch(g, ax, ab, s, col, dark) {
    g.fillStyle = col;
    for (let i = -3; i <= 3; i++) if (i) { const bw = 14 + (i * 7 % 5), bh = 8 + (i * 13 % 7); g.fillRect(ax + i * 38 * s - bw * s / 2, ab - bh * s, bw * s, bh * s); }
    g.beginPath(); g.moveTo(ax - 50 * s, ab); g.lineTo(ax - 50 * s, ab - 30 * s); g.lineTo(ax - 16 * s, ab - 31 * s); g.lineTo(ax - 15.5 * s, ab - 33 * s);
    g.quadraticCurveTo(ax - 15 * s, ab - 54 * s, ax, ab - 58 * s); g.quadraticCurveTo(ax + 15 * s, ab - 54 * s, ax + 15.5 * s, ab - 33 * s); g.lineTo(ax + 16 * s, ab - 31 * s); g.lineTo(ax + 50 * s, ab - 30 * s); g.lineTo(ax + 50 * s, ab); g.closePath(); g.fill();
    g.fillStyle = dark; g.beginPath(); g.moveTo(ax - 12.5 * s, ab); g.lineTo(ax - 12.5 * s, ab - 16 * s); g.quadraticCurveTo(ax - 12 * s, ab - 50 * s, ax, ab - 53 * s); g.quadraticCurveTo(ax + 12 * s, ab - 50 * s, ax + 12.5 * s, ab - 16 * s); g.lineTo(ax + 12.5 * s, ab); g.closePath(); g.fill();
    g.strokeStyle = dark; g.lineWidth = Math.max(.5, s * .45);
    for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const bx = ax + sd * (20 + i * 5) * s, by = ab - (2 + row * 7.4) * s; g.beginPath(); g.moveTo(bx - 1.5 * s, by); g.lineTo(bx - 1.5 * s, by - 3.8 * s); g.quadraticCurveTo(bx, by - 5.8 * s, bx + 1.5 * s, by - 3.8 * s); g.lineTo(bx + 1.5 * s, by); g.stroke(); }
  }

  // camera keys: [p, target's screen x, screen y (fractions), eye height, eye z]
  const KW = [[-.05, .3, .76, 3.3, -4.7], [.14, .3, .76, 3.2, -4.3], [.26, .31, .75, 3.0, -3.8], [.34, .33, .72, 2.4, -2.5], [.485, .37, .72, 1.5, -.25]];
  const KP = [[-.05, .5, .84, 3.6, -6.4], [.14, .5, .84, 3.5, -6.0], [.26, .5, .83, 3.2, -5.2], [.34, .5, .8, 2.5, -3.4], [.485, .5, .76, 1.6, -.6]];

  function drawW(g, W, H, st, p, t, wide) {
    const d = st.dpr;
    const [xt, yt, ey, ez] = keyAt(wide ? KW : KP, p);
    const tk = smooth(seg(p, .3, .46)), tx = mix(HX + .45, LCX, tk), ty = mix(.6, 0, tk), tz = mix(HZ - .3, LCZ, tk);
    CX = W / 2; CY = H / 2; F = wide ? H * 1.05 : W * 1.75; EY = ey; EZ = ez;
    const a = Math.atan2(EY - ty, tz - EZ) - Math.atan((yt * H - CY) / F); CA = Math.cos(a); SA = Math.sin(a);
    EX = tx - (xt * W - CX) * ((tz - EZ) * CA - (ty - EY) * SA) / F;
    const HY = CY - F * Math.tan(a);

    // ---------- light: the sun just down behind the far bank, then blue hour, then night ----------
    const k = smooth(seg(p, -.05, .4)), fk = smooth(seg(p, -.04, .3)), night = smooth(seg(p, .08, .44));
    const top = mixc([30, 46, 88], [5, 9, 22], k), mid = mixc([88, 94, 138], [15, 21, 44], k), low = mixc([222, 142, 106], [56, 38, 52], k), hor = mixc([252, 192, 130], [96, 56, 46], k);
    const sunX = W * (wide ? .52 : .55);
    let q;
    if (HY > 0) {
      q = g.createLinearGradient(0, 0, 0, HY);
      q.addColorStop(0, rgb(top)); q.addColorStop(.5, rgb(mid)); q.addColorStop(.86, rgb(low)); q.addColorStop(1, rgb(hor));
      g.fillStyle = q; g.fillRect(0, 0, W, HY + 1);
      for (const s of STARS) { const sa = s.a * night * (.75 + .25 * Math.sin(t * 1.3 + s.ph)) * c01(1 - s.y * 1.15); if (sa < .02) continue; g.fillStyle = `rgba(226,232,240,${sa.toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * HY * .92, s.r, 0, TAU); g.fill(); }
      g.globalCompositeOperation = 'lighter'; // the afterglow where the sun went down
      q = g.createRadialGradient(sunX, HY, 0, sunX, HY, W * .7);
      q.addColorStop(0, rgb([255, 170, 110], .5 * (1 - k))); q.addColorStop(.25, rgb([255, 150, 100], .2 * (1 - k))); q.addColorStop(1, rgb([255, 150, 100], 0));
      g.fillStyle = q; g.fillRect(0, 0, W, HY + 1);
      g.globalCompositeOperation = 'source-over';
      for (const c of CLOUDS) { // long stratus, pink from below in the afterglow, then red from the fires
        const cx = c.x * W, cy = HY * (1 - c.y), near = Math.exp(-Math.abs(cx - sunX) / (W * .4));
        const col = mixc(mixc([150, 104, 130], [255, 186, 150], near), mixc([40, 30, 46], [130, 66, 50], fk * .7), k);
        g.save(); g.translate(cx, cy); g.scale(c.rx * W, c.ry * H);
        q = g.createRadialGradient(0, .3, 0, 0, 0, 1); q.addColorStop(0, rgb(col, c.a)); q.addColorStop(1, rgb(col, 0));
        g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
    }
    // the plain beyond the river, down to the far bank's waterline
    pj(0, RIV, FB); const ywl = PY;
    const fogC = mixc(hor, [40, 28, 34], .35 + .4 * k);
    q = g.createLinearGradient(0, HY, 0, ywl + 1);
    q.addColorStop(0, rgb(mixc(hor, [70, 46, 44], .3 + .5 * k))); q.addColorStop(.25, rgb(mixc(fogC, [24, 20, 26], .5))); q.addColorStop(1, rgb(mixc([30, 24, 26], [12, 11, 16], k)));
    g.fillStyle = q; g.fillRect(0, HY, W, ywl - HY + 1);

    // ---------- the host, far to near ----------
    const fogOf = (z) => Math.min(.9, 1 - Math.exp(-(z - EZ) / 900));
    const dark = (z) => rgb(mixc(mixc([20, 16, 22], [10, 9, 14], k), fogC, fogOf(z) * .75));
    for (const o of HOST) {
      if (!pj(o.x, RIV + 1, o.z)) continue; const s = PS;
      if (PX < -60 || PX > W + 60) continue;
      if (o.k === 1) { // a fire: a flickering core and a halo
        if (o.on > fk) continue;
        const fl = .75 + .25 * Math.sin(t * 7.3 + o.ph) * Math.sin(t * 3.1 + o.ph * 2), r = Math.max(1.1, o.r * 3.4 * s) * (.85 + .15 * fl), a = c01((fk - o.on) * 8) * fl;
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = a;
        g.drawImage(FIRE, PX - r, PY - r * 1.3, r * 2, r * 2);
        if (s > 1.4) { g.globalAlpha = a * .5; g.drawImage(HALO, PX - r * 4, PY - r * 2.4, r * 8, r * 3); }
        g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      } else if (o.k === 0) { // a tent against the glow, its fire side lit
        const w = o.w * s / 2, h = o.h * s; if (h < .6) continue;
        g.beginPath();
        if (o.ty) { g.moveTo(PX - w, PY); g.lineTo(PX - w, PY - h * .45); g.quadraticCurveTo(PX - w * .9, PY - h * .95, PX, PY - h); g.quadraticCurveTo(PX + w * .9, PY - h * .95, PX + w, PY - h * .45); g.lineTo(PX + w, PY); }
        else { g.moveTo(PX - w, PY); g.lineTo(PX - w * .15, PY - h); g.lineTo(PX + w * .15, PY - h); g.lineTo(PX + w, PY); }
        g.closePath(); g.fillStyle = dark(o.z); g.fill();
        const lit = fk * c01((fk - o.on) * 6) * (1 - fogOf(o.z) * .8);
        if (lit > .03) { g.save(); g.clip(); q = g.createLinearGradient(PX - w * o.s, 0, PX + w * o.s, 0); q.addColorStop(0, rgb([255, 140, 70], .55 * lit)); q.addColorStop(.6, rgb([255, 140, 70], 0)); g.fillStyle = q; g.fillRect(PX - w, PY - h, w * 2, h); g.restore(); }
        if (h > 5) { g.strokeStyle = rgb(mixc(hor, [255, 150, 90], fk), .35 * (1 - fogOf(o.z))); g.lineWidth = Math.max(.6, s * .05); g.stroke(); }
      } else if (o.k === 2) { // a banner on its pole, moving in the evening air
        const h = o.h * s; if (h < 3) continue;
        g.strokeStyle = dark(o.z); g.lineWidth = Math.max(.7, s * .1); g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX, PY - h); g.stroke();
        const fw = h * .32, fh = h * .2; g.beginPath(); g.moveTo(PX, PY - h);
        for (let i = 1; i <= 6; i++) { const u = i / 6; g.lineTo(PX + fw * u, PY - h + Math.sin(t * 2.6 + o.ph + u * 4) * fh * .18 * u); }
        for (let i = 6; i >= 0; i--) { const u = i / 6; g.lineTo(PX + fw * u, PY - h + fh * (1 - u * .25) + Math.sin(t * 2.6 + o.ph + u * 4) * fh * .18 * u); }
        g.closePath(); g.fillStyle = rgb(mixc(o.c ? [70, 20, 22] : [16, 14, 18], fogC, fogOf(o.z) * .6)); g.fill();
        g.strokeStyle = rgb([255, 160, 100], .3 * fk); g.lineWidth = Math.max(.5, s * .04); g.stroke();
      } else { // a horse at the picket line
        if (s < 1.2) continue; const pa = new Path2D(); shape(pa, HORSE, PX, PY, s, o.dir);
        g.fillStyle = dark(o.z); g.fill(pa);
      }
    }
    // the smoke of the nearer fires, leaning on the air, red from below
    for (const o of SMOKES) {
      if (o.on > fk || !pj(o.x, RIV + 1, o.z)) continue; const s = PS, a0 = c01((fk - o.on) * 5);
      for (let i = 0; i < 7; i++) { const u = ((i / 7) + t * .025 + o.ph) % 1, hh = u * 26, r = (1.5 + u * 7) * s; if (!pj(o.x + hh * .7 + Math.sin(u * 5 + o.ph) * 1.5, RIV + 1 + hh, o.z)) continue;
        g.globalAlpha = .22 * (1 - u) * a0; g.drawImage(u < .35 ? SMOKEW : SMOKE, PX - r, PY - r, r * 2, r * 2); }
      g.globalAlpha = 1;
    }
    // the glow of the camp on the haze, and the haze lying on the plain
    g.globalCompositeOperation = 'lighter';
    g.save(); g.translate(W * .48, HY + (ywl - HY) * .3); g.scale(1, Math.max(.12, (ywl - HY + H * .1) / W));
    q = g.createRadialGradient(0, 0, 0, 0, 0, W * .75); q.addColorStop(0, rgb([255, 132, 66], .3 * fk)); q.addColorStop(.45, rgb([255, 120, 60], .1 * fk)); q.addColorStop(1, rgb([255, 120, 60], 0));
    g.fillStyle = q; g.fillRect(-W, -W, W * 2, W * 2); g.restore();
    g.globalCompositeOperation = 'source-over';
    q = g.createLinearGradient(0, HY - H * .03, 0, ywl); q.addColorStop(0, rgb(fogC, 0)); q.addColorStop(.35, rgb(mixc(fogC, [150, 80, 60], fk * .5), .28)); q.addColorStop(1, rgb(fogC, 0));
    g.fillStyle = q; g.fillRect(0, HY - H * .03, W, ywl - HY + H * .03);
    // the arch of al-Mada'in, downstream on the far shore
    if (pj(-560, RIV + 1, FB + 520)) arch(g, PX, PY, PS, rgb(mixc([60, 46, 50], fogC, .62)), rgb(mixc([30, 22, 26], fogC, .5)));
    // the far bank: palms and reeds in silhouette
    for (const o of PALMS) {
      if (!pj(o.x, RIV + 1, o.z)) continue; const s = PS, hp = o.h * s; if (PX < -30 || PX > W + 30) continue;
      const col = rgb(mixc([14, 12, 16], fogC, .18)), lean = (o.v - .5) * hp * .25, cx = PX + lean, cy = PY - hp;
      g.strokeStyle = col; g.lineWidth = Math.max(.7, .4 * s); g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + lean * .2, PY - hp * .5, cx, cy); g.stroke();
      g.fillStyle = col; g.beginPath();
      for (let j = 0; j < 11; j++) { const an = -Math.PI * (1.04 - j / 10 * 1.08) + (o.v - .5) * .3 + Math.sin(t * .9 + o.v * 9) * .03, L = hp * .34, ex = cx + Math.cos(an) * L * .55, ey2 = cy + Math.sin(an) * L * .55 - L * .12, tx2 = cx + Math.cos(an) * L, ty2 = cy + Math.sin(an) * L * .5 + L * (.2 + .6 * Math.abs(j / 10 - .5) * 2), wv = L * .07;
        g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey2 - wv, tx2, ty2); g.quadraticCurveTo(ex, ey2 + wv * 1.6, cx, cy + wv * .5); }
      g.fill();
    }
    g.strokeStyle = rgb([12, 11, 15]); g.lineWidth = 1;
    for (const o of REEDS) { if (!pj(o.x, RIV + .4, FB - 1)) continue; const h = o.h * PS; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + (o.v - .5) * h * .3, PY - h * .6, PX + (o.v - .5) * h * .7 + Math.sin(t + o.v * 7) * h * .05, PY - h); g.stroke(); }
    g.fillStyle = rgb([12, 11, 15]); g.fillRect(0, ywl - 1.5, W, 2.2);

    // ---------- the river: the far side mirrored in long rippled strips, darker toward us ----------
    pj(0, QH, QZ); const yPt = PY;
    const yEnd = Math.min(H, yPt + 4);
    if (yEnd > ywl) {
      q = g.createLinearGradient(0, ywl, 0, yEnd); q.addColorStop(0, rgb(mixc(hor, [28, 30, 48], .55 + .35 * k))); q.addColorStop(1, rgb([5, 8, 16]));
      g.fillStyle = q; g.fillRect(0, ywl, W, yEnd - ywl);
      const rf = st.rf, rg = st.rg, sq = .5, srcH = Math.max(1, Math.round(ywl * d * sq)), srcW = Math.max(1, Math.round(W * d * sq));
      if (ywl > 2) {
        if (rf.width !== srcW || rf.height !== srcH) { rf.width = srcW; rf.height = srcH; }
        rg.setTransform(1, 0, 0, 1, 0, 0); rg.globalCompositeOperation = 'copy'; rg.drawImage(g.canvas, 0, 0, g.canvas.width, Math.round(ywl * d), 0, 0, srcW, srcH); rg.globalCompositeOperation = 'source-over';
        for (let y = ywl; y < yEnd; y += 2) {
          const dd = y - ywl, sy = ywl - 1 - dd * 1.25; if (sy < 1) break;
          const sh = Math.sin(y * .5 + t * 1.7) * (.5 + dd * .025) + Math.sin(y * .13 - t * .8) * dd * .02;
          g.globalAlpha = .7 * c01(1 - dd / (H * .5));
          g.drawImage(rf, 0, sy * d * sq, srcW, Math.max(1, 2 * d * sq), sh, y, W, 2.4);
        }
        g.globalAlpha = 1;
      }
      q = g.createLinearGradient(0, ywl, 0, yEnd); q.addColorStop(0, 'rgba(6,10,20,.12)'); q.addColorStop(1, 'rgba(4,7,14,.55)');
      g.fillStyle = q; g.fillRect(0, ywl, W, yEnd - ywl);
      // the messenger's boat crossing from the far bank, its lantern and wake
      const bk = ease.io(seg(p, .12, .27));
      if (bk > 0 && bk < 1) {
        const bx = mix(58, -2, bk), bz = mix(FB - 8, 40, bk ** 1.4);
        if (pj(bx, RIV, bz)) {
          const s = PS * 2.2, by = PY, x0 = PX; // drawn at twice its size, to read across the river
          g.strokeStyle = 'rgba(190,200,220,.18)'; g.lineWidth = Math.max(.6, s * .06); // the wake behind it, opening toward the far bank
          for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x0 + s * 2.6, by); for (let j = 1; j <= 8; j++) { if (!pj(bx + 2.6 + j * 2.2, RIV, bz + j * 3.2 + sd * j * 1.6)) break; g.lineTo(PX, PY); } g.stroke(); }
          pj(bx, RIV, bz);
          g.globalCompositeOperation = 'lighter'; const lr = Math.max(14, s * 3); g.globalAlpha = .7; g.drawImage(HALO, x0 - s * 2.7 - lr * .35, by, lr * .7, lr * 3.2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
          g.fillStyle = '#0c0b10'; g.beginPath(); g.moveTo(x0 - s * 3.1, by - s * .55); g.quadraticCurveTo(x0, by + s * .35, x0 + s * 3, by - s * .45); g.lineTo(x0 + s * 2.6, by - s * .1); g.quadraticCurveTo(x0, by + s * .15, x0 - s * 2.7, by - s * .15); g.closePath(); g.fill();
          const pa = new Path2D(); shape(pa, MAN, x0 + s * 1.9, by - s * .2, s * .9, -1, .08 + Math.sin(p * 400) * .06); shape(pa, BACK, x0 - s * .4, by - s * .2, s * .62, 1); g.fill(pa); // the rower standing, the messenger sitting
          g.strokeStyle = '#0c0b10'; g.lineWidth = Math.max(.6, s * .06); g.beginPath(); g.moveTo(x0 + s * 1.7, by - s * 1.1); g.lineTo(x0 + s * 3.3 + Math.sin(p * 400) * s * .4, by + s * .3); g.stroke();
          const fr = Math.max(5, s * 1.1); g.globalCompositeOperation = 'lighter'; g.drawImage(FIRE, x0 - s * 2.7 - fr / 2, by - s * 1.6 - fr / 2, fr, fr); g.globalAlpha = .7; g.drawImage(HALO, x0 - s * 2.7 - fr * 2.5, by - s * 1.6 - fr * 1.2, fr * 5, fr * 2.4); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        }
      }
      g.globalCompositeOperation = 'lighter'; // a mist on the water, lit by the camp
      q = g.createLinearGradient(0, ywl - H * .015, 0, ywl + H * .05); q.addColorStop(0, rgb([150, 110, 110], 0)); q.addColorStop(.4, rgb(mixc([120, 110, 130], [150, 80, 50], fk), .12)); q.addColorStop(1, rgb([150, 110, 110], 0));
      g.fillStyle = q; g.fillRect(0, ywl - H * .015, W, H * .065); g.globalCompositeOperation = 'source-over';
    }

    // ---------- the terrace: the parapet with its stepped merlons, the brick floor ----------
    const fl = .82 + .18 * Math.sin(t * 9) * Math.sin(t * 5.3 + 1), lampA = mix(.45, 1, night) * fl;
    pj(LX, .3, LZ); const lpx = PX, lpy = PY, lps = PS;
    pj(0, 0, QZ); const yPb = PY;
    const brick = (lit) => rgb(mixc(mixc([92, 64, 50], [34, 28, 34], k), [196, 128, 80], lit));
    q = g.createLinearGradient(lpx - W * .5, 0, lpx + W * .5, 0); q.addColorStop(0, brick(0)); q.addColorStop(.5, brick(.35 * lampA)); q.addColorStop(1, brick(0));
    for (let mx = -16; mx <= 16; mx += 1.15) { if (flat(g, [[mx, QH, QZ], [mx + .55, QH, QZ], [mx + .55, QH + .2, QZ], [mx + .4, QH + .2, QZ], [mx + .4, QH + .36, QZ], [mx + .15, QH + .36, QZ], [mx + .15, QH + .2, QZ], [mx, QH + .2, QZ]])) { g.fillStyle = q; g.fill(); } }
    g.fillStyle = q; g.fillRect(0, yPt, W, yPb - yPt + 1);
    g.strokeStyle = 'rgba(10,8,10,.35)'; g.lineWidth = Math.max(.5, (yPb - yPt) * .012);
    pj(0, 0, QZ); const bl = PS * .36, ox0 = CX - EX * PS;
    for (let i = 0; i < 9; i++) { const y0 = mix(yPt, yPb, i / 9), y1 = mix(yPt, yPb, (i + 1) / 9); if (i) { g.beginPath(); g.moveTo(0, y0); g.lineTo(W, y0); g.stroke(); } if (bl > 5) { g.beginPath(); for (let x = ((ox0 + (i % 2) * bl * .5) % bl) - bl; x < W; x += bl) { g.moveTo(x, y0); g.lineTo(x, y1); } g.stroke(); } }
    const zn = Math.max(-12, EZ + .25);
    if (flat(g, [[-20, 0, QZ], [20, 0, QZ], [20, 0, zn], [-20, 0, zn]])) {
      q = g.createLinearGradient(0, yPb, 0, H); q.addColorStop(0, rgb(mixc([74, 54, 44], [26, 22, 28], k))); q.addColorStop(1, rgb(mixc([52, 40, 34], [14, 12, 16], k)));
      g.fillStyle = q; g.fill();
      g.save(); g.clip(); g.strokeStyle = 'rgba(8,6,8,.3)'; g.lineWidth = 1;
      for (let z = QZ; z > EZ + .3; z -= .45) { if (pj(0, 0, z)) { g.beginPath(); g.moveTo(0, PY); g.lineTo(W, PY); g.stroke(); } }
      for (let x = -14; x <= 14; x += .9) { g.beginPath(); pj(x, 0, QZ); g.moveTo(PX, PY); if (pj(x, 0, zn)) g.lineTo(PX, PY); g.stroke(); }
      g.restore();
    }
    g.fillStyle = 'rgba(8,6,10,.4)'; g.fillRect(0, yPb - 1, W, Math.max(2, (yPb - yPt) * .06)); // the shadow line where the floor meets the wall

    // ---------- on the terrace, far to near ----------
    const items = [];
    const rimC = rgb(mixc([255, 170, 110], [255, 140, 70], fk), .32);
    const person = (x, z, o) => {
      if (!pj(x, 0, z)) return; const s = PS * (o.hs || 1), bx = PX, by = PY;
      const pa = new Path2D(); shape(pa, o.sh, bx, by, s, o.dir || 1, o.lean || 0);
      g.globalAlpha = o.a ?? 1;
      g.lineWidth = Math.max(.8, s * .028); g.strokeStyle = rimC; g.stroke(pa);
      g.fillStyle = o.col || '#0f0d12'; g.fill(pa);
      if (o.spear) { g.strokeStyle = '#0f0d12'; g.lineWidth = Math.max(.8, s * .045); g.beginPath(); g.moveTo(bx + .22 * s, by - .1 * s); g.lineTo(bx + .3 * s, by - 2.9 * s); g.stroke(); g.fillStyle = 'rgba(210,206,196,.8)'; g.beginPath(); g.moveTo(bx + .3 * s, by - 3.2 * s); g.lineTo(bx + .26 * s, by - 2.88 * s); g.lineTo(bx + .34 * s, by - 2.88 * s); g.closePath(); g.fill(); }
      if (o.bundle) { g.fillStyle = '#d8c8a2'; g.fillRect(bx + (o.dir || 1) * .2 * s - .09 * s, by - 1.0 * s, .18 * s, .12 * s); g.fillStyle = '#7a2a20'; g.fillRect(bx + (o.dir || 1) * .2 * s - .02 * s, by - 1.0 * s, .04 * s, .12 * s); }
      g.globalAlpha = 1;
    };
    MEN.forEach((m) => items.push([m.z, () => person(m.x + Math.sin(t * .4 + m.ph) * .03, m.z, { sh: m.ty === 2 ? SITB : m.ty ? MAN : BACK, dir: -1, hs: m.hs, spear: m.sp })]));
    // the messenger: in from the right, bows, the bundle down, out again
    const win = ease.io(seg(p, .25, .31)), bow = smooth(seg(p, .31, .325)) * (1 - smooth(seg(p, .335, .35))), wout = ease.in(seg(p, .35, .42));
    if (win > 0 && wout < 1) {
      const x = wout > 0 ? mix(MSX, 9, wout) : mix(9, MSX, win), z = MSZ + wout * 1.2, moving = (win > 0 && win < 1) || wout > 0;
      items.push([z, () => person(x, z, { sh: moving && ((p * 150 | 0) & 1) ? MAN2 : MAN, dir: wout > 0 ? 1 : -1, lean: .2 * bow + (moving ? .08 : 0), hs: 1 - .06 * bow, bundle: p < .325, a: 1 - seg(wout, .6, 1) })]);
    }
    // the bolster behind him, the mat, his sword laid down, the basin and cloths, the lamp
    items.push([HZ + .5, () => {
      if (flat(g, [[HX - 1.05, 0, HZ + .6], [HX + 1.2, 0, HZ + .6], [HX + 1.2, 0, HZ - .75], [HX - 1.05, 0, HZ - .75]])) { g.fillStyle = rgb(mixc([96, 34, 28], [40, 18, 18], k * .7)); g.fill(); g.strokeStyle = rgb([201, 165, 78], .6); g.lineWidth = Math.max(1, PS * .03); g.stroke(); }
      if (pj(HX, .2, HZ + .4)) { const s = PS; g.fillStyle = rgb(mixc([60, 70, 64], [24, 28, 30], k)); g.beginPath(); g.roundRect(PX - s * .7, PY - s * .18, s * 1.4, s * .36, s * .18); g.fill(); g.strokeStyle = rgb([201, 165, 78], .4); g.lineWidth = Math.max(.6, s * .015); g.stroke(); }
    }]);
    items.push([HZ, () => {
      if (!pj(HX, 0, HZ) || !window.Holy) return; const hx = PX, hy = PY, fh = 1.78 * PS;
      Holy.draw(g, { who: 'hasan', pose: 'sit', x: hx, y: hy, h: fh, t, amb: mix(.6, .32, k) });
    }]);
    items.push([HZ - .55, () => {
      if (!pj(HX - .95, .03, HZ - .2)) return; const ax = PX, ay = PY; if (!pj(HX - .2, .03, HZ - .62)) return;
      sword(g, ax, ay, PX, PY, Math.max(2, .05 * PS));
    }]);
    items.push([HZ - .45, () => { // the basin and the folded cloths
      if (!pj(HX - 1.45, 0, HZ - .45)) return; const s = PS;
      g.fillStyle = rgb(mixc([150, 96, 54], [60, 40, 30], k * .6)); g.beginPath(); g.ellipse(PX, PY - s * .06, s * .2, s * .07, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(20,14,12,.6)'; g.beginPath(); g.ellipse(PX, PY - s * .09, s * .16, s * .045, 0, 0, TAU); g.fill();
      g.fillStyle = rgb(mixc([232, 226, 210], [130, 126, 120], k * .5)); g.beginPath(); g.roundRect(PX + s * .22, PY - s * .07, s * .26, s * .07, s * .015); g.fill(); g.fillRect(PX + s * .25, PY - s * .12, s * .2, s * .05);
    }]);
    items.push([LZ, () => { // the lamp on its stand
      if (!pj(LX, 0, LZ)) return; const s = PS, bx = PX, by = PY;
      g.strokeStyle = '#2a1e16'; g.lineWidth = Math.max(1, s * .03); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - s * .3); g.moveTo(bx - s * .08, by); g.lineTo(bx + s * .08, by); g.stroke();
      g.fillStyle = '#6a4a30'; g.beginPath(); g.ellipse(bx, by - s * .31, s * .09, s * .035, 0, 0, TAU); g.fill();
      g.globalCompositeOperation = 'lighter'; const r = s * .09 * (.9 + .1 * fl); g.drawImage(FIRE, bx + s * .06 - r, by - s * .4 - r * 1.4, r * 2, r * 2.6); g.globalCompositeOperation = 'source-over';
    }]);
    // the letters: from the bundle, fanned out on the mat one after another
    const bundle = [MSX - .45, MSZ - .1];
    LET.forEach((o) => items.push([LCZ - .2 + o.d * .01, () => {
      const kk = ease.out(seg(p, .325 + o.d * .075, .35 + o.d * .075)); if (kk <= 0) return;
      const cx = mix(bundle[0], o.x, kk), cz = mix(bundle[1], o.z, kk), r = mix(.2, o.r, kk), lift = Math.sin(kk * Math.PI) * .12, cr = Math.cos(r), sr = Math.sin(r);
      const P = (u, v) => [cx + u * cr - v * sr, .01 + lift + o.d * .004, cz + u * sr + v * cr];
      const near = c01(1 - Math.hypot(cx - LX, cz - LZ) / 1.6);
      if (!flat(g, [P(-o.w / 2, -o.h / 2), P(o.w / 2, -o.h / 2), P(o.w / 2, o.h / 2), P(-o.w / 2, o.h / 2)])) return;
      g.fillStyle = rgb(mixc(mixc([214, 196, 156], [110, 96, 80], k * .8), [250, 214, 150], near * lampA * .6)); g.fill();
      g.strokeStyle = 'rgba(60,40,24,.35)'; g.lineWidth = .7; g.stroke();
      g.strokeStyle = 'rgba(40,26,16,.55)'; g.lineWidth = Math.max(.5, PS * .004); // unread lines in a hurried hand
      for (let j = 0; j < 5; j++) { const v = -o.h * .32 + j * o.h * .13; g.beginPath(); for (let i = 0; i <= 8; i++) { const u = o.w * (.38 - i * .095 * (j === 4 ? .5 : 1)); const [x, y, z] = P(u, v - Math.abs(Math.sin(i * 1.7 + j + o.ph)) * o.h * .025); pj(x, y, z); i ? g.lineTo(PX, PY) : g.moveTo(PX, PY); } g.stroke(); }
      if (o.seal) { const [x, y, z] = P(-o.w * .25, o.h * .36); if (pj(x, y, z)) { g.fillStyle = '#6e1f18'; g.beginPath(); g.ellipse(PX, PY, Math.max(1, PS * .022), Math.max(.6, PS * .022 * (SA * .9 + .1)), 0, 0, TAU); g.fill(); } }
    }]));
    items.sort((m, n) => n[0] - m[0]).forEach((it) => it[1]());

    // the lamplight on the floor, the wall and the people near it; a vignette
    g.globalCompositeOperation = 'lighter';
    g.save(); g.translate(lpx, lpy); g.scale(1, .55);
    q = g.createRadialGradient(0, 0, 0, 0, 0, lps * 4.6); q.addColorStop(0, rgb([255, 176, 96], .36 * lampA)); q.addColorStop(.3, rgb([255, 150, 80], .14 * lampA)); q.addColorStop(1, rgb([255, 150, 80], 0));
    g.fillStyle = q; g.fillRect(-lps * 4.6, -lps * 4.6, lps * 9.2, lps * 9.2); g.restore();
    g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(W * .4, H * .55, Math.min(W, H) * .32, W * .4, H * .55, Math.hypot(W, H) * .62);
    q.addColorStop(0, 'rgba(4,6,14,0)'); q.addColorStop(1, `rgba(4,6,14,${(.45 + .2 * k).toFixed(3)})`);
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }

  // ---------- D: the sheet, the terms, the seal ----------
  const SHD = .78;
  const TERMS = ['ترك سب أمير المؤمنين عليه السلام', 'والعدول عن القنوت عليه في الصلوات', 'وأن يؤمن شيعته رضي الله عنهم', 'ولا يتعرض لأحد منهم بسوء', 'ويوصل إلى كل ذي حق منهم حقه'];
  const TS = (i) => [.49 + i * .031, .515 + i * .031];
  const SEAL = [.674, .695, .71, .725]; // in, pressed, lifted, gone
  function parchment(Rr) {
    const W = 1024, H = Math.round(W * SHD), c = mk(W, H), g = c.getContext('2d');
    g.beginPath(); const pts = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 24; j++) { const f = j / 24, e = (Rr() - .5) * 7; pts.push(i === 0 ? [f * W, 6 + e] : i === 1 ? [W - 6 + e, f * H] : i === 2 ? [W - f * W, H - 6 + e] : [6 + e, H - f * H]); }
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    const q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#e6d5ae'); q.addColorStop(.5, '#eadbb8'); q.addColorStop(1, '#d8c294');
    g.fillStyle = q; g.fill(); g.save(); g.clip();
    for (let i = 0; i < 26; i++) { const x = Rr() * W, y = Rr() * H, r = 30 + Rr() * 160, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, `rgba(150,110,60,${.03 + Rr() * .05})`); s.addColorStop(1, 'rgba(150,110,60,0)'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); }
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .35; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    g.strokeStyle = 'rgba(120,90,50,.06)'; g.lineWidth = 1; for (let i = 0; i < 160; i++) { const x = Rr() * W, y = Rr() * H, a = Rr() * Math.PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); g.stroke(); }
    const e = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.hypot(W, H) * .56); e.addColorStop(0, 'rgba(110,70,30,0)'); e.addColorStop(1, 'rgba(110,70,30,.32)'); g.fillStyle = e; g.fillRect(0, 0, W, H);
    g.restore();
    return c;
  }
  // a palm-leaf mat, two-over-two twill (hudaybiya's)
  function matTile(Rr) {
    const N = 256, c = mk(N, N), g = c.getContext('2d'), w = 16;
    g.fillStyle = '#7a5f3c'; g.fillRect(0, 0, N, N);
    for (let i = 0; i < N / w; i++) for (let j = 0; j < N / w; j++) {
      const hor = ((i + j) >> 1) % 2 === 0, x = i * w, y = j * w, q = hor ? g.createLinearGradient(x, y, x, y + w) : g.createLinearGradient(x, y, x + w, y), b = 150 + Rr() * 30;
      q.addColorStop(0, `rgb(${b - 40},${b - 66},${b - 104})`); q.addColorStop(.45, `rgb(${b + 22},${b - 6},${b - 52})`); q.addColorStop(1, `rgb(${b - 50},${b - 76},${b - 112})`);
      g.fillStyle = q; g.fillRect(x + .5, y + .5, w - 1, w - 1);
    }
    return c;
  }
  // the words on the sheet at p, and where the pen is (sheet units 0..1)
  function paintSheet(st, p) {
    const en = !!window.EN?.on, lines = en ? TERMS.map((s) => window.EN.tr(s)) : TERMS; // English: the same lines, left to right
    const g = st.tg, TW = st.tex.width, TH = st.tex.height, fs0 = TW * .056, xr = TW * .87, xl = TW * .13, y0 = TH * .21, lh = fs0 * 1.6;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, TW, TH); g.drawImage(st.parch, 0, 0, TW, TH);
    const font = (f) => (en ? `italic ${f}px Georgia, "Times New Roman", serif` : `${f}px ${FONT.naskh}`);
    let fs = fs0;
    g.font = font(fs);
    if (en) { const wm = Math.max(...lines.map((s) => g.measureText(s).width)); if (wm > xr - xl) { fs *= (xr - xl) / wm; g.font = font(fs); } }
    g.direction = en ? 'ltr' : 'rtl'; g.textAlign = en ? 'left' : 'right'; g.textBaseline = 'alphabetic';
    const X = (u) => (en ? xl + u : xr - u); // u: distance written along the line from its start
    let pen = null;
    lines.forEach((s, i) => {
      const [a, b] = TS(i), kk = seg(p, a, b), y = y0 + i * lh, wd = g.measureText(s).width;
      if (kk > 0) {
        const e0 = X(-fs), e1 = X(wd * kk + (kk >= 1 ? fs : 0)), left = Math.min(e0, e1);
        g.save(); g.beginPath(); g.rect(left, y - fs * 1.6, Math.abs(e1 - e0), fs * 2.4); g.clip(); g.fillStyle = 'rgba(30,20,12,.92)'; g.fillText(s, X(0), y); g.restore();
      }
      if (p >= a && p < b) pen = [X(wd * kk) / TW, (y - fs * .3) / TH];
      else if (p >= b && (i === lines.length - 1 || p < TS(i + 1)[0])) { const nx = i < lines.length - 1 ? [X(0) / TW, (y + lh - fs * .3) / TH] : [X(wd * .4) / TW, (y + lh * .6) / TH], k2 = smooth(seg(p, b, i < lines.length - 1 ? TS(i + 1)[0] : b + .01)); pen = [mix(X(wd) / TW, nx[0], k2), mix((y - fs * .3) / TH, nx[1], k2) - Math.sin(k2 * Math.PI) * .05]; }
    });
    if (!pen && p < TS(0)[0]) pen = [X(-.01 * TW) / TW, (y0 - fs * 1.2) / TH];
    st.pen = pen; st.fsU = fs0 / TW;
  }
  // a cloak sleeve for someone who is not of the five (hudaybiya's envoy arm): wide, tapered, folds, an open dark end, no hand
  function cloakArm(g, bx, by, hx, hy, w0, w1, c0, c1, sag = 1) {
    const dx = hx - bx, dy = hy - by, Ls = Math.hypot(dx, dy) || 1, ux = dx / Ls, uy = dy / Ls, nx = -uy, ny = ux;
    const P = (m, o) => [bx + dx * m + nx * o, by + dy * m + ny * o];
    g.beginPath(); let a = P(0, w0); g.moveTo(a[0], a[1]);
    let c = P(.55, w1 * 1.2); a = P(.97, w1 * 1.02); g.quadraticCurveTo(c[0], c[1], a[0], a[1]);
    c = P(1.04, 0); a = P(.98, -w1 * .95); g.quadraticCurveTo(c[0], c[1], a[0], a[1]);
    c = P(.82, -w1 * (1.2 + .5 * sag)); a = P(.6, -w1 * 1.05); g.quadraticCurveTo(c[0], c[1], a[0], a[1]); // the cloth hangs below the arm
    c = P(.3, -w0 * 1.1); a = P(0, -w0); g.quadraticCurveTo(c[0], c[1], a[0], a[1]); g.closePath();
    const q = g.createLinearGradient(...P(.6, w1 * 1.2), ...P(.6, -w1 * 1.4)); q.addColorStop(0, c1); q.addColorStop(.45, c0); q.addColorStop(1, c0); g.fillStyle = q; g.fill();
    g.strokeStyle = 'rgba(255,214,170,.18)'; g.lineWidth = w1 * .04; g.beginPath(); a = P(0, w0); g.moveTo(a[0], a[1]); c = P(.55, w1 * 1.2); a = P(.97, w1 * 1.02); g.quadraticCurveTo(c[0], c[1], a[0], a[1]); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = w1 * .05; g.lineCap = 'round';
    [[.62, .9, .3], [.74, .8, .1], [.85, .7, -.2]].forEach(([m, o0, o1]) => { const s0 = P(m, w1 * o0), s1 = P(m + .07, w1 * o1), s2 = P(m + .02, -w1 * .5); g.beginPath(); g.moveTo(s0[0], s0[1]); g.quadraticCurveTo(s1[0], s1[1], s2[0], s2[1]); g.stroke(); });
    g.lineCap = 'butt';
    a = P(1.0, 0); g.fillStyle = 'rgba(8,6,6,.95)'; g.beginPath(); g.ellipse(a[0], a[1], w1 * .3, w1 * .78, Math.atan2(uy, ux), 0, TAU); g.fill(); // the open cuff
    g.strokeStyle = 'rgba(255,214,170,.14)'; g.lineWidth = w1 * .05; g.beginPath(); g.ellipse(a[0], a[1], w1 * .3, w1 * .78, Math.atan2(uy, ux), -1.2, 1.2); g.stroke();
  }
  const insL = (W, H, wide, p) => { const z = 1 + .05 * seg(p, .44, .81); return wide ? { cx: W * .35, cy: H * .54, sw: Math.min(W * .48, H * .95) * z, rot: -.03 } : { cx: W * .5, cy: H * .72, sw: W * .94 * z, rot: -.02 }; };
  function drawD(g, W, H, st, p, t, wide) {
    const L = insL(W, H, wide, p), SW = L.sw, SH = SW * SHD, cr = Math.cos(L.rot), sr = Math.sin(L.rot);
    const at = (u, v) => { const x = (u - .5) * SW, y = (v - .5) * SH; return [L.cx + x * cr - y * sr, L.cy + x * sr + y * cr]; };
    const fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 5.3 + 1);
    g.save(); g.translate(L.cx, L.cy); g.rotate(L.rot);
    st.matPat.setTransform(new DOMMatrix().scale(SW / 760 * 1.05)); g.fillStyle = st.matPat; g.fillRect(-W * 1.5, -H * 1.5, W * 3, H * 3);
    g.fillStyle = 'rgba(40,22,12,.38)'; g.fillRect(-W * 1.5, -H * 1.5, W * 3, H * 3);
    const lr = (Rr, n, x0, y0) => { for (let i = 0; i < n; i++) { const w = SW * .2, h = SW * .27, x = x0 + (Rr() - .5) * SW * .12, y = y0 + (Rr() - .5) * SW * .1, r = (Rr() - .5) * 1.4; // the letters, pushed aside
      g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = 'rgba(20,12,6,.4)'; g.fillRect(-w / 2 + 3, -h / 2 + 4, w, h); g.fillStyle = i % 3 ? '#d6c49c' : '#cdb88c'; g.fillRect(-w / 2, -h / 2, w, h);
      g.strokeStyle = 'rgba(40,26,16,.5)'; g.lineWidth = Math.max(.6, SW * .0025); for (let j = 0; j < 7; j++) { g.beginPath(); for (let k2 = 0; k2 <= 10; k2++) { const xx = w * (.38 - k2 * .076), yy = -h * .34 + j * h * .1 - Math.abs(Math.sin(k2 * 1.9 + j + i)) * h * .02; k2 ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
      g.fillStyle = '#6e1f18'; g.beginPath(); g.arc(-w * .25, h * .38, SW * .012, 0, TAU); g.fill(); g.restore(); } };
    lr(rng(51), 7, -SW * .66, SH * .55);
    // the sheet: a soft shadow under it, the paper, the words
    g.fillStyle = 'rgba(30,18,8,.55)'; g.filter = `blur(${(SW * .012).toFixed(1)}px)`; g.fillRect(-SW / 2 - SW * .016, -SH / 2 + SW * .014, SW, SH); g.filter = 'none';
    g.drawImage(st.tex, -SW / 2, -SH / 2, SW, SH);
    // the lamp at the top left: a clay lamp from above, its spout toward the sheet
    const la = -.35;
    { const r = SW * .05; g.save(); g.translate((-.62) * SW, (.1 - .5) * SH); g.rotate(la);
      g.fillStyle = 'rgba(10,6,4,.5)'; g.beginPath(); g.ellipse(r * .25, r * .3, r * 1.3, r * 1.0, 0, 0, TAU); g.fill();
      let q = g.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r * 1.25); q.addColorStop(0, '#c08a58'); q.addColorStop(.7, '#8a5a34'); q.addColorStop(1, '#5a3820'); g.fillStyle = q;
      g.beginPath(); g.arc(0, 0, r, .32, TAU - .32); g.lineTo(r * 1.75, -r * .2); g.arc(r * 1.75, 0, r * .2, -Math.PI / 2, Math.PI / 2); g.lineTo(r * .95, r * .31); g.closePath(); g.fill();
      g.beginPath(); g.ellipse(-r * 1.12, 0, r * .26, r * .18, 0, 0, TAU); g.fill(); // the handle
      g.fillStyle = '#2a180c'; g.beginPath(); g.ellipse(-r * .1, 0, r * .2, r * .13, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(r * 1.75, 0, r * .09, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,226,180,.35)'; g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .93, 3.3, 4.5); g.stroke();
      g.restore(); }
    const sp = at(.28, .86), sk = seg(p, SEAL[1] - .004, SEAL[1] + .004);
    g.restore();
    const fx = L.cx + ((-.62) * SW + Math.cos(la) * SW * .0875) * cr - ((.1 - .5) * SH + Math.sin(la) * SW * .0875) * sr, fy = L.cy + ((-.62) * SW + Math.cos(la) * SW * .0875) * sr + ((.1 - .5) * SH + Math.sin(la) * SW * .0875) * cr;
    // the seal, once pressed: red clay, a ring, worn marks
    if (sk > 0) {
      const r = SW * .05 * (1 + (1 - sk) * .15);
      g.save(); g.translate(sp[0], sp[1]); g.rotate(L.rot + .3);
      g.fillStyle = 'rgba(30,10,6,.4)'; g.beginPath(); g.ellipse(r * .12, r * .14, r * 1.08, r, 0, 0, TAU); g.fill();
      const q = g.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r * 1.05); q.addColorStop(0, '#b0503a'); q.addColorStop(1, '#6a1f16'); g.fillStyle = q;
      g.beginPath(); for (let i = 0; i <= 18; i++) { const an = i / 18 * TAU, rr = r * (1 + Math.sin(i * 2.7) * .06); i ? g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : g.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath(); g.fill();
      g.strokeStyle = 'rgba(60,14,10,.7)'; g.lineWidth = r * .07; g.beginPath(); g.arc(0, 0, r * .66, 0, TAU); g.stroke();
      g.lineWidth = r * .06; g.beginPath(); for (let i = 0; i < 5; i++) { const y = -r * .3 + i * r * .15; g.moveTo(-r * .4 + Math.sin(i) * r * .05, y); g.quadraticCurveTo(0, y - r * .08 * (i % 2 ? 1 : -1), r * .4, y); } g.stroke();
      g.strokeStyle = 'rgba(255,200,170,.25)'; g.lineWidth = r * .05; g.beginPath(); g.arc(0, 0, r * .9, 3.6, 4.9); g.stroke();
      g.restore();
    }
    // the scribe's sleeve from below (he sits facing the words, as we do), the reed pen out of its open end; it lifts away when the terms are done
    const fsPx = (st.fsU || .056) * SW, out = smooth(seg(p, TS(4)[1] + .006, TS(4)[1] + .022));
    if (st.pen && out < 1) {
      const tip0 = at(st.pen[0], st.pen[1]), tip = [mix(tip0[0], tip0[0] + SW * .35, out), mix(tip0[1], H + SW * .3, out)];
      const cuff = [tip[0] + fsPx * 1.25, tip[1] + fsPx * 2.1], sh = [cuff[0] + SW * .3, Math.max(H, cuff[1]) + SW * .2];
      g.save(); g.translate(-SW * .03, SW * .035); g.filter = `blur(${(SW * .012).toFixed(1)}px)`; g.globalAlpha = .45; cloakArm(g, sh[0], sh[1], cuff[0], cuff[1], SW * .065, SW * .075, '#000', '#000', .4); g.restore();
      g.lineCap = 'round'; g.strokeStyle = '#8c6a3a'; g.lineWidth = fsPx * .17; g.beginPath(); g.moveTo(cuff[0], cuff[1]); g.lineTo(tip[0], tip[1]); g.stroke();
      g.strokeStyle = '#b39260'; g.lineWidth = fsPx * .05; g.beginPath(); g.moveTo(cuff[0] - fsPx * .05, cuff[1] - fsPx * .05); g.lineTo(mix(cuff[0], tip[0], .8), mix(cuff[1], tip[1], .8) - fsPx * .03); g.stroke();
      g.fillStyle = '#1c120a'; g.beginPath(); g.arc(tip[0], tip[1], fsPx * .07, 0, TAU); g.fill(); g.lineCap = 'butt';
      cloakArm(g, sh[0], sh[1], cuff[0], cuff[1], SW * .065, SW * .075, '#1e1a1c', '#6a5a50', .4);
    }
    // the second sleeve from the left: in with the seal, pressed, away
    const inK = smooth(seg(p, SEAL[0], SEAL[1])), outK = smooth(seg(p, SEAL[2], SEAL[3]));
    if (inK > 0 && outK < 1) {
      const from = [-SW * .3, sp[1] + SW * .1], tgt = [sp[0] - SW * .045, sp[1] + SW * .02], cuff = outK > 0 ? lerp2(tgt, from, outK) : lerp2(from, tgt, inK), shd = [Math.min(0, cuff[0]) - SW * .32, cuff[1] + SW * .12];
      g.save(); g.translate(-SW * .03, SW * .035); g.filter = `blur(${(SW * .012).toFixed(1)}px)`; g.globalAlpha = .45 * (1 - outK); cloakArm(g, shd[0], shd[1], cuff[0], cuff[1], SW * .07, SW * .085, '#000', '#000', .3); g.restore();
      cloakArm(g, shd[0], shd[1], cuff[0], cuff[1], SW * .07, SW * .085, '#141012', '#4a3a36', .3);
    }
    // the light: dark everywhere the lamp does not reach
    g.globalCompositeOperation = 'multiply';
    let q = g.createRadialGradient(fx, fy, SW * .05, fx, fy, SW * 1.3 * (.96 + .04 * fl));
    q.addColorStop(0, 'rgb(255,236,200)'); q.addColorStop(.35, 'rgb(222,174,124)'); q.addColorStop(.75, 'rgb(92,64,52)'); q.addColorStop(1, 'rgb(24,20,26)');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    q = g.createRadialGradient(fx, fy, 0, fx, fy, SW * .45); q.addColorStop(0, rgb([255, 190, 110], .32 * fl)); q.addColorStop(1, rgb([255, 190, 110], 0)); g.fillStyle = q; g.fillRect(fx - SW * .45, fy - SW * .45, SW * .9, SW * .9);
    const r = SW * .026 * fl; g.drawImage(FIRE, fx - r, fy - r * 1.4, r * 2, r * 2.6);
    g.globalCompositeOperation = 'source-over';
  }

  // ---------- K: the parable (objects only): dawn on still water, the holed boat, the wall set straight ----------
  function hull(g, bx, wy, L, wood, edge) { // a sea boat in profile, prow to the right, up-swept at both ends
    g.beginPath(); g.moveTo(bx - L * .5, wy - L * .17); g.quadraticCurveTo(bx - L * .1, wy - L * .1, bx + L * .38, wy - L * .13); g.quadraticCurveTo(bx + L * .5, wy - L * .15, bx + L * .58, wy - L * .27);
    g.lineTo(bx + L * .6, wy - L * .25); g.quadraticCurveTo(bx + L * .5, wy + L * .02, bx + L * .2, wy + L * .055); g.quadraticCurveTo(bx - L * .2, wy + L * .07, bx - L * .42, wy + L * .02); g.quadraticCurveTo(bx - L * .5, wy - L * .04, bx - L * .53, wy - L * .2); g.closePath();
    g.fillStyle = wood; g.fill();
    if (edge) { g.strokeStyle = edge; g.lineWidth = Math.max(1, L * .008); g.beginPath(); g.moveTo(bx - L * .5, wy - L * .17); g.quadraticCurveTo(bx - L * .1, wy - L * .1, bx + L * .38, wy - L * .13); g.quadraticCurveTo(bx + L * .5, wy - L * .15, bx + L * .58, wy - L * .27); g.stroke(); }
  }
  function drawK(g, W, H, st, p, t, wide) {
    const HY = H * (wide ? .55 : .6), pan = smooth(seg(p, .77, .97)), ox = mix(-W * .1, 0, pan);
    const el = mix(-.03, .05, smooth(seg(p, .78, .99))), k = c01((el + .03) / .08);
    const sx = W * (wide ? .55 : .8), sy = HY - el * H;
    const top = mixc([12, 20, 44], [36, 62, 108], k), mid = mixc([56, 58, 96], [128, 136, 166], k), low = mixc([190, 116, 112], [232, 182, 148], k), hor = mixc([246, 168, 112], [255, 222, 170], k);
    let q = g.createLinearGradient(0, 0, 0, HY);
    q.addColorStop(0, rgb(top)); q.addColorStop(.5, rgb(mid)); q.addColorStop(.85, rgb(low)); q.addColorStop(1, rgb(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, HY + 1);
    for (const s of STARS) { const a = s.a * (1 - k) * .8 * c01(1 - s.y * 1.6); if (a < .02) continue; g.fillStyle = `rgba(230,234,240,${a.toFixed(3)})`; g.beginPath(); g.arc(s.x * W, s.y * HY * .6, s.r * .8, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'lighter';
    q = g.createRadialGradient(sx, sy, 0, sx, sy, W * .6); q.addColorStop(0, rgb([255, 214, 160], .55)); q.addColorStop(.06, rgb([255, 200, 140], .35)); q.addColorStop(.2, rgb([255, 180, 130], .14)); q.addColorStop(1, rgb([255, 180, 130], 0));
    g.fillStyle = q; g.fillRect(0, 0, W, HY + 1);
    g.globalCompositeOperation = 'source-over';
    for (const c of CLOUDS) { const cx = c.x * W, cy = HY * (.9 - c.y * .9), near = Math.exp(-Math.abs(cx - sx) / (W * .35)), col = mixc(mixc([120, 90, 120], [250, 190, 150], k * .6 + near * .4), [255, 236, 206], near * k * .5);
      g.save(); g.translate(cx, cy); g.scale(c.rx * W, c.ry * H * .8); q = g.createRadialGradient(0, .3, 0, 0, 0, 1); q.addColorStop(0, rgb(col, c.a)); q.addColorStop(1, rgb(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); }
    // the sun coming up out of the water
    { const r = Math.max(8, H * .028); g.save(); g.beginPath(); g.rect(0, 0, W, HY); g.clip(); q = g.createRadialGradient(sx, sy, 0, sx, sy, r); q.addColorStop(0, '#fff8e6'); q.addColorStop(.8, rgb(mixc([255, 196, 130], [255, 238, 205], k))); q.addColorStop(1, 'rgba(255,220,170,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(sx, sy, r, 0, TAU); g.fill(); g.restore(); g.globalCompositeOperation = 'source-over'; }
    // a far low shore in the haze
    const fx0 = ox * .25;
    g.fillStyle = rgb(mixc(mixc([60, 56, 84], [140, 130, 150], k), hor, .25));
    g.beginPath(); g.moveTo(0, HY + 1); for (let x = 0; x <= W; x += W / 40) { const u = (x - fx0) / W; g.lineTo(x, HY - H * (.006 + .01 * Math.max(0, Math.sin(u * 7.3 + 1)) + .006 * Math.sin(u * 23))); } g.lineTo(W, HY + 1); g.closePath(); g.fill();
    // still water: the sky turned over, the sun's road, a few slow ripples
    q = g.createLinearGradient(0, HY, 0, H); q.addColorStop(0, rgb(mixc(hor, low, .4))); q.addColorStop(.12, rgb(mixc(low, mid, .5))); q.addColorStop(.5, rgb(mixc(mid, top, .5))); q.addColorStop(1, rgb(mixc(top, [6, 10, 22], .5)));
    g.fillStyle = q; g.fillRect(0, HY, W, H - HY);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 70; i++) { const u = i / 70, y = HY + 2 + u ** 1.7 * (H - HY), w = (4 + u * 70) * (.5 + .5 * Math.sin(i * 7.7 + t * 1.3)), x = sx + Math.sin(i * 3.1) * u * W * .05, a = (.5 - u * .35) * (.5 + .5 * k) * (.6 + .4 * Math.sin(t * 2.1 + i));
      g.fillStyle = rgb([255, 220, 170], Math.max(0, a)); g.fillRect(x - w / 2, y, w, 1 + u * 2); }
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = rgb(mixc(low, [255, 255, 255], .2), .12); g.lineWidth = 1;
    for (let i = 0; i < 14; i++) { const y = HY + (i / 14) ** 1.6 * (H - HY) + 3, x0 = ((i * 0.37 + t * .01) % 1) * W; g.beginPath(); g.moveTo(x0 - W * .2, y); g.lineTo(x0 + W * .2, y); g.stroke(); }
    // a haze lying on the water at the horizon
    q = g.createLinearGradient(0, HY - H * .05, 0, HY + H * .06); q.addColorStop(0, rgb(hor, 0)); q.addColorStop(.5, rgb(mixc(hor, [255, 255, 255], .2), .28)); q.addColorStop(1, rgb(hor, 0));
    g.fillStyle = q; g.fillRect(0, HY - H * .05, W, H * .11);
    // the boat, moored, a hole broken in its plank; its image in the water under it
    const L = wide ? Math.min(W * .26, H * .46) : W * .5, bx = (wide ? W * .4 : W * .5) + ox, wy = HY + (wide ? H * .19 : H * .16), bob = Math.sin(t * .8) * L * .004;
    g.save(); g.translate(0, 2 * wy); g.scale(1, -1); g.globalAlpha = .42; hull(g, bx, wy + bob, L, rgb(mixc([30, 22, 24], mid, .25))); g.globalAlpha = 1; g.restore();
    g.fillStyle = rgb(mixc(mid, [255, 220, 170], .25), .2); for (let i = 0; i < 6; i++) g.fillRect(bx - L * (.45 - i * .02) + Math.sin(t * .7 + i) * 2, wy + L * (.03 + i * .03), L * (.9 - i * .05), 1);
    // the mast and the furled sail on its yard
    g.strokeStyle = '#1d1512'; g.lineWidth = Math.max(1.5, L * .012); g.beginPath(); g.moveTo(bx - L * .02, wy - L * .1 + bob); g.lineTo(bx - L * .05, wy - L * .78 + bob); g.stroke();
    g.lineWidth = Math.max(1, L * .008); g.beginPath(); g.moveTo(bx - L * .34, wy - L * .52 + bob); g.lineTo(bx + L * .3, wy - L * .7 + bob); g.stroke();
    g.fillStyle = rgb(mixc([120, 104, 92], [210, 190, 160], k)); g.beginPath(); g.moveTo(bx - L * .32, wy - L * .515 + bob); g.quadraticCurveTo(bx, wy - L * .55 + bob, bx + L * .28, wy - L * .685 + bob); g.lineTo(bx + L * .27, wy - L * .66 + bob); g.quadraticCurveTo(bx, wy - L * .51 + bob, bx - L * .32, wy - L * .495 + bob); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(20,14,12,.6)'; g.lineWidth = Math.max(.6, L * .003); [[-.05, -.78, -.45, -.14], [-.05, -.78, .5, -.2]].forEach(([a0, b0, a1, b1]) => { g.beginPath(); g.moveTo(bx + L * a0, wy + L * b0 + bob); g.lineTo(bx + L * a1, wy + L * b1 + bob); g.stroke(); });
    hull(g, bx, wy + bob, L, rgb(mixc([46, 32, 26], [92, 64, 44], k)));
    g.save(); g.clip(); // planks, lit from the sun on the right
    g.strokeStyle = 'rgba(14,8,6,.45)'; g.lineWidth = Math.max(.7, L * .004);
    for (let i = 1; i < 5; i++) { const f = i / 5; g.beginPath(); g.moveTo(bx - L * (.5 - f * .06), wy - L * (.17 - f * .17) + bob); g.quadraticCurveTo(bx - L * .1, wy - L * (.1 - f * .16) + bob, bx + L * (.38 + f * .1), wy - L * (.13 - f * .12) + bob); g.stroke(); }
    q = g.createLinearGradient(bx - L * .5, 0, bx + L * .6, 0); q.addColorStop(0, 'rgba(0,0,0,.28)'); q.addColorStop(1, rgb([255, 200, 140], .14 * k)); g.fillStyle = q;
    g.fillRect(bx - L * .6, wy - L * .3, L * 1.3, L * .4);
    { // the hole: a ragged break along one plank, splintered pale at its edges, the dark of the hull inside
      const hx = bx + L * .06, hy = wy - L * .062 + bob, hw = L * .075, hh = L * .022, R2 = rng(33), top = [], bot = [];
      for (let i = 0; i <= 9; i++) { const u = i / 9, x = hx - hw + u * hw * 2, e = Math.sin(u * Math.PI); top.push([x, hy - hh * e * (.6 + R2() * .8) - (i % 2 ? hh * .5 * e : 0)]); bot.push([x, hy + hh * e * (.5 + R2() * .7) + (i % 3 === 1 ? hh * .45 * e : 0)]); }
      g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); bot.slice().reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath();
      q = g.createLinearGradient(0, hy - hh * 2, 0, hy + hh * 2); q.addColorStop(0, '#040302'); q.addColorStop(1, '#1a100a'); g.fillStyle = q; g.fill();
      g.strokeStyle = rgb(mixc([176, 140, 98], [238, 204, 156], k)); g.lineWidth = Math.max(.8, L * .0035);
      g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
      g.beginPath(); bot.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
      g.fillStyle = rgb(mixc([150, 116, 80], [214, 178, 130], k)); // splinters standing out from the break
      [[2, -1, -.9], [4, -1, -1.3], [6, -1, -.8], [3, 1, 1.0], [6, 1, 1.2], [8, 1, .7]].forEach(([i, sd, len]) => { const [x, y] = (sd < 0 ? top : bot)[i]; g.beginPath(); g.moveTo(x - L * .006, y); g.lineTo(x + L * .006, y); g.lineTo(x + L * .004, y + sd * hh * len * -1.4); g.closePath(); g.fill(); });
    }
    g.restore();
    hull(g, bx, wy + bob, L, 'rgba(0,0,0,0)', rgb([255, 214, 160], .55 * k + .15));
    // its mooring: a rope from the prow to a stake in the shallows
    g.strokeStyle = 'rgba(30,22,18,.85)'; g.lineWidth = Math.max(.8, L * .004); g.beginPath(); g.moveTo(bx + L * .56, wy - L * .24 + bob); g.quadraticCurveTo(bx + L * .68, wy - L * .05, bx + L * .78, wy - L * .12); g.stroke();
    g.fillStyle = '#1d1512'; g.fillRect(bx + L * .77, wy - L * .2, L * .02, L * .24);
    g.fillStyle = rgb(mid, .35); g.fillRect(bx + L * .77, wy + L * .04, L * .02, L * .1);
    // the shore at the left, and the wall on it: leaning, then set straight
    const shX = (wide ? 0 : -W * .06) + ox * 1.15, sw = wide ? W * .19 : W * .36, gy = HY + (wide ? H * .1 : H * .09);
    g.beginPath(); g.moveTo(-10, HY + H * .015); g.quadraticCurveTo(shX + sw * .8, HY + H * .02, shX + sw * 1.25, gy + H * .03); g.quadraticCurveTo(shX + sw * 1.36, gy + H * .12, shX + sw * .85, H); g.lineTo(-10, H); g.closePath();
    q = g.createLinearGradient(0, HY, 0, H); q.addColorStop(0, rgb(mixc([110, 86, 76], [196, 156, 116], k))); q.addColorStop(1, rgb(mixc([40, 32, 36], [86, 66, 52], k))); g.fillStyle = q; g.fill();
    g.save(); g.clip(); q = g.createLinearGradient(shX, 0, shX + sw * 1.4, 0); q.addColorStop(0, 'rgba(10,8,14,.35)'); q.addColorStop(1, rgb([255, 210, 160], .18 * k)); g.fillStyle = q; g.fillRect(0, HY, W, H);
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .18; st.grain = st.grain || g.createPattern(grainTile(), 'repeat'); g.fillStyle = st.grain; g.fillRect(0, HY, W, H - HY); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.restore();
    g.strokeStyle = rgb([255, 236, 210], .25 + .2 * k); g.lineWidth = 1.2; g.beginPath(); g.moveTo(shX + sw * .5, HY + H * .025); g.quadraticCurveTo(shX + sw * 1.05, HY + H * .04, shX + sw * 1.25, gy + H * .03); g.stroke();
    const lean = mix(-.11, 0, ease.io(seg(p, .91, .965))), wx0 = shX - sw * .25, wx1 = shX + sw * 1.0, wh = wide ? H * .16 : H * .12, wb = gy + H * .012, ww = wx1 - wx0, th = wh * .09;
    g.fillStyle = rgb([14, 10, 16], .32 * (.4 + .6 * k)); g.beginPath(); g.moveTo(wx0, wb); g.lineTo(wx1, wb); g.lineTo(wx1 - sw * .55, wb - wh * .16); g.lineTo(wx0 - sw * .5, wb - wh * .14); g.closePath(); g.fill(); // its shadow, long, away from the sun
    g.save(); g.translate(wx0, wb); g.rotate(lean);
    const topY = (x) => -wh * (x < .55 ? 1 - Math.abs(Math.sin(x * 9)) * .015 : x < .74 ? .9 - Math.sin((x - .55) / .19 * Math.PI) * .07 : .94 - (x - .74) * .1);
    g.beginPath(); g.moveTo(0, 0); for (let i = 0; i <= 30; i++) { const x = i / 30; g.lineTo(x * ww, topY(x)); } g.lineTo(ww, 0); g.closePath();
    q = g.createLinearGradient(0, 0, ww, 0); q.addColorStop(0, rgb(mixc([78, 58, 48], [140, 102, 74], k))); q.addColorStop(.7, rgb(mixc([104, 76, 60], [188, 142, 100], k))); q.addColorStop(1, rgb(mixc([122, 90, 70], [214, 166, 116], k))); g.fillStyle = q; g.fill();
    g.save(); g.clip();
    const R3 = rng(91), nc = 13, bwid = ww / 11;
    for (let i = 0; i < nc; i++) { const y0 = -wh * (i + 1) / nc; for (let x = -((i % 2) * bwid * .5); x < ww; x += bwid) { const v = R3(); g.fillStyle = v < .5 ? `rgba(60,36,24,${(.06 + v * .12).toFixed(3)})` : `rgba(255,226,180,${((v - .5) * .12).toFixed(3)})`; g.fillRect(x + 1, y0 + 1, bwid - 2, wh / nc - 2); if (v > .93 && i < 4) { g.fillStyle = 'rgba(30,18,12,.55)'; g.fillRect(x + 1, y0 + 1, bwid - 2, wh / nc - 2); } } }
    g.strokeStyle = 'rgba(48,30,22,.4)'; g.lineWidth = Math.max(.6, wh * .007);
    for (let i = 1; i < nc; i++) { const y = -wh * i / nc; g.beginPath(); g.moveTo(0, y); g.lineTo(ww, y); g.stroke(); }
    for (let i = 0; i < 3; i++) { const x = ww * (.15 + i * .3) + R3() * ww * .1, y = -wh * (.3 + R3() * .4), r = wh * (.12 + R3() * .1); q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(230,200,160,.16)'); q.addColorStop(1, 'rgba(230,200,160,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } // patches of old plaster
    q = g.createLinearGradient(0, -wh, 0, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(20,12,10,.28)'); g.fillStyle = q; g.fillRect(0, -wh, ww, wh);
    g.strokeStyle = rgb([20, 12, 10], .55 * c01(-lean * 9)); g.lineWidth = Math.max(1, wh * .014); g.beginPath(); g.moveTo(ww * .3, 0); g.lineTo(ww * .36, -wh * .3); g.lineTo(ww * .32, -wh * .55); g.lineTo(ww * .4, -wh * .8); g.stroke(); // the crack closes as it stands
    g.restore();
    g.fillStyle = rgb(mixc([140, 108, 84], [236, 196, 146], k)); g.beginPath(); for (let i = 0; i <= 30; i++) { const x = i / 30; g.lineTo(x * ww, topY(x)); } for (let i = 30; i >= 0; i--) { const x = i / 30; g.lineTo(x * ww - th * .6, topY(x) - th); } g.closePath(); g.fill(); // its top, catching the low sun
    g.restore();
    g.strokeStyle = rgb([40, 28, 22], .5); g.lineWidth = 1; g.beginPath(); g.moveTo(wx0 - 2, wb + 1); g.lineTo(wx1 + 2, wb + 1); g.stroke();
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; st.grain = st.grain || g.createPattern(grainTile(), 'repeat'); g.fillStyle = st.grain; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(W * .45, H * .55, Math.min(W, H) * .35, W * .45, H * .55, Math.hypot(W, H) * .65); q.addColorStop(0, 'rgba(4,6,14,0)'); q.addColorStop(1, 'rgba(4,6,14,.45)');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }

  const SHOTS = [{ k: 0, a: -.06, b: .485 }, { k: 1, a: .455, b: .805 }, { k: 2, a: .775, b: 1.06 }];
  S.hudna = {
    init(el, st) {
      st.cv = el.querySelector('.cv'); st.c = st.cv.getContext('2d');
      st.rf = mk(1, 1); st.rg = st.rf.getContext('2d');
      st.tex = mk(1, 1); st.tg = st.tex.getContext('2d');
      const r = rng(707); st.parch = parchment(r); st.matPat = st.c.createPattern(matTile(r), 'repeat');
      if (document.fonts && document.fonts.load) document.fonts.load(`40px ${FONT.naskh}`).catch(() => {});
    },
    frame(p, t, el, st) {
      const cv = st.cv; fit(cv);
      const W = cv.clientWidth, H = cv.clientHeight; if (W < 2 || H < 2) return;
      if (!FIRE) {
        FIRE = blob(64, [[0, 'rgba(255,248,220,1)'], [.18, 'rgba(255,214,140,.95)'], [.45, 'rgba(255,140,60,.45)'], [1, 'rgba(255,110,40,0)']]);
        HALO = blob(64, [[0, 'rgba(255,170,90,.6)'], [.5, 'rgba(255,140,70,.18)'], [1, 'rgba(255,140,70,0)']]);
        SMOKE = blob(64, [[0, 'rgba(110,100,108,.9)'], [.6, 'rgba(110,100,108,.35)'], [1, 'rgba(110,100,108,0)']]);
        SMOKEW = blob(64, [[0, 'rgba(210,120,70,.9)'], [.6, 'rgba(180,100,70,.35)'], [1, 'rgba(180,100,70,0)']]);
      }
      const d = st.dpr = cv.width / W, wide = W > 640;
      // the sheet's texture at the insert's size, repainted only while the words change
      const TW = Math.max(400, Math.min(2000, Math.round(insL(W, H, wide, 0).sw * 1.05 * d))), TH = Math.round(TW * SHD);
      if (st.tex.width !== TW || st.tex.height !== TH) { st.tex.width = TW; st.tex.height = TH; st.texKey = ''; }
      const pk = Math.min(.68, Math.max(.44, p)), key = `${pk}|${document.fonts ? document.fonts.check(`40px ${FONT.naskh}`) : 1}|${!!window.EN?.on}`;
      if (st.texKey !== key) { paintSheet(st, pk); st.texKey = key; }
      // which shot, and a fade through dark across each overlap
      let i = SHOTS.findIndex((sh) => p < sh.b); if (i < 0) i = SHOTS.length - 1;
      let dark = 0;
      if (i < SHOTS.length - 1 && p > SHOTS[i + 1].a) { const x = seg(p, SHOTS[i + 1].a, SHOTS[i].b); if (x >= .5) i++; dark = Math.sin(x * Math.PI) ** .6; }
      const g = st.c; g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
      [drawW, drawD, drawK][SHOTS[i].k](g, W, H, st, p, t, wide);
      if (dark > .002) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,6,12,${dark.toFixed(3)})`; g.fillRect(0, 0, cv.width, cv.height); }
    },
  };
})();
