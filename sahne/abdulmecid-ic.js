// Yavuz Selim haziresindeki iki türbenin içi: Sultan Abdülmecid (altın sarısı kubbe, vitray, levhalar) ve Şehzadeler (beyaz duvar, gri kalemişi).
// Düzen ve renk Commons'taki serbest fotoğraflardan. Abdülmecid'in sandukalarının fotoğrafı bulunamadı; dizilişleri ve örtüleri tahmindir.
import { gunlu, yerLeke } from "./bulut-c-ic.js";
import { icKubbe } from "./bursa-ortak.js";
import { ccw } from "./yapi.js";
import { amMalzeme, AB, SH } from "./abdulmecid-doku.js";
import { SE } from "./abdulmecid-cevre.js";
import { P2, UV, kar, ters, yayY, cerceve, boru, izgara, sove, sandik, kasa, canliYap, billurAvize, cubuk, yuz, sekilN, ag, renk, B } from "./barok-ortak.js";

const K8 = Math.cos(Math.PI / 8), kos = (q, k) => { const t = ((k + 0.5) * Math.PI) / 4; return [(q / K8) * Math.cos(t), (q / K8) * Math.sin(t)]; }, KREM = renk("#e6dcc0"), AK = renk("#e9e6de"), AHS = renk("#7a3f22"), AHK = renk("#4a2a1c");
const ustP = (w, y0, h) => { const r = w / 2, k = [[1, 0], [1, h - 0.42], [0.96, h - 0.28], [0.82, h - 0.17], [0.6, h - 0.13], [0.38, h - 0.12], [0.2, h - 0.07], [0, h + 0.03]]; return [...k.map(([a, b]) => [a * r, y0 + b]), ...k.slice(0, -1).reverse().map(([a, b]) => [-a * r, y0 + b])]; };
const cam = (S, F, w, y, h, z = -0.3) => { F.dik("icBlGun", -w / 2, w / 2, y, y + h, z); for (const x of [-w / 2 + 0.04, 0, w / 2 - 0.04]) F.kutu("icBlAhsap", x, y, z + 0.1, 0.08, h, 0.06, AHS); for (const e of [0, 0.62, 0.965]) F.kutu("icBlAhsap", 0, y + h * e, z + 0.1, w, 0.08, 0.06, AHS); izgara(S, F, 0, w, y, h, z + 0.04, 5, 9, B, "icBlDemir", 0.012); };

export function amIc(S, o) {
  const { P, G } = o, C = o.C, { IA, w, H, KH } = AB, q3 = (a, b, h) => [...P(a, b), G + h], Y = (a) => S.b(a), yuzK = (k) => yuz(S, P(...kos(IA, k)), P(...kos(IA, k + 7)), G);
  Y("icAmHali").duz(ccw(Array.from({ length: 8 }, (_, k) => P(...kos(IA, k)))), null, G, B); Y("icAmHali").dort(q3(IA - 0.05, -0.75, 0.004), q3(5.9, -0.75, 0.004), q3(5.9, 0.75, 0.004), q3(IA - 0.05, 0.75, 0.004), UV);
  const pano = (F, i) => { F.kutu("icBlAhsap", 0, 4.02, 0.03, 2.0, 0.7, 0.06, renk("#4b443c")); F.dik("icAmPano", -1.0, 1.0, 4.02, 4.72, 0.065, [0, 1 - (i + 1) / 4, 1, 1 - i / 4]); };
  for (let k = 0; k < 8; k++) {
    const F = yuzK(k), kapi = !k, ac = kapi ? [[-0.75, 0.001], [0.75, 0.001], [0.75, 2.7], [-0.75, 2.7]] : [[-0.78, 0.6], [0.78, 0.6], [0.78, 3.33], [-0.78, 3.33]], ust = ustP(0.98, 5.08, 1.62);
    F.pano("icAmDuvar", sekilN([[-w, 0], [w, 0], [w, H], [-w, H]], [ters(ac), ters(ust)]), 0);
    F.pano("icAmVitray", sekilN(ust), -0.2); sove(S, "icBlDuz", F, ust, 0, -0.2, KREM); boru(S, "icBlDuz", F, ust, 0.01, 0.022, renk("#3a3630"), true, 5);
    sove(S, "icBlDuz", F, ac, 0, kapi ? -0.75 : -0.3, KREM, kapi ? 3 : -1); cerceve(F, ac[3][0] - 0.12, ac[1][0] + 0.12, ac[0][1] - (kapi ? 0.12 : 0.12), ac[2][1] + 0.12, [[0, 0.12, 0.05]], "icBlDuz", KREM); if (!kapi) cam(S, F, 1.56, 0.6, 2.73);
    if (k === 4) pano(F, 0); else if (k === 3) pano(F, 1); else if (k === 5) pano(F, 2); else pano(F, 3);
    // Bordo perdeler ve pembe püsküllü farbala
    { const W = kapi ? 1.0 : 0.98, y1 = kapi ? 3.0 : 3.62, n = 24, Q = Y("icAmPerde"), dal = (x) => 0.12 + 0.035 * Math.sin(x * 34); F.kutu("icBlAhsap", 0, y1 - 0.02, 0.14, 2 * W + 0.1, 0.08, 0.16, renk("#3d1018"));
      for (let i = 0; i < n; i++) { const x0 = -W + (2 * W * i) / n, x1 = -W + (2 * W * (i + 1)) / n, e = (x) => y1 - 0.34 - 0.13 * Math.abs(Math.cos((x / W) * Math.PI * 1.5)); Q.dort(F.V(x0, e(x0), dal(x0) + 0.05), F.V(x1, e(x1), dal(x1) + 0.05), F.V(x1, y1, 0.16), F.V(x0, y1, 0.16), UV, kar(B, 0.8 + 0.35 * Math.sin(x0 * 34))); const c = F.at((x0 + x1) / 2, dal(x0) + 0.05); S.torna("icAmPuskul", c, [[0.004, G + e(x0) - 0.05], [0.03, G + e(x0) - 0.02], [0.004, G + e(x0) + 0.015]], 6); }
      for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const g = (j) => W * (1 - 0.034 * j), y0 = kapi ? 0.05 : 0.5; Q.dort(F.V(s * g(i), y0, dal(i)), F.V(s * g(i + 1), y0, dal(i + 0.5)), F.V(s * g(i + 1), y1 - 0.1, dal(i + 0.5)), F.V(s * g(i), y1 - 0.1, dal(i)), UV, kar(B, i % 2 ? 1.15 : 0.75)); } }
    // Köşe payesi: pembe damarlı mermer, akantus başlık, siyah yuvarlak levha
    { const t = ((k + 0.5) * Math.PI) / 4, d = [Math.cos(t), Math.sin(t)], n = [-d[1], d[0]], pz = (e, r) => [((IA / K8) - r) * d[0] + e * n[0], ((IA / K8) - r) * d[1] + e * n[1]], ku = (ad, en, r, y0, y1, uv, c = B) => { const a = pz(en, r), b = pz(-en, r), a0 = pz(en, 0), b0 = pz(-en, 0), z = (q, h) => q3(...q, h); Y(ad).dort(z(a, y0), z(b, y0), z(b, y1), z(a, y1), uv, c); Y(ad).dort(z(a0, y0), z(a, y0), z(a, y1), z(a0, y1), uv, kar(c, 0.9)); Y(ad).dort(z(b, y0), z(b0, y0), z(b0, y1), z(b, y1), uv, kar(c, 0.9)); Y(ad).dort(z(a, y1), z(b, y1), z(b0, y1), z(a0, y1), uv, c); };
      ku("icBlDuz", 0.3, 0.24, 0, 0.34, UV, renk("#8f7a55")); ku("icAmPembe", 0.24, 0.2, 0.34, 5.36, [0, 0, 0.6, 0, 0.6, 5, 0, 5]); ku("icBlDuz", 0.28, 0.23, 5.36, 5.42, UV, KREM); ku("icAmBaslik", 0.27, 0.22, 5.42, 5.86, UV); ku("icBlDuz", 0.34, 0.28, 5.86, 5.96, UV, KREM);
      const i = k === 3 ? 0 : k === 4 ? 1 : 2, m = (e, h) => q3(...pz(e, 0.23), h); Y("icAmMad").dort(m(0.31, 4.78), m(-0.31, 4.78), m(-0.31, 5.4), m(0.31, 5.4), [i / 3, 0, (i + 1) / 3, 0, (i + 1) / 3, 1, i / 3, 1]); }
    // Yaldızlı sekizgen korniş
    for (const [y, h, z, ad, c] of [[H - 0.28, 0.06, 0.08, "icBlDuz", KREM], [H - 0.22, 0.07, 0.15, "icBlAltin", B], [H - 0.15, 0.1, 0.12, "icBlDuz", kar(KREM, 0.92)], [H - 0.05, 0.08, 0.22, "icBlAltin", B]]) F.kutu(ad, 0, y, z / 2, 2 * w, h, z, c); for (let i = 0; i < 30; i++) F.kutu("icBlAltin", -w + ((i + 0.5) * 2 * w) / 30, H - 0.13, 0.13, 0.07, 0.06, 0.04, B);
  }
  // Sekizgen etekli basık kubbe: kesiti sekizgenden daireye döner
  { const n = S.cep ? 48 : 80, m = 16; ag(Y("icAmKubbe"), (i, j) => { const t = -(i / n) * P2, e = (j / m) * (Math.PI / 2), z = Math.PI / 4, f = ((((t + z / 2) % z) + z) % z) - z / 2, r0 = (IA - 0.12) / Math.cos(f), s = Math.min(1, (j / m) * 2.2), r = (r0 * (1 - s) + (IA - 0.12) * s) * Math.cos(e); return q3(r * Math.cos(t), r * Math.sin(t), H + KH * Math.sin(e)); }, n, m, B, (i, j) => { const t = -(i / n) * P2, e = (j / m) * (Math.PI / 2), z = Math.PI / 4, f = ((((t + z / 2) % z) + z) % z) - z / 2, s = Math.min(1, (j / m) * 2.2), r = ((1 / Math.cos(f)) * (1 - s) + s) * Math.cos(e) * 0.92; return [0.5 + 0.5 * r * Math.cos(t), 0.5 + 0.5 * r * Math.sin(t)]; }); }
  billurAvize(S, P(0, 0), G + 4.35, G + H + KH, 1.0);
  // Sandukalar: ortada Sultan Abdülmecid, ardında oğulları (diziliş tahmin)
  const V = (A, B0) => (x, y, h) => q3(A + y, B0 - x, h); kasa(S, "icAmHali", (x, y, h) => q3(x, y, h), -3.5, 1.35, -2.2, 2.2, 0, 0.14);
  for (const [A, b, L, e, h] of [[0.3, 0, 3.1, 1.25, 1.45], [-1.45, 1.05, 1.95, 0.85, 1.0], [-1.45, -1.1, 1.95, 0.85, 1.0], [-2.8, 0, 1.95, 0.85, 1.0]]) { const q = V(A, b); kasa(S, "icBlMermer", q, -L / 2 - 0.12, L / 2 + 0.12, -e / 2 - 0.12, e / 2 + 0.12, 0.14, 0.24); sandik(S, "icAmOrtu", q, { L, w: e, w1: e * 0.86, H: h, H1: h * 0.84, y: 0.24, kenar: "icBlAltin" }); }
  { const p = [[1.6, -2.35], [1.6, 0], [1.6, 2.35], [-1.0, 2.35], [-3.1, 2.35], [-3.75, 1.7], [-3.75, 0], [-3.75, -1.7], [-3.1, -2.35], [-1.0, -2.35]]; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; cubuk(S, "icBlKrom", q3(...a, 0), q3(...a, 1.12), 0.024, B, 8); cubuk(S, "icBlKrom", q3(...a, 1.12), q3(...b, 1.12), 0.018, B, 6); Y("icCamPano").dort(q3(...a, 0.1), q3(...b, 0.1), q3(...b, 1.05), q3(...a, 1.05), UV); }); }
}
export function amCanli(o, S, K, sahne) {
  const g = o.G, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; };
  return canliYap(S, K, sahne, amMalzeme(S.cep, "abd"), { at, spot: [1.6, -1.2, 7.2], hedef: [-0.8, 0.3, 0], guc: 10, isik: [["#fff0d8", [0, 0, 5.4], 9, 18], ["#ffe8c6", [3.2, 0, 2.6], 1.8, 9]], gun: ["icBlGun"], vitray: ["icAmVitray"], kam: [2.7, 0, 2.4], icerde: (x, y, h) => { const [a, b] = o.ab(x, y); return h > g - 0.4 && h < g + 10.6 && (o.uzak(a, b) < AB.IA + 0.05 || (Math.abs(b) < 0.76 && a > 0 && a < 5.8)); } });
}

/* ---------- Şehzadeler ---------- */
export function shIc(S, o) {
  const { IA, w, H, RK, KH } = SH, c = o.C, G = o.G, P = (a, b) => [c[0] - a, c[1] - b], q3 = (a, b, h) => [...P(a, b), G + h], Y = (a) => S.b(a), SIY = renk("#4a4b50");
  Y("icAmHali").duz(ccw(Array.from({ length: 8 }, (_, k) => P(...kos(IA, k)))), null, G, B); Y("icBlMermer").dort(q3(IA - 0.05, -0.6, 0.004), q3(SE.A2 - 2.9, -0.6, 0.004), q3(SE.A2 - 2.9, 0.6, 0.004), q3(IA - 0.05, 0.6, 0.004), UV);
  for (let k = 0; k < 8; k++) {
    const F = yuz(S, P(...kos(IA, k)), P(...kos(IA, k + 7)), G), kapi = !k, ac = kapi ? yayY(0, 1.24, 0.001, 2.5, 0.4) : [[-0.55, 0.42], [0.55, 0.42], [0.55, 2.29], [-0.55, 2.29]], ust = yayY(0, 1.18, 4.72, 2.66, 0.5);
    F.pano("icShDuvar", sekilN([[-w, 0], [w, 0], [w, H], [-w, H]], [ters(ac), ters(ust)]), 0); if (kapi) F.pano("icBlDuz", sekilN(ust), -0.05, renk("#b9b8b2")); else F.pano("icShCam", sekilN(ust), -0.3); sove(S, "icBlDuz", F, ust, 0, -0.32, AK);
    if (kapi) { sove(S, "icBlMermer", F, ac, 0, -1.6, B, ac.length - 1); cerceve(F, -0.86, 0.86, -0.14, 2.8, [[0, 0.14, 0.06]], "icBlMermer"); F.kutu("icBlAhsap", 0, 2.95, 0.03, 0.72, 0.46, 0.05, AHK); for (const s of [-1, 1]) Y("icShKanat").dort(F.V(s * 0.62, 0.02, 0), F.V(s * 0.72, 0.02, 0.56), F.V(s * 0.72, 2.1, 0.56), F.V(s * 0.62, 2.1, 0), UV); continue; }
    cerceve(F, -0.86, 0.86, 0.12, 2.57, [[0, 0.3, 0.035]], "icBlMermer", kar(B, 0.92)); sove(S, "icBlMermer", F, ac, 0.02, -0.3, kar(B, 0.93)); if (k % 3 === 1) { for (const s of [-1, 1]) F.dik("icShKanat", s > 0 ? 0.01 : -0.55, s > 0 ? 0.55 : -0.01, 0.42, 2.29, -0.1); } else { cam(S, F, 1.1, 0.42, 1.87); for (const s of [-1, 1]) Y("icShKanat").dort(F.V(s * 0.54, 0.44, -0.03), F.V(s * 0.5, 0.44, -0.27), F.V(s * 0.5, 2.27, -0.27), F.V(s * 0.54, 2.27, -0.03), UV); }
  }
  { const n = 64; ag(Y("icBlDuz"), (i, j) => { const t = (i / n) * P2, z = Math.PI / 4, f = ((((t + z / 2) % z) + z) % z) - z / 2, r = j ? RK : IA / Math.cos(f); return q3(r * Math.cos(t), r * Math.sin(t), H + j * 0.12); }, n, 1, renk("#8d8e92")); S.torna("icBlDuz", c, [[RK + 0.02, G + H + 0.1], [RK - 0.08, G + H + 0.13], [RK - 0.06, G + H + 0.22]], 64, SIY); icKubbe(S, "icShKubbe", c, G + H + 0.16, RK - 0.02, KH, B, S.cep ? 48 : 72, 14); }
  // Beş yeşil çuhalı sanduka (sağdan sola Murad, Mahmud, Abdullah, Hafsa, Hatice): dokuma örtüler ve üç beyaz kavuk fotoğraftan
  [[4.15, 1.3, 2.35, 1.3, 1.42, 1, "icShHaki"], [2.15, 1.5, 2.25, 1.22, 1.2, 1, "icShHaki"], [0.1, 1.55, 2.2, 1.18, 1.04, 1, "icShHaki"], [-1.75, 1.45, 1.95, 0.9, 1.06, 0, "icShKirmizi"], [-4.05, 1.3, 1.9, 1.02, 0.98, 0, "icShKirmizi"]].forEach(([b, A, L, e, H0, kv, ort], i) => { const V = (x, y, h) => q3(A - x - L / 2, b - y, h), dik = 0.56; sandik(S, "icShOrtu", V, { L, w: e, w1: e, H: H0, H1: H0, y: 0, dik });
    // Sim şeritler ve örtü
    const X0 = -L / 2 - 0.012, sek = [[-e / 2, 0], [-e * 0.52, H0 * dik], [0, H0], [e * 0.52, H0 * dik], [e / 2, 0]]; for (let k = 1; k < 5; k++) cubuk(S, "icShSim", V(X0, ...sek[k - 1]), V(X0, ...sek[k]), 0.016, B, 5);
    for (const s of [-1, 1]) { const x0 = -L / 2 + 0.05, x1 = L / 2 - 0.1, t = [0, H0 + 0.012], z = [s * e * 0.525, H0 * dik + 0.012], z2 = [s * e * 0.53, H0 * dik - 0.13], q = [V(x0, ...z2), V(x1, ...z2), V(x1, ...z), V(x0, ...z)], r = [V(x0, ...z), V(x1, ...z), V(x1, ...t), V(x0, ...t)], u = s < 0 ? [0, 0, 1, 0, 1, 0.12, 0, 0.12] : [0, 1, 1, 1, 1, 0.88, 0, 0.88], u2 = s < 0 ? [0, 0.12, 1, 0.12, 1, 0.5, 0, 0.5] : [0, 0.88, 1, 0.88, 1, 0.5, 0, 0.5], sr = (a) => (s > 0 ? [a[1], a[0], a[3], a[2]] : a), su = (a) => (s > 0 ? [a[2], a[3], a[0], a[1], a[6], a[7], a[4], a[5]] : a); S.b(ort).dort(...sr(q), su(u)); S.b(ort).dort(...sr(r), su(u2)); cubuk(S, "icShSim", V(x0, ...z2), V(x1, ...z2), 0.012, B, 4); }
    const z = X0 - 0.01, y0 = i === 2 ? 0.2 : 0.42, y1 = y0 + 0.3; Y("icShLevha").dort(V(z, 0.22, y0), V(z, -0.22, y0), V(z, -0.22, y1), V(z, 0.22, y1), [0, 1 - (i + 1) / 5, 1, 1 - (i + 1) / 5, 1, 1 - i / 5, 0, 1 - i / 5]);
    if (!kv) return; const m = V(-L / 2 + 0.16, 0, 0), h = G + H0 + (i === 1 ? 0.12 : 0.03), hb = i ? 0.78 : 0.86, k = hb / 0.72, N = 8, n = N * 10; S.torna("icShOrtu", m.slice(0, 2), [[0.095, G + H0 - 0.16], [0.085, h + 0.05]], 14);
    // Dikine yastıklı kavuk: altta halka, üstte boyun ve koyu başlık
    const PR = [[0.12, 0], [0.205, 0.008], [0.232, 0.04], [0.222, 0.075], [0.196, 0.09], [0.205, 0.13], [0.222, 0.28], [0.246, 0.46], [0.254, 0.56], [0.238, 0.64], [0.19, 0.685], [0.11, 0.7]]; ag(Y("icBlSarik"), (a, j) => { const t = (a / n) * P2, d = j > 4 && j < 11 ? 0.92 + 0.11 * Math.abs(Math.cos((t * N) / 2)) ** 7 : 1, r = PR[j][0] * d * k; return [m[0] + r * Math.cos(t), m[1] + r * Math.sin(t), h + PR[j][1] * k]; }, n, PR.length - 1, B);
    S.torna("icBlSarik", m.slice(0, 2), [[0.1 * k, h + 0.69 * k], [0.125 * k, h + 0.71 * k], [0.125 * k, h + 0.745 * k], [0.09 * k, h + 0.76 * k]], 20); S.torna("icShFes", m.slice(0, 2), [[0.075 * k, h + 0.75 * k], [0.078 * k, h + 0.81 * k], [0.06 * k, h + 0.845 * k], [0.004, h + 0.855 * k]], 16); });
  // Karşı pencerenin önünde koyu kaideli camekân
  { const V = (x, y, h) => q3(-4.25 + x, y, h); kasa(S, "icBlAhsap", V, -0.3, 0.3, -0.5, 0.5, 0, 0.98, renk("#1b1718")); kasa(S, "icShCamKutu", V, -0.28, 0.28, -0.48, 0.48, 0.98, 1.5); }
  // Kandil çubukları: kubbeden asılı sekizgen demir halka
  { const R = 3.3, y = 3.05, p = Array.from({ length: 8 }, (_, i) => [R * Math.cos(((i + 0.5) * P2) / 8), R * Math.sin(((i + 0.5) * P2) / 8)]); p.forEach((a, i) => { const b = p[(i + 1) % 8]; cubuk(S, "icBlDemir", q3(...a, y), q3(...b, y), 0.018, B, 6); cubuk(S, "icBlDemir", q3(...a, y), q3(a[0] * 0.75, a[1] * 0.75, H + 0.16 + KH * 0.68), 0.005, B, 3); for (const t of [0.2, 0.5, 0.8]) { const q = P(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t), h = G + y; cubuk(S, "icBlDemir", [...q, h], [...q, h - 0.24], 0.005, B, 3); S.torna("icBlDemir", q, [[0.09, h - 0.24], [0.095, h - 0.265], [0.07, h - 0.28]], 14); S.torna("icKristal", q, [[0.07, h - 0.27], [0.072, h - 0.36], [0.05, h - 0.44], [0.015, h - 0.5], [0.02, h - 0.53]], 12); } }); }
  // Krom ayaklar arasında iki sıra kırmızı şerit (üstündeki kurum adı yazılmadı)
  { const a = 2.4, p = [-4.4, -2.0, 1.26, 4.4]; p.forEach((b, i) => { if (i === 1 || i === 2) S.torna("icBlKrom", P(a, b), [[0.17, G], [0.17, G + 0.02], [0.05, G + 0.035], [0.026, G + 0.05], [0.026, G + 0.96], [0.032, G + 0.97], [0.03, G + 1.02], [0.005, G + 1.03]], 16); if (i) for (const h of [0.34, 0.86]) Y("icShSerit").dort(q3(a, p[i - 1], h), q3(a, b, h), q3(a, b, h + 0.055), q3(a, p[i - 1], h + 0.055), UV); }); }
}
export function shCanli(o, S, K, sahne) {
  const g = o.G, c = o.C, at = (a, b, h) => [c[0] - a, g + h, -(c[1] - b)];
  return gunlu(canliYap(S, K, sahne, amMalzeme(S.cep, "seh"), { at, spot: [1.6, -1.2, 8.4], hedef: [-1, 0.3, 0], guc: 10, isik: [["#f3f5f8", [0, 0, 5.6], 6, 18], ["#f1eee6", [3.2, 0, 2.6], 1.6, 9]], gun: ["icBlGun"], vitray: ["icShCam"], kam: [2.7, 0, 2.4], icerde: (x, y, h) => { const a = c[0] - x, b = c[1] - y; return h > g - 0.4 && h < g + 12.8 && (o.uzak(a, b) < SH.IA + 0.05 || (Math.abs(b) < 0.62 && a > 0 && a < SE.A2 - 3.0)); } }), K, at, { sahne, cevre: 0.62, leke: [yerLeke(3.3, 2.5, 0.7, 1.3, 0.5, { g: 0.6, h: 0.02 }), yerLeke(-0.6, -3.7, 0.7, 1.2, 0.5, { g: 0.5, h: 0.02 })] });
}
