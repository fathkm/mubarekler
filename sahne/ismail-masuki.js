// İSMÂİL MA'ŞÛKÎ (Kayalar Mescidi haziresi, Bebek–Rumelihisarı): pembe harçlı moloz istinat duvarı, taş harpusta, baklavalı demir parmaklık ve üzerindeki levha.
// Dayanak: Commons'taki tek fotoğraf; yalnız levhanın çevresini gösterir. Taşların dizilişi, harpusta, parmaklık ve levha o karede ölçüldü; duvarın kalan boyu aynı örgüyle sürdürüldü (tahmin).
// Kabrin kendisi fotoğrafta görünmediği için çizilmedi; duvarın arkası yalnız bitkiyle bırakıldı. Duvarın yeri haritadaki mescit köşesi ile yola göre yaklaşıktır.
// Yerel eksen: (0, 0) duvarın yola bakan yüzünde; a yoldan bakanın sağına (kuzeydoğu), b yola (güneydoğu).
import { cubuk } from "./hudayi.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { imMalzeme, R, A0, U, HK, P0, PM } from "./ismail-masuki-doku.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AZ = 150.8, C0 = [3.1, -5.6], A1 = A0 + U, HU = HK + 0.17, ZB = HU - 0.06, BA = -8.5; // harpusta üstü, arkadaki toprak, hazirenin derinliği (tahmin)
export function ismailMasuki(S) {
  const X = eksen(S, C0, AZ, [10, 20], 0.03), { ab, W, P, g } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    merkez: P(P0, 0.6), yari: 5, tepe: 3.6, vakit: "ogle", icKat: g, icMalzeme: () => imMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.16, e: 0.03, d: 4.8, dik: { s: 0.1, e: 0.03, d: 5.2 } }, yayDar: [-7, 6],
    serbest: (x, y) => { const [a, b] = ab(x, y); return a > A0 - 0.3 && a < A1 + 0.2 && b < 0.25 && b > BA - 0.2 ? false : undefined; },
    dolu: [X.pol([[A0, 0.1], [A1, 0.1], [A1, BA], [A0, BA]].reverse())], sil: () => false, alan: [], agac: [], yuru: [...P(0, 1.6), ...P(4, 1.8)]
  });
  o.ziyaret = () => [
    { yol: [W(2.6, 4.4, 1.62), W(1.9, 3.4, 1.6)], bak: W(P0 - 0.1, 0, 1.7), ad: "Hazire duvarı", yazi: "İsmâil Ma‘şûkî, Kayalar Mescidi’nin haziresinde yatar. Yol tarafında taşları pembe harçla örülmüş bir duvar, üstünde demir parmaklık vardır. Duvarın yeri ve boyu yaklaşıktır." },
    { yol: [W(1.6, 2.2, 1.6), W(1.42, 1.5, 1.6)], bak: W(P0, 0, 1.95), ad: "Levha", yazi: "Levhada “Hüve’l-Hayyü’l-Bâkī”, “Hz. İsmail Maşuki (Kurban İsmail) 1508 — 1529, ruhuna Fatiha” yazar. Kaynaklarda ise vefatı 1539’dur." },
    { yol: [W(0.2, 1.9, 1.62), W(-0.9, 1.35, 1.75)], bak: W(0.6, -0.6, 1.95), ad: "Parmaklığın önü", yazi: "Kabrin fotoğrafı bulunamadığı için kabir çizilmedi; ziyaret duvarın önünde biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > A0 - 1 && a < A1 + 1 && b > BA - 1 && b < 3; }); takimla(S, "im", o, R.tas, R.harc, 1539); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K, ps = (a, h) => [a / 1.2, h / 1.2], uv = [0, 0, 1, 0, 1, 1, 0, 1], N = (u, h, d) => W(u, d || 0, h), tab = -1.2;

  function duvar() {
    pano("imMoloz", N, D4(A0, A1, 0, HK), 0, R.yuz, (u, h) => [(u - A0) / U, h / HK]); pano("imEski", N, D4(A0, A1, tab, 0), 0, R.tas, ps); const Q = [[A1, 0], [A1, BA], [A0, BA], [A0, 0]]; for (let i = 0; i < 3; i++) { const M = X.hat(Q[i], Q[i + 1]); pano("imMoloz", M, D4(0, M.l, tab, HK), 0, R.yuz, (u, h) => [0.02 + u / U, Math.max(0.002, h / HK)]); kutu("imEski", M, M.l / 2, HK, M.l, 0.17, -0.3, 0.05, R.tas); }
    // Harpusta: altta eğik pahlı kalın sıra, üstte ince sıra; ek yerleri
    let u = A0, i = 0; const ek = [P0 - 2.2, P0 - 0.95, P0 + 0.14, P0 + 1.25]; while (u < A1 - 0.02) { const s = ek.find((e) => e > u + 0.05) ?? u + 1.1, e = Math.min(A1, u < ek[0] - 1.6 ? u + 1.05 : s), c = kar(R.tas, 0.94 + r() * 0.12), V = [[0.02, HK - 0.03], [0.055, HK], [0.065, HK + 0.03], [0.065, HK + 0.1], [0.03, HK + 0.112], [0.04, HK + 0.12], [0.04, HU - 0.006], [-0.3, HU]]; for (let k = 0; k + 1 < V.length; k++) Y("Eski").dort(N(u + 0.003, V[k][1], V[k][0]), N(e - 0.003, V[k][1], V[k][0]), N(e - 0.003, V[k + 1][1], V[k + 1][0]), N(u + 0.003, V[k + 1][1], V[k + 1][0]), [u / 1.2, k * 0.12, e / 1.2, k * 0.12, e / 1.2, k * 0.12 + 0.1, u / 1.2, k * 0.12 + 0.1], kar(c, k === 0 ? 0.7 : k === 4 ? 0.55 : 1)); u = e; if (++i > 40) break; }
    pano("imEski", N, D4(A0, A1, HK - 0.05, HU - 0.01), 0.018, kar(R.tas, 0.55), ps);
  }
  // Baklavalı parmaklık: çapraz lamalar, her kesişmede küçük baklava pul; dikmeler 1,5 m arayla
  function parmaklik() {
    const h0 = HU + 0.005, h1 = HU + 0.605, z = -0.1, hx = 0.13, hy = 0.066, p0 = P0 - 0.44, ara = 1.56, lam = (a, b, c, d, e, q) => { const l = Math.hypot(c - a, d - b), nx = (-(d - b) / l) * e, ny = ((c - a) / l) * e; pano("imDemir", N, [[a - nx, b - ny], [c - nx, d - ny], [c + nx, d + ny], [a + nx, b + ny]], q, R.demir); };
    for (let k = -8; k < 8; k++) { const a = p0 + k * ara; if (a > A0 - 0.01 && a < A1) kutu("imDemir", N, a, HU - 0.02, 0.042, h1 - h0 + 0.03, z - 0.02, z + 0.022, R.demir); const s0 = Math.max(A0, a + 0.021), s1 = Math.min(A1, a + ara - 0.021); if (s1 - s0 < 0.1) continue; for (const h of [h0 + 0.012, h1 - 0.012]) kutu("imDemir", N, (s0 + s1) / 2, h - 0.012, s1 - s0, 0.024, z - 0.02, z + 0.02, R.demir); const x0 = a + 0.075, y0 = h0 + 0.045; for (const y of [1, -1]) for (let m = -12; m < 24; m++) { const e = hy / hx, f = (x) => y0 + y * (x - x0) * e + m * 2 * hy; let u0 = s0, u1 = s1; const xh = (h) => x0 + (h - y0 - m * 2 * hy) / (y * e), A = [xh(h0 + 0.02), xh(h1 - 0.02)].sort((p, q) => p - q); u0 = Math.max(u0, A[0]); u1 = Math.min(u1, A[1]); if (u1 - u0 > 0.02) { lam(u0, f(u0), u1, f(u1), 0.0055, z + (y > 0 ? 0.004 : -0.004)); lam(u1, f(u1), u0, f(u0), 0.0055, z - 0.006); } } for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2 === 0) { const u = x0 + i * hx, h = y0 + j * hy; if (u < s1 - 0.03 && u > s0 + 0.02 && h < h1 - 0.02) { const V = [[u - 0.042, h], [u, h - 0.021], [u + 0.042, h], [u, h + 0.021]]; pano("imDemir", N, V, z + 0.012, kar(R.demir, 1.06)); pano("imDemir", (p, q, d) => N(-p, q, -(d || 0)), V.map(([p, q]) => [-p, q]).reverse(), -z + 0.01, R.demir); } } }
    // Arkasındaki ince tel kafes
    if (!cep) { for (let a = A0 + 0.05; a < A1; a += 0.075) cubuk(S, "imDemir", N(a, HU, -0.16), N(a, h1 + 0.1, -0.16), 0.0011, R.tel, 3); for (let h = HU + 0.04; h < h1 + 0.1; h += 0.075) cubuk(S, "imDemir", N(A0, h, -0.16), N(A1, h, -0.16), 0.0011, R.tel, 3); }
  }
  // Levha: üst köşeleri basamaklı yuvarlak, kalın çerçeveli taş
  function levha() {
    const X0 = (u) => (u - 485) * PM * 0.94 + P0, eg = 0.028, H = (v) => (612 - v) * PM * 0.935 + HK, M = (u, h, d) => { const q = u - P0, c = Math.cos(eg), s = Math.sin(eg), y = h - H(250); return N(P0 + q * c + y * s, H(250) - q * s + y * c, (d || 0) - 0.005); }, a0 = X0(245), a1 = X0(725), b0 = H(440), b1 = H(56), kose = (s) => { const q = s > 0 ? a1 : a0, y = (d) => q - s * d, L = [[y(0), b1 - 0.145], [y(0.018), b1 - 0.145], [y(0.018), b1 - 0.075]]; for (let i = 0; i <= 8; i++) { const f = (i / 8) * (Math.PI / 2); L.push([y(0.03 + 0.055 * (1 - Math.cos(f))), b1 - 0.075 + 0.06 * Math.sin(f)]); } L.push([y(0.12), b1 - 0.015], [y(0.12), b1]); return s > 0 ? L : L.reverse(); }, V = [[a0, b0], [a1, b0], ...kose(1), ...kose(-1)], m = [(a0 + a1) / 2, (b0 + b1) / 2], ic = V.map(([u, h]) => [u + (m[0] - u) * 0.075, h + (m[1] - h) * 0.085]);
    pano("imLevha", M, ic, 0.045, R.yuz, (u, h) => [(u - a0) / (a1 - a0), (h - b0) / (b1 - b0)]); pano("imEski", M, V, 0.062, R.cerceve, ps, [ic]); yanlar("imEski", M, kapa(V), 0.062, -0.02, R.cerceve); yanlar("imEski", M, kapa(ic), 0.062, 0.04, kar(R.cerceve, 0.8)); pano("imEski", (u, h, d) => M(-u, h, -0.02 - (d || 0)), V.map(([u, h]) => [-u, h]).reverse(), 0, R.cerceve, ps); for (const u of [a0 + 0.055, a1 - 0.05]) cubuk(S, "imDemir", M(u, b0 - 0.012, 0.03), M(u, b0 - 0.012, 0.06), 0.012, R.cerceve, 8);
  }
  function arka() {
    ag(Y("Yer"), (i, j) => W(A1 - 0.1 - (i / 14) * (U - 0.2), -0.28 - (j / 10) * (-BA - 0.4), ZB + 0.03 * Math.sin(i * 1.7 + j * 1.2)), 14, 10, (i, j) => kar(R.toprak, 0.88 + ((i * 5 + j * 7) % 5) * 0.05), (i, j) => [i * 0.6, j * 0.6]); otlar(S, o, "im", cep ? 500 : 1500, (w) => [A0 + 0.3 + w() * (U - 0.6), -0.4 - w() * 7.6, ZB], R.ot, { boy: [0.06, 0.26] });
    // Parmaklığın ardındaki çalılar ve kuru yapraklar
    const B = []; for (let i = 0; i < 120; i++) { const a = A0 + 0.4 + r() * (U - 0.8), b = -0.75 - r() ** 1.4 * 1.8, q = 0.3 + r() * 0.38; for (let k = 0; k < 6; k++) B.push([a + (r() - 0.5) * q * 1.6, b + (r() - 0.5) * q, ZB + 0.1 + r() * q * 2.1, q * (0.3 + r() * 0.3)]); if (i % 2) cubuk(S, "imKabuk", W(a, b, ZB - 0.05), W(a + (r() - 0.5) * 0.3, b, ZB + 0.6), 0.014, R.govde, 5); } const bul = (n, L, boy, f) => yaprakla(S, "imOt", (q) => { const k = B[(q() ** f * B.length) | 0], e = q() * 6.283, t = Math.acos(2 * q() - 1), d = k[3] * Math.cbrt(q()); return [W(k[0] + Math.sin(t) * Math.cos(e) * d, Math.min(-0.24, k[1] + Math.sin(t) * Math.sin(e) * d), Math.max(ZB, k[2] + Math.cos(t) * d)), [Math.sin(e), Math.cos(e)]]; }, n, r, L, boy, true); bul(cep ? 16000 : 52000, R.yaprak, 0.036, 1); bul(260, R.kuru, 0.06, 1);
    // Levhanın sağından inen kuru dal
    const D = [[P0 + 0.41, HU + 0.62, -0.05], [P0 + 0.385, HU + 0.42, -0.04], [P0 + 0.37, HU + 0.22, -0.04], [P0 + 0.45, HU + 0.16, -0.03], [P0 + 0.49, HU + 0.09, -0.03]]; for (let i = 0; i < 4; i++) cubuk(S, "imKabuk", N(...D[i]), N(...D[i + 1]), 0.006, R.govde, 6);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > A0 - 0.6 && a < A1 + 0.6 && b > BA - 0.5 && b < 2.2; }; aralikAc(S, o, bos); bosalt(S, o, [[A0 - 0.2, A1 + 0.2, BA - 0.2, 2]]); duvar(); parmaklik(); levha(); arka(); ag(Y("Kaldirim"), (i, j) => { const p = P(A0 - 0.4 + (i / 14) * (U + 0.8), 2.0 - (j / 3) * 2.02); return [p[0], p[1], Math.max(g + 0.015, S.h(...p) + 0.02)]; }, 14, 3, () => R.yuz, (i, j) => [(i * (U + 0.8)) / 14 / 1.6, (j * 0.67) / 1.6]); };
  // Hazirenin üstünü gölgeleyen ağaçlar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 544); agacKoy(S, [["cinar", P(-2.6, -6.6), 0.75, "ihlamur"], ["cinar", P(2.8, -7), 0.8, "ihlamur"]]); }; }
  return o;
}
