// SEYYİD FEHÎM-İ ARVÂSÎ KABRİ (Bahçesaray, Van): beton çerçeveli kabir, burmalı kavuklu baş taşı, damarlı mermer ayak taşı.
// Dayanak: Commons'taki tek fotoğraf (Esvc.emre, CC BY-SA 4.0). Kamera beton kenarların kaçış noktasından çözüldü; ölçek baş taşının genişliğinden (0,56 m sayıldı).
// Var olan: baş taşı, kavuğu ve sekiz satır cetveli, ayak taşının dış yüzü ve damarları, beton kenar, arkada yükselen kenar, soldaki alçak beton, kuru otlar, sarmaşık ile kırmızı gül, arkadaki ağaçlar.
// Tahmin: kabrin yönü (başı batıda), ölçek, sağdaki kenar, taşların görünmeyen yüzleri. Satırlardaki yazı okunamadığı için kabartma dalla dolduruldu.
// Yerel eksen: b ayak ucundan dışarı, a ayak ucundan bakanın sağı; h = 0 beton kenarın üstü.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, takimla, yaprakla } from "./sahabe-ortak.js";
import { kapa, duvarSil } from "./vezir-ortak.js";
import { asma } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { fyMalzeme, R, SAT } from "./seyyid-fehim-i-arvasi-doku.js";

const BH = -0.875, BF = 0.875, EN = 0.3, OM = 0.713, AS = -0.81, IS = -0.34, AG = 0.92, BA = -1.95, BO = 1.42, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const omuz = (w, t, q, n = 8) => { const L = [[-w, -0.25], [w, -0.25]]; for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const f = (s > 0 ? i : n - i) / n * PI / 2; L.push([s * (w - q + q * Math.cos(f)), t - q + q * Math.sin(f)]); } return L; };
export function seyyidFehimIArvasi(S) {
  const X = eksen(S, [0, 0], 105, [4, 4], 0.25), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer, uz = (a, b) => Math.hypot(Math.max(-0.95 - a, a - 1.0, 0), Math.max(BA - 0.1 - b, b - 2.1, 0));
  const dag = (a, b) => S.ham(...P(a, b)) - g + 0.03;
  const Zd = (a, b) => { const q = yum(uz(a, b) / 3.2), k = a > AS + 0.05 && a < AG - 0.05 && b > BA + 0.05 && b < BO - 0.05 ? -0.07 : -0.1; return k * (1 - q) + dag(a, b) * q + 0.03 * Math.sin(a * 2.3 + b) * Math.sin(b * 1.7) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 12 ? ham(x, y, h) : g + Zd(a, b) - 0.24 * yum((12 - q) / 3) - 0.9 * yum((8 - q) / 3) * yum((a - 0.2) / 1.2); };
  const o = sahneO(S, X, {
    merkez: P(0.02, 0), yari: 3, tepe: 1.35, vakit: "sabah", icMalzeme: () => fyMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: -0.42, e: 0.02, d: 4.0, dik: { s: -0.42, e: 0.03, d: 5.0 } }, yayDar: [-5, 5],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > AS - 0.2 && a < AG + 0.2 && b > BA - 0.2 && b < BO + 0.1) return false; if (a > 1.2) return false; return Math.hypot(a, b) < 9 ? true : undefined; },
    dolu: [X.pol([[AS, BA], [AG, BA], [AG, BO], [AS, BO]])], sil: () => false, alan: [], yuru: [...P(-1.2, 7), ...P(-1, 3)],
    agac: [[-6.5, -8.5, 0.62], [-3.2, -9.5, 0.7], [0.4, -9.2, 0.62], [4.2, -10, 0.7], [8.5, -8.6, 0.62], [-10.5, -6.5, 0.6]].map(([a, b, k]) => ["cinar", ...P(a, b), k])
  });
  o.ziyaret = () => [
    { yol: [W(-2.6, 5.4, 1.35), W(-1.9, 4.0, 1.3)], bak: W(0, -0.3, 0.45), ad: "Seyyid Fehîm-i Arvâsî", yazi: "Kaynağa göre Seyyid Tâhâ-yı Hakkârî’nin halifesi, Abdülhakîm Arvâsî’nin hocasıdır; 1895 veya 1896 yılında vefat etmiştir. Kabri Bahçesaray’da, dağ yamacında, açık havadadır." },
    { yol: [W(-1.5, 2.6, 1.15), W(-0.75, 1.75, 0.95)], bak: W(0.02, BH, 0.5), ad: "Baş taşı", yazi: "Omuzları yuvarlak taşın tepesinde burmalı bir kavuk durur. Yüzündeki sekiz satırlık kitabe fotoğraftan okunamadığı için satırlar yazı yerine kabartma dallarla dolduruldu." },
    { yol: [W(-0.8, 2.6, 1.15), W(0.15, 2.6, 1.05)], bak: W(0.02, 0.6, 0.4), ad: "Ayak ucu", yazi: "Ayak taşının dışa bakan yüzü düz ve damarlı mermerdir. Kabrin çevresini kaba bir beton kenar sarar; içini otlar ve bir sarmaşık bürümüştür. Ruhuna bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 4; }); takimla(S, "fy", o, R.tas, R.koyu, 4730); const { r, T_: K } = o, { Y, pano, yanlar } = K, cub = (ad, p, q, k, c, n = 6) => cubuk(S, ad, p, q, k, c, n);

  function tas(ad, L, b, e, on, c, U) { // e kalınlık, on: yüzün baktığı yön (+1 ayak ucu)
    const N = (u, h, d) => W(on * u, b + on * d, h), M = (u, h, d) => W(-on * u, b - on * d, h); pano(ad, N, L, e / 2, c, U); pano("fyTas", M, L, e / 2, kar(R.tas, 0.86), (u, h) => [u / 0.9, h / 0.9]); yanlar("fyTas", N, kapa(L), e / 2, -e / 2, kar(R.tas, 1.12)); return N; }
  function taslar() {
    const L = omuz(EN, OM, 0.12), N = tas("fyYuz", L, BH, 0.055, 1, kar(R.bir, 1.02), (u, h) => [(u + 0.3) / 0.6, (h + 0.05) / 0.76]), y = Y("Tas"), c = kar(R.tas, 1.06);
    // Kenar silmesi ve satır cetvelleri
    const D = omuz(EN - 0.012, OM - 0.012, 0.11).slice(1); D[0] = [D[0][0], 0.0]; D.push([-EN + 0.012, 0.0]); for (let i = 1; i < D.length; i++) cub("fyDuzB", N(...D[i - 1], 0.028), N(...D[i], 0.028), 0.0085, c, 6); for (let i = 1; i < 8; i++) { const h = SAT[i], w = EN - 0.02; kut(y, N, -w, w, h - 0.005, h + 0.005, 0.02, 0.033, c, 1); }
    // Boyun ve burmalı kavuk
    kut(y, N, -0.085, 0.085, OM - 0.02, 0.845, -0.05, 0.05, kar(R.tas, 1.04), 1.2); const ns = cep ? 80 : 160, nh = cep ? 14 : 26, h0 = 0.835, ht = 1.045, pr = [[0, 0.104], [0.03, 0.115], [0.08, 0.116], [0.3, 0.113], [0.48, 0.1], [0.64, 0.078], [0.78, 0.052], [0.86, 0.038], [0.87, 0.034], [0.9, 0.036], [0.95, 0.03], [0.985, 0.014], [1, 0.001]], q = (t) => { for (let i = 1; i < pr.length; i++) if (t <= pr[i][0]) { const [a, A] = pr[i - 1], [b, B] = pr[i]; return A + ((B - A) * (t - a)) / (b - a || 1); } return 0; }, sl = (f, t) => (((f - t * 1.15 - t * t * 0.5) / (2 * PI)) * 20 + 100) % 1, T = (j) => (j < 3 ? j * 0.035 : 0.1 + (0.9 * (j - 3)) / (nh - 3));
    ag(Y("DuzB"), (i, j) => { const t = T(j), f = (i / ns) * 2 * PI, kr = t > 0.06 && t < 0.86 ? 0.013 * (Math.sin(PI * sl(f, t)) ** 0.5 - 0.7) * Math.min(1, q(t) / 0.09) : 0, z = q(t) + kr; return W(-Math.sin(f) * z, BH + Math.cos(f) * z * 0.92, h0 + (ht - h0) * t); }, ns, nh, (i, j) => { const t = T(j), f = (i / ns) * 2 * PI; return kar(R.tas, t > 0.06 && t < 0.86 ? 0.5 + 0.55 * Math.sin(PI * sl(f, t)) ** 0.5 : 1.0); }, (i, j) => [i / ns, j / nh]); y.dort(W(-0.1, BH + 0.09, h0), W(-0.1, BH - 0.09, h0), W(0.1, BH - 0.09, h0), W(0.1, BH + 0.09, h0), uv, kar(R.tas, 0.6));
    // Ayak taşı: damarlı dış yüz; iç yüzü görünmüyor, düz
    tas("fyDam", omuz(EN, 0.785, 0.035, 5), BF, 0.05, 1, R.dam, (u, h) => [(u + 0.3) / 0.6, (h + 0.1) / 0.87]);
    { const p = [-0.98, -2.28], k = (u, h, d) => W(p[0] + u, p[1] + d, h - 0.06), O = [[-0.1, -0.2], [0.09, -0.2], [0.09, 0.09], [0.0, 0.17], [-0.04, 0.12], [-0.1, 0.16]]; pano("fyTas", k, O, 0.03, kar(R.tas, 1.0), (u, h) => [u, h]); pano("fyTas", (u, h, d) => k(-u, h, -d), O.map(([u, h]) => [-u, h]).reverse(), 0.03, kar(R.tas, 0.85), (u, h) => [u, h]); yanlar("fyTas", k, kapa(O), 0.03, -0.03, kar(R.tas, 1.1)); }
  }
  // Beton şerit: üstü hafif dalgalı, kenarı kırık; al(a,b) alt kotu
  function serit(a0, a1, b0, b1, z, dip, c = R.beton, kr = 0.013) {
    const na = Math.max(3, Math.round((a1 - a0) / 0.1)), nb = Math.max(3, Math.round((b1 - b0) / 0.1)), f = (i, j) => { const a = a0 + ((a1 - a0) * i) / na, b = b0 + ((b1 - b0) * j) / nb, ke = (i === 0 || i === na || j === 0 || j === nb) ? 1 : 0; return [a + (ke ? kr * Math.sin(b * 23 + i) * Math.sin(b * 9.1) : 0), b + (ke ? kr * Math.sin(a * 21 + j) * Math.sin(a * 8.3) : 0), z(a, b) + 0.006 * Math.sin(a * 13 + b * 7) - ke * 0.012]; }, y = Y("Bet"), U = ([a, b]) => [a / 1.3, b / 1.3];
    ag(y, (i, j) => W(...f(na - i, j)), na, nb, () => c, (i, j) => U(f(na - i, j))); const kn = []; for (let i = 0; i <= na; i++) kn.push(f(i, 0)); for (let j = 1; j <= nb; j++) kn.push(f(na, j)); for (let i = na - 1; i >= 0; i--) kn.push(f(i, nb)); for (let j = nb - 1; j >= 0; j--) kn.push(f(0, j)); let l = 0;
    for (let i = 1; i < kn.length; i++) { const p = kn[i - 1], q = kn[i], e = Math.hypot(q[0] - p[0], q[1] - p[1]); y.dort(W(p[0], p[1], p[2] - dip), W(q[0], q[1], q[2] - dip), W(...q), W(...p), [l / 1.3, 0, (l + e) / 1.3, 0, (l + e) / 1.3, dip / 1.3, l / 1.3, dip / 1.3], kar(c, 0.72)); l += e; } }
  function kenar() {
    const z0 = () => 0, yk = (a) => 0.42 * yum((a + 0.45) / 1.9); serit(AS, IS, BA, BO, z0, 0.55); serit(IS - 0.02, AG, BF + 0.06, BO, (a, b) => 0.0 + 0.1 * yum((a - 0.1) / 0.5) * yum((1.2 - b) / 0.3), 0.4, kar(R.beton, 1.22)); serit(AS, 1.25, BA - 0.2, BA, (a) => yk(a) + 0.004, 0.45, kar(R.beton, 1.04)); serit(0.62, AG, BA, BF + 0.08, (a, b) => 0.3 * yum((-0.2 - b) / 1.6) + 0.01, 0.4);
    serit(-3.2, AS + 0.02, -1.12, -0.94, (a) => -0.2 - 0.16 * yum((AS - a) / 2), 0.6, kar(R.beton, 0.9)); serit(AS - 0.3, AG + 0.1, BO - 0.03, BO + 0.55, (a, b) => -0.05 - 0.05 * yum((b - BO) / 0.5), 0.3, kar(R.beton, 1.25), 0.05);
    { const n = 14; ag(Y("Top"), (i, j) => { const a = 0.66 - (1.02 * i) / n, b = BA + 0.02 + ((BF + 0.02 - BA) * j) / n; return W(a, b, -0.06 + 0.03 * Math.sin(a * 11 + b * 6) + 0.05 * yum((-0.9 - b) / 0.5)); }, n, n, () => [1, 1, 1], (i, j) => [i / n, (j / n) * 2.7]); }
    const s = 11, m = cep ? 34 : 56; ag(Y("Cim"), (i, j) => { const a = s - (2 * s * i) / m, b = -s + (2 * s * j) / m; return W(a, b, Zd(a, b)); }, m, m, () => [1, 1, 1], (i, j) => [(i / m) * 11, (j / m) * 11]);
  }
  function bitki() {
    const ic = (a, b) => a > AS - 0.02 && a < AG + 0.02 && b > BA - 0.22 && b < BO + 0.6, y = (n) => (cep ? n * 0.4 : n);
    // Arkada boylu kuru ot, çevrede daha kısa
    otlar(K, W, Zd, r, y(9000), (r) => { const a = -4.5 + r() * 9, b = -7 + r() * 4.8; return ic(a, b) ? null : [a, b, 0.25 + r() * 0.5]; }, R.ot, "Ot", 0.7); otlar(K, W, Zd, r, y(14000), (r) => { const f = r() * 6.283, q = 1.2 + r() ** 0.7 * 7, a = Math.cos(f) * q, b = Math.sin(f) * q; if (ic(a, b) || (a < 0.6 && a > -3.2 && b > 1.2)) return null; return [a, b, 0.1 + r() * 0.25]; }, [...R.ot, ...R.yes.slice(0, 2)], "Ot", 1); otlar(K, W, Zd, r, y(9000), (r) => { const a = -4 + r() * 5, b = 1.3 + r() * 5; return ic(a, b) ? null : [a, b, 0.04 + r() * 0.13]; }, [...R.ot, ...R.yes], "Ot", 1);
    otlar(K, W, Zd, r, y(12000), (r) => { const a = -4.2 + r() * 3.3, b = -2.4 + r() * 5; return [a, b, 0.05 + r() * 0.2]; }, [...R.ot, ...R.yes], "Ot", 0.7); otlar(K, W, Zd, r, y(8000), (r) => { const a = 1.0 + r() * 4, b = -3 + r() * 7; return [a, b, 0.06 + r() * 0.24]; }, [...R.ot, R.yes[0]], "Ot", 0.8);
    // Kabrin içi: kuru ve yeşil otlar
    otlar(K, W, () => -0.06, r, y(3600), (r) => { const a = IS + 0.03 + r() * 0.9, b = BH + 0.08 + r() * 1.6; return [Math.min(a, 0.6), b, 0.04 + r() * 0.13]; }, [...R.ot, ...R.yes, R.dal, R.dal], "Ot", 0.42); otlar(K, W, () => -0.05, r, y(700), (r) => [IS + 0.05 + r() * 0.9, BA + 0.05 + r() * 0.9, 0.08 + r() * 0.3], R.ot, "Ot", 0.6); yaprakla(S, "fyOt", (r) => [W(-0.22 + r() * 0.8, BH + 0.12 + r() * 0.75, -0.02 + r() * 0.13), [0, 1]], 1500, r, R.yes, 0.014, 1);
    // Arkadaki sık çalılık
    for (const [a, b, q, h] of [[-5.2, -6.2, 1.5, 2.6], [-3.4, -6.8, 1.6, 3.2], [-1.6, -7.2, 1.6, 3.0], [0.3, -7.4, 1.7, 3.2], [2.2, -7.6, 1.6, 2.6], [4.2, -7.4, 1.7, 2.6], [-6.8, -4.6, 1.4, 2.2]]) { const z = Zd(a, b), n = 9, F = (f, t, k = 1) => { const e = q * k * Math.sin(Math.acos(Math.min(1, Math.max(-1, 1 - 1.75 * t)))) * (1 + 0.13 * Math.sin(f * 5 + a) + 0.1 * Math.sin(f * 3 + t * 9)); return [a + Math.cos(f) * e, b + Math.sin(f) * e, z + h * (1 - t) * (0.95 + 0.07 * Math.sin(f * 4 + b)) * k]; }; ag(Y("DuzB"), (i, j) => W(...F(-(i / 18) * 2 * PI, j / n, 0.9)), 18, n, () => kar(R.cali[0], 0.45), (i, j) => [i, j]); yaprakla(S, "fyOt", (r) => { const f = r() * 6.283, t = r() ** 0.8; const w = W(...F(f, t, 0.88 + r() * 0.16)), c = P(a, b), d = [w[0] - c[0], w[1] - c[1]], l = Math.hypot(...d) || 1; return [w, [d[0] / l, d[1] / l]]; }, 2400, r, R.cali, 0.075, 1); }
    // Şemsiye çiçekli kuru saplar
    for (let i = 0; i < (cep ? 40 : 110); i++) { const a = -3.2 + r() * 6, b = BA - 0.4 - r() * 2.6, z = Zd(a, b), h = 0.45 + r() * 0.5, e = (r() - 0.5) * 0.2, d = (r() - 0.5) * 0.2, c = R.cicek[(r() * 2) | 0]; cub("fyDuzB", W(a, b, z), W(a + e, b + d, z + h), 0.0035, R.ot[(r() * 4) | 0], 4); for (let k = 0; k < 7; k++) { const f = r() * 6.28, q = r() * 0.04, u = a + e + Math.cos(f) * q, v = b + d + Math.sin(f) * q, w = 0.008 + r() * 0.01, H = z + h + 0.01 + r() * 0.015; Y("DuzB").dort(W(u - w, v - w, H), W(u - w, v + w, H), W(u + w, v + w, H + 0.004), W(u + w, v - w, H + 0.004), uv, c); Y("DuzB").dort(W(u - w, v + 0.002, H - w), W(u + w, v + 0.002, H - w), W(u + w, v + 0.002, H + w), W(u - w, v + 0.002, H + w), uv, c); } }
    // Baş taşının solundaki sarmaşık ve tek kırmızı gül
    let p = [-0.12, BH + 0.05, -0.02]; const yol = [[-0.17, 0.12], [-0.2, 0.22], [-0.23, 0.32], [-0.25, 0.41], [-0.24, 0.47]]; for (const [a, h] of yol) { const q = [a, BH + 0.045, h]; cub("fyDuzB", W(...p), W(...q), 0.003, R.dal, 4); const s = p; yaprakla(S, "fyOt", (r) => { const t = r(); return [W(s[0] + (q[0] - s[0]) * t + (r() - 0.5) * 0.03, q[1], s[2] + (q[2] - s[2]) * t + (r() - 0.5) * 0.03), [0, 1]]; }, h < 0.2 ? 22 : 7, r, R.yes, 0.016, 1); p = q; }
    for (let i = 0; i < 22; i++) { const f = i * 2.4, q = 0.0055 * Math.sqrt(i), w = 0.011, a = -0.235 + Math.cos(f) * q, h = 0.475 + Math.sin(f) * q, c = kar(R.gul[i % 3], 0.75 + 0.02 * i), d = BH + 0.075 - 0.0012 * i, u = Math.cos(f) * w, v = Math.sin(f) * w; Y("DuzB").dort(W(a - v, d, h + u), W(a + v, d, h - u), W(a + v + u, d + 0.012, h - u + v), W(a - v + u, d + 0.012, h + u + v), uv, c); Y("DuzB").dort(W(a + v, d, h - u), W(a - v, d, h + u), W(a - v + u, d + 0.012, h + u + v), W(a + v + u, d + 0.012, h - u + v), uv, c); }
    asma(S, "fyDuzB", (r) => W(0.1 + r() * 0.9, BA + 0.1 + r() * 0.4, 0.02 + r() * 0.12), cep ? 14 : 34, r, R.dal, { boy: 0.1, k: 5, q: 0.003 });
  }
  o.yap = () => { taslar(); kenar(); bitki(); };
  return cevre30(S, o, "seyyid-fehim-i-arvasi");
}
