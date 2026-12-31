// الأئمّة الاثنا عشر: a hero name per Imam, the chain of the twelve, an emblem that steps down it, and behind each name
// one small painting of his place in its own hour. All twelve come from one kit: a pinhole camera in metres (x across,
// y up, z away), one light for sun or moon, warm point lights for lamps. The land of a place is painted once into a
// cached canvas (three are kept); the sky behind it, the flames, the water's glints and a slow drift are drawn live.
// No figure stands in any of them and no text is drawn on the canvas.
// p: place i comes in at .05 + i * .072 (its crossfade begins .02 before) and holds until the next; the twelfth stays.
(() => {
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, css) => { const e = document.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css; return e; };
const f4 = (v) => v.toFixed(4);

// The Imams: a hero name per Imam on one side, the chain on the other, and «the book and the weapon»
// travelling down it. Years and resting places as al-Kafi / al-Irshad give them.
const IMAMS = [ // name, title, when he passed (al-Kafi), age, resting place
  ['عليّ بن أبي طالب', 'أمير المؤمنين', '٢١ رمضان ٤٠ هـ', 'ثلاث وستين سنة', 'الغريّ، النجف'],
  ['الحسن بن عليّ', 'المجتبى', 'آخر صفر ٤٩ هـ', 'سبع وأربعين سنة وأشهر', 'البقيع، المدينة'],
  ['الحسين بن عليّ', 'سيّد الشهداء', '١٠ محرّم ٦١ هـ', 'سبع وخمسين سنة وأشهر', 'كربلاء'],
  ['عليّ بن الحسين', 'زين العابدين، السجّاد', '٩٥ هـ', 'سبع وخمسين سنة', 'البقيع، المدينة'],
  ['محمد بن عليّ', 'الباقر', '١١٤ هـ', 'سبع وخمسين سنة', 'البقيع، المدينة'],
  ['جعفر بن محمد', 'الصادق', 'شوّال ١٤٨ هـ', 'خمس وستين سنة', 'البقيع، المدينة'],
  ['موسى بن جعفر', 'الكاظم', '٦ رجب ١٨٣ هـ', 'أربع أو خمس وخمسين سنة', 'مقابر قريش، بغداد'],
  ['عليّ بن موسى', 'الرضا', 'صفر ٢٠٣ هـ', 'خمس وخمسين سنة', 'طوس، سناباد'],
  ['محمد بن عليّ', 'الجواد', 'آخر ذي القعدة ٢٢٠ هـ', 'خمس وعشرين سنة', 'مقابر قريش، عند جدّه موسى'],
  ['عليّ بن محمد', 'الهادي', '٢٦ جمادى الآخرة ٢٥٤ هـ', 'إحدى وأربعين سنة ونصف', 'سُرّ من رأى، في داره'],
  ['الحسن بن عليّ', 'العسكري', '٨ ربيع الأوّل ٢٦٠ هـ', 'ثمان وعشرين سنة', 'سُرّ من رأى، بجنب أبيه'],
  ['محمد بن الحسن', 'المهديّ المنتظر، عجّل الله فرجه', 'وُلد للنصف من شعبان ٢٥٥ هـ', '', '«وله قبل قيامه غيبتان»'],
];
(() => {
  const chain = $('#ln-chain'), hero = $('#ln-hero'), token = $('#ln-token');
  if (!chain) return;
  const N = IMAMS.length, at = (i) => .05 + i * .072, narrow = innerWidth <= 640, rowH = narrow ? 2.95 : 6.2, top0 = narrow ? 57 : 12, vh = narrow ? 'svh' : 'vh';
  IMAMS.forEach(([nm, tl, yr, age, pl], i) => {
    const a = at(i), b = i < N - 1 ? at(i + 1) : 1.2;
    const li = el('li', i === N - 1 ? 'ln-last' : '');
    li.innerHTML = `<b data-tr>${arNum(i + 1)}</b><span class="ln-nm" data-tr>${nm}</span><span class="ln-dt" data-tr>${i === N - 1 ? '٢٥٥ هـ' : yr.replace(/^.* (?=\S+ هـ$)/, '')}، ${pl.split('،')[0].replace('«وله قبل قيامه غيبتان»', 'الغيبة')}</span>`;
    li.dataset.fx = `o .3 1 ${f4(a - .01)} ${f4(a + .01)} | o 1 .62 ${f4(b - .01)} ${f4(b + .01)}`;
    li.lastChild.dataset.fx = `o 0 1 ${f4(a)} ${f4(a + .02)}`;
    chain.append(li);
    const h = el('div', 'ln-h');
    h.innerHTML = `<p class="ln-hn">${nm}</p><p class="ln-ht">${tl}</p><p class="ln-hd">${i === N - 1 ? yr : `مضى ${yr}، عن ${age}`}</p><p class="ln-hp">${pl}</p>`;
    h.dataset.fx = `o 0 1 ${f4(a - .012)} ${f4(a + .012)} | y 3vh 0vh ${f4(a - .012)} ${f4(a + .02)} out${i < N - 1 ? ` | o 1 0 ${f4(b - .02)} ${f4(b - .004)}` : ''}`;
    hero.append(h);
  });
  // an emblem for each Imam travels down the chain beside his name
  const EMB = [
    ['ذو الفقار', '<path class="ef" d="M52 12 C 46 30, 32 42, 10 48 L 17 42 L 6 45 C 28 38, 42 26, 48 10 Z"/><path d="M47 9 L56 17 M52 13 L59 6"/>'],
    ['الصلح', '<path d="M14 16 H46 a6 6 0 0 1 0 12 H18 a6 6 0 0 0 0 12 H50"/><path d="M20 22 H40 M22 34 H44"/><circle class="ef" cx="44" cy="47" r="6"/>'],
    ['راية كربلاء', '<path d="M18 58 V6"/><path class="ef-red" d="M18 8 C 30 4, 38 14, 52 10 V30 C 38 34, 30 24, 18 28 Z"/>'],
    ['المحراب', '<path d="M14 56 V30 C14 16, 32 6, 32 6 C32 6, 50 16, 50 30 V56"/><path d="M22 56 V34 C22 24, 32 16, 32 16 C32 16, 42 24, 42 34 V56"/><path d="M10 56 H54"/>'],
    ['باقر العلم', '<path class="ef" d="M8 46 C 20 40, 28 42, 32 48 C 36 42, 44 40, 56 46 V26 C 44 20, 36 22, 32 28 C 28 22, 20 20, 8 26 Z"/><path d="M32 28 V48 M32 20 V6 M25 18 L20 8 M39 18 L44 8"/>'],
    ['سراج العلم', '<path class="ef" d="M8 44 C 12 52, 38 52, 44 44 L 56 40 L 44 37 C 38 31, 14 31, 8 44 Z"/><path class="ef-fire" d="M54 35 C 51 28, 58 24, 56 16 C 63 24, 61 31, 57 35 Z"/>'],
    ['السجن', '<rect x="14" y="10" width="36" height="44" rx="3"/><path d="M23 10 V54 M32 10 V54 M41 10 V54 M14 32 H50"/>'],
    ['طوس', '<path d="M10 56 H54 M18 56 V42 H46 V56"/><path class="ef" d="M20 42 C 17 28, 30 22, 32 12 C 34 22, 47 28, 44 42 Z"/><path d="M32 12 V5"/>'],
    ['الجود', '<path d="M18 46 C 12 40, 12 30, 18 28 V18 a3 3 0 0 1 6 0 V28 V14 a3 3 0 0 1 6 0 V28 V16 a3 3 0 0 1 6 0 V30 L 39 25 a3 3 0 0 1 5 3 L 39 42 C 35 50, 25 52, 18 46 Z"/><circle class="ef" cx="46" cy="12" r="5"/>'],
    ['ملويّة سامرّاء', '<path d="M18 56 H46 L42 44 H22 Z M24 44 L27 32 H37 L40 44 M28 32 L30 20 H34 L36 32 M30 20 L31 10 H33 L34 20"/><path d="M32 10 V5"/>'],
    ['العسكر', '<path d="M22 56 L26 22 H38 L42 56 Z"/><path d="M22 22 H42 V15 H22 Z M24 15 V10 M32 15 V10 M40 15 V10"/><rect class="ef" x="29" y="30" width="6" height="8"/>'],
    ['الفجر المنتظر', '<path d="M6 46 H58"/><path class="ef" d="M17 46 A15 15 0 0 1 47 46 Z"/><path d="M32 24 V14 M19 31 L12 24 M45 31 L52 24"/>'],
  ];
  EMB.forEach(([lb, ic], i) => {
    const a = at(i), b = i < N - 1 ? at(i + 1) : 1.2;
    const em = el('span', 'em');
    em.innerHTML = `<svg viewBox="0 0 64 64">${ic}</svg><b data-tr>${lb}</b>`;
    em.dataset.fx = `o 0 1 ${f4(a - .02)} ${f4(a)}${i < N - 1 ? ` | o 1 0 ${f4(b - .03)} ${f4(b - .015)}` : ''}`;
    token.append(em);
  });
  // the emblem steps from row to row (vh), arriving at each Imam's window
  const tracks = [];
  for (let i = 1; i < N; i++) tracks.push(`y ${f4((i - 1) * rowH)}${vh} ${f4(i * rowH)}${vh} ${f4(at(i) - .03)} ${f4(at(i) - .005)} io`);
  token.style.top = `${top0}${vh}`;
  token.dataset.fx = tracks.join(' | ');
})();

// ---------- small helpers (the same as in Ali Life's kaaba.js and shrine.js) ----------
const NAR = innerWidth <= 640; // the breakpoint of line.css
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const tone = (x) => 255 * (1 - Math.exp(-1.15 * x));
const unit = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); };
const gen = (sd) => () => { sd = sd + 0x6d2b79f5 | 0; let q = Math.imul(sd ^ sd >>> 15, 1 | sd); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y, n = 4) => { let s = 0, a = .5; for (; n--; a *= .5) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; } return s; };
const hull = (P) => {
  const s = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = [], up = [];
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  for (const q of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = s.length - 1; i >= 0; i--) { const q = s[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  lo.pop(); up.pop();
  return lo.concat(up);
};
const SPR = {}; // a soft round of light in any colour, made once
const soft = (col) => SPR[col] || (SPR[col] = (() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  [[0, 1], [.12, .62], [.3, .27], [.55, .08], [.8, .015], [1, 0]].forEach(([o, a]) => q.addColorStop(o, `rgba(${col},${a})`));
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return cv;
})());
const add = (c, col, x, y, rw, a, rh = rw) => { if (a < .004) return; const k = c.globalAlpha; c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a) * k; c.drawImage(soft(col), x - rw, y - rh, rw * 2, rh * 2); c.globalAlpha = k; c.globalCompositeOperation = 'source-over'; };
const core = (c, x, y, r, a) => { const k = c.globalAlpha; c.globalAlpha = k * a; c.drawImage(soft('255,244,214'), x - r, y - r, r * 2, r * 2); c.globalAlpha = k; }; // the white heart of a flame, laid on and not added: added light turns green over gold
const trace = (c, P) => { c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.closePath(); };
const FIRE = '255,176,92', PALE = '214,226,240';
// turned bodies, bottom to top: [radius, height], smoothed through the given points
const turned = (K, n) => Array.from({ length: n + 1 }, (_, j) => {
  const f = j / n * (K.length - 1), i = Math.min(K.length - 2, f | 0), u = f - i, A = K[Math.max(0, i - 1)], B = K[i], C = K[i + 1], D = K[Math.min(K.length - 1, i + 2)];
  return [0, 1].map((q) => .5 * (2 * B[q] + (C[q] - A[q]) * u + (2 * A[q] - 5 * B[q] + 4 * C[q] - D[q]) * u * u + (3 * B[q] - A[q] - 3 * C[q] + D[q]) * u * u * u)).map((v, q) => (q ? v : Math.max(.04, v)));
});
const DRUM = [[8.4, 0], [8.4, 6], [8.9, 6.2], [8.9, 6.9], [8.4, 6.9]];
const DOME = turned([[8.4, 6.9], [9.5, 8.7], [10.1, 11.1], [10, 13.7], [9, 16.5], [7.2, 19.3], [4.8, 21.7], [2.4, 23.5], [.9, 24.9], [.3, 26.1]], 56);
const FINIAL = [[.18, 26.1], [.18, 26.8], [.62, 27.2], [.62, 27.6], [.18, 28], [.36, 28.5], [.05, 30.1]];
const MINAR = [[1.7, 0], [1.55, 24.4], [2.5, 25.8], [2.5, 27.4], [1.25, 27.4], [1.2, 32], [1.7, 32.3], ...turned([[1.45, 32.6], [1.6, 33.6], [1.15, 35], [.4, 36.2], [.08, 38]], 12)];
const PLASTER = [.74, .65, .52], MUD = [.62, .5, .37], SAND = [.6, .5, .37], LEAF = [.2, .25, .12];

// ---------- the kit: one camera, one light, and everything a place is built from ----------
function kit(cv, o) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height, dpr = W / innerWidth, U = NAR ? Math.min(W * 1.3, H * .6) : Math.min(H, W * .66);
  const F = U * o.f, CX = (NAR ? .5 : .3) * W, hy = (NAR ? o.hm : o.hy) * H, ch = o.ch, sun = unit(o.sun), fd = o.fog, pl = o.pl || [];
  const PJ = (x, y, z) => { const s = F / Math.max(z, .4); return [CX + x * s, hy + (ch - y) * s, s]; };
  const fg = (col, z) => mixc(col, o.haze || o.sky[2], (1 - Math.exp(-z / fd)) * .94);
  // the colour of a surface: sky light, sun or moon, and the lamps near the point it is asked for
  const shade = (alb, nx, ny, nz, x, y, z) => {
    const sd = Math.max(0, nx * sun[0] + ny * sun[1] + nz * sun[2]), sk = .62 + .38 * ny, L = [0, 1, 2].map((i) => o.amb[i] * sk + o.sunC[i] * sd);
    if (x !== undefined) for (const [lx, ly, lz, I, R] of pl) { const dx = lx - x, dy = ly - y, dz = lz - z, d2 = dx * dx + dy * dy + dz * dz, nl = (nx * dx + ny * dy + nz * dz) / Math.sqrt(d2 + .01); if (nl <= 0) continue; const k = I * nl / (1 + d2 / (R * R)); L[0] += k * o.lampC[0]; L[1] += k * o.lampC[1]; L[2] += k * o.lampC[2]; }
    return [tone(alb[0] * L[0]), tone(alb[1] * L[1]), tone(alb[2] * L[2])];
  };
  const K = { c, cv, W, H, U, F, CX, hy, ch, dpr, sun, PJ, fg, shade, o, flames: [] };
  const poly = (P, col) => { c.beginPath(); trace(c, P); c.fillStyle = col; c.fill(); };
  K.poly = poly;

  // the land: a heightfield lit by its slopes, painted as one soft surface (terrainRaster in core.js)
  K.land = (hf, af, z1 = 6000, grain = .2) => {
    const NS = 120, NK = 150, z0 = Math.max(1.2, ch * F / (H - hy) * .8), n = NS * (NK + 1), TX = new Float32Array(n), TY = new Float32Array(n), TC = new Float32Array(n * 3);
    for (let i = 0; i < NS; i++) {
      const z = z1 * (z0 / z1) ** (i / (NS - 1)), s = F / z, e = z * .006 + .05;
      for (let k = 0; k <= NK; k++) {
        const q = i * (NK + 1) + k, X = k / NK * W, x = (X - CX) / s, h = hf(x, z), a = (h - hf(x + e, z)) / e, b = (h - hf(x, z + e)) / e, l = 1 / Math.hypot(a, 1, b), v = fg(shade(af(x, z, h), a * l, l, b * l, x, h, z), z);
        TX[q] = X; TY[q] = hy + (ch - h) * s; TC[q * 3] = v[0]; TC[q * 3 + 1] = v[1]; TC[q * 3 + 2] = v[2];
      }
    }
    terrainRaster({}, c, W, H, NS, NK, 1, TX, TY, TC, grain);
  };
  // flat surfaces painted in thin strips so light can run across them: a wall along the view, a floor or ceiling, a wall facing us
  K.wallX = (x, z0, z1, y0, y1, fn) => {
    const a = CX + x * F / z0, b = CX + x * F / z1, lo = Math.max(0, Math.min(a, b)), hi = Math.min(W, Math.max(a, b)), st = Math.max(1.5, W / 900);
    for (let X = lo; X < hi; X += st) { const z = x * F / ((X + st / 2 - CX) || .01), s = F / z, t = hy + (ch - y1) * s, d = (y1 - y0) * s, g = c.createLinearGradient(0, t, 0, t + d); for (let i = 0; i < 7; i++) g.addColorStop(i / 6, rgb(fn(mix(y1, y0, i / 6), z))); c.fillStyle = g; c.fillRect(X, t, Math.min(st, hi - X) + .6, d); }
  };
  K.planeY = (y, x0, x1, z0, z1, fn) => {
    const a = hy + (ch - y) * F / z0, b = hy + (ch - y) * F / z1, lo = Math.max(0, Math.min(a, b)), hi = Math.min(H, Math.max(a, b)), st = Math.max(2, H / 420);
    for (let Y = lo; Y < hi; Y += st) { const z = (ch - y) * F / ((Y + st / 2 - hy) || .01), s = F / z, A = Math.max(0, CX + x0 * s), B = Math.min(W, CX + x1 * s); if (B <= A) continue; const g = c.createLinearGradient(A, 0, B, 0); for (let i = 0; i < 17; i++) g.addColorStop(i / 16, rgb(fn((mix(A, B, i / 16) - CX) / s, z))); c.fillStyle = g; c.fillRect(A, Y, B - A, Math.min(st, hi - Y) + .6); }
  };
  K.planeZ = (z, x0, x1, y0, y1, fn) => {
    const s = F / z, A = Math.max(0, CX + x0 * s), B = Math.min(W, CX + x1 * s), lo = Math.max(0, hy + (ch - y1) * s), hi = Math.min(H, hy + (ch - y0) * s), st = Math.max(2, H / 420);
    if (B <= A) return;
    for (let Y = lo; Y < hi; Y += st) { const y = ch - (Y + st / 2 - hy) / s, g = c.createLinearGradient(A, 0, B, 0); for (let i = 0; i < 25; i++) g.addColorStop(i / 24, rgb(fn((mix(A, B, i / 24) - CX) / s, y))); c.fillStyle = g; c.fillRect(A, Y, B - A, Math.min(st, hi - Y) + .6); }
  };
  // courses of brick or stone over any surface: at(u, v) in metres gives the screen point
  K.courses = (at, u0, u1, v0, v1, bw, bh, a, seed) => {
    const ln = new Path2D(), hi = new Path2D();
    for (let j = 0, v = v0; v < v1 - .01; j++, v += bh) for (let i = -1, u = u0 - (j % 2 ? bw / 2 : 0); u < u1; i++, u += bw) {
      const A = Math.max(u0, u), B = Math.min(u1, u + bw), V = Math.min(v1, v + bh); if (B - A < .02) continue;
      const P = [at(A, v), at(B, v), at(B, V), at(A, V)]; if (P.every((q) => q[0] < 0) || P.every((q) => q[0] > W) || P.every((q) => q[1] < 0)) continue;
      const k = hash(i + seed * 31, j + seed * 7) - .5; poly(P, k > 0 ? `rgba(255,236,206,${(k * a * .5).toFixed(3)})` : `rgba(0,0,8,${(-k * a * 1.3).toFixed(3)})`);
      ln.moveTo(P[0][0], P[0][1]); ln.lineTo(P[1][0], P[1][1]); ln.moveTo(P[1][0], P[1][1]); ln.lineTo(P[2][0], P[2][1]);
      hi.moveTo(P[3][0], P[3][1] + dpr); hi.lineTo(P[2][0], P[2][1] + dpr);
    }
    c.lineWidth = Math.max(.7, dpr * .9); c.strokeStyle = `rgba(0,0,6,${a})`; c.stroke(ln); c.strokeStyle = `rgba(255,236,206,${a * .22})`; c.stroke(hi);
  };
  // dressed stone: staggered courses of uneven length, thin joints; light(u, v) says how much the edges of a stone catch
  K.masonry = (at, u0, u1, v0, v1, bw, bh, seed, light) => {
    const joint = (j, i) => (i + (j % 2) / 2 + (hash(i + seed * 31, j) - .5) * .34) * bw, g = .009;
    for (let j = 0, v = v0; v < v1 - .01; j++, v += bh) for (let i = Math.floor(u0 / bw) - 1; joint(j, i) < u1; i++) {
      const A = Math.max(u0, joint(j, i) + g), B = Math.min(u1, joint(j, i + 1) - g); if (B - A < .03) continue;
      const lo = v + g, up = v + bh - g, P = [at(A, lo), at(B, lo), at(B, up), at(A, up)]; if (P.every((q) => q[0] < 0) || P.every((q) => q[0] > W) || P.every((q) => q[1] < 0) || P.every((q) => q[1] > H)) continue;
      const k = c01(light((A + B) / 2, up)), e = Math.max(.7, Math.abs(P[0][1] - P[3][1]) * .035), q = c.createLinearGradient(0, P[3][1], 0, P[0][1]);
      q.addColorStop(0, `rgba(196,214,246,${(.13 * k).toFixed(3)})`); q.addColorStop(.3, 'rgba(120,140,180,0)'); q.addColorStop(.7, 'rgba(0,0,8,0)'); q.addColorStop(1, 'rgba(0,0,8,.13)'); poly(P, q); // each face a little rounded: its top to the light, its foot in shade
      c.lineWidth = g * 2 * P[0][2]; c.strokeStyle = 'rgba(0,1,8,.42)'; c.beginPath(); trace(c, [at(A - g, v), at(B + g, v), at(B + g, v + bh), at(A - g, v + bh)]); c.stroke();
      c.lineWidth = e; c.strokeStyle = `rgba(206,222,250,${(.03 + .34 * k).toFixed(3)})`; c.beginPath(); c.moveTo(P[3][0], P[3][1] + e / 2); c.lineTo(P[2][0], P[2][1] + e / 2); c.stroke();
    }
  };
  const arch = (at, u, w, y0, ys, yt) => { const a = at(u - w, y0), b = at(u - w, ys), k1 = at(u - w * .94, mix(ys, yt, .72)), tp = at(u, yt), k2 = at(u + w * .94, mix(ys, yt, .72)), d = at(u + w, ys), e = at(u + w, y0); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.quadraticCurveTo(k1[0], k1[1], tp[0], tp[1]); c.quadraticCurveTo(k2[0], k2[1], d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); };
  K.arch = arch;

  // a building: the faces we can see, each darker at its foot, with arches, windows, battlements
  K.box = (b) => {
    const { x0, x1, z0, z1, h, alb } = b, S4 = [];
    if (ch > h) { const P = [PJ(x0, h, z0), PJ(x1, h, z0), PJ(x1, h, z1), PJ(x0, h, z1)], g = c.createLinearGradient(P[0][0], 0, P[1][0], 0), l = fg(shade(alb, 0, 1, 0, (x0 + x1) / 2, h, z0), z0); g.addColorStop(0, rgb(l.map((v) => v * 1.06))); g.addColorStop(1, rgb(l.map((v) => v * .86))); poly(P, g); }
    if (x0 > 0) S4.push([[x0, z1], [x0, z0], -1, 0]); if (x1 < 0) S4.push([[x1, z0], [x1, z1], 1, 0]);
    S4.push([[x0, z0], [x1, z0], 0, -1]);
    S4.forEach(([[ax, az], [bx, bz], nx, nz]) => {
      const at = (u, y) => PJ(mix(ax, bx, u), y, mix(az, bz, u)), len = Math.hypot(bx - ax, bz - az), P = [at(0, 0), at(1, 0), at(1, h), at(0, h)], s = P[0][2];
      if (P.every((q) => q[0] < 0) || P.every((q) => q[0] > W)) return;
      const col = (u, y) => { const X = mix(ax, bx, u), Z = mix(az, bz, u); return fg(b.gold ? K.gold(nx, .1, nz, X, y, Z) : shade(alb, nx, 0, nz, X, y, Z), Z); };
      const g = c.createLinearGradient(P[0][0], 0, P[1][0], 0); for (let i = 0; i < 9; i++) g.addColorStop(i / 8, rgb(col(i / 8, h * .5))); poly(P, g);
      const v = c.createLinearGradient(0, Math.max(P[0][1], P[1][1]), 0, Math.min(P[2][1], P[3][1])); v.addColorStop(0, 'rgba(0,0,8,.34)'); v.addColorStop(.35, 'rgba(0,0,8,.1)'); v.addColorStop(1, 'rgba(255,244,220,.05)'); poly(P, v);
      const mid = col(.5, h * .5), edge = rgb(mid.map((q) => Math.min(255, q * 1.45 + 10)), .75);
      if (b.course && s > 3 * dpr) K.courses((u, w) => at(u / len, w), 0, len, 0, h, b.course * 2, b.course, .16, x0 | 0);
      if (b.arch) {
        const [n0, w, ah] = b.arch, nn = Math.max(1, Math.round(n0 * len / Math.max(x1 - x0, z1 - z0)));
        c.beginPath(); for (let i = 0; i < nn; i++) arch(at, (i + .5) / nn, w / len, 0, ah * .6, ah);
        const q = c.createLinearGradient(0, at(.5, 0)[1], 0, at(.5, ah)[1]), dk = mid.map((k) => k * .42), lk = b.glow || 0;
        q.addColorStop(0, rgb(mixc(dk, [255, 190, 104], .8 * lk))); q.addColorStop(1, rgb(mixc(dk.map((k) => k * .7), [150, 84, 40], .7 * lk))); c.fillStyle = q; c.fill(); c.strokeStyle = edge; c.lineWidth = Math.max(.6, .14 * s); c.stroke();
      }
      if (b.big && nz) {
        const [w, ah] = b.big, a0 = at(.5, 0), a1 = at(.5, ah), q = c.createLinearGradient(0, a0[1], 0, a1[1]), lk = b.glow || 0;
        [[.045, .965], [.11, .905]].forEach(([u, r]) => { c.beginPath(); [[u, 0], [u, h * r], [1 - u, h * r], [1 - u, 0]].forEach(([m, y], i) => { const e = at(m, y); if (i) c.lineTo(e[0], e[1]); else c.moveTo(e[0], e[1]); }); c.strokeStyle = edge; c.lineWidth = Math.max(.7, .16 * s); c.stroke(); });
        c.beginPath(); arch(at, .5, w / len, 0, ah * .62, ah);
        q.addColorStop(0, rgb(mixc(mid.map((k) => k * .4), [255, 206, 124], lk))); q.addColorStop(.6, rgb(mixc(mid.map((k) => k * .3), [196, 120, 54], lk))); q.addColorStop(1, rgb(mixc(mid.map((k) => k * .25), [70, 54, 42], lk))); c.fillStyle = q; c.fill(); c.stroke();
        if (lk) add(c, FIRE, a0[0], mix(a0[1], a1[1], .3), ah * .8 * s, .5 * lk);
      }
      if (b.house && s > 1.6 * dpr) { // a door and small windows, one lit now and then
        const r = hash(x0 * 7 | 0, z0 * 3 | 0), u = .2 + r * .4, hh = Math.min(h * .6, 2.2); c.fillStyle = 'rgba(8,6,12,.55)';
        c.beginPath(); trace(c, [at(u, 0), at(u + 1.1 / len, 0), at(u + 1.1 / len, hh), at(u, hh)]); for (let i = 0; i < 3; i++) { const m = .12 + i * .31; trace(c, [at(m, h * .66), at(m + .6 / len, h * .66), at(m + .6 / len, h * .66 + .8), at(m, h * .66 + .8)]); } c.fill();
        if (nz && r < (o.lit || 0)) { const m = .12 + (r * 97 % 3 | 0) * .31, q = at(m, h * .66); c.fillStyle = 'rgba(255,200,118,.95)'; c.fillRect(q[0], q[1] - .8 * s, Math.max(1.2, .6 * s), Math.max(1.4, .8 * s)); add(c, FIRE, q[0] + .3 * s, q[1] - .4 * s, Math.max(6 * dpr, 2.6 * s), .55); }
      }
      if (b.cren) { c.beginPath(); const n = Math.round(len / 1.5); for (let i = 0; i < n; i++) trace(c, [at((i + .2) / n, h - .05), at((i + .8) / n, h - .05), at((i + .8) / n, h + .9), at((i + .2) / n, h + .9)]); c.fillStyle = g; c.fill(); }
      c.strokeStyle = edge; c.lineWidth = Math.max(.7, .1 * s); c.beginPath(); c.moveTo(P[3][0], P[3][1]); c.lineTo(P[2][0], P[2][1]); c.stroke(); // the edge that catches light
      if (b.rim) { const e0 = at(0, h - .7), e1 = at(1, h - .7); c.strokeStyle = rgb(mixc(mid, [226, 178, 84], .45), .9); c.lineWidth = Math.max(.8, .5 * s); c.beginPath(); c.moveTo(e0[0], e0[1]); c.lineTo(e1[0], e1[1]); c.stroke(); }
    });
  };

  // polished gold: the sky and the ground seen in it, the sun's flash, the lamps from below
  const wm = (v) => { const l = (v[0] + v[1] + v[2]) / 3; return [mix(v[0], l * 1.3, .75), mix(v[1], l * 1.04, .75), mix(v[2], l * .78, .75)]; };
  K.gold = (nx, ny, nz, x, y, z) => {
    const v = unit([x, y - ch, z]), q = 2 * (v[0] * nx + v[1] * ny + v[2] * nz), r = [v[0] - q * nx, v[1] - q * ny, v[2] - q * nz], up = r[1], s = Math.max(0, r[0] * sun[0] + r[1] * sun[1] + r[2] * sun[2]);
    const sky = o.sky, b = wm(up > 0 ? (up < .3 ? mixc(sky[2], sky[1], up / .3) : mixc(sky[1], sky[0], Math.min(1, (up - .3) / .7))) : mixc(sky[2], o.gnd, c01(-up * 5 + .1)));
    const sc = o.sunC, k = 210 * s ** 34 + 110 * s ** 5, w = (o.warm || 0) * (up < 0 ? 1 + .5 * up : Math.max(0, 1 - up * 2.2)), d = shade([.62, .42, .14], nx, ny, nz, x, y, z), rf = o.refl || 1, rd = .74 + .42 * (nx * sun[0] + nz * sun[2]) / Math.hypot(sun[0], sun[2]);
    return [b[0] * rf * .8 + k * sc[0] + w * 2.4 + d[0] * .5, b[1] * rf * .6 + k * sc[1] * .84 + w * 1.5 + d[1] * .5, b[2] * rf * .3 + k * sc[2] * .55 + w * .55 + d[2] * .5].map((e, i) => 255 * (1 - Math.exp(-(e + [46, 31, 11][i]) * rd / 190)));
  };
  // a turned body: bands bottom to top, each lit round its curve
  K.lathe = (x, z, P, y0, k, mat) => {
    const s = F / z, US = [-1, -.95, -.84, -.68, -.48, -.24, 0, .24, .48, .68, .84, .95, 1], X = CX + x * s;
    if (X + 16 * s < 0 || X - 16 * s > W) return;
    const Q = P.map(([r, y]) => [r * k * s, hy + (ch - y0 - y * k) * s, r * k * s * (ch - y0 - y * k) / z * 1.33]);
    for (let i = 0; i < P.length - 1; i++) {
      const A = Q[i], B = Q[i + 1], dr = P[i][0] - P[i + 1][0], dy = P[i + 1][1] - P[i][1], l = Math.hypot(dr, dy); if (l < .001) continue;
      const R = Math.max(A[0], B[0]), ny = dr / l, nh = dy / l, g = c.createLinearGradient(X - R, 0, X + R, 0), rm = R / s;
      US.forEach((u) => { const cs = Math.sqrt(1 - u * u); g.addColorStop((u + 1) / 2, rgb(fg(mat(u * nh, ny, -cs * nh, x + u * rm, y0 + (P[i][1] + P[i + 1][1]) / 2 * k, z - cs * rm), z))); });
      c.beginPath(); c.moveTo(X - A[0], A[1] + .7); c.bezierCurveTo(X - A[0], A[1] + .7 + A[2], X + A[0], A[1] + .7 + A[2], X + A[0], A[1] + .7); c.lineTo(X + B[0], B[1]); c.bezierCurveTo(X + B[0], B[1] + B[2], X - B[0], B[1] + B[2], X - B[0], B[1]); c.closePath(); c.fillStyle = g; c.fill();
    }
  };
  K.skin = (alb) => (...a) => shade(alb, ...a);
  K.dome = (x, z, y0, k, gold) => {
    const s = F / z * k, X = CX + x * F / z, Yo = (y) => hy + (ch - y0 - y * k) * F / z, trim = gold ? K.gold : K.skin(PLASTER);
    K.lathe(x, z, DRUM, y0, k, trim);
    if (s > 2 * dpr) { c.beginPath(); for (let i = -5; i <= 5; i++) { const a = i / 24 * TAU, w = .55 * s * Math.cos(a), xx = X + Math.sin(a) * 8.4 * s, b = Yo(1.6), t = 3.4 * s; c.moveTo(xx - w, b); c.lineTo(xx - w, b - t * .66); c.quadraticCurveTo(xx, b - t * 1.2, xx + w, b - t * .66); c.lineTo(xx + w, b); c.closePath(); } c.fillStyle = o.lit ? 'rgba(255,196,112,.92)' : 'rgba(46,28,18,.75)'; c.fill(); }
    K.lathe(x, z, DOME, y0, k, gold ? K.gold : K.skin([.16, .42, .3])); K.lathe(x, z, FINIAL, y0, k, trim);
    if (s > 4 * dpr) { c.lineWidth = Math.max(.6, .05 * s); c.strokeStyle = 'rgba(60,30,4,.13)'; c.beginPath(); for (let i = 3; i < DOME.length - 9; i += 2) { const [r, y] = DOME[i], R = r * s, e = R * (ch - y0 - y * k) / z * 1.33; c.moveTo(X - R, Yo(y)); c.bezierCurveTo(X - R, Yo(y) + e, X + R, Yo(y) + e, X + R, Yo(y)); } c.stroke(); }
    if (gold) { const n = unit([sun[0], sun[1] + .02, sun[2] - 1]), gx = X + n[0] * 9.6 * s, gy = Yo(12.4 + n[1] * 8), a = Math.min(1, (o.sunC[0] + o.sunC[2]) * .4); add(c, '255,244,214', gx, gy, 5 * s, .6 * a); add(c, '255,224,160', gx, gy, 17 * s, .22 * a); }
  };
  K.minaret = (x, z, k) => { K.lathe(x, z, MINAR, 0, k, K.gold); const q = PJ(x, 26.6 * k, z); if (o.lit) { add(c, FIRE, q[0], q[1], 5 * q[2] * k, .45); core(c, q[0], q[1], 1.5 * q[2] * k, .8); } };
  // the shade a thing throws on the ground: its corners pushed along the light
  K.cast = (list, a) => {
    const ly = Math.max(.12, sun[1]); c.beginPath();
    list.forEach((P) => { const Q = hull(P.map(([x, y, z]) => [x - sun[0] / ly * y, Math.max(1.5, z - sun[2] / ly * y)])).map(([x, z]) => PJ(x, 0, z)); if (Q.length > 2) trace(c, Q); });
    c.save(); c.shadowColor = `rgba(8,8,24,${a})`; c.shadowBlur = 5 * dpr; c.fillStyle = `rgba(8,8,24,${a})`; c.fill(); c.restore();
  };
  K.castBox = (b) => [0, b.h].flatMap((y) => [[b.x0, y, b.z0], [b.x1, y, b.z0], [b.x1, y, b.z1], [b.x0, y, b.z1]]);
  // flat-roofed houses, far to near, where free(x, z, w) allows
  K.town = (n, seed, free, zA, zB, wide) => {
    const r = gen(seed), T = [];
    for (let i = 0; i < n * 5 && T.length < n; i++) { const z = mix(zA, zB, r()), x = (r() * 2 - 1) * wide * z, w = 6 + r() * 7, d = 6 + r() * 6; if (!free(x, z, w) || T.some((b) => Math.abs(b.cx - x) < (b.w + w) / 2 + .6 && Math.abs(b.cz - z) < (b.d + d) / 2 + .6)) continue; const k = .78 + .34 * r(); T.push({ cx: x, cz: z, w, d, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h: 3 + r() * 2.8 + (r() < .2 ? 2.4 : 0), alb: MUD.map((v) => v * k), house: 1 }); }
    T.sort((a, b) => b.z1 - a.z1); if (o.sunC[0] > .1) K.cast(T.map(K.castBox), .3); T.forEach(K.box);
  };
  // a date palm: leaning ringed trunk, arching feathered fronds, those on the light's side brighter
  K.palm = (x, z, h, seed) => {
    const [X, Y, s] = PJ(x, 0, z), k = h * s / 256, r = gen(seed * 977 + 5); if (X < -160 * k || X > W + 160 * k) return;
    const lit = fg(shade(LEAF.map((v) => v * 1.7), sun[0] * .8, .5, sun[2] * .8, x, h, z), z), dk = fg(shade(LEAF.map((v) => v * .5), 0, -.4, -.6, x, h, z), z), sl = Math.hypot(sun[0], sun[1]) || 1, lx = sun[0] / sl, ly = -sun[1] / sl;
    const lean = (r() - .5) * 46 * k, cx = X + lean, cy = Y - 190 * k, w = 5 * k, g = c.createLinearGradient(X - w * 2, 0, X + w * 2, 0);
    g.addColorStop(.1, rgb(fg(shade([.42, .33, .24], -.8, 0, -.5, x, h * .4, z), z))); g.addColorStop(.9, rgb(fg(shade([.42, .33, .24], .8, 0, -.5, x, h * .4, z), z))); c.beginPath(); c.moveTo(X - w * 1.25, Y); c.quadraticCurveTo(X + lean * .15 - w, (Y + cy) / 2, cx - w * .7, cy); c.lineTo(cx + w * .7, cy); c.quadraticCurveTo(X + lean * .15 + w, (Y + cy) / 2, X + w * 1.25, Y); c.closePath(); c.fillStyle = g; c.fill();
    if (k > .5) { c.strokeStyle = 'rgba(0,0,6,.28)'; c.lineWidth = 1.4 * k; c.beginPath(); for (let i = 1; i < 22; i++) { const u = i / 22, xx = (1 - u) ** 2 * X + 2 * (1 - u) * u * (X + lean * .15) + u * u * cx, yy = mix(Y, cy, u); c.moveTo(xx - w * 1.05, yy); c.quadraticCurveTo(xx, yy + 3 * k, xx + w * 1.05, yy); } c.stroke(); }
    const n = k < .3 ? 7 : 16, frond = (a, L, droop, wk, b) => {
      const ex = cx + Math.cos(a) * L * .5, ey = cy + Math.sin(a) * L * .5 - L * .1, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * .55 + droop * L * .6, A = [], B = [];
      for (let j = 0; j <= n; j++) {
        const q = j / n, px = (1 - q) ** 2 * cx + 2 * (1 - q) * q * ex + q * q * tx, py = (1 - q) ** 2 * cy + 2 * (1 - q) * q * ey + q * q * ty, dx = 2 * (1 - q) * (ex - cx) + 2 * q * (tx - ex), dy = 2 * (1 - q) * (ey - cy) + 2 * q * (ty - ey), dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const l = L * .16 * wk * Math.max(0, Math.sin(Math.PI * Math.min(1, q * 1.15 + .02))) ** .7 * (1 - .35 * q) * (j % 2 ? 1 : .5);
        A.push([px + (-uy * .75 + ux * .35) * l, py + (ux * .75 + uy * .35) * l + l * .45]); B.push([px + (uy * .75 + ux * .35) * l, py + (-ux * .75 + uy * .35) * l + l * .45]);
      }
      const q = c01(.5 + .6 * (Math.cos(a) * lx + Math.sin(a) * ly)) * b; c.fillStyle = rgb(mixc(dk, lit, q));
      c.beginPath(); c.moveTo(cx, cy); A.forEach(([u, v]) => c.lineTo(u, v)); B.reverse().forEach(([u, v]) => c.lineTo(u, v)); c.closePath(); c.fill();
      if (k > .25) { c.strokeStyle = rgb(mixc(dk, lit, Math.min(1, q + .3))); c.lineWidth = 1.2 * k; c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(ex, ey, tx, ty); c.stroke(); }
    };
    for (let i = 0; i < 6; i++) frond(Math.PI * (.25 + i * .1) + (r() - .5) * .2, 44 * k, 1.1, .6, .25);
    const N = k < .3 ? 11 : 19; for (let j = 0; j < N; j++) { const u = (j * 7) % N / (N - 1); frond(-Math.PI * (1.08 - u * 1.16) + (r() - .5) * .22, (84 + r() * 32) * k, .25 + .85 * (Math.abs(u - .5) * 2) ** 1.4 * (.7 + r() * .3), .85 + r() * .35, .35 + .65 * j / N); }
  };
  // still water inside P from row y0 down: the sky turned over, and what stands on the far bank turned over in ripples
  K.water = (P, y0, y1, dark) => {
    c.save(); c.beginPath(); trace(c, P); c.clip();
    const g = c.createLinearGradient(0, y0, 0, y0 + hy * .8); [2, 1, 0].forEach((n, i) => g.addColorStop([0, .42, 1][i], rgb(o.sky[n].map((v) => v * dark)))); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
    const st = Math.max(2, Math.round(1.5 * dpr)); y0 = Math.round(y0);
    for (let y = y0, i = 0; y < y1; y += st, i++) { const d = y - y0, src = y0 - d * (o.squash || 1) - st; if (src < 0) break; c.globalAlpha = .8 * (1 - .55 * d / (y1 - y0)); c.drawImage(cv, 0, src, W, st, Math.sin(i * 1.7) * d * .025 + Math.sin(i * .53) * d * .03, y, W, st); }
    c.globalAlpha = 1; const r = gen(91);
    for (let i = 0; i < 170; i++) { const v = r() ** 1.6, y = mix(y0, y1, v), l = (6 + 60 * v) * dpr * (.5 + r()), x = r() * W; c.fillStyle = i % 3 ? `rgba(4,8,20,${.05 + .12 * r()})` : rgb(o.sky[2].map((q) => Math.min(255, q * 1.15)), .05 + .12 * r()); c.beginPath(); c.ellipse(x, y, l, (.6 + 1.6 * v) * dpr, 0, 0, TAU); c.fill(); }
    c.restore();
  };
  K.haze = (z, h, col, a) => { const [, y, s] = PJ(0, 0, z), t = h * s, g = c.createLinearGradient(0, y - t, 0, y + t * .4); g.addColorStop(0, rgb(col, 0)); g.addColorStop(.7, rgb(col, a)); g.addColorStop(1, rgb(col, 0)); c.fillStyle = g; c.fillRect(0, y - t, W, t * 1.4); };
  // a live light: its place, its reach, its strength, and for a torch the size of its flame
  K.flame = (x, y, z, R, a, torch) => { const q = PJ(x, y, z); K.flames.push([q[0], q[1], R * q[2], a, hash(x * 9 | 0, z * 9 | 0) * 9, torch ? q[2] : 0]); };
  K.stones = (n, seed, zA, zB, sz, alb) => { const r = gen(seed); for (let i = 0; i < n; i++) { const z = zB * (zA / zB) ** (i / n), X = r() * W, [, Y, s] = PJ(0, 0, z), q = sz * (.3 + r() ** 3) * s; if (q < .7) continue; c.fillStyle = 'rgba(4,4,14,.35)'; c.beginPath(); c.ellipse(X - sun[0] * q, Y + q * .1, q * 1.5, q * .4, 0, 0, TAU); c.fill(); const g = c.createLinearGradient(X - q, 0, X + q, 0); g.addColorStop(0, rgb(fg(shade(alb, -.7, .6, -.3), z))); g.addColorStop(1, rgb(fg(shade(alb, .7, .6, -.3), z))); c.fillStyle = g; c.beginPath(); c.ellipse(X, Y - q * .35, q, q * .66, 0, 0, TAU); c.fill(); } };
  return K;
}

// a shrine: a hall, one or two gold domes, minarets, a gilded porch, and (for Najaf) a court with its gate
function shrine(K, { z, hw, k, domes, dk = 1, minars = [], court, glow }) {
  const h = 12 * k, cz = z - 36 * k, cw = 38 * k, wall = { h: 6 * k, alb: [.8, .7, .56], rim: 1, glow: glow * .9 };
  const hall = { x0: -hw, x1: hw, z0: z - 12 * k, z1: z + 16 * k, h, alb: PLASTER, arch: [Math.round(hw / 2.6 / k), 1.6 * k, 8.6 * k], rim: 1, glow }, porch = { x0: -7 * k, x1: 7 * k, z0: z - 15 * k, z1: z - 12 * k, h: 17 * k, alb: PLASTER, gold: 1, big: [4 * k, 13.6 * k], glow: Math.max(.35, glow) };
  K.cast([hall, porch, ...domes.map((x) => ({ x0: x - 9 * k, x1: x + 9 * k, z0: z - 7 * k, z1: z + 11 * k, h: 33 * k })), ...minars.map((x) => ({ x0: x - 1.6 * k, x1: x + 1.6 * k, z0: z - 14 * k, z1: z - 11 * k, h: 35 * k }))].map(K.castBox), .3);
  if (court) { K.box({ ...wall, x0: -cw, x1: cw, z0: z + 28 * k, z1: z + 34 * k, arch: [18, 1.4 * k, 4.6 * k] }); [[-cw, -cw + 6 * k], [cw - 6 * k, cw]].forEach(([x0, x1]) => K.box({ ...wall, x0, x1, z0: cz + 6 * k, z1: z + 28 * k, arch: [13, 1.4 * k, 4.6 * k] })); }
  const roof = () => domes.forEach((x) => K.dome(x, z + 2 * k, h, k * dk, 1)), high = K.ch > h; // seen from above, the domes stand on the roof; from below it hides their feet
  if (!high) roof(); K.box(hall); if (high) roof();
  K.box(porch); minars.forEach((x) => K.minaret(x, z - 13 * k, k));
  if (court) { [[-cw, -5.5 * k], [5.5 * k, cw]].forEach(([x0, x1]) => K.box({ ...wall, x0, x1, z0: cz, z1: cz + 6 * k, arch: [8, 1.4 * k, 4.6 * k] })); K.box({ x0: -5.5 * k, x1: 5.5 * k, z0: cz - 1, z1: cz + 6 * k, h: 10 * k, alb: [.44, .55, .53], big: [3 * k, 7.6 * k], glow }); }
}

// the long arcade, by day and by night: one camera, one place. Bays to the court on the left, a solid wall on the right.
function arcade(K, night, bayDone) {
  const { c, PJ, shade, fg, sun } = K, XL = -3.1, XW = 5.2, TOP = 6.6, BAY = 4.6, PIER = 1.1, N = 13, Z0 = 1.6, ZE = Z0 + N * BAY, wall = [.74, .66, .54];
  const fn = (nx, ny, nz, alb, x, y, z) => { const v = shade(alb, nx, ny, nz, x, y, z), q = (.93 + .14 * noise(x * 2 + z * 3, y * 2 + z)) * (nx ? 1 - .6 * smooth(seg(y, 3.4, TOP)) * (1 - seg(z, 14, 40)) : 1); return fg([v[0] * q, v[1] * q, v[2] * q], z); };
  // the court beyond the arches
  K.land(() => 0, () => [.66, .57, .44], 400, .12);
  K.box({ x0: -60, x1: -30, z0: 20, z1: 130, h: 6, alb: wall, arch: [22, 1.6, 4.6], glow: night ? .7 : 0 }); [[-20, 60, 10], [-13, 44, 9], [-24, 84, 12]].forEach(([x, z, h], i) => K.palm(x, z, h, 40 + i));
  // the far end: a wall with one tall arch and the sky in it
  c.save(); c.beginPath(); const e0 = PJ(XL, TOP, ZE), e1 = PJ(XW, 0, ZE); c.rect(e0[0], e0[1], e1[0] - e0[0], e1[1] - e0[1]); K.arch((u, y) => PJ(u, y, ZE), 1.05, 1.9, 0, 3.4, 5.4); c.clip('evenodd'); K.planeZ(ZE, XL, XW, 0, TOP, (x, y) => fn(0, 0, -1, wall, x, y, ZE)); c.restore();
  const deep = (z) => .3 + .7 * smooth(seg(z, 9, 34)); // overhead the ceiling is lost in the dark; it takes the light of the floor further in
  K.planeY(TOP, XL - 1.2, XW + .5, Z0, ZE, (x, z) => fn(0, -1, 0, [.62, .49, .35], x, TOP, z).map((v) => v * deep(z)));
  { const n = PJ(0, TOP, 14)[1], f = PJ(0, TOP, ZE)[1], g = c.createLinearGradient(0, n, 0, f); g.addColorStop(0, 'rgba(16,8,4,0)'); g.addColorStop(.5, 'rgba(16,8,4,.3)'); g.addColorStop(1, 'rgba(16,8,4,.1)'); c.strokeStyle = g; c.lineWidth = K.dpr; c.beginPath(); for (let i = 1; i < 12; i++) { const x = mix(XL, XW, i / 12), a = PJ(x, TOP, 14), b = PJ(x, TOP, ZE); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); } c.stroke(); } // its boards
  K.planeY(0, XL - 1.1, XW, Z0, ZE, (x, z) => fn(0, 1, 0, [.66, .58, .46], x, 0, z));
  { const ln = new Path2D(); for (let i = 0; i <= 9; i++) { const x = XL + i * (XW - XL) / 9, a = PJ(x, 0, Z0 + 1), b = PJ(x, 0, ZE); ln.moveTo(a[0], a[1]); ln.lineTo(b[0], b[1]); } for (let z = Z0; z < ZE; z += .92) { const a = PJ(XL, 0, z), b = PJ(XW, 0, z); ln.moveTo(a[0], a[1]); ln.lineTo(b[0], b[1]); } c.strokeStyle = 'rgba(20,10,4,.2)'; c.lineWidth = K.dpr; c.stroke(ln); }
  K.wallX(XW, Z0, ZE, 0, TOP + .04, (y, z) => fn(-1, 0, 0, wall, XW, y, z));
  K.courses((u, v) => PJ(XW, v, u), Z0, ZE, 0, TOP, 1.15, .55, .09, 3);
  c.beginPath(); for (let i = 0; i < N; i++) K.arch((u, y) => PJ(XW, y, u), Z0 + (i + .5) * BAY + PIER / 2, 1.35, 0, 2.9, 4.4); c.fillStyle = 'rgba(20,12,16,.3)'; c.fill(); c.strokeStyle = 'rgba(255,236,200,.12)'; c.lineWidth = 1.5 * K.dpr; c.stroke(); // blind arches in the wall
  // the sun through each bay, lying on the floor
  const sx = -sun[0] / sun[1], sz = -sun[2] / sun[1];
  if (!night) for (let i = N - 1; i >= 0; i--) {
    const zc = Z0 + (i + .5) * BAY + PIER / 2, w = 1.7, P = [[0, zc - w], [2.9, zc - w]]; for (let j = 1; j < 28; j++) { const u = j / 28 * 2 - 1; P.push([2.9 + 2 * (1 - Math.abs(u) ** 1.7), zc + u * w]); } P.push([2.9, zc + w], [0, zc + w]);
    const v = fg([255, 236, 190], zc); c.save(); c.shadowColor = rgb(v, .8); c.shadowBlur = 5 * K.dpr; K.poly(P.map(([y, z]) => PJ(XL + sx * y, 0, Math.max(1.3, z + sz * y))), rgb(v, .82)); c.restore();
  }
  // the arcade itself, far to near: the thickness of the arch, the plane of the wall, the pier's face toward us, the beams
  for (let i = N - 1; i >= -1; i--) {
    const z = Z0 + i * BAY, z2 = Math.max(1, z + PIER), zc = z + (BAY + PIER) / 2, half = (BAY - PIER) / 2;
    const bay = (x, col) => { c.save(); c.beginPath(); trace(c, [PJ(x, 0, z2), PJ(x, 0, z + BAY), PJ(x, TOP, z + BAY), PJ(x, TOP, z2)]); K.arch((u, y) => PJ(x, y, Math.max(1, u)), zc, half, 0, 2.9, 4.9); c.clip('evenodd'); K.wallX(x, z2, z + BAY, 0, TOP + .04, col); c.restore(); };
    if (z + BAY < 2) continue;
    bay(XL - 1, (y, q) => fn(.3, -.5, 0, wall, XL, y, q).map((v) => v * .8)); bay(XL, (y, q) => fn(1, 0, 0, wall, XL, y, q));
    if (z > 1.2) {
      K.wallX(XL, z, z + PIER, 0, TOP + .04, (y, q) => fn(1, 0, 0, wall, XL, y, q)); K.planeZ(z, XL - 1, XL, 0, TOP, (x, y) => fn(0, 0, -1, wall, x, y, z));
      const far = smooth(seg(z, 15, 32)), a = PJ(XL, TOP - .3, z), b = PJ(XW, TOP - .3, z);
      if (far > 0) { // a beam across, only where it stands clear of the names: its face, the light along its lower edge
        c.globalAlpha = far; K.planeY(TOP - .3, XL, XW, z, z + .4, (x, q) => fn(0, -1, 0, [.7, .55, .39], x, TOP - .3, q)); K.planeZ(z, XL, XW, TOP - .3, TOP, (x, y) => fn(0, -.4, -.8, [.5, .39, .27], x, y, z).map((v) => v * (1 - .3 * (y - TOP + .3) / .3)));
        c.strokeStyle = night ? 'rgba(255,186,110,.3)' : 'rgba(255,232,190,.3)'; c.lineWidth = K.dpr; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.globalAlpha = 1;
      }
    }
    if (bayDone) bayDone(zc);
  }
}

// ---------- the twelve places ----------
// ch camera height, f focal, hy / hm the horizon on a wide screen / a phone; sky [top, middle, horizon]; sun its direction,
// sunC and amb its light and the sky's; pl lamps [x, y, z, strength, reach]; glow and disc the light in the sky [x, …].
// paint = the land, once; live = what moves over it.
const earth = (alb, s) => (x, z) => { const q = .72 + .5 * fbm(x / s, z / s, 3) + .12 * noise(x * 1.3, z * 1.3); return alb.map((v) => v * q); };
const grove = (K, n, seed, spot, filter = () => 1) => { const r = gen(seed); Array.from({ length: n }, () => spot(r)).sort((a, b) => b[1] - a[1]).forEach(([x, z, h], i) => { if (filter(x, z)) K.palm(x, z, h, seed + i); }); };
const PLACES = [
  { // 1 · Najaf by night: the gold dome and its two minarets over the lamps of the court
    ch: 24, f: 1.25, hy: .6, hm: .395, sky: [[4, 7, 20], [13, 22, 50], [44, 54, 88]], gnd: [70, 48, 30], stars: 1, clouds: ['120,140,180', .1], sun: [-.6, .5, -.55], sunC: [.2, .26, .42], amb: [.1, .125, .21], lampC: [1.25, .74, .32], warm: 34, refl: 1.25, lit: .5, fog: 700, glow: [0, .75, '255,170,90', .2],
    pl: [[0, 7, 104, 1.6, 15], [-20, 5, 112, 1.1, 11], [20, 5, 112, 1.1, 11], [0, 5, 92, 1.8, 14], [-26, 4, 90, 1, 12], [26, 4, 90, 1, 12]],
    paint(K) {
      K.land((x, z) => 60 * smooth(seg(z, 260, 780)) * (fbm(x / 420, z / 420) - .35), earth(SAND, 14)); K.town(120, 7, (x, z, w) => !(Math.abs(x) < 44 + w && z > 70 && z < 178) && z > 176, 176, 420, .8);
      shrine(K, { z: 135, hw: 17, k: 1, domes: [0], minars: [-19, 19], court: 1, glow: .85 });
      [[-14, 95], [14, 95], [-5, 88], [5, 88], [-30, 96], [30, 96], [-9, 76], [9, 78], [0, 69]].forEach(([x, z]) => K.flame(x, 1.6, z, 3.4, .9));
    } },
  { // 2 · Medina at dusk: the bare ground of al-Baqi' with its low stones, the palms, the green dome far off
    ch: 5, f: 1.15, hy: .64, hm: .44, sky: [[24, 26, 58], [104, 74, 100], [232, 150, 104]], gnd: [90, 62, 50], stars: .3, clouds: ['255,150,120', .32], sun: [-.75, .24, .28], sunC: [1.25, .68, .38], amb: [.36, .3, .37], fog: 640, lit: .3, glow: [-.34, .8, '255,176,110', .62],
    paint(K) {
      const { c, PJ, shade, fg } = K, r = gen(33);
      K.land((x, z) => 210 * smooth(seg(z, 700, 2600)) * fbm(x / 900 + 3, z / 900) + .5 * (fbm(x / 5, z / 5, 3) - .4) * (1 - seg(z, 50, 64)), earth([.56, .43, .32], 5));
      K.town(70, 21, (x, z) => Math.abs(x - 24) > 17 || z > 262, 150, 330, .8);
      K.box({ x0: 14, x1: 36, z0: 236, z1: 262, h: 9, alb: MUD, arch: [5, 1.3, 5] }); K.dome(25, 249, 9, .74, 0);
      grove(K, 40, 36, (g) => [(g() * 2 - 1) * 95, 84 + g() * 80, 9 + g() * 6], (x, z) => Math.abs(x / z - .1) > .05);
      K.haze(84, 6, [236, 160, 120], .2);
      [[-120, -9], [-4, 130]].forEach(([x0, x1]) => K.box({ x0, x1, z0: 70, z1: 71.4, h: 2.1, alb: [.95, .78, .6], course: .5 }));
      const M = []; for (let i = 0; i < 1500 && M.length < 170; i++) { const z = 11 + 55 * r() ** 1.3, x = (r() * 2 - 1) * z * .95; if (M.every((m) => Math.hypot((m[0] - x) / 2.5, (m[1] - z) / 1.7) > 1)) M.push([x, z, .2 + r() * .36, .13 + r() * .2, r()]); }
      M.sort((a, b) => b[1] - a[1]).forEach(([x, z, h, w, q]) => { // a low mound and one rough stone at its head
        const [X, Y, s] = PJ(x, 0, z); if (X < -80 || X > K.W + 80) return;
        const al = [.58, .44, .33], mg = c.createLinearGradient(X - 1.1 * s, 0, X + 1.1 * s, 0); mg.addColorStop(0, rgb(fg(shade(al, -.8, .5, 0), z))); mg.addColorStop(.45, rgb(fg(shade(al, 0, 1, 0), z))); mg.addColorStop(1, rgb(fg(shade(al, .8, .4, 0), z).map((v) => v * .8)));
        c.fillStyle = 'rgba(16,10,30,.3)'; c.beginPath(); c.ellipse(X + .3 * s, Y + .03 * s, 1.05 * s, .13 * s, 0, 0, TAU); c.fill();
        c.fillStyle = mg; c.beginPath(); c.moveTo(X - .9 * s, Y); c.bezierCurveTo(X - .6 * s, Y - .24 * s, X + .5 * s, Y - .24 * s, X + .9 * s, Y); c.quadraticCurveTo(X, Y + .17 * s, X - .9 * s, Y); c.fill();
        c.fillStyle = 'rgba(14,8,28,.42)'; c.beginPath(); c.moveTo(X - .8 * s, Y); c.lineTo(X + 1.7 * s, Y + .12 * s); c.lineTo(X + 1.6 * s, Y + .2 * s); c.lineTo(X - (.8 - w) * s, Y + .06 * s); c.fill();
        const a = [.74, .64, .54].map((v) => v * (.75 + .5 * q)), g = c.createLinearGradient(X - (.8 + w) * s, 0, X - (.8 - w) * s, 0); g.addColorStop(0, rgb(fg(shade(a, -1, .25, .1), z))); g.addColorStop(.3, rgb(fg(shade(a, -.3, .2, -.9), z))); g.addColorStop(1, rgb(fg(shade(a, .5, 0, -.8), z).map((v) => v * .75)));
        c.beginPath(); c.moveTo(X - (.8 + w) * s, Y + .05 * s); c.quadraticCurveTo(X - (.8 + w * 1.1) * s, Y - h * (.5 + .4 * q) * s, X - (.8 + w * .35) * s, Y - h * s); c.quadraticCurveTo(X - (.8 - w * (.2 + q * .5)) * s, Y - h * (1.1 - q * .3) * s, X - (.8 - w * .85) * s, Y - h * (.4 + .3 * q) * s); c.quadraticCurveTo(X - (.8 - w * 1.1) * s, Y, X - (.8 - w) * s, Y + .06 * s); c.closePath(); c.fillStyle = g; c.fill();
      });
      K.stones(260, 5, 9, 66, .13, [.48, .4, .33]);
    } },
  { // 3 · Karbala under a red sky: the river and its palms, the tents, the red banner
    ch: 9.5, f: 1.15, hy: .6, hm: .415, sky: [[44, 10, 22], [150, 34, 26], [250, 142, 74]], gnd: [80, 30, 20], clouds: ['255,96,56', .5], sun: [-.12, .1, .95], sunC: [1.4, .56, .26], amb: [.34, .17, .15], fog: 520, glow: [-.12, .85, '255,116,46', .6], disc: [-.12, .06, .032, '255,250,226'],
    paint(K) {
      const { c, PJ, shade, fg, dpr } = K, r = gen(12);
      K.land((x, z) => 90 * seg(z, 900, 2400) * fbm(x / 700, z / 700) + (z < 74 ? .5 * (fbm(x / 7, z / 7, 3) - .4) : 0), earth([.6, .4, .29], 6));
      grove(K, 46, 60, (g) => [(g() * 2 - 1) * 210, 205 + g() * 70, 10 + g() * 8]);
      const bank = (z, a, sd) => Array.from({ length: 41 }, (_, i) => { const x = (i - 20) * 16; return PJ(x, 0, z + a * (noise(x / 26 + sd, 2) - .5)); });
      const near = bank(84, 16, 9), river = bank(200, 14, 4).concat(near.slice().reverse()), y0 = PJ(0, 0, 203)[1], y1 = PJ(0, 0, 74)[1]; K.water(river, y0, y1, .8);
      c.save(); c.beginPath(); trace(c, river); c.clip(); for (let i = 0; i < 26; i++) add(c, '255,190,110', K.CX - .12 * K.U + (r() - .5) * 24 * dpr, mix(y0, y1, i / 26), (22 + i * 4 + r() * 30) * dpr, .5, 2.4 * dpr); c.restore(); // the sun's road on the water
      c.strokeStyle = 'rgba(30,8,6,.6)'; c.lineWidth = 1.5 * dpr; c.beginPath(); near.forEach((q) => c.lineTo(q[0], q[1])); c.stroke();
      [[-34, 80, 15], [36, 78, 16], [44, 86, 13], [-44, 88, 13]].forEach(([x, z, h], i) => K.palm(x, z, h, i + 130));
      const tent = ([x, z, w, h], k) => { // cloth on a ridge pole, the low sun behind it: a glowing edge, warm cloth, a dark door
        const p = (a, y, b = 0) => PJ(x + a * w, y * h, z + b * w), A = p(-1, 0), T1 = p(-.32, 1), T2 = p(.4, .96), B = p(1.02, 0), M = p(-.2, 0, -.5), T = p(-.3, 1, -.3), al = [[.6, .46, .34], [.5, .34, .25], [.66, .55, .42]][k % 3], lt = shade(al, -.5, .5, .7), md = shade(al, 0, .3, -.9), G = PJ(x, 0, z - 4);
        const bend = (a, b, u, v) => [mix(a[0], b[0], u), mix(a[1], b[1], v)], left = bend(A, T1, .58, .36), right = bend(T2, B, .42, .62), fold = [mix(M[0], T[0], .5), mix(M[1], T[1], .45)], sag = [(T1[0] + T2[0]) / 2, T1[1] + .1 * h * T1[2]];
        K.poly([A, B, [B[0] + w * .3 * G[2], G[1]], [A[0], G[1]]], 'rgba(20,4,6,.42)');
        let g = c.createLinearGradient(0, T1[1], 0, A[1]); g.addColorStop(0, rgb(fg(lt, z))); g.addColorStop(.35, rgb(fg(mixc(lt, md, .7), z))); g.addColorStop(1, rgb(fg(md.map((v) => v * .62), z)));
        c.beginPath(); c.moveTo(M[0], M[1]); c.quadraticCurveTo(...fold, T1[0], T1[1]); c.quadraticCurveTo(...sag, T2[0], T2[1]); c.quadraticCurveTo(...right, B[0], B[1]); c.closePath(); c.fillStyle = g; c.fill();
        g = c.createLinearGradient(A[0], 0, M[0], 0); g.addColorStop(0, rgb(fg(lt.map((v) => v * .9), z))); g.addColorStop(1, rgb(fg(md.map((v) => v * .72), z)));
        c.beginPath(); c.moveTo(A[0], A[1]); c.quadraticCurveTo(...left, T1[0], T1[1]); c.quadraticCurveTo(...fold, M[0], M[1]); c.closePath(); c.fillStyle = g; c.fill();
        const d0 = bend(A, M, .42, .42), d1 = bend(A, M, .8, .8); c.fillStyle = 'rgba(24,6,8,.8)'; c.beginPath(); c.moveTo(...d0); c.quadraticCurveTo(...bend(A, T1, .72, .55), ...bend(M, T1, .72, .72)); c.lineTo(...d1); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(40,10,8,.3)'; c.lineWidth = dpr; c.beginPath(); for (let i = 1; i < 5; i++) { const u = i / 5, a = bend(T1, T2, u, u), b = bend(M, B, u, u); c.moveTo(a[0], a[1] + 2); c.quadraticCurveTo(mix(a[0], b[0], .45), mix(T1[1], A[1], .6), b[0], b[1]); } c.stroke();
        c.strokeStyle = 'rgba(255,190,120,.8)'; c.lineWidth = 1.6 * dpr; c.beginPath(); c.moveTo(A[0], A[1]); c.quadraticCurveTo(...left, T1[0], T1[1]); c.quadraticCurveTo(...sag, T2[0], T2[1]); c.quadraticCurveTo(...right, B[0], B[1]); c.stroke();
        c.strokeStyle = 'rgba(30,8,8,.7)'; c.lineWidth = dpr; c.beginPath(); c.moveTo(T1[0], T1[1]); c.lineTo(A[0] - .4 * w * A[2], A[1] + 2); c.moveTo(T2[0], T2[1]); c.lineTo(B[0] + .4 * w * B[2], B[1] + 2); c.stroke();
      };
      [[-26, 72, 3.6, 3.4], [27, 72, 3.4, 3.2], [15, 70, 3.6, 3.4], [-15, 68, 3.8, 3.6], [22, 57, 4, 3.7], [-21, 56, 4, 3.8], [-9, 52, 3.6, 3.4], [33, 50, 4, 3.6], [10, 48, 4.4, 4.2], [-30, 44, 4.2, 4], [-14, 38, 4.6, 4.4]].forEach(tent);
      K.stones(170, 8, 14, 60, .16, [.46, .3, .24]);
      const b = PJ(1, 0, 46), t = PJ(1, 13, 46), g = c.createLinearGradient(b[0] - 3 * dpr, 0, b[0] + 3 * dpr, 0); g.addColorStop(0, '#8a3c22'); g.addColorStop(1, '#2a0c0a'); c.fillStyle = g; c.fillRect(b[0] - .09 * b[2], t[1], .2 * b[2], b[1] - t[1]); K.pole = t;
    },
    live(K, c, q, t) { // the red banner in the wind
      const [x, y, s] = K.pole, L = 5.4 * s, h = 3 * s, ph = q * 9 + t * 2.2, w = (u) => Math.sin(u * 5.2 - ph) * .3 * s * u + u * u * .5 * s, P = [], lo = [];
      for (let i = 0; i <= 20; i++) { const u = i / 20; P.push([x + L * u, y + .3 * s + w(u)]); lo.unshift([x + L * u * .97, y + .3 * s + h * (1 - .16 * u) + w(u - .03)]); }
      const g = c.createLinearGradient(x, 0, x + L, 0); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, rgb(mixc([92, 8, 10], [226, 46, 30], .5 + .5 * Math.cos(i * .52 - ph))));
      c.beginPath(); trace(c, P.concat(lo)); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(255,170,110,.6)'; c.lineWidth = 1.3 * K.dpr; c.beginPath(); P.forEach((v) => c.lineTo(v[0], v[1])); c.stroke();
    } },
  { // 4 · a mihrab by night, one lamp hanging before it, the stars over the wall
    ch: 1.9, f: 1.1, hy: .7, hm: .485, sky: [[3, 5, 15], [10, 16, 38], [28, 36, 64]], stars: 1, clouds: ['110,130,170', .06], sun: [-.5, .7, -.4], sunC: [.11, .15, .25], amb: [.045, .058, .1], lampC: [1.5, .92, .42], fog: 400, pl: [[0, 3.05, 9.7, 2.5, 1.7], [0, 2.8, 6.4, .5, 3.4]],
    paint(K) {
      const { c, PJ, shade, dpr } = K, Z = 11, TOP = 5.4, tx = (x, y) => .82 + .36 * fbm(x * 1.4 + 9, y * 1.4, 3), at = (u, y) => PJ(u, y, Z);
      K.planeZ(Z, -30, 30, 0, TOP, (x, y) => shade([.68, .58, .45], 0, 0, -1, x, y, Z).map((v) => v * tx(x, y)));
      K.courses(at, -14, 26, 0, TOP, .62, .3, .11, 4);
      { const a = at(0, TOP)[1] - 2 * dpr, b = at(0, TOP - .75)[1], g = c.createLinearGradient(0, a, 0, b); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(0, a, K.W, b - a); c.globalCompositeOperation = 'destination-over'; } // its top sinks into the night: no edge near the names
      [[-7.5, 20, 9], [8, 22, 10], [12, 19, 8.4]].forEach(([x, z, h], i) => K.palm(x, z, h, i + 210)); c.globalCompositeOperation = 'source-over';
      K.planeY(0, -30, 30, 1.5, Z, (x, z) => shade([.6, .5, .38], 0, 1, 0, x, 0, z).map((k) => k * (.86 + .24 * fbm(x * 1.7, z * 1.7, 3))));
      { const ln = new Path2D(); for (let x = -14; x <= 20; x += 1.1) { const a = PJ(x, 0, 2), b = at(x, 0); ln.moveTo(a[0], a[1]); ln.lineTo(b[0], b[1]); } for (let z = 2.2; z < Z; z += 1.1) { const a = PJ(-30, 0, z), b = PJ(30, 0, z); ln.moveTo(a[0], a[1]); ln.lineTo(b[0], b[1]); } c.strokeStyle = 'rgba(6,4,8,.32)'; c.lineWidth = dpr; c.stroke(ln); }
      // the raised frame, its arches stepping in, then the hollow of the niche lit from its mouth
      const box = (x, y, col, w) => { const a = at(-x, y), b = at(x, 0); c.strokeStyle = col; c.lineWidth = w * dpr; c.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }, f0 = at(-2.6, 5.1), f1 = at(2.6, 0);
      c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 12 * dpr; c.fillStyle = '#20160e'; c.fillRect(f0[0], f0[1], f1[0] - f0[0], f1[1] - f0[1]); c.restore();
      K.planeZ(Z - .01, -2.6, 2.6, 0, 5.1, (x, y) => shade([.8, .68, .5], 0, 0, -1, x, y, Z - .1).map((v) => v * (.92 + .16 * noise(x * 5, y * 5))));
      box(2.6, 5.1, 'rgba(255,226,170,.4)', 1.5); box(2.36, 4.86, 'rgba(30,14,4,.45)', 1.5);
      [[1.95, 2.75, 4.5, .2], [1.72, 2.65, 4.2, .1]].forEach(([w, ys, yt, d]) => { c.save(); c.beginPath(); K.arch(at, 0, w, 0, ys, yt); c.clip(); K.planeZ(Z, -w, w, 0, yt, (x, y) => shade([.62, .5, .36], -x * .25, 0, -.9, x, y, Z + d).map((v) => v * (.6 + d))); c.restore(); c.beginPath(); K.arch(at, 0, w, 0, ys, yt); c.strokeStyle = 'rgba(255,222,160,.5)'; c.lineWidth = 1.3 * dpr; c.stroke(); });
      c.save(); c.beginPath(); K.arch(at, 0, 1.5, 0, 2.55, 3.9); c.clip(); const R = 1.5;
      K.planeZ(Z, -R, R, 0, 3.9, (x, y) => { const n = Math.min(.98, Math.abs(x) / R), d = Math.sqrt(1 - n * n), up = c01((y - 2.5) / 1.6); return shade([.78, .64, .46], -x / R, -up * .8, -d * (1 - up * .5), x, y, Z + R * d * (1 - .5 * up)).map((v) => v * (.96 + .08 * noise(x * 9 + 50, y * 9))); });
      c.strokeStyle = 'rgba(40,18,4,.28)'; c.lineWidth = 1.4 * dpr; for (let i = -4; i <= 4; i++) { const u = Math.sin(i / 4.6 * Math.PI / 2) * R, a = at(u, 2.55), b = at(0, 3.85), e = at(u, .9); c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(a[0], a[1]); c.quadraticCurveTo(mix(a[0], b[0], .15), mix(a[1], b[1], .7), b[0], b[1]); c.stroke(); }
      { const a = at(-R, .9), b = at(R, .9), m = at(0, .9); c.strokeStyle = 'rgba(255,226,170,.45)'; c.lineWidth = 1.6 * dpr; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1] - .16 * m[2], b[0], b[1]); c.stroke(); } c.restore();
      [-1.98, 1.98].forEach((x) => K.lathe(x, Z - .25, [[.2, 0], [.2, .22], [.13, .3], [.13, 2.4], [.17, 2.5], [.22, 2.75], [.22, 2.9]], 0, 1, K.skin([.8, .7, .56])));
      // the lamp on its chains
      const a = PJ(0, 4.35, 9.7), [lx, ly, s] = PJ(0, 3.05, 9.7), g = c.createLinearGradient(lx - .17 * s, 0, lx + .17 * s, 0); c.strokeStyle = 'rgba(200,150,80,.6)'; c.lineWidth = Math.max(1, .02 * s); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(lx, ly - .3 * s); c.lineTo(lx - .15 * s, ly); c.moveTo(lx, ly - .3 * s); c.lineTo(lx + .15 * s, ly); c.stroke();
      g.addColorStop(0, '#6a4216'); g.addColorStop(.4, '#ffd88c'); g.addColorStop(1, '#5a3410'); c.fillStyle = g; c.beginPath(); c.moveTo(lx - .17 * s, ly); c.quadraticCurveTo(lx - .13 * s, ly + .19 * s, lx, ly + .2 * s); c.quadraticCurveTo(lx + .13 * s, ly + .19 * s, lx + .17 * s, ly); c.closePath(); c.fill();
      K.flame(0, 3.1, 9.7, 1.5, 1);
    } },
  { // 5 · a bright day in a long arcade, the sun streaming through its arches
    ch: 1.9, f: .92, hy: .6, hm: .43, sky: [[84, 138, 186], [150, 188, 212], [226, 226, 208]], haze: [224, 206, 172], clouds: ['255,255,255', .5], sun: [-.62, .66, -.12], sunC: [1.5, 1.32, 1.02], amb: [.17, .165, .18], lampC: [1, .86, .62], fog: 150,
    pl: Array.from({ length: 13 }, (_, i) => [[.4, .2, 3.9 + i * 4.6, .55, 2.1], [-3.6, 2.6, 4.4 + i * 4.6, .3, 1.8]]).flat(),
    paint(K) { arcade(K, 0); const q = K.PJ(1.05, 2, 60); add(K.c, '255,244,214', q[0], q[1], 9 * q[2], .55); },
    live(K, c, q, t) { // shafts of light through the bays, and dust in them
      const { PJ, sun } = K, sx = -sun[0] / sun[1], sz = -sun[2] / sun[1], k0 = c.globalAlpha; c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 11; i >= 0; i--) { const zc = 4.45 + i * 4.6, k = (.13 + .05 * Math.sin(q * 5 + i * 1.7)) * (1 - i / 16), a = PJ(-3.1, 3.4, zc), b = PJ(-3.1 + sx * 2.6, .4, zc + sz * 2.6), g = c.createLinearGradient(a[0], a[1], b[0], b[1]);
        g.addColorStop(0, `rgba(255,240,204,${k.toFixed(3)})`); g.addColorStop(1, 'rgba(255,232,180,.02)'); c.beginPath(); trace(c, hull([[4.7, zc], [2.9, zc - 1.6], [.2, zc - 1.6], [.2, zc + 1.6], [2.9, zc + 1.6]].flatMap(([y, z]) => [PJ(-3.1, y, z), PJ(-3.1 + sx * y, 0, Math.max(1.3, z + sz * y))]))); c.fillStyle = g; c.fill(); }
      c.fillStyle = '#fff2cf'; for (let i = 0; i < 60; i++) { const y = (hash(i, 2) * 3.4 + t * .04 + q * .4) % 3.4, x = PJ(-2.6 + hash(i, 3) * 3.6 + .2 * Math.sin(t * .4 + i), y + .2, 5 + hash(i, 1) * 22), s = (.7 + 1.3 * hash(i, 4)) * K.dpr; c.globalAlpha = k0 * .5 * hash(i, 5) * Math.sin(Math.PI * y / 3.4); c.fillRect(x[0], x[1], s, s); }
      c.restore();
    } },
  { // 6 · the same arcade by night, full of small lamps
    ch: 1.9, f: .92, hy: .6, hm: .43, sky: [[5, 9, 24], [15, 25, 54], [38, 50, 84]], haze: [58, 42, 36], stars: 1, sun: [-.62, .5, -.2], sunC: [.09, .12, .22], amb: [.045, .052, .085], lampC: [1.35, .8, .36], fog: 170,
    pl: Array.from({ length: 12 }, (_, i) => [1.05, 4.1, 4.45 + i * 4.6, .95, 1.9]),
    paint(K) {
      const { c, PJ } = K, lamp = (x, y, z, r, top) => {
        if (x > -3 && z < 13) return; // none hangs behind the names
        const [X, Y, s] = PJ(x, y, z), R = r * s; c.strokeStyle = 'rgba(190,140,80,.5)'; c.lineWidth = Math.max(.7, .018 * s); c.beginPath(); c.moveTo(X, PJ(x, top, z)[1]); c.lineTo(X, Y - R); c.stroke(); add(c, FIRE, X, Y, R * 8, .34);
        const g = c.createRadialGradient(X, Y, 0, X, Y, R * 1.2); g.addColorStop(0, '#fff4cf'); g.addColorStop(.5, '#ffc870'); g.addColorStop(1, '#a35c1c'); c.fillStyle = g; c.beginPath(); c.moveTo(X - R * .5, Y - R); c.lineTo(X + R * .5, Y - R); c.bezierCurveTo(X + R * 1.3, Y - R * .3, X + R * .9, Y + R, X, Y + R); c.bezierCurveTo(X - R * .9, Y + R, X - R * 1.3, Y - R * .3, X - R * .5, Y - R); c.fill(); };
      arcade(K, 1, (zc) => {
        if (zc < 3) return;
        lamp(-3.1, 4, zc, .12, 4.9); lamp(5, 3.6, zc, .12, 4.6); lamp(1.05, 4.1, zc, .2, 6.6); lamp(-.9, 4.5, zc + 1.2, .11, 6.6); lamp(3, 4.5, zc + 1.2, .11, 6.6);
        if (zc > 13 && zc < 40) { K.flame(1.05, 4.1, zc, 1.3, .35); const f = PJ(1.05, 0, zc); add(c, FIRE, f[0], f[1], 2 * f[2], .2, .5 * f[2]); }
      });
    } },
  { // 7 · a prison wall, a barred window, moonlight falling through it
    ch: 2, f: .95, hy: .58, hm: .39, sky: [[10, 18, 42], [22, 36, 70], [34, 50, 88]], stars: 1, sun: [-.35, .75, .42], sunC: [.3, .4, .62], amb: [.055, .068, .105], lampC: [.62, .82, 1.2], fog: 900, pl: [[1.6, .25, 6.9, .95, 1.5], [.25, 3, 8.1, .6, 1.5], [.8, 1.75, 7.8, .6, 1.5]], disc: [.03, .152, .02, '246,248,250'],
    paint(K) {
      const { c, PJ, shade, dpr } = K, Z = 9, wl = [.6, .57, .54], WX = .85, W0 = 2.9, W1 = 4.1, XL = -3.4, tx = (x, y) => .84 + .3 * fbm(x * 5 + 4, y * 5 + 2, 3), at = (u, v) => PJ(u, v, Z), glow = (nx, nz, x, y, z) => (shade(wl, nx, 0, nz, x, y, z)[2] - 14) / 80;
      c.save(); c.beginPath(); c.rect(0, 0, K.W, K.H); trace(c, [at(-WX, W0), at(WX, W0), at(WX, W1), at(-WX, W1)]); c.clip('evenodd');
      K.planeZ(Z, XL, 30, 0, 12, (x, y) => shade(wl, 0, 0, -1, x, y, Z).map((v) => v * tx(x, y))); K.masonry(at, XL, 16, 0, 9.24, .98, .42, 2, (x, y) => glow(0, -1, x, y, Z)); c.restore();
      K.wallX(XL, 2, Z, 0, 12, (y, z) => shade(wl, 1, 0, 0, XL, y, z).map((v) => v * tx(z + 30, y))); K.masonry((u, v) => PJ(XL, v, u), 2.5, Z, 0, 9.24, .98, .42, 5, (z, y) => glow(1, 0, XL, y, z));
      K.planeY(0, XL, 30, 1.6, Z, (x, z) => shade([.52, .5, .48], 0, 1, 0, x, 0, z).map((k) => k * (.72 + .5 * fbm(x * 1.5, z * 1.5, 4))));
      { const ln = new Path2D(); for (let j = 0, z = 2.4; z < Z; z += 1.1, j++) { const a = PJ(XL, 0, z), b = PJ(16, 0, z); ln.moveTo(a[0], a[1]); ln.lineTo(b[0], b[1]); for (let x = XL + (j % 2) * .8; x < 14; x += 1.6) { const u = PJ(x, 0, z), v = PJ(x, 0, z + 1.1); ln.moveTo(u[0], u[1]); ln.lineTo(v[0], v[1]); } } c.strokeStyle = 'rgba(0,0,8,.42)'; c.lineWidth = 1.2 * dpr; c.stroke(ln); }
      const seam = (x0, y0, x1, y1, r) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(0,0,6,0)'); g.addColorStop(.5, 'rgba(0,0,6,.5)'); g.addColorStop(1, 'rgba(0,0,6,0)'); c.fillStyle = g; c.fillRect(...r); }, k0 = at(XL, 0), e = 34 * dpr; // the dark that gathers in the corners
      seam(k0[0] - e, 0, k0[0] + e, 0, [k0[0] - e, 0, 2 * e, k0[1]]); seam(0, k0[1] - e, 0, k0[1] + e, [0, k0[1] - e, K.W, 2 * e]);
      // the deep reveal of the window: sill and jambs catching the moon, then the bars
      const bk = (u, v) => PJ(u, v, Z + .55); [[[-WX, W0], [WX, W0], [150, 172, 206]], [[WX, W0], [WX, W1], [104, 124, 160]], [[-WX, W1], [-WX, W0], [34, 40, 58]], [[WX, W1], [-WX, W1], [20, 24, 38]]].forEach(([a, b, col]) => { const P = [at(...a), at(...b), bk(...b), bk(...a)], g = c.createLinearGradient(P[0][0], P[0][1], P[3][0], P[3][1] + .1); g.addColorStop(0, rgb(col.map((v) => v * .7))); g.addColorStop(1, rgb(col)); K.poly(P, g); });
      const s = at(0, 0)[2], bar = (x0, y0, w, h, v) => { const g = v ? c.createLinearGradient(x0, 0, x0 + w, 0) : c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#5c6880'); g.addColorStop(.35, '#1a1e2a'); g.addColorStop(1, '#07080e'); c.fillStyle = g; c.fillRect(x0, y0, w, h); };
      for (let i = 1; i < 6; i++) { const q = at(-WX + i * WX / 3, W1); bar(q[0] - .035 * s, q[1], .07 * s, (W1 - W0) * s, 1); } [.33, .68].forEach((v) => { const q = at(-WX, mix(W0, W1, v)); bar(q[0], q[1], WX * 2 * s, .06 * s, 0); });
      const tl = at(-WX, W1); c.strokeStyle = 'rgba(180,200,232,.5)'; c.lineWidth = 1.4 * dpr; c.strokeRect(tl[0], tl[1], WX * 2 * s, (W1 - W0) * s);
      // the window's light on the floor, with the shadows of its bars
      const fl = (u, v) => PJ(u + v * .47, 0, Z - v * .54);
      c.save(); c.shadowColor = 'rgba(200,220,255,.8)'; c.shadowBlur = 9 * dpr; for (let i = 0; i < 6; i++) [[0, .31], [.36, .66], [.71, 1]].forEach(([p, q]) => { const a = -WX + i * WX / 3 + .04, b = a + WX / 3 - .08, v0 = mix(W0, W1, p), v1 = mix(W0, W1, q); K.poly([fl(a, v0), fl(b, v0), fl(b, v1), fl(a, v1)], 'rgba(196,214,244,.62)'); }); c.restore();
      K.fl = fl; K.at = at;
    },
    live(K, c, q, t) { // the shaft from the window to the floor, dust turning in it
      const { fl, at } = K, a = at(0, 3.5), b = fl(0, 3.5), k = .3 + .08 * Math.sin(q * 4), g = c.createLinearGradient(a[0], a[1], b[0], b[1]), k0 = c.globalAlpha; g.addColorStop(0, `rgba(190,212,250,${k.toFixed(3)})`); g.addColorStop(1, `rgba(170,196,240,${(k * .3).toFixed(3)})`);
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.globalAlpha = k0 * .42; for (let i = 0; i < 6; i++) { const u0 = -.815 + i * .85 / 3, u1 = u0 + .85 / 3 - .07; c.beginPath(); trace(c, hull([[u0, 2.9], [u1, 2.9], [u1, 4.1], [u0, 4.1]].flatMap(([u, v]) => [at(u, v), fl(u, v)]))); c.fill(); }
      c.fillStyle = '#e4eeff'; for (let i = 0; i < 50; i++) { const u = (hash(i, 7) - .5) * 1.5, v = 2.95 + hash(i, 8) * 1.1, m = (hash(i, 9) + q * .12 + t * .008) % 1, A = at(u, v), B = fl(u, v), s = (.7 + hash(i, 6)) * K.dpr; c.globalAlpha = k0 * .7 * hash(i, 3) * Math.sin(Math.PI * m); c.fillRect(mix(A[0], B[0], m) + Math.sin(t * .5 + i) * 3, mix(A[1], B[1], m), s, s); } c.restore();
    } },
  { // 8 · Tus at dawn: the mountains take the first light, the gold dome over the low town
    ch: 17, f: 1.3, hy: .6, hm: .4, sky: [[50, 62, 112], [156, 126, 158], [248, 196, 158]], gnd: [110, 90, 84], stars: .15, clouds: ['255,190,170', .36], sun: [-.78, .26, -.42], sunC: [1.35, .82, .5], amb: [.3, .29, .4], fog: 2600, haze: [196, 164, 172], warm: 3, glow: [-.42, .8, '255,206,150', .55],
    paint(K) {
      const ridge = (x, z) => { let s = 0, a = 1, u = x / 900 + 2.3, v = z / 1100 + 7; for (let i = 0; i < 5; i++, a *= .5) { s += a * (1 - Math.abs(2 * noise(u, v) - 1)); u = u * 2.05 + 11; v = v * 2.05 + 5; } return s / 1.9; };
      K.land((x, z) => (z < 700 ? 0 : 560 * smooth(seg(z, 900, 3000)) * ridge(x, z) ** 1.5 * (.66 + .34 * Math.sin(x / 1100 + 1.1)) + 24 * fbm(x / 160, z / 160) * seg(z, 700, 1200)), (x, z, h) => (h > 300 ? [.62, .58, .58] : earth([.52, .44, .34], 12)(x, z)), 5200);
      [[900, 60, .5], [520, 30, .4], [330, 16, .3]].forEach(([z, h, a]) => K.haze(z, h, [250, 206, 184], a));
      K.town(150, 17, (x, z, w) => !(Math.abs(x) < 24 + w / 2 && z > 86 && z < 178) && (Math.abs(x) > 4 + w / 2 || z > 178), 66, 420, .8);
      shrine(K, { z: 140, hw: 20, k: .94, domes: [0], glow: .25 }); K.haze(76, 5, [246, 204, 184], .22);
    } },
  { // 9 · by the river in the last light: two gold domes, two minarets, their images in the water, palms
    ch: 7, f: 1.2, hy: .62, hm: .42, sky: [[14, 38, 58], [58, 104, 118], [240, 184, 124]], gnd: [70, 74, 72], stars: .25, clouds: ['255,190,140', .3], sun: [-.7, .22, -.5], sunC: [1.2, .74, .42], amb: [.24, .29, .33], fog: 800, lit: .45, warm: 12, lampC: [1.2, .72, .32], pl: [[0, 5, 128, 1, 12], [-22, 4, 130, .7, 10], [22, 4, 130, .7, 10]], glow: [-.36, .8, '255,190,120', .5], squash: 1.15,
    paint(K) {
      const { c, PJ, dpr } = K, spot = (g) => [(g() < .3 ? -1 : 1) * (40 + g() * 110), 126 + g() * 60, 11 + g() * 7]; K.land(() => 0, earth([.42, .4, .3], 9), 3000, .1); K.town(60, 5, (x, z, w) => Math.abs(x) > 42 + w / 2 || z > 210, 140, 330, .8);
      grove(K, 34, 300, spot, (x, z) => z > 152); shrine(K, { z: 152, hw: 30, k: .92, domes: [-13, 13], dk: .88, minars: [-32, 32], glow: .6 }); grove(K, 34, 300, spot, (x, z) => z <= 152);
      K.box({ x0: -230, x1: 230, z0: 116, z1: 118, h: 1.5, alb: MUD, course: .5 });
      const y0 = K.shore = PJ(0, 0, 116)[1]; K.water([[0, y0], [K.W, y0], [K.W, K.H], [0, K.H]], y0, K.H, .7); c.fillStyle = 'rgba(8,10,16,.5)'; c.fillRect(0, y0 - dpr, K.W, 2.4 * dpr);
    },
    live(K, c, q, t) { const h = K.H - K.shore; for (let i = 0; i < 90; i++) { const v = hash(i, 1) ** 1.5, k = Math.sin(t * (.6 + hash(i, 2)) + i * 2.4 + q * 14); if (k > .1) add(c, i % 4 ? '255,208,150' : PALE, (hash(i, 3) + q * .03) % 1 * K.W * .7, K.shore + 4 + v * h, (5 + 46 * v) * K.dpr, .4 * k, (1 + 1.4 * v) * K.dpr); } } },
  { // 10 · Samarra in a warm evening: the spiral minaret and the long wall of the great mosque
    ch: 6, f: 1.2, hy: .66, hm: .465, sky: [[62, 44, 74], [196, 112, 78], [255, 202, 132]], clouds: ['255,176,110', .42], sun: [-.86, .26, -.34], sunC: [1.9, 1.12, .58], amb: [.25, .2, .25], fog: 900, glow: [-.5, .9, '255,214,140', .7],
    paint(K) {
      const { c, PJ, shade, fg, dpr } = K, Z = 170, X0 = -4, AL = [.78, .58, .4];
      K.land((x, z) => 40 * seg(z, 600, 1800) * fbm(x / 500, z / 500) + .8 * (fbm(x / 16, z / 16, 3) - .4) * (1 - seg(z, 90, 120)), earth([.68, .5, .34], 9)); K.town(46, 29, (x) => Math.abs(x) > 30, 260, 420, .8);
      const wall = { x0: 34, x1: 250, z0: 208, z1: 212, h: 11, alb: AL, course: 1.1 }, base = { x0: X0 - 17, x1: X0 + 17, z0: Z - 17, z1: Z + 17, h: 3.4, alb: AL, arch: [9, 1.1, 2.4] };
      const cone = Array.from({ length: 12 }, (_, i) => i / 12 * TAU).flatMap((a) => [[X0 + 15 * Math.cos(a), 3, Z + 15 * Math.sin(a)], [X0 + 3 * Math.cos(a), 52, Z + 3 * Math.sin(a)]]);
      K.cast([K.castBox(wall), K.castBox(base), cone], .4); K.box(wall); for (let x = 38; x < 250; x += 15) K.lathe(x, 208, [[2.4, 0], [2.3, 11], [.1, 11.01]], 0, 1, K.skin(AL));
      K.haze(200, 7, [255, 206, 146], .25); K.box(base);
      // the ramp winds up the outside: each turn is a wall whose top and foot both climb round it, painted from the top turn down
      const T = 5.2, H0 = 3.4, HH = 47, N = 56, rise = (a, j) => H0 + Math.min(HH, Math.max(0, (j + a / TAU + .5) / T * HH));
      K.lathe(X0, Z, [[2.6, 47], [2.5, 52.4], [2.8, 52.5], [2.7, 53.2], [.1, 54]], 0, 1, K.skin(AL));
      for (let k = 6; k >= -1; k--) for (let i = 0; i < N; i++) {
        const a0 = (i / N - .5) * Math.PI, a1 = ((i + 1.08) / N - .5) * Math.PI, b0 = rise(a0, k), t0 = rise(a0, k + 1); if (t0 - b0 < .05) continue;
        const r = mix(14.6, 2.9, c01((b0 - H0) / HH)), P = (a, y) => PJ(X0 + Math.sin(a) * r, y, Z - Math.cos(a) * r), A = P(a0, b0), B = P(a1, rise(a1, k)), C = P(a1, rise(a1, k + 1)), D = P(a0, t0), am = (a0 + a1) / 2, col = fg(shade(AL.map((v) => v * (.92 + .16 * hash(i, k + 20))), Math.sin(am), .12, -Math.cos(am)), Z), g = c.createLinearGradient(0, A[1], 0, D[1]);
        [[0, .5], [.16, .82], [.8, 1], [.93, 1.22], [1, 1.1]].forEach(([v, m]) => g.addColorStop(v, rgb(col.map((e) => Math.min(255, e * m))))); K.poly([A, B, C, D], g);
        c.strokeStyle = 'rgba(60,24,10,.13)'; c.lineWidth = .8 * dpr; c.beginPath(); for (let j = 1; j < 9; j++) { c.moveTo(A[0], mix(A[1], D[1], j / 9)); c.lineTo(B[0], mix(B[1], C[1], j / 9)); } c.stroke();
        c.strokeStyle = rgb(col.map((v) => Math.min(255, v * 1.35 + 14)), .9); c.lineWidth = 1.3 * dpr; c.beginPath(); c.moveTo(D[0], D[1]); c.lineTo(C[0], C[1]); c.stroke();
      }
      [[-52, 150, 13], [-60, 162, 15], [-46, 172, 12], [44, 150, 14], [52, 160, 12]].forEach(([x, z, h], i) => K.palm(x, z, h, i + 400)); K.stones(200, 15, 12, 110, .2, [.56, .42, .3]);
    } },
  { // 11 · the garrison by night: a brick wall, its round towers, torches
    ch: 4, f: 1.15, hy: .7, hm: .48, sky: [[4, 7, 18], [14, 20, 44], [36, 42, 70]], stars: .9, clouds: ['120,130,170', .12], sun: [-.5, .6, -.5], sunC: [.17, .23, .38], amb: [.06, .072, .125], lampC: [1.5, .78, .3], fog: 500, lit: .4,
    pl: [-26, -15.6, -4.4, 4.4, 15.6, 26].map((x) => [x, 5, 38.7, 2.1, 4.6]),
    paint(K) {
      const { c, PJ, dpr } = K, AL = [.62, .48, .35], Z = 45; K.land((x, z) => .35 * (fbm(x / 6, z / 6, 3) - .4), earth([.55, .44, .33], 5));
      K.town(26, 41, (x) => Math.abs(x) > 5, 62, 110, .6); [[-20, 60, 14], [17, 64, 15], [24, 58, 13]].forEach(([x, z, h], i) => K.palm(x, z, h, i + 500));
      K.box({ x0: -70, x1: 70, z0: Z, z1: Z + 2, h: 9, alb: AL, course: .7, cren: 1 }); K.box({ x0: -3.4, x1: 3.4, z0: Z - 1, z1: Z, h: 10.4, alb: AL, course: .7, big: [1.9, 6.4], glow: .12, cren: 1 });
      [-31, -10, 10, 31].forEach((x) => {
        K.lathe(x, Z, [[4, 0], [3.7, 10.6], [4.2, 11.3], [4.2, 12.4], [.1, 12.41]], 0, 1, K.skin(AL)); const s = PJ(x, 0, Z)[2];
        c.strokeStyle = 'rgba(0,0,8,.17)'; c.lineWidth = dpr; c.beginPath(); for (let y = .7; y < 11; y += .7) { const q = PJ(x, y, Z), r = mix(4, 3.7, y / 10.6) * s, e = r * (4 - y) / Z * 1.33; c.moveTo(q[0] - r, q[1]); c.bezierCurveTo(q[0] - r, q[1] + e, q[0] + r, q[1] + e, q[0] + r, q[1]); } c.stroke();
        for (let i = -4; i <= 4; i++) { const a = i / 4.6 * Math.PI / 2, X = x + Math.sin(a) * 4.2, z = Z - Math.cos(a) * 4.2, q = PJ(X, 12.4, z), w = .42 * s * Math.cos(a) + 1; c.fillStyle = rgb(K.shade(AL, Math.sin(a), 0, -Math.cos(a), X, 12, z)); c.fillRect(q[0] - w, q[1] - 1.1 * s, w * 2, 1.15 * s); c.fillStyle = 'rgba(150,172,214,.4)'; c.fillRect(q[0] - w, q[1] - 1.1 * s, w * 2, dpr); }
        c.fillStyle = 'rgba(4,2,6,.8)'; [-1.4, 1.4].forEach((d) => { const q = PJ(x + d, 7.4, Z - 3.6); c.fillRect(q[0] - .13 * s, q[1], .26 * s, 1.3 * s); });
      });
      [-26, -15.6, -4.4, 4.4, 15.6, 26].forEach((x) => { const a = PJ(x, 3.6, Z - 1.3), b = PJ(x, 5, Z - 1.9), g = PJ(x, 0, 39.5); c.strokeStyle = '#1c0f08'; c.lineWidth = Math.max(2, .16 * a[2]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); add(c, FIRE, b[0], b[1], 7 * b[2], .5); add(c, FIRE, g[0], g[1], 8 * g[2], .3, 1.2 * g[2]); K.flame(x, 5, Z - 1.9, 3.4, 1, 1); });
      K.stones(150, 25, 8, 38, .12, [.46, .38, .3]);
    } },
  { // 12 · a deep blue night, a thin crescent low over the hills, the light growing under it
    ch: 9, f: 1.2, hy: .72, hm: .5, sky: [[4, 8, 26], [18, 34, 82], [96, 126, 164]], sky2: [[8, 16, 44], [40, 68, 122], [206, 214, 206]], stars: 1, clouds: ['170,196,220', .16], sun: [-.1, .2, .9], sunC: [.36, .44, .5], amb: [.12, .16, .25], fog: 700, haze: [104, 132, 166], glow: [0, 1, '206,232,232', .28, .26], moon: [.12, .2, .03],
    paint(K) {
      K.land((x, z) => 150 * smooth(seg(z, 700, 2400)) * fbm(x / 620 + 4, z / 620) + 16 * smooth(seg(z, 120, 420)) * fbm(x / 120, z / 160 + 3) + 1.9 * (1 - seg(z, 60, 130)) * smooth(fbm(x / 26 + 1.5, z / 15 + 2, 3)), earth([.5, .5, .48], 9), 4200);
      [[1500, 40, .4], [700, 24, .34], [300, 10, .26], [150, 5, .16]].forEach(([z, h, a]) => K.haze(z, h, [176, 202, 214], a));
      const c = K.c, z0 = K.ch * K.F / (K.H - K.hy) * .8, bank = (sd) => Array.from({ length: 60 }, (_, i) => { const z = z0 * (1090 / z0) ** (i / 59); return K.PJ(-.02 * z + 13 * Math.sin(Math.log(z) * 2.3 + .4) * (z / 90) ** .75 + sd * (1.7 + z * .024) + .6 * (noise(z * .6, 3 + sd) - .5) * (1 - seg(z, 60, 130)), 0, z); }); K.river = bank(-1).concat(bank(1).reverse());
      const g = c.createLinearGradient(0, K.hy, 0, K.H); g.addColorStop(0, 'rgba(176,206,222,.9)'); g.addColorStop(.25, 'rgba(104,140,182,.85)'); g.addColorStop(1, 'rgba(16,28,60,.9)'); K.poly(K.river, g); c.strokeStyle = 'rgba(6,12,26,.35)'; c.lineWidth = 3 * K.dpr; c.stroke();
      { const r = gen(12); c.save(); c.clip(); for (let i = 0; i < 260; i++) { const v = r() ** 1.5, y = mix(K.hy + 12 * K.dpr, K.H, v); c.fillStyle = i % 2 ? `rgba(8,16,40,${.1 + .16 * r()})` : `rgba(206,228,240,${.05 + .12 * r()})`; c.beginPath(); c.ellipse(r() * K.W, y, (4 + 60 * v) * K.dpr, (.6 + 1.8 * v) * K.dpr, 0, 0, TAU); c.fill(); } c.restore(); }
      grove(K, 26, 600, (g) => [(g() < .5 ? -62 : 44) + (g() - .5) * 60, 130 + g() * 90, 8 + g() * 7]); K.stones(190, 35, 14, 90, .24, [.44, .44, .44]); [[-13.5, 47, 9], [-11, 41, 10.5]].forEach(([x, z, h], i) => K.palm(x, z, h, i + 700));
    },
    live(K, c, q) { // the light it grows by, on the water and the plain
      const { U, CX, hy, dpr } = K, k0 = c.globalAlpha, g = c.createLinearGradient(0, hy, 0, K.H); g.addColorStop(0, 'rgba(236,248,240,.95)'); g.addColorStop(.35, 'rgba(180,214,228,.5)'); g.addColorStop(1, 'rgba(120,170,206,.04)');
      c.globalAlpha = k0 * smooth(q) * .75; c.beginPath(); trace(c, K.river); c.fillStyle = g; c.fill(); c.globalAlpha = k0; add(c, '176,212,220', CX, hy + 8 * dpr, U * .95, .08 + .2 * q, U * .16);
    } },
];

const STARS = (() => { const r = gen(0x9e3779b9); return Array.from({ length: 620 }, () => [r(), r(), r() ** 2.6, r() * 9, .5 + r() * 2]); })();
const at0 = (i) => .05 + i * .072;

S.line = {
  init(host, st) { st.cv = host.querySelector('canvas'); st.ctx = st.cv.getContext('2d'); st.kept = new Map(); },
  frame(p, t, host, st) {
    const cv = st.cv, c = st.ctx, N = PLACES.length;
    if (fit(cv)) st.kept.clear();
    const W = cv.width, H = cv.height;
    let i = 0; while (i < N - 1 && p >= at0(i + 1) - .02) i++;
    const k = i > 0 ? smooth(seg(p, at0(i) - .02, at0(i) + .004)) : 1;
    const land = (j) => { // the painted land of a place; past three, the farthest gives its canvas to the new one
      if (st.kept.has(j)) return st.kept.get(j);
      let o = null; if (st.kept.size > 2) { const f = [...st.kept.keys()].sort((a, b) => Math.abs(b - i) - Math.abs(a - i))[0]; o = st.kept.get(f).cv; st.kept.delete(f); }
      o = o || document.createElement('canvas'); o.width = W; o.height = H;
      const K = kit(o, PLACES[j]); PLACES[j].paint(K); st.kept.set(j, K); return K;
    };
    const place = (j, A) => {
      const o = PLACES[j], K = land(j), q = c01((p - at0(j) + .02) / (j < N - 1 ? .096 : .2)), { U, CX, hy, dpr } = K, sky = o.sky2 ? o.sky.map((v, n) => mixc(v, o.sky2[n], smooth(q))) : o.sky;
      c.globalAlpha = A;
      const g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, rgb(sky[0])); g.addColorStop(.6, rgb(sky[1])); g.addColorStop(1, rgb(sky[2])); c.fillStyle = g; c.fillRect(0, 0, W, hy + H * .06);
      if (o.stars) { c.fillStyle = '#eef2fa'; for (const [x, y, m, ph, sp] of STARS) { const X = (x + q * .012) % 1 * W, Y = y * hy, s = (.7 + 1.7 * m) * dpr; c.globalAlpha = A * o.stars * (.25 + .75 * m) * (.76 + .24 * Math.sin(t * sp + ph)) * (1 - y ** 3) * (o.sky2 ? 1 - .5 * q * y : 1); c.fillRect(X, Y, s, s); if (m > .7) add(c, PALE, X + s / 2, Y + s / 2, s * 4, .5); } c.globalAlpha = A; }
      if (o.glow) { const [x, R, col, a, da = 0] = o.glow; add(c, col, CX + x * U, hy, R * U * 1.25, a + da * q, R * U * .62); add(c, col, CX + x * U, hy, R * U * .5, (a + da * q) * .6, R * U * .26); }
      if (o.clouds) for (let n = 0; n < 11; n++) add(c, o.clouds[0], ((hash(n, j) + q * .05 + n * .09) % 1.2 - .1) * W, (.3 + .62 * hash(n, j + 40)) * hy, (.14 + .24 * hash(n, j + 9)) * W, o.clouds[1] * (.4 + .6 * hash(n, 5)), (.006 + .013 * hash(n, 2)) * H);
      if (o.disc) { const [x, y, r, col] = o.disc, X = CX + x * U, Y = hy - y * U; add(c, col, X, Y, r * 6 * U, .34); c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(X, Y, r * U, 0, TAU); c.fill(); }
      if (o.moon) { // a waning crescent, its lit side toward the light below it
        const [x, y, r] = o.moon, R = r * U; c.save(); c.translate(CX + x * U, hy - (y + .02 * q) * U); add(c, PALE, 0, 0, R * 6, .16); c.rotate(-.95); c.fillStyle = '#f6f8f4'; c.beginPath(); c.arc(0, 0, R, Math.PI / 2, Math.PI * 1.5); c.ellipse(0, 0, R * .66, R, 0, -Math.PI / 2, Math.PI / 2, true); c.fill(); c.restore();
      }
      const z = 1 + .045 * q; c.setTransform(z, 0, 0, z, CX * (1 - z), hy * (1 - z)); // the slow drift in: the land comes nearer, the sky stays
      c.drawImage(K.cv, 0, 0);
      K.flames.forEach(([x, y, r, a, ph, s]) => {
        const f = .84 + .16 * Math.sin(t * 7.1 + ph) * Math.sin(t * 4.3 + ph * 2 + q * 20); add(c, FIRE, x, y, r * f, a * .5 * f);
        if (!s) { core(c, x, y, r * .26, Math.min(1, a * 1.3) * f); return; }
        const h = 1.5 * s * f, d = .16 * s * Math.sin(t * 6 + ph); [[1, '#ff9a3c'], [.6, '#fff0c0']].forEach(([m, col]) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - .3 * s * m, y); c.quadraticCurveTo(x - .4 * s * m, y - h * .45 * m, x + d * m, y - h * m); c.quadraticCurveTo(x + .42 * s * m, y - h * .4 * m, x + .3 * s * m, y); c.quadraticCurveTo(x, y + .2 * s * m, x - .3 * s * m, y); c.fill(); });
      });
      if (o.live) o.live(K, c, q, t);
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    };
    if (k < 1) place(i - 1, 1);
    place(i, k);
    if (k === 1 && i < N - 1) land(i + 1); // the next one, ahead of its crossfade
    st.pat = st.pat || c.createPattern(grainTile(), 'repeat');
    c.globalCompositeOperation = 'overlay'; c.globalAlpha = .075; c.fillStyle = st.pat; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  },
};
})();
