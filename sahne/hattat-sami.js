// HATTAT SAMİ EFENDİ (Fatih Camii haziresi, 102 numara): basamaklı mermer kaide üstünde iki yüksek taş; solda rumî bezemeli ayak taşı, sağda fesli baş taşı.
// Dayanak: Commons'taki tek fotoğraf. Kamera, iki taşın kenarlarından çözüldü; ölçek göz yüksekliğine dayanır. Baş taşının kıbleye göre yeri fotoğraftaki güneşle uyuşuyor.
// Kaydın konum noktası yaklaşıktır; kabir hazirede boş bir yere kondu, çevredeki kabirler fotoğraftaki gibi sade ve isimsizdir.
// Kitabede yalnız açıkça okunan ilk satır ve 1330 tarihi yazıldı; beyitler emin okunamadığı için gözleri boş. Tahminler: taşların ve kaidenin arkası, bezemenin ince dalları.
// Yerel eksen: (0, 0) iki taşın ortası, taşların ön yüzünde; a bakanın sağına (baş ucuna), b bakana doğru.
import { cubuk } from "./hudayi.js";
import { kar, aralikAc, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { hsMalzeme, R } from "./hattat-sami-doku.js";
import { sokakK } from "./cevre-k.js";

const AZ = 331, C0 = [12, -4], HB = 0.3, KA = 0.17;
export function hattatSami(S) {
  const X = eksen(S, C0, AZ, [9, 18], 0.06), { ab, W, P, g } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    merkez: P(0, 0), yari: 3.2, tepe: 3.1, vakit: "ogle", icKat: g, icMalzeme: () => hsMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.06, e: 0.05, d: 5.7, dik: { s: 0.05, e: 0.06, d: 7 } }, yayDar: [-6, 6],
    serbest: (x, y) => { const [a, b] = ab(x, y); return a > -2.6 && a < 5 && b > -5.4 && b < 1.1 ? false : undefined; },
    dolu: [X.pol([[-1.6, -3.8], [1.7, -3.8], [1.7, 0.6], [-1.6, 0.6]])], sil: () => false, alan: [], agac: [["servi", ...P(-3.6, -9.5), 1.15], ["servi", ...P(-1.2, -13), 1.2], ["servi", ...P(0.9, -15), 1.1], ["servi", ...P(3.9, -13), 1.25], ["servi", ...P(-4.6, -11.4), 1.3], ["servi", ...P(-6.4, -14), 1.35], ["servi", ...P(-2.4, -10.6), 1.25], ["servi", ...P(6.4, -12), 1.3], ["servi", ...P(2.2, -11.6), 1.2]], yuru: [...P(-1, 4), ...P(1.5, 4)]
  });
  o.ziyaret = () => [
    { yol: [W(0.9, 5.2, 1.55), W(0.2, 3.6, 1.5)], bak: W(0, 0, 1.45), ad: "Hattat Sami Efendi’nin kabri", yazi: "Celî yazının büyük ustası İsmail Hakkı Sami Efendi 1912’de vefat etti ve Fatih Camii haziresine defnedildi. Haziredeki yeri burada yaklaşıktır." },
    { yol: [W(1.3, 3.4, 1.55), W(0.94, 2.75, 1.55)], bak: W(0.94, 0, 1.62), ad: "Baş taşı", yazi: "Fesli baş taşının kitabesini talebesi Kâmil Akdik yazdı. En üstte “Hüve’l-Hallâku’l-Bâkî”, altta hicrî 1330 tarihi okunur. Emin okunamayan beyitlerin yerleri boş bırakıldı. Burada bir Fâtiha okunur." },
    { yol: [W(-0.4, 3.2, 1.5), W(-0.9, 2.5, 1.5)], bak: W(-0.92, 0, 1.45), ad: "Ayak taşı", yazi: "Ayak taşında yeşil zemin üstüne yaldızlı rumî bezeme vardır; bezemeyi Tuğrakeş İsmail Hakkı çizdi. Taşın önündeki küçük levhada Sami Efendi’nin adı yazar." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 7 && b > -7 && b < 7; }); takimla(S, "hs", o, R.tasK, R.koyuK, 1912); const { r, T_: T } = o, { Y, pano, yanlar, kutu } = T, ps = (a, h) => [a / 1.1, h / 1.1], M = (a, h, d) => W(a, d || 0, h);
  const dm = (p, q, k, c = R.demir, n = 5) => cubuk(S, "hsDemir", p, q, k, c, n);
  // Verilen yan çizgiyle (yarı en, yükseklik) taş levha
  const govde = (a0, V, k, ad, uvf, c) => { const N = (u, h, d) => W(a0 + u, d || 0, h), G = (u, h, d) => W(a0 - u, -k - (d || 0), h), Q = [...V.map(([w, h]) => [w, h]), ...V.slice().reverse().map(([w, h]) => [-w, h])]; pano(ad, N, Q, 0, c || R.yuz, uvf); pano("hsTas", G, Q, 0, R.tas, ps); yanlar("hsTas", N, kapa(Q), 0, -k, R.tas); return N; };
  const boyun = (w) => [[w * 0.95, HB], [w * 0.985, HB + 0.02], [w * 0.985, HB + 0.07], [w * 0.93, HB + 0.13], [w * 0.9, HB + 0.17], [w * 0.92, HB + 0.21], [w * 1.0, HB + 0.265], [w, HB + 0.3]];

  function taslar() {
    // Ayak taşı
    { const A = -0.985, w = 0.293, H = 2.24, uvf = (u, h) => [(u + w) / (2 * w), (h - 0.59) / (H - 0.59)], N = govde(A, [[w, 0.59], [w, H - 0.015], [w - 0.012, H]], KA, "hsAyak", uvf); govde(A, boyun(w), KA, "hsTas", ps, R.tas); kutu("hsTas", N, 0, 0.583, 2 * w, 0.008, 0, 0.005, R.tas);
      // Tepelik: içbükey boyun, kare tabla, soğan
      const kat = (L) => { for (let i = 0; i + 1 < L.length; i++) { const [u, h, d] = L[i], [v, k, e] = L[i + 1], m = -KA / 2, kare = (q, z, t) => [[q, t], [q, -t], [-q, -t], [-q, t]].map(([s, y]) => N(s, z, m + y)), Aa = kare(u, h, d), Bb = kare(v, k, e); for (let j = 0; j < 4; j++) { const f = (j + 1) % 4; Y("Tas").dort(Aa[f], Aa[j], Bb[j], Bb[f], [0, h, 0.3, h, 0.3, k, 0, k], kar(R.tas, 0.97 + r() * 0.04)); } } };
      kat([[0.198, H, 0.08], [0.198, H + 0.055, 0.08], [0.17, H + 0.075, 0.066], [0.143, H + 0.115, 0.054], [0.139, H + 0.15, 0.052], [0.15, H + 0.185, 0.058], [0.19, H + 0.21, 0.078], [0.196, H + 0.212, 0.082], [0.194, H + 0.25, 0.08], [0.176, H + 0.29, 0.072], [0.14, H + 0.318, 0.06], [0.1, H + 0.328, 0.05], [0.097, H + 0.345, 0.05], [0.115, H + 0.36, 0.062], [0.128, H + 0.39, 0.072], [0.124, H + 0.42, 0.07], [0.1, H + 0.455, 0.058], [0.075, H + 0.48, 0.046], [0.02, H + 0.52, 0.016], [0.001, H + 0.53, 0.001]]); kutu("hsTas", N, 0, H, 0.4, 0.008, -KA + 0.005, 0.0, R.tasK); }
    // Baş taşı ve fesi
    { const A = 0.94, w = 0.328, H = 2.5, uvf = (u, h) => [(u + w) / (2 * w), (h - 0.3) / (H - 0.3)], V = [...boyun(w), [w, H - 0.01], [w - 0.01, H]].map(([a, h]) => [a, h]), N = govde(A, V, KA, "hsBas", uvf);
      // Alt bölümün yaldızlı kenarı
      const E = boyun(w).map(([a, h]) => [a - 0.028, Math.max(h, HB + 0.028)]); for (const s of [-1, 1]) for (let i = 0; i + 1 < E.length; i++) cubuk(S, "hsTas", N(s * E[i][0], E[i][1], 0.002), N(s * E[i + 1][0], E[i + 1][1], 0.002), 0.006, G_, 5); cubuk(S, "hsTas", N(-E[0][0], HB + 0.028, 0.002), N(E[0][0], HB + 0.028, 0.002), 0.006, G_, 5); cubuk(S, "hsKoyu", N(-0.105, 0.545, -0.004), N(-0.105, 0.545, 0.002), 0.013, R.koyuK, 10);
      const C = P(A - 0.02, -KA / 2), q = (a, h) => [a, g + H + h], k = cep ? 18 : 34; S.torna("hsTas", C, [q(0.225, 0), q(0.222, 0.012), q(0.2, 0.035), q(0.17, 0.07), q(0.158, 0.105), q(0.158, 0.13), q(0.2, 0.128), q(0.212, 0.135), q(0.21, 0.15), q(0.14, 0.4), q(0.13, 0.413), q(0.02, 0.418), q(0.001, 0.418)], k, R.tas, 2, 1.2); }
  }
  const G_ = [0.85, 0.7, 0.36];
  // Kaide: düz üst, ince silmeler, yuvarlak kaval ve taban; altında koyu taş döşeme
  function kaide() {
    const L = [[1.42, 0.26, HB], [1.43, 0.28, HB - 0.015], [1.43, 0.285, HB - 0.045], [1.455, 0.3, HB - 0.05], [1.46, 0.31, HB - 0.075], [1.49, 0.35, HB - 0.085], [1.5, 0.385, HB - 0.095], [1.5, 0.4, HB - 0.115], [1.52, 0.42, HB - 0.12], [1.56, 0.48, HB - 0.135], [1.585, 0.52, HB - 0.165], [1.59, 0.53, HB - 0.19], [1.58, 0.52, HB - 0.2], [1.58, 0.52, 0.0]], arka = (b) => -KA - 0.03 - b * 1.0, KQ = ([a, b, h]) => [[a, b], [a, arka(b)], [-a, arka(b)], [-a, b]].map(([u, v]) => W(u + 0.015, v, h)); for (let i = 0; i + 1 < L.length; i++) { const A = KQ(L[i]), B = KQ(L[i + 1]); for (let j = 0; j < 4; j++) { const f = (j + 1) % 4, u = j % 2 ? 2.9 : 0.9, t = i * 0.045; Y("Koyu").dort(B[f], B[j], A[j], A[f], [0, t, u, t, u, t + 0.045, 0, t + 0.045], i < 6 ? R.koyu : i > 8 ? R.koyuA : kar(R.koyuA, 0.94)); } } const U = KQ(L[0]); Y("Koyu").dort(U[3], U[0], U[1], U[2], [0, 0, 2.6, 0, 2.6, 0.7, 0, 0.7], R.koyu);
    const D = [[-2.0, 1.35], [2.05, 1.35], [2.05, -0.95], [-2.0, -0.95]]; Y("Koyu").dort(...D.map(([a, b]) => W(a, b, 0.02)), D.flatMap(([a, b]) => [a / 1.3, b / 1.3]), R.koyu); for (const [p, q] of [[[-2, 1.35], [2.05, 1.35]], [[2.05, 1.35], [2.05, -0.95]], [[-2, -0.95], [-2, 1.35]]]) { const N = X.hat(p, q); kutu("hsKoyu", N, N.l / 2, -0.2, N.l, 0.218, -0.04, 0, R.koyuK); } for (const a of [-1.15, 0.2, 1.3]) cubuk(S, "hsKoyu", W(a, 0.55, 0.021), W(a + 0.03, 1.34, 0.021), 0.004, R.koyuK, 4);
    // Küçük çerçeveli levha
    { const A = -0.06, N = (u, h, d) => W(A + u, 0.09 + (d || 0) - (h - HB) * 0.12, h), h0 = HB + 0.02, H = 0.29, w = 0.16; const dis = D4(-w, w, h0, h0 + H), ic = D4(-w + 0.045, w - 0.045, h0 + 0.05, h0 + H - 0.05); kutu("hsTas", N, 0, HB, 0.29, 0.022, -0.03, 0.004, R.tasK); pano("hsTas", N, dis, 0.01, R.cerceve, ps, [ic]); yanlar("hsTas", N, kapa(dis), 0.01, -0.03, R.cerceve); yanlar("hsTas", N, kapa(ic), 0.01, -0.006, R.tasK); pano("hsPlaka", N, ic, -0.004, [0.98, 0.98, 0.98], (u, h) => [(u + w - 0.045) / (2 * w - 0.09), (h - h0 - 0.05) / (H - 0.1)]); for (const [p, q] of [[dis[0], dis[1]], [dis[1], dis[2]], [dis[2], dis[3]], [dis[3], dis[0]]]) cubuk(S, "hsTas", N(p[0] * 0.965, p[1], 0.012), N(q[0] * 0.965, q[1], 0.012), 0.008, kar(R.cerceve, 1.05), 5); pano("hsTas", (u, h, d) => N(-u, h, -0.03 - (d || 0)), D4(-w, w, h0, h0 + H), 0, R.tasK, ps); }
  }
  // Fotoğrafta arkada ve yanda görünen isimsiz kabirler, parmaklıklar
  function cevre() {
    const set = (a0, a1, b0, b1, h, ad = "hsKoyu", c = R.koyu) => { for (const [p, q] of [[[a0, b1], [a1, b1]], [[a1, b1], [a1, b0]], [[a1, b0], [a0, b0]], [[a0, b0], [a0, b1]]]) { const N = X.hat(p, q); kutu(ad, N, N.l / 2, -0.15, N.l, h + 0.06, -0.1, 0, c); kutu(ad, N, N.l / 2, h - 0.1, N.l + 0.06, 0.1, -0.2, 0.03, c); } };
    // Arkadaki çim dolgulu kabir
    set(-2.35, 0.55, -2.7, -1.0, 0.3); Y("Yer").duz(X.pol([[-2.3, -2.65], [0.5, -2.65], [0.5, -1.05], [-2.3, -1.05]]), null, g + 0.25, R.toprak, 3); otlar(S, o, "hs", cep ? 600 : 2800, (q) => [-2.15 + q() * 2.5, -1.2 - q() * 1.35, 0.25], R.ot, { boy: [0.08, 0.3] });
    // Onun ardında koyu mermer lahit ve yüksek sütun taşları
    { const N = X.hat([-1.45, -3.2], [0.28, -3.2]); kutu("hsKoyu", N, N.l / 2, 0, N.l + 0.3, 0.4, -1.1, 0.12, R.koyuK); kutu("hsKoyu", N, N.l / 2, 0.4, N.l, 0.6, -0.9, 0, R.koyu); kutu("hsKoyu", N, N.l / 2, 1.0, N.l + 0.12, 0.08, -0.96, 0.05, R.koyuA); kutu("hsKoyu", N, N.l / 2, 1.08, N.l - 0.1, 0.16, -0.75, -0.12, R.koyu); }
    const sut = (a, b, q, h0, h, tepe) => S.torna("hsTas", P(a, b), [[q * 1.25, g + h0], [q * 1.25, g + h0 + 0.12], [q * 1.02, g + h0 + 0.18], [q, g + h0 + 0.2], [q * 0.98, g + h], ...(tepe ? [[q * 1.2, g + h + 0.02], [q * 1.2, g + h + 0.08], [q * 0.7, g + h + 0.14], [q * 0.95, g + h + 0.24], [q * 0.5, g + h + 0.36], [0.01, g + h + 0.46]] : [[q * 0.9, g + h + 0.015], [0.004, g + h + 0.02]])], cep ? 14 : 24, kar(R.mermer, 1.05 + r() * 0.15), 3, 0.8); sut(0.12, -3.0, 0.1, 0, 2.05, 1); sut(-0.35, -6.0, 0.13, 0, 2.6); sut(0.95, -6.8, 0.12, 0, 2.8); sut(-1.6, -6.4, 0.1, 0, 1.6); sut(1.5, -7.2, 0.14, 0, 2.7, 1);
    // Sağda kaide üstünde yuvarlak sütun taşı ve kıvrımlı demir parmaklık
    { const N = X.hat([1.55, -1.55], [4.6, -1.55]); kutu("hsTas", N, N.l / 2, 0, N.l, 0.98, -1.1, 0, R.mermer); kutu("hsTas", N, N.l / 2, 0.98, N.l + 0.16, 0.1, -1.18, 0.08, R.mermer); kutu("hsTas", N, N.l / 2, -0.05, N.l + 0.2, 0.2, -1.2, 0.1, R.koyuA); S.torna("hsTas", P(2.02, -1.95), [[0.17, g + 1.08], [0.18, g + 1.12], [0.165, g + 1.17], [0.17, g + 1.3], [0.155, g + 1.42], [0.168, g + 1.45], [0.165, g + 2.0], [0.172, g + 2.95], [0.16, g + 2.98], [0.004, g + 3.0]], cep ? 18 : 32, R.mermer, 3, 0.7); }
    { const F = X.hat([1.55, -0.85], [4.6, -0.85]), h0 = 0.12, h1 = 1.0; for (const h of [h0, h1]) dm(F(0, h, 0), F(F.l, h, 0), 0.014, R.demirY, 6); const n = 5, w = F.l / n; for (let i = 0; i <= n; i++) dm(F(i * w, 0, 0), F(i * w, h1 + 0.03, 0), 0.016, R.demirY, 6); const spir = (u, h, q, s, t, e) => { let p; for (let i = 0; i <= 26; i++) { const f = i / 26, a = e + s * f * 8.6, k = q * (1 - 0.72 * f), v = F(u + Math.cos(a) * k, h + t * Math.sin(a) * k, 0); if (p) dm(p, v, 0.0095, R.demirY, 4); p = v; } }; for (let i = 0; i < n; i++) for (const s of [-1, 1]) for (const t of [-1, 1]) spir((i + 0.5) * w + s * w * 0.24, 0.56 + t * 0.22, 0.15, s, t, s > 0 ? PI : 0); for (let i = 0; i < n; i++) { const m = (i + 0.5) * w; S.torna("hsDemir", [F(m, 0, 0)[0], F(m, 0, 0)[1]], [[0.002, g + 0.5], [0.028, g + 0.53], [0.035, g + 0.56], [0.028, g + 0.59], [0.002, g + 0.62]], 8, R.demirY, 1, 1); dm(F(m, h1, 0), F(m, h1 + 0.06, 0), 0.01, R.demirY, 4); } }
    // Onun ardında yüksek mızraklı parmaklık
    { const F = X.hat([1.5, -3.6], [6.6, -3.6]); for (const h of [0.35, 1.2, 1.32, 2.55, 2.7]) dm(F(0, h, 0), F(F.l, h, 0), 0.016, R.demir, 6); for (let u = 0; u <= F.l; u += 0.135) { dm(F(u, 0.1, 0), F(u, 2.85, 0), 0.011, R.demir, 5); const p = F(u, 0, 0); S.torna("hsDemir", [p[0], p[1]], [[0.01, g + 2.84], [0.026, g + 2.9], [0.02, g + 2.95], [0.002, g + 3.05]], 6, R.demir, 1, 1); } kutu("hsKoyu", F, F.l / 2, 0, F.l, 0.12, -0.2, 0.1, R.koyuK); dm(F(0.02, 0, 0), F(0.02, 3.05, 0), 0.03, R.demir, 8); }
    // Parmaklığın ardında açık demir kubbe iskeleti
    { const C = [5.3, -6.2], q0 = 2.7, h0 = 2.9, H = 2.6, v = (t, f) => W(C[0] + Math.cos(t) * q0 * Math.cos(f), C[1] + Math.sin(t) * q0 * Math.cos(f), h0 + Math.sin(f) * H); for (let i = 0; i < 12; i++) { const t = (i / 12) * 2 * PI; for (let k = 0; k < 9; k++) dm(v(t, (k / 9) * PI / 2), v(t, ((k + 1) / 9) * PI / 2), 0.02, R.demir, 5); dm(W(C[0] + Math.cos(t) * q0, C[1] + Math.sin(t) * q0, 0), v(t, 0), 0.025, R.demir, 6); } for (const f of [0, 0.55, 1.1]) for (let i = 0; i < 36; i++) dm(v((i / 36) * 2 * PI, f), v(((i + 1) / 36) * 2 * PI, f), 0.012, R.demir, 4); }
    // Solda yolu ayıran alçak parmaklık
    { const F = X.hat([-3.1, -6.6], [-2.75, 0.35]), top = 1.3; for (const h of [0.12, top - 0.16]) dm(F(0, h, 0), F(F.l, h, 0), 0.011, R.gri, 5); for (let u = 0; u <= F.l; u += 0.17) { dm(F(u, 0, 0), F(u, top - 0.03, 0), 0.0085, R.gri, 5); const p = F(u, 0, 0); S.torna("hsDemir", [p[0], p[1]], [[0.008, g + top - 0.05], [0.017, g + top - 0.02], [0.008, g + top + 0.01], [0.014, g + top + 0.03], [0.002, g + top + 0.1]], 6, R.gri, 1, 1); } }
    { const K = [[-5.2, 3.5], [-3.3, 3.5], [-3.55, -8], [-5.2, -8]]; Y("Koyu").dort(...K.map(([a, b]) => W(a, b, 0.03)), K.flatMap(([a, b]) => [a / 1.4, b / 1.4]), R.yol); }
    otlar(S, o, "hs", cep ? 250 : 1000, (q) => [-2.7 + q() * 0.6, -5 + q() * 6.2, 0], R.ot, { boy: [0.05, 0.22] }); 
    for (const [a, b, q, h, L] of [[-2.5, -3.6, 0.6, 1.5, R.kizil], [-3.1, -5.2, 0.8, 1.9, R.kizil], [-2.0, -5.2, 0.7, 1.7, R.cali], [0.75, -3.6, 0.55, 1.5, R.cali], [1.0, -4.6, 0.6, 1.6, R.cali], [0.6, -2.6, 0.35, 1.1, R.cali], [-0.8, -5.2, 0.9, 1.0, R.cali], [0.3, -5.6, 0.8, 1.1, R.cali]]) calilik(S, "hs", P(a, b), g, { R: q, H: h, n: cep ? 260 : 900, L, r, boy: 0.06, koyu: 0.4 });
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -5.2 && a < 6.8 && b > -7.6 && b < 7.5; }; aralikAc(S, o, bos); bosalt(S, o, [[-5.2, 6.8, -7.6, 7.5]]); kaide(); taslar(); cevre(); };
  // Kabrin önündeki koyu taş döşeme
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 531); A2.dose(P, [-3.2, 5.4, 1.06, 4.2], [0.9, 0.55], ["#4c4742", "#443f3b", "#55504a", "#494440"], { h: 0.012, z: g + 0.006 }); }; }
  return o;
}
