// minbar — «خطبته صبيحة تلك الليلة» (al-Irshad 2:7–8, from the report of Abu Mikhnaf). The Great Mosque of Kufa from
// the night Amir al-Mu'minin died to the morning after (21 Ramadan 40), painted as one hall in one changing light. It is
// the hall of Ali Life's `hikam` and `kufa` scenes (same columns, lamps, niche, wooden pulpit and measures): world in
// metres, x right, y up, z toward the qibla; a zero-pitch camera with a shift lens. The people of Kufa are faceless,
// seen from behind. Al-Hasan is drawn only by Holy.draw (who 'hasan', the straight sword).
// Everything follows from p; t moves only the lamp's flame, the dust and the glints.
//   −.05–.12  night: the empty mihrab, one lamp lit before it, the hall blue-black
//   .12–.27   the sky pales; the camera draws back down the hall; the people come in and sit, front rows first
//   .245–.335 the door in the qibla wall opens; he comes out, walks past the mihrab, climbs the minbar and stands
//   .345–.585 the sermon; the camera closes on the minbar over the heads; the first sun enters
//   .575–.8   round behind the near column and down to the floor at the minbar's foot: a small heap of silver on a cloth,
//             in the morning sun; the same way back up
//   .76–.9    back up: the people bow, a wave from the front rows to the back
//   .9–1.05   the camera draws back into the courtyard: the morning sun in the hall, the people still bowed
(() => {
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const tone = (x) => 255 * (1 - Math.exp(-1.1 * x));
  const spline = (K, p) => { // monotone cubic through keys [p, ...values]: it never swings past a key, so holds stay still
    const n = K.length;
    if (p <= K[0][0]) return K[0].slice(1);
    if (p >= K[n - 1][0]) return K[n - 1].slice(1);
    let i = 0;
    while (p > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], u = (p - K[i][0]) / h, u2 = u * u, u3 = u2 * u;
    const sl = (a, j) => (a < 0 || a > n - 2 ? 0 : (K[a + 1][j] - K[a][j]) / (K[a + 1][0] - K[a][0]));
    const tan = (a, j) => { const s = sl(a - 1, j), q = sl(a, j); return s * q <= 0 ? 0 : 2 * s * q / (s + q); };
    return K[i].slice(1).map((v, k) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * tan(i, k + 1) + (3 * u2 - 2 * u3) * K[i + 1][k + 1] + (u3 - u2) * h * tan(i + 1, k + 1));
  };
  const canvas = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
  const sprite = (stops, n = 128) => {
    const cv = canvas(n, n), g = cv.getContext('2d'), gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, n, n);
    return cv;
  };
  const random = (sd) => () => { sd = sd + 0x6d2b79f5 | 0; let q = Math.imul(sd ^ sd >>> 15, 1 | sd); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
  const path = (pts) => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; };
  const walkS = (P, s) => {
    let i = 1;
    while (i < P.pts.length - 1 && P.cum[i] < s) i++;
    const a = P.pts[i - 1], b = P.pts[i], k = c01((s - P.cum[i - 1]) / (P.cum[i] - P.cum[i - 1]));
    return [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  };

  // ---------- the hall, as in Ali Life ----------
  const WX = 54.8, ZH = 78, ZQ = 109.8, WALL = 8.3, CEIL = 7.2, COLH = 6.3, CR = .3;
  const ROWS = [103.5, 97.5, 91.5, 85.5, 79.5];
  const COLX = []; for (let i = 0; i < 9; i++) COLX.push(-3 - 6 * i, 3 + 6 * i);
  const LAMPS = []; [106.5, 94.5, 82.5].forEach((z) => [0, -12, 12, -24, 24].forEach((x) => { const lit = z > 100 && !x; LAMPS.push({ x, z, y: lit ? 4.35 : 4.6, lit }); }));
  const NICHE = { w: 1.15, spring: 2.7 };
  // the pulpit of `hikam`: five steps of plain wood up to a platform with a low back
  const PX = 1.95, PW = .72, TOP = 1.62, PZ = 106.5, NS = 5, zS = (k) => PZ - .55 - (NS - k) * .36;
  const stepY = (z) => { let y = 0; for (let k = 1; k <= NS; k++) y += TOP / NS * smooth(c01((z - zS(k) + .2) / .2)); return y; };
  const DOOR = { x: -5.2, hw: .62, h: 2.45 };
  const WALK = path([[DOOR.x, ZQ - .25], [DOOR.x, 108.5], [-2.6, 107.7], [-.2, 107.2], [.75, 105.6], [1.15, 104.1], [PX, 103.6]]);
  // the morning sun, from behind the camera and to the left, as metres of x and of height lost per metre of z
  const SX = .53, SD = .236;
  const HEAP = { x: 1.5, z: 102.9 };
  // camera keys [p, x, height, z, ground z on row ys, ys, focal, target x, its screen x]
  // Going down to the silver (.575–.63) and coming back (.736–.8) the camera swings to the right over the heads until the
  // column at x 3, z 103.5 stands between it and him; only then does it drop, and it comes out from behind the column with
  // him already out of the frame. BEHIND is the line from him through that column: camera x at camera z
  const BEHIND = (z) => 3 + (3 - PX) / (PZ - 103.5) * (103.5 - z);
  const CAM_D = [
    [-.05, .2, 2.1, 92.2, ZQ, .725, 1.14, .5, .39], [.11, .2, 2.2, 94.6, ZQ, .735, 1.2, .5, .39],
    [.19, .3, 2.9, 87.2, 108.5, .67, 1.06, .5, .4], [.265, .4, 2.8, 88, 108.5, .68, 1.1, .5, .4],
    [.335, .5, 2.6, 93, 108.6, .7, 1.22, .4, .4], [.46, .9, 2.5, 95, 108.9, .72, 1.3, 1.1, .37],
    [.575, 1.2, 2.45, 96.9, 108.9, .73, 1.36, 1.2, .37], [.598, BEHIND(100.2), 2.3, 100.2, PZ, .73, 1.12, PX, .43],
    [.612, BEHIND(101.3), 1.12, 101.3, HEAP.z, .725, 1, 1.5, .385], [.63, 1.5, 1.05, 101.15, HEAP.z, .725, 1, 1.5, .385],
    [.736, 1.42, 1.01, 101.22, HEAP.z, .725, 1.03, 1.5, .4], [.753, BEHIND(101.3), 1.12, 101.3, HEAP.z, .725, 1, 1.5, .4],
    [.767, BEHIND(100.2), 2.3, 100.2, PZ, .73, 1.1, PX, .43], [.8, .7, 2.9, 88.6, 107, .67, 1.1, 1, .4],
    [.88, .4, 3.1, 87, 106, .66, 1.1, 1, .4], [.96, 0, 3.4, 63.5, 104, .655, 1.06, 1, .41], [1.05, 0, 3.5, 57.5, 104, .655, 1.05, 1, .41],
  ];
  const CAM_M = [
    [-.05, .3, 2.1, 93.4, ZQ, .77, 1.2, .6, .5], [.11, .3, 2.2, 95.6, ZQ, .775, 1.22, .6, .5],
    [.19, .3, 2.9, 88.4, 108.5, .74, 1.12, .5, .5], [.265, .4, 2.8, 89, 108.5, .74, 1.14, .5, .5],
    [.335, .5, 2.6, 93.6, 108.6, .74, 1.2, .2, .5], [.46, .9, 2.5, 95.4, 108.9, .735, 1.2, 1.2, .5],
    [.575, 1.2, 2.45, 97, 108.9, .74, 1.24, 1.4, .5], [.598, BEHIND(100.2), 2.3, 100.2, PZ, .74, 1.12, PX, .5],
    [.612, BEHIND(101.3), 1.08, 101.3, HEAP.z, .74, 1, 1.5, .5], [.63, 2.4, 1.02, 101.2, HEAP.z, .74, 1.02, 1.5, .5],
    [.736, 2.36, .97, 101.3, HEAP.z, .745, 1.04, 1.5, .5], [.753, BEHIND(101.3), 1.08, 101.3, HEAP.z, .74, 1, 1.5, .5],
    [.767, BEHIND(100.2), 2.3, 100.2, PZ, .74, 1.12, PX, .5], [.8, .7, 2.9, 89.4, 107, .72, 1.1, 1, .5],
    [.88, .4, 3.1, 88, 106, .7, 1.1, 1, .5], [.96, 0, 3.4, 68, 104, .69, 1.08, 1, .5], [1.05, 0, 3.5, 63, 104, .69, 1.06, 1, .5],
  ];

  // ---------- the people, painted once: [robe, wrap, kind of head-cover, a mantle's edge across the back] ----------
  const FOLK = [
    [[158, 128, 94], [226, 214, 188], 0, 0], [[96, 84, 76], [176, 146, 110], 1, 0], [[180, 158, 124], [214, 204, 184], 0, 1], [[88, 98, 106], [222, 208, 176], 0, 0],
    [[126, 94, 74], [208, 196, 172], 1, 1], [[142, 138, 126], [124, 108, 96], 0, 1],
  ];
  const BOWS = 4, SIT = { w: 220, h: 250, u: 232 }, STAND = { w: 150, h: 340, u: 186 };
  // light: 0 night, 1 the grey of the open court behind them, 2 the low sun from behind and left, 3 the lamp-lit rim
  function person([robe, wrap, cover, mantle], pose, light) {
    const T = pose < 0 ? STAND : SIT, q0 = pose ? .5 : 1, cv = canvas(T.w * q0, T.h * q0), g = cv.getContext('2d'), U = T.u, // seen close only when seated upright: the rest at half size
      X = (v) => T.w / 2 + v * U, Y = (v) => T.h - 6 - v * U;
    g.scale(q0, q0);
    const k = Math.max(0, pose), up = pose < 0, body = new Path2D(), head = new Path2D(), hy = up ? 1.59 : mix(.825, cover ? .52 : .595, k), nk = up ? 1.45 : mix(.69, .575, k), sh = up ? 1.24 : mix(.42, .36, k);
    if (up) {
      body.moveTo(X(-.25), Y(.02)); body.bezierCurveTo(X(-.25), Y(.5), X(-.2), Y(.9), X(-.235), Y(sh)); body.bezierCurveTo(X(-.22), Y(1.38), X(-.12), Y(1.41), X(-.06), Y(nk));
      body.lineTo(X(.06), Y(nk)); body.bezierCurveTo(X(.12), Y(1.41), X(.22), Y(1.38), X(.235), Y(sh)); body.bezierCurveTo(X(.2), Y(.9), X(.25), Y(.5), X(.25), Y(.02)); body.quadraticCurveTo(X(0), Y(-.02), X(-.25), Y(.02));
    } else {
      const w = mix(.27, .285, k);
      body.moveTo(X(-.42), Y(0)); body.bezierCurveTo(X(-.45), Y(.12), X(-.05 - w), Y(.24), X(-w), Y(sh)); body.bezierCurveTo(X(-w + .01), Y(mix(.58, .5, k)), X(-.17 + .02 * k), Y(mix(.64, .57, k)), X(-.06), Y(nk));
      body.lineTo(X(.06), Y(nk)); body.bezierCurveTo(X(.17 - .02 * k), Y(mix(.64, .57, k)), X(w - .01), Y(mix(.58, .5, k)), X(w), Y(sh)); body.bezierCurveTo(X(w + .05), Y(.24), X(.45), Y(.12), X(.42), Y(0)); body.quadraticCurveTo(X(0), Y(-.02), X(-.42), Y(0));
    }
    body.closePath();
    if (cover) { // a cloth over the head, falling on the shoulders
      const b = hy - .275 + .09 * k;
      head.moveTo(X(-.17), Y(b)); head.bezierCurveTo(X(-.145), Y(hy - .1), X(-.15), Y(hy + .125), X(0), Y(hy + .125)); head.bezierCurveTo(X(.15), Y(hy + .125), X(.145), Y(hy - .1), X(.17), Y(b)); head.quadraticCurveTo(X(0), Y(b - .05), X(-.17), Y(b));
    } else head.ellipse(X(0), Y(hy), .13 * U, .1 * U, -.05, 0, TAU);
    const top = hy + .13, tint = [[.13, .16, .27], [.5, .57, .72], [1.12, .9, .64], [.62, .47, .3]][light];
    const shadeOf = (c, m) => [c[0] * tint[0] * m, c[1] * tint[1] * m, c[2] * tint[2] * m].map((v) => Math.min(255, v));
    const paint = (p, col, y0, y1, x) => {
      let q;
      if (light === 2) { // round forms: the left of the back takes the sun, the right turns away
        q = g.createLinearGradient(X(-x), 0, X(x), 0); q.addColorStop(0, rgb(shadeOf(col, .82))); q.addColorStop(.26, rgb(shadeOf(col, 1.02))); q.addColorStop(.55, rgb(shadeOf(col, .68))); q.addColorStop(1, rgb(shadeOf(col, .22)));
      } else {
        q = g.createLinearGradient(X(-.12), Y(y1), X(.12), Y(y0)); q.addColorStop(0, rgb(shadeOf(col, light === 3 ? .8 : 1.25))); q.addColorStop(.5, rgb(shadeOf(col, light === 3 ? .5 : .8))); q.addColorStop(1, rgb(shadeOf(col, light === 3 ? .1 : .32)));
      }
      g.fillStyle = q; g.fill(p);
      if (light !== 2) { // the sides turn away from us
        q = g.createLinearGradient(X(-x), 0, X(x), 0); q.addColorStop(0, 'rgba(4,5,12,.3)'); q.addColorStop(.3, 'rgba(4,5,12,0)'); q.addColorStop(.62, 'rgba(4,5,12,0)'); q.addColorStop(1, 'rgba(4,5,12,.42)'); g.fillStyle = q; g.fill(p);
      }
      if (light > 1) { // the edge that catches the light: a soft shade of the same form, set aside from it, leaves it bright
        const e = g.createLinearGradient(0, Y(y1), 0, Y(mix(y1, y0, .8)));
        e.addColorStop(0, light === 3 ? 'rgba(255,222,162,.9)' : 'rgba(255,240,206,.75)'); e.addColorStop(.5, light === 3 ? 'rgba(255,200,130,.5)' : 'rgba(255,226,176,.4)'); e.addColorStop(1, 'rgba(255,190,110,0)');
        g.save(); g.clip(p); const out = new Path2D(); out.rect(-T.w, -T.h, T.w * 3, T.h * 3); out.addPath(p, new DOMMatrix().translate(light === 3 ? 0 : 7, light === 3 ? 9 : 5));
        g.shadowColor = 'rgba(255,196,120,.5)'; g.shadowBlur = 8 * q0; g.fillStyle = e; g.fill(out, 'evenodd'); g.restore();
      }
    };
    const paintHead = () => {
      paint(head, wrap, hy - (cover ? .3 : .12), top, .16);
      g.save(); g.clip(head); g.lineWidth = 2.6; g.strokeStyle = 'rgba(0,0,0,.24)'; g.beginPath();
      if (cover) [-.06, .02, .08].forEach((x) => { g.moveTo(X(x * .5), Y(hy + .1)); g.quadraticCurveTo(X(x), Y(hy), X(x * 1.5), Y(hy - .3)); });
      else [.055, .01, -.035].forEach((d, i) => { g.moveTo(X(-.15), Y(hy + d - .03)); g.quadraticCurveTo(X(0), Y(hy + d + .035 - i * .01), X(.15), Y(hy + d - .01)); });
      g.stroke(); g.restore();
    };
    const nape = () => { if (cover) return; g.beginPath(); g.moveTo(X(-.09), Y(hy)); g.lineTo(X(.09), Y(hy)); g.lineTo(X(.15), Y(nk - .08)); g.lineTo(X(-.15), Y(nk - .08)); g.closePath(); g.fillStyle = rgb(shadeOf(robe, light === 2 ? .5 : .75)); g.fill(); };
    const beyond = k > .3 && !cover; // bowed, a turban goes down beyond the shoulders; a head-cloth lies over the back
    nape(); if (beyond) paintHead();
    paint(body, robe, 0, nk, up ? .25 : .4);
    g.save(); g.clip(body); g.lineCap = 'round';
    g.globalAlpha = 1 - .8 * k; const folds = up ? [-.13, -.05, .04, .13] : [-.17, -.07, .03, .14]; // the fall of the cloak: a dark fold and the lit ridge beside it
    [['rgba(0,0,0,.2)', 7, 0], [`rgba(255,236,204,${[.03, .08, .16, .06][light]})`, 4, -.022]].forEach(([col, lw, o]) => {
      g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
      folds.forEach((x, i) => { g.moveTo(X(x * (.75 + .5 * k) + o), Y(nk - .1 - .03 * (i % 2) - .16 * k * (i % 3))); g.quadraticCurveTo(X(x * (1.1 + .6 * k) + o), Y(nk * .45), X(x * (up ? 1.3 : 2) + o), Y(0)); }); g.stroke();
    });
    g.globalAlpha = 1; if (k > .3) for (const [x0, y0, x1, y1, x2, y2] of [[-.25, .42, .02, .3, .3, .05], [-.08, .5, .12, .36, .34, .2], [-.34, .25, -.2, .12, -.06, .02]]) { [['rgba(0,0,0,.075)', 14, 0], [`rgba(255,236,204,${[.01, .025, .05, .02][light]})`, 9, .036]].forEach(([col, lw, o]) => { g.strokeStyle = col; g.lineWidth = lw * k; g.beginPath(); g.moveTo(X(x0), Y(y0 + o)); g.quadraticCurveTo(X(x1), Y(y1 + o), X(x2), Y(y2 + o)); g.stroke(); }); } // the cloth drawn tight across a bent back
    if (mantle) { g.strokeStyle = 'rgba(0,0,0,.26)'; g.lineWidth = 6; g.beginPath(); g.moveTo(X(-.2), Y(nk - .08)); g.quadraticCurveTo(X(.04), Y(nk * .6), X(.36), Y(nk * .3)); g.stroke(); g.strokeStyle = `rgba(255,236,204,${[.04, .1, .22, .1][light]})`; g.lineWidth = 3; g.translate(-3, -5); g.stroke(); }
    g.restore();
    if (!beyond) paintHead();
    return cv;
  }

  // ---------- surfaces, painted once and laid over the lit colour ----------
  function wallTex(r) { // 12 m of the qibla wall: worn plaster over baked brick, a dado below
    const cv = canvas(960, 576), g = cv.getContext('2d'), S0 = 80;
    for (let i = 0; i < 150; i++) { const x = r() * 960, y = r() * 576, R = 20 + r() * 90, d = r() < .55; const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, d ? `rgba(24,14,8,${.05 + r() * .09})` : `rgba(255,232,196,${.01 + r() * .02})`); q.addColorStop(1, 'rgba(120,90,60,0)'); g.fillStyle = q; [0, -960, 960].forEach((o) => { g.setTransform(1, 0, 0, 1, o, 0); g.fillRect(x - R, y - R, R * 2, R * 2); }); g.setTransform(1, 0, 0, 1, 0, 0); } // the tile meets itself at its two ends
    const brick = (x, y, a) => { g.fillStyle = `rgba(${r() < .5 ? '18,9,5' : '150,92,58'},${a * (.5 + r() * .5)})`; g.fillRect(x + 1, y + 1, 24, 7.5); g.fillStyle = `rgba(255,226,186,${a * .35})`; g.fillRect(x + 1, y + 1, 24, 1); };
    for (let j = 0; j < 9; j++) for (let i = -1; i < 37; i++) brick(i * 26 + (j % 2) * 13, 576 - 88 + j * 9.6, .24); // the dado's courses
    for (let n = 0; n < 5; n++) { const cx = r() * 920, cy = 60 + r() * 380, w = 1.5 + r() * 2.6, h = 2 + r() * 3.5; for (let j = -h; j < h; j++) for (let i = -w; i < w; i++) if ((i / w) ** 2 + (j / h) ** 2 + r() * .5 < 1) brick(cx + i * 26 + (j & 1) * 13, cy + j * 9.6, .2); } // where the plaster fell
    g.lineWidth = 1; for (let n = 0; n < 16; n++) { let x = r() * 960, y = r() * 480; g.strokeStyle = `rgba(16,8,4,${.12 + r() * .16})`; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 7; i++) { x += (r() - .5) * 26; y += r() * 20; g.lineTo(x, y); } g.stroke(); }
    const y = 576 - 1.12 * S0; g.fillStyle = 'rgba(18,9,5,.3)'; g.fillRect(0, y + 4, 960, 4); g.fillStyle = 'rgba(255,230,190,.16)'; g.fillRect(0, y, 960, 4);
    g.fillStyle = 'rgba(18,9,5,.28)'; g.fillRect(0, 576 - 5.05 * S0, 960, 3); g.fillStyle = 'rgba(255,230,190,.12)'; g.fillRect(0, 576 - 5.05 * S0 - 3, 960, 3);
    return cv;
  }
  function colTex(r) { // the drums of a column: joints, chips, stains, the wear where people lean
    const cv = canvas(96, 640), g = cv.getContext('2d');
    for (let i = 0; i < 110; i++) { const x = r() * 96, y = r() * 640, R = 8 + r() * 30, d = r() < .6, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, d ? `rgba(14,10,10,${r() * .22})` : `rgba(255,240,214,${r() * .04})`); q.addColorStop(1, 'rgba(120,110,100,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
    for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(14,10,10,.12)'; g.fillRect(r() * 96, r() * 640, 1 + r() * 3, 1 + r() * 2); }
    [104, 212, 330, 436, 548].forEach((y) => { g.strokeStyle = 'rgba(10,7,8,.34)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(48, y + 5, 96, y); g.stroke(); g.strokeStyle = 'rgba(255,240,214,.09)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, y + 2.6); g.quadraticCurveTo(48, y + 7.6, 96, y + 2.6); g.stroke(); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(12,8,8,.3)'; g.beginPath(); g.ellipse(r() * 96, y + 2, 2 + r() * 5, 1 + r() * 3, 0, 0, TAU); g.fill(); } });
    const q = g.createLinearGradient(0, 0, 0, 640); q.addColorStop(0, 'rgba(4,4,8,.6)'); q.addColorStop(.13, 'rgba(4,4,8,0)'); q.addColorStop(.74, 'rgba(4,4,8,0)'); q.addColorStop(1, 'rgba(4,4,8,.42)'); g.fillStyle = q; g.fillRect(0, 0, 96, 640);
    return cv;
  }
  function woodTex(r) {
    const cv = canvas(512, 96), g = cv.getContext('2d');
    for (let i = 0; i < 70; i++) { const y = r() * 96, a = r() * 6; g.strokeStyle = r() < .65 ? `rgba(16,7,2,${.05 + r() * .13})` : `rgba(255,214,150,${.05 + r() * .1})`; g.lineWidth = .7 + r() * 1.8; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(160, y + a, 340, y - a, 512, y); g.stroke(); }
    [[90, 40], [388, 64]].forEach(([x, y]) => { for (let k = 1; k < 5; k++) { g.strokeStyle = 'rgba(16,7,2,.24)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y, k * 6, k * 2.6, 0, 0, TAU); g.stroke(); } });
    return cv;
  }
  function sunCol() { // the low sun on a round shaft: brightest left of the middle, its upper end soft
    const cv = canvas(64, 128), g = cv.getContext('2d'); let q = g.createLinearGradient(0, 0, 64, 0);
    [[0, .34], [.14, .74], [.32, 1], [.55, .62], [.78, .18], [1, 0]].forEach(([o, a]) => q.addColorStop(o, `rgba(255,214,156,${a})`)); g.fillStyle = q; g.fillRect(0, 0, 64, 128);
    g.globalCompositeOperation = 'destination-in'; q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.16, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = q; g.fillRect(0, 0, 64, 128);
    return cv;
  }
  // the silver he left, on a cloth: seen from thirty degrees above, lit from the lower left, shadows to the upper right.
  // 1000 px of the tile are .9 m of floor (invented: the cloth, 190 coins that show and 9 loose; no image on a coin)
  const HT = { w: 1000, h: 640, cx: 500, cy: 372, m: .9 };
  function heapTile(r) {
    const cv = canvas(HT.w, HT.h), g = cv.getContext('2d'), { cx, cy } = HT, Q = .56;
    const edge = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, sq = 1 / Math.max(Math.abs(Math.cos(a + .5)), Math.abs(Math.sin(a + .5))) ** .82; const R = 318 * sq * (1 + .022 * Math.sin(i * 2.3) + .012 * (r() - .5)); edge.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R * Q]); }
    const cloth = new Path2D(); edge.forEach(([x, y], i) => { const n = edge[(i + 1) % 48]; i ? cloth.quadraticCurveTo(x, y, (x + n[0]) / 2, (y + n[1]) / 2) : cloth.moveTo((x + n[0]) / 2, (y + n[1]) / 2); }); cloth.closePath();
    g.save(); g.shadowColor = 'rgba(8,4,2,.75)'; g.shadowBlur = 16; g.shadowOffsetX = 9; g.shadowOffsetY = -5; g.fillStyle = '#6e5c46'; g.fill(cloth); g.restore();
    let q = g.createLinearGradient(cx - 330, cy + 170, cx + 330, cy - 180); q.addColorStop(0, '#f0dcb4'); q.addColorStop(.42, '#d8bd90'); q.addColorStop(1, '#957652'); g.fillStyle = q; g.fill(cloth);
    g.save(); g.clip(cloth);
    const soft = (col, w, blur, pts) => { g.save(); g.shadowColor = col; g.shadowBlur = blur; g.shadowOffsetX = 3000; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0] - 3000, pts[1]); g.quadraticCurveTo(pts[2] - 3000, pts[3], pts[4] - 3000, pts[5]); g.stroke(); g.restore(); };
    for (let i = 0; i < 17; i++) { // folds that run out from under the weight, a shade and the lit side beside it
      const a = i / 17 * TAU + r() * .25, R0 = 130 + r() * 40, R1 = 260 + r() * 200, b = a + (r() - .5) * .5, m = (a + b) / 2 + (r() - .5) * .3, P = (an, R) => [cx + Math.cos(an) * R, cy + Math.sin(an) * R * Q], pts = [...P(a, R0), ...P(m, (R0 + R1) / 2), ...P(b, R1)], w = 7 + r() * 12;
      soft(`rgba(74,46,22,${.34 + r() * .26})`, w, 14, pts); soft(`rgba(255,246,218,${.4 + r() * .3})`, w * .55, 8, pts.map((v, j) => v + (j % 2 ? w * .75 : -w * .55)));
    }
    g.lineWidth = 1; for (let i = -40; i < 60; i++) { g.strokeStyle = 'rgba(70,46,24,.05)'; g.beginPath(); g.moveTo(cx - 520 + i * 13, cy + 260); g.lineTo(cx - 250 + i * 13, cy - 260); g.moveTo(cx - 520 + i * 15, cy - 260); g.lineTo(cx - 60 + i * 15, cy + 260); g.stroke(); }
    q = g.createRadialGradient(cx + 34, cy - 24, 20, cx + 60, cy - 40, 250); q.addColorStop(0, 'rgba(34,18,8,.85)'); q.addColorStop(.5, 'rgba(34,18,8,.4)'); q.addColorStop(1, 'rgba(34,18,8,0)'); // the heap's own shadow
    g.setTransform(1, 0, 0, Q, 0, cy * (1 - Q)); g.fillStyle = q; g.fillRect(0, -200, HT.w, HT.h + 600); g.setTransform(1, 0, 0, 1, 0, 0); g.restore();
    g.strokeStyle = 'rgba(255,244,216,.4)'; g.lineWidth = 2; g.stroke(cloth);
    const list = [], Rm = 158, Hm = 74, rc = 25;
    for (let i = 0; i < 190; i++) { const a = r() * TAU, f = Math.sqrt(r()), rr = f * Rm; list.push({ x: cx + Math.cos(a) * rr, yb: cy + Math.sin(a) * rr * Q, h: Hm * (1 - f ** 1.6) * (.72 + .28 * r()), sq: Q * (.62 + r() * .5), rot: Math.cos(a) * .5 + (r() - .5) * .5, r: rc * (.9 + r() * .2), tn: r() }); }
    [[-218, 40], [-196, 84], [-120, 112], [206, 46], [232, 12], [168, 92], [40, 126], [-236, -8], [96, 118]].forEach(([x, y]) => list.push({ x: cx + x, yb: cy + y, h: 0, sq: Q * (.94 + r() * .06), rot: 0, r: rc * (.94 + r() * .1), tn: r() }));
    list.sort((A, B) => (A.yb - B.yb) * .6 + (A.h - B.h));
    for (const o of list) {
      const y = o.yb - o.h, rx = o.r, ry = o.r * o.sq, side = c01(.5 - (o.x - cx) / (Rm * 2.4) + (o.yb - cy) / (Rm * 2.2)), L = (.42 + .58 * side) * (.8 + .2 * o.tn);
      const hi = mixc([104, 100, 104], [255, 250, 236], L), lo = mixc([34, 30, 34], [178, 166, 148], L);
      g.save(); g.translate(o.x, y); g.rotate(o.rot);
      g.fillStyle = 'rgba(14,8,6,.5)'; g.beginPath(); g.ellipse(4, -1 + ry * .1, rx * 1.06, ry * 1.1, 0, 0, TAU); g.fill(); // its shadow on the ones under it
      g.fillStyle = rgb(mixc(lo, [20, 14, 12], .35)); g.beginPath(); g.ellipse(0, 3.4, rx, ry, 0, 0, TAU); g.fill(); // the rim's thickness
      q = g.createLinearGradient(-rx, ry, rx, -ry); const b0 = .2 + .4 * o.tn; q.addColorStop(0, rgb(mixc(hi, lo, .4))); q.addColorStop(b0, rgb(hi)); q.addColorStop(Math.min(1, b0 + .2), rgb(mixc(hi, lo, .45))); q.addColorStop(1, rgb(lo));
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(30,24,22,.5)'; g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = rgb(mixc(lo, [0, 0, 0], .3), .55); g.lineWidth = 1; [.82, .5].forEach((k) => { g.beginPath(); g.ellipse(0, 0, rx * k, ry * k, 0, 0, TAU); g.stroke(); });
      g.beginPath(); for (let j = 0; j < 14; j++) { const a = j / 14 * TAU + o.tn * 3; g.moveTo(Math.cos(a) * rx * .6, Math.sin(a) * ry * .6); g.lineTo(Math.cos(a + .16) * rx * .7, Math.sin(a + .16) * ry * .7); } g.stroke(); // marks round the edge, no writing
      g.strokeStyle = `rgba(255,252,240,${(.85 * L).toFixed(3)})`; g.lineWidth = 1.8; g.beginPath(); g.ellipse(0, 0, rx * .96, ry * .96, 0, Math.PI * .55, Math.PI * 1.1); g.stroke();
      g.restore();
    }
    return { cv, glints: list.filter((o) => o.h > Hm * .35 && o.yb > cy - 30).slice(-12).map((o) => [o.x - o.r * .5, o.yb - o.h + o.r * o.sq * .4]) };
  }

  S.minbar = {
    init(el, st) {
      st.cv = el.querySelector('.cv');
      st.ctx = st.cv.getContext('2d');
      st.glow = sprite([[0, 'rgba(255,255,255,1)'], [.18, 'rgba(255,255,255,.55)'], [.45, 'rgba(255,255,255,.16)'], [1, 'rgba(255,255,255,0)']]);
      st.fire = sprite([[0, 'rgba(255,214,150,1)'], [.25, 'rgba(255,150,60,.5)'], [.6, 'rgba(220,90,30,.12)'], [1, 'rgba(200,70,20,0)']]);
      st.pale = sprite([[0, 'rgba(255,246,222,1)'], [.2, 'rgba(255,236,196,.5)'], [.55, 'rgba(240,214,160,.12)'], [1, 'rgba(240,214,160,0)']], 256);
      const r = random(0x4140a11);
      st.wall = wallTex(r); st.col = colTex(r); st.wood = woodTex(r); st.sunCol = sunCol(); st.heap = heapTile(r);
      st.tiles = FOLK.map((f) => ({ stand: [0, 1, 0, 3].map((l, i) => (i === 2 ? null : person(f, -1, l))), sit: Array.from({ length: BOWS }, (_, b) => [0, 1, 2, 3].map((l) => person(f, b / (BOWS - 1), l))) }));
      st.buf = { sun: canvas(1, 1), air: canvas(1, 1), soft: canvas(1, 1), dark: canvas(1, 1) };
      // the mats of the floor, each its own straw; light and dark ones in two passes
      st.mats = []; for (let z = 78; z < ZQ; z += 1.42) for (let x = -24; x < 24; x += 2.4) { const v = r(); if (v < .3 || v > .72) st.mats.push([x + ((z * 10 | 0) % 2) * 1.2, z, v < .3 ? 0 : 1]); }
      // the people (invented count): each walks in from the side and behind and sits facing the qibla; the front rows come
      // first and bow first. An aisle is left to the minbar, and nobody sits where his shadow would cover the silver
      st.crowd = [];
      const seat = (x, z) => {
        const rank = c01((104.9 - z) / 42);
        let sun = 1; // does the low sun reach his back: traced to the open front, between the columns
        if (z > ZH) { const y0 = .62 + (z - ZH) * SD; sun = c01((COLH + .3 - y0) / .6); for (const rz of ROWS) if (rz < z - .3) { const xr = x - SX * (z - rz); sun *= c01((Math.abs(xr - (6 * Math.round((xr - 3) / 6) + 3)) - CR) / .34); } }
        st.crowd.push({ x, z, sun, h: .92 + r() * .16, k: r() * FOLK.length | 0, a: .125 + .12 * rank + .025 * r(), sx: x + (x < 1.5 ? -1 : 1) * (2 + r() * 6), sz: z - 3 - r() * 5, b: .79 + .062 * rank + .014 * r(), ph: r() * 9 });
      };
      [-.3, -1.35, -2.35, -3.5, -4.6, -5.8, -7, 3.75, 4.8, 5.9, 7.1].forEach((x) => seat(x + (r() - .5) * .16, 104.95 + (r() - .5) * .2));
      for (let z = 102.6; z > 62; z -= 1.42) for (let x = -33; x < 34; x += 1.12) {
        const fx = x + (r() - .5) * .5, fz = z + (r() - .5) * .55;
        if (r() < .1 + (z < 78 ? (78 - z) / 20 : 0) + Math.max(0, Math.abs(x) - 22) / 26 || Math.abs(fx - 1.45) < .95 || (z > 75.5 && z < 79)) continue;
        if (ROWS.some((rz) => Math.abs(fz - rz) < .75) && COLX.some((cx) => Math.abs(fx - cx) < .85)) continue;
        if (fz > HEAP.z - 4.6 && Math.abs(fx - HEAP.x + SX * (HEAP.z - fz)) < .75) continue;
        seat(fx, fz);
      }
      st.crowd = st.crowd.filter(({ x, z }) => !(z > 100.4 && z < 103.3 && x > -.2 && x < 5.2)); // the floor round the silver is left clear: the camera comes down there
      st.motes = Array.from({ length: 80 }, () => [r(), r(), r(), r() * 9]);
      st.clouds = Array.from({ length: 10 }, () => [r() * 1.1 - .05, .1 + r() * .8, .1 + r() * .2, .016 + r() * .03, .3 + r() * .4]);
    },

    frame(p, t, el, st) {
      fit(st.cv);
      const c = st.ctx, W = st.cv.width, H = st.cv.height, dpr = W / Math.max(1, st.cv.clientWidth), tall = W < H * .8;
      if (W < 4 || H < 4) return;
      const [cx, cy, cz, tz, ys0, kf, tx, xs0] = spline(tall ? CAM_M : CAM_D, p);
      const side = st.cv.clientWidth > 640, xs = reduced && side ? .3 : xs0, ys = reduced && !side ? .87 : ys0; // reduced motion stacks all the words, on the right or on a phone above: he stands clear of them
      const F = (tall ? W * 1.55 : Math.min(H * 1.02, W * 1.9)) * kf;
      const hy = ys * H - cy * F / (tz - cz), XC = xs * W - (tx - cx) * F / (tz - cz), near = cz + .35;
      const X = (x, z) => XC + (x - cx) * F / (z - cz), Y = (y, z) => hy + (cy - y) * F / (z - cz);

      // ---------- the hour and the lights, all from p ----------
      const k1 = smooth(seg(p, .1, .27)), k2 = smooth(seg(p, .38, .68)), sunA = smooth(seg(p, .47, .625));
      const fk = .9 + .1 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1);
      const doorO = smooth(seg(p, .245, .262)) * (1 - smooth(seg(p, .3, .32))), hA = smooth(seg(p, .256, .272));
      const sW = WALK.len * seg(p, .26, .315), climb = seg(p, .315, .335);
      let [hx, hz] = walkS(WALK, sW), h0 = 0;
      if (climb > 0) { hz = mix(103.6, PZ, climb); h0 = stepY(hz); }
      const L = [{ x: 0, y: 4.1, z: 106.4, c: [1, .6, .28], i: 2.1 * fk * (1 - .45 * k2), r2: 10 }];
      if (doorO > .01) L.push({ x: DOOR.x, y: 1.3, z: ZQ - .8, c: [1, .7, .4], i: 1.2 * doorO, r2: 3 });
      if (hA > 0) L.push({ x: hx, y: h0 + 1.55, z: hz - .5, c: [1, .88, .66], i: 2 * hA * (1 - .3 * k2), r2: 9 });
      const shade = (alb, a, nx, ny, nz, px, py, pz) => {
        let R = a[0], G = a[1], B = a[2];
        for (const l of L) {
          const dx = l.x - px, dy = l.y - py, dz = l.z - pz, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) || 1, lam = ((nx * dx + ny * dy + nz * dz) / d + .15) / 1.15;
          if (lam <= 0) continue;
          const e = l.i * lam / (1 + d2 / l.r2);
          R += l.c[0] * e; G += l.c[1] * e; B += l.c[2] * e;
        }
        return [tone(alb[0] * R), tone(alb[1] * G), tone(alb[2] * B)];
      };
      // what the open court behind us gives a surface that looks back at it: night blue, then grey dawn, then warm morning
      const sky = (z) => { const k = z <= ZH ? 1 : .2 + .8 * Math.exp(-(z - ZH) / mix(13, 20, k2)); return mixc(mixc([.035 + .055 * k, .055 + .1 * k, .115 + .22 * k], [.13 + .27 * k, .165 + .33 * k, .235 + .47 * k], k1), [.22 + .37 * k, .2 + .34 * k, .19 + .31 * k], k2); };
      const sunAt = (x, y, z) => {
        if (sunA <= 0) return 0;
        const y0 = y + Math.max(0, z - ZH) * SD; let k = sunA * c01((COLH + .3 - y0) / .5);
        for (const rz of ROWS) if (rz < z - .3 && y + (z - rz) * SD < COLH) { const xr = x - SX * (z - rz); k *= c01((Math.abs(xr - (6 * Math.round((xr - 3) / 6) + 3)) - CR) / .3); }
        return k;
      };
      const add = (on) => { c.globalCompositeOperation = on ? 'lighter' : 'source-over'; };
      const poly = (pts) => { c.beginPath(); trace(c, pts); };
      function trace(g, pts) { pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }
      const floor = (P) => { // a polygon on the ground, cut at the camera's near plane, then projected
        const out = [];
        for (let i = 0; i < P.length; i++) {
          const A = P[i], B = P[(i + 1) % P.length], a = A[1] - near, b = B[1] - near;
          if (a >= 0) out.push([X(A[0], A[1]), Y(0, A[1])]);
          if ((a >= 0) !== (b >= 0)) { const k = a / (a - b), z = near + 1e-3; out.push([X(A[0] + (B[0] - A[0]) * k, z), Y(0, z)]); }
        }
        return out;
      };
      const halo = (x, y, R, img, a) => { if (a <= .01 || x + R < 0 || x - R > W || y + R < 0 || y - R > H) return; c.globalAlpha = Math.min(1, a); c.drawImage(img, x - R, y - R, R * 2, R * 2); c.globalAlpha = 1; };
      const pool = (x, z, R, img, a, y = 0) => {
        const d = z - cz; if (d < 1 || a <= .01) return;
        const sx = X(x, z), rx = R * F / d, ry = Math.max(2, Math.abs(Y(y, Math.max(cz + .9, z - R)) - Y(y, z + R)) / 2);
        c.globalAlpha = Math.min(1, a * Math.min(1, W * .5 / rx)); c.drawImage(img, sx - rx, Y(y, z) - ry, rx * 2, ry * 2); c.globalAlpha = 1;
      };
      const people = []; // where everyone is now
      for (const o of st.crowd) {
        const w = seg(p, o.a, o.a + .045); if (w <= 0) continue;
        const e = ease.io(w), x = mix(o.sx, o.x, e), z = mix(o.sz, o.z, e), d = z - cz; if (d < .35) continue; // by then he is out of the frame
        const s = F / (z - cz), bx = X(x, z); if (bx < -s * 1.5 || bx > W + s * 1.5) continue;
        people.push({ o, x, z, s, bx, w, up: 1 - smooth(seg(p, o.a + .04, o.a + .055)), a: Math.min(1, w * 6), bow: smooth(seg(p, o.b, o.b + .036)) * (BOWS - 1) });
      }

      c.setTransform(1, 0, 0, 1, 0, 0); add(false); c.globalAlpha = 1;
      c.fillStyle = '#08080c'; c.fillRect(0, 0, W, H);
      if (cz < ZH) heaven();
      ground();
      ceiling();
      qibla();
      // ---------- far to near: the pulpit and he, the lamps, the people, the rows of columns, a little air between ----------
      const items = [[PZ - .3, pulpit]];
      if (hA > 0 && (climb <= 0 || hz < zS(1))) items.push([hz, hasan]); // once on the steps, the pulpit draws him in his place among them
      LAMPS.forEach((l) => items.push([l.z, () => lamp(l)]));
      people.forEach((f) => items.push([f.z, () => one(f)]));
      ROWS.forEach((z) => { if (z - cz > .5) items.push([z, () => row(z)]); });
      if (cz < ZH - .5) items.push([ZH, facade]);
      items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
      silver();
      air();
      frameUp();

      function heaven() { // the morning over the court wall
        const yb = Math.max(2, Y(WALL, ZH)), g = c.createLinearGradient(0, 0, 0, yb);
        g.addColorStop(0, '#5d7fa6'); g.addColorStop(.6, '#a9b6bf'); g.addColorStop(1, '#ecd2ab'); c.fillStyle = g; c.fillRect(0, 0, W, yb + 2);
        for (const [u, v, rx, ry, a] of st.clouds) { c.save(); c.translate(u * W, v * yb); c.scale(rx * W, ry * H); const q = c.createRadialGradient(-.3, .2, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,236,208,${a})`); q.addColorStop(.55, `rgba(238,216,200,${a * .5})`); q.addColorStop(1, 'rgba(220,214,214,0)'); c.fillStyle = q; c.fillRect(-1, -1, 2, 2); c.restore(); }
      }

      function ground() {
        const yq = Y(0, ZQ), g = c.createLinearGradient(0, yq, 0, H), straw = mixc([.5, .47, .42], [.62, .52, .38], Math.max(k1, k2));
        for (let i = 0; i <= 10; i++) { const y = mix(yq, H, i / 10), z = cz + cy * F / Math.max(1, y - hy), out = z < ZH; g.addColorStop(i / 10, rgb(shade(out ? [.66, .57, .45] : straw, sky(z).map((v) => v * (out ? 1.25 : mix(mix(1.5, 1.4, k1), .95, k2))), 0, 1, 0, cx, 0, z))); }
        c.fillStyle = g; c.fillRect(0, yq, W, H - yq);
        // the mats: straw of two tones, their borders, the seams
        [['rgba(10,6,4,.13)', 0], ['rgba(255,226,176,.05)', 1]].forEach(([col, tone2]) => { c.fillStyle = col; c.beginPath(); st.mats.forEach(([x, z, k]) => { if (k !== tone2 || z + 1.42 < near) return; const q = floor([[x, z], [x + 2.4, z], [x + 2.4, z + 1.42], [x, z + 1.42]]); if (q.length > 2 && q[0][0] < W * 1.5) trace(c, q); }); c.fill(); });
        const seams = (col, o, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (let z = ZH; z < ZQ; z += 1.42) { if (z + o < near) continue; const y = Y(0, z + o); if (y < H + 2) { c.moveTo(X(-WX, z + o), y); c.lineTo(X(WX, z + o), y); } } c.stroke(); };
        seams('rgba(6,4,4,.4)', 0, Math.max(1, .02 * F / 9)); seams('rgba(255,226,176,.1)', .1, dpr);
        c.strokeStyle = 'rgba(6,4,4,.2)'; c.lineWidth = dpr; c.beginPath(); for (let x = -24; x <= 24; x += 1.2) { const z0 = Math.max(ZH, near); c.moveTo(X(x, z0), Y(0, z0)); c.lineTo(X(x, ZQ), yq); } c.stroke();
        if (p > .56 && p < .8) { // near the floor the weave itself shows
          const a = smooth(seg(p, .57, .61)) * (1 - smooth(seg(p, .75, .795))); c.lineWidth = dpr; c.beginPath();
          for (let z = near; z < 104.6; z += .03 + (z - cz) * .006) { const y = Y(0, z); c.moveTo(0, y); c.lineTo(W, y); } c.strokeStyle = `rgba(30,16,6,${(.2 * a).toFixed(3)})`; c.stroke();
          c.beginPath(); for (let x = cx - 5; x < cx + 6; x += .11) { c.moveTo(X(x, near), Y(0, near)); c.lineTo(X(x, 105), Y(0, 105)); } c.strokeStyle = `rgba(30,16,6,${(.1 * a).toFixed(3)})`; c.stroke();
        }
        if (near < ZH) { // the court: packed earth and pebble, the step up to the hall
          const y = Y(0, ZH), s = F / (ZH - cz), e = c.createLinearGradient(0, y - .3 * s, 0, y + .9 * s); e.addColorStop(0, 'rgba(10,6,6,0)'); e.addColorStop(.3, 'rgba(10,6,6,.4)'); e.addColorStop(1, 'rgba(10,6,6,0)'); c.fillStyle = e; c.fillRect(0, y - .3 * s, W, 1.2 * s);
          c.save(); c.beginPath(); c.rect(0, y, W, H - y); c.clip(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .3; c.fillStyle = st.pat || (st.pat = c.createPattern(grainTile(), 'repeat')); c.fillRect(0, y, W, H - y); c.restore();
        }
        add(true);
        pool(0, 105.6, 7.5, st.fire, .5 * fk * (1 - .5 * k2)); pool(0, 106.4, 3, st.fire, .28 * fk * (1 - .5 * k2));
        if (doorO > .01) pool(DOOR.x, ZQ - 1.4, 2.6, st.fire, .5 * doorO);
        if (hA > 0) pool(hx, hz - (climb > 0 ? 2.6 * climb : 0), 6.5, st.pale, .36 * hA * (1 - .35 * k2));
        if (sunA > .01) sunFloor();
        add(false);
        // shadows by lamplight, soft: the nearest columns, everyone who is there, and the pulpit on its floor
        const n = 4 * dpr, bw = Math.ceil(W / n), bh = Math.ceil(H / n), b = st.buf.dark; if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
        const g2 = b.getContext('2d'); g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, bw, bh); g2.setTransform(1 / n, 0, 0, 1 / n, 0, 0);
        const lay = (P) => { const q = floor(P); if (q.length > 2) trace(g2, q); };
        g2.fillStyle = `rgba(3,4,10,${(.52 * (1 - sunA)).toFixed(3)})`; g2.beginPath();
        COLX.forEach((x) => { if (Math.abs(x) > 16) return; ROWS.slice(0, 2).forEach((z) => { const ez = z - 106.4, l = Math.hypot(x, ez), ux = x / l, uz = ez / l; lay([[x - uz * CR, z + ux * CR], [x + uz * CR, z - ux * CR], [x + uz * .6 + ux * 7, z - ux * .6 + uz * 7], [x - uz * .6 + ux * 7, z + ux * .6 + uz * 7]]); }); });
        g2.fill(); g2.beginPath();
        people.forEach((f) => { const dx = f.x - PX, dz = f.z - 107, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, w = .42, e = 1.35 * (1 - sunA) + .5; lay([[f.x - uz * w - ux * .1, f.z + ux * w - uz * .1], [f.x + uz * w - ux * .1, f.z - ux * w - uz * .1], [f.x + uz * .2 + ux * e, f.z - ux * .2 + uz * e], [f.x - uz * .2 + ux * e, f.z + ux * .2 + uz * e]]); });
        g2.fillStyle = `rgba(4,3,6,${(.42 - .1 * sunA).toFixed(3)})`; g2.fill();
        for (let i = 0; i < 3; i++) { const e = .06 + i * .13; g2.beginPath(); lay([[PX - PW - e, zS(1) - e], [PX + PW + e * 1.6, zS(1) - e], [PX + PW + e * 2, ZQ], [PX - PW - e, ZQ]]); g2.fillStyle = 'rgba(4,3,5,.26)'; g2.fill(); }
        c.drawImage(b, 0, 0, bw * n, bh * n);
      }

      // the low sun through the open front: one sheet of light on the floor, cut by the columns, the edge of the roof and
      // the shape of everyone who sits in it
      function sunFloor() {
        const q = .5, b = st.buf.sun, bw = Math.ceil(W * q), bh = Math.ceil(H * q); if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
        const g = b.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, bw, bh); g.setTransform(q, 0, 0, q, 0, 0);
        const zE = ZH + (COLH + .15) / SD, z0 = Math.max(near, 20), y0 = Math.min(H * 1.2, Y(0, z0)), yE = Y(0, zE), gr = g.createLinearGradient(0, y0, 0, yE);
        gr.addColorStop(0, `rgba(255,206,140,${.44 * sunA})`); gr.addColorStop(.8, `rgba(255,202,136,${.4 * sunA})`); gr.addColorStop(.95, `rgba(255,196,130,${.32 * sunA})`); gr.addColorStop(1, 'rgba(255,186,110,0)');
        g.fillStyle = gr; g.fillRect(0, yE, W, H - yE);
        g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.93)'; g.beginPath();
        const Lz = COLH / SD, w = CR * 1.25;
        ROWS.forEach((rz) => COLX.forEach((x) => { const P = floor([[x - w, rz], [x + w, rz], [x + w + SX * Lz, rz + Lz], [x - w + SX * Lz, rz + Lz]]); if (P.length > 2 && Math.max(...P.map((v) => v[0])) > 0 && Math.min(...P.map((v) => v[0])) < W) trace(g, P); }));
        people.forEach((f) => { if (f.z < ZH - 14) return; const h = f.o.h * mix(1, .74, f.bow / (BOWS - 1)); const P = floor([[-.42, 0], [-.27, .42], [-.13, .7], [-.12, .9], [.12, .9], [.13, .7], [.27, .42], [.42, 0]].map(([u, y]) => [f.x + u + SX / SD * y * h, f.z + y * h / SD])); if (P.length > 2) trace(g, P); });
        g.fill();
        { g.beginPath(); trace(g, floor([[PX - PW, zS(1)], [PX + PW, zS(1)], [PX + PW + 3, 112], [PX - PW, 112]])); g.fill(); }
        c.drawImage(b, 0, 0, W, H);
      }

      function ceiling() {
        if (cy > CEIL) return;
        const yc = Y(CEIL, ZQ), z0 = Math.max(ZH, near), g = c.createLinearGradient(0, 0, 0, yc), wd = mixc([.27, .24, .22], [.36, .27, .19], k1);
        const at = (y) => { const z = cz + (CEIL - cy) * F / Math.max(1, hy - y); return z < ZH ? null : rgb(shade(wd, sky(z).map((v) => v * mix(.55, .8, k2)), 0, -1, 0, cx, CEIL, z)); };
        for (let i = 0; i <= 8; i++) { const v = at(yc * i / 8); if (v) g.addColorStop(i / 8, v); }
        const yt = Math.max(0, Y(CEIL, z0)); c.fillStyle = g; c.fillRect(0, yt, W, yc - yt);
        c.beginPath(); for (let x = -36; x < 36; x += 1) { const P = [[X(x, z0), Y(CEIL, z0)], [X(x + .3, z0), Y(CEIL, z0)], [X(x + .3, ZQ), yc], [X(x, ZQ), yc]]; trace(c, P); } c.fillStyle = 'rgba(4,3,4,.36)'; c.fill(); // the joists
        c.strokeStyle = `rgba(255,214,160,${.05 + .06 * k2})`; c.lineWidth = dpr; c.beginPath(); for (let x = -36; x < 36; x += 1) { c.moveTo(X(x + .3, z0), Y(CEIL, z0)); c.lineTo(X(x + .3, ZQ), yc); } c.stroke();
        add(true); pool(0, 106.4, 5, st.fire, .3 * fk * (1 - .5 * k2), CEIL); if (hA > 0) pool(hx, 105.5, 6, st.pale, .14 * hA, CEIL); add(false);
      }

      function qibla() {
        const z = ZQ, k = F / (z - cz), y0 = Y(CEIL, z), y1 = Y(0, z), pl = [.7, .6, .48], a = sky(z), g = c.createLinearGradient(0, 0, W, 0);
        for (let i = 0; i <= 18; i++) g.addColorStop(i / 18, rgb(shade(pl, a, 0, 0, -1, cx + (i / 18 * W - XC) / k, 2.7, z)));
        c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
        for (let x = -54; x < 54; x += 12) { const sx = X(x, z); if (sx < W && sx + 12 * k > 0) c.drawImage(st.wall, sx, y0, 12 * k + .5, y1 - y0); }
        const v = c.createLinearGradient(0, y0, 0, y1); v.addColorStop(0, 'rgba(8,6,10,.72)'); v.addColorStop(.36, 'rgba(8,6,10,.08)'); v.addColorStop(.8, 'rgba(8,6,10,0)'); v.addColorStop(1, 'rgba(8,6,10,.5)'); c.fillStyle = v; c.fillRect(0, y0, W, y1 - y0);
        // the mihrab: a round-headed recess in a moulded frame, empty
        const x0 = X(-NICHE.w, z), x1 = X(NICHE.w, z), xm = (x0 + x1) / 2, sp = Y(NICHE.spring, z), R = NICHE.w * k;
        const arch = (o) => { c.beginPath(); c.moveTo(x0 - o, y1); c.lineTo(x0 - o, sp); c.arc(xm, sp, R + o, Math.PI, 0); c.lineTo(x1 + o, y1); c.closePath(); };
        add(true); halo(xm, Y(4, z), 5 * k, st.fire, .3 * fk * (1 - .5 * k2)); if (hA > 0) halo(X(hx, z), Y(h0 + 1.6, z), 5.4 * k, st.pale, .24 * hA * (1 - .4 * k2)); add(false);
        arch(.34 * k); c.fillStyle = 'rgba(10,6,5,.4)'; c.fill();
        arch(.3 * k); c.fillStyle = rgb(mixc(shade(pl, a, 0, .25, -1, 0, 2.8, z - .3), [255, 226, 170], .1)); c.fill();
        c.strokeStyle = 'rgba(24,13,8,.42)'; c.lineWidth = Math.max(1, .022 * k); c.beginPath(); // its stones
        for (let i = 0; i <= 14; i++) { const an = Math.PI * (1 + i / 14); c.moveTo(xm + Math.cos(an) * R, sp + Math.sin(an) * R); c.lineTo(xm + Math.cos(an) * (R + .3 * k), sp + Math.sin(an) * (R + .3 * k)); }
        for (let y = .3; y < NICHE.spring; y += .4) [x0 - .3 * k, x1].forEach((x) => { c.moveTo(x, Y(y, z)); c.lineTo(x + .3 * k, Y(y, z)); }); c.stroke();
        arch(.05 * k); c.fillStyle = 'rgba(18,10,7,.62)'; c.fill();
        arch(0); c.save(); c.clip();
        const inn = shade([.56, .46, .35], a.map((q) => q * .8), 0, .1, -1, 0, 2.2, z - .1), ng = c.createLinearGradient(x0, 0, x1, 0); // a half-round: its two sides turn from the lamp
        [[0, .66], [.16, .34], [.42, .06], [.6, .1], [.86, .45], [1, .74]].forEach(([o, m]) => ng.addColorStop(o, rgb(mixc(inn, [7, 6, 10], m)))); c.fillStyle = ng; c.fillRect(x0, sp - R, x1 - x0, y1 - sp + R);
        c.strokeStyle = 'rgba(10,6,6,.4)'; c.lineWidth = Math.max(1, .03 * k); c.beginPath(); c.ellipse(xm, sp, R, R * .16, 0, 0, Math.PI); c.stroke(); c.strokeStyle = 'rgba(255,222,170,.14)'; c.beginPath(); c.ellipse(xm, sp + .035 * k, R, R * .16, 0, 0, Math.PI); c.stroke();
        for (let i = 1; i < 8; i++) { const an = Math.PI * (1 + i / 8); c.strokeStyle = 'rgba(8,5,6,.2)'; c.lineWidth = Math.max(1, .05 * k); c.beginPath(); c.moveTo(xm, sp + R * .1); c.lineTo(xm + Math.cos(an) * R, sp + Math.sin(an) * R); c.stroke(); } // the half-dome's ribs
        let nv = c.createLinearGradient(0, sp - R, 0, y1); nv.addColorStop(0, 'rgba(7,5,8,.74)'); nv.addColorStop(.3, 'rgba(7,5,8,.3)'); nv.addColorStop(.72, 'rgba(7,5,8,.05)'); nv.addColorStop(1, 'rgba(7,5,8,.4)'); c.fillStyle = nv; c.fillRect(x0, sp - R, x1 - x0, y1 - sp + R);
        const fl = c.createLinearGradient(0, y1 - .22 * k, 0, y1); fl.addColorStop(0, rgb(shade([.6, .48, .34], a, 0, 1, 0, 0, 0, z - .2))); fl.addColorStop(1, rgb(shade([.66, .54, .38], a, 0, 1, 0, 0, 0, z - .6))); c.fillStyle = fl; c.beginPath(); c.ellipse(xm, y1, R, .2 * k, 0, Math.PI, 0); c.fill(); // its floor
        c.restore();
        // the door to the left of the mihrab: two leaves of plank, a lit passage behind
        const d0 = X(DOOR.x - DOOR.hw, z), d1 = X(DOOR.x + DOOR.hw, z), dt = Y(DOOR.h, z), dw = d1 - d0; if (d1 < 0) return;
        c.fillStyle = rgb(mixc(shade([.6, .5, .4], a, 0, 0, -1, DOOR.x, 1.2, z - .3), [0, 0, 0], .1)); c.fillRect(d0 - .14 * k, dt - .2 * k, dw + .28 * k, y1 - dt + .2 * k);
        const ps = c.createLinearGradient(0, dt, 0, y1); ps.addColorStop(0, rgb([36 + 180 * doorO, 22 + 110 * doorO, 14 + 46 * doorO])); ps.addColorStop(1, rgb([22 + 220 * doorO, 14 + 150 * doorO, 10 + 80 * doorO])); c.fillStyle = ps; c.fillRect(d0, dt, dw, y1 - dt);
        const lf = dw / 2 * (1 - .8 * doorO), wd = shade([.4, .27, .16], a, 0, 0, -1, DOOR.x, 1.2, z - .2);
        [d0, d1 - lf].forEach((x) => { c.fillStyle = rgb(wd); c.fillRect(x, dt, lf, y1 - dt); c.strokeStyle = 'rgba(6,3,2,.5)'; c.lineWidth = Math.max(1, .025 * k); c.beginPath(); for (let i = 0; i <= 3; i++) { c.moveTo(x + lf * i / 3, dt); c.lineTo(x + lf * i / 3, y1); } [.35, 1.2, 2.1].forEach((y) => { c.moveTo(x, Y(y, z)); c.lineTo(x + lf, Y(y, z)); }); c.stroke(); });
      }

      function hasan() {
        const s = F / (hz - cz); if (hz - cz < .8) return;
        const x = X(hx, hz), y = Y(h0, hz), h = 1.8 * s;
        add(true); halo(x, y - h * .88, 2.2 * s, st.pale, .34 * hA * (1 - .35 * k2)); add(false);
        Holy.draw(c, { who: 'hasan', pose: climb >= 1 ? 'stand' : 'walk', phase: (sW + Math.max(0, hz - 103.6)) / 1.45, x, y, h, t, amb: mix(.42, .72, k2), glow: mix(.8, .5, k2), alpha: hA, sword: true, plain: true });
      }

      function pulpit() { // as in `hikam`: five steps up to a platform, a low back, two posts at the foot; he stands among them
        const wood = [.46, .3, .17], xa = PX - PW, xb = PX + PW, on = climb > 0 && hz >= zS(1); if (zS(1) - cz < .5) return;
        const fill = .3 * fk * (1 - .6 * k2) + .16 * hA, wd = (m, ny, nz, y, z) => shade(wood.map((v) => v * m), sky(z).map((v, i) => v * (ny > .5 ? 1.2 : 1) + fill * [1, .66, .38][i]), 0, ny, nz, PX, y, z); // the floor before it throws the lamp's light back
        const quad = (x0, x1, ya, za, yb, zb, col) => { poly([[X(x0, za), Y(ya, za)], [X(x1, za), Y(ya, za)], [X(x1, zb), Y(yb, zb)], [X(x0, zb), Y(yb, zb)]]); c.fillStyle = col; c.fill(); };
        const board = (x0, x1, ya, yb, z, col, n) => { quad(x0, x1, ya, z, yb, z, rgb(col)); c.drawImage(st.wood, (n * 71) % 200, (n * 23) % 50, 300, 40, X(x0, z), Y(yb, z), X(x1, z) - X(x0, z), Y(ya, z) - Y(yb, z)); };
        const zb = PZ + .5;
        board(xa, xb, 0, TOP + .72, zb, wd(.85, .3, -1, 2, zb), 1); quad(xa - .06, xb + .06, TOP + .72, zb, TOP + .82, zb, rgb(wd(1.5, .6, -1, 2.4, zb)));
        quad(xa, xb, TOP, PZ - .55, TOP, zb, rgb(wd(1.2, 1, 0, TOP, PZ)));
        for (let k = NS; k >= 1; k--) {
          const z = zS(k), y = TOP * k / NS, yl = TOP * (k - 1) / NS, s = F / (z - cz);
          if (on && hz >= z && (k === NS || hz < zS(k + 1))) hasan(); // before the riser in front of him, after the ones he has yet to climb
          if (k < NS && cy > y) { const q = c.createLinearGradient(0, Y(y, zS(k + 1)), 0, Y(y, z)), cl = wd(1.25, 1, 0, y, z); q.addColorStop(0, rgb(mixc(cl, [6, 4, 4], .55))); q.addColorStop(1, rgb(cl)); quad(xa, xb, y, z, y, zS(k + 1), q); }
          board(xa, xb, yl, y, z, wd(1 + .6 * k / NS, 0, -1, y, z), k + 2);
          const q = c.createLinearGradient(0, Y(y, z), 0, Y(yl, z)); q.addColorStop(0, 'rgba(6,3,2,.5)'); q.addColorStop(.3, 'rgba(6,3,2,.12)'); q.addColorStop(1, 'rgba(6,3,2,.34)'); c.fillStyle = q; c.fillRect(X(xa, z), Y(y, z), 2 * PW * s, (y - yl) * s); // the shade under the nosing
          const sl = sunAt(PX - .2, (y + yl) / 2, z) * .55; if (sl > .01) { add(true); const e = c.createLinearGradient(X(xa, z), 0, X(xb, z), 0); e.addColorStop(0, `rgba(255,176,96,${.5 * sl})`); e.addColorStop(1, `rgba(255,176,96,${.9 * sl})`); c.fillStyle = e; c.fillRect(X(xa, z), Y(y, z), 2 * PW * s, (y - yl) * s); add(false); }
          c.fillStyle = `rgba(255,216,150,${(.22 + .3 * k / NS * hA + .2 * k2).toFixed(3)})`; c.fillRect(X(xa, z), Y(y, z), 2 * PW * s, Math.max(1, .02 * s));
        }
        [-1, 1].forEach((d) => { // the rails and their posts
          const xr = PX + d * PW, zf = zS(1), za = PZ - .5, q = F / (zf - cz);
          poly([[X(xr, zf), Y(.1, zf)], [X(xr, zf), Y(.95, zf)], [X(xr, za), Y(TOP + .5, za)], [X(xr, za), Y(TOP - .1, za)]]); c.fillStyle = rgb(mixc(wd(.8, .3, -1, 1, 105), [8, 5, 4], .35)); c.fill();
          c.strokeStyle = rgb(mixc(wd(1.6, .8, -.5, 1.4, 105), [255, 206, 140], .25)); c.lineWidth = Math.max(1, .05 * F / (zf - cz)); c.beginPath(); c.moveTo(X(xr, zf), Y(.95, zf)); c.lineTo(X(xr, za), Y(TOP + .5, za)); c.stroke();
          const x = X(xr, zf), pc = wd(1.25, .1, -1, .8, zf), g = c.createLinearGradient(x - .065 * q, 0, x + .065 * q, 0), lit = sunAt(xr, .3, zf) * .4; g.addColorStop(0, rgb(mixc(pc, [255, 196, 122], .12 + lit))); g.addColorStop(.4, rgb(mixc(pc, [255, 196, 122], lit * .7))); g.addColorStop(1, rgb(mixc(pc, [6, 4, 4], .6)));
          c.fillStyle = g; c.fillRect(x - .065 * q, Y(1.08, zf), .13 * q, 1.08 * q);
          const kn = c.createRadialGradient(x - .035 * q, Y(1.17, zf), 0, x, Y(1.13, zf), .1 * q); kn.addColorStop(0, rgb(mixc(pc, [255, 220, 160], .6))); kn.addColorStop(1, rgb(mixc(pc, [10, 6, 4], .35))); c.fillStyle = kn; c.beginPath(); c.arc(x, Y(1.13, zf), .09 * q, 0, TAU); c.fill();
        });
      }

      function one({ o, z, s, bx, w, up, a, bow, x }) {
        const by = Y(0, z); if (by - 2 * s > H) return;
        const st0 = up > .5, set = st.tiles[o.k], T = st0 ? STAND : SIT, ky = st0 ? 1 - (1 - up) * .7 : 1 + up * .35, m = s * o.h / T.u, tw = T.w * m, th = T.h * m * ky, bob = st0 && w < 1 ? Math.abs(Math.sin((w * 5 + o.ph) * Math.PI)) * .035 * s : 0;
        const y = by + 6 * m - bob;
        const da = Math.hypot(x - hx, z - hz), rim = c01((.95 * hA / (1 + (da / 7.5) ** 2) + .55 * fk / (1 + ((x * x + (z - 106.4) ** 2) / 34))) * (1 - .5 * k2)), sun = o.sun * sunA;
        const back = z <= ZH ? 1 : .35 + .65 * Math.exp(-(z - ZH) / 22), dim = k1 * mix(.35 + .65 * back, 1, k2 * .6);
        const put = (set4, al) => {
          const im = (l, q) => { if (q > .015 && set4[l]) { c.globalAlpha = Math.min(1, al * q); c.drawImage(set4[l], -tw / 2, y - th, tw, th); } };
          if (dim * al < .99 || sun < .99) im(0, 1);
          im(1, dim); im(2, sun * .92); im(3, rim * (1 - .75 * sun));
        };
        c.save(); c.translate(bx, 0);
        if (st0) put(set.stand, a); else { const b = Math.min(BOWS - 1, Math.round(bow)); put(set.sit[b], a); }
        c.restore(); c.globalAlpha = 1;
      }

      function row(rz) {
        const s = F / (rz - cz), yb = Y(0, rz), yt = Y(COLH, rz), marble = [.8, .74, .64], a = sky(rz), side = a.map((v) => v * .42), shy = Y(COLH - (rz - ZH) * SD, rz);
        for (const x of COLX) {
          const x0 = X(x - CR, rz), x1 = X(x + CR, rz), wd = x1 - x0; if (x1 < -s * .3 || x0 > W + s * .3) continue;
          const cl = shade(marble, side.map((v) => v * 1.5), -1, 0, .35, x - CR, 2.6, rz), cm = shade(marble, a, 0, 0, -1, x, 2.6, rz - CR), cr = shade(marble, side, 1, 0, .35, x + CR, 2.6, rz);
          const stops = [[0, mixc(cl, [0, 0, 0], .3)], [.1, cl], [.34, mixc(cl, cm, .8)], [.52, cm], [.78, mixc(cm, cr, .6)], [.92, cr], [1, mixc(cr, [0, 0, 0], .35)]], xm = (x0 + x1) / 2;
          const round = (rx, lift = 0) => { const q = c.createLinearGradient(xm - rx, 0, xm + rx, 0); stops.forEach(([o, col]) => q.addColorStop(o, rgb(lift ? mixc(col, [255, 206, 140], lift) : col))); return q; };
          const sq = (y) => Math.max(0, cy - y) / (rz - cz); // how open a level circle looks from the camera's height
          const drum = (r, h0, h1) => { // a round step of the foot: its side, its upper face, the lit edge of it
            const rx = r * s, a0 = Y(h0, rz), a1 = Y(h1, rz), body = new Path2D();
            body.moveTo(xm - rx, a1); body.lineTo(xm - rx, a0); body.ellipse(xm, a0, rx, rx * sq(h0), 0, Math.PI, 0, true); body.lineTo(xm + rx, a1); body.ellipse(xm, a1, rx, rx * sq(h1), 0, 0, Math.PI, true); body.closePath();
            c.fillStyle = round(rx, .1 * sunA); c.fill(body);
            c.fillStyle = 'rgba(8,6,8,.26)'; c.fill(body);
            c.fillStyle = round(rx, .06 + .1 * k2); c.beginPath(); c.ellipse(xm, a1, rx, rx * sq(h1), 0, 0, TAU); c.fill();
            c.strokeStyle = `rgba(255,232,196,${.12 + .16 * k2})`; c.lineWidth = Math.max(1, .016 * s); c.beginPath(); c.ellipse(xm, a1, rx, rx * sq(h1), 0, .15, Math.PI - .15); c.stroke();
            return body;
          };
          const step = drum(CR * 1.6, 0, .22); drum(CR * 1.28, .22, .34);
          const g = round(wd / 2), yf = Y(.34, rz); c.fillStyle = g; c.fillRect(x0, yt, wd, yf - yt); const cap0 = new Path2D(); cap0.ellipse(xm, yf, wd / 2, wd / 2 * sq(.34), 0, 0, Math.PI); c.fill(cap0); if (s > 7) { c.fillStyle = 'rgba(4,4,8,.42)'; c.fill(cap0); c.fillStyle = g; } // the round end of the shaft, as dark as the shaft above it
          const w = wd * .3, cap = Y(COLH - .42, rz);
          c.beginPath(); c.moveTo(x0, cap); c.lineTo(x0 - w, yt + .16 * s); c.lineTo(x0 - w * 1.15, yt); c.lineTo(x1 + w * 1.15, yt); c.lineTo(x1 + w, yt + .16 * s); c.lineTo(x1, cap); c.closePath(); c.fill();
          if (s > 7) c.drawImage(st.col, x0, yt, wd, yf - yt);
          if (sunA > .01 && shy < yb) { const sk = sunAt(x - .1, .8, rz); if (sk > .01) { add(true); c.globalAlpha = .62 * sk; c.drawImage(st.sunCol, x0, shy - .5 * s, wd, Math.max(0, yf - shy + .5 * s)); c.save(); c.clip(step); c.drawImage(st.sunCol, 0, 40, 64, 88, xm - CR * 1.6 * s, yf + .12 * s, CR * 3.2 * s, .6 * s); c.restore(); add(false); c.globalAlpha = 1; } }
          c.fillStyle = 'rgba(0,0,0,.36)'; c.fillRect(x0 - w, yt + .16 * s, wd + 2 * w, Math.max(1, .035 * s)); c.fillRect(x0, cap, wd, Math.max(1, .05 * s));
          c.fillStyle = `rgba(255,232,196,${.1 + .16 * k2})`; c.fillRect(x0 - w * 1.15, yt, wd + 2.3 * w, Math.max(1, .03 * s));
        }
        const n = .22, zf = rz - n; // the beam on the column heads: its under side, then its face with the ends of the joists
        if (zf - cz > .3 && cy < CEIL) {
          const u = Y(COLH, rz + n), v = Y(COLH, zf), t0 = Y(CEIL, zf), q = c.createLinearGradient(0, 0, W, 0), k = F / (zf - cz);
          for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, rgb(shade([.46, .32, .21], a.map((e) => e * .5), 0, -1, .4, cx + (i / 8 * W - XC) / k, COLH, rz))); c.fillStyle = q; c.fillRect(0, v, W, u - v);
          const g = c.createLinearGradient(0, t0, 0, v), f = shade([.42, .3, .2], a.map((e) => e * mix(1.9, 1, k2)), 0, 0, -1, cx, 6.7, zf); g.addColorStop(0, rgb(mixc(f, [4, 3, 5], .6))); g.addColorStop(.5, rgb(f)); g.addColorStop(1, rgb(mixc(f, [255, 220, 170], .06))); c.fillStyle = g; c.fillRect(0, t0, W, v - t0);
          for (let x = -48; x < 48; x += 6) { const sx = X(x, zf); if (sx < W && sx + 6 * k > 0) c.drawImage(st.wood, sx, t0, 6 * k, v - t0); }
          c.fillStyle = `rgba(255,206,146,${.1 + .12 * k2})`; c.fillRect(0, v - Math.max(1, .025 * k), W, Math.max(1, .025 * k));
        }
        c.globalAlpha = 1;
        const y0 = Math.max(0, Y(CEIL, rz)), hz2 = c.createLinearGradient(0, y0, 0, yb), hc = k2 > .01 ? mixc([58, 72, 112], [222, 190, 150], k2) : [58, 72, 112], ha = .05 + .05 * k2 * (cz < 90 ? 1 : .4); // the air between this row and the next
        hz2.addColorStop(0, rgb(hc, ha * .3)); hz2.addColorStop(.7, rgb(hc, ha)); hz2.addColorStop(1, rgb(hc, 0)); c.fillStyle = hz2; c.fillRect(0, y0, W, yb - y0);
      }

      function lamp(l) {
        const d = l.z - cz; if (d < .8) return;
        const s = F / d, x = X(l.x + Math.sin(t * .7 + l.x) * .012, l.z), y = Y(l.y, l.z); if (x < -3 * s || x > W + 3 * s) return;
        c.strokeStyle = 'rgba(60,46,32,.85)'; c.lineWidth = Math.max(.6, .022 * s); c.beginPath(); c.moveTo(X(l.x, l.z), Y(CEIL, l.z)); c.lineTo(x, y - .3 * s); c.moveTo(x, y - .3 * s); c.lineTo(x - .15 * s, y); c.moveTo(x, y - .3 * s); c.lineTo(x + .15 * s, y); c.stroke();
        const b = shade([.5, .36, .2], sky(l.z), 0, 0, -1, l.x, l.y, l.z), g = c.createLinearGradient(x - .16 * s, 0, x + .16 * s, 0); g.addColorStop(0, rgb(mixc(b, [255, 214, 150], .25))); g.addColorStop(1, rgb(mixc(b, [0, 0, 0], .5))); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, .16 * s, .09 * s, 0, 0, Math.PI); c.fill();
        if (!l.lit) return;
        const day = 1 - .45 * k2;
        add(true); halo(x, y - .08 * s, .9 * s, st.fire, .8 * fk * day); halo(x, y - .07 * s, .15 * s, st.glow, .95); halo(x, y, Math.min(W * .3, 3.2 * s), st.fire, .15 * fk * day); add(false);
      }

      function facade() { // the front of the hall seen from the court: plaster in the sun, a shade under the eave, the parapet
        const z = ZH, s = F / (z - cz), yt = Y(WALL, z), ye = Y(CEIL - .25, z), yl = Y(COLH, z), g = c.createLinearGradient(0, 0, W, 0), a = mixc([.5, .44, .38], [.98, .78, .54], sunA);
        for (let i = 0; i <= 4; i++) g.addColorStop(i / 4, rgb([.68, .55, .41].map((v, j) => tone(v * a[j] * mix(1.12, .72, i / 4)))));
        const wall = () => { for (let x = -54; x < 54; x += 6) { const sx = X(x, z); if (sx < W && sx + 6 * s > 0) c.drawImage(st.wall, (x + 54) % 12 * 80, 60, 480, 120, sx, yt, 6 * s + .5, yl - yt); } };
        c.fillStyle = g; c.fillRect(0, yt, W, yl - yt); wall();
        let q = c.createLinearGradient(0, ye, 0, yl); q.addColorStop(0, 'rgba(26,14,10,.72)'); q.addColorStop(1, 'rgba(26,14,10,.3)'); c.fillStyle = q; c.fillRect(0, ye, W, yl - ye);
        c.fillStyle = 'rgba(40,22,14,.8)'; for (let x = -54; x < 54; x += 1) { const sx = X(x, z); if (sx > -s && sx < W) c.fillRect(sx, ye - .02 * s, .3 * s, .26 * s); } // the joists' ends and the light on them
        c.fillStyle = `rgba(255,214,150,${.5 * sunA})`; for (let x = -54; x < 54; x += 1) { const sx = X(x, z); if (sx > -s && sx < W) c.fillRect(sx, ye - .02 * s, .08 * s, .22 * s); }
        c.fillStyle = 'rgba(255,232,190,.45)'; c.fillRect(0, ye - .1 * s, W, Math.max(1, .05 * s));
        [.42, .3].forEach((o, i) => { c.fillStyle = i ? 'rgba(255,230,188,.34)' : 'rgba(40,22,14,.3)'; c.fillRect(0, yt + o * s, W, Math.max(1, .05 * s)); });
        for (let x = -54; x < 54; x += 1.5) { // stepped merlons, their right sides in shade
          const m0 = X(x, z), w = .95 * s; if (m0 + w < 0 || m0 > W) continue;
          c.fillStyle = g; c.fillRect(m0, yt - .38 * s, w, .4 * s); c.fillRect(m0 + w * .25, yt - .72 * s, w * .5, .36 * s);
          c.fillStyle = 'rgba(48,26,18,.42)'; c.fillRect(m0 + w * .86, yt - .38 * s, w * .14, .38 * s); c.fillRect(m0 + w * .64, yt - .72 * s, w * .11, .34 * s);
          c.fillStyle = 'rgba(255,238,204,.5)'; c.fillRect(m0, yt - .38 * s, w * .25, Math.max(1, .03 * s)); c.fillRect(m0 + w * .25, yt - .72 * s, w * .5, Math.max(1, .03 * s));
        }
      }

      function silver() { // the hall behind goes soft, and the cloth with the coins lies sharp in the sun
        const k = smooth(seg(p, .608, .628)) * (1 - smooth(seg(p, .738, .755))), d = HEAP.z - cz;
        if (k > .01) {
          const b = st.buf.soft, n = 4.4 * dpr, bw = Math.ceil(W / n), bh = Math.ceil(H / n); if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
          const g = b.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, bw, bh); g.imageSmoothingQuality = 'high'; g.drawImage(st.cv, 0, 0, bw, bh);
          const y0 = Y(0, 104.6) / H, y1 = Y(0, HEAP.z + .25) / H, m = g.createLinearGradient(0, 0, 0, bh); m.addColorStop(c01(y0), 'rgba(0,0,0,0)'); m.addColorStop(c01(Math.max(y0 + .01, y1)), 'rgba(0,0,0,1)');
          const o = 2.5 * n, x0 = X(3 - CR * 1.6, 103.5) - o, x1 = X(3 + CR * 1.6, 103.5) + o, yt = Y(.36, 103.5) - o, yb = Y(0, 103.5), ry = CR * 1.6 * F * cy / (103.5 - cz) ** 2 + o; // the floor sharpens toward the silver; the foot of the column, which stands behind it, does not
          g.globalCompositeOperation = 'destination-out'; g.fillStyle = m; g.beginPath(); g.rect(0, 0, bw, bh); g.moveTo(x0 / n, yt / n); g.lineTo(x0 / n, yb / n); g.ellipse((x0 + x1) / 2 / n, yb / n, (x1 - x0) / 2 / n, ry / n, 0, Math.PI, 0, true); g.lineTo(x1 / n, yt / n); g.closePath(); g.fill('evenodd');
          [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]].forEach(([u, v], i) => { c.globalAlpha = k / (i + 1); c.drawImage(b, u * n, v * n, W, H); }); c.globalAlpha = 1; // four taps, so no grid of the small copy shows
        }
        if (p < .602 || p > .765) return; // laid and lifted while the floor there is out of the frame
        const s = HT.m * F / d / HT.w, ky = c01(cy / d) / .56, x = X(HEAP.x, HEAP.z), y = Y(0, HEAP.z);
        c.drawImage(st.heap.cv, x - HT.cx * s, y - HT.cy * s * ky, HT.w * s, HT.h * s * ky);
        add(true);
        st.heap.glints.forEach(([gx, gy], i) => { const v = Math.max(0, Math.sin(p * 90 + i * 2.3 + Math.sin(t * .6 + i) * .4)) ** 8, R = 34 * s; if (v < .03) return; const px = x + (gx - HT.cx) * s, py = y + (gy - HT.cy) * s * ky; halo(px, py, R, st.glow, v); });
        add(false);
      }

      function air() { // the low sun standing in the hall's dust, and the light round him
        add(true);
        if (sunA > .01) {
          const n = 10 * dpr, b = st.buf.air, bw = Math.ceil(W / n), bh = Math.ceil(H / n); if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
          const g = b.getContext('2d'), zF = 79.5, z0 = Math.max(zF, cz + 1.2), zE = ZH + COLH / SD; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, bw, bh); g.setTransform(1 / n, 0, 0, 1 / n, 0, 0); g.globalCompositeOperation = 'lighter';
          if (zE > z0 + 1 && k2 > 0) for (let i = -6; i < 6; i++) { // one slab of lit air through each bay
            const ax = 6 * i - 3 + .4, bx = 6 * i + 3 - .4, sl = (x, y, z) => [X(x + SX * (z - zF), z), Y(y, z)], h1 = COLH - (z0 - ZH) * SD;
            const P = [sl(ax, 0, z0), sl(bx, 0, z0), sl(bx, h1, z0), sl(ax, h1, z0)], e0 = sl(ax, 0, zE), e1 = sl(bx, 0, zE);
            if (Math.max(P[1][0], e1[0]) < 0 || Math.min(P[0][0], e0[0]) > W) continue;
            const q = g.createLinearGradient(P[3][0], P[3][1], e0[0], e0[1]); q.addColorStop(0, `rgba(255,206,140,${.085 * sunA})`); q.addColorStop(.7, `rgba(255,196,126,${.05 * sunA})`); q.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = q;
            [[P[3], P[2], e1, e0], [P[0], P[3], e0], [P[1], P[2], e1]].forEach((f) => { g.beginPath(); trace(g, f); g.fill(); });
          }
          c.globalAlpha = 1 - smooth(seg(p, .575, .598)) * (1 - smooth(seg(p, .767, .8))); // among the slabs their near ends would show c.drawImage(b, 0, 0, bw * n, bh * n); c.globalAlpha = 1;
          for (const [u, v, w, ph] of st.motes) { const z = mix(Math.max(z0, cz + .7), Math.min(zE, cz + 22), u * u), d = z - cz, x = cx + (w - .5) * d * 1.5 + Math.sin(t * .2 + ph) * .1, y = .1 + v * 3.4 + Math.sin(t * .13 + ph) * .1, l = sunAt(x, y, z); if (l > .05) halo(X(x, z), Y(y, z), Math.max(1.3 * dpr, Math.min(5 * dpr, .012 * F / d)), st.pale, .75 * l); }
        }
        if (hA > 0 && hz - cz > 1) { const s = F / (hz - cz), y = Y(h0 + 1.62, hz); halo(X(hx, hz), y, 6 * s, st.pale, .15 * hA * (1 - .3 * k2)); }
        add(false);
      }

      function frameUp() { // the frame: calm behind the words, darker edges, a fine grain
        let g;
        if (!tall) { g = c.createRadialGradient(W * .84, H * .2, 0, W * .84, H * .2, W * .42); const a = .3 + .34 * k2; g.addColorStop(0, `rgba(7,7,12,${a})`); g.addColorStop(.5, `rgba(7,7,12,${a * .72})`); g.addColorStop(1, 'rgba(7,7,12,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
        else { const a = .94 * smooth(seg(p, .608, .628)) * (1 - smooth(seg(p, .738, .755))); if (a > .01) { g = c.createLinearGradient(0, H * .2, 0, H * .36); g.addColorStop(0, `rgba(7,7,12,${a})`); g.addColorStop(1, 'rgba(7,7,12,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } } // on a phone the pulpit's top is behind the words: kept dark
        const mx = tall ? W / 2 : W * .42; g = c.createRadialGradient(mx, H * .58, Math.min(W, H) * .32, mx, H * .58, Math.hypot(W, H) * .68); g.addColorStop(0, 'rgba(4,5,12,0)'); g.addColorStop(1, `rgba(4,5,12,${.72 - .16 * Math.max(k1 * .8, k2)})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
        st.pat = st.pat || c.createPattern(grainTile(), 'repeat');
        c.globalCompositeOperation = 'overlay'; c.globalAlpha = .075; c.fillStyle = st.pat; c.fillRect(0, 0, W, H); add(false); c.globalAlpha = 1;
      }
    },
  };
})();
