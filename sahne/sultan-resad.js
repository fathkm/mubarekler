// SULTAN V. MEHMED REŞAD TÜRBESİ (Eyüpsultan, Mimar Kemaleddin): Haliç kıyısında, okuluyla yan yana küfeki taşından sekizgen türbe.
// Dayanak: Commons'taki serbest lisanslı fotoğraflar ve OpenStreetMap yapı sınırları; yükseklikler ve kapı yönü fotoğraftan kestirildi.
// Yerel eksen: a kapı yönü (kuzeydoğu, Haliç), b okulun karşı yanı (kuzeybatı). h bahçe zemininden metre.
import * as THREE from "three";
import { renk, B, ofset } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, yum } from "./bursa-ortak.js";
import { kemerY, kemerTas, ters } from "./iii-murad.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { rsMalzeme, kose, uzak8, AP, IA, TE, FL, T8, U, V } from "./sultan-resad-doku.js";
import { rsIc, rsCanli } from "./sultan-resad-ic.js";
import { rsCevre, rsSil } from "./sultan-resad-cevre.js";

const PI = Math.PI, P2 = PI * 2, kar = (c, k) => c.map((v) => v * k), KUR = renk("#87909a"), DEM = renk("#1c2123"), ALT = renk("#c9a045"), AHS = renk("#4a2c1c");
export const basik = (x, w, y, h, k = 0.2, n = 10) => [[x - w / 2, y], [x + w / 2, y], ...Array.from({ length: n + 1 }, (_, i) => { const u = 1 - (2 * i) / n; return [x + (u * w) / 2, y + h - w * k * u * u]; })];
export const PEN = [1.5, 0.6, 3.4], UST = [0.85, 0.95, 7.2, 1.8], KAP = [1.6, 2.9]; // döşemeden: alt pencere eni, altı, boyu | üst pencere x, en, alt, boy | kapı
export const resim = (S, F, ad, sh, z, [x0, y0, x1, y1], [u0, v0, u1, v1] = [0, 0, 1, 1], c = B) => { const q = new THREE.ShapeGeometry(sh, 14), A = q.attributes.uv, Q = q.attributes.position; for (let i = 0; i < Q.count; i++) A.setXY(i, u0 + ((Q.getX(i) - x0) / (x1 - x0)) * (u1 - u0), v0 + ((Q.getY(i) - y0) / (y1 - y0)) * (v1 - v0)); S.b(ad).geo(q, F.mat(0, 0, z), c, 1); };
export const gecit = (S, F, L, z0, z1, ad, c = B, uv = 0.25) => { let u = 0; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) * uv, d = Math.abs(z1 - z0) * uv; S.b(ad).dort(F.V(...a, z0), F.V(...b, z0), F.V(...b, z1), F.V(...a, z1), [0, u, 0, u + l, d, u + l, d, u], c); u += l; } };

export function sultanResad(S) {
  const kay = S.t?.kay || [0, 0], C = [123.5 - kay[0], -24.6 - kay[1]], P = (a, b) => [C[0] + U[0] * a + V[0] * b, C[1] + U[1] * a + V[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * U[0] + Y * U[1], X * V[0] + Y * V[1]]; };
  const G = (S.ham(...P(12, 0)) + S.ham(...P(0, 9)) + S.ham(...P(-9, 0))) / 3 + 0.05, W = (a, b, h) => [...P(a, b), G + h], cok = (L) => L.map((q) => P(...q)), dort = (a0, a1, b0, b1) => cok([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]); let kat = G, cep = !!S.cep;
  const kutu = (ad, a, b, h, La, Lb, H, c = B) => S.kutu(ad, P(a, b), U, G + h, La, Lb, H, c), Fs = (p, q, g = G) => yuz(S, P(...p), P(...q), g);
  const TER = [[10.7, -7.7], [10.7, 7.7], [5.45, 7.7], [3.85, 9.3], [-3.85, 9.3], [-9.3, 3.85], [-9.3, -3.85], [-3.85, -9.3], [3.85, -9.3], [5.45, -7.7]], uzT = (a, b) => (a > 0 ? Math.min(Math.max(uzak8(a, b) - 9.3, 0), Math.max(a - 10.7, Math.abs(b) - 7.7)) : uzak8(a, b) - 9.3), ODA = (e) => [[7.5, 2.2], [8.6, 2.2], [8.6, 6.4], [4.42, 6.4]].map(([a, b]) => [a, b * e]), odada = (a, b) => a < 9 && Math.abs(b) < 6.8 && Math.abs(b) > 1.6 && a + Math.abs(b) > 10;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = uzak8(a, b); kat = G;
    if (q < IA - 0.3) { kat = G + FL; return Math.abs(a) < 2.35 && b > -3.0 && b < 3.0 ? false : a > 2.4 ? true : undefined; }
    if (a > 0 && a < 9 && Math.abs(b) < 0.55) { kat = G + FL; return true; }
    if (a >= 9 && a < 9.9 && Math.abs(b) < 1.4) { kat = G + FL - ((a - 9) / 0.9) * (FL - TE); return true; }
    if (q < AP + 0.4 || odada(a, b) || (a < 9.2 && a > 5 && Math.abs(b) < 2.6)) return false;
    if (a >= 10.6 && a < 14.1 && Math.abs(b) < 2.7) { kat = G + Math.max(0, TE * (1 - (a - 10.7) / 3.2)); return true; }
    const t = uzT(a, b); if (t < -0.35) { kat = G + TE; return true; } if (t < 0.5) return false;
    if (a >= 14 && a < 48 && Math.abs(b) < 1.5) return true; return undefined;
  };
  const o = {
    merkez: C, yari: 8.4, on: U, P, T: P, ab, G, W, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 21, kutu, Fs, dort, cok,
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -12 - a, a - 16), Math.max(0, -13 - b, b - 12)); return G + (h - G) * yum(0, 10, d); },
    sil: (b) => { const [a, c] = ab(...b.m); return uzak8(a, c) < 9 || rsSil(b, a, c); },
    dolu: [cok(ofsetA(TER, 0.2)), dort(10.5, 14.1, -3.1, 3.1), dort(-6, 28, -35.5, -13.6), dort(-3.5, 11, -42, -35), dort(30.5, 43.5, -28.5, -15.5), dort(-19.6, -12.8, -5, 14)],
    alan: [["cim", dort(-20, 46, 1.9, 21)], ["cim", dort(-20, 46, -12.6, -1.9)], ["tasZ", dort(14, 46, -1.9, 1.9)], ["tasZ", cok(Array.from({ length: 8 }, (_, k) => kose(11.2, k)))], ["tasZ", dort(-13.2, -9, -2, 9)], ["kaldirimZ", dort(47, 53, -34, 30)]],
    agac: [...[[16.2, 3.6, 0.34], [16.2, -3.6, 0.32], [18.6, 3.2, 0.36], [18.6, -3.2, 0.36], [23, 3.2, 0.33], [23, -3.2, 0.36], [28, 3.2, 0.37], [28, -3.2, 0.33], [33.5, 3.2, 0.34], [33.5, -3.2, 0.37], [39, 3.2, 0.36], [39, -3.2, 0.34], [-1, -11.4, 0.42], [-6, 11.6, 0.4]].map(([a, b, k]) => ["servi", ...P(a, b), k]), ["cinar", ...P(15, 19.2), 0.85], ["cinar", ...P(42.5, 19), 0.95], ["cinar", ...P(-14, 24.5), 1.0], ["servi", ...P(3, 24), 0.75], ["servi", ...P(-4, 24.4), 0.8], ["servi", ...P(-9, 24), 0.7]], yama: { m: P(12, 0), y: 40 }, vakit: "sabah",
    yayDar: [-12, 5], bakis: { u: [Math.cos(PI / 6 + 0.42), Math.sin(PI / 6 + 0.42)], e: 0.13, d: 34 }, yuru: [...P(30, 6), ...P(12, -6)], engeller: [], icMalzeme: () => rsMalzeme(S.cep), icCanli: (K, sahne) => rsCanli(o, S, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [W(50.5, 5, 2.4), W(48.6, 0, 1.9)], bak: W(6, 0, 8), ad: "Haliç kıyısındaki kapı", yazi: "Sultan V. Mehmed Reşad bu türbeyi hayattayken yaptırdı. Mimarı Kemaleddin Bey'dir. Osmanlı hanedanı için yapılan son türbedir." },
    { yol: [W(42, 0, 1.75), W(29, 0.6, 1.75)], bak: W(16, -14, 4.2), ad: "Reşadiye Mektebi", yazi: "Solda, türbeyle birlikte tasarlanan okul uzanır. Sultanın, çocuk seslerini duymak için okulun yanına gömülmek istediği anlatılır." },
    { yol: [W(22, 5.5, 1.75), W(12.5, 13.6, 1.75), W(-6, 18.6, 1.75), W(-15, 19.8, 1.75), W(-20.6, 17.4, 1.75)], bak: W(-5, 4, 4.6), ad: "Şehzade mezarları", yazi: "Türbenin arkasındaki bahçede hanedandan kimselerin mezarları bulunur." },
    { yol: [W(-15, 19.8, 1.75), W(-6, 18.6, 1.75), W(12.5, 13.6, 1.75), W(20, 5, 1.75), W(16.6, 0, 1.75)], bak: W(8.9, 0, 6.6), ad: "Taçkapı", yazi: "On basamaklı mermer merdiven taçkapıya çıkar. Kapının üstünde Sâd sûresinden, Adn cennetlerinin kapılarının açıldığını bildiren âyet altın harflerle, aynalı yazılmıştır." },
    { yol: [W(11.6, 0, TE + 1.65), W(9, 0, FL + 1.65), W(4.9, 0, FL + 1.7)], bak: W(-0.4, 0, FL + 1.5), ad: "Sultan Reşad'ın sandukası", yazi: "Ortada, oymalı parmaklığın içinde Sultan Reşad yatar. Yanlarında eşi Kâmures Kadınefendi ile oğlu Şehzade Necmeddin Efendi'nin sandukaları vardır." },
    { yol: [W(3.6, 3.7, FL + 1.7), W(1.2, 4.9, FL + 1.7)], bak: W(-3.4, -5.6, FL + 4.6), ad: "Çiniler ve Fecr sûresi", yazi: "Duvarlar servili, vazolu, madalyonlu çinilerle kaplıdır. Çinilerin üstünde Fecr sûresi bütün odayı dolaşır; son âyetleri huzura eren ruhu cennete çağırır." },
    { yol: [W(3.6, 3.6, FL + 1.7), W(4.6, -1.4, FL + 1.6)], bak: W(-2.2, 1.2, FL + 11.5), ad: "Kubbe", yazi: "Altın zeminli kubbe kırmızı, yeşil ve mavi kalem işleriyle süslüdür. Üst pencerelerin vitraylarında laleler açar." }
  ];
  o.insan = () => [[...P(17.5, 1.0), G, P(9, 0), "bagli", "amca", 1], [...P(3.3, -2.9), G + FL, P(0, 0), "dua", "hanim"], [...P(-11.4, 6.6), G, P(-15, 8), "dua", "ceketli"], [...P(34, -0.9), G, P(9, 0), "bagli", "genc"]];
  o.yap = () => { cep = !!S.cep; teras(); govde(); taskapi(); odalar(); kubbe(); rsIc(S, o); rsCevre(S, o); };
  function ofsetA(L, d) { return L.map(([a, b]) => { const k = 1 + d / Math.hypot(a, b); return [a * k, b * k]; }); }

  const D = cok(Array.from({ length: 8 }, (_, k) => kose(AP, k))), yk = (k) => yuz(S, D[k], D[(k + 1) % 8], G), T = "rsTas", M = "rsMermer", H = AP * T8;
  const prizma = (ad, p, y0, y1, c = B, acik = 0) => { let u = 0; for (let i = 0; i < p.length - acik; i++) { const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; S.b(ad).dort([...a, G + y0], [...b, G + y0], [...b, G + y1], [...a, G + y1], [u, y0 / 4, u + l, y0 / 4, u + l, y1 / 4, u, y1 / 4], c); u += l; } };
  // Kapalı çokgenin çevresinde eğik bezeme kuşağı
  const kusakD = (ad, p, d0, h0, d1, h1, boy, c = B) => { const a = ofset(p, d0), b = ofset(p, d1); for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length, n = Math.max(1, Math.round(Math.hypot(b[j][0] - b[i][0], b[j][1] - b[i][1]) / boy)); S.b(ad).dort([...a[i], G + h0], [...a[j], G + h0], [...b[j], G + h1], [...b[i], G + h1], [0, 0, n, 0, n, 1, 0, 1], c); } };

  /* ================= Teras, merdiven, korkuluk ================= */
  function korkuluk(p, q, h0, h1 = h0) { // mermer, kemercikli
    const a = P(...p), b = P(...q), F = yuz(S, a, b, G), l = F.l; if (Math.abs(h1 - h0) > 0.01) { const m = Math.round(l / 0.6), Y = S.b(M); for (const [z, y0, y1, k] of [[0.17, 0, 0.95, 1], [-0.17, 0, 0.95, 0.94]]) Y.dort(F.V(-l / 2, h0 - 0.35 + y0, z), F.V(l / 2, h1 - 0.35 + y0, z), F.V(l / 2, h1 + y1, z), F.V(-l / 2, h0 + y1, z), [0, 0, l / 4, 0, l / 4, 0.3, 0, 0.3], kar(B, k)); Y.dort(F.V(-l / 2, h0 + 0.95, 0.24), F.V(l / 2, h1 + 0.95, 0.24), F.V(l / 2, h1 + 0.95, -0.24), F.V(-l / 2, h0 + 0.95, -0.24), [0, 0, l / 4, 0, l / 4, 0.1, 0, 0.1], kar(B, 1.06)); for (const z of [0.24, -0.24]) Y.dort(F.V(-l / 2, h0 + 0.83, z), F.V(l / 2, h1 + 0.83, z), F.V(l / 2, h1 + 0.95, z), F.V(-l / 2, h0 + 0.95, z), [0, 0, l / 4, 0, l / 4, 0.05, 0, 0.05], kar(B, 1.03)); void m; return; }
    const n = Math.max(1, Math.round((l - 0.3) / 0.42)), w = (l - 0.3) / n, de = Array.from({ length: n }, (_, i) => ters(kemerY(-l / 2 + 0.15 + (i + 0.5) * w, w * 0.56, h0 + 0.27, 0.46, 0.55, cep ? 4 : 6))); F.sek(M, sekilN(dortN(-l / 2, l / 2, h0, h0 + 0.88), de), -0.09, 0.18, kar(B, 0.98)); F.kutu(M, 0, h0, 0, l, 0.16, 0.34, kar(B, 0.94)); F.kutu(M, 0, h0 + 0.88, 0, l + 0.1, 0.13, 0.36, kar(B, 1.06));
  }
  const baba = (a, b, h, H2 = 1.2) => { kutu(M, a, b, h, 0.44, 0.44, H2, kar(B, 1.02)); kutu(M, a, b, h + H2, 0.54, 0.54, 0.09, kar(B, 1.06)); S.torna(M, P(a, b), [[0.25, G + h + H2 + 0.09], [0.26, G + h + H2 + 0.17], [0.2, G + h + H2 + 0.28], [0.1, G + h + H2 + 0.35], [0.01, G + h + H2 + 0.38]], 14); };
  function teras() {
    const t = cok(TER); prizma(T, t, -1.6, TE - 0.12, kar(B, 0.95)); prizma(T, ofset(t, 0.12), -1.6, 0.35, kar(B, 0.9)); S.b(T).duz(ofset(t, 0.12), [t.slice().reverse()], G + 0.35, kar(B, 0.92)); S.silme(M, t, G + TE - 0.14, 0.14, 0.09, kar(B, 0.98)); S.b(M).duz(ofset(t, 0.05), [cok(Array.from({ length: 8 }, (_, k) => kose(AP - 0.2, k))).reverse()], G + TE, kar(B, 0.92));
    for (let i = 0; i < TER.length; i++) { const p = TER[i], q = TER[(i + 1) % TER.length], ic = ([a, b]) => { const k = 1 - 0.25 / Math.hypot(a, b); return [a * k, b * k]; }, A = ic(p), Z = ic(q); if (i === 0) { korkuluk([A[0], A[1] + 0.2], [A[0], -3.1], TE); korkuluk([A[0], 3.1], [A[0], Z[1] - 0.2], TE); } else korkuluk(A, Z, TE); baba(...A, TE, 1.05); }
    const n = 10; for (let i = 0; i < n; i++) { const h = (TE * (n - i - 0)) / (n + 0) - TE / n; kutu(M, 10.7 + 0.165 + i * 0.33, 0, -0.7, 0.34, 5.8, 0.7 + h + TE / n - 0.0, kar(B, 0.92 + (i % 2) * 0.09)); }
    for (const e of [-1, 1]) { const p = [10.7, e * 3.06], q = [14.05, e * 3.06]; kutu(M, 12.35, e * 3.06, -0.7, 3.4, 0.36, 0.72, kar(B, 0.92)); if (e > 0) korkuluk(q, p, 0.05, TE); else korkuluk(p, q, TE, 0.05); { const F = Fs(e > 0 ? [14.05, 3.24] : [10.7, -3.24], e > 0 ? [10.7, 3.24] : [14.05, -3.24]), l = F.l / 2, s = e > 0 ? [[-l, 0], [l, 0], [l, TE], [-l, 0.05]] : [[-l, 0], [l, 0], [l, 0.05], [-l, TE]]; F.sek(M, sekilN(s), -0.36, 0.36, kar(B, 0.94)); } baba(10.55, e * 3.06, TE, 1.15); baba(14.25, e * 3.06, -0.2, 1.35); }
    for (let i = 0; i < 3; i++) kutu(M, 8.9 + 0.45 - i * 0.15, 0, TE, 0.9 - i * 0.3, 3.6, (i + 1) * 0.2, kar(B, 0.95 + (i % 2) * 0.08));
  }

  /* ================= Gövde ================= */
  const lokmaG = (F, x, w, y, h, z) => { const n = Math.round(w / 0.17), m = Math.round(h / 0.21); for (let i = 1; i < n; i++) F.kutu("rsDemir", x - w / 2 + (i * w) / n, y, z, 0.026, h, 0.026, DEM); for (let j = 1; j < m; j++) F.kutu("rsDemir", x, y + (j * h) / m, z + 0.004, w, 0.026, 0.026, DEM); };
  function altPencere(F) {
    const [w, y, h] = [PEN[0], PEN[1] + FL, PEN[2]], L = kemerY(0, w, y, h, 0.6, 12), D2 = kemerY(0, w + 0.64, y - 0.32, h + 0.68, 0.6, 12); gecit(S, F, L, 0.07, -0.42, M, kar(B, 0.92)); F.sek(M, sekilN(D2, [ters(L)]), 0, 0.07, kar(B, 1.04)); F.serit(M, D2, 0.07, 0.1, { r: kar(B, 1.08) }); F.kutu(M, 0, y - 0.42, 0.1, w + 0.9, 0.12, 0.26, kar(B, 1.06));
    F.yuzey("rsCam", sekilN(L), -0.4, 1); const yt = y + 2.12; F.kutu(M, 0, yt, -0.1, w, 0.16, 0.22, kar(B, 1.02)); for (const x of [-w / 2 + 0.05, 0, w / 2 - 0.05]) F.kutu("rsAhsap", x, y, -0.35, 0.08, x ? 2.6 : 3.2, 0.07, AHS); for (const q of [y, y + 1.4, yt + 0.16, yt + 0.62]) F.kutu("rsAhsap", 0, q, -0.35, q > yt + 0.5 ? w * 0.72 : w, 0.07, 0.07, AHS); lokmaG(F, 0, w, y, 2.12, -0.06);
    // Silmeli çerçeve ve oymalı kaş alınlık
    for (const [d, z, c] of [[0, 0.16, 1.05], [0.17, 0.09, 0.97]]) for (const e of [-1, 1]) F.kutu(T, e * (1.86 - d), TE, z / 2, 0.17, 5.42, z, kar(B, c)); for (const [q, hh, z, c, l] of [[7.02, 0.12, 0.16, 1.03, 3.9], [7.14, 0.14, 0.26, 1.06, 4.02]]) F.kutu(T, 0, q, z / 2, l, hh, z, kar(B, c)); for (const z of cep ? [0.12] : [0.03, 0.12]) F.dik("rsAlinlik", -1.95, 1.95, 7.26, 8.74, z, [0, 0, 1, 1], kar(B, z > 0.1 ? 1 : 0.7));
  }
  const ustPencere = (F) => { const de = []; for (const e of [-1, 1]) { const L = kemerY(e * UST[0], UST[1], FL + UST[2], UST[3], 0.6, 10), Z = kemerY(e * UST[0], UST[1] + 0.34, FL + UST[2] - 0.17, UST[3] + 0.36, 0.6, 10); de.push(ters(L)); gecit(S, F, L, 0.05, -0.34, T, kar(B, 0.85)); F.sek(T, sekilN(Z, [ters(L)]), 0, 0.06, kar(B, 1.05)); F.yuzey("rsPetek", sekilN(L), -0.14, 1 / 0.36); F.yuzey("rsCam", sekilN(L), -0.32, 1); } F.kutu(T, 0, FL + UST[2] - 0.32, 0.05, 3.5, 0.13, 0.13, kar(B, 1.05)); S.torna(T, F.at(0, 0.03), [[0.01, G + 10.5], [0.17, G + 10.62], [0.17, G + 10.68], [0.01, G + 10.8]], 10); F.serit(T, dortN(-1.95, 1.95, 9.02, 11.72), 0.11, 0.05, { r: kar(B, 1.05) }); return de; };
  function govde() {
    for (let k = 0; k < 8; k++) { const F = yk(k), de = []; if (k > 1 && k < 7) { altPencere(F); de.push(ters(kemerY(0, PEN[0], PEN[1] + FL, PEN[2], 0.6, 12))); } if (k) de.push(...ustPencere(F)); else de.push(dortN(-1.7, 1.7, FL - 0.4, 8.6).reverse()); F.yuzey(T, sekilN(dortN(-H, H, TE - 0.1, 12.5), de), 0, 0.25); if (!k) F.dik("rsKabartma", -2.1, 2.1, 10.64, 12.14, 0.05); }
    for (const [y, h, d, c] of [[TE, 0.34, 0.16, 0.95], [TE + 0.34, 0.12, 0.1, 1.04], [8.84, 0.1, 0.06, 1.02], [11.9, 0.12, 0.08, 1.05], [12.02, 0.08, 0.13, 0.98]]) S.silme(T, D, G + y, h, d, kar(B, c));
    kusakD("rsMukarnas", D, 0.06, 12.1, 0.44, 12.74, 1.3); S.silme(T, D, G + 12.74, 0.12, 0.48, kar(B, 1.04)); kusakD("rsTepelik", D, 0.44, 12.86, 0.47, 13.62, 2.35); if (!cep) kusakD("rsTepelik", D, 0.36, 12.86, 0.39, 13.62, 2.35, kar(B, 0.75)); S.b(T).duz(ofset(D, 0.48), [ofset(D, 0.05).reverse()], G + 12.86, kar(B, 0.9));
    // Köşe kulecikleri: boğumlu gövde, mukarnaslı başlık, burmalı soğan kubbecik, çörten
    for (let k = 0; k < 8; k++) { const t = ((k - 0.5) * PI) / 4, R = AP / Math.cos(PI / 8), q = P((R - 0.03) * Math.cos(t), (R - 0.03) * Math.sin(t)), z = (h) => G + h, bog = (h) => [[0.36, z(h - 0.16)], [0.43, z(h - 0.09)], [0.46, z(h)], [0.43, z(h + 0.09)], [0.36, z(h + 0.16)]]; S.torna(T, q, [[0.56, z(TE)], [0.56, z(TE + 0.34)], [0.46, z(TE + 0.46)], [0.36, z(TE + 0.6)], ...bog(4.6), ...bog(7.1), ...bog(8.9), ...bog(11.2), [0.36, z(11.9)], [0.44, z(12.05)], [0.4, z(12.15)], [0.52, z(12.4)], [0.5, z(12.46)], [0.64, z(12.74)], [0.66, z(12.86)], [0.66, z(13.0)], [0.5, z(13.06)], [0.46, z(13.3)]], cep ? 12 : 18, B, 1, 0.25);
      const D2 = 14, n = D2 * (cep ? 2 : 4), pr = [[0.42, 13.3], [0.52, 13.42], [0.56, 13.58], [0.52, 13.78], [0.4, 13.98], [0.24, 14.14], [0.12, 14.24]]; ag(S.b(T), (i, j) => { const f = (i / n) * P2, k2 = pr[j][0] * (0.9 + 0.12 * Math.abs(Math.sin((f * D2) / 2 + j * 0.42))); return [q[0] + k2 * Math.cos(f), q[1] + k2 * Math.sin(f), z(pr[j][1])]; }, n, pr.length - 1, (i, j) => kar(B, 0.72 + 0.32 * Math.abs(Math.sin((i / n) * PI * D2 + j * 0.42)))); S.torna(T, q, [[0.13, z(14.22)], [0.1, z(14.3)], [0.15, z(14.38)], [0.15, z(14.46)], [0.07, z(14.55)], [0.01, z(14.6)]], 10);
      const w = (r, h) => [...P((R + r) * Math.cos(t), (R + r) * Math.sin(t)), z(h)]; cubuk(S, T, w(0.3, 12.55), w(1.05, 12.5), 0.09, kar(B, 0.8), 6); }
  }

  /* ================= Taçkapı ================= */
  function taskapi() {
    const F = Fs([8.9, -2.2], [8.9, 2.2]), y = FL, AC = kemerY(0, 3.2, y, 6.6, 0.66, 16), kp = basik(0, KAP[0], y, KAP[1]); F.yuzey(M, sekilN(dortN(-2.2, 2.2, TE, 10.2), [ters(AC)]), 0, 0.25); for (const e of [-1, 1]) { const Q = e > 0 ? Fs([8.9, 2.2], [7.6, 2.2]) : Fs([7.6, -2.2], [8.9, -2.2]); Q.yuzey(M, sekilN(dortN(-Q.l / 2, Q.l / 2, TE, 10.6)), 0, 0.25, kar(B, 0.96)); } S.b(M).dort(W(8.9, -2.2, 10.6), W(8.9, 2.2, 10.6), W(7.6, 2.2, 10.6), W(7.6, -2.2, 10.6), [0, 0, 1, 0, 1, 0.3, 0, 0.3]); kutu(M, 7.95, 0, y - 0.04, 1.95, 4.3, 0.045, kar(B, 0.95));
    for (const e of [-1, 1]) { F.kutu(M, e * 2.02, TE, 0.05, 0.36, 8.5, 0.1, kar(B, 1.03)); F.kutu(M, e * 1.8, TE, 0.025, 0.08, 7.4, 0.07, kar(B, 0.95)); F.kutu(M, e * 1.95, TE, 0.09, 0.62, 0.9, 0.18, kar(B, 1.0)); }
    gecit(S, F, AC, 0, -0.9, M, kar(B, 0.93)); F.yuzey(M, sekilN(AC, [ters(kp)]), -0.9, 0.25, kar(B, 0.97)); // niş
    // İki renkli sivri kemer, sütunlara oturur
    const KY = y + 4.1; F.sek(M, sekilN([...kemerY(0, 3.18, KY, 2.48, 0.66, 14), ...ters(kemerY(0, 2.1, KY, 1.78, 0.7, 14))]), -0.62, 0.45, kar(B, 0.96)); kemerTas(F, () => M, 0, 1.05, 1.78, KY, -0.17, 0.5, 9, (k) => (k % 2 ? [1.06, 1.06, 1.05] : renk("#d8a894")), 0.08); { const L = kemerY(0, 3.34, KY, 2.62, 0.66, 14), I = kemerY(0, 3.12, KY, 2.44, 0.66, 14); F.sek(M, sekilN([...L, ...ters(I)]), 0, 0.07, kar(B, 1.07)); } F.sek(M, sekilN(Array.from({ length: 14 }, (_, i) => [0.16 * Math.cos((i / 14) * P2), y + 6.32 + 0.16 * Math.sin((i / 14) * P2)])), -0.02, 0.09, kar(B, 1.02));
    for (const e of [-1, 1]) { const c = F.at(e * 1.32, -0.36), z = G + y; kutu(M, 8.54, e * 1.32, y, 0.52, 0.52, 0.62, kar(B, 1.03)); S.torna(M, c, [[0.24, z + 0.62], [0.24, z + 0.7], [0.19, z + 0.76], [0.21, z + 0.84], [0.17, z + 0.9]], 18); S.torna("rsGranit", c, [[0.165, z + 0.9], [0.155, z + 3.3]], cep ? 14 : 22, B, 1, 0.5); S.torna("rsDuz", c, [[0.175, z + 3.28], [0.175, z + 3.36]], 18, renk("#2f3538")); S.torna("rsMukarnas", c, [[0.17, z + 3.36], [0.2, z + 3.5], [0.3, z + 3.86]], 18, B, 2, 1); kutu(M, 8.54, e * 1.32, y + 3.86, 0.6, 0.62, 0.25, kar(B, 1.05)); }
    // Aynalı istif (Sâd 50), kapı sövesi, basık kemer
    { const w = 0.86, L = kemerY(0, 2 * w, y + 4.02, 1.45, 0.7, 14); resim(S, F, "rsYazi", sekilN(L), -0.86, [-w, y + 4.02, w, y + 5.47], [0.006, 0.006, 1094 / 2048, 562 / 1024]); F.serit("rsDuz", L, -0.03, -0.855, { r: ALT }); F.sek(M, sekilN(kemerY(0, 2 * w + 0.22, y + 3.92, 1.68, 0.7, 14), [ters(L)]), -0.9, 0.09, kar(B, 0.9)); }
    { const s = basik(0, KAP[0] + 0.44, y, KAP[1] + 0.24); F.sek(M, sekilN(s, [ters(basik(0, KAP[0], y + 0.001, KAP[1] - 0.001))]), -0.9, 0.12, kar(B, 1.05)); F.kutu(M, 0, y + 3.3, -0.84, 2.3, 0.4, 0.1, kar(B, 0.98)); F.serit(M, dortN(-1.05, 1.05, y + 3.36, y + 3.64), 0.05, -0.775, { r: kar(B, 1.08) }); F.kutu(M, 0, y + 3.7, -0.82, 2.4, 0.1, 0.18, kar(B, 1.07)); }
    // Besmele panosu, mukarnaslı saçak, çerçeve
    F.dik("rsYazi", -1.6, 1.6, 9.2, 9.9, 0.03, [0, 1 - 438 / 1024, 1, 1]); F.serit(M, dortN(-1.72, 1.72, 9.08, 10.02), 0.12, 0.05, { r: kar(B, 1.07) }); F.dik("rsMukarnas", -2.3, 2.3, 10.14, 10.44, 0.13, [0, 0, 4, 1], kar(B, 1.04)); F.kutu(M, 0, 10.05, 0.05, 4.5, 0.1, 0.2, kar(B, 1.04)); for (const [q, h, z] of [[10.44, 0.1, 0.3], [10.54, 0.1, 0.42]]) F.kutu(M, 0, q, z / 2 - 0.2, 4.4 + z, h, z + 0.4, kar(B, 1.05));
    // Geçit ve açık kapı kanatları
    const z1 = IA - 8.9; gecit(S, F, basik(0, KAP[0] + 0.1, y + 0.004, KAP[1] + 0.05), -0.9, z1, M, kar(B, 0.88)); for (const e of [-1, 1]) for (const d of [0, 0.05]) { const X = e * (KAP[0] / 2 - 0.02 - d), X2 = X - e * 0.07; S.b("rsKapi").dort(F.V(X, y + 0.02, -1.2), F.V(X2, y + 0.02, -1.2 - 0.78), F.V(X2, y + 2.6, -1.2 - 0.78), F.V(X, y + 2.6, -1.2), [0, 0, 1, 0, 1, 1, 0, 1]); }
  }
  // Kapının iki yanındaki kubbeli küçük odalar
  function odalar() {
    for (const e of [-1, 1]) { const L = ODA(e), p = cok(e > 0 ? L : ters(L)), y1 = 6.9; prizma(T, p, TE, y1); for (const [y, h, d, c] of [[TE, 0.34, 0.12, 0.95], [6.0, 0.1, 0.07, 1.04], [6.6, 0.12, 0.12, 1.02], [6.72, 0.14, 0.24, 1.06], [6.86, 0.1, 0.32, 1]]) S.silme(T, p, G + y, h, d, kar(B, c)); S.b("kursun").duz(ofset(p, 0.3), null, G + 6.97, KUR);
      const F = Fs(e > 0 ? [8.6, 2.2] : [8.6, -6.4], e > 0 ? [8.6, 6.4] : [8.6, -2.2]), s = basik(0, 0.92, FL, 2.15), d = basik(0, 1.4, FL - 0.02, 2.42); F.sek(M, sekilN(d, [ters(s)]), 0, 0.09, kar(B, 1.03)); resim(S, F, "rsKapi", sekilN(s), 0.02, [-0.46, FL, 0.46, FL + 2.15]); F.kutu("rsDemir", 0, FL, 0.03, 0.03, 2.1, 0.02, DEM); kutu(M, 8.85, e * 4.3, TE, 0.5, 1.5, 0.3); kutu(M, 8.8, e * 4.3, TE + 0.3, 0.36, 1.3, 0.28);  F.kutu(T, 0, 5.1, 0.08, 2.4, 0.12, 0.18, kar(B, 1.05));
      const c = P(7.0, e * 4.85), R = 1.5; S.torna("kursun", c, [[R + 0.18, G + 6.95], [R + 0.18, G + 7.12], [R + 0.05, G + 7.2]], 32); S.kubbe(c, G + 7.18, R + 0.02, 1.35, 32); for (let i = 0; i < 18; i++) { const f = (i / 18) * P2, q = (t) => [c[0] + (R + 0.03) * Math.cos(t) * Math.cos(f), c[1] + (R + 0.03) * Math.cos(t) * Math.sin(f), G + 7.18 + 1.36 * Math.sin(t)]; for (let j = 0; j < 4; j++) cubuk(S, "rsDuz", q((j / 4) * 1.45), q(((j + 1) / 4) * 1.45), 0.02, KUR, 3); } S.torna("rsDuz", c, [[0.1, G + 8.5], [0.13, G + 8.62], [0.05, G + 8.74], [0.01, G + 8.86]], 10, KUR); }
  }

  /* ================= Kurşun kubbe ================= */
  function kubbe() {
    const R = 6.4, y = G + 13.1, HK = 5.9, n = cep ? 32 : 40, bos = Array.from({ length: 48 }, (_, i) => { const f = (-i / 48) * P2; return [C[0] + 6.24 * Math.cos(f), C[1] + 6.24 * Math.sin(f)]; }); S.b("kursun").duz(ofset(D, 0.36), [bos], G + 12.95, KUR); S.torna("kursun", C, [[R + 0.3, y - 0.16], [R + 0.26, y], [R + 0.06, y + 0.1]], 64); S.kubbe(C, y, R, HK, cep ? 56 : 80);
    const q = (t, f, e = 0.012) => [C[0] + (R + e) * Math.cos(t) * Math.cos(f), C[1] + (R + e) * Math.cos(t) * Math.sin(f), y + (HK + e) * Math.sin(t)]; for (let i = 0; i < n; i++) { const f = (i / n) * P2; for (let j = 0; j < 8; j++) cubuk(S, "rsDuz", q((j / 8) * 1.5, f), q(((j + 1) / 8) * 1.5, f), 0.03, KUR, 4); if (!cep) for (const t of [0.42, 0.8, 1.12]) cubuk(S, "rsDuz", q(t + (i % 2) * 0.02, f), q(t + (i % 2) * 0.02, f + P2 / n), 0.016, kar(KUR, 0.8), 3); }
    S.torna("kursun", C, [[0.6, y + HK - 0.06], [0.42, y + HK + 0.1], [0.2, y + HK + 0.16]], 20); S.alem(C, y + HK + 0.05, 1.25);
  }
  return o;
}
