// III. Mehmed Türbesi'nin çevresi: haziredeki komşu türbeler ve meydan yanındaki duvar.
// Yerleri ve sınırları haritadan (OpenStreetMap); komşu türbelerin ayrıntısı sadeleştirilmiş, yükseklikleri kestirilmiştir.
import { renk, B, ccw, ofset, cepheYap, temel } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN } from "./bursa-ortak.js";
import { kemerY } from "./iii-murad.js";

const SELIM = [25, -13.2], MURAD = [2.7, -14.7], SEHZ = [0, 0], BEY = renk("#dcdad4"), GRI = renk("#c2c1bd"), KUR = renk("#8f979d");
export const komsular = (kay) => [[...SELIM, 11.6], [...MURAD, 11], [...SEHZ, 4.9]].map(([x, y, R]) => [x - kay[0], y - kay[1], R]);
export function mmCevre(S, o, kay) {
  const { Z, cep } = o, MAV = renk("#e0dfda"), DEM = renk("#20262a"), Kn = (L) => L.map(([x, y]) => [x - kay[0], y - kay[1]]), W = 0.906, n = [Math.cos(W), Math.sin(W)], t = [-n[1], n[0]];
  // Sade türbe: iki sıra pencere, silmeler, üst kat ve kurşun kubbe
  const turbe = (V, V2, H, H2, c, R, hk) => {
    const kat = (D, y0, h, L) => D.forEach((a, i) => { const b = D[(i + 1) % D.length], F = yuz(S, a, b, Z + y0), l = F.l, k = l > 8 ? [-l * 0.36, -l * 0.12, l * 0.12, l * 0.36] : l > 5.4 ? [-l * 0.28, 0, l * 0.28] : l > 3 ? [0] : [], Q = k.flatMap((x) => L.map((q) => ({ ...q, x, w: Math.min(q.w, l * 0.4) }))); cepheYap(S, "mmTas", a, b, Z + y0, h, Q.map((q) => ({ ...q, x: l / 2 + q.x, c: q.t === "duz" ? "#dad8d2" : null, cm: "mmDuz", cg: 0.14, cik: 0.05, iz: "yok" })), { r: MAV, kalin: 0.45, cam: false });
      for (const q of Q) if (q.t === "duz") { F.dik("mmGolge", q.x - q.w / 2, q.x + q.w / 2, q.y, q.y + q.h, -0.3); if (!cep) { for (let j = 1; j < 6; j++) cubuk(S, "demir", F.V(q.x - q.w / 2 + (q.w * j) / 6, q.y, -0.12), F.V(q.x - q.w / 2 + (q.w * j) / 6, q.y + q.h, -0.12), 0.014, DEM, 4); for (let j = 1; j < 10; j++) cubuk(S, "demir", F.V(q.x - q.w / 2, q.y + j * 0.2, -0.12), F.V(q.x + q.w / 2, q.y + j * 0.2, -0.12), 0.014, DEM, 4); } } else { const s = kemerY(q.x, q.w, q.y, q.h); F.pano("mmCam", sekilN(s), -0.3); F.pano("mmPetek", sekilN(s), -0.18); } });
    temel(S, "mmTas", ofset(V, 0.15), Z + 0.02, GRI); kat(V, 0, H, [{ w: 1.1, y: 1.25, h: 2.0, t: "duz" }, { w: 0.95, y: H * 0.62, h: H * 0.24, t: "sivri" }]); for (const [y, h, d] of [[H * 0.56, 0.14, 0.09], [H - 0.35, 0.1, 0.1], [H - 0.25, 0.14, 0.2], [H - 0.11, 0.14, 0.32]]) S.silme("mmMermer", V, Z + y, h, d, BEY); S.b("kursun").duz(ofset(V, 0.3), null, Z + H + 0.04, KUR);
    if (H2 > 0) { kat(V2, H, H2, [{ w: 0.85, y: 0.5, h: H2 * 0.6, t: "sivri" }]); for (const [y, h, d] of [[H2 - 0.25, 0.12, 0.1], [H2 - 0.13, 0.15, 0.24]]) S.silme("mmMermer", V2, Z + H + y, h, d, BEY); S.b("kursun").duz(ofset(V2, 0.22), null, Z + H + H2 + 0.03, KUR); }
    const y = Z + H + Math.max(0, H2) + 0.02; S.kubbe(c, y, R, hk, 48); const nk = cep ? 28 : 44; for (let i = 0; i < nk; i++) { const a = (i / nk) * 6.28319, p = (e) => [c[0] + (R + 0.01) * Math.cos(e) * Math.cos(a), c[1] + (R + 0.01) * Math.cos(e) * Math.sin(a), y + (hk + 0.01) * Math.sin(e)]; for (let j = 0; j < 6; j++) cubuk(S, "kursun", p((j / 6) * 1.42), p(((j + 1) / 6) * 1.42), 0.03, KUR, 4); } S.alem(c, y + hk, 0.9);
  };
  const cok = (c, m, R, f) => Array.from({ length: m }, (_, i) => [c[0] + R * Math.cos(f + (i / m) * 6.28319), c[1] + R * Math.sin(f + (i / m) * 6.28319)]), [cs, cm, cz] = Kn([SELIM, MURAD, SEHZ]);
  // Üç kemerli mermer revak
  const revak = (c, a0, hw, d, H) => { const P = (a, b) => [c[0] + n[0] * a + t[0] * b, c[1] + n[1] * a + t[1] * b], a1 = a0 + d, kem = (p, q, m, w) => { const F = yuz(S, P(...p), P(...q), Z), l = F.l / m, L = [[-F.l / 2, 3.9]]; for (let i = 0; i < m; i++) { const x = -F.l / 2 + (i + 0.5) * l; for (let k = 0; k <= 14; k++) { const a = Math.PI * (1 - k / 14), s = Math.abs(Math.cos(a)); L.push([x + (w / 2) * Math.cos(a), 3.9 + w * 0.56 * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s))]); } } L.push([F.l / 2, 3.9], [F.l / 2, H], [-F.l / 2, H]); F.sek("mmMermer", sekilN(L), -0.4, 0.4, B); }, w = (2 * hw) / 3 - 0.5; kem([a1, -hw], [a1, hw], 3, w); kem([a1, hw], [a0, hw], 1, d - 0.7); kem([a0, -hw], [a1, -hw], 1, d - 0.7);
    S.kutu("mmMermer", P((a0 + a1) / 2, 0), n, Z - 0.4, d + 0.3, 2 * hw + 0.4, 1.3, B); for (let i = 0; i < 4; i++) { const m = P(a1 - 0.2, -hw + 0.2 + (i * (2 * hw - 0.4)) / 3); S.torna("mmMermer", m, [[0.22, Z + 0.9], [0.2, Z + 3.5]], 16, i % 3 ? renk("#7f8f79") : B, 2, 0.7); S.torna("mmDuz", m, [[0.2, Z + 3.5], [0.32, Z + 3.82], [0.32, Z + 3.92]], 8, BEY); }
    S.kutu("mmDuz", P((a0 + a1) / 2 + 0.1, 0), n, Z + H, d + 0.5, 2 * hw + 0.5, 0.12, BEY); S.kutu("kursun", P((a0 + a1) / 2 + 0.1, 0), n, Z + H + 0.12, d + 0.7, 2 * hw + 0.7, 0.1, KUR); };
  { const Q = (L) => L.map(([a, b]) => [cs[0] + n[0] * a + t[0] * b, cs[1] + n[1] * a + t[1] * b]); turbe(Q([[10, -6.9], [10, 6.9], [6.9, 10], [-6.9, 10], [-10, 6.9], [-10, -6.9], [-6.9, -10], [6.9, -10]]), cok(cs, 16, 8.9, W + 0.196), 8.55, 3.2, cs, 8.05, 4.95); revak(cs, 10, 4.85, 5.1, 6.7); }
  turbe(cok(cm, 6, 10.8, W + 0.5236), [], 13.05, 0, cm, 8.1, 5.9); revak(cm, 9.35, 4.7, 5.6, 8.5); turbe(cok(cz, 8, 4.65, W + 0.3927), [], 6.6, 0, cz, 4.3, 2.5);
  // Meydan yanındaki hazire duvarı (yan odaya değmesin diye haritadakinden bir metre kadar dışarıda): harçlı eski taş, demir parmaklıklı pencereler
  const YOL = Kn([[-39.8, 1.5], [36.8, -52.9], [58.6, -23.0]]), TS = renk("#cdbb98"); for (let i = 0; i < YOL.length - 1; i++) {
    const a = YOL[i], b = YOL[i + 1], F = yuz(S, a, b, Z - 0.7), l = F.l, L = [], m = Math.floor(l / 4.6); for (let k = 0; k < m; k++) L.push({ x: ((k + 0.5) * l) / m, w: 1.15, y: 1.0, h: 1.3, t: "duz", c: "#c7b690", cm: "mmTas", cg: 0.16, cik: 0.04, iz: "yok" }); cepheYap(S, "mmTas", a, b, Z - 0.7, 2.75, L, { r: TS, kalin: 0.5, cam: false }); cepheYap(S, "mmTas", F.at(l / 2, -0.52), F.at(-l / 2, -0.52), Z - 0.7, 2.75, L.map((q) => ({ ...q, x: l - q.x })), { r: TS, kalin: 0.01, cam: false });
    F.kutu("mmTas", 0, 2.75, -0.25, l + 0.2, 0.2, 0.8, renk("#b9a886")); F.kutu("mmTas", 0, 2.95, -0.25, l + 0.1, 0.14, 0.5, renk("#b3a27f")); for (const q of L) { const x = q.x - l / 2; for (let j = 1; j < 6; j++) F.kutu("demir", x - 0.575 + j * 0.19, 1.0, -0.25, 0.022, 1.3, 0.022, DEM); for (let j = 1; j < 7; j++) F.kutu("demir", x, 1.0 + j * 0.186, -0.25, 1.15, 0.022, 0.022, DEM); } (S.duvarHat ||= []).push([a, b]);
  }
}
