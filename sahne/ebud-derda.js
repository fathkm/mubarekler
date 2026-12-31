// EBÜ'D-DERDÂ MAKAMI (Zal Paşa Caddesi, Eyüp): üstü açık, yeşil boyalı dört duvar içinde iki kabir.
// Dayanak: Commons'ta Karakalem'in 19 Eylül 2026 tarihli üç fotoğrafı (CC BY-SA 4.0). Caddeye fotoğrafta görüldüğü gibi üç pencere ve bir kapı açılır.
// Tahminler: yapının haritada sınırı yoktur; boyu ve eni fotoğraf perspektifinden, yeri cadde çizgisiyle iki komşu binadan bulundu. İçerisi yalnız pencere ve kapı aralığından görünür: kabirlerin tam yeri, merdivenin boyu ve bitkiler buradan kestirildi.
// Kitabenin yazısı ve tuğra birebir doğrulanmadığı için yerlerine dal ve çiçek bezemesi kondu; soldaki küçük levhanın yazısı fotoğraftan aynen, sağdaki yazısızdır.
import { cevre as cevreEk, komsu } from "./bulut-c-cevre.js";
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { malzeme, yarim, levhaM, kar, PI } from "./cimcime-ortak.js";
import { Mt, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { cubuk } from "./barok-ortak.js";
import { D4, B1, cev, eksen, sahneO, bosalt, takimla, yaprakla, cimen, nem, yuzey, delikli, gulce } from "./sahabe-ortak.js";

const R = { boya: renk("#6b7766"), yanBoya: renk("#596c5e"), icBoya: renk("#8f9f82"), harpusta: renk("#757f70"), demir: renk("#0f5143"), kapi: renk("#0e5434"), tas: renk("#256b58"), mermer: T_(["#d8d6ce", "#cbc9c0"]), altin: renk("#c9a440"), ahsap: T_(["#a04a1f", "#8c3c18", "#b05a2a", "#7a3214"]), kara: renk("#1b1b1c"), yaprak: T_(["#3f6a2c", "#558036", "#6b9440", "#33592a"]), ot: T_(["#5a7f35", "#6d9040"]), cic: T_(["#d8d06a", "#c9c24f"]) };
const L = 8.5, A = L / 2, BB = 3.1, H = 3.95, D = 0.32, PEN = [[1.0, 2.12], [2.92, 3.99], [4.77, 5.86]], PY0 = 1.13, PY1 = 3.13, K0 = 6.66, K1 = 7.64, KY = 0.15, KH = 2.15, BZ = 0.92, KOR = 6.35; // BZ bahçe toprağı; KOR geçidin sol duvarı

const boyaT = () => { const n = 1024, [c, x] = tuval(n, n); x.drawImage(sivaD(1851, 0.05), 0, 0, n, n); const r = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(1851); lekele(x, n, n, 1852, 0.12);
  // Kabarıp dökülen boya, akıntı ve sürtme izleri
  for (let i = 0; i < 26; i++) { const X = r() * n, Y = r() * n, w = 8 + r() * 26, l = 60 + r() * 260; for (const o of [0, -n]) { const g = x.createLinearGradient(0, Y + o, 0, Y + o + l); g.addColorStop(0, "rgba(70,78,60,0)"); g.addColorStop(0.3, "rgba(70,78,60,.1)"); g.addColorStop(1, "rgba(70,78,60,0)"); x.fillStyle = g; x.fillRect(X, Y + o, w, l); } } for (let i = 0; i < 22; i++) { x.fillStyle = r() < 0.4 ? "rgba(255,255,250,.55)" : "rgba(70,74,66,.28)"; const X = 20 + r() * (n - 40), Y = 20 + r() * (n - 40), q = 2 + r() * 8; x.beginPath(); for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283, e = q * (0.6 + r() * 0.7); x.lineTo(X + Math.cos(a) * e * 0.7, Y + Math.sin(a) * e * 1.5); } x.fill(); } return c; };
// Kitabe levhası: iki sütunda beşer yaldız çerçeveli bölme; içleri düzenli çiçek sırası (yazı değildir)
const kitT = () => { const [c, x] = tuval(1200, 456), al = "#cfa63f"; x.fillStyle = "#15171b"; x.fillRect(0, 0, 1200, 456); x.strokeStyle = al; x.lineWidth = 17; x.strokeRect(8, 8, 1184, 440); x.lineWidth = 4; x.strokeRect(58, 34, 1084, 390);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 2; i++) { const X = 66 + i * 538, Y = 40 + j * 76, w = 530, h = 70, q = 20; x.strokeStyle = al; x.lineWidth = 4; x.beginPath(); x.moveTo(X + q, Y); x.lineTo(X + w - q, Y); x.quadraticCurveTo(X + w - 4, Y + 4, X + w, Y + q); x.lineTo(X + w, Y + h - q); x.quadraticCurveTo(X + w - 4, Y + h - 4, X + w - q, Y + h); x.lineTo(X + q, Y + h); x.quadraticCurveTo(X + 4, Y + h - 4, X, Y + h - q); x.lineTo(X, Y + q); x.quadraticCurveTo(X + 4, Y + 4, X + q, Y); x.stroke();
    // Düzenli sıra: yuvarlak çiçekler, aralarında karşılıklı yaprak çiftleri
    const yp = (a, y, t, L, q) => { x.save(); x.translate(a, y); x.rotate(t); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.5, -q, L, 0); x.quadraticCurveTo(L * 0.5, q, 0, 0); x.fill(); x.restore(); }, yy = Y + h / 2, n = 9, ad = (w - 60) / n;
    for (let k = 0; k <= n; k++) { const a = X + 30 + k * ad; x.fillStyle = "#dcb95e"; if (k < n) { const m = a + ad / 2; for (let p = 0; p < 8; p++) yp(m, yy, p * 0.7854 + 0.39, 23, 7); x.fillStyle = "#15171b"; x.beginPath(); x.arc(m, yy, 5, 0, 7); x.fill(); } x.fillStyle = "#b8903a"; for (const t of [0.75, 2.39, 3.89, 5.53]) yp(a, yy, t, 25, 7); x.beginPath(); x.arc(a, yy, 4, 0, 7); x.fill(); } }
  return c; };
// Oval madalyon: tuğranın yerinde iki dallı çiçek demeti
const ovalT = () => { const [c, x] = tuval(384, 300), al = "#cfa63f"; x.fillStyle = "#15171b"; x.fillRect(0, 0, 384, 300); const yp = (X, Y, t, L, q) => { x.save(); x.translate(X, Y); x.rotate(t); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.5, -q, L, 0); x.quadraticCurveTo(L * 0.5, q, 0, 0); x.fill(); x.restore(); }; x.strokeStyle = x.fillStyle = al; x.lineWidth = 5; for (const s of [-1, 1]) { x.beginPath(); for (let k = 0; k <= 30; k++) { const t = Math.PI / 2 - s * (0.12 + (k / 30) * 2.3); x.lineTo(192 + 112 * Math.cos(t), 150 + 86 * Math.sin(t)); } x.stroke(); for (let k = 1; k < 13; k++) { const t = Math.PI / 2 - s * (0.12 + (k / 13) * 2.3), X = 192 + 112 * Math.cos(t), Y = 150 + 86 * Math.sin(t); yp(X, Y, t - s * 1.0, 30, 9); yp(X, Y, t - s * 2.2, 26, 8); } } for (let k = 0; k < 12; k++) yp(192, 150, (k / 12) * 6.2832, 44, 9); x.beginPath(); x.arc(192, 150, 11, 0, 7); x.fill(); return c; };
// Pembe levha: yazısı fotoğraftan aynen
const tabelaT = () => { const [c, x] = tuval(420, 300); x.fillStyle = "#d3bcb0"; x.fillRect(0, 0, 420, 300); lekele(x, 420, 300, 55, 0.12); x.fillStyle = "#96442e"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, y, p] of [["BU TÜRBEDE", 40, 40], ["SAHABE-İ KİRAMDAN", 96, 40], ["EBU DERDAĞ", 152, 48], ["HAZRETLERİ", 208, 42], ["MEDFUNDUR", 262, 42]]) { x.font = `700 ${p}px "Trebuchet MS", "DejaVu Sans", sans-serif`; x.fillText(t, 210, y, 388); } return c; };
const levhaT = (zemin, m) => { const [c, x] = tuval(128, 128); x.fillStyle = zemin; x.fillRect(0, 0, 128, 128); x.fillStyle = x.strokeStyle = m; gulce(x, 64, 64, 34); return c; };
const M_ = (cep) => malzeme("sed", cep, () => { const Y = yarim(cep); return {
  sedBoya: isle(Mt({ map: doku(Y(boyaT())), roughness: 0.78 }), "siva", { uv: [4, 4], guc: 0.22, kabart: 0.5, doy: 0.05 }), sedKit: levhaM(kitT(), cep), sedMad: levhaM(ovalT(), cep), sedLev: levhaM(tabelaT(), cep), sedLev2: levhaM(levhaT("#e2e2de", "#4a4d4d"), cep),
  sedTas: Mt({ map: doku(sivaD(1853, 0.2)), roughness: 0.68 }), sedYer: isle(Mt({ map: doku(Y(blok(1854, ["#76737d", "#6a6772", "#817d87"], { sira: 40, w0: 0.18, w1: 0.24, derz: "#4d4a54", dg: 2, yas: 0.35 }))), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.7, doy: 0.04 }), sedToprak: isle(Mt({ map: doku(sivaD(1855, 0.3)), roughness: 1 }), "puruzlu", { uv: [3, 3], guc: 1, kabart: 1.4, doy: 0.1 }), sedAltin: Mt({ roughness: 0.4, metalness: 0.6 })
}; });

export function ebudDerda(S) {
  const X = eksen(S, [-3.5, 2.66], 257.6, [9, 7]), { P, ab, W, hat, yuzler, Q } = X, cep = !!S.cep, F = (u, b, h) => W(u - A, b, h);
  const o = sahneO(S, X, {
    yari: 5.4, tepe: 4.6, yayDar: [-7, 7], bakisAyar: { u: 0.36, e: 0.1, d: 11.4, dik: { s: 0.52, e: 0.13, d: 12.4 } }, icMalzeme: () => M_(S.cep), yuru: [...P(3.2, 9.5), ...P(2.9, 5.2)],
    dolu: [Q(-A, A, -BB, BB)], alan: [["kaldirimZ", Q(-A - 5, A + 4.6, BB, BB + 4.4)], ["otopark", Q(A, A + 4.4, -BB, BB)]], sil: (b) => { const [a, c] = ab(...b.m); return (!!b.ek && Math.hypot(a, c) < 26) || (c < 1 && c > -19 && ((a > A + 3 && a < A + 17) || (a < -A - 3 && a > -A - 17))); }, agac: [["cinar", ...P(-0.5, -7.4), 1.0]],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.35 && Math.abs(b) < BB + 0.35) return false; if (a < -A && a > -A - 4 && Math.abs(b - 2.8) < 0.5) return false; return undefined; }
  });
  o.ziyaret = () => [
    { yol: [F(10.6, 10.2, 2.2), F(9.6, 9.2, 1.9)], bak: F(4.2, BB, 1.9), ad: "Ebü’d-Derdâ Makamı", yazi: "Zal Paşa Caddesi üzerinde küçük bir yapıdır; ahşap çatısı bugün yoktur. Ebü’d-Derdâ Şam'da vefat etmiştir. Burası onun adına yapılmış bir makamdır." },
    { yol: [F(8.4, 6.9, 1.75), F(7.2, 6.0, 1.75)], bak: F(7.08, BB, 2.75), ad: "Kitâbe", yazi: "Kapı üstündeki iki sütunlu, beş satırlık kitâbeyi Esad Efendi yazmıştır; makamın 1835'te yenilendiğini anlatır. Yazısı ve üstündeki II. Mahmud tuğrası burada bezemeyle gösterildi." },
    { yol: [F(6.0, 5.7, 1.72), F(5.3, 4.5, 1.75)], bak: F(4.7, 0.6, 1.55), ad: "Pencereler", yazi: "Yeşil demir parmaklıkların ardında, yeşillikler içindeki kabirler görünür." },
    { yol: [F(6.7, 4.9, 1.7), F(7.15, 3.4, 1.7), F(7.2, 1.6, 1.75), F(7.2, -0.6, 2.1), F(7.05, -1.7, 2.55)], bak: F(4.5, 0.6, 1.5), ad: "Kabirlerin yanında dua", yazi: "Taşı yazısız iki kabirden biri Ebü’d-Derdâ'nın makamı, öteki bir türbedarın kabri sayılır. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...F(8.0, 1.5, 0).slice(0, 2), X.g, P(4.1 - A, 0), "dua", "hanim", 1]];
  bosalt(S, o, [[-10, 12, -4, 16]]);
  takimla(S, "sed", o, T_(["#8d9b76"]), renk("#77835f"), 1835); const { r, T_: T } = o, { Y, pano, yanlar, kutu } = T, [On, Sag, Arka, Sol] = yuzler(-A, A, -BB, BB);
  const ton = (c, u, h) => kar(c, nem(h, H, u)), KP = [K0, K1, -0.3, KH];

  function duvarlar() {
    const Bo = Y("Boya"), del = [...PEN.map(([a, b]) => [a, b, PY0, PY1]), KP];
    delikli(Bo, On, 0, L, -0.3, H, 0, (u, h) => ton(R.boya, u, h), del, { ad: 0.6 }); for (const [M, k] of [[Sag, 0.94], [Arka, 1], [Sol, 1]]) yuzey(Bo, M, 0, M.l, -0.3, H, 0, (u, h) => kar(ton(M === Sag ? R.yanBoya : R.boya, u + k * 3, h), k), { ad: 0.6, kay: k });
    // İç yüzler
    const i0 = -A + D, i1 = A - D, j0 = -BB + D, j1 = BB - D, ters = del.map(([a, b, c, d]) => [L - D - b, L - D - a, c, d]).reverse(); delikli(Bo, hat([i1, j1], [i0, j1]), 0, L - 2 * D, 0, H, 0, (u, h) => ton(R.icBoya, u, h), ters, { ad: 0.7 }); for (const [p, q] of [[[i0, j1], [i0, j0]], [[i0, j0], [i1, j0]], [[i1, j0], [i1, j1]]]) { const M = hat(p, q); yuzey(Bo, M, 0, M.l, 0, H, 0, (u, h) => ton(R.icBoya, u, h), { ad: 0.7 }); }
    for (const q of del) { const [a, b, c, d] = q, p = D4(a, b, Math.max(c, KY - 0.1), d); yanlar("sedBoya", On, cev(p), 0, -D, kar(R.icBoya, 0.92)); if (q === KP) for (const Z of [cev(p), cev(p).reverse()]) yanlar("sedBoya", On, Z, -D, -D - 0.06, kar(R.icBoya, 0.92)); if (q === KP) yanlar("sedBoya", On, cev(p).reverse(), 0, -D, kar(R.icBoya, 0.92)); }
    // Alt duvar az dışarıda, üstünde ince kademe; iki uçta gömme ayak
    const alt = (u0, u1, z) => { kutu("sedBoya", On, (u0 + u1) / 2, -0.3, u1 - u0, 1.42, 0, z, kar(R.boya, 0.9), 1); kutu("sedBoya", On, (u0 + u1) / 2, 1.1, u1 - u0, 0.035, 0, z + 0.012, kar(R.boya, 1.05), 1); }; alt(0, 0.47, 0.085); alt(0.47, K0 - 0.13, 0.03); alt(K1 + 0.13, 7.97, 0.03); alt(7.97, L, 0.085);
    for (const [a, b] of [[0, 0.45], [7.99, L]]) kutu("sedBoya", On, (a + b) / 2, 1.12, b - a, H - 1.12, 0, 0.05, kar(R.boya, 1.02), 1); kutu("sedBoya", On, L / 2, 3.72, L - 0.9, 0.05, 0, 0.03, kar(R.boya, 0.98), 1); for (const [u0, u1, h] of [[0, 1.7, 1.0], [1.62, 2.9, 1.09], [2.84, 6.2, 1.13]]) kutu("sedBoya", Sag, (u0 + u1) / 2, h, u1 - u0, 0.04, 0, 0.022, kar(R.yanBoya, 1.08), 1); S.torna("sedBoya", P(A + 0.1, BB - 1.75), [[0.055, X.g - 0.1], [0.055, X.g + 0.6], [0.072, X.g + 0.62], [0.072, X.g + 0.7], [0.045, X.g + 0.72]], 10, kar(R.yanBoya, 1.15));
    // Beton harpuşta
    for (const M of [On, Sag, Arka, Sol]) kutu("sedBoya", M, M.l / 2, H, M.l + 0.24, 0.14, -D - 0.06, 0.12, R.harpusta);
    // Pencere çerçeveleri ve parmaklık
    const cerc = (a, b, c, d, e, kapi) => { for (const [u, h, w, k] of [[a - e / 2, kapi ? c : c - e * 0.4, e, d - c + e * (kapi ? 1 : 1.4)], [b + e / 2, kapi ? c : c - e * 0.4, e, d - c + e * (kapi ? 1 : 1.4)], [(a + b) / 2, d, b - a, e]]) kutu("sedBoya", On, u, h, w, k, 0, 0.042, kar(R.boya, 1.07), 1); };
    for (const [a, b] of PEN) { cerc(a, b, PY0, PY1, 0.14); kutu("sedDemir", On, (a + b) / 2, PY0 - 0.03, b - a + 0.04, 0.045, -D, 0.045, R.demir); dugumlu(On, a + 0.02, b - 0.02, PY0 + 0.03, PY1 - 0.02, -0.1); } cerc(K0, K1, KY, KH, 0.11, true);
  }
  // Düğümlü demir parmaklık: beş dikey çubuk, üç sıra çapraz, iki yanda dalgalı çubuk; kesişmelerde boğumlar, köşelerde levha
  function dugumlu(M, x0, x1, h0, h1, z) {
    const w = x1 - x0, H_ = h1 - h0, q = 0.0105, k = cep ? 3 : 5, c = R.demir, cb = (a, b, kal = q) => cubuk(S, "sedDemir", M(a[0], a[1], z), M(b[0], b[1], z), kal, c, k), X = [0.165, 0.33, 0.5, 0.67, 0.835].map((t) => x0 + t * w), y0 = h0 + 0.17, y1 = h1 - 0.17, Y = (t) => y0 + t * (y1 - y0), bog = (x, y) => { for (const [a, b] of [[0.021, 0.013], [0.013, 0.021]]) cubuk(S, "sedDemir", M(x - a, y - b, z), M(x + a, y + b, z), 0.017, c, 4); };
    for (const [a, b] of [[[x0, h0], [x1, h0]], [[x0, h1], [x1, h1]], [[x0, h0], [x0, h1]], [[x1, h0], [x1, h1]], [[x0, y0], [x1, y0]], [[x0, y1], [x1, y1]]]) cb(a, b, 0.015); for (const x of [X[0], X[4]]) cb([x, h0], [x, h1], 0.012);
    for (const [t0, t1, m] of [[0, 0.21, 1], [0.21, 0.4, 0], [0.4, 0.61, 1], [0.61, 0.8, 0], [0.8, 1, 1]]) for (let i = 0; i < 5; i++) { if (!m) { if (i % 4) cb([X[i], Y(t0)], [X[i], Y(t1)]); continue; } if (i < 4) { cb([X[i], Y(t0)], [X[i + 1], Y(t1)]); cb([X[i + 1], Y(t0)], [X[i], Y(t1)]); bog((X[i] + X[i + 1]) / 2, Y((t0 + t1) / 2)); } for (const t of [t0, t1]) bog(X[i], Y(t)); }
    const n = cep ? 24 : 44; for (const [e, s] of [[X[0], -1], [X[4], 1]]) { let o_ = null; for (let j = 0; j <= n; j++) { const t = j / n, p = [e + s * (0.165 * w - 0.018) * (0.5 - 0.5 * Math.cos(t * 5 * 2 * PI)), Y(t)]; if (o_) cb(o_, p); o_ = p; } }
    for (const [yy, s] of [[y0, -1], [y1, 1]]) for (const m of [(X[0] + X[2]) / 2, (X[2] + X[4]) / 2]) { let o_ = null; const g = (X[2] - X[0]) / 2; for (let j = 0; j <= 10; j++) { const t = (j / 10) * PI, p = [m - g * Math.cos(t), yy + s * 0.14 * Math.sin(t)]; if (o_) cb(o_, p); o_ = p; } }
    for (const [x, y] of [[x0, h0], [X[4], h0], [x0, y1], [X[4], y1]]) pano("sedDemir", M, D4(x, x + 0.165 * w, y, y + 0.17), z + 0.012, R.demir);
  }
  // Damın üstünden caddeye uzanan aydınlatma direği
  function isik() { const c = kar(R.demir, 1.25), k = (a, b, q) => cubuk(S, "sedDemir", F(...a), F(...b), q, c, 6), a = [6.95, 2.7, H + 0.12], t = [7.35, 3.75, H + 1.62], m = [7.08, 3.05, H + 0.62]; k(a, t, 0.028); k([6.6, 2.95, H + 0.12], m, 0.016); k([7.4, 2.95, H + 0.12], m, 0.016); k([7.0, 3.12, H + 0.12], m, 0.016); S.kutu("sedDemir", F(7.38, 3.86, 0).slice(0, 2), X.t, X.g + H + 1.5, 0.3, 0.16, 0.22, R.kara); }
  function kapi() {
    kutu("sedTas", On, (K0 + K1) / 2, -0.05, K1 - K0 + 0.12, 0.2, -D, 0.07, R.mermer[0]); // İçe açık demir kanat, sağ yanda
    { const G = (u, h, z = 0) => On(K1 - 0.04 - 0.2 * u - z, h, -D + 0.02 - 0.98 * u); for (const z of [0, 0.04]) pano("sedDemir", G, D4(0, 0.92, KY + 0.02, KH - 0.03), z, R.kapi); yanlar("sedDemir", G, [...D4(0, 0.92, KY + 0.02, KH - 0.03), [0, KY + 0.02]], 0.04, 0, R.kapi); }
    // Kitabe ve üstündeki oval madalyon
    const k = D4(6.2, 7.96, 2.5, 3.16); pano("sedKit", On, k, 0.06, B1, (x, h) => [(x - 6.2) / 1.76, (h - 2.5) / 0.66]); yanlar("sedAltin", On, cev(k), 0.06, 0, R.altin); const cx = 7.08, cy = 3.43, el = (a, b) => Array.from({ length: 28 }, (_, i) => [cx + a * Math.cos((i / 28) * 2 * PI), cy + b * Math.sin((i / 28) * 2 * PI)]); kutu("sedAltin", On, cx, 3.14, 0.42, 0.18, 0, 0.056, R.altin); kutu("sedDemir", On, cx, 3.14, 0.36, 0.18, 0, 0.062, R.kara); pano("sedAltin", On, el(0.33, 0.255), 0.058, R.altin); yanlar("sedAltin", On, cev(el(0.33, 0.255)), 0.058, 0, R.altin); pano("sedMad", On, el(0.3, 0.225), 0.066, B1, (x, h) => [0.5 + (x - cx) / 0.62, 0.5 + (h - cy) / 0.5]);
    for (const [ad, u, h, w, q] of [["sedLev", 6.24, 1.92, 0.42, 0.3], ["sedLev2", 7.88, 1.86, 0.26, 0.36]]) { const p = D4(u - w / 2, u + w / 2, h, h + q); pano(ad, On, p, 0.05, B1, (x, y) => [(x - u) / w + 0.5, (y - h) / q]); yanlar("sedTas", On, cev(p), 0.05, 0, R.mermer[1]); }
  }
  // İçerisi: sağda geçit ve basamaklar, solda set üstünde kabirler
  function ici() {
    const g0 = KOR - A, i0 = -A + D, i1 = A - D, j0 = -BB + D, j1 = BB - D, duz = (ad, a0, a1, b0, b1, h, c) => S.b(ad).duz(Q(a0, a1, b0, b1).reverse(), null, X.g + h, c, 4); duz("sedToprak", g0 - 0.1, i1, j0, j1, KY - 0.02, renk("#6b4f48")); duz("sedToprak", i0, g0 - 0.16, j0, j1, BZ, renk("#6a5a44"));
    { const Mv = hat([g0, j1], [g0, j0]); yuzey(Y("Boya"), Mv, 0, j1 - j0, 0, BZ + 0.12, 0, (u, h) => ton(R.icBoya, u, h), { ad: 0.6 }); yuzey(Y("Boya"), hat([g0, j0], [g0, j1]), 0, j1 - j0, 0, BZ + 0.12, 0.002, (u, h) => ton(R.icBoya, u, h), { ad: 0.6 }); duz("sedBoya", g0 - 0.18, g0, j0, j1, BZ + 0.12, kar(R.icBoya, 0.95)); yuzey(Y("Boya"), hat([g0 - 0.18, j0], [g0 - 0.18, j1]), 0, j1 - j0, BZ - 0.05, BZ + 0.12, 0, () => R.icBoya, { ad: 1 }); }
    for (let i = 0; i < 4; i++) { const b = -0.95 - i * 0.32, M = hat([g0, b], [i1, b]); kutu("sedTas", M, M.l / 2, KY - 0.1, M.l, 0.1 + 0.2 * (i + 1), -1.9 + i * 0.32, 0, kar(renk("#8b8577"), 0.86 + r() * 0.2), 0.85); }
    // Kabirler: yeşil boyalı, sivri başlı yuvarlak taşlar; alçak kenar taşı
    for (const [u, b, k] of [[4.85, 0.85, 1], [3.25, 0.55, 0.9]]) { const a = u - A; for (const [db, h, q] of [[0.75, 1.3 * k, 0.125], [-0.95, 0.85 * k, 0.1]]) S.torna("sedTas", P(a, b + db), [[q * 1.04, X.g + BZ - 0.1], [q, X.g + BZ + h * 0.5], [q * 1.03, X.g + BZ + h], [q * 0.75, X.g + BZ + h + 0.07], [0.012, X.g + BZ + h + 0.15]], cep ? 12 : 20, R.tas); const M = hat([a - 0.42, b + 0.95], [a + 0.42, b + 0.95]); for (const [x, w, z0, z1] of [[0.05, 0.1, -2.1, 0], [0.79, 0.1, -2.1, 0], [0.42, 0.84, -0.1, 0], [0.42, 0.84, -2.1, -2]]) kutu("sedTas", M, x, BZ - 0.05, w, 0.22, z0, z1, kar(R.tas, 0.9)); }
    const bitki = (n, u0, u1, b0, b1, H0, boy) => yaprakla(S, "sedOt", (z) => { const u = u0 + z() * (u1 - u0), b = b0 + z() * (b1 - b0), t = z() * 6.283, h = BZ + H0 * z() * (0.55 + 0.45 * Math.sin(u * 2.3 + b * 1.7) ** 2); return [F(u, b, h), [Math.cos(t), Math.sin(t)]]; }, n, r, R.yaprak, boy, 1); bitki(3400, 0.5, 2.5, -2.5, 2.4, 0.95, 0.07); bitki(2300, 2.4, 6.0, -2.7, -1.3, 1.0, 0.07); bitki(1300, 3.75, 4.35, -1.0, 2.2, 0.45, 0.05); bitki(1000, 5.4, 6.05, -1.2, 2.3, 0.5, 0.05); bitki(500, 2.95, 5.2, -0.4, 1.4, 0.3, 0.045);
    cimen(S, "sedOt", (u, b) => F(u, b, BZ), 260, (z) => [0.5 + z() * 5.5, -2.6 + z() * 5.2], r, [...R.ot, ...R.cic], [0.12, 0.3]);
  }
  function cevre() {
    S.b("sedYer").duz(Q(-A - 5, A + 4.6, BB - 0.1, BB + 4.4).reverse(), null, X.g + 0.004, B1, 4);
    // Soldaki otopark kapısı: siyah demir çerçeve içinde tahta
    const M = hat([-A - 3.7, 2.75], [-A, 2.75]); for (const [a, b] of [[0.04, 1.84], [1.88, 3.66]]) { const w = b - a, c = (a + b) / 2, n = 11; for (const [h0, h1] of [[0.12, 1.05], [1.1, 2.12]]) for (let i = 0; i < n; i++) kutu("sedAhsap", M, a + ((i + 0.5) * w) / n, h0, w / n - 0.008, h1 - h0, -0.02, 0.01 + r() * 0.006, kar(R.ahsap[(r() * 4) | 0], (h0 < 1 ? 0.8 : 1) + r() * 0.15), 1); for (const h of [0.08, 1.04, 2.1]) kutu("sedDemir", M, c, h, w, 0.06, -0.03, 0.04, R.kara); for (const u of [a, b]) kutu("sedDemir", M, u, 0.05, 0.06, 2.12, -0.03, 0.04, R.kara); }
    cimen(S, "sedOt", (u, b) => F(u, b, 0), 40, (z) => [z() * 0.7, BB + 0.06 + z() * 0.12], r, R.ot, [0.06, 0.16]);
  }
  o.yap = () => { duvarlar(); kapi(); isik(); ici(); cevre(); komsu(S, o, [A + 4.5, A + 14, -14, -3.6], 0, 7.9, { yuz: "ahsap", renk: renk("#a9d6e2"), cati: "kirma", catiRenk: renk("#a86f55"), sacak: 1.1, egim: 0.3, ku: 1 }); komsu(S, o, [-A - 15, -A - 4.8, -17, -6], 0, 11.5, { yuz: "apartman", renk: renk("#f3efe8"), ku: 2 }); cevreEk(S, o, { araba: [[A + 2.4, -1.4, [0, 1]]] }); };
  return o;
}
