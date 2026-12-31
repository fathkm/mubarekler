// Nakşidil Vâlide Sultan Türbesi, iç: mermer alt duvar, derin pencere nişleri, oval üst pencereler, gri kalem işi, sedef kakmalı parmaklıklar içinde on beş sanduka, halka avize.
// Düzen pencereden çekilmiş iki serbest fotoğraftan; giriş yanındaki duvarların üst katı ve arkadaki küçük sandukaların yeri kestirmedir. Hangi sandukanın kime ait olduğu görülmediği için ad yazılmadı.
import * as THREE from "three";
import { ccw } from "./yapi.js";
import { icKubbe } from "./bursa-ortak.js";
import { nvMalzeme } from "./naksidil-doku.js";
import { N, AP, IA, FL, GRI, CEV, CEV2 } from "./naksidil.js";
import { P2, UV, kar, ters, yayY, cokgen, boru, kasa, sandik, canliYap, cubuk, yuz, sekilN, ag, renk, B } from "./barok-ortak.js";

// a, b, parmaklık boyu ve eni, örtü, sandukanın yükseklik çarpanı, fes
export const SAND = [[2.3, -1.72, 2.5, 1.3, "Gri", 1, 0], [2.3, 0.92, 2.5, 1.3, "Yesil", 1, 0], [1.9, 3.1, 2.4, 1.2, "Laci", 1, 0], [1.8, -3.75, 2.2, 1.1, "Gri", 0.85, 0], [-0.85, -1.72, 2.6, 1.35, "Yesil", 1.12, 0], [-0.85, 0.92, 2.5, 1.3, "Yesil", 1, 0], [-0.95, 3.15, 2.3, 1.2, "Laci", 0.95, 0], [-0.9, -3.8, 2.3, 1.15, "Yesil", 0.95, 0], [-3.6, -2.35, 2.1, 1.05, "Yesil", 0.85, 1], [-3.75, -0.85, 1.9, 0.95, "Bej", 0.8, 0], [-3.75, 0.65, 1.9, 0.95, "Gri", 0.8, 1], [-3.55, 2.3, 2.0, 1.0, "Yesil", 0.85, 0], [0.5, -5.15, 1.6, 0.75, "Gri", 0.7, 0], [0.4, 4.75, 1.6, 0.8, "Yesil", 0.7, 0], [-2.7, 4.05, 1.5, 0.75, "Gri", 0.65, 0]];
const T1 = P2 / 14, KY = 4.45, UY = 8.35, PW = [1.4, 2.5];

export function nvIc(S, o) {
  const { cep, P, I } = o, C = o.C, g = o.G, ID = cokgen(N, IA), W = (a, b, h) => I(a, b, h), GRK = kar(B, 0.92);
  S.b("icNvHali").duz(ccw(ID.map((q) => P(...q))), null, g, B, 1); S.b("icNvMermer").dort(I(IA - 0.1, -0.88, 0.004), I(AP + 0.1, -0.88, 0.004), I(AP + 0.1, 0.88, 0.004), I(IA - 0.1, 0.88, 0.004), UV, GRI);
  for (let i = 0; i < N; i++) {
    const F = yuz(S, P(...ID[(i + 1) % N]), P(...ID[i]), g), l = F.l / 2, kapi = !i, ov = i >= 4 && i <= 10, y0 = 1.42 - FL, NI = yayY(0, 2.02, 0.62, 3.05, 0.26), KP = yayY(0, 1.9, 0.002, 3.0, 0.36), A = kapi ? KP : NI, r = kar(B, 0.96 + 0.05 * Math.sin(i * 2.1));
    { const q = new THREE.ShapeGeometry(sekilN([[-l, 0], [l, 0], [l, KY - 0.2], [-l, KY - 0.2]], [ters(A)]), 14), U = q.attributes.uv; for (let k = 0; k < U.count; k++) U.setXY(k, U.getX(k) + i * 1.7, U.getY(k) + i * 0.6); S.b("icNvMermer").geo(q, F.mat(0, 0, 0), r, 0.25); }
    // Paye, silmeler ve alt korniş
    for (const s of [-1, 1]) { F.kutu("icNvMermer", s * (l - 0.14), 0, 0.03, 0.28, 3.75, 0.07, GRK); F.kutu("icNvMermer", s * (l - 0.15), 3.62, 0.05, 0.32, 0.1, 0.12, B); F.kutu("icNvMermer", s * (l - 0.15), 3.86, 0.06, 0.32, 0.12, 0.15, B); } for (const [a, b] of kapi ? [[-l, -0.98], [0.98, l]] : [[-l, l]]) F.kutu("icNvMermer", (a + b) / 2, 0, 0.03, b - a, 0.2, 0.06, GRK); for (const [y, h, z] of [[KY - 0.42, 0.12, 0.08], [KY - 0.3, 0.12, 0.16], [KY - 0.18, 0.1, 0.26]]) F.kutu("icNvMermer", 0, y, z / 2, 2 * l + z * 0.4, h, z, B); boru(S, "icNvMermer", F, A.slice(1, -1).map(([x, y]) => [x * 1.07, y + 0.05]), 0.01, 0.04, B, false, 5); F.kutu("icNvMermer", 0, kapi ? 3.0 : 3.62, 0.03, 0.26, 0.34, 0.1, B);
    const gec = (L, L2, z0, z1, ad = "icNvMermer", c = GRK) => L.forEach((p, k) => { const q = L[(k + 1) % L.length], p2 = L2[k], q2 = L2[(k + 1) % L2.length]; S.b(ad).dort(F.V(...p, z0), F.V(...q, z0), F.V(...q2, z1), F.V(...p2, z1), [0, k * 0.1, 0, k * 0.1 + 0.1, 0.2, k * 0.1 + 0.1, 0.2, k * 0.1], c); });
    if (kapi) { gec(KP.slice(0, -1), yayY(0, 1.78, 0.002, 2.9, 0.36).slice(0, -1), 0, -0.16); }
    else { // Dışa doğru daralan mermer niş, cam, doğrama ve açık kepenkler
      const DI = yayY(0, PW[0] + 0.12, y0 - 0.05, PW[1] + 0.12, 0.24); gec(NI, DI, 0, -0.7); F.pano("icNvGun", sekilN(yayY(0, PW[0] + 0.12, y0 - 0.05, PW[1] + 0.12, 0.24)), -0.695); const w = PW[0] / 2; for (const e of [-1, 0, 1]) F.kutu("icNvAhsap", e * (w - 0.02), y0 - 0.03, -0.64, e ? 0.1 : 0.13, PW[1] - (e ? 0.24 : 0), 0.07, CEV); for (const [q, h] of [[0, 0.1], [0.25, 0.05], [0.48, 0.13], [0.74, 0.05]]) F.kutu("icNvAhsap", 0, y0 - 0.03 + PW[1] * q, -0.63, PW[0], h, 0.06, CEV2); F.pano("icNvAhsap", sekilN([...DI.slice(1, -1), ...ters(DI.slice(1, -1).map(([x, y]) => [x * 0.86, y - 0.11]))]), -0.62, CEV);
      for (const s of [-1, 1]) { const V = (x, y, z) => F.V(s * (0.76 + x * 0.17 - z), y, -0.6 + x * 0.52), q = [[0, 0.95], [0.98, 0.95], [0.98, 0.95 + 2.12], [0, 0.95 + 2.12]]; S.b("icNvAhsap").dort(...q.map(([x, y]) => V(x, y, 0.03)), UV, CEV2); for (const [h0, h1] of [[0.06, 0.6], [0.72, 1.4], [1.5, 2.04]]) { const k = [[0.14, 0.95 + h0], [0.84, 0.95 + h0], [0.84, 0.95 + h1], [0.14, 0.95 + h1]]; k.forEach((p, j) => cubuk(S, "icNvAhsap", V(...p, 0.04), V(...k[(j + 1) % 4], 0.04), 0.018, CEV, 4)); S.b("icNvAhsap").dort(...k.map(([x, y]) => V(x, y, 0.045)), UV, kar(CEV2, 0.86)); } } F.kutu("icNvMermer", 0, 0.54, 0.05, 2.2, 0.08, 0.16, B); }
    // Üst kat kalem işi; caddeye bakan yedi yüzde oval pencere
    { const E = Array.from({ length: 30 }, (_, k) => [0.6 * Math.cos((k / 30) * P2), 6.35 - FL + 0.04 + 0.95 * Math.sin((k / 30) * P2)]), q = new THREE.ShapeGeometry(sekilN([[-l, KY - 0.1], [l, KY - 0.1], [l, UY], [-l, UY]], ov ? [ters(E)] : []), 12), U = q.attributes.uv, Q = q.attributes.position; for (let k = 0; k < Q.count; k++) U.setXY(k, (Q.getX(k) + l) / (2 * l), (Q.getY(k) - KY + 0.1) / (UY - KY + 0.1)); S.b("icNvUst").geo(q, F.mat(0, 0, 0), B, 1); if (ov) { const E2 = E.map(([x, y]) => [x * 0.94, 5.89 + (y - 5.89) * 0.96]); gec(E, E2, 0, -0.7, "icNvMermer", B); F.pano("icNvGunO", sekilN(E2), -0.695); boru(S, "icBlDuz", F, E, 0.01, 0.03, renk("#b9b7ae"), true, 5); } }
  }
  // Yazı kuşağının yeri (bezeme), silmeler ve kubbe
  const RK = IA - 0.02, n = 84; ag(S.b("icNvKusak"), (i, j) => { const t = (i / n) * P2, k = Math.cos(((((t + T1 / 2) % T1) + T1) % T1) - T1 / 2), q = j ? RK - 0.12 : IA / k - 0.03; return W(q * Math.cos(t), q * Math.sin(t), UY - 0.02 + j * 0.66); }, n, 1, B, (i, j) => [(i / n) * 5, j]); for (const [y, r, h] of [[UY - 0.08, IA - 0.01, 0.07], [UY + 0.62, RK - 0.1, 0.1]]) S.torna("icBlDuz", C, [[r + 0.1, g + y], [r - 0.08, g + y + 0.02], [r - 0.08, g + y + h], [r + 0.1, g + y + h + 0.02]], 84, renk("#cfcabd")); icKubbe(S, "icNvKubbe", C, g + UY + 0.7, RK - 0.1, 3.95, B, cep ? 42 : 84, cep ? 9 : 16);
  sandukalar(); avize();

  function sandukalar() {
    for (const [a, b, L, w, ad, k, fes] of SAND) {
      const V = (x, y, h) => W(a + x, b + y, h), buyuk = L > 1.7, hp = buyuk ? 0.2 : 0.12; kasa(S, "icNvMermer", V, -L / 2 - 0.12, L / 2 + 0.12, -w / 2 - 0.12, w / 2 + 0.12, 0, hp, B); const VS = (x, y, h) => W(a - x * 1, b - y, h), sl = L - 0.36, sw = w - 0.34; // baş ucu -a
      const V2 = (x, y, h) => W(a + x, b + y, h), H = 1.12 * k; sandik(S, `icNv${ad}`, V2, { L: sl, w: sw, w1: sw * 0.95, H, H1: H * 0.93, y: hp + 0.02, dik: 0.62, kenar: "icNvSirma" }); void VS; if (ad === "Gri" && buyuk && a > 2) { const T = (x, s, q) => V2(x, (s * sw * 0.52) * q, hp + 0.035 + H * (0.985 - 0.38 * q)); ag(S.b("icNvYesil"), (i, j) => T(-0.55 + (i / 8) * 1.5, j < 4 ? -1 : 1, Math.abs(j - 4) / 4 * 0.78 + 0.01 * Math.sin(i * 2)), 8, 8, renk("#8fae72"), (i, j) => [i / 6, j / 8]); }
      if (fes) { const c = P(a - sl / 2 + 0.2, b), y = g + hp + H + 0.02; S.torna("icNvSirma", c, [[0.09, y - 0.04], [0.09, y + 0.05]], 10); S.torna("icBlFes", c, [[0.02, y + 0.04], [0.13, y + 0.04], [0.105, y + 0.22], [0.004, y + 0.23]], 16, B); }
      parmak(V, L, w, hp, buyuk ? 0.86 : 0.62);
    }
  }
  // Sedef kakmalı ceviz parmaklık
  function parmak(V, L, w, y, H) {
    const kor = [[-L / 2, -w / 2], [L / 2, -w / 2], [L / 2, w / 2], [-L / 2, w / 2]], K = renk("#3d2a20"), sed = renk("#d9cfc0"); kor.forEach((p, i) => { const q = kor[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], nn = [d[1], -d[0]], at = (s, h, z = 0) => V(p[0] + d[0] * s + nn[0] * z, p[1] + d[1] * s + nn[1] * z, h), ser = (s0, s1, h0, h1, z, dik) => { const t = (dik ? h1 - h0 : s1 - s0) / 0.42; S.b("icNvSedef").dort(at(s0, h0, z), at(s1, h0, z), at(s1, h1, z), at(s0, h1, z), dik ? [0, 0, 1, 0, 1, t, 0, t] : [0, 0, 0, t, 1, t, 1, 0], sed); }, kut = (s0, s1, h0, h1, e) => { const c = [[s0, e], [s1, e], [s1, -e], [s0, -e]]; c.forEach((a, k) => { const b = c[(k + 1) % 4]; S.b("icNvAhsap").dort(at(a[0], h0, a[1]), at(b[0], h0, b[1]), at(b[0], h1, b[1]), at(a[0], h1, a[1]), UV, K); }); S.b("icNvAhsap").dort(...c.map((a) => at(a[0], h1, a[1])), UV, kar(K, 1.2)); };
      kut(0, l, y + 0.06, y + 0.13, 0.03); kut(0, l, y + H - 0.09, y + H, 0.035); ser(0, l, y + 0.065, y + 0.125, 0.034); ser(0, l, y + H - 0.085, y + H - 0.005, 0.04); const n = Math.round(l / (cep ? 0.27 : 0.145)); for (let k = 1; k < n; k++) { const s = (k * l) / n; kut(s - 0.022, s + 0.022, y + 0.12, y + H - 0.08, 0.018); ser(s - 0.02, s + 0.02, y + 0.13, y + H - 0.09, 0.022, 1); } kut(-0.035, 0.035, y, y + H + 0.04, 0.035); ser(-0.03, 0.03, y + 0.02, y + H, 0.04, 1); });
  }
  // İki halkalı, cam kandilli demir avize
  function avize() {
    const y = 4.05, D = renk("#23282a"), hk = (r, h, n) => { for (let i = 0; i < n; i++) { const t = (i / n) * P2, e = ((i + 1) / n) * P2; cubuk(S, "icBlDemir", W(r * Math.cos(t), r * Math.sin(t), h), W(r * Math.cos(e), r * Math.sin(e), h), 0.02, D, 4); } }; hk(2.35, y, 40); hk(1.25, y - 0.1, 28); for (let i = 0; i < 6; i++) { const t = (i / 6) * P2, c = Math.cos(t), s = Math.sin(t); cubuk(S, "icBlDemir", W(0, 0, y - 0.1), W(2.35 * c, 2.35 * s, y), 0.016, D, 4); cubuk(S, "icBlDemir", W(2.35 * c, 2.35 * s, y), W(0.1 * c, 0.1 * s, 9.6), 0.008, D, 3); } cubuk(S, "icBlDemir", W(0, 0, 9.5), W(0, 0, 12.9), 0.014, D, 4); S.torna("icNvSirma", C, [[0.02, g + 9.3], [0.14, g + 9.5], [0.02, g + 9.7]], 12); { const q = [...P(0, 0)]; S.torna("icBlSarik", q, [[0.02, g + y - 0.55], [0.09, g + y - 0.48], [0.1, g + y - 0.36], [0.03, g + y - 0.26]], 12); cubuk(S, "icBlDemir", [...q, g + y - 0.26], [...q, g + y - 0.1], 0.006, D, 3); }
    for (const [r, h, n, f] of [[2.35, y, 14, 0], [1.25, y - 0.1, 10, 0.3], [0.62, y - 0.16, 6, 0.1]]) for (let i = 0; i < n; i++) { const t = f + (i / n) * P2, q = P(r * Math.cos(t), r * Math.sin(t)), sr = 0.2 + 0.14 * (i % 2), z = g + h - sr; for (const e of [-0.045, 0.045]) cubuk(S, "icBlDemir", [...q, g + h], [q[0] + e, q[1], z], 0.003, D, 3); S.torna("icKristal", q, [[0.075, z + 0.01], [0.062, z - 0.05], [0.055, z - 0.13], [0.03, z - 0.17], [0.032, z - 0.2], [0.012, z - 0.23]], 10); S.torna("icAlev", q, [[0.03, z - 0.13], [0.028, z - 0.09], [0.004, z - 0.03]], 6); }
  }
}
export function nvCanli(o, S, K, sahne) {
  const M = nvMalzeme(S.cep), g = o.G, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; }; let q = 0;
  return canliYap(S, K, sahne, M, { at, spot: [-2.6, 1.2, 8.4], hedef: [1.6, -0.5, 0], guc: 26, isik: [["#f4f1ea", [0, 0, 5.2], 15, 18], ["#eef3f8", [-3.6, 1.8, 3.0], 5, 10], ["#fff0dc", [3.9, -1.2, 2.6], 4, 9]], bas: [["icNvGun", 0.9], ["icNvGunO", 1]], kam: [4.6, 0, 2.4], icerde: (x, y, h) => { const [a, b] = o.ab(x, y); q = -1e9; for (let k = 0; k < N; k++) q = Math.max(q, a * Math.cos(k * T1) + b * Math.sin(k * T1)); return h > g - 0.3 && h < g + 14 && (q < IA + 0.05 || (Math.abs(b) < 0.9 && a > 0 && a < AP)); } });
}

