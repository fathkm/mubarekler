// TÂCEDDİN SULTAN TÜRBESİ, İÇ MEKÂN: krem sıvalı kare oda, siyah çıtalı Bağdadî kubbe, koyu ahşap parmaklık içinde yeşil atlas örtülü iki sanduka, kristal avize.
// Dayanak: Dosseman'ın 2005 tarihli iki iç fotoğrafı (CC BY-SA 4.0). Kapının yeri ve karelerde görünmeyen kuzey ile doğu duvarı tahmindir.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { arac } from "./burmali-minare-ortak.js";
import { sandik, kavuk, billurAvize, canliYap } from "./barok-ortak.js";
import { kar, PI } from "./akdede-orgu.js";
import { tcMalzeme, R } from "./taceddin-sultan-doku.js";
import { OD, KP, PB, PG } from "./taceddin-sultan.js";

const YZ = 0.12, KR = 1.98, KH = 1.45, yarim = (w, y, n = 14, c = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = PI * (1 - i / n); return [c + w * Math.cos(t), y + w * Math.sin(t)]; });
export function tcIc(S, o) {
  const { K, g } = o, r = rasgele(1664), cep = !!S.cep, SV = R.krem, AH = renk("#2c1b13"), z = g + YZ, w = (a, b, h) => [...K(a, b), z + h], { DZ } = arac(S, { K, U: [K(1, 0)[0] - K(0, 0)[0], K(1, 0)[1] - K(0, 0)[1]], g: z, r, n: { tas: "icTas", silme: "icTas", demir: "icMetal", ahsap: "icAhsap" }, pal: R.sove, koyu: R.sove, derz: R.harc }), { pano, yanlar, kutu, izgara } = takim(S, "ic", { r, L: [B], dz: B }), { a0, a1, b0, b1, H } = OD, am = (a0 + a1) / 2, bm = (b0 + b1) / 2, k0 = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
  S.b("icHali").duz(k0.map((p) => K(...p)), null, z + 0.004, B, 1.4);
  // Duvarlar: içeriden bakana göre u sağa; DZ dışa baktığından köşeler ters sırayla verilir
  const duv = (p, q, D) => { const M = DZ(p, q), l = M.l / 2; pano("icSiva", M, [[-l, 0], [l, 0], [l, H], [-l, H]], 0, SV, undefined, D.map((d) => d.slice())); kutu("icAhsap", M, 0, 0, 2 * l, 0.12, 0, 0.02, AH); kutu("icAhsap", M, 0, H - 0.34, 2 * l, 0.1, 0, 0.04, AH); kutu("icSiva", M, 0, H - 0.24, 2 * l, 0.14, 0, 0.09, kar(SV, 0.95)); kutu("icAhsap", M, 0, H - 0.1, 2 * l, 0.1, 0, 0.16, AH); return M; };
  const kal = a0, nisP = (w1, h0, y, c) => [[c - w1, h0], [c + w1, h0], ...yarim(w1, y, 14, c).reverse()];
  { // batı: kapı ve derin nişli pencere (u kuzeye)
    const cz = (b0 + b1) / 2, W = PB.w + 0.13, u = PB.b - cz, ku = KP.b - cz, n = nisP(W, PB.h0 - YZ - 0.1, PB.y - YZ, u), kd = [[ku - KP.w, 0.0], [ku + KP.w, 0.0], [ku + KP.w, KP.h], [ku - KP.w, KP.h]], M = duv([a0, b0], [a0, b1], [n, kd]);
    yanlar("icSiva", M, [...n, n[0]], 0, -kal + 0.3, kar(SV, 1.02)); pano("icGun", M, n, -kal + 0.29, B); dog(M, u, W, PB.h0 - YZ - 0.1, PB.y - YZ, -kal + 0.31);
    yanlar("icSiva", M, [kd[0], kd[3], kd[2], kd[1]], 0, -kal - 0.02, kar(SV, 0.8)); S.b("icTas").duz([K(-0.02, KP.b - KP.w), K(a0, KP.b - KP.w), K(a0, KP.b + KP.w), K(-0.02, KP.b + KP.w)], null, z + 0.002, R.andezit[0]); for (const s of [-1, 1]) kutu("icAhsap", M, ku + s * (KP.w + 0.05), 0, 0.1, KP.h + 0.1, 0, 0.035, AH); kutu("icAhsap", M, ku, KP.h, 2 * KP.w + 0.2, 0.1, 0, 0.035, AH);
    // içe açık duran kapı kanadı kuzey duvarına yaslanır
    { const N = DZ([a1, b1 - 0.07], [a0, b1 - 0.07]), x = N.l / 2 - 0.5; kutu("icAhsap", N, x, 0.02, 0.88, KP.h - 0.05, -0.03, 0.02, renk("#4a2e20")); for (const [h, b] of [[0.14, 0.6], [0.88, 0.92]]) { kutu("icAhsap", N, x, h, 0.66, b, 0.02, 0.035, AH); kutu("icAhsap", N, x, h + 0.06, 0.54, b - 0.12, 0.03, 0.045, renk("#5a3a29")); } }
    for (const [x, h, b] of [[u + 0.95, 2.35, 0.5], [u - 1.1, 2.55, 0.42]]) if (Math.abs(x) < 2.2) cerc(M, x, h, b * 0.8, b); }
  { // güney: taş söveli yüksek pencere
    const cz = (a0 + a1) / 2, u = cz - PG.a, W = PG.w + 0.06, n = nisP(W, PG.h0 - YZ, PG.y - YZ, u), M = duv([a1, b0], [a0, b0], [n]); yanlar("icSiva", M, [...n, n[0]], 0, -0.42, kar(SV, 0.95)); pano("icGun", M, n, -0.43, B); dog(M, u, W, PG.h0 - YZ, PG.y - YZ, -0.4); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kutu("icTas", M, u + s * (W + 0.1), 0.65 + i * 0.44, 0.2, 0.43, 0, 0.016, kar(R.sove[i % 3], 0.95)); cerc(M, u - 1.4, 2.4, 0.42, 0.55); cerc(M, u + 1.45, 2.45, 0.42, 0.55); }
  { // doğu: camiye bakan kemerli pencere (içi karanlık cam)
    const n = nisP(0.62, 0.9, 2.55, 0), M = duv([a1, b1], [a1, b0], [n]); yanlar("icSiva", M, [...n, n[0]], 0, -0.3, kar(SV, 0.8)); pano("icCam", M, n, -0.3, B); dog(M, 0, 0.62, 0.9, 2.55, -0.28); }
  duv([a0, b1], [a1, b1], []);
  function dog(M, c, W, h0, y, d) { for (const s of [-1, 1]) kutu("icAhsap", M, c + s * (W - 0.035), h0, 0.07, y - h0, d, d + 0.06, AH); kutu("icAhsap", M, c, h0, 0.07, y + W - h0 - 0.02, d, d + 0.055, AH); for (const h of [h0, h0 + (y - h0) * 0.52, y - 0.03]) kutu("icAhsap", M, c, h, 2 * W, 0.075, d, d + 0.06, AH); const L = yarim(W - 0.03, y, 14, c); for (let i = 1; i < L.length; i++) cubuk(S, "icAhsap", M(...L[i - 1], d + 0.03), M(...L[i], d + 0.03), 0.03, AH, 5); izgara(M, c - W, c + W, h0, y + W, d + 0.012, { a: 0.17, b: 0.24, q: 0.008, c: renk("#2a2a2c"), ad: "icMetal", ust: (x) => y + Math.sqrt(Math.max(0, W * W - (x - c) ** 2)) }); }
  function cerc(M, x, h, e, b) { kutu("icAhsap", M, x, h, e, b, 0.0, 0.03, renk("#5e4720")); pano("icLevha", M, [[x - e / 2, h], [x + e / 2, h], [x + e / 2, h + b], [x - e / 2, h + b]], 0.033, B, (u, y) => [(u - x + e / 2) / e, (y - h) / b]); }
  // Tavan: düz krem çerçeve, ortasında çıtalı kubbe
  { const N = 48, da = Array.from({ length: N }, (_, i) => [am + KR * Math.cos((i / N) * 2 * PI), bm + KR * Math.sin((i / N) * 2 * PI)]); pano("icSiva", (u, y, d = 0) => w(u, y, H - d), k0, 0, kar(SV, 0.92), undefined, [da]); const c = K(am, bm); S.torna("icAhsap", c, [[KR + 0.02, z + H - 0.05], [KR + 0.12, z + H - 0.04], [KR + 0.12, z + H + 0.02], [KR - 0.02, z + H + 0.02]], 64, AH); const kub = (t, q) => { const f = (q * PI) / 2; return w(am + KR * Math.cos(f) * Math.cos(t), bm + KR * Math.cos(f) * Math.sin(t), H + KH * Math.sin(f)); }; ag(S.b("icSiva"), (i, j) => kub((-i / 64) * 2 * PI, j / 14), 64, 14, kar(SV, 1.02), (i, j) => [i / 16, j / 10]); for (let i = 0; i < 24; i++) { const t = (i / 24) * 2 * PI; let p = null; for (let j = 0; j <= 10; j++) { const q = kub(t, (j / 10) * 0.86); q[2] -= 0.012; if (p) cubuk(S, "icAhsap", p, q, 0.021 * (1 - 0.055 * j), AH, 4); p = q; } } S.torna("icAhsap", c, [[0.24, z + H + KH * 0.985 - 0.01], [0.17, z + H + KH - 0.07], [0.05, z + H + KH - 0.09]], 24, AH); }
  // Sandukalar ve kavuklar: baş batıda
  { const Q = [[-17.35, 2.35, 0.86, 1.02, 1.55], [-18.62, 1.95, 0.74, 0.86, 1.15]], x0 = 1.62; for (const [b, L, W, h, ks] of Q) { const cx = x0 + L / 2, V = (x, y, k) => w(cx + x, b + y, k); S.kutu("icAhsap", K(cx, b), [K(1, 0)[0] - K(0, 0)[0], K(1, 0)[1] - K(0, 0)[1]], z + 0.0, L + 0.16, W + 0.16, 0.16, AH); sandik(S, "icOrtu", V, { L, w: W, w1: W * 0.92, H: h, H1: h * 0.86, y: 0.16, dik: 0.55, uc: "icSaten", ucR: renk("#0f6a44") });
      // atlasın kıvrımlı etekleri
      for (const s of [-1, 1]) ag(S.b("icSaten"), (i, j) => { const u = i / 60, t = j / 6; return V(-L / 2 + L * u, s * (W / 2 + 0.015 + 0.03 * t + 0.018 * Math.sin(u * 70 + 3 * Math.sin(u * 9)) * t), 0.42 - 0.38 * t); }, 60, 6, (i) => kar(renk("#0f6b45"), 0.8 + 0.3 * Math.sin(i * 1.17 + 3 * Math.sin(i * 0.15)))); const c = K(x0 + 0.16, b), hk = z + 0.16 + h; cubuk(S, "icAhsap", [...c, hk - 0.2], [...c, hk + 0.16 * ks], 0.045, AH, 8); yesilKavuk(c, hk + 0.14 * ks, ks); } o.eng.push([1.2, 4.55, -19.3, -16.55]); }
  function yesilKavuk(c, h, s) { kavuk(S, c, h, s, "icYesil", "icYesil", { n: 9 }); }
  // Torna çubuklu parmaklık
  { const L = [[1.25, -16.6], [4.5, -16.6], [4.5, -19.3], [1.25, -19.3]], H2 = 0.78; L.forEach((p, i) => { const q = L[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / (cep ? 0.2 : 0.135)), at = (t, h) => w(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, h), d = [(K(...q)[0] - K(...p)[0]) / l, (K(...q)[1] - K(...p)[1]) / l]; for (const [h, e, b] of [[0.06, 0.09, 0.07], [H2, 0.11, 0.06], [H2 - 0.13, 0.06, 0.04]]) { const m = at(0.5, h); S.kutu("icAhsap", [m[0], m[1]], d, m[2], l, e, b, AH); } for (let k = 1; k < n; k++) { const c = at(k / n, 0), y = (v) => z + v; S.torna("icAhsap", c, [[0.016, y(0.12)], [0.024, y(0.16)], [0.012, y(0.2)], [0.022, y(0.36)], [0.01, y(0.5)], [0.022, y(0.56)], [0.014, y(0.65)]], cep ? 5 : 8, AH); } const c = at(0, 0); S.kutu("icAhsap", [c[0], c[1]], d, z, 0.1, 0.1, H2 + 0.1, AH); S.torna("icAhsap", c, [[0.03, z + H2 + 0.1], [0.05, z + H2 + 0.16], [0.03, z + H2 + 0.22], [0.045, z + H2 + 0.27], [0.004, z + H2 + 0.38]], 10, AH); }); }
  billurAvize(S, K(am, bm - 0.1), z + 2.75, z + H + KH - 0.08, 0.5); { const c = K(am, bm - 0.1); for (let j = 0; j < 7; j++) { const q = 0.36 * Math.sqrt(1 - (j / 7.4) ** 2), h = z + 2.72 - j * 0.045, n = Math.round(q * (cep ? 40 : 80)); for (let i = 0; i < n; i++) { const t = (i / n) * 2 * PI, x = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)]; S.torna("icKristal", x, [[0.003, h + 0.045], [0.011, h + 0.022], [0.003, h]], 4); } } S.torna("icAltin", c, [[0.35, z + 2.76], [0.38, z + 2.79], [0.38, z + 2.82], [0.35, z + 2.84]], 32); }
}
export function tcCanli(o, S, Kk, sahne) {
  const M = tcMalzeme(), at = (a, b, h) => { const q = o.K(a, b); return [q[0], o.g + YZ + h, -q[1]]; };
  return canliYap(S, Kk, sahne, M, { at, spot: [3.1, -16.0, 4.1], hedef: [2.8, -18.2, 0.8], guc: 16, isik: [["#ffe2b8", [3.0, -17.3, 2.9], 3.6, 9], ["#dceaff", [2.9, -19.2, 2.2], 1.6, 6], ["#fff0dc", [4.6, -15.6, 2.4], 2.4, 7]], gun: ["icGun"], bas: [["icAlev", 1.6]], kam: [3.4, -15.9, 1.6], icerde: (x, y, h) => { if (h < o.g - 0.4 || h > o.g + 6.5) return false; const [a, b] = o.ab(x, y); return (a > OD.a0 && a < OD.a1 && b > OD.b0 && b < OD.b1) || (Math.abs(b - KP.b) < 0.5 && a > 0.2 && a <= OD.a0); } });
}
