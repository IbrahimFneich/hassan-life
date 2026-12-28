// minbar — «خطبته صبيحة تلك الليلة» (al-Irshad 2:7–8, from the report of Abu Mikhnaf). The Great Mosque of Kufa from
// the night Amir al-Mu'minin died to the morning after (21 Ramadan 40). The hall, its columns, the qibla wall and the
// mihrab are Ali Life's `kufa` scene (same world in metres: x right, y up, z toward the qibla; a zero-pitch camera with
// a shift lens). Added here: a wooden minbar just to the right of the mihrab, a door in the qibla wall to its left, the
// people of Kufa as faceless shapes seen from behind, the morning sun coming in from the courtyard in shafts, and an
// insert of a small heap of silver coins. Al-Hasan is drawn only by Holy.draw (who 'hasan', the straight sword).
// Everything follows from p; t moves only the lamp's flame, the dust and the glints.
//   −.05–.12  night: the empty mihrab, one lamp lit before it, the hall dark
//   .12–.27   the sky pales; the camera draws back down the hall; the people come in and sit, front rows first
//   .245–.335 the door in the qibla wall opens; he comes out, walks past the mihrab, climbs the minbar and stands
//   .345–.6   the sermon; the camera closes on the minbar over the heads of the people
//   .585–.76  insert: a small heap of silver coins on a cloth, in a shaft of morning light
//   .76–.9    back in the hall: the people bow, a wave from the front rows to the back
//   .9–1.05   the camera draws back into the courtyard: the morning sun in the hall, the people still bowed
(() => {
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const tone = (x) => 255 * (1 - Math.exp(-1.1 * x));
  const spline = (K, p) => { // Catmull-Rom through keys [p, ...values]
    const n = K.length;
    if (p <= K[0][0]) return K[0].slice(1);
    if (p >= K[n - 1][0]) return K[n - 1].slice(1);
    let i = 0;
    while (p > K[i + 1][0]) i++;
    const u = (p - K[i][0]) / (K[i + 1][0] - K[i][0]);
    const A = K[Math.max(0, i - 1)], B = K[i], C = K[i + 1], D = K[Math.min(n - 1, i + 2)];
    return B.slice(1).map((_, j) => { const p0 = A[j + 1], p1 = B[j + 1], p2 = C[j + 1], p3 = D[j + 1]; return .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u); });
  };
  const sprite = (stops, n = 128) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = n;
    const g = cv.getContext('2d'), gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, n, n);
    return cv;
  };
  const path = (pts) => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; };
  const walkS = (P, s) => {
    s = Math.max(0, Math.min(P.len, s));
    let i = 1;
    while (i < P.pts.length - 1 && P.cum[i] < s) i++;
    const a = P.pts[i - 1], b = P.pts[i], k = c01((s - P.cum[i - 1]) / ((P.cum[i] - P.cum[i - 1]) || 1));
    return [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  };

  // ---------- the mosque (Ali Life's kufa) ----------
  const WX = 54.8, ZN = .2, ZQ = 109.8, ZH = 78, WALL = 8, CEIL = 7.2, COLH = 6.3, CR = .3;
  const ROWS = [103.5, 97.5, 91.5, 85.5, 79.5]; // far to near
  const COLX = []; for (let i = 0; i < 9; i++) COLX.push(-3 - 6 * i, 3 + 6 * i);
  const BAYS = []; { const xs = [...COLX].sort((a, b) => a - b); for (let i = 0; i < xs.length - 1; i++) BAYS.push([xs[i] + CR, xs[i + 1] - CR]); }
  const LAMPS = []; [106.5, 94.5, 82.5].forEach((z) => [0, -12, 12, -24, 24, -36, 36].forEach((x) => { const lit = z > 100 && !x; LAMPS.push({ x, z, y: lit ? 3.3 : 4.6, lit }); }));
  const NICHE = { w: 1.15, spring: 2.7 };
  // ---------- added: the door, the minbar, his way (invented: the door, the minbar's design and its place) ----------
  const DOOR = { x: -5.2, hw: .62, h: 2.45 };
  const MB = { x0: 1.5, x1: 2.5, xm: 2, zf: 105.25, z1: 105.6, run: .7, rise: .31, n: 5 };
  const MB_TOP = MB.rise * MB.n, MB_ZT = MB.z1 + (MB.n - 1) * MB.run; // the platform: 1.55 m up, from z 108.4 to the wall
  const HZS = 108.85; // where he stands
  const WALK = path([[DOOR.x, ZQ - .25], [DOOR.x, 108.4], [-2.6, 107.6], [-.2, 107.3], [1.3, 106.3], [MB.xm, 104.85]]);
  const stepY = (z) => { if (z < MB.z1) return 0; if (z >= MB_ZT) return MB_TOP; const u = (z - MB.z1) / MB.run + 1, i = Math.floor(u); return MB.rise * (i + smooth(c01((u - i - .5) / .5))); };
  const PANEL = [[MB.zf, 0], [ZQ, 0], [ZQ, 3.05], [MB_ZT + .3, 3.05], [MB_ZT + .3, MB_TOP + .95], [MB.z1, .95 + MB.rise * .6], [MB.zf, .95]];
  // the morning sun: from behind the camera and to the left (the east), low, into the hall through its open front
  const SUN = (() => { const v = [.5, -.21, .84], l = Math.hypot(...v); return v.map((a) => a / l); })();
  const TT = COLH / -SUN[1];
  // camera keys [p, x, height, z, ground z on row ys, ys, focal, target x, its screen x]
  const CAM_D = [
    [-.05, 0, 1.8, 97.4, ZQ, .75, 1.18, .4, .4], [.1, 0, 1.8, 99, ZQ, .75, 1.22, .4, .4],
    [.19, 0, 3.2, 88.2, 108.5, .68, 1.06, .5, .4], [.26, 0, 3, 88, 108, .68, 1.08, .5, .4],
    [.33, 0, 2.4, 94.2, 108.6, .71, 1.2, 0, .4], [.46, 0, 2.3, 94.4, 108.9, .72, 1.28, 1.6, .38],
    [.6, .1, 2.2, 96, 108.9, .72, 1.34, 1.8, .38], [.76, 0, 3, 88.6, 107, .67, 1.12, 1, .4],
    [.88, 0, 3.3, 87.8, 106, .65, 1.1, 1, .4], [.96, 0, 3.4, 68, 104, .6, 1.06, 1, .41],
    [1.05, 0, 3.6, 58, 104, .6, 1.04, 1, .41],
  ];
  const CAM_M = [
    [-.05, 0, 1.8, 98, ZQ, .8, 1.05, .5, .5], [.1, 0, 1.8, 99.4, ZQ, .8, 1.08, .5, .5],
    [.19, 0, 3.2, 88.6, 108.5, .77, .98, .5, .5], [.26, 0, 3, 88.4, 108, .77, 1, .5, .5],
    [.33, 0, 2.4, 94.6, 108.6, .78, 1.08, 0, .5], [.46, .2, 2.3, 95, 108.9, .79, 1.14, 1.6, .5],
    [.6, .3, 2.2, 96.4, 108.9, .79, 1.18, 1.8, .5], [.76, 0, 3, 89, 107, .76, 1, 1, .5],
    [.88, 0, 3.3, 88.2, 106, .75, .96, 1, .5], [.96, 0, 3.4, 70, 104, .7, .92, 1, .5],
    [1.05, 0, 3.6, 61, 104, .7, .9, 1, .5],
  ];
  // ambient per face: night, dawn, morning (top, front = faces looking back at the courtyard, east = normal −x, west = +x)
  const AMB = {
    top: [[.2, .24, .46], [.5, .5, .62], [.95, .9, .86]], front: [[.06, .075, .14], [.36, .34, .42], [.78, .7, .64]],
    east: [[.07, .085, .15], [.9, .64, .48], [1.25, .98, .74]], west: [[.05, .06, .12], [.24, .26, .36], [.52, .52, .58]],
  };
  // the people's cloaks (albedo) and head cloths (invented)
  const CLOAKS = [[.3, .24, .2], [.24, .22, .22], [.36, .29, .22], [.2, .2, .24], [.42, .35, .27], [.5, .44, .36], [.28, .2, .16], [.16, .15, .16], [.34, .3, .3], [.4, .27, .2]];
  const HEADS = [[.8, .76, .68], [.3, .26, .22], [.22, .2, .2], [.42, .36, .3], [.84, .82, .78], [.26, .22, .2], [.62, .56, .46]];

  // one of the people seen from behind (u across, v up, metres): q 1 standing → 0 seated; k 0 → 1 bowed; returns the
  // head centre's height. The head is drawn first so the shoulders close over it as he bows.
  function backShape(pa, bx, by, s, q, k, w, step) {
    const sh = mix(mix(.58, .44, k), 1.42, q), bw = mix(.38, .27, q) * w, sw = mix(.22 + .03 * k, .21, q) * w, nk = .07 * w;
    const X = (u) => bx + u * s, Y = (v) => by - v * s, top = sh + .06 + k * .06;
    pa.moveTo(X(-bw + step * .05), Y(0));
    pa.bezierCurveTo(X(-bw * 1.05), Y(sh * .45), X(-sw * 1.14), Y(sh - .22), X(-sw), Y(sh - .02));
    pa.quadraticCurveTo(X(-sw * .8), Y(top - .02), X(-nk), Y(top));
    pa.lineTo(X(nk), Y(top));
    pa.quadraticCurveTo(X(sw * .8), Y(top - .02), X(sw), Y(sh - .02));
    pa.bezierCurveTo(X(sw * 1.14), Y(sh - .22), X(bw * 1.05), Y(sh * .45), X(bw + step * .05), Y(0));
    pa.closePath();
    return mix(mix(.75, .45, k), 1.6, q);
  }

  // ---------- the insert: a small heap of silver coins on a palm-leaf mat, in a
  // shaft of morning light (invented: the mat, 240 coins in the heap and 7 loose; no image on the coins) ----
  function paintCoins(W, H, wide) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), R = rng(700), u = Math.min(W * (wide ? .5 : .95), H * .85);
    const cx = W * (wide ? .38 : .5), cy = H * (wide ? .64 : .72);
    // the shaft: a band from the upper left through the heap; light(x, y) 0..1
    const ang = Math.atan2(1, .62), nx = -Math.sin(ang), ny = Math.cos(ang), bw = u * .3;
    const light = (x, y) => { const d = (x - cx) * nx + (y - cy) * ny; return Math.exp(-(d * d) / (2 * bw * bw * .35)); };
    // the mat: woven palm leaf, warm brown, darker away from the light
    let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0b0807'); q.addColorStop(.45, '#16100c'); q.addColorStop(1, '#1d140d');
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .5; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, H * .3, W, H); g.restore();
    q = g.createLinearGradient(0, H * .28, 0, H * .48); q.addColorStop(0, '#0b0807'); q.addColorStop(1, 'rgba(11,8,7,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H * .48);
    // the light on the mat
    g.save(); g.globalCompositeOperation = 'lighter';
    g.translate(cx, cy); g.rotate(ang - Math.PI / 2);
    q = g.createLinearGradient(-bw, 0, bw, 0); q.addColorStop(0, 'rgba(255,196,130,0)'); q.addColorStop(.5, 'rgba(255,196,130,.2)'); q.addColorStop(1, 'rgba(255,196,130,0)');
    g.fillStyle = q; g.fillRect(-bw, -u * 1.6, bw * 2, u * 3);
    g.restore();
    // the heap's shadow, thrown away from the light
    g.save(); g.translate(cx + u * .06, cy + u * .035); g.scale(1, .34);
    q = g.createRadialGradient(0, 0, 0, 0, 0, u * .26); q.addColorStop(0, 'rgba(6,3,2,.8)'); q.addColorStop(.6, 'rgba(6,3,2,.35)'); q.addColorStop(1, 'rgba(6,3,2,0)');
    g.fillStyle = q; g.beginPath(); g.arc(0, 0, u * .26, 0, TAU); g.fill(); g.restore();
    // the coins: thin broad silver discs, a double border and a ring of marks; lit by the shaft, dark grey outside it
    const rc = u * .025, Rm = u * .19, Hm = u * .07, list = [];
    for (let i = 0; i < 240; i++) {
      const a = R() * TAU, rr = Math.sqrt(R()) * Rm, f = rr / Rm, hgt = Hm * (1 - f * f) * (.6 + .4 * R());
      list.push({ x: cx + Math.cos(a) * rr * 1.15 - u * .02, yb: cy + Math.sin(a) * rr * .36, h: hgt, sq: R() < .3 ? .5 + R() * .35 : .3 + R() * .12, rot: (R() - .5) * 1.1, r: rc * (.88 + R() * .24), tn: R() });
    }
    for (let i = 0; i < 7; i++) { const a = -.6 + R() * 1.6, rr = Rm * (1.2 + R() * .6); list.push({ x: cx + Math.cos(a) * rr * 1.3, yb: cy + Math.sin(a) * rr * .45, h: 0, sq: .3 + R() * .06, rot: (R() - .5) * .5, r: rc * (.9 + R() * .2), tn: R() }); }
    list.sort((A, B) => (A.h + (A.yb - cy) * .6) - (B.h + (B.yb - cy) * .6));
    for (const o of list) {
      const x = o.x, y = o.yb - o.h, rx = o.r, ry = o.r * o.sq, tk = o.r * (o.h ? .08 : .04), L = .22 + .78 * light(x, y);
      const hi = mixc([62, 62, 66], mixc([236, 228, 212], [198, 188, 170], o.tn * .7), L), lo = mixc([18, 18, 22], [92, 86, 78], L);
      g.save(); g.translate(x, y); g.rotate(o.rot);
      g.fillStyle = 'rgba(6,3,2,.4)'; g.beginPath(); g.ellipse(rx * .1, ry * .45 + tk, rx, ry, 0, 0, TAU); g.fill();
      g.fillStyle = rgb(mixc(lo, [0, 0, 0], .2)); g.beginPath(); g.ellipse(0, tk, rx, ry, 0, 0, TAU); g.fill(); // the edge
      q = g.createLinearGradient(-rx, -ry * 1.4, rx, ry * 1.4); const b0 = .3 + .3 * o.tn;
      q.addColorStop(0, rgb(mixc(hi, lo, .55))); q.addColorStop(b0, rgb(hi)); q.addColorStop(Math.min(1, b0 + .18), rgb(mixc(hi, lo, .45))); q.addColorStop(1, rgb(lo));
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(14,12,10,.55)'; g.lineWidth = Math.max(.7, rx * .05); g.stroke();
      g.strokeStyle = rgb(mixc(lo, [0, 0, 0], .3), .6); g.lineWidth = Math.max(.6, rx * .04);
      g.beginPath(); g.ellipse(0, 0, rx * .84, ry * .84, 0, 0, TAU); g.stroke();
      if (rx > 7) {
        g.beginPath(); g.ellipse(0, 0, rx * .74, ry * .74, 0, 0, TAU); g.stroke();
        g.lineWidth = Math.max(.5, rx * .03); g.beginPath(); for (let j = 0; j < 20; j++) { const aa = j / 20 * TAU + o.tn * 3; g.moveTo(Math.cos(aa) * rx * .55, Math.sin(aa) * ry * .55); g.lineTo(Math.cos(aa + .12) * rx * .62, Math.sin(aa + .12) * ry * .62); } g.stroke();
      }
      g.strokeStyle = `rgba(255,248,232,${(.65 * L).toFixed(3)})`; g.lineWidth = Math.max(.6, rx * .05); g.beginPath(); g.ellipse(0, 0, rx * .96, ry * .96, 0, Math.PI * 1.05, Math.PI * 1.55); g.stroke();
      g.restore();
    }
    return { cv, cx, cy, u, glints: list.filter((o) => o.h > Hm * .4 && light(o.x, o.yb - o.h) > .5).slice(-10) };
  }

  S.minbar = {
    init(el, st) {
      st.cv = el.querySelector('.cv');
      st.ctx = st.cv.getContext('2d');
      st.glow = sprite([[0, 'rgba(255,255,255,1)'], [.18, 'rgba(255,255,255,.55)'], [.45, 'rgba(255,255,255,.16)'], [1, 'rgba(255,255,255,0)']]);
      st.fire = sprite([[0, 'rgba(255,214,150,1)'], [.25, 'rgba(255,150,60,.5)'], [.6, 'rgba(220,90,30,.12)'], [1, 'rgba(200,70,20,0)']]);
      st.pale = sprite([[0, 'rgba(255,246,222,1)'], [.2, 'rgba(255,236,196,.5)'], [.55, 'rgba(240,214,160,.12)'], [1, 'rgba(240,214,160,0)']]);
      st.dust = sprite([[0, 'rgba(255,226,180,.9)'], [.5, 'rgba(255,214,160,.3)'], [1, 'rgba(255,214,160,0)']], 64);
      st.ao = document.createElement('canvas'); st.ao.width = 2; st.ao.height = 64;
      { const g = st.ao.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.85)'); g.fillStyle = gr; g.fillRect(0, 0, 2, 64); }
      const r = rng(4140);
      st.noise = document.createElement('canvas'); st.noise.width = st.noise.height = 160;
      { const ng = st.noise.getContext('2d'), id = ng.createImageData(160, 160); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 18; } ng.putImageData(id, 0, 0); }
      // the people (invented count: 1,204 in the hall and 469 in the courtyard): each walks in from the side and
      // behind, sits facing the qibla; front rows come first and bow first
      st.crowd = [];
      const add = (x, z) => {
        const rank = c01((104.6 - z) / 42);
        st.crowd.push({
          x, z, hs: .93 + r() * .14, w: .88 + r() * .24, alb: ((vk) => CLOAKS[(r() * CLOAKS.length) | 0].map((v) => v * vk))(.72 + .5 * r()), head: HEADS[(r() * HEADS.length) | 0],
          a: .125 + .12 * rank + .025 * r(), sx: x + (x < MB.xm ? -1 : 1) * (3 + r() * 7), sz: z - 2.5 - r() * 5,
          b: .795 + .07 * rank + .012 * r(), ph: r() * 9,
        });
      };
      for (let z = 104.55; z > 79; z -= 1.2) for (let x = -24; x <= 24; x += .8) {
        const xj = x + (r() - .5) * .28, zj = z + (r() - .5) * .22;
        if (ROWS.some((rz) => Math.abs(rz - zj) < .62) && COLX.some((cx) => Math.abs(cx - xj) < .62)) continue;
        if (zj > 103.9 && xj > 1 && xj < 3) continue; // the foot of the minbar stays clear
        if (r() < .05) continue;
        add(xj, zj);
      }
      for (let z = 76.8; z > 60; z -= 1.2) for (let x = -24; x <= 24; x += .8) { if (r() < (76.8 - z) / 17) continue; add(x + (r() - .5) * .28, z + (r() - .5) * .22); }
      st.crowd.sort((a, b) => b.z - a.z);
      st.motes = Array.from({ length: 90 }, () => [r(), r(), r(), r() * 9]);
      st.clouds = Array.from({ length: 9 }, () => ({ x: r() * 1.1 - .05, y: .12 + r() * .5, rx: .1 + r() * .2, ry: .012 + r() * .02, a: .3 + r() * .4 }));
    },

    frame(p, t, el, st) {
      fit(st.cv);
      const c = st.ctx, W = st.cv.width, H = st.cv.height, W2 = W / 2, dpr = W / Math.max(1, st.cv.clientWidth);
      if (W < 4 || H < 4) return;
      const wide = st.cv.clientWidth >= 820, port = H > W * 1.1;
      const pc = Math.min(1.05, Math.max(-.05, p));
      const [cx, cy, cz, tz, ys, kf, tx, xs] = spline(wide ? CAM_D : CAM_M, pc);
      const F = (port ? W * 1.55 : Math.min(H * 1.02, W * 1.9)) * kf;
      const hy = ys * H - cy * F / (tz - cz);
      const XC = xs * W - (tx - cx) * F / (tz - cz);
      const X = (x, z) => XC + (x - cx) * F / (z - cz);
      const Y = (y, z) => hy + (cy - y) * F / (z - cz);

      // ---------- time of day, all from p ----------
      const k1 = smooth(seg(p, .06, .34)), k2 = smooth(seg(p, .36, .95));
      const lvl = (A) => mixc(mixc(A[0], A[1], k1), A[2], k2);
      const amb = {}; for (const k in AMB) amb[k] = lvl(AMB[k]);
      const sunA = smooth(seg(p, .3, .9)), sunC = mixc([1.1, .62, .34], [1.25, .98, .7], k2);
      const fogC = mixc(mixc([10, 12, 24], [70, 66, 80], k1), [150, 124, 96], k2);
      const fogOf = (d) => .62 * (1 - Math.exp(-d / mix(34, 60, k2)));
      const lampK = 1;
      const fk = .9 + .1 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1);
      // the door and his way: out at .26, at the minbar's foot at .315, standing at .335
      const doorO = smooth(seg(p, .245, .262)) * (1 - smooth(seg(p, .3, .32)));
      const hA = smooth(seg(p, .256, .272));
      const sW = WALK.len * seg(p, .26, .315), climb = seg(p, .315, .335);
      let hx, hz, hy0 = 0;
      if (climb <= 0) [hx, hz] = walkS(WALK, sW); else { hx = MB.xm; hz = mix(104.85, HZS, climb); hy0 = stepY(hz); }
      const hAmb = mix(.3, .85, Math.min(1, k1 * .6 + k2 * .5));

      // ---------- lights (the lamp before the mihrab, the open door, the warmth at his disc) ----------
      const L = [];
      const lamps = LAMPS.map((l, j) => { const sw = Math.sin(t * .7 + j) * .015; return { ...l, x: l.x + sw, j }; });
      lamps.forEach((l) => { if (l.lit) L.push({ x: l.x, y: l.y - .1, z: l.z, c: [1, .6, .28], i: 1.6 * fk * lampK, r2: 9 }); });
      if (doorO > .01) L.push({ x: DOOR.x, y: 1.2, z: ZQ + .6, c: [1, .7, .4], i: 1.4 * doorO, r2: 3 });
      if (hA > 0) L.push({ x: hx, y: hy0 + 1.6, z: hz - .3, c: [1, .88, .66], i: .8 * hA * (1 - .5 * k2), r2: 5 });
      L.forEach((l) => { l.cut2 = l.r2 * l.i * 50; });
      const shade = (alb, a, nx, ny, nz, px, py, pz) => {
        let R = a[0], G = a[1], B = a[2];
        for (let k = 0; k < L.length; k++) {
          const l = L[k], dx = l.x - px, dy = l.y - py, dz = l.z - pz, d2 = dx * dx + dy * dy + dz * dz;
          if (d2 > l.cut2) continue;
          const d = Math.sqrt(d2) || 1, lam = ((nx * dx + ny * dy + nz * dz) / d + .15) / 1.15;
          if (lam <= 0) continue;
          const e = l.i * lam / (1 + d2 / l.r2);
          R += l.c[0] * e; G += l.c[1] * e; B += l.c[2] * e;
        }
        return [tone(alb[0] * R), tone(alb[1] * G), tone(alb[2] * B)];
      };
      const fogged = (col, d) => mixc(col, fogC, fogOf(d));
      const yard = (z) => (z <= ZH ? 1 : .28 + .72 * Math.exp(-(z - ZH) / 8));
      const ambAt = (a, z, extra = 0) => { const k = yard(z) + extra; return [a[0] * k, a[1] * k, a[2] * k]; };
      const coolK = (z) => (z <= ZH ? 1 : .26 + .74 * Math.exp(-(z - ZH) / 13)) * (1 - .6 * k1) * (1 - k2);
      const front = (z) => { const a = ambAt(amb.front, z), k = coolK(z) * (1 + 1.2 * k1 * (1 - k1) * 4 * (1 - k2)); return [a[0] + .1 * k, a[1] + .17 * k, a[2] + .42 * k]; };
      const ambOnly = (alb, a) => [tone(alb[0] * a[0]), tone(alb[1] * a[1]), tone(alb[2] * a[2])];
      // how much of the sun reaches (x, y, z): traced back to the hall's open front, between its columns
      const sunAt = (x, y, z) => {
        if (sunA <= 0) return 0;
        if (z <= ZH) return sunA;
        const tt = (z - ZH) / SUN[2], y0 = y - SUN[1] * tt;
        if (y0 > COLH + .3) return 0; // under the roof
        let k = sunA * c01((COLH + .3 - y0) / .5);
        for (const rz of ROWS) { // the columns between here and the open front
          if (rz >= z - .3) continue;
          const u = (z - rz) / SUN[2], xr = x - SUN[0] * u, yr = y - SUN[1] * u;
          if (yr > COLH) continue;
          const dd = Math.abs(xr - Math.max(-51, Math.min(51, 6 * Math.round((xr - 3) / 6) + 3))); // columns stand at x = 6k + 3
          k *= c01((dd - CR) / .3);
        }
        return k;
      };
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      const insA = smooth(seg(p, .585, .612)) * (1 - smooth(seg(p, .735, .762)));
      if (insA < 1) {
        sky();
        interior();
        air();
        // grade: grain and a vignette
        c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(st.noise, 'repeat'); c.fillRect(0, 0, W, H);
        c.globalCompositeOperation = 'source-over';
        const vg = c.createRadialGradient(W * .42, H * .55, Math.min(W, H) * .25, W * .42, H * .55, Math.hypot(W, H) * .7);
        vg.addColorStop(0, 'rgba(4,5,10,0)'); vg.addColorStop(1, `rgba(4,5,10,${.66 - .3 * k1 - .12 * k2})`);
        c.fillStyle = vg; c.fillRect(0, 0, W, H);
      }
      if (insA > 0) insert(insA);

      // ================= the sky over the courtyard (seen only from the courtyard and above the roofs) =================
      function sky() {
        const top = Math.min(0, hy - H * .8);
        const g = c.createLinearGradient(0, top, 0, hy);
        g.addColorStop(0, rgb(mixc(mixc([5, 8, 20], [44, 58, 100], k1), [86, 120, 168], k2)));
        g.addColorStop(.65, rgb(mixc(mixc([10, 15, 34], [112, 116, 146], k1), [162, 180, 198], k2)));
        g.addColorStop(1, rgb(mixc(mixc([22, 28, 50], [214, 170, 150], k1), [240, 214, 182], k2)));
        c.fillStyle = g; c.fillRect(0, 0, W, Math.max(0, hy) + 2);
        const skyB = cz < ZH ? Y(WALL + .9, ZH) : 0;
        if (skyB > 0) { // from the courtyard only a band of sky shows over the parapet: paler and warmer toward it
          const g2 = c.createLinearGradient(0, 0, 0, skyB); g2.addColorStop(0, rgb(mixc([30, 44, 84], [84, 118, 170], k2), 0)); g2.addColorStop(1, rgb(mixc([200, 150, 140], [226, 210, 192], k2), .55));
          c.fillStyle = g2; c.fillRect(0, 0, W, skyB);
        }
        if (skyB > 0) for (const o of st.clouds) { // high stratus, lit from the east (the left) by the low sun
          const x = o.x * W, y = o.y * skyB * 1.4, rx = o.rx * W, ry = o.ry * H * 1.4;
          if (y + ry < 0) continue;
          c.save(); c.translate(x, y); c.scale(rx, ry);
          const q = c.createRadialGradient(-.3, .2, 0, 0, 0, 1);
          q.addColorStop(0, rgb(mixc(mixc([60, 64, 96], [250, 206, 176], k1), [255, 240, 224], k2), o.a)); q.addColorStop(.55, rgb(mixc(mixc([40, 48, 80], [200, 170, 170], k1), [214, 214, 222], k2), o.a * .55)); q.addColorStop(1, 'rgba(200,200,210,0)');
          c.fillStyle = q; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.restore();
        }
      }

      // ================= the courtyard and the columned hall =================
      function interior() {
        const nz = cz + .35;
        const poly = (pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
        const quadXZ = (x0, x1, z0, z1, y, col) => {
          z0 = Math.max(z0, nz); if (z1 <= z0) return;
          poly([[X(x0, z0), Y(y, z0)], [X(x1, z0), Y(y, z0)], [X(x1, z1), Y(y, z1)], [X(x0, z1), Y(y, z1)]]);
          c.fillStyle = col; c.fill();
        };
        // side walls (inner faces) of the courtyard and the hall
        const wallCol = (n, z) => fogged(shade([.66, .56, .44], ambAt(n > 0 ? amb.west : amb.east, z, z > ZH ? 0 : .3), n, 0, 0, n > 0 ? -WX : WX, 3, z), z - cz);
        [[-WX, 1], [WX, -1]].forEach(([xw, n]) => {
          [[Math.max(ZN, nz), ZH, WALL], [Math.max(ZH, nz), ZQ, CEIL]].forEach(([z0, z1, h]) => {
            if (z1 <= z0) return;
            const x0 = X(xw, z0), x1 = X(xw, z1);
            poly([[x0, Y(0, z0)], [x1, Y(0, z1)], [x1, Y(h, z1)], [x0, Y(h, z0)]]);
            const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, rgb(wallCol(n, z0))); g.addColorStop(1, rgb(wallCol(n, z1))); c.fillStyle = g; c.fill();
          });
        });
        // the courtyard floor, lit by the morning sun
        if (nz < ZH) {
          const g = c.createLinearGradient(0, Y(0, ZH), 0, H);
          g.addColorStop(0, rgb(fogged(ambOnly([.6, .54, .46], mixc(amb.top, amb.front, .3)), ZH - cz))); g.addColorStop(1, rgb(ambOnly([.62, .56, .48], amb.top)));
          quadXZ(-WX, WX, ZN, ZH, 0, g);
          c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .6; c.fillStyle = c.createPattern(st.noise, 'repeat'); c.fill(); c.fill(); c.restore();
        }
        // the hall's floor of reed mats
        {
          const z0 = Math.max(ZH, nz);
          const g = c.createLinearGradient(0, Y(0, ZQ), 0, Y(0, z0));
          g.addColorStop(0, rgb(ambOnly([.62, .5, .34], ambAt(amb.front, ZQ)))); g.addColorStop(1, rgb(ambOnly([.62, .5, .34], ambAt(amb.top, z0, .1))));
          quadXZ(-WX, WX, z0, ZQ, 0, g);
          c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1; c.beginPath();
          for (let z = Math.ceil(z0); z < ZQ; z += 1.6) { c.moveTo(X(-WX, z), Y(0, z)); c.lineTo(X(WX, z), Y(0, z)); }
          c.stroke();
          if (ZH + 18 > z0) { // the blue of the sky before dawn on the first bays of the floor
            const k = coolK(z0), yA = Y(0, Math.max(z0, ZH)), yB = Y(0, Math.max(z0 + .5, ZH + 18));
            const cg = c.createLinearGradient(0, yA, 0, yB);
            cg.addColorStop(0, `rgba(70,104,180,${.3 * k})`); cg.addColorStop(1, 'rgba(70,104,180,0)');
            c.globalCompositeOperation = 'lighter'; quadXZ(-WX, WX, z0, ZH + 18, 0, cg); c.globalCompositeOperation = 'source-over';
          }
        }
        // light on the floor: the lamp's pool, the door, the sun through each bay of the open front
        c.globalCompositeOperation = 'lighter';
        lamps.forEach((l) => { if (l.lit) pool(l.x, l.z, 6.5, st.fire, .55 * fk * lampK); });
        if (doorO > .01) pool(DOOR.x, ZQ - 1.2, 2.6, st.fire, .5 * doorO);
        if (hA > 0) pool(hx, hz, 4.5, st.pale, .35 * hA * (1 - .5 * k2), hy0 + .02);
        if (sunA > .01) sunFloor();
        c.globalCompositeOperation = 'source-over';
        // the ceiling: timber laid on beams, seen from below
        if (cy < CEIL) {
          const z0 = Math.max(ZH, nz), top = ambOnly([.36, .27, .2], ambAt(amb.front, (z0 + ZQ) / 2, .05));
          quadXZ(-WX, WX, z0, ZQ, CEIL, rgb(top));
          c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1; c.beginPath();
          for (let x = -WX + 1.5; x < WX; x += 1.5) { c.moveTo(X(x, z0), Y(CEIL, z0)); c.lineTo(X(x, ZQ), Y(CEIL, ZQ)); }
          c.stroke();
          c.globalCompositeOperation = 'lighter';
          lamps.forEach((l) => { if (l.lit) pool(l.x, l.z, 4, st.fire, .25 * fk * lampK, CEIL); });
          c.globalCompositeOperation = 'source-over';
        }
        qibla();
        // rows of columns from the qibla wall forward; the minbar, he, the lamps and the people fall between them
        const items = [];
        lamps.forEach((l) => items.push([l.z, () => lamp(l)]));
        items.push([MB.zf + .01, minbar]);
        if (hA > 0) items.push([Math.min(hz, MB.zf), hasan]);
        crowd(items);
        items.sort((m, n) => n[0] - m[0]);
        let ii = 0;
        for (const rz of ROWS) {
          while (ii < items.length && items[ii][0] > rz) items[ii++][1]();
          if (rz - cz > .5) row(rz);
        }
        while (ii < items.length) items[ii++][1]();
        // the front edge of the roof, seen from the courtyard
        if (ZH - cz > .5) {
          const sl = [amb.front[0] + sunC[0] * sunA * .9, amb.front[1] + sunC[1] * sunA * .9, amb.front[2] + sunC[2] * sunA * .9];
          const col = fogged(shade([.5, .42, .34], sl, 0, 0, -1, 0, 7.6, ZH), ZH - cz), s = F / (ZH - cz);
          c.fillStyle = rgb(col); c.fillRect(X(-WX, ZH), Y(WALL, ZH), X(WX, ZH) - X(-WX, ZH), Y(CEIL - .4, ZH) - Y(WALL, ZH));
          c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(X(-WX, ZH), Y(CEIL - .2, ZH), X(WX, ZH) - X(-WX, ZH), Y(CEIL - .4, ZH) - Y(CEIL - .2, ZH));
          c.fillStyle = rgb(mixc(col, [255, 240, 210], .06)); c.beginPath(); // the parapet: a band and stepped merlons
          c.rect(X(-WX, ZH), Y(WALL + .35, ZH), X(WX, ZH) - X(-WX, ZH), Y(WALL, ZH) - Y(WALL + .35, ZH));
          for (let x = -WX + .3; x < WX; x += 1.3) { const a = X(x, ZH), b = X(x + .8, ZH), w3 = (b - a) / 4; if (b < 0 || a > W) continue; c.moveTo(a, Y(WALL + .35, ZH)); c.lineTo(a, Y(WALL + .65, ZH)); c.lineTo(a + w3, Y(WALL + .65, ZH)); c.lineTo(a + w3, Y(WALL + .9, ZH)); c.lineTo(b - w3, Y(WALL + .9, ZH)); c.lineTo(b - w3, Y(WALL + .65, ZH)); c.lineTo(b, Y(WALL + .65, ZH)); c.lineTo(b, Y(WALL + .35, ZH)); c.closePath(); }
          c.fill();
          c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(X(-WX, ZH), Y(WALL, ZH), X(WX, ZH) - X(-WX, ZH), Math.max(1, .06 * s));
        }

        // the sun on the floor through each bay of the open front, cut by the long shadows of the columns inside
        function sunFloor() {
          if (!st.sunBuf || st.sunBuf.width !== W || st.sunBuf.height !== H) { st.sunBuf = document.createElement('canvas'); st.sunBuf.width = W; st.sunBuf.height = H; }
          const g = st.sunBuf.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H);
          const sc = [255 * Math.min(1, sunC[0] * .8), 255 * Math.min(1, sunC[1] * .8), 255 * Math.min(1, sunC[2] * .8)];
          const zE = ZH + SUN[2] * TT, z0 = Math.max(ZH, nz), ox = (z) => SUN[0] * (z - ZH) / SUN[2];
          if (zE > z0) {
            const P = [[X(-WX + ox(z0), z0), Y(0, z0)], [X(WX, z0), Y(0, z0)], [X(WX, zE), Y(0, zE)], [X(-WX + ox(zE), zE), Y(0, zE)]];
            const gr = g.createLinearGradient(0, Y(0, z0), 0, Y(0, zE));
            gr.addColorStop(0, rgb(sc, .3 * sunA)); gr.addColorStop(.7, rgb(sc, .22 * sunA)); gr.addColorStop(1, rgb(sc, 0));
            g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = gr; g.fill();
          }
          if (nz < ZH) { // the courtyard in the sun
            const gr = g.createLinearGradient(0, Y(0, ZH), 0, H); gr.addColorStop(0, rgb(sc, .2 * sunA)); gr.addColorStop(1, rgb(sc, .32 * sunA));
            g.beginPath(); [[X(-WX, nz), Y(0, nz)], [X(WX, nz), Y(0, nz)], [X(WX, ZH), Y(0, ZH)], [X(-WX, ZH), Y(0, ZH)]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = gr; g.fill();
          }
          g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.92)';
          const hl = Math.hypot(SUN[0], SUN[2]), dx = SUN[0] / hl, dz = SUN[2] / hl, Ls = TT * hl;
          for (const rz of ROWS) for (const xc of COLX) {
            let s0 = 0, s1 = Ls; const zmin = nz + .05;
            if (rz + dz * s1 < zmin) continue; if (rz < zmin) s0 = (zmin - rz) / dz;
            const A = [xc - dz * CR * 1.4, rz + dx * CR * 1.4], B = [xc + dz * CR * 1.4, rz - dx * CR * 1.4];
            const P = [[A[0] + dx * s0, A[1] + dz * s0], [B[0] + dx * s0, B[1] + dz * s0], [B[0] + dx * s1, B[1] + dz * s1], [A[0] + dx * s1, A[1] + dz * s1]].map(([x, z]) => [X(x, z), Y(0, z)]);
            if (Math.max(...P.map((v) => v[0])) < 0 || Math.min(...P.map((v) => v[0])) > W) continue;
            g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
          }
          g.globalCompositeOperation = 'source-over';
          c.drawImage(st.sunBuf, 0, 0);
        }
        function row(rz) {
          const d = rz - cz, s = F / d, f = fogOf(d);
          const xs2 = COLX.filter((x) => { const sx = X(x, rz); return sx > -2 * s && sx < W + 2 * s; }).sort((a, b) => Math.abs(b - cx) - Math.abs(a - cx));
          const yb = Y(0, rz), yt = Y(COLH, rz);
          for (const x of xs2) {
            const x0 = X(x - CR, rz), x1 = X(x + CR, rz);
            const a = front(rz), ae = ambAt(amb.east, rz), aw = ambAt(amb.west, rz), marble = [.86, .82, .74];
            const cl = mixc(shade(marble, ae, -1, 0, 0, x - CR, 2.4, rz), fogC, f), cm = mixc(shade(marble, a, 0, 0, -1, x, 2.4, rz - CR), fogC, f), cr = mixc(shade(marble, aw, 1, 0, 0, x + CR, 2.4, rz), fogC, f);
            const sk = sunAt(x - CR, 2.4, rz - .1) * .7;
            if (sk > 0) { cl[0] = mix(cl[0], 255, .6 * sk); cl[1] = mix(cl[1], 206, .6 * sk); cl[2] = mix(cl[2], 150, .6 * sk); }
            const g = c.createLinearGradient(x0, 0, x1, 0);
            g.addColorStop(0, rgb(mixc(cl, [0, 0, 0], .25 * (1 - sk)))); g.addColorStop(.3, rgb(mixc(cl, cm, .6))); g.addColorStop(.6, rgb(cm)); g.addColorStop(1, rgb(mixc(cr, [0, 0, 0], .25)));
            c.fillStyle = g; c.fillRect(x0, yt, x1 - x0, yb - yt);
            const w = (x1 - x0) * .32, bh = .35 * s, ch = .4 * s;
            c.fillStyle = rgb(mixc(cm, [0, 0, 0], .2)); c.fillRect(x0 - w, yb - bh, x1 - x0 + 2 * w, bh);
            c.fillStyle = rgb(mixc(cm, [0, 0, 0], .1)); c.fillRect(x0 - w * 1.2, yt, x1 - x0 + 2.4 * w, ch);
            if (yb - yt > 8) { c.globalAlpha = .45; c.drawImage(st.ao, x0, yb - (yb - yt) * .3, x1 - x0, (yb - yt) * .3); c.globalAlpha = 1; }
          }
          if (cy < CEIL) { // the beam along the row, seen from below
            const under = mixc(shade([.42, .3, .2], ambAt(amb.front, rz), 0, -1, 0, cx, COLH, rz), fogC, f);
            poly([[X(-WX, rz - .22), Y(COLH, rz - .22)], [X(WX, rz - .22), Y(COLH, rz - .22)], [X(WX, rz + .22), Y(COLH, rz + .22)], [X(-WX, rz + .22), Y(COLH, rz + .22)]]);
            c.fillStyle = rgb(under); c.fill();
          }
          const fr = mixc(shade([.42, .3, .2], front(rz), 0, 0, -1, cx, 6.7, rz - .22), fogC, f);
          c.fillStyle = rgb(fr); c.fillRect(X(-WX, rz - .22), Y(CEIL, rz - .22), X(WX, rz - .22) - X(-WX, rz - .22), Y(COLH, rz - .22) - Y(CEIL, rz - .22));
        }
        function qibla() {
          const z = ZQ, d = z - cz; if (d < .5) return;
          const f = fogOf(d), plaster = [.7, .6, .48];
          const g = c.createLinearGradient(X(-WX, z), 0, X(WX, z), 0);
          const xa = Math.max(-WX, cx - (XC / F) * d * 1.1), xb = Math.min(WX, cx + ((W - XC) / F) * d * 1.1);
          for (let i = 0; i <= 16; i++) { const x = mix(xa, xb, i / 16); g.addColorStop(c01((X(x, z) - X(-WX, z)) / (X(WX, z) - X(-WX, z))), rgb(mixc(shade(plaster, ambAt(amb.front, z), 0, 0, -1, x, 2.2, z), fogC, f))); }
          c.fillStyle = g; c.fillRect(X(-WX, z), Y(CEIL, z), X(WX, z) - X(-WX, z), Y(0, z) - Y(CEIL, z));
          { const v = c.createLinearGradient(0, Y(CEIL, z), 0, Y(0, z)); v.addColorStop(0, 'rgba(8,6,8,.55)'); v.addColorStop(.35, 'rgba(8,6,8,0)'); v.addColorStop(.85, 'rgba(8,6,8,0)'); v.addColorStop(1, 'rgba(8,6,8,.45)'); c.fillStyle = v; c.fillRect(X(-WX, z), Y(CEIL, z), X(WX, z) - X(-WX, z), Y(0, z) - Y(CEIL, z)); }
          { const yd = Y(1.1, z), yb = Y(0, z), v = c.createLinearGradient(0, yd, 0, yb); v.addColorStop(0, 'rgba(20,12,8,.22)'); v.addColorStop(1, 'rgba(20,12,8,.32)'); c.fillStyle = v; c.fillRect(X(-WX, z), yd, X(WX, z) - X(-WX, z), yb - yd);
            c.fillStyle = 'rgba(255,236,200,.08)'; c.fillRect(X(-WX, z), Y(1.12, z), X(WX, z) - X(-WX, z), Math.max(1, (Y(1.1, z) - Y(1.14, z)))); c.fillStyle = 'rgba(20,12,8,.25)'; c.fillRect(X(-WX, z), Y(4.6, z), X(WX, z) - X(-WX, z), Math.max(1, Y(4.5, z) - Y(4.6, z))); }
          // the mihrab: a round-headed recess, deeper in shadow, empty
          const s = F / d, nx0 = X(-NICHE.w, z), nx1 = X(NICHE.w, z), ny0 = Y(0, z), nys = Y(NICHE.spring, z), R = NICHE.w * s;
          const nichePath = (grow = 0) => { c.beginPath(); c.moveTo(nx0 - grow, ny0); c.lineTo(nx0 - grow, nys); c.arc((nx0 + nx1) / 2, nys, R + grow, Math.PI, 0); c.lineTo(nx1 + grow, ny0); c.closePath(); };
          nichePath(.18 * s); c.fillStyle = rgb(mixc(shade(plaster, ambAt(amb.front, z, .1), 0, 0, -1, 0, 2, z - .3), [255, 240, 210], .06)); c.fill();
          nichePath();
          const ng = c.createLinearGradient(0, nys - R, 0, ny0), inner = shade([.5, .42, .34], ambAt(amb.front, z, -.05), 0, 0, -1, 0, 1.6, z + .6);
          ng.addColorStop(0, rgb(mixc(inner, [0, 0, 0], .55))); ng.addColorStop(1, rgb(mixc(inner, [0, 0, 0], .2)));
          c.fillStyle = ng; c.fill();
          // the door to the left of the mihrab: two wooden leaves; open, a lit passage behind
          const dx0 = X(DOOR.x - DOOR.hw, z), dx1 = X(DOOR.x + DOOR.hw, z), dyt = Y(DOOR.h, z), dyb = Y(0, z), dw = dx1 - dx0;
          c.fillStyle = rgb(mixc(shade([.5, .42, .34], ambAt(amb.front, z, .05), 0, 0, -1, DOOR.x, 1.2, z - .3), [0, 0, 0], .2)); c.fillRect(dx0 - .12 * s, dyt - .16 * s, dw + .24 * s, dyb - dyt + .16 * s);
          const pass = c.createLinearGradient(0, dyt, 0, dyb); pass.addColorStop(0, `rgba(${(60 + 150 * doorO) | 0},${(34 + 90 * doorO) | 0},${(18 + 40 * doorO) | 0},1)`); pass.addColorStop(1, `rgba(${(40 + 110 * doorO) | 0},${(22 + 60 * doorO) | 0},${(12 + 24 * doorO) | 0},1)`);
          c.fillStyle = pass; c.fillRect(dx0, dyt, dw, dyb - dyt);
          const leaf = (dw / 2) * (1 - .82 * doorO), wd = shade([.36, .24, .14], ambAt(amb.front, z, .05), 0, 0, -1, DOOR.x, 1.2, z - .2);
          c.fillStyle = rgb(wd); c.fillRect(dx0, dyt, leaf, dyb - dyt); c.fillRect(dx1 - leaf, dyt, leaf, dyb - dyt);
          c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = Math.max(1, .03 * s); c.strokeRect(dx0, dyt, leaf, dyb - dyt); c.strokeRect(dx1 - leaf, dyt, leaf, dyb - dyt);
        }
        function lamp(l) {
          const d = l.z - cz; if (d < .6) return;
          const s = F / d, x = X(l.x, l.z), y = Y(l.y, l.z), top = Y(CEIL, l.z), ax0 = X(LAMPS[l.j].x, l.z);
          if (x < -40 || x > W + 40) return;
          const f = fogOf(d);
          c.strokeStyle = rgb(mixc([40, 30, 20], fogC, f), .8); c.lineWidth = Math.max(.6, .025 * s);
          c.beginPath(); c.moveTo(ax0, top); c.lineTo(x, y - .12 * s); c.stroke();
          c.fillStyle = rgb(mixc(l.lit ? [110, 78, 40] : ambOnly([.4, .3, .2], ambAt(amb.front, l.z)), fogC, f)); c.beginPath(); c.ellipse(x, y, .16 * s, .07 * s, 0, 0, Math.PI); c.fill();
          if (!l.lit) return;
          c.globalCompositeOperation = 'lighter';
          halo(x, y - .08 * s, Math.max(3, .9 * s), st.fire, .85 * fk * lampK);
          halo(x, y - .06 * s, Math.max(1.5, .14 * s), st.glow, .9 * lampK);
          halo(x, y, Math.min(W * .3, 3 * s), st.fire, .12 * fk * lampK);
          c.globalCompositeOperation = 'source-over';
        }
        // the minbar: an entrance frame, five steps up to a platform, two side panels with a lattice, a back panel
        function minbar() {
          const { x0, x1, zf, z1, run, rise, n } = MB;
          if (zf - cz < .6) return;
          const wood = [.44, .28, .16];
          const faceA = (nx, nz, z) => (nx < 0 ? ambAt(amb.east, z) : nx > 0 ? ambAt(amb.west, z) : nz < 0 ? front(z) : ambAt(amb.top, z));
          const col = (alb, nx, ny, nz, px, py, pz) => rgb(fogged(shade(alb, ny > 0 ? ambAt(amb.top, pz) : faceA(nx, nz, pz), nx, ny, nz, px, py, pz), pz - cz));
          const side = (x, nx, outer) => { // a side panel on the plane x
            poly(PANEL.map(([z, y]) => [X(x, z), Y(y, z)]));
            c.fillStyle = col(outer ? wood : mixc(wood, [0, 0, 0], .25), nx, 0, 0, x, 1.2, 107); c.fill();
            c.strokeStyle = 'rgba(20,10,4,.6)'; c.lineWidth = Math.max(1, .02 * F / (107 - cz)); c.stroke();
            if (!outer) return;
            // the lattice: an inset frame on the stair part, a grid of diamonds in it
            const IN = [[zf + .22, .18], [MB_ZT + .1, .18], [MB_ZT + .1, MB_TOP + .72], [z1 + .1, .78]];
            poly(IN.map(([z, y]) => [X(x, z), Y(y, z)])); c.save(); c.clip();
            c.fillStyle = col(mixc(wood, [0, 0, 0], .45), nx, 0, 0, x, 1, 107); c.fill();
            c.strokeStyle = col(mixc(wood, [1, 1, 1], .08), nx, 0, 0, x, 1, 107); c.lineWidth = Math.max(1, .045 * F / (107 - cz));
            c.beginPath();
            for (let k = -14; k < 26; k++) { const zz = zf + k * .26; c.moveTo(X(x, zz), Y(0, zz)); c.lineTo(X(x, zz + 3), Y(3, zz + 3)); c.moveTo(X(x, zz), Y(3, zz)); c.lineTo(X(x, zz + 3), Y(0, zz + 3)); }
            c.stroke(); c.restore();
            poly(IN.map(([z, y]) => [X(x, z), Y(y, z)])); c.strokeStyle = 'rgba(20,10,4,.55)'; c.lineWidth = Math.max(1, .03 * F / (107 - cz)); c.stroke();
          };
          const left = cx < x0, right = cx > x1;
          if (left) side(x1 - .04, -1, false); else if (right) side(x0 + .04, 1, false);
          // the back panel, the seat's back against the wall, with a pointed crest
          { const zb = ZQ - .06, xa = X(x0, zb), xb = X(x1, zb), yt = Y(3.0, zb); c.beginPath(); c.moveTo(xa, Y(MB_TOP, zb)); c.lineTo(xb, Y(MB_TOP, zb)); c.lineTo(xb, yt); c.arc((xa + xb) / 2, yt, (xb - xa) / 2, 0, Math.PI, true); c.closePath(); }
          c.fillStyle = col(mixc(wood, [0, 0, 0], .15), 0, 0, -1, MB.xm, 2.4, ZQ - .1); c.fill();
          // the steps, far to near: tread, then its riser
          for (let i = n; i >= 1; i--) {
            const za = z1 + (i - 1) * run, zb = i === n ? ZQ - .06 : z1 + i * run, y = i * rise;
            if (cy > y) { poly([[X(x0, za), Y(y, za)], [X(x1, za), Y(y, za)], [X(x1, zb), Y(y, zb)], [X(x0, zb), Y(y, zb)]]); c.fillStyle = col(mixc(wood, [1, .9, .78], .08), 0, 1, 0, MB.xm, y, (za + zb) / 2); c.fill(); }
            poly([[X(x0, za), Y(y - rise, za)], [X(x1, za), Y(y - rise, za)], [X(x1, za), Y(y, za)], [X(x0, za), Y(y, za)]]);
            c.fillStyle = col(mixc(wood, [0, 0, 0], .3), 0, 0, -1, MB.xm, y - rise / 2, za); c.fill();
          }
          if (left) side(x0, -1, true); else if (right) side(x1, 1, true);
          // a low newel post at each side of the first step
          [x0, x1].forEach((x) => { const a2 = X(x - .06, MB.z1 - .05), b2 = X(x + .06, MB.z1 - .05), yt = Y(1.15, MB.z1 - .05), yb2 = Y(0, MB.z1 - .05); c.fillStyle = col(wood, -1, 0, 0, x, .6, MB.z1); c.fillRect(a2, yt, b2 - a2, yb2 - yt); c.beginPath(); c.arc((a2 + b2) / 2, yt, (b2 - a2) * .7, 0, TAU); c.fill(); });
        }
        function hasan() {
          const d = hz - cz; if (d < .6 || !window.Holy) return;
          const h = Math.max(22 * dpr, 1.8 * F / d), x = X(hx, hz), y = Y(hy0, hz);
          if (x < -h || x > W + h) return;
          const pose = climb >= 1 ? 'stand' : 'walk', phase = (sW + (hz - 104.85)) / 1.45;
          st.head = Holy.draw(c, { who: 'hasan', pose, phase, x, y, h, t, amb: hAmb, alpha: hA, sword: true, plain: true });
        }
        // the people: walking in (standing), sitting, bowing; seen from behind, lit on their backs, rimmed by the lamp
        function crowd(list) {
          for (const o of st.crowd) {
            const w = seg(p, o.a, o.a + .045), sitK = smooth(seg(p, o.a + .04, o.a + .055));
            if (w <= 0) continue;
            const k = ease.io(seg(p, o.b, o.b + .035));
            const e = ease.io(w), x = mix(o.sx, o.x, e), z = mix(o.sz, o.z, e);
            if (z - cz < 1.2) continue;
            const fadeIn = c01(w * 6);
            list.push([z, () => person(o, x, z, 1 - sitK, k, w < 1 ? Math.sin((w * 9 + o.ph) * Math.PI) : 0, fadeIn)]);
          }
        }
        function person(o, x, z, q, k, step, a) {
          const d = z - cz, s = F / d * o.hs, bx = X(x, z), by = Y(0, z);
          if (bx < -s || bx > W + s || by - 2 * s > H) return;
          const lit = sunAt(x, .7, z), base = front(z), sn = [sunC[0] * lit * 1.7, sunC[1] * lit * 1.7, sunC[2] * lit * 1.7];
          const lt = [base[0] + sn[0], base[1] + sn[1], base[2] + sn[2]];
          const body = rgb(fogged(shade(o.alb, lt, 0, 0, -1, x, .9, z), d));
          c.globalAlpha = a;
          if (s < 9) { // far: one soft shape
            const hh = mix(mix(1.12, .8, k), 1.75, q) * s;
            c.fillStyle = body; c.beginPath(); c.ellipse(bx, by - hh * .45, .3 * s * o.w, hh * .55, 0, 0, TAU); c.fill(); c.globalAlpha = 1; return;
          }
          c.fillStyle = 'rgba(10,6,4,.28)'; c.beginPath(); c.ellipse(bx, by - s * .02, s * .42 * o.w, s * .07, 0, 0, TAU); c.fill();
          const pa = new Path2D(), headY = backShape(pa, bx, by, s, q, k, o.w, step);
          // the head cloth: a dome over the head, falling straight to the shoulders behind the neck
          const hr = .108 * s * o.w, hy2 = by - headY * s, shY = by - (mix(mix(.58, .44, k), 1.42, q) + .02) * s;
          const hp = new Path2D();
          hp.moveTo(bx - hr * 1.18, Math.max(hy2 + hr * .3, shY)); hp.lineTo(bx - hr * 1.06, hy2 + hr * .1);
          hp.bezierCurveTo(bx - hr * 1.12, hy2 - hr * 1.0, bx - hr * .5, hy2 - hr * 1.28, bx, hy2 - hr * 1.26);
          hp.bezierCurveTo(bx + hr * .5, hy2 - hr * 1.28, bx + hr * 1.12, hy2 - hr * 1.0, bx + hr * 1.06, hy2 + hr * .1);
          hp.lineTo(bx + hr * 1.18, Math.max(hy2 + hr * .3, shY)); hp.closePath();
          // the rim: the lamp before the mihrab and the light at his disc catch the edges of heads and shoulders
          const rl = Math.max(0, 1 - Math.hypot(x, z - 106.5) / 9) * .55 * (1 - .5 * k2) + (hA > 0 ? Math.max(0, 1 - Math.hypot(x - MB.xm, z - HZS) / 10) * .45 * hA : 0) + lit * .55;
          if (rl > .05) {
            c.save(); c.translate(0, -Math.max(1, s * .025)); c.fillStyle = `rgba(255,${(196 + 40 * lit) | 0},${(140 + 60 * lit) | 0},${Math.min(.9, rl).toFixed(3)})`; c.fill(pa); c.fill(hp); c.restore();
          }
          c.fillStyle = rgb(fogged(shade(o.head, lt, 0, 0, -1, x, 1, z), d)); c.fill(hp);
          c.fillStyle = body; c.fill(pa);
          if (s > 26) { // the fall of the cloak down the back
            c.save(); c.clip(pa); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = Math.max(1, s * .012); c.beginPath();
            c.moveTo(bx - s * .06, by - s * (headY - .25)); c.quadraticCurveTo(bx - s * .1, by - s * .4, bx - s * .14, by);
            c.moveTo(bx + s * .07, by - s * (headY - .27)); c.quadraticCurveTo(bx + s * .1, by - s * .4, bx + s * .15, by); c.stroke(); c.restore();
          }
          c.globalAlpha = 1;
        }
      }
      // ---------- helpers that draw in screen space ----------
      function halo(x, y, R, img, a) { if (a <= .01 || x + R < 0 || x - R > W || y + R < 0 || y - R > H) return; c.globalAlpha = Math.min(1, a); c.drawImage(img, x - R, y - R, R * 2, R * 2); c.globalAlpha = 1; }
      function pool(x, z, R, img, a, y = 0) {
        const d = z - cz; if (d < 1 || a <= .01) return;
        const sx = X(x, z), sy = Y(y, z), rx = R * F / d, ry = Math.max(2, Math.abs(Y(y, Math.max(cz + .6, z - R)) - Y(y, z + R)) / 2);
        if (sx + rx < 0 || sx - rx > W || sy - ry > H || sy + ry < 0) return;
        c.globalAlpha = Math.min(1, a * Math.min(1, W * .35 / rx)); c.drawImage(img, sx - rx, sy - ry, rx * 2, ry * 2); c.globalAlpha = 1;
      }

      // ================= the air: the shafts of the morning sun, dust in them, the bloom at his disc =================
      function air() {
        c.globalCompositeOperation = 'lighter';
        if (sunA > .01) {
          const sc = [255 * Math.min(1, sunC[0] * .8), 255 * Math.min(1, sunC[1] * .8), 255 * Math.min(1, sunC[2] * .8)];
          const ZF = ROWS[ROWS.length - 1], tF = (ZF - ZH) / SUN[2], zE = ZH + SUN[2] * TT, z0 = Math.max(ZF, cz + .4);
          if (zE > z0 + .5) {
            const t0 = (z0 - ZH) / SUN[2], yTop = COLH + SUN[1] * t0;
            const sb = 10, BW = Math.ceil(W / sb), BH = Math.ceil(H / sb);
            if (!st.airBuf || st.airBuf.width !== BW || st.airBuf.height !== BH) { st.airBuf = document.createElement('canvas'); st.airBuf.width = BW; st.airBuf.height = BH; }
            const ab = st.airBuf.getContext('2d'); ab.setTransform(1, 0, 0, 1, 0, 0); ab.globalCompositeOperation = 'source-over'; ab.clearRect(0, 0, BW, BH); ab.setTransform(1 / sb, 0, 0, 1 / sb, 0, 0); ab.globalCompositeOperation = 'lighter';
            for (const [xa0, xb0] of BAYS) {
              const xa = xa0 + SUN[0] * tF, xb = xb0 + SUN[0] * tF, sh = SUN[0] * (t0 - tF), she = SUN[0] * (TT - tF);
              const pts = [[xa + sh, 0, z0], [xb + sh, 0, z0], [xb + sh, yTop, z0], [xa + sh, yTop, z0], [xa + she, 0, zE], [xb + she, 0, zE]].map(([x, y, z]) => [X(x, z), Y(y, z)]);
              if (Math.max(...pts.map((v) => v[0])) < 0 || Math.min(...pts.map((v) => v[0])) > W) continue;
              const hull = hull2(pts); if (hull.length < 3) continue;
              const A = pts[3], B = pts[4], near = c01((z0 - cz) / 6), mx = hull.reduce((m, v) => m + v[0], 0) / hull.length, my = hull.reduce((m, v) => m + v[1], 0) / hull.length;
              [1, .7].forEach((f2) => {
                const g = ab.createLinearGradient(A[0], A[1], B[0], B[1]);
                g.addColorStop(0, rgb(sc, .07 * sunA * (.35 + .65 * near))); g.addColorStop(.6, rgb(sc, .04 * sunA)); g.addColorStop(1, rgb(sc, 0));
                ab.beginPath(); hull.forEach(([x, y], i) => { const px = mx + (x - mx) * f2, py = my + (y - my) * f2; i ? ab.lineTo(px, py) : ab.moveTo(px, py); }); ab.closePath(); ab.fillStyle = g; ab.fill();
              });
            }
            c.imageSmoothingEnabled = true; c.drawImage(st.airBuf, 0, 0, BW * sb, BH * sb);
            // motes drifting in the light
            for (const [u, v, w2, ph] of st.motes) {
              const z = mix(Math.max(z0, ZH + 1), zE, u), x = mix(-12, 16, w2) + Math.sin(t * .2 + ph) * .3, y = .3 + v * 5 + Math.sin(t * .13 + ph) * .2;
              const lit = sunAt(x, y, z); if (lit <= .05) continue;
              const d = z - cz; if (d < 1) continue;
              halo(X(x, z), Y(y, z), Math.max(1.2 * dpr, .05 * F / d), st.dust, .5 * lit);
            }
          }
        }
        if (st.head && hA > 0 && hz - cz > .8) { // the disc's bloom, more at night
          const hd = st.head;
          halo(hd.x, hd.y, Math.max(8, hd.r * 7), st.pale, (.26 + .2 * (1 - k2)) * hA);
          halo(hd.x, hd.y, Math.min(W * .25, hd.r * 22), st.pale, .1 * hA);
        }
        c.globalCompositeOperation = 'source-over';
        st.head = null;
      }
      function hull2(P) { // convex hull (monotone chain)
        const s2 = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const lo = [], up = [];
        for (const q of s2) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
        for (let i = s2.length - 1; i >= 0; i--) { const q = s2[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
        return lo.slice(0, -1).concat(up.slice(0, -1));
      }

      // ================= the insert: the coins =================
      function insert(a) {
        const key = `${W}x${H}x${wide}`;
        if (!st.coins || st.coinKey !== key) { st.coins = paintCoins(W, H, wide); st.coinKey = key; }
        const C = st.coins, z = 1 + .06 * smooth(seg(p, .585, .76));
        c.save(); c.globalAlpha = a;
        c.translate(C.cx, C.cy); c.scale(z, z); c.translate(-C.cx, -C.cy);
        c.drawImage(C.cv, 0, 0);
        c.globalCompositeOperation = 'lighter';
        C.glints.forEach((o, i) => { // glints on the top of the heap, turning with the scroll
          const v = .8 * Math.max(0, Math.sin(p * 90 + i * 2.3 + Math.sin(t * .6 + i) * .4)) ** 12;
          if (v < .02) return;
          const x = o.x - o.r * .4, y = o.yb - o.h - o.r * o.sq * .4, R = o.r * .9;
          c.globalAlpha = a * v; c.drawImage(st.glow, x - R, y - R, R * 2, R * 2);
          c.strokeStyle = `rgba(255,250,236,${(.8 * v).toFixed(3)})`; c.lineWidth = Math.max(1, o.r * .05); c.beginPath(); c.moveTo(x - R, y); c.lineTo(x + R, y); c.moveTo(x, y - R * .7); c.lineTo(x, y + R * .7); c.stroke();
        });
        c.restore();
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
        const vg = c.createRadialGradient(C.cx, C.cy, Math.min(W, H) * .2, C.cx, C.cy, Math.hypot(W, H) * .65);
        vg.addColorStop(0, 'rgba(6,4,4,0)'); vg.addColorStop(1, `rgba(6,4,4,${(.7 * a).toFixed(3)})`);
        c.fillStyle = vg; c.fillRect(0, 0, W, H);
      }
    },
  };
})();
