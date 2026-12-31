// II. Bayezid Türbesi'nin içi: somaki taklidi alt duvar, gri kalemişi, köşelerde boyalı çift sütunlar, Esmâ-i hüsnâ halkası, kubbe, tek sanduka, billur avize.
// Düzen, renk ve okunabilen yazılar Commons'taki serbest fotoğraflardan; ölçüler fotoğraf oranından kestirildi.
import { icKubbe } from "./bursa-ortak.js";
import { ccw } from "./yapi.js";
import { byMalzeme, BY, OV } from "./ii-bayezid-doku.js";
import { P2, UV, kar, ters, yayY, cerceve, boru, izgara, sove, kavuk, kasa, canliYap, billurAvize, cubuk, yuz, sekilN, ag, renk, B } from "./barok-ortak.js";

const { IA, w, h0: H0, h1: H1, hv, RK } = BY, K8 = Math.cos(Math.PI / 8), KREM = renk("#d8cdaa"), GRI = renk("#4a4a4e"), AK = renk("#e6e2d6"), HK = 0.56, KH = 3.95;
export function byIc(S, o) {
  const { P, G, u } = o, C = o.C, q3 = (a, b, h) => [...P(a, b), G + h], Y = (a) => S.b(a), kos = (q, k) => { const t = ((k + 0.5) * Math.PI) / 4; return [(q / K8) * Math.cos(t), (q / K8) * Math.sin(t)]; }, yuzK = (q, k) => yuz(S, P(...kos(q, k)), P(...kos(q, k + 7)), G);
  const etiket = (F, x, y, W, H, [i, j, a, b], z = 0.02) => F.dik("icByOval", x - W / 2, x + W / 2, y - H / 2, y + H / 2, z, [i / 4, 1 - (j + b) / 4, (i + a) / 4, 1 - j / 4]);
  Y("icByHali").duz(ccw(Array.from({ length: 8 }, (_, k) => P(...kos(IA, k)))), null, G, B); Y("icBlMermer").dort(q3(IA - 0.05, -0.68, 0.004), q3(6.5, -0.68, 0.004), q3(6.5, 0.68, 0.004), q3(IA - 0.05, 0.68, 0.004), UV);
  for (let k = 0; k < 8; k++) {
    const F = yuzK(IA, k), kapi = !k, acik = kapi ? yayY(0, 1.36, 0.001, 2.35, 0.42) : [[-0.51, 0.63], [0.51, 0.63], [0.51, 2.54], [-0.51, 2.54]], ust = yayY(0, 1.0, 4.8, 1.6, 0.5);
    F.yuzey("icBlDuz", sekilN([[-w, 0], [w, 0], [w, 3.15], [-w, 3.15]], [ters(acik)]), 0, 1, KREM); // krem çerçeve zemini
    const pan = (ad, x0, x1, y0, y1) => { F.dik(ad, x0, x1, y0, y1, 0.012, [x0 / 1.4 + k * 0.3, y0 / 1.4, x1 / 1.4 + k * 0.3, y1 / 1.4]); }, ek = kapi ? 0.98 : 0.86;
    for (const s of [-1, 1]) { const p = (ad, a, b, y0, y1) => (s > 0 ? pan(ad, a, b, y0, y1) : pan(ad, -b, -a, y0, y1)); p("icBySomaki", ek, 1.72, 0.4, 3.06); p("icByKizil", 1.8, 2.08, 0.4, 3.06); } if (!kapi) F.dik("icBySomaki", -0.72, 0.72, 0.36, 0.42, 0.012, [0, 0, 1, 0.05]); else pan("icBySomaki", -0.9, 0.9, 2.76, 3.06); for (const s of kapi ? [-1, 1] : [0]) { const x = s * (w + 0.93) / 2, e = s ? w - 0.93 : 2 * w; F.kutu("icBlDuz", x, 0, 0.02, e, 0.09, 0.05, KREM); F.kutu("icBlDuz", x, 0.09, 0.015, e, 0.25, 0.04, renk("#3d4145")); }
    // Gri konsollu korniş
    F.kutu("icBlDuz", 0, 3.12, 0.02, 2 * w, 0.05, 0.07, GRI); F.kutu("icBlDuz", 0, 3.17, 0.03, 2 * w, 0.18, 0.05, AK); F.kutu("icBlDuz", 0, 3.35, 0.06, 2 * w, 0.045, 0.14, GRI); F.kutu("icBlDuz", 0, 3.395, 0.08, 2 * w, 0.06, 0.18, AK); for (let i = 0; i < 12; i++) { const x = -w + ((i + 0.5) * 2 * w) / 12; F.kutu("icBlDuz", x, 3.18, 0.075, 0.13, 0.17, 0.09, i % 2 ? renk("#8f8e8a") : renk("#6a6a6c")); }
    // Kalemişi duvar ve kubbeye geçiş
    F.pano("icByDuvar", sekilN([[-w, H0], [w, H0], [w, hv], [-w, hv]], [ters(ust)]), 0, B, [1, (hv - H0) / (H1 - H0)]);
    { const t0 = (k * Math.PI) / 4, n = 14, m = 8; ag(Y("icByDuvar"), (i, j) => { const f = (0.5 - i / n) * (Math.PI / 4), g = j / m, q = (IA / Math.cos(f)) * (1 - g ** 1.7) + RK * g ** 1.7; return q3(q * Math.cos(t0 + f), q * Math.sin(t0 + f), hv + (H1 - hv) * g); }, n, m, B, (i, j) => [0.5 - Math.tan((0.5 - i / n) * (Math.PI / 4)) / (2 * Math.tan(Math.PI / 8)), (hv - H0 + ((H1 - hv) * j) / m) / (H1 - H0)]); }
    // Renkli camlı üst pencere
    F.pano("icByVitray", sekilN(ust), -0.32); sove(S, "icBlDuz", F, ust, 0, -0.32, AK); boru(S, "icBlDuz", F, ust, 0.01, 0.03, AK, true, 5);
    if (kapi) { // mermer söveli giriş
      const E = yayY(0, 1.86, 0, 2.62, 0.42); F.sek("icBlMermer", sekilN(E, [ters(acik)]), 0, 0.06); boru(S, "icBlMermer", F, E, 0.06, 0.035, B); sove(S, "icBlMermer", F, acik, 0.06, -1.3, kar(B, 0.92), acik.length - 1); etiket(F, 0, 4.1, 1.95, 0.98, OV.kapi); etiket(F, -1.08, 4.98, 0.78, 0.78, OV.sol, 0.012); etiket(F, 1.08, 4.98, 0.78, 0.78, OV.sag, 0.012); etiket(F, 1.36, 2.05, 1.16, 0.58, OV.hannan, 0.03); etiket(F, -1.36, 2.05, 1.16, 0.58, OV.hannan, 0.03);
    } else {
      etiket(F, 0, 4.02, 1.22, 1.22, k % 2 ? OV.manzara : OV.manzara2); for (const [d, e, z] of [[0, 0.1, 0.05], [0.1, 0.07, 0.09], [0.17, 0.06, 0.05]]) cerceve(F, -0.51 - d - e, 0.51 + d + e, 0.63 - d - e, 2.54 + d + e, [[0, e, z]], "icBlMermer"); sove(S, "icBlMermer", F, acik, 0.02, -0.5, kar(B, 0.93));
      F.dik("icBlGun", -0.51, 0.51, 0.63, 2.54, -0.5); for (const x of [-0.475, 0, 0.475]) F.kutu("icBlAhsap", x, 0.63, -0.36, 0.075, 1.91, 0.06, renk("#7a2f22")); for (const y of [0.63, 1.86, 2.465]) F.kutu("icBlAhsap", 0, y, -0.36, 1.02, 0.075, 0.06, renk("#7a2f22")); izgara(S, F, 0, 1.02, 0.63, 1.91, -0.45, 5, 9, B, "icBlDemir", 0.011);
    }
    // Köşe madalyonu: Allah lafzı kıble yönünün sağında başlar, saat yönünün tersine sürer
    { const t = ((k + 0.5) * Math.PI) / 4, y = 7.22, q = 5.17, s = 0.34, d = 0.1, V = (e, h) => { const a = t - (e * s) / q, g = Math.max(0, (y + h * s - hv) / (H1 - hv)) ** 1.7, r = (IA / Math.cos(Math.PI / 8 - Math.abs(a - t))) * (1 - g) + RK * g - d * 0.5; return q3(r * Math.cos(a), r * Math.sin(a), y + h * s); }, [i, j] = OV.ad((k + 5) % 8); ag(Y("icByOval"), (a, b) => V(-1.2 + a * 0.6, -1 + b * 0.5), 4, 4, B, (a, b) => [(i + a / 4) / 4, 1 - (j + 1 - b / 4) / 4]); }
  }
  // Esmâ halkası ve kubbe
  { const T = (t, q, h) => q3(q * Math.cos(t), q * Math.sin(t), h), M = 4; S.torna("icBlDuz", C, [[RK + 0.04, G + H1 - 0.03], [RK - 0.1, G + H1 - 0.02], [RK - 0.1, G + H1 + 0.02], [RK - 0.02, G + H1 + 0.03]], 64, GRI); for (let i = 0; i < 32; i++) { const c = i % 8, r = (i / 8) | 0; ag(Y("icByHalka"), (a, b) => T(((i + 1 - a / M) / 32) * P2, RK - 0.02 - b * 0.03, H1 + b * HK), M, 1, B, (a, b) => [(c + a / M) / 8, 1 - (r + 1 - b) / 4]); }
    S.torna("icBlDuz", C, [[RK - 0.04, G + H1 + HK], [RK - 0.16, G + H1 + HK + 0.02], [RK - 0.16, G + H1 + HK + 0.07], [RK - 0.06, G + H1 + HK + 0.08]], 64, AK); icKubbe(S, "icByKubbe", C, G + H1 + HK + 0.06, RK - 0.06, KH, B, S.cep ? 48 : 72, 14); }
  // Sanduka: başı güneybatıda, kıbleye dönük yatışa göre
  const V = (x, y, h) => q3(y - 0.1, -x, h), L = 3.95, W = 1.4, W1 = 1.4; kasa(S, "icBlMermer", V, -2.65, 2.48, -1.18, 1.18, 0, 0.1); kasa(S, "icByHali", V, -2.55, 2.38, -1.1, 1.1, 0.1, 0.11);
  { // iki yanı eğik sırtlı; baş ucu yüksek
    const x0 = -L / 2 + 0.03, x1 = L / 2 + 0.03, s0 = 1.86, s1 = 1.64, e0 = 1.33, e1 = 1.2, y0 = 0.11, k = 0.336; for (const s of [-1, 1]) { const y = (s * W) / 2, d = (a, b, c, d2, u) => Y("icByOrtu").dort(...(s < 0 ? [a, b, c, d2] : [b, a, d2, c]), s < 0 ? u : [u[2], u[1], u[0], u[1], u[0], u[5], u[2], u[5]], B); d(V(x0, y, y0), V(x1, y, y0), V(x1, y, e1), V(x0, y, e0), [0, 0, 1, 0, 1, k, 0, k]); d(V(x0, y, e0), V(x1, y, e1), V(x1, 0, s1), V(x0, 0, s0), [0, k, 1, k, 1, 1, 0, 1]); }
    for (const [x, e, t, s] of [[x1, e1, s1, 1], [x0, e0, s0, -1]]) { const u = (y, h) => [0.5 + (s * y) / W * 0.98, h > e - 0.01 ? 1 - ((t - h) / (t - e)) * (210 / 384) : ((h - y0) / (e - y0)) * (174 / 384)], q = [[-s * W / 2, y0], [s * W / 2, y0], [s * W / 2, e], [-s * W / 2, e]]; Y("icByOrtuUc").dort(...q.map(([a, h]) => V(x, a, h)), q.flatMap(([a, h]) => u(a, h)), B); Y("icByOrtuUc").dort(V(x, q[3][0], e), V(x, q[2][0], e), V(x, 0, t), V(x, 0, t), [...u(q[3][0], e), ...u(q[2][0], e), ...u(0, t), ...u(0, t)], B); for (const a of [-1, 1]) cubuk(S, "icBlDuz", V(x, (a * W) / 2, e), V(x, 0, t), 0.018, renk("#1c1912"), 6); }
    const c = V(x0 + 0.3, 0, 0); kavuk(S, c.slice(0, 2), G + 1.87, 1.02, "icBlSarik", "icBlFes"); S.torna("icBlDuz", c.slice(0, 2), [[0.16, G + 1.7], [0.15, G + 1.86], [0.1, G + 1.88]], 16, renk("#1c1a18")); }
  { // sedef kakmalı alçak parmaklık: benekli açık küpeşte, boncuk dizili çıtalar
    const X0 = -2.5, X1 = 2.32, Q = 1.06, KP = renk("#b9ad84"), p = [[X0, -Q], [X1, -Q], [X1, Q], [X0, Q]]; p.forEach((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], T = (s, h) => V(a[0] + d[0] * s, a[1] + d[1] * s, h), m = T(l / 2, 0).slice(0, 2), v0 = T(0, 0), v1 = T(1, 0), ek = [v1[0] - v0[0], v1[1] - v0[1]], n = Math.round(l / 0.085);
      S.kutu("icBlMermer", m, ek, G + 0.95, l + 0.1, 0.12, 0.05, KP); S.kutu("icBlMermer", m, ek, G + 0.2, l, 0.07, 0.05, KP); S.kutu("icBlSedef", m, ek, G + 0.11, l, 0.09, 0.09, renk("#8d6b52")); const c = T(0, 0).slice(0, 2); S.kutu("icBlMermer", c, ek, G + 0.11, 0.1, 0.1, 1.0, KP); S.kutu("icBlMermer", c, ek, G + 1.11, 0.07, 0.07, 0.04, KP);
      for (let k = 1; k < n; k++) { const q = T((k * l) / n, 0).slice(0, 2), t = k % 2; S.kutu("icBlSedef", q, ek, G + 0.25, t ? 0.05 : 0.032, t ? 0.03 : 0.02, 0.7, t ? renk("#7a4c33") : renk("#c0a468")); if (t && !S.cep) for (let j = 0; j < 6; j++) S.kutu("icBlDuz", q, ek, G + 0.31 + j * 0.108, 0.02, 0.042, 0.026, renk("#ded3b8")); } }); }
  // Cam ve krom korkuluk: göz hizasını aşan yükseklikte
  { const X = 2.95, Z = 1.92, HC = 2.0, p = [[-X, -Z], [0, -Z], [X, -Z], [X, 0], [X, Z], [0, Z], [-X, Z], [-X, 0]]; p.forEach((a, i) => { const b = p[(i + 1) % 8]; cubuk(S, "icBlKrom", V(...a, 0), V(...a, HC), 0.024, B, 8); cubuk(S, "icBlKrom", V(...a, HC), V(...b, HC), 0.022, B, 8); Y("icCamPano").dort(V(...a, 0.12), V(...b, 0.12), V(...b, HC - 0.09), V(...a, HC - 0.09), UV); S.torna("icBlKrom", V(...a, 0), [[0.07, G + 0.001], [0.07, G + 0.02], [0.024, G + 0.03]], 12); }); }
  billurAvize(S, P(-0.1, 0), G + 3.75, G + H1 + HK + KH, 1.05);
  // Ayaklı tanıtma levhası (metni okunaksız; satırlar çizgiyle)
  { const c = P(3.7, 2.75), F = yuz(S, P(8.5, -2.95), P(7.9, -2.45), G); for (const x of [-0.26, 0.26]) cubuk(S, "icBlAhsap", F.V(x, 0, 0.12), F.V(x * 0.7, 1.75, 0), 0.02, renk("#5a3a22")); cubuk(S, "icBlAhsap", F.V(0, 0, -0.4), F.V(0, 1.6, 0), 0.02, renk("#5a3a22")); F.kutu("icBlAltin", 0, 0.75, 0.09, 0.66, 0.9, 0.03); F.kutu("icBlDuz", 0, 0.8, 0.095, 0.56, 0.8, 0.035, renk("#ece7d8")); for (let i = 0; i < 11; i++) F.kutu("icBlDuz", 0, 0.88 + i * 0.058, 0.1, 0.44 - (i % 4 === 0 ? 0.12 : 0), 0.012, 0.03, GRI); }
}
export function byCanli(o, S, K, sahne) {
  const M = byMalzeme(S.cep), g = o.G, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; };
  return canliYap(S, K, sahne, M, { at, spot: [1.4, -1.3, 8.4], hedef: [-0.3, 0.3, 0], guc: 11, isik: [["#fff0d8", [0, 0, 5.0], 8.5, 18], ["#ffe8c6", [3.2, 0, 2.6], 1.8, 9], ["#fff4e2", [-2.8, 0, 6.4], 3, 12]], gun: ["icBlGun"], vitray: ["icByVitray"], kam: [2.6, 0, 2.2], icerde: (x, y, h) => { const [a, b] = o.ab(x, y); return h > g - 0.4 && h < g + 12.6 && (o.uzak(a, b) < IA + 0.05 || (Math.abs(b) < 0.7 && a > 0 && a < 6.45)); } });
}
