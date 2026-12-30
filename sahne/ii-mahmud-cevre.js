// Sultan II. Mahmud Türbesi'nin çevresi: Divanyolu'ndaki kemerli mermer duvar, hazire kapısı, yuvarlak sebil, taş yol, şimşirler ve kabirler.
// Duvarın kapı ve sebil düzeni fotoğraflardan, yeri haritadan; hazirede tek tek kabirlerin yeri temsilîdir.
import { renk, B, ccw, cepheYap, temel, ofset, uz } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN } from "./bursa-ortak.js";
import { ag } from "./barok-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { DA, ZR, KOL, halka, kemerli, cok } from "./ii-mahmud-ortak.js";

const BM = renk("#e0daca"), KB = -20.4, GH = 2.42, SB = -34, SR = 3.35, SA = DA + 0.7, DOGU = -57; // kapı ekseni, sebil ekseni, yarıçapı, merkezi; duvarın doğu ucu
export const SEBIL_DOLU = (P) => [ccw([[DA, -25.4], [6.5, -25.4], [6.5, -42.6], [DA, -42.6]].map((q) => P(...q))), ccw([[DA - 0.1, -9], [DA + 0.6, -9], [DA + 0.6, KB + 1.6], [DA - 0.1, KB + 1.6]].map((q) => P(...q)))];

export function imCevre(S, o) {
  const { P, G } = o, r = rasgele(1840), M = "imMermer", DZ = "imDuz", T = renk("#d5cfc0"), KU = renk("#9da3a7"), z0 = G + ZR, u = P(1, 0), v = P(0, 1), KN = -30.75, KD = -37.25;
  const H = 4.35, W1 = 1.2, Y1 = 1.15, H1 = 2.5;
  seki(); parca(-9.1, KB + GH, 4); kapi(); parca(KB - GH, KN, 4); sebil(); parca(KD, -42.6, 2, 0.55); parca(-42.6, DOGU, 8); yan(); hazire(); cadde();

  // Kemerli duvar parçası: plasterler, özengi, kemer silmesi, kilit taşı, saçak
  function parca(b0, b1, n, ek = 0) {
    const h = H + ek, a = P(DA, b0), b = P(DA, b1), L = uz(a, b), p = L / n, w = Math.min(ek ? 1.35 : W1, p - 0.62), hh = H1 + ek * 0.8, F = yuz(S, a, b, z0), I = yuz(S, P(DA + 0.5, b1), P(DA + 0.5, b0), z0), sp = Y1 + hh - w / 2;
    cepheYap(S, M, a, b, z0 - 0.9, h + 0.9, Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * p, w, y: Y1 + 0.9, h: hh, t: "yuvarlak", c: null, iz: "yok" })), { r: BM, kalin: 0.5, cam: false });
    for (const [K, s] of [[F, 1], [I, -1]]) {
      for (let i = 0; i < n; i++) { const x = s * (-L / 2 + (i + 0.5) * p); K.sek(DZ, sekilN(halka(x, sp, w / 2 + 0.02, w / 2 + 0.17, 14)), 0, 0.05, T); K.sek(DZ, sekilN(halka(x, sp, w / 2 + 0.17, w / 2 + 0.25, 14)), 0, 0.09, T); K.sek(DZ, sekilN([[x - 0.08, sp + w / 2], [x + 0.08, sp + w / 2], [x + 0.12, sp + w / 2 + 0.34], [x - 0.12, sp + w / 2 + 0.34]]), 0.02, 0.13, T); if (s > 0) { const sh = sekilN(kemerli(x, w, Y1, hh, 14)); K.pano("imIzgara2", sh, -0.22); if (ek) K.pano("imKoyu", sh, -0.45); } }
      for (let i = 0; i <= n; i++) { const x = s * (-L / 2 + i * p), e = i === 0 ? s : i === n ? -s : 0, q = p - w - 0.12, k = e ? q / 2 : q; K.kutu(M, x + (e * q) / 4, Y1, 0.05, k, sp - Y1, 0.1, T); K.kutu(DZ, x + (e * q) / 4, sp - 0.12, 0.08, k + 0.06, 0.12, 0.17, T); K.kutu(DZ, x + (e * q) / 4, Y1, 0.08, k + 0.05, 0.12, 0.16, T); }
      K.kutu(M, 0, 0, 0.07, L, Y1 - 0.14, 0.14, T); K.kutu(DZ, 0, Y1 - 0.14, 0.1, L, 0.12, 0.22, T); K.kutu(DZ, 0, h - 0.55, 0.03, L, 0.08, 0.07, T); K.kutu(DZ, 0, h - 0.18, 0.1, L, 0.1, 0.2, T); K.kutu(DZ, 0, h - 0.08, 0.16, L, 0.1, 0.32, T);
    }
    S.b("kursun").dort(...[[DA - 0.36, b0], [DA - 0.36, b1], [DA + 0.25, b1], [DA + 0.25, b0]].map((q, i) => [...P(...q), z0 + h + (i < 2 ? 0.04 : 0.24)]), [0, 0, L / 3, 0, L / 3, 0.3, 0, 0.3], KU); S.b("kursun").dort(...[[DA + 0.86, b1], [DA + 0.86, b0], [DA + 0.25, b0], [DA + 0.25, b1]].map((q, i) => [...P(...q), z0 + h + (i < 2 ? 0.04 : 0.24)]), [0, 0, L / 3, 0, L / 3, 0.3, 0, 0.3], KU);
    if (!ek) (S.duvarHat ||= []).push([a, b]);
  }
  function kapi() {
    const a = P(DA - 0.12, KB + GH), b = P(DA - 0.12, KB - GH), w = 2.25, h = 3.95, hh = 5.45, F = yuz(S, a, b, z0), I = yuz(S, P(DA + 0.68, KB - GH), P(DA + 0.68, KB + GH), z0), sp = h - w / 2; cepheYap(S, M, a, b, z0 - 0.9, hh + 0.9, [{ x: GH, w, y: 0.9, h, t: "yuvarlak", c: null, iz: "yok" }], { r: BM, kalin: 0.8, cam: false });
    for (const K of [F, I]) { for (const e of [-1, 1]) { K.kutu(M, e * 1.98, 0, 0.1, 0.8, 1.0, 0.2, T); K.kutu(DZ, e * 1.98, 1, 0.13, 0.88, 0.12, 0.28, T); K.kutu(M, e * 1.98, 1.12, 0.07, 0.66, 3.1, 0.15, T); K.kutu(DZ, e * 1.98, 1.12, 0.1, 0.76, 0.16, 0.2, T); K.kutu(DZ, e * 1.98, 4.16, 0.1, 0.78, 0.16, 0.24, T); K.kutu(DZ, e * (w / 2 + 0.1), sp - 0.12, 0.08, 0.32, 0.14, 0.2, T); }
      K.sek(DZ, sekilN(halka(0, sp, w / 2 + 0.01, w / 2 + 0.17)), 0, 0.06, T); K.sek(DZ, sekilN(halka(0, sp, w / 2 + 0.17, w / 2 + 0.28)), 0, 0.11, T); K.sek(DZ, sekilN([[-0.1, h], [0.1, h], [0.15, h + 0.34], [-0.15, h + 0.34]]), 0.02, 0.17, T); K.kutu(DZ, 0, 4.34, 0.1, GH * 2, 0.12, 0.22, T); for (const [y, z] of [[4.98, 0.2], [5.1, 0.36], [5.22, 0.56]]) K.kutu(DZ, 0, y, z / 2, GH * 2 + z * 2, 0.13, z, T); K.dik("imFriz", -1.1, 1.1, 4.5, 4.95, 0.02); }
    const q = [[DA - 0.75, KB + 3.05], [DA - 0.75, KB - 3.05], [DA + 1.3, KB - 3.05], [DA + 1.3, KB + 3.05]], t = [[DA + 0.28, KB + 1.6], [DA + 0.28, KB - 1.6]]; const kt = (x) => { S.b("kursun").dort(...x.map(([p, y]) => [...P(...p), z0 + y]), [0, 0, 1.4, 0, 1.4, 0.4, 0, 0.4], KU); }; kt([[q[0], 5.36], [q[1], 5.36], [t[1], 5.8], [t[0], 5.8]]); kt([[q[2], 5.36], [q[3], 5.36], [t[0], 5.8], [t[1], 5.8]]); kt([[q[1], 5.36], [q[2], 5.36], [t[1], 5.8], [t[1], 5.8]]); kt([[q[3], 5.36], [q[0], 5.36], [t[0], 5.8], [t[0], 5.8]]);
    // Işınlı yelpaze, içeri açık iki kanat
    F.dik("imKapiYel", -w / 2, w / 2, sp, h, -0.4); F.kutu("demir", 0, sp - 0.05, -0.4, w, 0.1, 0.1, renk("#2b3834"));
    for (const e of [-1, 1]) { const a0 = F.at(e * (w / 2 - 0.03), -0.42), a1 = F.at(e * (w / 2 + 0.05), -1.52), K = e > 0 ? yuz(S, a1, a0, z0) : yuz(S, a0, a1, z0); K.dik("imKapi", -K.l / 2, K.l / 2, 0.05, sp - 0.06, 0.02); for (const x of [-K.l / 2, K.l / 2]) K.kutu("demir", x, 0.05, 0, 0.07, sp - 0.1, 0.07, renk("#2b3834")); }
    for (const [e, y] of [[-1, 1.75], [1, 1.95]]) F.kutu("imPirinc", e * 1.98, y, 0.16, 0.42, 0.62, 0.03);
  }
  // Yarım yuvarlak sebil: yüksek kaide, Dor sütunları, demir şebeke, kurşun külah
  function sebil() {
    const c = P(SA, SB), t0 = Math.atan2(-u[1], -u[0]), n = 5, ac = Math.PI * 0.94, nk = (t, q) => [c[0] + q * Math.cos(t0 + t), c[1] + q * Math.sin(t0 + t)], tor = (ad, L, k = T) => S.torna(ad, c, L.map(([q, y]) => [q, z0 + y]), 64, k, 6);
    tor(M, [[SR + 0.2, -1.3], [SR + 0.2, 0.18], [SR + 0.1, 0.3], [SR + 0.08, 1.2], [SR + 0.2, 1.28], [SR + 0.2, 1.4], [SR - 0.7, 1.42]], B); tor("imKoyu", [[SR - 0.75, 1.3], [SR - 0.75, 4.6]]);
    tor(DZ, [[SR - 0.5, 4.38], [SR + 0.04, 4.38], [SR + 0.04, 4.62], [SR + 0.1, 4.66], [SR + 0.1, 5.02], [SR + 0.2, 5.08], [SR + 0.2, 5.2], [SR + 0.5, 5.26], [SR + 0.56, 5.44], [SR + 0.4, 5.48]]); tor("kursun", [[SR + 0.6, 5.44], [SR + 0.3, 5.62], [1.2, 6.15], [0.18, 6.4], [0.12, 6.7], [0.22, 6.86], [0.02, 7.15]], KU);
    for (let i = 0; i < 40; i++) { const t = -ac / 2 + (ac * (i + 0.5)) / 40, p = nk(t, SR + 0.17); S.kutu(DZ, p, [-Math.sin(t0 + t), Math.cos(t0 + t)], z0 + 5.09, 0.13, 0.14, 0.1, T); }
    for (let i = 0; i <= n; i++) { const t = -ac / 2 + (ac * i) / n, p = nk(t, SR - 0.13); S.kutu(DZ, p, [-Math.sin(t0 + t), Math.cos(t0 + t)], z0 + 1.4, 0.62, 0.6, 0.12, T); S.torna(M, p, [[0.29, z0 + 1.52], [0.3, z0 + 1.6], [0.25, z0 + 1.68], [0.24, z0 + 2.6], [0.205, z0 + 4.05], [0.23, z0 + 4.08], [0.21, z0 + 4.12], [0.29, z0 + 4.24]], 20, T, 0.6); S.kutu(DZ, p, [-Math.sin(t0 + t), Math.cos(t0 + t)], z0 + 4.24, 0.62, 0.6, 0.15, T);
      if (i < n) { const t2 = t + ac / n, A = nk(t + 0.06, SR - 0.2), E = nk(t2 - 0.06, SR - 0.2), K = yuz(S, A, E, z0), l = K.l / 2; K.dik("imSebil", -l, l, 1.42, 4.38, 0.02); for (const x of [-l, l]) K.kutu("demir", x, 1.42, 0, 0.07, 2.96, 0.07, renk("#4e2a22")); } }
    for (let k = 0; k < 6; k++) S.torna(M, c, [[SR + 0.75 + k * 0.36, z0 - 0.16 * k - 0.5], [SR + 0.75 + k * 0.36, z0 - 0.16 * k + 0.01], [0.5, z0 - 0.16 * k + 0.012]], 56, T, 6);
    // Arkadaki sebil odaları
    const D = ccw([[DA + 0.45, -25.4], [6.5, -25.4], [6.5, -42.6], [DA + 0.45, -42.6]].map((q) => P(...q))), TS = "imTas", K0 = renk("#efe6da"); D.forEach((a, i) => { const b = D[(i + 1) % 4], l = uz(a, b), m = o.ab((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if (m[0] < -3) { return cepheYap(S, M, a, b, z0 - 0.5, 4.8, [], { r: BM, kalin: 0.02, cam: false }); } const n2 = Math.round(l / 3.4), L = Array.from({ length: n2 }, (_, k) => ({ x: ((k + 0.5) * l) / n2, w: 1.2, y: 1.2, h: 2.1, t: "duz", c: "#dcd4c6", cm: DZ, cg: 0.14, iz: "yok" })), Y = yuz(S, a, b, z0); cepheYap(S, TS, a, b, z0, 4.75, L, { r: BM, kalin: 0.45, cam: false }); for (const w of L) { Y.dik("imIzgara2", w.x - l / 2 - 0.6, w.x - l / 2 + 0.6, 1.2, 3.3, -0.06, [0, 0, 1, 0.8]); Y.dik("imKoyu", w.x - l / 2 - 0.6, w.x - l / 2 + 0.6, 1.2, 3.3, -0.35); } }); temel(S, TS, D, z0, K0); for (const [y, h2, d] of [[0, 0.7, 0.12], [4.35, 0.16, 0.16], [4.51, 0.2, 0.34]]) S.silme(TS, D, z0 + y, h2, d, K0);
    { const e = ofset(D, 0.38), y = z0 + 4.74, m = [P(1.5, -28), P(1.5, -40)], ds = (q) => (o.ab(...q)[1] > SB ? m[0] : m[1]); e.forEach((a, i) => { const b = e[(i + 1) % 4]; S.b("kursun").dort([...a, y], [...b, y], [...ds(b), y + 1], [...ds(a), y + 1], [0, 0, 3, 0, 3, 1.4, 0, 1.4], KU); }); }
  }
  // Duvarın önündeki mermer seki ve basamaklar
  function seki() { for (const [b0, b1] of [[-10.6, SB + 3], [SB - 3, DOGU]]) for (let k = 0; k < 6; k++) { const e = DA - 1.35 - k * 0.36; S.kutu(M, P((e + DA + 0.4) / 2, (b0 + b1) / 2), v, z0 - 0.16 * k - 0.6, Math.abs(b1 - b0), DA + 0.4 - e, 0.6 + 0.005, T); } }
  function duz(a, b, H2, k = 0.4) { const A = P(...a), E = P(...b), l = uz(A, E); cepheYap(S, "imTas", A, E, z0 - 1, H2 + 1, [], { r: BM, kalin: k, cam: false }); const Y = yuz(S, A, E, z0); Y.kutu("imDuz", 0, H2, -k / 2, l, 0.14, k + 0.2, T); (S.duvarHat ||= []).push([A, E]); }
  function yan() { duz([DA + 0.4, DOGU], [31, DOGU], 2.9); duz([31, DOGU], [31, 14.4], 2.9); duz([31, 14.4], [22.6, 14.4], 2.9); duz([15.2, 14.4], [4.6, 11], 2.4); }

  // Yuvarlak kabir taşı: tepesi basık kubbeli gövde; satır kuşakları (yazıları okunamadığından boş), yıldız ve yaprak kabartması kaplamadan
  function sutunce(p, y, h, q, t, tip, yon) {
    const n = S.cep ? 12 : 22, a0 = Math.atan2(yon[1], yon[0]) - Math.PI, K = [[q * 1.02, 0], [q * 1.02, h * 0.17], [q * 0.95, h * 0.2], [q * 0.93, h * 0.94], [q * 0.8, h * 0.98], [q * 0.4, h], [0.004, h + 0.01]]; S.torna(DZ, p, [[q * 1.35, y], [q * 1.38, y + 0.05], [q * 1.2, y + 0.1], [q * 1.08, y + 0.13]], n, t);
    ag(S.b("imSutun"), (i, j) => { const f = a0 + (i / n) * 6.28319; return [p[0] + K[j][0] * Math.cos(f), p[1] + K[j][0] * Math.sin(f), y + 0.12 + K[j][1]]; }, n, K.length - 1, t, (i, j) => [(i / n) * 0.5 + tip * 0.5, Math.min(0.995, K[j][1] / h)]);
  }
  // Dört köşe taş: asma kabartmalı yüz, omuz ve tomurcuk tepelik
  function dikme(p, y, h, w, t, yon) { const yn = [-yon[1], yon[0]], A = [p[0] + yon[0] * w * 0.25 - yn[0] * w / 2, p[1] + yon[1] * w * 0.25 - yn[1] * w / 2], E = [A[0] + yn[0] * w, A[1] + yn[1] * w]; S.kutu(DZ, p, yn, y, w * 1.35, w * 0.75, 0.12, t); S.kutu(M, p, yn, y + 0.12, w, w * 0.5, h, t); S.kutu(DZ, p, yn, y + 0.12 + h, w * 1.16, w * 0.64, 0.07, t); S.kutu(DZ, p, yn, y + 0.19 + h, w * 0.8, w * 0.42, 0.08, t); S.torna(DZ, p, [[w * 0.12, y + h + 0.26], [w * 0.24, y + h + 0.33], [w * 0.2, y + h + 0.43], [w * 0.07, y + h + 0.5], [w * 0.1, y + h + 0.54], [0.004, y + h + 0.61]], 12, t); const F = yuz(S, A, E, y); F.dik("imSarmal", -w * 0.44, w * 0.44, 0.16, 0.08 + h, 0.006); }
  // Kabir tipleri: 0 lahit ve iki sütun, 1 lahit ve asma kabartmalı taşlar, 2 çerçeveli toprak kabir ve sütun, 3 lahit üstü sırtlı sanduka
  function mezar(a, b, tip, s) {
    const m = P(a, b), t = renk(["#e4dfd2", "#d2ccbe", "#ece8dc", "#c4beb0"][(r() * 4) | 0]), g = z0, W = (x, y = 0) => [m[0] + v[0] * x + u[0] * y, m[1] + v[1] * x + u[1] * y], L = 2.3 * s, E = 1.05 * s, bt = r() < 0.5 ? 0 : 1, dv = (e) => [v[0] * e, v[1] * e]; // uzun eksen doğu-batı, baş batıda
    S.kutu(DZ, m, v, g - 0.3, L + 0.72, E + 0.72, 0.36, t); S.kutu(DZ, m, v, g + 0.06, L + 0.42, E + 0.42, 0.1, t);
    if (tip !== 2) { const h = 0.95 * s; S.kutu(DZ, m, v, g + 0.16, L + 0.22, E + 0.22, 0.08, t); S.kutu(DZ, m, v, g + 0.24, L + 0.1, E + 0.1, 0.06, t); S.kutu(M, m, v, g + 0.3, L, E, h - 0.38, t); S.kutu(DZ, m, v, g + h - 0.08, L + 0.1, E + 0.1, 0.07, t); S.kutu(DZ, m, v, g + h - 0.01, L + 0.26, E + 0.26, 0.1, t); const kt = bt * 0.5, U = (q) => [0, kt, q, kt, q, kt + 0.5, 0, kt + 0.5];
      for (const e of [-1, 1]) { S.b("imLahit").dort(...[[-L / 2, 0.3], [L / 2, 0.3], [L / 2, h - 0.08], [-L / 2, h - 0.08]].map(([x, z]) => [...W(x * -e, e * (E / 2 + 0.006)), g + z]), U(0.68), t); S.b("imLahit").dort(...[[-E / 2, 0.3], [E / 2, 0.3], [E / 2, h - 0.08], [-E / 2, h - 0.08]].map(([x, z]) => [...W(e * (L / 2 + 0.006), x * e), g + z]), [0.69, kt, 1, kt, 1, kt + 0.5, 0.69, kt + 0.5], t); }
      if (tip === 3) { const y = g + h + 0.09; S.kutu(DZ, m, v, y, L * 0.62, E * 0.76, 0.1, t); S.kutu(M, m, v, y + 0.1, L * 0.58, E * 0.66, 0.16, t); for (const e of [-1, 1]) { S.b(M).dort([...W(-L * 0.29, e * E * 0.33), y + 0.26], [...W(L * 0.29, e * E * 0.33), y + 0.26], [...W(L * 0.29), y + 0.46], [...W(-L * 0.29), y + 0.46], [0, 0, 0.6, 0, 0.6, 0.15, 0, 0.15], t); S.b(M).dort([...W(e * L * 0.29, -E * 0.33), y + 0.26], [...W(e * L * 0.29, E * 0.33), y + 0.26], [...W(e * L * 0.29), y + 0.46], [...W(e * L * 0.29), y + 0.46], [0, 0, 0.2, 0, 0.1, 0.1, 0.1, 0.1], t); } }
      for (const [e, k] of [[1, 1], [-1, 0.84]]) { const y = g + h + 0.09, hh = (1.45 + r() * 0.5) * s * k; if (tip !== 1) sutunce(W(e * L * 0.39), y, hh, 0.17 * s, t, bt, dv(e)); else dikme(W(e * L * 0.4), y, hh * 0.86, 0.46 * s, t, dv(e)); }
    } else { for (const e of [-1, 1]) S.kutu(M, W(0, e * E * 0.5), v, g + 0.1, L, 0.12, 0.34, t); for (const e of [-1, 1]) S.kutu(M, W(e * L * 0.5), u, g + 0.1, E, 0.12, 0.34, t); ot(S.b("imBitki"), [...m, g + 0.12], 0.42, r, [renk("#4c6b2f"), renk("#5d7c38"), renk("#3f5a28")], 26); sutunce(W(L * 0.42), g + 0.1, (1.5 + r() * 0.4) * s, 0.155 * s, t, bt, v); sutunce(W(-L * 0.42), g + 0.1, 1.15 * s, 0.14 * s, t, 1 - bt, dv(-1)); }
  }
  // Budanmış şimşir çit: pürüzlü yastık ve yaprak öbekleri
  function cit(a, b) {
    const A = P(...a), E = P(...b), l = uz(A, E), n = Math.ceil(l / 0.4), d = [(E[0] - A[0]) / l, (E[1] - A[1]) / l], e = [-d[1], d[0]], K = [[-0.36, 0], [-0.41, 0.3], [-0.38, 0.55], [-0.24, 0.68], [0, 0.71], [0.24, 0.68], [0.38, 0.55], [0.41, 0.3], [0.36, 0]], Y = S.b("imBitki"), C = S.b("imCit"), koyu = renk("#ffffff"), yp = ["#4d7030", "#5b7f36", "#3c5a26", "#46682b"].map(renk);
    const yer = (t, x, y) => [A[0] + d[0] * t + e[0] * x, A[1] + d[1] * t + e[1] * x, z0 - 0.05 + y];
    const pr = Array.from({ length: n + 1 }, (_, i) => { const u = i === 0 || i === n ? 0.8 : 1; return K.map(([x, y]) => yer((i * l) / n, x * u * (0.95 + r() * 0.1), y * u * (0.96 + r() * 0.08))); });
    for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) C.dort(pr[i][j], pr[i + 1][j], pr[i + 1][j + 1], pr[i][j + 1], [i * 0.5, j * 0.25, i * 0.5 + 0.5, j * 0.25, i * 0.5 + 0.5, j * 0.25 + 0.25, i * 0.5, j * 0.25 + 0.25], koyu);
    for (const [p, s] of [[pr[0], 1], [pr[n], 0]]) for (let j = 0; j < 4; j++) { const q = [p[j], p[j + 1], p[7 - j], p[8 - j]]; C.dort(...(s ? q : q.reverse()), [0, 0, 0.2, 0, 0.2, 0.9, 0, 0.9], koyu); } // uç kapakları
    for (let i = 0; i < l * (S.cep ? 12 : 60); i++) { const j = r() * 8, k = Math.floor(j), g = j - k, a0 = K[k], b0 = K[k + 1]; ot(Y, yer(r() * l, a0[0] + (b0[0] - a0[0]) * g, a0[1] + (b0[1] - a0[1]) * g - 0.03), S.cep ? 0.16 : 0.1, r, yp, S.cep ? 2 : 3); }
  }
  function hazire() {
    for (const L of [[[-2.4, -18.7], [9, -19]], [[11, -19.1], [25.6, -19.6]], [[-2.4, -22.2], [9.5, -22.5]], [[11.5, -22.6], [25.4, -22.9]], [[26.2, -24.2], [26.2, -40]], [[25.6, -18.4], [25.6, -5.6]]]) cit(...L);
    const dolu = (a, b) => (b > -25.9 - 0.5 && 0) || (a < 8.2 && b < -24.6 && b > -44) || (cok(a, b) < 12.4) || (a > 13.6 && a < 24.2 && b > -15.2) || (Math.hypot(a - 7.8, b + 16.4) < 1.3) || (Math.hypot(a - 15.6, b + 16.2) < 1.3); let k = 0;
    for (const [a0, a1, b0, b1] of [[-1.6, 12.6, -17.1, -11.5], [14.6, 24.4, -16.9, -16.8], [9.8, 24.6, -55, -24.9], [-1.8, 7.4, -55.4, -45], [4.6, 8, -23.7, -23.6]]) for (let b = b0; b <= b1; b += 3.55) for (let a = a0; a <= a1; a += 2.15) { if (dolu(a, b) || r() < 0.1) continue; mezar(a + (r() - 0.5) * 0.25, b + (r() - 0.5) * 0.4, [0, 2, 3, 0, 1, 2, 0, 3, 2, 0, 1][k++ % 11], 0.86 + r() * 0.16); }
    // Alçak yer örtüsü
    for (let i = 0; i < (S.cep ? 1100 : 5200); i++) { const a = -2.6 + r() * 29, b = -56 + r() * 45; if (dolu(a, b) || (Math.abs(b + 20.8) < 2.2) || a > 25.4) continue; ot(S.b("imBitki"), [...P(a, b), z0], 0.14 + r() * 0.16, r, [renk("#4c6b2f"), renk("#5f7d3a"), renk("#3f5a28"), renk("#76833f")], 5); }
    // Demir parmaklıklı aile sofası
    const q = [[8.7, -30.2], [14, -30.2], [14, -37.8], [8.7, -37.8]]; q.forEach((p, i) => { const e = q[(i + 1) % 4]; S.korkuluk([P(...p), P(...e)], z0, 1.25, 0.14, renk("#1c2a26")); });
    for (const [a, b, s] of [[1.2, -23.8, 0.9], [10.2, -23.6, 0.8], [24, -18.2, 0.9], [22, -24, 1], [6.2, -17.6, 0.8]]) { const m = P(a, b); for (let i = 0; i < (S.cep ? 16 : 46); i++) { const t = r() * 6.28, e = Math.sqrt(r()) * 0.55 * s, h = (0.1 + r() * 0.95 * (1 - (e / (0.75 * s)) ** 2)) * s; ot(S.b("imBitki"), [m[0] + Math.cos(t) * e, m[1] + Math.sin(t) * e, z0 + h], 0.24 * s, r, [renk("#4c6b2f"), renk("#5d7c38"), renk("#3f5a28"), renk("#6d8a42")], 6); } for (let i = 0; i < 9; i++) { const t = r() * 6.28, e = r() * 0.6 * s, h = z0 + (0.6 + r() * 0.75) * s; S.torna("imBitki", [m[0] + Math.cos(t) * e, m[1] + Math.sin(t) * e], [[0.01, h], [0.05, h + 0.025], [0.045, h + 0.06], [0.01, h + 0.075]], 6, renk(["#d9708a", "#e59aa8", "#c94b5f", "#f0e2d8"][(r() * 4) | 0])); } }
  }
  // Kaldırım babaları ve oturma sıraları
  function cadde() { for (let b = 12; b > -56; b -= 2.6) { const m = P(-13.1, b), y = S.h(...m); S.torna("demir", m, [[0.13, y], [0.13, y + 0.1], [0.075, y + 0.16], [0.065, y + 0.55], [0.1, y + 0.6], [0.06, y + 0.66], [0.12, y + 0.76], [0.1, y + 0.86], [0.01, y + 0.92]], 12, renk("#20262a")); } for (const b of [-13, -15.4, -24, -27]) { const m = P(-8.2, b), y = S.h(...m); for (const [a, h] of [[-0.18, 0.42], [0, 0.42], [0.18, 0.42]]) S.kutu("imKepenk", P(-8.2 + a, b), v, y + h, 1.6, 0.14, 0.045, renk("#c99a78")); for (const h of [0.6, 0.78]) S.kutu("imKepenk", P(-7.92, b), v, y + h, 1.6, 0.04, 0.13, renk("#c99a78")); for (const e of [-0.7, 0.7]) { S.kutu("demir", P(-8.1, b + e), u, y, 0.5, 0.06, 0.42, renk("#20262a")); S.kutu("demir", P(-7.88, b + e), u, y, 0.05, 0.06, 0.92, renk("#20262a")); } } }
}
