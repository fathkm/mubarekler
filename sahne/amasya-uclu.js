// AMASYA, TORUMTAY SOKAĞI: Halîfet Gazi (kümbet), Kadılar ve Şâdgeldi Paşa (eyvan) türbeleri tek sahnede.
// Dayanak: Dosseman'ın Commons fotoğrafları (CC BY-SA 4.0), OpenStreetMap bina sınırları. Eyvanların yeri ve ölçüsü OSM'den; kümbetin yeri kuşbakışı iki kareden eyvanlara göre çözüldü
// (OSM'deki sekizgen, fotoğraflardakinden yaklaşık 7 m doğudadır). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: sahne dosyasının ekseni (x doğu, y kuzey, metre); kaydın kendi noktasına göre S.t.kay kadar kaydırılır. h: sokak düzeyinden yükseklik.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar as orguDuz, profil, ag } from "./uc-kumbetler-orgu.js";
import { gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { cokGur } from "./halime-hatun-doga.js";
import { auMalzeme, SK, KS, PK, PX, PY } from "./amasya-uclu-doku.js";
import { auEyvan } from "./amasya-uclu-eyvan.js";
import { auCevre } from "./amasya-uclu-cevre.js";
import { kapiNis } from "./amasya-uclu-kapi.js";
import { kabaOrgu } from "./bulut-d-tas32.js";
const orgu = kabaOrgu(orguDuz, 0.04, { T: 0.1 }); // taşlar tek tek taşar

const PI = Math.PI, B = [1, 1, 1];
export const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
export const TAS = T_(["#a8967e", "#a08e77", "#ae9d86", "#9a8871", "#a5947e", "#aa9982", "#a2917c"]), YENI = T_(["#b8ab9d", "#b1a496", "#beb2a5", "#ab9e8f"]), KOYU = T_(["#8d7d6a", "#958471", "#867764"]);
export const EYT = T_(["#dccbad", "#d3c1a2", "#e1d2b8", "#ccb998", "#d8c6a8", "#ddceb4", "#d4bf9f"]);
export const sinir = (x, a, b) => Math.max(a, Math.min(b, x)), yum = (a, b, x) => { const t = sinir((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const kemer = (w, y0, r) => { const R = (w * w + r * r) / (2 * w); return (u) => y0 + Math.sqrt(Math.max(0, R * R - (Math.abs(u) + R - w) ** 2)); };
export const kemerYol = (w, y0, r, n) => { const f = kemer(w, y0, r); return Array.from({ length: n + 1 }, (_, i) => { const u = -w * Math.cos((i / n) * PI); return [u, f(u)]; }); };
// Geri çekilmiş duvar yüzünde taş yanları öne uzamasın
export const tasDuvar = (Y, M, H, U, a) => { const d = a.d0 || 0; return orgu(Y, d ? (u, h, z = 0) => M(u, h, z + d) : M, H, U, a); };
// Bakış çerçevesi: C taban noktası, a dönüklük (derece). u dışarıdan bakana göre sağa, d dışarıya
export const cerceveM = (C, U, w) => { const n = [U[1], -U[0]]; const M = (u, h, d = 0) => w(C[0] + U[0] * u + n[0] * d, C[1] + U[1] * u + n[1] * d, h); M.U = U; M.n = n; M.at = (u, d) => [C[0] + U[0] * u + n[0] * d, C[1] + U[1] * u + n[1] * d]; M.ters = (x, y) => [(x - C[0]) * U[0] + (y - C[1]) * U[1], (x - C[0]) * n[0] + (y - C[1]) * n[1]]; return M; };
// Delikli düz yüz
export function yuzey(Y, M, dis, delik, d, c = B, uv = 4) {
  const V = (L) => L.map((q) => new THREE.Vector2(...q)), a = V(dis), D = delik.map(V); if (THREE.ShapeUtils.isClockWise(a)) a.reverse(); for (const q of D) if (!THREE.ShapeUtils.isClockWise(q)) q.reverse();
  const T = THREE.ShapeUtils.triangulateShape(a, D), N = [...a, ...D.flat()], P = N.map((q) => M(q.x, q.y, d)), [i, j, k] = T[0], e = [0, 1, 2].map((z) => P[j][z] - P[i][z]), f = [0, 1, 2].map((z) => P[k][z] - P[i][z]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1, s = Y.p.length / 3, C = typeof c === "function" ? c : () => c;
  P.forEach((p, z) => Y.v(...p, [n[0] / l, n[2] / l, -n[1] / l], N[z].x / uv, N[z].y / uv, C(N[z].x, N[z].y))); for (const t of T) Y.i.push(s + t[0], s + t[1], s + t[2]);
}

export const CH = [1.0, 3.6], AH = (-10 * PI) / 180, AP = 3.23, DP = 4.15, HZ = 0.55, HP = 6.95, HE = 7.2; // kümbetin ortası, dönüklüğü, iç yarıçapı, cephe düzlemi, kapı eşiği, cephe ve saçak yüksekliği (eşikten)
const UH = [Math.cos(AH), Math.sin(AH)];
export const KAD = { C: [4.4, -7.25], U: [-0.989, 0.147], W: 7.5, D: 9.1, H: 7.0, a: 2.45, sill: 1.2, hi: 3.05, rise: 2.55, zem: 1.08 };
export const SAD = { C: [-10.45, -12.1], U: [-0.987, 0.162], W: 8.0, D: 8.4, H: 7.75, a: 2.6, sill: 2.25, hi: 3.32, rise: 2.7, zem: 1.85, b: 2.32, ri: 2.62, dip: 0.4 };
export const GL = 1.45; // bahçe düzeyi
const HAT = [[-62, 8.5], [-45.5, 6.6], [-34, 4.3], [-26, 1.0], [-20, -1.7], [-14.7, -4.2], [-11.5, -5.45], [-5.3, -6.25], [0.7, -6.85], [8.2, -7.9], [11.4, -9.2], [20, -9.4], [45, -12]]; // sokağın güney kıyısı
const enter = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) { const a = L[i - 1], b = L[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return L.at(-1)[1]; };
export const arkaY = (x) => -15.4 + Math.min(0, x) * 0.222, guney = (x) => enter(HAT, x), sokakH = (x) => (x < 0 ? -0.018 * x : -0.034 * x), batiX = (y) => -14.7 - (-4.2 - y) * 0.12, duvarH = (x) => enter([[-50, 0.7], [-45, 1.0], [-34, 2.1], [-22, 2.6], [-14, 2.75]], x);

export function amasyaUclu(S, odak) {
  const kay = S.t?.kay || [0, 0], w0 = (x, y, h) => [x - kay[0], y - kay[1], h], P = (x, y) => [x - kay[0], y - kay[1]], ham = (x, y) => S.ham(x - kay[0], y - kay[1]), Z = ham(0, -4) + 0.05, w = (x, y, h) => w0(x, y, Z + h), Yb = (a) => S.b(a), r = rasgele(1225);
  const MH = cerceveM(CH, UH, (x, y, h) => w(x, y, HZ + h)), MK = cerceveM(KAD.C, KAD.U, w), MS = cerceveM(SAD.C, SAD.U, w);
  // Yol çizgisi: haritadaki eksen kümbetin önündeki taş seddin üstüne biniyordu; fotoğraftaki yerine çekildi
  for (const y of S.yollar || []) { const i = y.p.findIndex((q) => Math.hypot(q[0] + kay[0] + 11, q[1] + kay[1] + 1.5) < 0.6); if (i > 0 && i < y.p.length - 1 && !y.auTamam) { y.auTamam = 1; y.en = 4.5; y.tas = 1; y.p = [...y.p.slice(0, i), P(-11, -2.85), P(2, -4.35), P(15.2, -5.2), ...y.p.slice(i + 2)]; } }
  // Sokağın kuzeyindeki iki ev haritada kümbet kadar doğuya kaymış; aynı ölçüde batıya alındı
  for (const b of S.binalar || []) { const x = b.m[0] + kay[0], y = b.m[1] + kay[1]; if (x > 9 && x < 16 && y > 5 && y < 19 && !b.auTamam) { b.auTamam = 1; const k = [-3.4, 1.6]; b.p = b.p.map((q) => [q[0] + k[0], q[1] + k[1]]); b.m = [b.m[0] + k[0], b.m[1] + k[1]]; if (b.k) b.k = { ...b.k, m: [b.k.m[0] + k[0], b.k.m[1] + k[1]] }; } }
  const KD = 0.38, icte = (F, M, x, y, e = 0) => { const [u, d] = M.ters(x, y); return Math.abs(u) < F.W / 2 + e && d < e && d > -F.D - e; };
  function yerA(x, y, b) {
    const yl = guney(x), st = sokakH(x), uz = Math.max(0, Math.abs(x + 3) - 34) / 20;
    let h; if (y > yl - (x < 9.3 ? KD : 0)) { h = st; const [u, d] = MH.ters(x, y); if (u > -4.6 && u < 5.3 && d < 5.15 && d > -3.4) h = 0.38; const park = yum(2, 9, y - (yl + 6)) * (x < -3 ? 1.7 : 0.7); h -= park; const t = yum(yl + 8, yl + 26, y); h = h + (b - Z - h) * t; }
    else if (icte(KAD, MK, x, y, 0.1)) h = KAD.zem - 0.25; else if (icte(SAD, MS, x, y, 0.1)) h = SAD.zem - 0.25;
    else if (x > 7.2) h = y > -10.4 ? st : st + (b - Z - st) * yum(0, 6, -10.4 - y);
    else if (x > batiX(y) - 0.25 && y > arkaY(x) - 0.55 && (x < 0.4 || y > MK(-3.7, 0, 0)[1] + kay[1])) { h = x > 0.7 ? st : GL; if (Math.abs(x + 8.25) < 0.72 && yl - y < 2.3) h = Math.min(GL, st + (GL - st) * ((yl - y) / 2.1) - 0.14); }
    else if (x > batiX(y)) h = 5.9 + (b - Z - 5.9) * yum(-19, -44, y);
    else { h = duvarH(x) + 0.05 + 0.3 * Math.max(0, yl - y - 0.6); h = Math.min(h, 5.9 + 0.1 * Math.max(0, -14 - y)); h += (b - Z - h) * yum(8, 34, yl - y); }
    return Z + h + (b - Z - h) * sinir(uz, 0, 1);
  }
  const poly = (M, L) => L.map(([u, d]) => { const q = M.at(u, d); return P(...q); }), kutuPl = (F, M) => poly(M, [[-F.W / 2, 0], [F.W / 2, 0], [F.W / 2, -F.D], [-F.W / 2, -F.D]]);
  const serbest = (X, Y) => {
    const x = X + kay[0], y = Y + kay[1]; { const [u, d] = MS.ters(x, y); if (Math.abs(u) < 2.05 && d < -1.1 && d > -7.7) return !SANDUKA.some(([a, b, L]) => Math.abs(u - a) < L / 2 + 0.3 && Math.abs(d - b) < 0.5); }
    { const [u, d] = MH.ters(x, y); if (Math.abs(u) < 5.3 && d < DP + 0.4 && d > -4) return false; } if (icte(KAD, MK, x, y, 0.35) || icte(SAD, MS, x, y, 0.35)) return false; return undefined;
  };
  const o = {
    Z, w, P, kay, r, MH, MK, MS, ham, T: (a, b) => P(CH[0] + a, CH[1] + b), merkez: P(...CH), yari: 5.4, on: MH.n, serbest, icKat: Z + SAD.zem, tepe: 12.6, vakit: "ogle", eskiMezar: true, icMerkez: P(...MS.at(0, -4)),
    yama: { m: P(-4, -6), y: 21 }, yer: (X, Y, b) => yerA(X + kay[0], Y + kay[1], b),
    sil: (b) => /Kadılar|Halifet|İltekin|Şadgeldi/i.test(b.ad || "") || (b.tur === "turbe" && Math.hypot(b.m[0] + kay[0], b.m[1] + kay[1]) < 26),
    dolu: [poly(MH, [[-4.6, DP + 0.2], [5.1, DP + 0.2], [3.4, -2], [1.5, -3.4], [-3.6, -3.4], [-4.6, 0]]), kutuPl(KAD, MK), kutuPl(SAD, MS)],
    alan: [["toprak", [P(-14.4, -4.6), P(-11.5, -5.8), P(-9.0, -6.1), P(-9.1, -10.7), P(-14.9, -9.6)]], ["toprak", [P(-7.5, -6.4), P(0.3, -7.2), P(-0.4, -13.1), P(-7.6, -10.9)]], ["mezarlik", [P(-15.4, -4.4), P(-20, -2.2), P(-26, 0.5), P(-34, 3.8), P(-44, 6.0), P(-46, -8.6), P(-35, -10.8), P(-22, -14), P(-16.4, -14.2)]], ["cim", [P(-10.5, 1.2), P(-4.6, 0.4), P(-3.8, 7.6), P(-0.5, 12), P(-3, 20), P(-12, 20), P(-11, 8)]]],
    agac: [["cam", ...P(-21.5, -5.6), 0.62], ["cam", ...P(-28.5, -3.2), 0.6], ["cam", ...P(-32.5, -6.5), 0.75], ["cinar", ...P(-18.4, -12.4), 0.55]],
    bakis: { u: [0.673, -0.74], e: 0.14, d: 17 }, yuru: [...P(-6.2, -4.2), ...P(0.2, 0)], engeller: [], icMalzeme: () => auMalzeme(S.cep)
  };
  const W = (x, y, h) => w(x, y, h), H_ = (u, h, d) => MH(u, h, d);
  o.ziyaret = () => [
    { yol: [W(-9.6, -3.2, 3.4), W(-6.6, -4.6, 2.2)], bak: W(0.4, 0.2, 4.4), ad: "Halîfet Gazi Türbesi", yazi: "Dânişmendli ve Selçuklu emîri Halîfet Gazi 1232'de şehit düştü. Kümbeti, yaptırdığı medresenin doğusuna bitişikti. Medreseden geriye soldaki tuğla ayak ile moloz duvarlar kaldı." },
    { yol: [W(-3.4, -5.0, 1.8), H_(0.4, 1.35, DP + 3.6)], bak: H_(0, 2.9, DP), ad: "Taç kapı", yazi: "Sokağa bakan yüzü baştan başa oymadır. Mukarnaslı kapıyı bir şerit basamak basamak çevirir. İki yanda yıldız geçmeli birer kuşak yükselir. Kapı demir parmaklıkla kapalıdır." },
    { yol: [H_(5.6, 1.6, DP + 2.6), H_(9.4, 1.6, DP + 1.4), H_(10.2, 1.6, 0.4)], bak: H_(2.9, 3.5, 0), ad: "Doğu yüzü", yazi: "Kümbet sekiz yüzlüdür, üstünü taş bir külah örter. Doğu yüzündeki pencerenin çevresini zikzaklı bir silme dolanır." },
    { yol: [W(6.0, -4.9, 1.8), W(3.6, -4.6, 2.5)], bak: MK(0, 2.9, -5), ad: "Kadılar Türbesi", yazi: "Sokağın karşısındaki bu eyvanda, Amasya'da ve başka şehirlerde görev yapmış kadılar yatar. Önü büyük bir kemerle sokağa açılır." },
    { yol: [W(-3.6, -4.5, 1.9), W(-8.0, -4.6, 1.8), W(-8.25, -7.4, 2.75), W(-8.4, -9.2, 3.1)], bak: MS(0, 4.0, -2), ad: "Şâdgeldi Paşa Türbesi", yazi: "Basamaklar küçük bir bahçeye çıkar. Karşıdaki eyvan, 1381'de savaşta ölen Hacı Şâdgeldi Paşa'nın türbesidir." }
  ];
  o.insan = () => [[...P(-3.6, -3.6), S.h(...P(-3.6, -3.6)), P(0.4, 0), "bagli", "amca"], [...P(-11.4, -10.6), S.h(...P(-11.4, -10.6)), P(-11.2, -14), "dua", "hanim"]];

  /* ================= Ortak çizim ================= */
  const oy = (M, yol, en, d, k, c, s0 = 0) => kusakYol(Yb("auOyma"), M, yol, en, d, SK[k], KS, c, { s0 });
  const sirala = (L, b = 0.36) => { const q = [L[0]]; for (let i = 1; i < L.length; i++) { const n = Math.max(1, Math.round((L[i] - L[i - 1]) / b)); for (let k = 1; k <= n; k++) q.push(L[i - 1] + ((L[i] - L[i - 1]) * k) / n); } return q; };
  const yanYuz = (ad, M, yol, d0, d1, c, n = 1) => { const t = [0]; for (let i = 1; i < yol.length; i++) t.push(t[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]) / 4); ag(Yb(ad), (i, j) => M(yol[i][0], yol[i][1], d0 + ((d1 - d0) * j) / n), yol.length - 1, n, c, (i, j) => [(j * (d0 - d1)) / n / 4, t[i]]); };
  const levha = (M, n, d, k, c) => { const X = n.map((q) => q[0]), V = n.map((q) => q[1]), a = Math.min(...X), b = Math.max(...X), e = Math.min(...V), f = Math.max(...V), uv = ([u, h]) => [((k % PX) + 0.02 + 0.96 * ((u - a) / (b - a))) / PX, 1 - (((k / PX) | 0) + 0.98 - 0.96 * ((h - e) / (f - e))) / PY], m = [(a + b) / 2, (e + f) / 2]; for (let i = 0; i < n.length; i++) { const p = n[i], q = n[(i + 1) % n.length]; Yb("auPano").dort(M(...m, d), M(...p, d), M(...q, d), M(...q, d), [...uv(m), ...uv(p), ...uv(q), ...uv(q)], c); } };
  const daireN = (u, h, q, n = 28) => Array.from({ length: n }, (_, i) => [u + q * Math.cos((i / n) * 2 * PI), h + q * Math.sin((i / n) * 2 * PI)]), kareN = (u, h, a, b = a) => [[u - a, h - b], [u + a, h - b], [u + a, h + b], [u - a, h + b]];
  const kutuM = (ad, M, u, h, d, en, der, boy, c) => S.kutu(ad, P(...M.at(u, d)), M.U, M(0, h)[2], en, der, boy, c);
  const kara = (M, a, b, h0, h1, d) => Yb("auKara").dort(M(a, h0, d), M(b, h0, d), M(b, h1, d), M(a, h1, d), [0, 0, 1, 0, 1, 1, 0, 1]);
  // Pürüzlü moloz duvar: hat boyunca kesit; H(s) üst kot, dip(s) alt kot (sokağa göre)
  const molozDuvar = (L, en, H, dip, { c = B, puruz = 0.09, ust = 0.16, ad = "auMoloz", tohum = 1, kose = true } = {}) => {
    const s = [0]; for (let i = 1; i < L.length; i++) s.push(s[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const T = s.at(-1), n = Math.max(3, Math.ceil(T / 0.34)), at = (q) => { let i = 1; while (i < L.length - 1 && s[i] < q) i++; const k = (q - s[i - 1]) / (s[i] - s[i - 1]), a = L[i - 1], b = L[i], l = s[i] - s[i - 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    const V = 7, KE = [...Array.from({ length: V + 1 }, (_, k) => [1, k / V]), [0.35, 1.01], [-0.35, 1.01], ...Array.from({ length: V + 1 }, (_, k) => [-1, 1 - k / V])];
    const F = (i, j) => { const q = (T * i) / n, [x, y, nx, ny] = at(q), [e, t] = KE[j], h1 = H(q), h0 = dip(q), g = cokGur(q * 1.5 + tohum * 7 + e * 3, t * 4 + tohum, 3) - 0.5, uc = kose && (i === 0 || i === n) ? 0.82 : 1, k = (e * en * uc) / 2 + Math.sign(e) * g * 2 * puruz, h = h0 + (h1 - h0) * t + (t > 0.98 ? (cokGur(q * 2.3 + tohum, e * 2, 3) - 0.5) * 2 * ust : 0); return w(x + nx * k, y + ny * k, h); };
    ag(Yb(ad), F, n, KE.length - 1, (i, j) => kar(c, (0.82 + 0.3 * cokGur(i * 0.4 + tohum, j * 0.6, 2)) * (KE[j][1] < 0.12 ? 0.82 : 1)), (i, j) => { const [e, t] = KE[j], q = (T * i) / n; const h1 = dip(q) + (H(q) - dip(q)) * t; return [q / 4 + tohum * 0.37, (e === 1 ? h1 : e === -1 ? 2 * H(T / 2) + en - h1 : H(q) + ((1 - e) * en) / 2) / 4]; });
    for (const i of [0, n]) { const Y = Yb(ad), M0 = F(i, 0), K = KE.map((_, j) => F(i, j)), m = [0, 1, 2].map((z) => (K[0][z] + K.at(-1)[z]) / 2); for (let t = 0; t < K.length - 1; t++) { const j = t, ters = i === n ? 1 : 0; Y.dort(m, K[j + ters], K[j + 1 - ters], K[j + 1 - ters], [0, m[2] / 4, (KE[j][0] * en) / 8, K[j][2] / 4, (KE[j + 1][0] * en) / 8, K[j + 1][2] / 4, (KE[j + 1][0] * en) / 8, K[j + 1][2] / 4], kar(c, 0.85)); } }
  };
  Object.assign(o, { oy, sirala, yanYuz, levha, daireN, kutuM, kara, molozDuvar, Yb });
  const tr = (j, z, u, h) => { const yeni = h > 6.25 || (h > 4.95 && Math.abs(u) < 1.35 && z() < 0.85) || z() < 0.05; const c = yeni ? YENI[(z() * 4) | 0] : z() < 0.12 ? KOYU[(z() * 3) | 0] : TAS[(z() * 7) | 0]; const v = z(); return kar(c, (0.8 + v * 0.28 - (v < 0.12 ? 0.1 : 0)) * (h < 0.7 ? 0.82 : 1)); };
  const duvar = (M, H, U, delik = [], ek = {}) => tasDuvar(Yb("auTas"), M, H, U, { r, en: [0.38, 0.72], g: 0.003, gu: 0.003, dd: 0.014, delik, kal: () => (r() - 0.5) * 0.01, renk: tr, ...ek });

  o.yap = () => {
    if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x + kay[0] + 4, y + kay[1] + 3) > 28); const eski = S.serpistir;
    const uzakta = ([x, y]) => { const a = x + kay[0], b = y + kay[1]; return !(a > -46 && a < 14 && b > -17 && b < 21); };
    S.serpistir = function (b) { const d = eski.call(this, b), el = new Set(o.agac.map((q) => q[1] + "_" + q[2])); for (const k of ["cinar", "servi", "cam"]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0] + "_" + q[1]) || uzakta(q)); d.lamba = d.lamba.filter(uzakta); d.tas = d.tas.filter((q, i) => uzakta(q) || i % 9 === 0); d.yeni = d.yeni.filter(uzakta); d.araba = d.araba.filter((q) => { const a = q[0] + kay[0], b = q[1] + kay[1]; return !(a > -14 && a < 22 && b > -12 && b < 6); }); return d; };
    cephe(); ayaklar(); govde(); kulah(); auEyvan(S, o); auCevre(S, o); S.lambaNok.push(w(9.6, -2.6, 5.2), w(-12.6, 1.3, 5.4));
  };

  /* ================= Halîfet Gazi: oymalı cephe ================= */
  // Zikzak silme: hat boyunca sivri dişler, üç ince kaval
  function zikzak(M, yol, d, adim, dis, yon = 1, c = TAS[2], kal = 0.13) {
    const L = []; for (let i = 1; i < yol.length; i++) { const a = yol[i - 1], b = yol[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / adim)), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = [-t[1] * yon, t[0] * yon]; for (let k = 0; k < n; k++) { const p = (k * l) / n, q = ((k + 0.5) * l) / n; L.push([a[0] + t[0] * p, a[1] + t[1] * p], [a[0] + t[0] * q + m[0] * dis, a[1] + t[1] * q + m[1] * dis]); } if (i === yol.length - 1) L.push(b); }
    const e = kal / 3; profil(Yb("auSilme"), M, L, [[-kal / 2, d, 0.55], [-kal / 2, d + 0.075, 0.9], [-kal / 2 + e * 0.7, d + 0.09, 1.08], [-kal / 2 + e, d + 0.045, 0.62], [-kal / 2 + e * 1.4, d + 0.07, 1.02], [-kal / 2 + e * 1.8, d + 0.07, 1], [-kal / 2 + e * 2, d + 0.03, 0.62], [-kal / 2 + e * 2.4, d + 0.045, 0.98], [kal / 2, d + 0.04, 0.95], [kal / 2, d, 0.6]], (i) => kar(c, 0.94 + 0.1 * ((i * 7) % 5) / 5));
  }
  // Mazgallı silme: dik açılı basamaklar
  function mazgal(M, x, h0, h1, d, yon, c) { const L = [], n = Math.round((h1 - h0) / 0.375); for (let k = 0; k < n; k++) { const a = h0 + ((h1 - h0) * k) / n, b = a + (h1 - h0) / n / 2, e = a + (h1 - h0) / n; L.push([x, a], [x, b], [x + yon * 0.15, b], [x + yon * 0.15, e]); } profil(Yb("auSilme"), M, L, [[-0.085, d, 0.5], [-0.08, d + 0.09, 0.95], [-0.03, d + 0.1, 1.06], [-0.015, d + 0.055, 0.6], [0.0, d + 0.075, 1.02], [0.03, d + 0.075, 1], [0.04, d + 0.03, 0.62], [0.055, d + 0.05, 0.98], [0.08, d + 0.045, 0.95], [0.085, d, 0.6]], c); }
  // Burma kaval: hat boyunca yarım yuvarlak halat
  function halat(M, L, d, R, c) { const N = L.length, nr = L.map((p, i) => { const f = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, n1 = i ? f(L[i - 1], p) : f(p, L[1]), n2 = i < N - 1 ? f(p, L[i + 1]) : n1, k = Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [(n1[0] + n2[0]) / k, (n1[1] + n2[1]) / k]; }), n = S.cep ? 4 : 6; let s = 0; for (let i = 1; i < N; i++) { const l = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]), q = (k, j) => { const t = -PI / 2 + (j * PI) / n, e = R * Math.sin(t); return M(L[k][0] + nr[k][0] * e, L[k][1] + nr[k][1] * e, d + R * 1.25 * Math.cos(t)); }; for (let j = 0; j < n; j++) { const u0 = (0.03 + (0.94 * j) / n) / KS, u1 = (0.03 + (0.94 * (j + 1)) / n) / KS, k = 0.62 + 0.5 * Math.sin(((j + 0.5) * PI) / n); Yb("auOyma").dort(q(i - 1, j), q(i, j), q(i, j + 1), q(i - 1, j + 1), [u0, s / 0.4, u0, (s + l) / 0.4, u1, (s + l) / 0.4, u1, s / 0.4], kar(c, k)); } s += l; } }
  function cephe() { // Ölçüler, fotoğrafın cephe düzlemine açılmış hâlinden
    const M = (u, h, d = 0) => MH(u, h, DP + d), YA = 3.0, S1 = Yb("auSilme"), aynaU = (L) => [...L, ...L.slice().reverse().filter(([u]) => u).map(([u, h]) => [-u, h])];
    // Dış yüz, ortadaki geniş göz ve kapıyı çeviren basamaklı girinti
    duvar(M, sirala([-0.75, 0, 0.72, 6.42, HP]), () => [-YA, YA], [{ u0: -2.12, u1: 2.12, alt: 0.72, ust: () => 6.42 }, { u0: -0.8, u1: 0.8, alt: -0.02, ust: () => 0.73 }]);
    const st = [[1.08, 0.72, 3.88], [0.8, 3.88, 4.28], [0.45, 4.28, 4.72]], PEN = [[-0.525, -0.235], [0.115, 0.415]], pen = PEN.map(([a, b]) => ({ u0: a, u1: b, alt: 5.05, ust: (u) => 5.95 - 0.09 * Math.abs(2 * ((u - a) / (b - a)) - 1) ** 3 }));
    duvar(M, sirala([0.72, 3.88, 4.28, 4.72, 5.05, 6.42]), () => [-2.12, 2.12], [...st.map(([a, b, c]) => ({ u0: -a, u1: a, alt: b, ust: () => c })), ...pen], { d0: -0.1 });
    { const L = [[-2.12, 0.72], [-2.12, 6.42], [2.12, 6.42], [2.12, 0.72]]; yanYuz("auTas", M, L, 0, -0.12, kar(TAS[1], 0.75)); }
    const bas = aynaU([[-1.08, 0.74], [-1.08, 3.88], [-0.8, 3.88], [-0.8, 4.28], [-0.45, 4.28], [-0.45, 4.72]]); yanYuz("auTas", M, bas, -0.1, -0.26, kar(TAS[3], 0.72));
    duvar(M, sirala([-0.02, 0.72, 1.45, 2.2, 3.88, 4.28, 4.72], 0.42), () => [-1.1, 1.1], [{ u0: -0.8, u1: 0.8, alt: -0.02, ust: () => 2.2 }, { u0: -0.93, u1: 0.93, alt: 2.2, ust: () => 4.13 }], { d0: -0.24 });
    // Zikzaklı büyük çerçeve: aşağıda mazgal, yukarıda sivri diş
    for (const e of [-1, 1]) { zikzak(M, [[e * 2.24, 3.12], [e * 2.24, 6.56]], 0, 0.36, 0.2, e < 0 ? 1 : -1, TAS[2], 0.19); mazgal(M, e * 2.2, 0.78, 3.12, 0, e, TAS[0]); }
    zikzak(M, [[-2.24, 6.7], [2.24, 6.7]], 0, 0.36, 0.13, 1, YENI[1]);
    // İç çerçeve: dişli yol boyunca burma kaval, dışında ince silme
    { const L = [[-1.1, 1.08]]; for (let k = 0; k < 4; k++) { const h = 1.15 + k * 0.4; L.push([-1.1, h], [-1.23, h + 0.19], [-1.1, h + 0.38]); } for (let k = 0; k < 3; k++) { const h = 2.82 + k * 0.37; L.push([-1.1, h], [-1.17, h], [-1.17, h + 0.15], [-1.1, h + 0.15]); }
      L.push([-1.1, 3.93], [-1.0, 3.93], [-0.93, 4.04], [-0.86, 3.93], [-0.81, 3.93], [-0.81, 4.02], [-0.88, 4.02], [-0.88, 4.16], [-0.81, 4.16], [-0.81, 4.32], [-0.7, 4.32], [-0.62, 4.44], [-0.54, 4.32], [-0.46, 4.32], [-0.46, 4.44], [-0.53, 4.44], [-0.53, 4.58], [-0.46, 4.58], [-0.46, 4.76], [-0.24, 4.76], [-0.14, 4.88], [-0.05, 4.76], [0, 4.76]);
      const T = aynaU(L); halat(M, T, -0.12, 0.05, TAS[2]); profil(S1, M, T, [[0.05, -0.1, 0.55], [0.05, -0.045, 0.95], [0.072, -0.04, 1.05], [0.085, -0.085, 0.62], [0.1, -0.06, 1], [0.12, -0.065, 0.95], [0.125, -0.1, 0.65]], TAS[5]);
      for (const e of [-1, 1]) for (let k = 0; k < 3; k++) { const h = 2.895 + k * 0.37; profil(S1, M, [[e * 1.3, h + e * 0.07], [e * 1.39, h], [e * 1.3, h - e * 0.07]], [[-0.012, -0.1, 0.6], [-0.012, -0.075, 1], [0.012, -0.075, 1], [0.012, -0.1, 0.6]], TAS[1]); } }
    // Basamaklı düz silme: sağda bütün, solda kırık parçalar kalmış
    { const K = [[0, -0.1, 0.5], [0, -0.03, 0.8], [0.03, 0.0, 1.06], [0.075, -0.02, 1], [0.09, -0.1, 0.7]]; profil(S1, M, [[-0.83, 4.62], [-0.83, 4.94], [0.72, 4.94], [0.72, 4.6], [1.0, 4.6], [1.0, 4.2], [1.4, 4.2], [1.4, 0.9]], K, (i) => (i < 3 ? YENI[1] : TAS[i % 7])); for (const [a, b, h] of [[-1.14, -0.82, 4.57], [-1.41, -1.13, 4.12]]) profil(S1, M, [[a, h], [b, h]], K, TAS[1]); }
    // Yıldız geçmeli yüksek kuşaklar, ince silmeler
    for (const [x, h] of [[-1.45, 6.0], [2.05, 6.36]]) { oy(M, [[x, 0.8], [x, h]], 0.5, -0.075, "yildizli", (u, z) => kar(TAS[Math.floor(z * 2.6) % 7], 1.08)); for (const q of [0.015, -0.515]) profil(S1, M, [[x + q, 0.8], [x + q, h]], [[-0.018, -0.1, 0.6], [-0.018, -0.055, 1], [0.018, -0.055, 1], [0.018, -0.1, 0.6]], TAS[1]); }
    // İkiz pencere: ortada kalın silindir sütun
    for (const [a, b] of PEN) yanYuz("auTas", M, [[a, 5.05], [a, 5.86], [(a + b) / 2, 5.95], [b, 5.86], [b, 5.05]], -0.1, -0.6, kar(YENI[1], 0.7)); kara(M, -0.55, 0.45, 5.0, 6.0, -0.58); S.torna("auSilme", P(...MH.at(-0.06, DP - 0.16)), [[0.178, Z + HZ + 5.05], [0.176, Z + HZ + 5.74], [0.15, Z + HZ + 5.84], [0.09, Z + HZ + 5.89], [0.0, Z + HZ + 5.9]], 22, YENI[2]);
    kutuM("auSilme", MH, -0.05, 4.99, DP - 0.03, 1.72, 0.2, 0.06, YENI[0]); profil(S1, M, [[-1.12, 6.32], [1.1, 6.32]], [[0, -0.1, 0.5], [0, -0.04, 0.85], [0.04, 0.0, 1.05], [0.09, -0.1, 0.8]], YENI[0]);
    levha(M, [[-0.34, 4.32], [0.34, 4.32], [0.34, 4.66], [-0.34, 4.66]], -0.225, PK.dallar, TAS[2]);
    // Sütunceler ve yanlarındaki ince oyma şerit
    for (const e of [-1, 1]) { S.torna("auOyma", P(...MH.at(e * 0.87, DP - 0.215)), [[0.06, Z + HZ + 1.15], [0.06, Z + HZ + 2.12]], 12, TAS[2], 1 / KS, 0.6); S.torna("auSilme", P(...MH.at(e * 0.87, DP - 0.215)), [[0.075, Z + HZ + 1.02], [0.075, Z + HZ + 1.12], [0.06, Z + HZ + 1.16]], 12, TAS[0]); kutuM("auSilme", MH, e * 0.87, 2.12, DP - 0.215, 0.14, 0.12, 0.12, TAS[1]); oy(M, [[e < 0 ? -0.95 : 1.05, 1.1], [e < 0 ? -0.95 : 1.05, 2.22]], 0.1, -0.225, "rumi", TAS[5]); }
    const DN = -0.62; yanYuz("auTas", M, [[-0.8, -0.02], [-0.8, 2.2]], -0.24, DN, (i) => kar(TAS[2], 0.7), 2); yanYuz("auTas", M, [[0.8, 2.2], [0.8, -0.02]], -0.24, DN, (i) => kar(TAS[4], 0.7), 2);
    const kt = (u) => 2.0 - 0.13 * (u / 0.46) ** 2; duvar(M, [-0.02, 0.5, 1.02, 1.5, 1.88, 2.12, 2.66, 3.0], () => [-0.82, 0.82], [{ u0: -0.46, u1: 0.46, alt: -0.02, ust: kt }], { d0: DN }); kapiNis({ Yb, M, yanYuz, DN });
    // Demir parmaklıklı kapı
    yanYuz("auTas", M, [[-0.46, -0.02], ...Array.from({ length: 9 }, (_, i) => { const u = -0.46 + 0.115 * i; return [u, kt(u)]; }), [0.46, -0.02]], DN, DN - 0.4, kar(TAS[3], 0.6)); kara(M, -0.48, 0.48, 0, 2.06, DN - 0.38); for (let i = 0; i <= 8; i++) { const u = -0.42 + i * 0.105; cubuk(S, "auPas", M(u, 0.02, DN - 0.08), M(u + (i % 3 - 1) * 0.012, kt(u) - 0.02, DN - 0.08), 0.011, B, 5); } for (let k = 0; k < 8; k++) cubuk(S, "auPas", M(-0.45, 0.12 + k * 0.26, DN - 0.065), M(0.45, 0.12 + k * 0.26, DN - 0.065), 0.009, B, 5); kutuM("auPas", MH, -0.34, 1.0, DP + DN - 0.05, 0.2, 0.04, 0.09, B);
    // Yüzdeki tek süsler: rozetler, sekiz köşeli yıldızlar, altı köşeli mühür
    const tek = [[-2.82, 3.71, 0.18, "cark"], [-2.88, 3.32, 0.17, "sekiz"], [-2.77, 2.46, 0.17, "muhur"], [-2.82, 2.12, 0.18, "semse"], [2.77, 2.5, 0.19, "ag"], [2.8, 2.12, 0.19, "sekiz"]]; for (const [u, h, q, k] of tek) (k === "cark" || k === "semse" ? levha(M, daireN(u, h, q), 0.018, PK[k], TAS[2]) : levha(M, kareN(u, h, q), 0.018, PK[k], TAS[2])); levha(M, daireN(1.26, 4.49, 0.19), -0.075, PK.semse, TAS[2]); levha(M, daireN(1.05, 4.86, 0.19), -0.08, PK.cark, TAS[0]); levha(M, daireN(-1.06, 4.85, 0.19), -0.08, PK.ag, TAS[4]);
    // Taban taşları, eşik ve öndeki devşirme blok sırası
    for (const e of [-1, 1]) for (const [a, b, h, d] of [[0.8, 1.75, 0.7, 0.18], [1.77, 2.6, 0.42, 0.12], [2.62, 3.4, 0.34, 0.16]]) kutuM("auTas", MH, (e * (a + b)) / 2, -0.7, DP + d / 2, b - a - 0.01, d + 0.02, h + 0.7, kar(e < 0 ? TAS[1] : KOYU[1], 0.95)); for (let k = 0; k < 3; k++) kutuM("auTas", MH, 0, -0.75, DP + 0.02 + k * 0.28, 1.5 + k * 0.2, 0.32, 0.72 - k * 0.2, TAS[(k * 2) % 7]);
    let u = -4.4; while (u < 4.6) { const l = 0.6 + r() * 0.75, h = 0.42 + r() * 0.3; if (Math.abs(u + l / 2) > 0.95) S.kutu("auTas", P(...MH.at(u + l / 2, DP + 1.5 + r() * 0.1)), [UH[0] * 0.998 - UH[1] * (r() - 0.5) * 0.06, UH[1] + (r() - 0.5) * 0.06], Z - 0.5, l - 0.03, 0.42 + r() * 0.16, 0.5 + h, kar(YENI[(r() * 4) | 0], 0.9 + r() * 0.2)); u += l; }
    // Yan yüzler ve üst örtü
    for (const e of [-1, 1]) { const Me = (a, h, d = 0) => MH(e * (YA + d), h, DP - 1.2 + (e > 0 ? 1.2 - a : a)); duvar(Me, sirala([e > 0 ? 4.15 : -0.7, HP]), (h) => { const k = Math.round(h / 0.36), t = 1.35 - 0.14 * (k % 2); return e > 0 ? [0, t] : [1.2 - t, 1.2]; }); }
    Yb("auTas").dort(MH(-YA, HP, DP), MH(YA, HP, DP), MH(YA, HP, DP - 2.2), MH(-YA, HP, DP - 2.2), [0, 0, 1.5, 0, 1.5, 0.5, 0, 0.5], YENI[1]);
  }

  /* ================= Medreseden kalanlar ================= */
  function ayaklar() {
    const M = (u, h, d = 0) => MH(u, h, DP + d);
    // Doğuda alçak duvar parçası ve öne çıkan ayağı
    const HD = 4.2; duvar(M, sirala([-0.75, 0, HD]), () => [3.0, 4.25]); const Mo = (u, h, d = 0) => M(u, h, d + 0.55); duvar(Mo, sirala([-0.75, 0, HD]), () => [4.22, 5.15], [], { renk: (j, z, u, h) => kar(h > 2.4 ? YENI[(z() * 4) | 0] : TAS[(z() * 7) | 0], 0.9 + z() * 0.15) });
    for (const [x, e, a, b] of [[4.22, -1, 0, 0.55], [5.15, 1, -0.9, 0.55]]) { const Ms = (q, h, d = 0) => M(x + e * d, h, e > 0 ? 0.55 - q : q); duvar(Ms, sirala([-0.75, 0, HD]), () => (e > 0 ? [0, 0.55 - a] : [a, b])); } const Ma = (u, h, d = 0) => M(-u, h, -0.9 - d); duvar(Ma, sirala([-0.75, 0, HD]), () => [-5.15, -3.0]);
    Yb("auTas").dort(M(3, HD, 0), M(4.23, HD, 0), M(4.23, HD, -0.9), M(3, HD, -0.9), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], YENI[1]); Yb("auTas").dort(M(4.21, HD, 0.55), M(5.15, HD, 0.55), M(5.15, HD, -0.9), M(4.21, HD, -0.9), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], YENI[2]);
    // Batıda ince tuğladan ayak: kemer başlangıcı dışa açılır, tepesi moloz
    const kes = (h) => { const t = Math.max(0, h - 3.0); return [-4.45 - 0.55 * yum(3.0, 4.15, h) - 0.02 * Math.sin(h * 5), -2.97, -0.4, 1.25 + 0.1 * yum(3.3, 4.2, h) - t * 0.02]; }, hs = Array.from({ length: 21 }, (_, k) => -0.75 + (k * 4.95) / 20), cev = (h, k) => { const [a, b, d0, d1] = kes(h), g = 0.1, L = [[b, d0], [b, d1 - g], [b - g, d1], [(a + b) / 2, d1], [a + g, d1], [a, d1 - g], [a, (d0 + d1) / 2], [a, d0]]; const q = L[k], n = (cokGur(k * 1.7 + h * 2.1, h * 3.3, 3) - 0.5) * 0.09; return M(q[0] + (q[0] < -3.7 ? n : -n * 0.4), h, q[1] + n); };
    ag(Yb("auTugla"), (i, j) => cev(hs[j], i), 7, 20, (i, j) => kar(renk("#cfc3b4"), (0.8 + 0.3 * cokGur(i, j * 0.7, 2)) * (j < 3 ? 0.8 : 1)), (i, j) => [[0, 0.8, 0.87, 1.24, 1.6, 1.67, 2.1, 2.5][i], hs[j] / 2]);
    for (let j = 0; j < 8; j++) { const h = 3.72 + j * 0.075, t = j / 7, a = -4.62 - 0.52 * t, d1 = 1.3 + 0.2 * t; for (let u = a; u < -3.02; ) { const l = 0.24 + r() * 0.2, b = Math.min(-3.0, u + l); S.kutu("auTas", P(...MH.at((u + b) / 2, DP + d1 - 0.35 + (r() - 0.5) * 0.09)), UH, Z + HZ + h, b - u - 0.012, 0.72, 0.045, renk(["#7f5a4a", "#6f4f42", "#8b6757", "#64483d"][(r() * 4) | 0])); u += l; } for (let d = -0.35; d < d1 - 0.4; d += 0.3) S.kutu("auTas", P(...MH.at(a + 0.18 + (r() - 0.5) * 0.08, DP + d + 0.15)), UH, Z + HZ + h, 0.36, 0.28, 0.045, renk(["#7f5a4a", "#6f4f42", "#8b6757"][(r() * 3) | 0])); }
    // Tepedeki yıkık moloz: cepheye doğru yükselir
    const N = 16, K = 12; ag(Yb("auMoloz"), (i, j) => { const s = i / N, t = j / K, u = -5.0 + 1.98 * s, tp = 4.3 + 1.7 * yum(0.05, 0.95, s) * (0.8 + 0.4 * cokGur(s * 5, 3, 3)), e = Math.sin(t * PI) ** 0.55, g = (cokGur(s * 9 + 3, t * 8, 3) - 0.5) * 0.36; return M(u + g * 0.3, 4.26 + Math.max(0, (tp - 4.26) * e + g * e), 1.25 - 1.75 * t + g * 0.5); }, N, K, (i, j) => kar(renk("#b9ad9b"), 0.55 + 0.45 * cokGur(i * 0.8, j * 0.8, 2)), (i, j) => [i * 0.03, (j * 0.24) / 2]);
    for (let i = 0; i < (S.cep ? 150 : 260); i++) { const s = r(), u = -4.95 + 1.93 * s, on = r() < 0.6, tp = 4.24 + (on ? r() : 1) * (0.1 + 1.45 * yum(0.05, 0.95, s)), q = 0.05 + r() * 0.07, a = MH.at(u, DP + (on ? 1.12 - 0.55 * ((tp - 4.24) / 1.6) + r() * 0.1 : 0.75 - r() * 0.9)), t = r() < 0.3; S.kutu("auTas", P(...a), [Math.cos(i * 2.4), Math.sin(i * 2.4)], Z + HZ + tp - 0.12, q * (t ? 3 : 2.2), q * (t ? 2.2 : 1.8), t ? 0.05 : q * 1.5, t ? renk(["#80594a", "#70503f", "#8c6655"][i % 3]) : kar(KOYU[i % 3], 0.95 + r() * 0.3)); }
    kutuM("auSilme", MH, -3.95, 0.35, DP + 1.27, 0.42, 0.03, 0.27, renk("#f2f2ef"));
    // Kümbetin batı yüzlerini örten moloz duvar ve sonradan düzeltilmiş kapı boşluğu
    const L = [MH.at(-3.35, DP - 0.35), MH.at(-3.6, DP - 1.6), MH.at(-3.62, DP - 4.2), MH.at(-3.05, DP - 5.6), MH.at(-2.1, DP - 6.55)]; molozDuvar(L, 0.95, (s) => HZ + 6.7 - 0.5 * s * 0.28 - (s > 5 ? (s - 5) * 0.75 : 0), () => -0.6, { puruz: 0.17, ust: 0.3, tohum: 3 });
    { const Mb = (a, h, d = 0) => MH(-4.13 - d, h, a), a0 = 1.05; for (const e of [-1, 1]) for (let k = 0; k < 24; k++) S.kutu("auTas", P(...MH.at(-4.0, a0 + e * 0.62)), UH, Z + HZ + 0.15 + k * 0.085, 0.42, 0.32 + (k % 2) * 0.08, 0.055, renk(["#8b5d48", "#77675a", "#93705c"][k % 3])); S.kutu("auSilme", P(...MH.at(-3.98, a0)), UH, Z + HZ + 2.18, 0.46, 1.75, 0.24, renk("#a9a49b")); kara(Mb, a0 - 0.45, a0 + 0.45, 0.1, 2.2, 0.03); }
    // Medresenin alçak duvar kalıntıları
    const at = (u, d) => MH.at(u, DP + d); molozDuvar([at(-4.6, 0.2), at(-6.6, 0.1), at(-8.6, 0.15)], 0.85, (s) => 1.95 - 0.12 * s + 0.25 * Math.sin(s * 2.1), () => -0.7, { puruz: 0.14, ust: 0.22, tohum: 5 }); molozDuvar([at(-3.9, -5.4), at(-6.5, -5.6), at(-9.0, -5.4)], 0.8, (s) => 1.5 - 0.1 * s + 0.2 * Math.sin(s * 2.7), () => -1.6, { puruz: 0.14, ust: 0.22, tohum: 6 }); molozDuvar([at(-9.0, 0.3), at(-9.3, -2.6), at(-9.1, -5.4)], 0.7, (s) => 0.9 + 0.2 * Math.sin(s * 1.7), () => -1.6, { puruz: 0.14, ust: 0.2, tohum: 7 });
    molozDuvar([at(5.0, -0.5), at(4.9, -2.4), at(3.7, -5.0), at(1.8, -6.9), at(-0.9, -7.6), at(-2.6, -7.2)], 0.9, (s) => HZ - 0.12 + 0.12 * Math.sin(s * 1.9), () => -2.2, { puruz: 0.17, ust: 0.16, tohum: 8, c: renk("#d9d2c6") });
  }

  /* ================= Sekizgen gövde ve külah ================= */
  function govde() {
    const e8 = AP * Math.tan(PI / 8), H = sirala([-1.2, -0.55, 0, 0.75, HE]), taban = (j, z, u, h) => kar(z() < 0.1 ? KOYU[(z() * 3) | 0] : h < 1.1 ? KOYU[(z() * 3) | 0] : z() < 0.35 ? YENI[(z() * 4) | 0] : TAS[(z() * 7) | 0], (0.9 + z() * 0.18) * (h < 0 ? 1.1 : 1));
    for (let k = 1; k < 8; k++) { // 0 cephe (güney), saat yönünün tersine: 2 doğu, 4 kuzey, 6 batı
      const a = (k * PI) / 4, U = [UH[0] * Math.cos(a) - UH[1] * Math.sin(a), UH[1] * Math.cos(a) + UH[0] * Math.sin(a)], M0 = cerceveM(CH, U, (x, y, h) => w(x, y, HZ + h)), M = (u, h, d = 0) => M0(u, h, AP + d), dl = k === 1 || k === 7 ? [-1, 1].map((e) => ({ u0: e * 0.27 - 0.135, u1: e * 0.27 + 0.135, alt: 5.0, ust: (u) => 5.78 - 0.5 * (u - e * 0.27) ** 2 * 8 })) : k === 2 ? [{ u0: -0.5, u1: 0.5, alt: 1.75, ust: kemer(0.5, 4.2, 1.0) }, { u0: -0.28, u1: 0.28, alt: 5.85, ust: () => 6.15 }] : k === 4 ? [{ u0: -0.09, u1: 0.09, alt: 4.9, ust: () => 5.65 }] : [];
      duvar(M, H, () => [-e8, e8], dl, { renk: taban }); if (k > 2 && k < 7) profil(Yb("auSilme"), M, [[-e8 - 0.05, -0.62], [e8 + 0.05, -0.62]], [[-0.6, 0.1, 0.7], [0, 0.1, 0.95], [0.06, 0.06, 1], [0.1, 0, 0.8]], KOYU[1]);
      if (k === 1 || k === 7) { for (const e of [-1, 1]) yanYuz("auTas", M, [[e * 0.27 - 0.135, 5], [e * 0.27 - 0.135, 5.72], [e * 0.27, 5.78], [e * 0.27 + 0.135, 5.72], [e * 0.27 + 0.135, 5]], 0, -0.5, kar(YENI[1], 0.7)); kara(M, -0.45, 0.45, 4.96, 5.85, -0.48); S.torna("auSilme", P(...M0.at(0, AP - 0.1)), [[0.14, Z + HZ + 5], [0.13, Z + HZ + 5.65], [0.11, Z + HZ + 5.72]], 16, renk("#cfcac2")); }
      if (k === 4) kara(M, -0.12, 0.12, 4.86, 5.7, -0.2);
      if (k === 2) dogu(M);
    }
    // Saçak silmesi
    const cev = (q) => Array.from({ length: 9 }, (_, i) => { const a = AH + ((i + 0.5) * PI) / 4 - PI / 2; return [CH[0] + (q / Math.cos(PI / 8)) * Math.cos(a), CH[1] + (q / Math.cos(PI / 8)) * Math.sin(a)]; }), K = [[0, HE - 0.24, 0.55], [0.05, HE - 0.2, 0.7], [0.08, HE - 0.08, 0.85], [0.24, HE + 0.04, 0.5], [0.32, HE + 0.06, 0.75], [0.34, HE + 0.17, 1.02], [0.3, HE + 0.2, 1]]; for (let k = 1; k < K.length; k++) { const A = cev(AP + K[k - 1][0]), C = cev(AP + K[k][0]); for (let i = 0; i < 8; i++) Yb("auSilme").dort(w(...A[i], HZ + K[k - 1][1]), w(...A[i + 1], HZ + K[k - 1][1]), w(...C[i + 1], HZ + K[k][1]), w(...C[i], HZ + K[k][1]), [0, k * 0.04, 0.7, k * 0.04, 0.7, k * 0.04 + 0.04, 0, k * 0.04 + 0.04], kar(KOYU[1], 1.15 * K[k][2])); }
  }
  // Doğu yüzü: zikzak çerçeve, mukarnas alınlıklı pencere, beyaz şebeke
  function dogu(M) {
    zikzak(M, [[-0.86, 0.35], [-0.86, 6.55]], 0, 0.34, 0.12, 1, TAS[1], 0.11); zikzak(M, [[0.86, 6.55], [0.86, 0.35]], 0, 0.34, 0.12, 1, TAS[1], 0.11); zikzak(M, [[-0.86, 6.6], [0.86, 6.6]], 0, 0.3, 0.1, 1, TAS[5], 0.11); const y = [[-0.5, 1.75], ...kemerYol(0.5, 4.2, 1.0, 20), [0.5, 1.75]]; yanYuz("auTas", M, y, 0, -0.42, (i) => kar(TAS[i % 7], 0.78));
    profil(Yb("auSilme"), M, [[-0.66, 4.0], ...kemerYol(0.66, 4.2, 1.2, 20), [0.66, 4.0]], [[0, 0, 0.6], [0, 0.07, 0.95], [0.05, 0.09, 1.06], [0.11, 0.05, 0.85], [0.13, 0, 0.6]], TAS[2]); duvar(M, sirala([1.75, 5.2]), () => [-0.52, 0.52], [{ u0: -0.42, u1: 0.42, alt: 1.75, ust: (u) => 3.72 + Math.sqrt(Math.max(0, 0.42 ** 2 - u * u)) }], { d0: -0.4 });
    for (const [q, h, d] of [[0.48, 4.2, 0], [0.34, 4.5, 0.1], [0.17, 4.8, 0.2]]) gozler(ag, Yb("auSilme"), M, -q, q, 0.32, h, h + 0.32, -0.4 + d, -0.26 + d, () => TAS[5], { n: 8, m: 6, ek: 0.04 });
    const ak = renk("#dcd9d3"), yy = [[-0.42, 1.77], [-0.42, 3.72], ...Array.from({ length: 13 }, (_, i) => [-0.42 * Math.cos((i / 12) * PI), 3.72 + 0.42 * Math.sin((i / 12) * PI)]).slice(1, -1), [0.42, 3.72], [0.42, 1.77]], goz = []; for (let j = 0; j < 4; j++) for (const e of [-1, 1]) { const a = 1.92 + j * 0.56, b = a + (j === 3 ? 0.36 : 0.38); goz.push([[e * 0.09, a], [e * 0.33, a], [e * (j === 3 ? 0.27 : 0.33), b], [e * 0.09, b + (j === 3 ? 0.08 : 0)]]); } yuzey(Yb("auSilme"), M, yy, goz, -0.44, ak); for (const g of goz) yanYuz("auSilme", M, [...g, g[0]], -0.44, -0.52, kar(ak, 0.6)); kara(M, -0.43, 0.43, 1.75, 4.16, -0.56);
    kara(M, -0.3, 0.3, 5.83, 6.17, -0.25);
  }
  function kulah() {
    const q = AP + 0.3, R = q / Math.cos(PI / 8), H0 = HE + 0.19, HK = 4.35, L = Math.hypot(q, HK), nd = q / L, nh = HK / L;
    for (let k = 0; k < 8; k++) { const a = AH + (k * PI) / 4 - PI / 2, n = [Math.cos(a), Math.sin(a)], t = [-n[1], n[0]], e = R * Math.sin(PI / 8), M = (u, s, d = 0) => { const z = q * (1 - s / L), D = z + d * nh; return w(CH[0] + n[0] * D + t[0] * u, CH[1] + n[1] * D + t[1] * u, HZ + H0 + (s / L) * HK + d * nd); }; tasDuvar(Yb("auTas"), M, Array.from({ length: 14 }, (_, i) => (i * L) / 13), (s) => [-e * (1 - s / L), e * (1 - s / L)], { r, en: [0.5, 0.95], g: 0.003, dd: 0.012, renk: (j, z) => kar(z() < 0.12 ? YENI[(z() * 4) | 0] : [KOYU[2], TAS[3], KOYU[1], TAS[6]][(z() * 4) | 0], 0.88 + z() * 0.2) }); }
    S.torna("auSilme", P(...CH), [[0.16, Z + HZ + H0 + HK - 0.2], [0.02, Z + HZ + H0 + HK + 0.02]], 8, TAS[1]);
  }
  if (odak) Object.assign(o, odak(o, S)); return cevre30(S, o, S.t?.id);
}
// Aynı sahnenin öteki iki türbesi: model aynı, bakış noktası ve tur kendi türbesinindir.
const SANDUKA = [[0.6, -2.25, 1.02], [0.22, -2.95, 1.45], [-1.04, -3.95, 0.95], [0.63, -4.15, 1.02], [0.74, -5.1, 1.05], [-0.65, -6.75, 0.75]];
export { SANDUKA };
export const AU_ODAK = {
  "kadilar": ({ P, w, MK }, S) => ({ merkez: P(...MK.at(0, -3.6)), yari: 6.2, on: MK.n, tepe: 9.2, bakis: { u: [-0.474, 0.88], e: 0.17, d: 10.4 }, yuru: [...P(1.6, -4.4), ...P(4.4, -8)], ziyaret: () => [
    { yol: [w(-6.5, -2.2, 1.85), w(-3.4, -3.4, 1.75)], bak: w(3.6, -7.6, 3.6), ad: "Kadılar Türbesi", yazi: "Amasya'da ve başka şehirlerde görev yapmış kadıların türbesidir. Büyük bir kemerle sokağa açılan bu tür yapıya eyvan denir. Sokağın karşısında Halîfet Gazi Türbesi durur." },
    { yol: [w(1.6, -4.6, 1.75), MK(-0.3, 1.62, 2.3)], bak: MK(0.1, 2.9, -6), ad: "Kemerin önü", yazi: "Kemer düzgün kesme taştan, yan duvarlar moloz taştandır. Duvarlarda daha eski yapılardan alınmış taşlar da kullanılmıştır." },
    { yol: [MK(-0.35, 1.62, 1.1)], bak: MK(0.1, 1.9, -6), ad: "Parmaklığın önü", yazi: "İçeriyi moloz taştan sivri bir tonoz örter. Nizâmeddin Mahmud, Kadı Şemseddin Mehmed ve Konya kadısı İzzeddin Mehmed burada yatanlardandır." },
    { yol: [MK(-0.8, 2.3, 2.4), w(8.4, -4.6, 1.5), w(9.0, -4.5, 1.4)], bak: MK(-5.2, 1.0, -0.8), ad: "Çeşme", yazi: "Türbenin doğu köşesine küçük bir çeşme bitişir. Sivri kemerinin altında taş bir yalak vardır." }
  ], insan: () => [[...P(...MK.at(1.4, 1.9)), S.h(...P(...MK.at(1.4, 1.9))), P(...MK.at(0.6, -4)), "dua", "amca"]] }),
  "sadgeldi-pasa": ({ P, w, MS }, S) => ({ merkez: P(...MS.at(0, -3.4)), yari: 6.2, on: MS.n, tepe: 10.4, bakis: { u: [0.42, 0.9], e: 0.2, d: 14.5 }, yuru: [...P(-8.25, -4.4), ...P(-8.6, -11)], ziyaret: () => [
    { yol: [w(-1.5, -3.4, 1.9), w(-4.0, -4.4, 1.8)], bak: w(-10.4, -12, 4.6), ad: "Şâdgeldi Paşa Türbesi", yazi: "Hacı Şâdgeldi Paşa Amasya'yı Eretnalılardan alıp kendi başına yönetti. 1381'de Kadı Burhâneddin ile yaptığı savaşta öldürüldü. Türbesi bu küçük bahçenin arkasındaki eyvandır." },
    { yol: [w(-8.2, -4.6, 2.0), w(-8.25, -7.4, 3.0), MS(-1.4, 3.35, 3.1)], bak: MS(0.0, 4.0, -2), ad: "Kemerli ön yüz", yazi: "Bahçeye sokaktan basamaklarla çıkılır. Eyvanın önü sivriye yakın geniş bir kemerle açılır; önünü demir parmaklık keser. Köşesini bugün sarmaşık sarmıştır." },
    { yol: [MS(-3.2, 3.25, 1.5), MS(-5.2, 3.4, 0.3), MS(-6.35, 3.6, -2.3)], bak: MS(-4.0, 3.2, -3.35), ad: "Yan kapı", yazi: "Yandaki taş sekiden küçük kemerli bir kapıya varılır. İçeriye bu kapıdan girilir." },
    { yol: [MS(-4.0, 3.5, -3.3), MS(-2.4, 3.5, -3.2), MS(-1.6, 3.55, -1.5)], bak: MS(0.35, 1.75, -4.2), ad: "Sandukalar", yazi: "Şâdgeldi Paşa ile birlikte burada sekiz kişinin daha kabri bulunur. Alçak taş sandukaların kiminde baş ve ayak taşı ayaktadır." },
    { yol: [MS(-0.35, 3.75, -0.98)], bak: MS(0.45, 1.95, -2.3), ad: "Oymalı sanduka", yazi: "Öndeki sandukanın yüzü oymayla kaplıdır. Fotoğraflarda okunamayan yazıların yeri burada yalnız bezemeyle gösterildi." }
  ], insan: () => [[...P(-8.2, -10.4), S.h(...P(-8.2, -10.4)), P(-10, -14), "dua", "hanim"], [...P(-2.4, -8.4), S.h(...P(-2.4, -8.4)), P(-9, -13), "bagli", "amca"]] })
};
