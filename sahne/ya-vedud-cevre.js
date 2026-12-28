// Yâ Vedûd Türbesi'nin çevresi: traverten avlu, demir parmaklıklı tarhlar, çit bitkileri, ağaçlar ve arkadaki Haliç Köprüsü viyadüğü
// Viyadüğün yolu haritadan (OpenStreetMap); yüksekliği fotoğraftan kestirildi. Tarhların ölçüleri kestirmedir.
import { ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { P2, kar, kasa, cubuk, renk, B } from "./barok-ortak.js";

const MAV = renk("#2f6fb4"), MAVK = renk("#245890"), BET = renk("#8f8d86"), DEM = renk("#1f2325"), YES = [renk("#3c5c2a"), renk("#58783a"), renk("#2d4a22"), renk("#6b8a45")];
const AV = [[-4.4, 5.6], [-4.4, 3], [3, 3], [3, -4.3], [13, -4.3], [13, 5.6]]; // avlu döşemesi (a, b)
const VIY = [[[[-76.8, -92.5], [-47.9, -50.4], [-19.6, -7.9], [9.4, 38.3], [55, 111.5], [119.1, 211.6]], 8.5], [[[-72.9, -48.5], [-41.1, 0.9], [-4.6, 57.9], [50.8, 145.8], [90, 208]], 13], [[[-91.3, -44.8], [-67.3, -9], [-39, 34.8], [-6.4, 86.9], [38.1, 155.6], [80, 223]], 13]];

export function yvCevre(S, o) {
  const { Z, Q, P, cep } = o, r = rasgele(1293), V = (a, b, h) => Q(a, b, h), hat = (...p) => (S.duvarHat ||= []).push(p.map((q) => P(...q)));
  if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = o.ab(x, y); return !(a > -9 && a < 14 && b > -12 && b < 12); }); S.yollar = S.yollar.filter((y) => !(y.kopru && /trunk|busway/.test(y.tur)));
  S.b("yvDose").duz(ccw(AV.map((q) => P(...q))), null, Z + 0.02, B, 2.4); kasa(S, "yvDose", V, -4.4, 3, 3, 5.6, -0.3, 0.021);
  tarhlar(); agaclar(); viyaduk(); esya();

  function yaprakD(z, e, c) { const a = r() * P2, b = Math.acos(2 * r() - 1), g = r() * P2, u = [Math.sin(b) * Math.cos(a), Math.sin(b) * Math.sin(a), Math.cos(b)], k = Math.abs(u[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1], v = [u[1] * k[2] - u[2] * k[1], u[2] * k[0] - u[0] * k[2], u[0] * k[1] - u[1] * k[0]], w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], n = [0, 1, 2].map((q) => v[q] * Math.cos(g) + w[q] * Math.sin(g)), p = (s, t) => [0, 1, 2].map((q) => z[q] + e * (u[q] * s + n[q] * t)); S.b("yvYaprak").dort(p(-1, 0), p(0, -0.6), p(1, 0), p(0, 0.6), [0, 0, 1, 0, 1, 1, 0, 1], c); }
  // Budanmış çit: koyu çekirdek, üstünde yaprak
  function cit(a0, a1, b0, b1, h0, H, ek) { kasa(S, "yvYaprak", V, a0 + 0.08, a1 - 0.08, b0 + 0.08, b1 - 0.08, h0, h0 + H - 0.1, renk("#22361a")); const al = 2 * ((a1 - a0) + (b1 - b0)) * H + (a1 - a0) * (b1 - b0), n = Math.round(al * (cep ? 34 : 110)); for (let i = 0; i < n; i++) { let a = a0 + r() * (a1 - a0), b = b0 + r() * (b1 - b0), h = h0 + r() * H; const f = r() * al, T = (a1 - a0) * (b1 - b0); if (f < T) h = h0 + H - 0.12 + r() * 0.14; else if (f < T + 2 * (a1 - a0) * H) b = (r() < 0.5 ? b0 : b1) + (r() - 0.5) * 0.1; else a = (r() < 0.5 ? a0 : a1) + (r() - 0.5) * 0.1; yaprakD(V(a, b, h), (cep ? 0.085 : 0.05) * (0.7 + r() * 0.7), ek && r() < 0.05 ? ek : kar(YES[(r() * 4) | 0], 0.75 + r() * 0.4)); } }
  function demir(p, q, h0, H) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / (cep ? 0.24 : 0.13)), at = (t, h) => V(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, h0 + h); for (const h of [0.08, H - 0.14]) cubuk(S, "yvDemir", at(0, h), at(1, h), 0.016, DEM, 4); for (let i = 0; i <= n; i++) { cubuk(S, "yvDemir", at(i / n, 0), at(i / n, H - 0.05), i % 14 ? 0.008 : 0.02, DEM, 4); const c = at(i / n, 0); S.torna("yvDemir", c, [[0.004, c[2] + H - 0.07], [0.02, c[2] + H - 0.04], [0.002, c[2] + H + 0.03]], 4, DEM); } hat(p, q); }
  function tarhlar() {
    const M = "mhMermer", MR = renk("#d8d6cf");
    // Güneybatı ucu: iki basamakla çıkılan yüksek tarh
    kasa(S, M, V, 3.0, 13, -4.7, -4.3, -0.3, 0.17, MR); kasa(S, M, V, 3.0, 13, -5.05, -4.65, -0.3, 0.34, kar(MR, 0.95)); kasa(S, M, V, -4.4, 13, -5.35, -5.0, -0.3, 0.52, MR); kasa(S, "yvYaprak", V, -4.4, 13, -9.6, -5.35, -0.4, 0.44, renk("#4d5a34")); demir([-4.4, -5.17], [13, -5.17], 0.52, 0.95); cit(-4.2, 12.8, -6.4, -5.5, 0.44, 1.05);
    for (let i = 0; i < (cep ? 260 : 1100); i++) yaprakD(V(-4.3 + r() * 17.2, -9.5 + r() * 3.1, 0.46 + r() * 0.12), 0.09 + r() * 0.08, r() < 0.06 ? renk("#d9b13a") : kar(YES[(r() * 4) | 0], 0.8 + r() * 0.4));
    // Kuzeydoğu ucu: alçak duvar üstünde demir, arkasında çit
    kasa(S, M, V, -4.4, 13.2, 5.6, 5.9, -0.4, 0.45, MR); demir([-4.4, 5.75], [13.2, 5.75], 0.45, 0.95); cit(-4.3, 13, 6.1, 7.2, 0, 1.75);
    // Ön sınır: ortadaki açıklıktan yola çıkılır
    for (const [a, b] of [[-4.3, -0.9], [2.5, 5.6]]) { kasa(S, M, V, 13, 13.25, a, b, -0.4, 0.45, MR); demir([13.12, a], [13.12, b], 0.45, 0.95); cit(13.4, 14.3, a, b, 0, 1.1, renk("#c96b7c")); } for (const b of [-0.9, 2.5]) { kasa(S, M, V, 12.94, 13.3, b - 0.18, b + 0.18, -0.3, 1.5, MR); kasa(S, M, V, 12.89, 13.35, b - 0.23, b + 0.23, 1.5, 1.6, kar(MR, 0.94)); }
    // Arka: parmaklık
    demir([-4.4, 5.6], [-4.4, -5.2], 0, 1.35);
  }
  function agaclar() { for (const [a, b] of [[-3.7, 4.7], [-3.75, -4.2]]) S.kutu("yvSilme", P(a, b), o.on, Z - 0.1, 0.5, 0.5, 0.16, B); }
  function viyaduk() { // mavi çelik kutu kiriş, beton ayaklar
    const H = 17, D = 2.3; for (const [L, w] of VIY) { const n = L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }), pt = (i, e, h) => [L[i][0] + n[i][0] * e, L[i][1] + n[i][1] * e, Z + h], KS = [[-w / 2, H], [-w / 2, H - 0.45], [-w * 0.3, H - 0.8], [-w * 0.27, H - D], [w * 0.27, H - D], [w * 0.3, H - 0.8], [w / 2, H - 0.45], [w / 2, H], [-w / 2, H]];
      for (let i = 1; i < L.length; i++) { const l = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); for (let k = 1; k < KS.length; k++) { const [a, h] = KS[k - 1], [b, g] = KS[k]; S.b(k === 8 ? "yvBeton" : "yvCelik").dort(pt(i - 1, a, h), pt(i, a, h), pt(i, b, g), pt(i - 1, b, g), [0, 0, l / 4, 0, l / 4, 1, 0, 1], k === 8 ? renk("#5c5d5e") : k % 2 ? MAV : MAVK); }
        const m = Math.round(l / 2.2), at = (t, e, h) => { const a = pt(i - 1, e, h), b = pt(i, e, h); return a.map((q, j) => q + (b[j] - q) * t); }; for (const e of [-w / 2 + 0.1, w / 2 - 0.1]) { for (const h of [0.45, 1.05]) cubuk(S, "yvCelik", at(0, e, H + h), at(1, e, H + h), 0.045, MAV, 4); if (!cep) for (let k = 0; k <= m; k++) cubuk(S, "yvCelik", at(k / m, e, H), at(k / m, e, H + 1.05), 0.04, MAV, 4); }
        const ay = Math.max(1, Math.round(l / 52)); for (let k = 0; k < ay; k++) { const c = at((k + 0.5) / ay, 0, 0), u = n[i]; if (Math.hypot(c[0] - o.C[0], c[1] - o.C[1]) < 9) continue; const y = S.ham(c[0], c[1]) - 1; if (Z + H - D - y < 2) continue; S.kutu("yvBeton", c, u, y, w * 0.34, 1.5, Z + H - D - 1 - y, BET); S.kutu("yvBeton", c, u, Z + H - D - 1.05, w * 0.6, 1.8, 1.05, BET); } } }
  }
  function esya() { const c = P(11.8, 4.9); S.torna("yvDemir", c, [[0.09, Z], [0.09, Z + 0.3], [0.045, Z + 0.4], [0.04, Z + 3.1], [0.08, Z + 3.15]], 10, DEM); S.torna("blCam", c, [[0.1, Z + 3.15], [0.19, Z + 3.55], [0.05, Z + 3.7]], 8, renk("#e9e2cc")); (S.lambaNok ||= []).push([...c, Z + 3.4]); }
}
yvCevre.hazirla = (S, o) => {
  const { P, Z, ab } = o, dd = (L) => ccw(L.map((q) => P(...q)));
  o.yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -5 - a, a - 14.6), Math.max(0, -9.6 - b, b - 7.4)); return Z + (h - Z) * yum(0, 14, d); };
  o.sil = (b) => Math.hypot(b.m[0] - o.C[0], b.m[1] - o.C[1]) < 4; o.yama = { m: P(3, 0), y: 18 };
  o.alan.push(["cim", dd([[-14, -15], [17.5, -15], [17.5, 11], [-14, 11]])], ["mermerZ", dd(AV)], ["kaldirimZ", dd([[13, -0.8], [18, -0.8], [18, 2.4], [13, 2.4]])]);
  for (const [t, a, b, s] of [["cam", -7.6, 1.6, 1.0], ["cam", -7.2, -5.6, 0.85], ["servi", -1.0, -7.8, 0.95], ["cam", 4.4, -8.4, 0.8], ["servi", -6.4, 6.6, 0.9], ["cam", 0.6, 9.4, 0.8], ["cinar", 7.6, 9.0, 0.6], ["cinar", 14.4, -8.6, 0.6], ["cam", -4.6, 9.6, 1.0], ["cam", -8.6, -1.6, 1.1], ["servi", -7.4, 4.4, 1.0]]) o.agac.push([t, ...P(a, b), s]);
  o.serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 3.4 && Math.abs(b) < 3.6) return false; if (a > 2.8 && a < 3.75 && b > 1.7 && b < 3.1) return false; if (a > -4.2 && a < 12.8 && b > -4.2 && b < 5.4 && (a > 3 || b > 3)) return true; if (a >= 12.8 && a < 14.5) return b > -0.6 && b < 2.2; if (a > -4.7 && a < 14.5 && b > -9.8 && b < 7.4) return false; return undefined; };
};
