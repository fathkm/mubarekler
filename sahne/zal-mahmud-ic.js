// Zal Mahmud Paşa ve Şah Sultan Türbesi, iç: dört eyvan, köşe ayakları üstünde taş kemerler, pandantifler, kalem işli kubbe, üç çam sanduka, yıldız kollu halka avize.
// Düzen iki serbest fotoğraftan (2015, 5111 ve 5113); fotoğrafta görünmeyen kapı eyvanı ile kıble eyvanı karşılarındakine benzetildi. Sandukaların kime ait olduğu görülmediği için ad yazılmadı.
import { ccw } from "./yapi.js";
import { dortN, kemerN } from "./bursa-ortak.js";
import { zaMalzeme, PN, AP, DI, SI } from "./zal-mahmud-doku.js";
import { P2, UV, kar, ters, kemerY, yayY, boru, sove, kasa, canliYap, cubuk, yuz, sekilN, ag, renk, B } from "./barok-ortak.js";

// a, b orta; L boy (b ekseni), w en, H yükseklik; baş ucu b+
export const SAND = [{ a: -1.75, b: 0.05, L: 2.5, w: 1.06, H: 1.22, r: 0 }, { a: 0.28, b: 0.55, L: 1.95, w: 0.94, H: 1.08, r: 1 }, { a: -0.62, b: -1.75, L: 1.75, w: 0.72, H: 0.86, r: 0 }];
const { y0: UZ, y1: KE } = PN, KR = renk("#efece6"), MR = renk("#cfd0cc"), CEV = renk("#6b3a24"), K0 = (KE - UZ) / SI, E = (b) => UZ + K0 * Math.sqrt(Math.max(0, SI * SI - b * b)); // köşe küresinin eyvan düzlemiyle kesişimi

export function zaIc(S, o) {
  const { cep, P, I, C, G: g } = o, KW = 2.5, KH = 2.78, KM = (y = UZ, n = 26) => kemerN(KW, KH, y, n), n8 = cep ? 14 : 24;
  { const h = SI, d = DI, L = [[d, -h], [d, h], [h, h], [h, d], [-h, d], [-h, h], [-d, h], [-d, -h], [-h, -h], [-h, -d], [h, -d], [h, -h]]; S.b("icZaHali").duz(ccw(L.map((q) => P(...q))), null, g, B, 1); }
  for (let k = 0; k < 4; k++) {
    const c = Math.round(Math.cos((k * Math.PI) / 2)), s = Math.round(Math.sin((k * Math.PI) / 2)), R = (d, e) => [d * c - e * s, d * s + e * c], Q = (d, e, h) => I(...R(d, e), h), Fi = (p, q) => yuz(S, P(...R(...p)), P(...R(...q)), g), F = Fi([DI, SI], [DI, -SI]), kapi = !k, ton = kar(KR, 0.97 + 0.03 * Math.cos(k * 2.3));
    // Eyvanın arka duvarı: altta ve üstte ikişer pencere, kapı eyvanında ortada kapı
    const X = [-1.17, 1.17], UPO = X.map((x) => kemerY(x, 1.2, 4.72, 1.86, 0.55, 14)), OW = 1.0, OY = 0.48, OH = 1.9, KP = yayY(0, 1.3, 0.001, 2.42, 0.2), del = UPO.map(ters), ust = [[-SI, 6.8], [SI, 6.8]]; if (!kapi) for (const x of X) del.push(ters(dortN(x - OW / 2, x + OW / 2, OY, OY + OH)));
    F.sek("icZaTas", sekilN(kapi ? [[-SI, 0], [-0.65, 0], ...ters(KP).slice(1, -1), [0.65, 0], [SI, 0], ...ters(ust)] : [[-SI, 0], [SI, 0], ...ters(ust)], del), -0.02, 0.02, ton);
    X.forEach((x, i) => { const U = UPO[i]; sove(S, "icZaDuz", F, U, 0, -0.3, KR); F.pano("icZaPetek", sekilN(U), -0.29); boru(S, "icZaDuz", F, U, 0.004, 0.035, KR, true, 5);
      if (kapi) return; sove(S, "icBlMermer", F, dortN(x - OW / 2, x + OW / 2, OY, OY + OH), 0.05, -0.62, MR); F.pano("icZaGun", sekilN(dortN(x - OW / 2, x + OW / 2, OY, OY + OH)), -0.61); for (const q of [-0.46, 0, 0.46]) F.kutu("icZaTahta", x + q, OY, -0.5, q ? 0.09 : 0.12, OH, 0.06, KR); for (const y of [0, 0.58, 1.2, 1.82]) F.kutu("icZaTahta", x, OY + y, -0.5, OW, 0.075, 0.055, KR); for (let q = 1; q < 8; q++) F.kutu("icBlDemir", x - 0.5 + q / 8, OY, -0.57, 0.02, OH, 0.02); for (let q = 1; q < 12; q++) F.kutu("icBlDemir", x, OY + (q * OH) / 12, -0.57, OW, 0.02, 0.02);
      F.sek("icBlMermer", sekilN(dortN(x - 0.72, x + 0.72, OY - 0.26, OY + OH + 0.24), [ters(dortN(x - OW / 2, x + OW / 2, OY, OY + OH))]), 0, 0.05, MR); for (const e of [-1, 1]) F.kutu("icBlMermer", x + e * 0.69, OY - 0.26, 0.045, 0.06, OH + 0.5, 0.09, MR); F.kutu("icBlMermer", x, OY + OH + 0.2, 0.045, 1.44, 0.06, 0.09, MR);
      const a = kemerN(0.7, 0.86, 2.64, 18, x), b = kemerN(0.96, 1.14, 2.64, 18, x); F.sek("icZaDuz", sekilN([...a, ...ters(b)].reverse()), 0, 0.02, kar(KR, 0.93)); boru(S, "icZaDuz", F, b, 0.016, 0.014, kar(KR, 0.75), false, 4); F.pano("icZaDuz", sekilN(a), 0.004, renk("#b9bcbc")); boru(S, "icZaDuz", F, a, 0.012, 0.02, KR, false, 4); });
    if (kapi) { for (const e of [-1, 1]) F.kutu("icBlMermer", e * 0.76, 0, 0.03, 0.2, 2.35, 0.08, MR); F.kutu("icBlMermer", 0, 2.44, 0.03, 1.72, 0.2, 0.08, MR); }
    // Eyvanın yan duvarları: üstte petekli pencere, altta ikişer kaş kemerli niş
    for (const e of [-1, 1]) {
      const f = e > 0 ? Fi([SI, SI], [DI, SI]) : Fi([DI, -SI], [SI, -SI]), l = f.l / 2, xo = e > 0 ? 0.12 : -0.12, U = kemerY(xo, 1.0, 4.72, 2.0 - 0.4, 0.5, 14), nis = (y) => { const w = 0.25, L = [[-w, 0], [w, 0], [w, 0.16], [w * 0.62, 0.22], [w * 0.86, 0.3], [w * 0.8, 0.4], [w * 0.3, 0.47], [0, 0.56]]; return [...L, ...ters(L.slice(2, -1)).map(([a, b]) => [-a, b])].map(([a, b]) => [a + xo, y + b]); }, N = [nis(0.98), nis(1.72)];
      f.sek("icZaTas", sekilN(dortN(-l, l, 0, UZ + 0.02), N.map(ters)), -0.02, 0.02, kar(ton, 0.94)); N.forEach((L) => { sove(S, "icZaDuz", f, L, 0, -0.32, kar(KR, 0.8)); f.pano("icZaDuz", sekilN(L), -0.31, kar(KR, 0.5)); const [y] = [L[0][1]]; for (const q of [-1, 1]) f.kutu("icZaDuz", xo + q * 0.33, y - 0.06, 0.008, 0.03, 0.7, 0.022, KR); for (const h of [y - 0.06, y + 0.62]) f.kutu("icZaDuz", xo, h, 0.008, 0.69, 0.03, 0.022, KR); });
      // Tonoz eğrisinin altında kalan üst parça
      { const y1 = UZ + 0.02, Lp = [[-l, y1], [l, y1], [l, 4.7 + 2.05], [-l, 4.7 + 2.05]]; f.sek("icZaTas", sekilN(Lp, [ters(U)]), -0.02, 0.02, kar(ton, 0.94)); sove(S, "icZaDuz", f, U, 0, -0.25, KR); f.pano("icZaPetek", sekilN(U), -0.24, kar(B, 0.92)); boru(S, "icZaDuz", f, U, 0.004, 0.03, KR, true, 5); }
      f.kutu("icZaDuz", 0, UZ - 0.14, 0.03, f.l + 0.06, 0.13, 0.07, KR);
    }
    F.kutu("icZaDuz", 0, UZ - 0.14, 0.03, 2 * SI, 0.13, 0.07, KR);
    // Aynalı tonoz: yanlarda dikleşip ortada düzleşen örtü
    { const m = cep ? 5 : 9; ag(S.b("icZaDuz"), (i, j) => { const t = (i / n8) * 2 - 1, q = j / m, d = SI + 0.2 + (DI - SI - 0.2) * q, kn = Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 3.4)), ar = Math.sqrt(Math.max(0, 1 - q ** 5)); return Q(d, t * SI, 6.42 + 0.62 * kn * (0.4 + 0.6 * ar)); }, n8, m, kar(KR, 1.04), (i, j) => [i / 6, j / 6]); }
    // Kubbeyi taşıyan taş kemer: ayrı taşlar, iç yüz, kemer altı
    const A = KM(), DS = (L, d, ad, r) => S.b(ad).dort(...L.map(([e, h]) => Q(d, e, h)), UV, r); { const n = 13, b = A.map(([x, y]) => { const q = Math.max(0.0001, Math.min(1, Math.abs(x) / SI)); void q; const L = Math.hypot(x, y - UZ), z = (L + 0.42) / L; return [Math.max(-SI, Math.min(SI, x * z)), Math.min(E(Math.max(-SI, Math.min(SI, x * z))), UZ + (y - UZ) * z)]; }); const nn = A.length - 1; for (let j = 0; j < n; j++) { const p = Math.round((j * nn) / n), q = Math.round(((j + 1) * nn) / n), t = kar(j % 2 ? KR : renk("#dcd9d3"), 0.93 + 0.1 * Math.abs(Math.sin(j * 5.1 + k))); for (let i = p; i < q; i++) DS([A[i], A[i + 1], b[i + 1], b[i]], SI - 0.035, "icZaDuz", t); } for (let i = 0; i < nn; i++) { S.b("icZaDuz").dort(Q(SI - 0.035, ...A[i]), Q(SI - 0.035, ...A[i + 1]), Q(SI + 0.55, ...A[i + 1]), Q(SI + 0.55, ...A[i]), [0, i / 8, 0, (i + 1) / 8, 0.15, (i + 1) / 8, 0.15, i / 8], kar(KR, 0.9)); S.b("icZaDuz").dort(Q(SI - 0.035, ...b[i]), Q(SI - 0.035, ...b[i + 1]), Q(SI, ...b[i + 1]), Q(SI, ...b[i]), UV, KR); const e0 = b[i][0], e1 = b[i + 1][0], z = [[...b[i]], [...b[i + 1]], [e1, E(e1)], [e0, E(e0)]]; if (z[3][1] - z[0][1] > 0.004 || z[2][1] - z[1][1] > 0.004) DS(z, SI, "icZaDuz", KR); DS([A[i], A[i + 1], [A[i + 1][0], 7.06], [A[i][0], 7.06]], SI + 0.55, "icZaDuz", kar(KR, 0.9)); } for (const e of [-1, 1]) { DS([[e * KW, UZ], [e * SI, UZ], [e * SI, 7.06], [e * KW, 7.06]], SI + 0.55, "icZaTas", ton); S.b("icZaDuz").dort(Q(SI - 0.035, e * KW, UZ), Q(SI - 0.035, e * SI, UZ), Q(SI + 0.55, e * SI, UZ), Q(SI + 0.55, e * KW, UZ), UV, kar(KR, 0.85)); } }
    // Üzengide demir gergi
    cubuk(S, "icBlDemir", Q(SI + 0.12, -SI, UZ + 0.1), Q(SI + 0.12, SI, UZ + 0.1), 0.045, renk("#33453d"), 4);
    // Pandantif: köşe küresinden kubbe eteğine
    { const m = cep ? 10 : 18, n = cep ? 16 : 28, f0 = (k * Math.PI) / 2; ag(S.b("icZaPand"), (i, j) => { const f = ((i / n) * Math.PI) / 2, t = Math.tan(f < Math.PI / 4 ? f : Math.PI / 2 - f), R0 = SI * Math.sqrt(1 + t * t), q = R0 + (SI - R0) * (j / m), h = UZ + K0 * Math.sqrt(Math.max(0, 2 * SI * SI - q * q)); return I(q * Math.cos(f + f0), q * Math.sin(f + f0), h); }, n, m, B, (i, j) => { const f = ((i / n) * Math.PI) / 2, t = Math.tan(f < Math.PI / 4 ? f : Math.PI / 2 - f), R0 = SI * Math.sqrt(1 + t * t), q = R0 + (SI - R0) * (j / m); return [i / n, (K0 * Math.sqrt(Math.max(0, 2 * SI * SI - q * q))) / (KE - UZ)]; }); }
  }
  // Etek silmesi ve kubbe
  S.torna("icZaDuz", C, [[SI + 0.02, g + KE - 0.03], [SI - 0.06, g + KE], [SI - 0.06, g + KE + 0.07], [SI, g + KE + 0.1]], 64, KR);
  { const n = 8 * (cep ? 6 : 10), m = cep ? 10 : 18, H = 2.55; ag(S.b("icZaKubbe"), (i, j) => { const t = (i / n) * P2, e = (j / m) * (Math.PI / 2), q = Math.max(0.002, (SI - 0.02) * Math.cos(e)); return I(q * Math.cos(t), q * Math.sin(t), KE + 0.09 + H * Math.sin(e)); }, n, m, B, (i, j) => [(i / n) * 8, j / m]); }
  // Eyvanlarda ahşap kenarlı alçak halı sekileri
  { const V = I; kasa(S, "icZaHali", V, -SI + 0.02, SI - 0.02, -DI + 0.03, -SI - 0.12, 0, 0.13, B); kasa(S, "icZaTahta", V, -SI + 0.02, SI - 0.02, -SI - 0.12, -SI - 0.06, 0, 0.145, renk("#d8a860")); }
  for (const s of SAND) sanduka(s); avize();

  // Çam sanduka: dik gövde, koyu tahtalı beşik çatı, alçak taş kaide
  function sanduka({ a, b, L, w, H, r }) {
    kasa(S, "icZaDuz", I, a - w / 2 - 0.26, a + w / 2 + 0.26, b - L / 2 - 0.22, b + L / 2 + 0.24, 0, 0.27, renk("#dedcd6")); const y = 0.28, h1 = H * 0.56, Y = S.b("icZaCam"), cat = S.b(r ? "icZaCati2" : "icZaCati"), k = [-1, 1], b0 = b - L / 2, b1 = b + L / 2, u = L / 1.2, hs = (t) => (t > 0 ? 1 : 0.93); // baş ucu biraz yüksek
    for (const s of k) { const x = a + (s * w) / 2; Y.dort(I(x, b0, y), I(x, b1, y), I(x, b1, y + h1), I(x, b0, y + h1 * 0.93), [0, 0, u, 0, u, 0.55, 0, 0.55], KR); const z = a + s * (w / 2 + 0.03), z0 = y + h1 - 0.035; cat.dort(I(z, b0 - 0.02, z0 * 0.965), I(z, b1 + 0.03, z0), I(a, b1 + 0.03, y + H), I(a, b0 - 0.02, y + H * 0.94), [0, 0, u, 0, u, 0.8, 0, 0.8], KR); S.b("icZaTahta").dort(I(z, b0 - 0.02, z0 * 0.965 - 0.03), I(z, b1 + 0.03, z0 - 0.03), I(z, b1 + 0.03, z0), I(z, b0 - 0.02, z0 * 0.965), UV, KR); }
    for (const t of k) { const bb = b + (t * L) / 2, q = hs(t), n = [I(a - w / 2, bb, y), I(a + w / 2, bb, y), I(a + w / 2, bb, y + h1 * q), I(a - w / 2, bb, y + h1 * q)]; Y.dort(...n, [0, 0, w / 1.2, 0, w / 1.2, 0.55, 0, 0.55], KR); Y.dort(n[3], n[2], I(a, bb, y + H * (t > 0 ? 1 : 0.94) - 0.01), I(a, bb, y + H * (t > 0 ? 1 : 0.94) - 0.01), [0, 0.55, w / 1.2, 0.55, w / 2.4, 1.05, w / 2.4, 1.05], KR); for (const s of k) cubuk(S, "icZaCam", I(a + (s * w) / 2, bb, y + h1 * q - 0.02), I(a, bb, y + H * (t > 0 ? 1 : 0.94)), 0.018, kar(KR, 0.8), 4); }
  }
  // Halka içinde yıldız kollar, halkada ve kollarda cam kandiller
  function avize() {
    const D = renk("#3a4a45"), y = 3.92, R = 1.45, c = (t, r, h) => I(r * Math.cos(t), r * Math.sin(t), h), n = cep ? 28 : 44; for (let i = 0; i < n; i++) cubuk(S, "icBlDemir", c((i / n) * P2, R, y), c(((i + 1) / n) * P2, R, y), 0.026, D, 5); for (let i = 0; i < 8; i++) { const t = (i / 8) * P2; cubuk(S, "icBlDemir", c(t, R, y), c(t + (P2 * 3) / 8, R, y), 0.017, D, 4); }
    for (let i = 0; i < 8; i++) { const t = (i / 8) * P2; cubuk(S, "icBlDemir", c(t, R, y), I(0.05 * Math.cos(t), 0.05 * Math.sin(t), 5.9), 0.008, D, 4); } S.torna("icBlDemir", C, [[0.01, g + 5.8], [0.09, g + 5.86], [0.12, g + 5.93], [0.07, g + 6.02], [0.02, g + 6.06]], 14, D); cubuk(S, "icBlDemir", I(0, 0, 6.05), I(0, 0, KE + 2.62), 0.012, D, 4);
    const L = [...Array.from({ length: 12 }, (_, i) => [(i / 12) * P2 + 0.13, R, 0.1]), ...Array.from({ length: 8 }, (_, i) => [(i / 8) * P2 + 0.39, 0.8, 0.16])]; for (const [t, r, sr] of L) { const p = P(r * Math.cos(t), r * Math.sin(t)), z = g + y - sr; cubuk(S, "icBlDemir", [...p, g + y], [...p, z], 0.006, D, 3); S.torna("icBlDemir", p, [[0.012, z + 0.03], [0.05, z - 0.02], [0.062, z - 0.06], [0.04, z - 0.07]], 10, D); S.torna("icZaLamba", p, [[0.045, z - 0.065], [0.058, z - 0.12], [0.05, z - 0.2], [0.028, z - 0.26], [0.012, z - 0.29], [0.004, z - 0.32]], 10, B); }
  }
  void AP;
}
export function zaCanli(o, S, K, sahne) {
  const M = zaMalzeme(S.cep), g = o.G, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; };
  return canliYap(S, K, sahne, M, { at, spot: [2.2, -3.6, 6.2], hedef: [-0.6, 0.6, 0], guc: 34, isik: [["#f6f1e8", [0, 0, 5.0], 13, 15], ["#eef3f8", [0.4, -3.6, 2.6], 5, 9], ["#fff0dc", [0.6, 3.3, 2.6], 4.5, 9]], bas: [["icZaGun", 1], ["icZaPetek", 0.75], ["icZaLamba", 0.5]], kam: [1.2, 0.6, 2.6], icerde: (x, y, h) => { const [a, b] = o.ab(x, y), A = Math.abs(a), q = Math.abs(b); return h > g - 0.3 && h < g + 9.8 && ((A < DI + 0.02 && q < SI + 0.02) || (q < DI + 0.02 && A < SI + 0.02) || (q < 0.65 && a > 0 && a < AP - 0.1)); } });
}
