// Rüstem Paşa Türbesi'nin içi: iki kat pencere, köşeleri dönen çini panolar, lacivert yazı kuşağı, kalem işi kubbe, iki sanduka
// Dayanak: Commons'taki üç serbest iç fotoğraf (Canercangul, CC BY-SA 4.0). Kubbe yüksekliği ve ikinci sandukanın yeri kestirmedir.
import { rpMalzeme, IA, HI, PEN } from "./rustem-doku.js";
import { UV, P2, kar, ters, kemerY, yayY, boru, izgara, sove, kasa, sandik, kavuk, canliYap, cubuk, yuz, sekilN, ag, renk, B, cokgen } from "./barok-ortak.js";
import { dortN } from "./bursa-ortak.js";

const MER = renk("#d9d8d4"), KY = 7.1, KH = 3.75; // kubbe eteği, kubbe yüksekliği
export const SD = [{ a: -0.42, b: 0.42, L: 2.95, w: 1.42 }, { a: 0.72, b: -0.72, L: 1.9, w: 0.72 }]; // sandukalar: eksen kapıyla 45°, baş güneybatıda

export function rpIc(S, o) {
  const { P, G, AP } = o, cep = !!S.cep, IV = cokgen(8, IA), D45 = Math.SQRT1_2, I = (a, b, h) => [...P(a, b), G + h], T = [];
  S.b("icRpHali").duz(IV.map((q) => P(...q)), null, G + 0.004, B, 2);
  for (let i = 0; i < 8; i++) {
    const a = IV[(i + 1) % 8], b = IV[i], F = yuz(S, P(...a), P(...b), G), kapi = i === 0, d = 0.56; // F içeriye bakar; i. yüzün yönü i*45°
    const W = PEN.w / 2, y0 = PEN.y, y1 = y0 + PEN.h, dl = ters(dortN(-W, W, y0, y1)), KP = yayY(0, 1.36, 0, 2.55, 0.24);
    // Alt kat: köşeyi dönen panonun iki yarısı
    for (const s of [-1, 1]) F.dik("icRpAlt", s < 0 ? -HI : HI - 0.64, s < 0 ? -HI + 0.64 : HI, 0, 2.9, 0, s < 0 ? [0.5, 0, 1, 1] : [0, 0, 0.5, 1]);
    if (!kapi) { // pencere: mermer çerçeve, oymalı kanatlar, lokma parmaklık, gün ışığı
      F.sek("icRpMermer", sekilN(dortN(-0.875, 0.875, 0, 2.9), [dl]), -0.03, 0.07, MER, 0.5); for (const [e, z] of [[0.05, 0.075], [0.13, 0.055]]) boru(S, "icRpMermer", F, dortN(-W - e, W + e, y0 - e, y1 + e), z, 0.022, MER, true, 5); sove(S, "icRpMermer", F, dortN(-W, W, y0, y1), 0.03, -d, kar(MER, 0.94)); F.kutu("icRpMermer", 0, y0 - 0.06, 0.07, 1.62, 0.06, 0.12, MER);
      F.dik("icRpGun", -W, W, y0, y1, -d + 0.01); izgara(S, F, 0, 2 * W, y0, PEN.h, -d + 0.08, 7, 12, renk("#3a3f42"), "icRpDemir", 0.013); for (const x of [-W + 0.05, 0, W - 0.05]) F.kutu("icRpDemir", x, y0, -d + 0.15, 0.055, PEN.h, 0.05); for (const y of [y0, y0 + 0.78, y1 - 0.05]) F.kutu("icRpDemir", 0, y, -d + 0.15, 2 * W, 0.05, 0.05);
      for (const s of [-1, 1]) { const x = s * (W - 0.03); S.b("icRpKapak").dort(F.V(x, y0 + 0.02, 0.0), F.V(x, y0 + 0.02, -0.38), F.V(x, y1 - 0.03, -0.38), F.V(x, y1 - 0.03, 0.0), UV, B); }
      F.dik("icRpSerit", -HI, HI, 2.9, 3.05, 0.004, [0, 0, 2.4, 1]); const j = (i + 6) % 7 === 6 ? 0 : i - 1, k = i - 1; void j; F.dik("icRpKusak", -HI, HI, 3.05, 3.85, 0.002, [0.004, 1 - (k + 1) / 7 + 0.002, 0.996, 1 - k / 7 - 0.002]); F.dik("icRpSerit", -HI, HI, 3.85, 4.0, 0.004, [0, 0, 2.4, 1]);
    } else { // kapı: yazı kuşağını kesen mermer kemerli niş, koyu ahşap kanatlar
      const N = kemerY(0, 1.62, 0, 3.75, 0.5, 18), dis = [[-0.875, 0], [-0.81, 0]]; void dis; F.sek("icRpMermer", sekilN([[-0.99, 0], ...ters(N), [0.99, 0], [0.99, 3.86], [-0.99, 3.86]]), -0.02, 0.07, MER, 0.5); boru(S, "icRpMermer", F, N, 0.05, 0.03, MER, false, 5); sove(S, "icRpMermer", F, N, 0.04, -0.3, kar(MER, 0.92), N.length - 1); F.sek("icRpMermer", sekilN([[-0.81, 0], ...ters(KP), [0.81, 0], ...N.slice(1, -1)]), -0.34, 0.04, kar(MER, 0.86), 0.5); boru(S, "icRpKoyu", F, yayY(0, 1.4, 2.0, 0.62, 0.24).slice(1, -1), -0.29, 0.03, renk("#a5705f"), false, 5);
      { const L = [], n = 5; for (let q = 0; q <= n * 6; q++) { const t = q / (n * 6), x = -0.68 + 1.36 * t; L.push([x, 2.68 + 0.26 * Math.sin(t * Math.PI) - 0.06 * Math.abs(Math.sin(t * n * Math.PI))]); } F.sek("icRpMermer", sekilN([[-0.68, 2.6], [0.68, 2.6], ...ters(L)]), -0.32, 0.03, renk("#a87a68"), 0.5); }
      sove(S, "icRpMermer", F, KP, -0.3, IA - AP - 0.02, kar(MER, 0.9), KP.length - 1); S.b("icRpMermer").dort(I(AP, -0.68, 0.006), I(AP, 0.68, 0.006), I(IA - 0.3, 0.68, 0.006), I(IA - 0.3, -0.68, 0.006), UV, MER);
      for (const s of [-1, 1]) { const x = s * 0.655; for (const e of [0, 0.045]) S.b("icRpKapak").dort(F.V(x - s * e, 0.02, -0.34), F.V(x - s * e, 0.02, -0.96), F.V(x - s * e, 2.16, -0.96), F.V(x - s * e, 2.16, -0.34), UV, renk("#7c6a64")); S.b("icRpKoyu").dort(F.V(x, 0.02, -0.34), F.V(x - s * 0.045, 0.02, -0.34), F.V(x - s * 0.045, 2.16, -0.34), F.V(x, 2.16, -0.34), UV); }
      for (const s of [-1, 1]) { const q = s < 0 ? [-HI, -0.99] : [0.99, HI]; F.dik("icRpSerit", ...q, 2.9, 3.05, 0.004, [0, 0, 0.42, 1]); F.dik("icRpAlt", ...q, 3.05, 3.85, 0.002, s < 0 ? [0.5, 0.62, 0.9, 0.9] : [0.1, 0.62, 0.5, 0.9]); } F.dik("icRpSerit", -HI, HI, 3.85, 4.0, 0.045, [0, 0, 2.4, 1]); F.dik("icRpMermer", -0.99, 0.99, 3.8, 3.86, 0.05); S.b("icRpSerit").dort(F.V(-HI, 4, 0), F.V(HI, 4, 0), F.V(HI, 4, 0.045), F.V(-HI, 4, 0.045), UV);
    }
    // Üst kat: çini yüz, sivri kemerli pencere, yelpaze başlı koyu doğrama
    const U = kemerY(0, PEN.uw, PEN.uy, PEN.uh, 0.61, 14), hw = PEN.uw / 2, ys = PEN.uy + PEN.uh - 0.62; F.pano("icRpUst", sekilN(dortN(-HI, HI, 4, KY), [ters(U)]), 0); sove(S, "icRpMermer", F, U, 0, -0.62, renk("#e8e6dd")); F.pano("icRpGun", sekilN(dortN(-hw, hw, PEN.uy, ys)), -0.6); F.pano("icRpGun2", sekilN(U), -0.62);
    { const z = -0.42, c = (x0, h0, x1, h1, q = 0.026) => cubuk(S, "icRpDemir", F.V(x0, h0, z), F.V(x1, h1, z), q, B, 4), e = 0.24; boru(S, "icRpDemir", F, U, z, 0.034, B, true, 4); c(-hw, ys, hw, ys); c(-e, PEN.uy, -e, ys); c(e, PEN.uy, e, ys); for (const h of [PEN.uy + 0.26, ys - 0.24]) c(-hw, h, hw, h); for (const x of [-0.6, 0, 0.6]) c(0, ys, x * 0.62, ys + (x ? 0.4 : 0.58), 0.022); if (!cep) for (const s of [0]) for (let q = 0; q < 3; q++) { const h = PEN.uy + 0.42 + q * 0.27, L = Array.from({ length: 16 }, (_, t) => [s + 0.12 * Math.cos((t / 16) * P2), h + 0.12 * Math.sin((t / 16) * P2)]); boru(S, "icRpDemir", F, L, -0.58, 0.006, renk("#8aa0aa"), true, 3); } }
  }
  // Kubbe: sekizgen etekten daireye geçer
  { const n = 128, m = 22, R = (t) => { const q = ((t % (P2 / 8)) + P2 / 8) % (P2 / 8), s = q > P2 / 16 ? q - P2 / 8 : q; return (IA + 0.004) / Math.cos(s); }; ag(S.b("icRpKubbe"), (i, j) => { const t = -(i / n) * P2, e = (j / m) * 1.5708, f = Math.max(0, 1 - e / 0.55) ** 1.5, r = (R(t) * f + IA * 1.012 * (1 - f)) * Math.max(0.0005, Math.cos(e)); return I(r * Math.cos(t), r * Math.sin(t), KY + KH * Math.sin(e)); }, n, m, B, (i, j) => [(i / n) * 8 + 0.5, j / m]); }
  sandukalar(); avize(); void T; void D45;

  function sandukalar() {
    SD.forEach((s, i) => {
      const V = (x, y, h) => I(s.a + (x - y) * D45, s.b + (x + y) * D45, h), L = s.L - 0.35, w = s.w - 0.4; // x baştan (güneybatı) ayağa
      if (!i) { kasa(S, "icRpHali", V, -s.L / 2 - 0.1, s.L / 2 + 0.1, -s.w / 2 - 0.1, s.w / 2 + 0.1, 0, 0.13, B); const y = 0.13; S.b("icRpOrtu").dort(V(-L / 2, -w / 2, y), V(L / 2, -w / 2, y), V(L / 2, w / 2, y), V(-L / 2, w / 2, y), UV); sandik(S, "icRpOrtu", V, { L, w, w1: w * 0.86, H: 1.42, H1: 1.02, y, dik: 0.5, r: B, kenar: "icRpSirma" }); const t = V(-L / 2 + 0.16, 0, 0).slice(0, 2), h = G + y + 1.4; S.torna("icRpOrtu2", t, [[0.13, h - 0.08], [0.1, h + 0.05], [0.1, h + 0.12]], 14, renk("#7fa896")); { const n = cep ? 40 : 64, m = 16; ag(S.b("icBlSarik"), (a, j) => { const e = j / m, th = (a / n) * P2, dl = 1 - 0.1 * Math.abs(Math.cos(th * 4)) ** 6, r = (e < 0.07 ? 0.15 + e * 1.6 : e > 0.93 ? 0.215 - (e - 0.93) * 2.3 : 0.185 + 0.045 * Math.sin((e - 0.07) * 2.6)) * dl; return [t[0] + r * Math.cos(th), t[1] + r * Math.sin(th), h + 0.1 + e * 0.6]; }, n, m, B, (a, j) => [a / 10, j / 5]); S.torna("icBlSarik", t, [[0.15, h + 0.08], [0.225, h + 0.11], [0.235, h + 0.15], [0.21, h + 0.19]], 24); S.torna("icBlFes", t, [[0.09, h + 0.66], [0.07, h + 0.74], [0.06, h + 0.8], [0.03, h + 0.84], [0.003, h + 0.85]], 16); }
        // Koyu ahşap korkuluk: dik çıtalar, köşelerde uzun dikmeler
        const K = [[-s.L / 2, -s.w / 2], [s.L / 2, -s.w / 2], [s.L / 2, s.w / 2], [-s.L / 2, s.w / 2]], kir = renk("#8a7a70"); K.forEach((p, k) => { const q = K[(k + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), dd = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], a = V(p[0], p[1], 0), b = V(q[0], q[1], 0), dv = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; S.kutu("icRpKoyu", c, dv, G + 0.13, l, 0.07, 0.1, kir); S.kutu("icRpKoyu", c, dv, G + 0.67, l, 0.085, 0.085, kir); const n = Math.round(l / 0.105); for (let e = 1; e < n; e++) S.kutu("icRpKoyu", V(p[0] + (dd[0] * l * e) / n, p[1] + (dd[1] * l * e) / n, 0).slice(0, 2), dv, G + 0.22, 0.035, 0.03, 0.46, kir); S.kutu("icRpKoyu", a.slice(0, 2), dv, G + 0.1, 0.085, 0.085, 1.32, kir); });
      } else { kasa(S, "icRpHali", V, -s.L / 2, s.L / 2, -s.w / 2, s.w / 2, 0, 0.1, B); sandik(S, "icRpOrtu2", V, { L, w: s.w - 0.14, H: 0.86, H1: 0.68, y: 0.1, dik: 0.5, r: B, kenar: "icRpSirma" }); }
    });
  }
  function avize() { // dilimli demir halka, armut biçimli camlar
    const c = P(0, 0), z = G + 3.02, n = 8, q = (t, r, h) => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z + h]; cubuk(S, "icRpDemir", [...c, G + KY + KH], [...c, z + 0.95], 0.008, B, 4); S.torna("icRpDemir", c, [[0.02, z + 1.02], [0.09, z + 0.94], [0.1, z + 0.88], [0.03, z + 0.84]], 12); for (let i = 0; i < 4; i++) cubuk(S, "icRpDemir", [...c, z + 0.88], q((i / 4) * P2, 0.6, 0.04), 0.009, B, 4);
    for (let i = 0; i < n; i++) { const t = (i / n) * P2, L = Array.from({ length: 9 }, (_, k) => { const e = -1 + k / 4, a = e * Math.PI / n, r = 0.54 + 0.25 * Math.sqrt(Math.max(0, 1 - e * e)); return [r * Math.cos(a), r * Math.sin(a)]; }); for (let k = 1; k < 9; k++) { const f = ([a, b], h) => { const X = a * Math.cos(t) - b * Math.sin(t), Yy = a * Math.sin(t) + b * Math.cos(t); return [c[0] + X, c[1] + Yy, z + h]; }; for (const h of [0, 0.07]) cubuk(S, "icRpDemir", f(L[k - 1], h), f(L[k], h), 0.012, B, 4); S.b("icRpDemir").dort(f(L[k - 1], 0), f(L[k], 0), f(L[k], 0.07), f(L[k - 1], 0.07), UV); } cubuk(S, "icRpDemir", q(t, 0.12, 0.03), q(t, 0.56, 0.03), 0.01, B, 4); const p = q(t, 0.68, 0).slice(0, 2); S.torna("icRpDemir", p, [[0.015, z], [0.03, z - 0.06], [0.055, z - 0.1], [0.06, z - 0.14]], 10); S.torna("icKristal", p, [[0.055, z - 0.13], [0.075, z - 0.17], [0.07, z - 0.28], [0.045, z - 0.36], [0.02, z - 0.39], [0.028, z - 0.42], [0.004, z - 0.45]], 14); S.torna("icAlev", p, [[0.02, z - 0.16], [0.028, z - 0.21], [0.004, z - 0.27]], 8); } S.torna("icRpDemir", c, [[0.13, z], [0.13, z + 0.06]], 16);
    // Duvardan duvara uzanan ince demir gergiler
    for (const [a, b] of [[IA, HI], [HI, IA]]) cubuk(S, "icRpDemir", I(-a, -b, 3.98), I(a, b, 3.98), 0.008, B, 4);
  }
}
export function rpCanli(o, S, K, sahne) {
  const M = rpMalzeme(S.cep), g = o.G, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; };
  return canliYap(S, K, sahne, M, { at, spot: [1.7, -2.4, 6.2], hedef: [-0.7, 0.8, 0], guc: 30, isik: [["#f4f3ec", [0, 0, 4.9], 11, 13], ["#eef4fa", [1.6, -2.2, 2.3], 3.6, 8], ["#fff0dc", [-1.8, 2.0, 2.3], 3.6, 8]], gun: ["icRpGun"], bas: [["icRpGun2", 0.95]], kam: [1.9, 0.6, 2.3], icerde: (x, y, h) => { const [a, b] = o.ab(x, y); return h > g - 0.3 && h < g + KY + KH && (Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * Math.SQRT1_2) < IA + 0.02 || (a > 0 && a < o.AP - 0.1 && Math.abs(b) < 0.68)); } });
}
void kavuk;
