// AHMED KUDDÛSÎ MAKAMI (Bor, Niğde): dört yol ağzında sekizgen, koyu kesme taş görünümlü yapı; geniş dişli saçak, sekizgen kasnak ve yeşil kubbe.
// Dayanak: Commons'taki tek serbest fotoğraf (Dosseman, 4 Mayıs 2019, CC BY-SA 4.0; güneydoğudan). Üç basamak ve 1985 açılışı: Niğde İl Kültür ve Turizm Müdürlüğü, Türbeler.
// Ölçüler fotoğraf oranından (yapı çapı 8,2 m kabulüyle). Fotoğrafta görünmeyen üç yüz, görünenlerin sırasıyla sürdürüldü. İç mekânın fotoğrafı yok: içerisi modellenmedi.
import { komsu, turler } from "./bulut-c-cevre.js";
import { ccw } from "./yapi.js";
import { duz, cevre } from "./mihrisah-ortak.js";
import { P2, UV, kar, cokgen, cubuk, ag, B, renk } from "./barok-ortak.js";
import { kbMalzeme, TAS, KORN, TAMB, KIR, KUB, KAI, YES, TRV, DEM, DOG, BRZ } from "./kuddusi-doku.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { kbTas: { tane: 0.4, liken: 0.25, iz: 0.35, lk: [0.33, 0.32, 0.28] }, kbDuz: { tane: 0.35, liken: 0.2, iz: 0.3, lk: [0.33, 0.32, 0.28] }, kbSiva: { tane: 0.3, liken: 0.12, iz: 0.35, lk: [0.33, 0.32, 0.28] }, kbTugla: { tane: 0.35, liken: 0.2, iz: 0.25, lk: [0.33, 0.32, 0.28] } };

const D2 = Math.PI / 180, AP = 3.79, PL = 0.72, T5 = Math.tan(Math.PI / 8), FAZ = -32.5 * D2, KP = 1; // yüz 0: 122,5° sağır, 1: kapı (77,5°)
const yon = (az) => [Math.sin(az * D2), Math.cos(az * D2)];
// Çevre korkuluğu: her kenar bir yöne dik doğru [azimut, uzaklık]
const CV = [[145, 7], [77.5, 8], [10, 7.4], [302, 7], [225, 7.2]];
const KUY = [[-28.8, 13.9], [-24.9, 10.5], [-21.6, 14.2], [-18.3, 11.3], [-15.6, 14.3], [-22.8, 20.7]], DUK = [[-9.1, 17.3], [-4, 34.5], [-10.1, 36.3], [-15.2, 19]];

export function kuddusi(S) {
  const Z = S.ham(0, 0), cep = !!S.cep, r = S.r.bind(S), sek = (a) => cokgen(8, a, FAZ), Q = (x, y, h) => [x, y, Z + h], n = yon(77.5), t = [-n[1], n[0]], K = (u, v, h) => [n[0] * u + t[0] * v, n[1] * u + t[1] * v, Z + h]; let kat = Z;
  const cv = CV.map(([a, d], i) => { const [b, e] = CV[(i + 4) % 5], p = yon(a), q = yon(b), D = p[0] * q[1] - p[1] * q[0]; return [(d * q[1] - e * p[1]) / D, (e * p[0] - d * q[0]) / D]; }); // i. köşe: i-1 ile i kenarının kesişimi
  const ic = (P, x, y, m = 0) => P.every((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return ((q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0])) / l > m; });
  const o = {
    merkez: [0, 0], yari: 5.6, on: yon(145), tepe: 9.2, vakit: "ogle", insanOto: 0, duz: [12, 27], yayDar: [-12, 12], bakis: { u: yon(139), e: 0.06, d: 15.5 }, hedefKay: [0, 0], get icKat() { return kat; }, T: (x, y) => [x, y],
    dolu: [ccw(sek(AP)), ccw(KUY), ccw(DUK)], alan: [["kaldirimZ", ccw([[-13, -11], [12.5, -11], [13, 12], [-13, 9]])]], engeller: [], sil: (b) => { const [x, y] = b.m; return Math.hypot(x + 22, y - 14) < 9 || Math.hypot(x + 10, y - 27) < 9 || Math.hypot(x, y) < 9; },
    agac: [["cam", 4.4, 13.4, 1.15, "karacam"], ["cam", 8.2, 15.2, 1.3, "karacam"], ["cam", 1.2, 16.4, 1.2, "karacam"], ["cam", 12.2, 13.2, 1.2, "karacam"], ["cam", -4.6, 17.4, 1.05, "ladin"], ["cam", -9, 15.6, 0.95, "ladin"], ["cam", -13.4, 11.6, 1.0, "ladin"], ["cam", -16.6, 6.8, 1.15, "karacam"], ["cinar", 15, 18, 1.0], ["cam", -31, 24, 1.1], ["cam", -27, 26, 0.95], ["cam", -36, 21, 1.15], ["cam", -13.5, 40, 1], ["cam", -17.5, 25.5, 0.9]],
    yuru: [...n.map((v) => v * 12), ...n.map((v) => v * 6)], icMalzeme: () => yasli(kbMalzeme(S.cep), YAS),
    serbest: (x, y) => { kat = Z; const u = x * n[0] + y * n[1], v = x * t[0] + y * t[1]; if (ic(cv, x, y, -0.35)) { if (Math.abs(v) > 0.62 || u < AP + 0.35) return false; kat = Z + (u > 5.9 ? 0 : u > 5.55 ? PL / 3 : u > 5.2 ? (PL * 2) / 3 : PL); return true; } return undefined; },
    ziyaret: () => [
      { yol: [Q(17, -20, 3.6), Q(11.5, -15, 2.2), Q(8.8, -12, 1.75)], bak: Q(0, 0, 3.9), ad: "Ahmed Kuddûsî Makamı", yazi: "Borlu mutasavvıf ve şair Ahmed Kuddûsî’nin hatırası için Bor’un girişindeki dört yol ağzına yapılan bu makam 13 Ekim 1985’te açıldı. Kabri Bor Mezarlığı’ndadır." },
      { yol: [Q(5, -11.5, 1.7), Q(1.4, -9.2, 1.7)], bak: Q(0.4, -3.6, 2.5), ad: "Pencereler", yazi: "Sekiz yüzde yuvarlak kemerli pencereler ile tuğla örgülü sağır kemerler sıralanır. Koyu taşların arasındaki kiremit rengi kuşak kemeri çerçeveler; buzlu camlarda çiçek süslemeleri vardır." },
      { yol: [Q(6.5, -9.8, 1.7), Q(11, -9.5, 1.9)], bak: Q(0, 0, 6.6), ad: "Saçak ve kubbe", yazi: "Geniş saçağın altında üç sıra diş dolanır. Üstte sekizgen kasnak ve yeşil kubbe yükselir. Yapı iki katlıdır; alt katı toprağın altındadır." },
      { yol: [Q(12.5, -3, 1.7), K(11, 0, 1.7), K(8.9, 0, 1.68)], bak: K(3.8, 0, 2.15), ad: "Kapıda", yazi: "Makama üç basamakla çıkılır. Ahmed Kuddûsî şiirlerini halkın anlayacağı bir dille yazmıştır. Burada durulur, ruhuna Fâtiha okunur." }
    ],
    insan: () => [[...K(9.6, 0.5, 0).slice(0, 2), Z, [0, 0], "dua", "amca"], [-8.6, -10, Z, [0, 0], "bagli", "ceketli", 1]],
    yap: () => { turler(S, o); govde(); kasnak(); kaide(); korkuluk(); bitki(); bufe(); dukkan(); }
  };
  return o;

  // Taş dizili kemer halkası: L yarıçap r0..r1, üzengi ys, alt y0; taşlar arası koyu derz
  function halka(F, ad, y0, ys, r0, r1, z, c, tk = 11, ara = 0.34) {
    const g = 0.008, V = (R, a, d) => F.V(R * Math.cos(a), ys + R * Math.sin(a), d), Y = S.b(ad), uv = (R, a) => [(R * Math.cos(a) + F.ds) / 4, (ys + R * Math.sin(a)) / 4];
    const m = cep ? 1 : 2; for (let i = 0; i < tk; i++) { const c1 = kar(c, 0.9 + r() * 0.18), a0 = (i * Math.PI) / tk + g / r1, a1 = ((i + 1) * Math.PI) / tk - g / r1; for (let k = 0; k < m; k++) { const p = a0 + ((a1 - a0) * k) / m, q = a0 + ((a1 - a0) * (k + 1)) / m; Y.dort(V(r0, q, z), V(r0, p, z), V(r1, p, z), V(r1, q, z), [...uv(r0, q), ...uv(r0, p), ...uv(r1, p), ...uv(r1, q)], c1); Y.dort(V(r1, p, 0), V(r1, q, 0), V(r1, q, z), V(r1, p, z), [0, 0, 0.05, 0, 0.05, 0.01, 0, 0.01], kar(c1, 0.8)); } for (const [a, s] of [[a0, 1], [a1, -1]]) { void s; Y.dort(V(r0, a, 0), V(r1, a, 0), V(r1, a, z), V(r0, a, z), [0, 0, 0.05, 0, 0.05, 0.01, 0, 0.01], kar(c1, 0.45)); } }
    const nb = Math.max(1, Math.round((ys - y0) / ara)); for (const s of [-1, 1]) for (let i = 0; i < nb; i++) { const h0 = y0 + ((ys - y0) * i) / nb + g, h1 = y0 + ((ys - y0) * (i + 1)) / nb - g; F.kut(ad, s > 0 ? r0 : -r1, s > 0 ? r1 : -r0, h0, h1, 0, z, kar(c, 0.9 + r() * 0.18)); }
  }
  // Köşede gönyeli dişler
  function dis(F, y, h, z0, z1, en, ara, c) { const l = F.l / 2 + z0 * T5, m = Math.round((2 * l) / ara); for (let i = 0; i < m; i++) { const x = -l + ((i + 0.5) * 2 * l) / m; F.kut("kbDuz", x - en / 2, x + en / 2, y, y + h, z0 - 0.02, z1, kar(c, 0.92 + r() * 0.2)); } }

  function govde() {
    const k = sek(AP), G = [0.414, 0.414, 0], Y3 = 3.43, YS = 2.35, KOY = kar(TAS, 0.33);
    k.forEach((p, i) => {
      const F = duz(S, p, k[(i + 1) % 8], Z + PL), l = F.l / 2, kp = i === KP, pen = i % 2 === 1 && !kp; F.ds = i * 1.37;
      const a = kp ? { x: 0, w: 1.04, y: 0, h: 2.87, dik: 0.52, p: 2 } : { x: 0, w: 0.66, y: 1.23, h: 1.45, dik: 0.33, p: 2 }, sg = { x: 0, w: 1.04, y: 1.04, h: 1.83, dik: 0.52, p: 2 };
      F.duvar("kbTas", -0.02, Y3 + 0.1, [kp ? a : pen ? a : sg], TAS);
      // Köşe ayakları ve yanındaki girintili şeritler
      for (const s of [-1, 1]) { const x = (u, v) => (s > 0 ? [u, v] : [-v, -u]); for (let j = 0; j < 6; j++) { const h0 = (j * Y3) / 6, h1 = ((j + 1) * Y3) / 6; F.kut("kbDuz", ...x(l - 0.24, l + 0.025), h0 + 0.012, h1 - 0.012, 0, 0.12, kar(TAS, 0.92 + r() * 0.18)); } F.kut("kbDuz", ...x(l - 0.3, l - 0.24), 0, Y3, 0, 0.004, KOY); F.kut("kbDuz", ...x(l - 0.4, l - 0.3), 0, Y3, 0, 0.03, kar(TAS, 0.95)); F.kut("kbDuz", ...x(l - 0.42, l - 0.4), 0, Y3, 0, 0.003, KOY); }
      // Kemer kuşakları: dışta gri, ortada kiremit rengi, içte gri taşlar
      halka(F, "kbDuz", 0, YS, 0.675, 0.86, 0.09, TAS, 11); F.kut("kbDuz", 0.86, 0.885, 0, YS, 0, 0.004, KOY); F.kut("kbDuz", -0.885, -0.86, 0, YS, 0, 0.004, KOY); halka(F, "kbKirmizi", 0, YS, 0.52, 0.64, 0.05, KIR, 9, 0.42); if (!kp) { halka(F, "kbDuz", 1.04, YS, pen ? 0.33 : 0.36, 0.515, 0.035, TAS, 9, 0.24); F.kut("kbKirmizi", -0.52, 0.52, 0.9, 1.04, 0, 0.07, KIR); F.kut("kbDuz", -0.515, 0.515, 1.045, 1.22, 0, 0.05, kar(TAS, 1.05)); }
      // Kazınmış büyük kemer izi ve üzengi silmesi
      { const m = cep ? 12 : 24, R = 1.0, q = Array.from({ length: m + 1 }, (_, j) => { const t = 0.12 + (j / m) * (Math.PI - 0.24); return [R * Math.cos(t), YS + 0.06 + R * 0.96 * Math.sin(t)]; }); F.boru("kbDuz", q, 0.002, 0.009, KOY, false, 4); for (let j = 1; j < 12; j++) { const t = (j / 12) * Math.PI; F.boru("kbDuz", [[0.85 * Math.cos(t), YS + 0.85 * Math.sin(t)], [R * Math.cos(t), YS + 0.06 + R * 0.96 * Math.sin(t)]], 0.001, 0.006, KOY, false, 3); } }
      for (const s of [-1, 1]) { const [x0, x1] = s > 0 ? [0.655, l - 0.4] : [-l + 0.4, -0.655]; F.silme("kbDuz", 2.27, [[0, 0], [0.05, 0.01], [0.055, 0.05], [0.09, 0.07], [0.09, 0.13], [0, 0.14]], kar(TAS, 1.03), { x0, x1 }); }
      if (pen) pencere(F, a); else if (kp) kapi(F, a); else F.dolgu("kbTugla", { ...sg, w: 0.74, y: 1.22, h: 1.49, dik: 0.37 }, -0.03, B, [0, 0, 1.05, 2.2]); if (!pen && !kp) F.icYan("kbDuz", { ...sg, w: 0.74, y: 1.22, h: 1.49, dik: 0.37 }, 0.03, -0.03, kar(TAS, 0.5));
      // Saçak
      F.silme("kbDuz", Y3, [[0, -0.02], [0.08, 0], [0.09, 0.07], [0.12, 0.08], [0.12, 0.27], [0.2, 0.29], [0.27, 0.36], [0.31, 0.47], [0.38, 0.52], [0.38, 0.56], [0.34, 0.57], [0.34, 0.68], [0.42, 0.7], [0.42, 0.74], [0.38, 0.76], [0.41, 0.97], [0.46, 0.99], [0.42, 1.0], [0.42, 1.13], [0.5, 1.14], [0.52, 1.22], [0.52, 1.27]], (q, j) => kar(KORN, [0.8, 1, 1.5, 0.3, 0.32, 1.35, 0.55, 0.7, 0.95, 1.6, 0.2, 0.2, 1.55, 1.7, 0.7, 0.85, 1.6, 0.22, 0.22, 1.5, 1.35, 1.7][j]), { gon: G });
      dis(F, Y3 + 0.095, 0.18, 0.12, 0.25, 0.1, 0.2, kar(KORN, 1.4)); dis(F, Y3 + 0.575, 0.105, 0.34, 0.42, 0.06, cep ? 0.2 : 0.115, kar(KORN, 1.6)); dis(F, Y3 + 1.0, 0.13, 0.42, 0.51, 0.13, 0.215, kar(KORN, 1.55)); /* üç diş sırası, araları derin gölgeli */
    });
    S.b("kbDuz").duz(sek(AP + 0.52), [sek(1.5)], Z + PL + Y3 + 1.27, kar(KORN, 1.15));
  }
  function pencere(F, a) {
    F.icYan("kbDuz", a, 0.03, -0.1, kar(TAS, 0.7)); const z = -0.07, kay = (x0, x1, y0, y1) => F.kut("kbAhsap", x0, x1, y0, y1, z - 0.04, z + 0.02, DOG), ys = 2.3; for (const s of [-1, 1]) kay(s > 0 ? 0.26 : -0.33, s > 0 ? 0.33 : -0.26, 1.23, ys); kay(-0.33, 0.33, 1.23, 1.31); kay(-0.33, 0.33, ys - 0.06, ys + 0.03); F.cerc("kbAhsap", cevre({ ...a, y: ys, h: 2.68 - ys }, 14), [[-0.05, z - 0.03], [-0.05, z + 0.02], [0, z + 0.02]], DOG, true);
    F.levha("kbCam", -0.26, 0.26, 1.31, ys - 0.06, z - 0.02, [0, 0.25, 1, 1], kar(B, 0.42)); F.dolgu("kbCam", { ...a, y: ys, h: 2.68 - ys }, z - 0.02, kar(B, 0.42), [0, 0, 1, 0.245]);
  }
  function kapi(F, a) {
    F.icYan("kbKirmizi", a, 0.07, -0.3, kar(KIR, 0.8)); const z = -0.28, k = (x0, x1, y0, y1, d = 0.03, c = kar(DOG, 1.4)) => F.kut("kbAhsap", x0, x1, y0, y1, z - 0.03, z + d, c), ys = 2.3; F.levha("kbAhsap", -0.52, 0.52, 0, ys, z, [0, 0, 0.5, 1.1], kar(DOG, 1.25)); for (const x of [-0.48, 0.48]) k(x - 0.04, x + 0.04, 0, ys, 0.05); k(-0.035, 0.035, 0, ys, 0.05); k(-0.52, 0.52, ys - 0.05, ys + 0.05, 0.06); for (const s of [-1, 1]) for (const [y0, y1] of [[0.16, 0.95], [1.08, 2.12]]) k(s * 0.24 - 0.15, s * 0.24 + 0.15, y0, y1, 0.025, kar(DOG, 1.6));
    F.dolgu("kbVitrin", { ...a, y: ys, h: 2.87 - ys }, z, B); F.cerc("kbAhsap", cevre({ ...a, y: ys, h: 2.87 - ys }, 14), [[-0.06, z - 0.02], [-0.06, z + 0.04], [0, z + 0.04]], DOG, true); cubuk(S, "blAltin", F.V(0.09, 1.02, z + 0.05), F.V(0.09, 1.02, z + 0.12), 0.02, B, 6); F.kut("kbTraverten", -0.55, 0.55, -0.02, 0.03, -0.3, 0.14, KAI);
  }
  function kasnak() {
    const a1 = 1.59, k = sek(a1), y0 = Z + PL + 4.7, c = [0, 0], G = [0.414, 0.414, 0]; k.forEach((p, i) => {
      const F = duz(S, p, k[(i + 1) % 8], y0), l = F.l / 2, a = { x: 0, w: 0.4, y: 0.42, h: 0.98, dik: 0.3, p: 1.7 }; F.ds = i * 0.9; F.duvar("kbTas", -0.05, 1.7, [a], kar(TAMB, 1.15)); for (const s of [-1, 1]) { const x = (u, v) => (s > 0 ? [u, v] : [-v, -u]); F.kut("kbDuz", ...x(l - 0.11, l + 0.02), 0, 1.6, 0, 0.05, kar(TAMB, 1.06)); }
      F.icYan("kbDuz", a, 0, -0.14, kar(TAMB, 0.6)); F.dolgu("kbVitrin", a, -0.12, kar(B, 0.8)); if (!cep) { const pt = []; for (let j = 0; j < 9; j++) for (let q = -2; q <= 2; q++) { const X = q * 0.09 + (j % 2 ? 0.045 : 0), y = 0.48 + j * 0.1; if (Math.abs(X) < 0.17 && y < 1.3 - Math.abs(X) * 0.8) pt.push([X, y]); } for (const [X, y] of pt) F.boru("kbDemir", Array.from({ length: 6 }, (_, q) => [X + 0.05 * Math.cos((q / 6) * P2), y + 0.055 * Math.sin((q / 6) * P2)]), -0.1, 0.007, DEM, true, 3); }
      F.kut("kbDuz", -0.28, 0.28, 0.34, 0.42, 0, 0.04, kar(TAMB, 1.1)); F.cerc("kbDuz", cevre(a, 12), [[0, 0], [0, 0.025], [0.07, 0.025], [0.08, 0]], kar(TAMB, 1.04));
      F.silme("kbDuz", 1.6, [[0.02, -0.04], [0.1, 0], [0.32, 0.02], [0.34, 0.09], [0.38, 0.11], [0.4, 0.28], [0.45, 0.3], [0.46, 0.38], [0.46, 0.41]], (q, j) => kar(TAMB, [0.5, 0.45, 0.4, 1.3, 0.5, 1.15, 1.45, 1.3, 1.5][j]), { gon: G }); if (i % 2) F.kut("kbDemir", -0.07, 0.07, 1.86, 1.96, 0.42, 0.56, renk("#c8cbc8")); });
    S.b("kbDuz").duz(sek(a1 + 0.46), null, y0 + 2.01, kar(TAMB, 1.3));
    const y = y0 + 2.0, L = Array.from({ length: 15 }, (_, i) => { const e = (i / 14) * (Math.PI / 2); return [Math.max(0.004, 1.24 * Math.cos(e)), y + 1.14 * Math.sin(e)]; }); S.torna("kbBoya", c, L, cep ? 28 : 52, KUB);
    // Tunç hilal: ince boyun üstünde uçları yukarı bakan açık ay
    const h = y + 1.12, d = [Math.cos(-55 * D2 + Math.PI / 2), Math.sin(-55 * D2 + Math.PI / 2)]; S.torna("kbDemir", c, [[0.06, h], [0.055, h + 0.1], [0.035, h + 0.28], [0.045, h + 0.32], [0.02, h + 0.34]], 12, BRZ); const w = (q) => { const f = -Math.PI / 2 + q * 2.55, R = 0.16; return [d[0] * R * Math.cos(f) * (1 - 0.18 * Math.abs(q)), d[1] * R * Math.cos(f) * (1 - 0.18 * Math.abs(q)), h + 0.5 + R * Math.sin(f) * (1 + 0.75 * Math.max(0, Math.abs(q) - 0.35))]; }; const m = 24; for (let i = 0; i < m; i++) { const q0 = -1 + (2 * i) / m, q1 = -1 + (2 * (i + 1)) / m; cubuk(S, "kbDemir", w(q0), w(q1), 0.016 + 0.04 * Math.sqrt(1 - Math.abs((q0 + q1) / 2)), BRZ, 7); }
  }
  // Beyaz kaide, köşelerden dışa inen eğimli yanaklar, aralarında yeşil boyalı gözler, üç basamak
  function kaide() {
    const T = "kbTraverten", R0 = AP + 0.42, R1 = 6.25, ZE = 0.24, A = sek(R0), C = sek(R1); S.b(T).duz(A, null, Z + PL, KAI);
    A.forEach((p, i) => { const j = (i + 1) % 8, F = duz(S, p, A[j], Z), G = duz(S, C[i], C[j], Z), kp = i === KP; F.duvar(T, -0.1, PL, [], KAI); F.kut(T, -F.l / 2 - 0.02, F.l / 2 + 0.02, PL - 0.06, PL + 0.004, -0.02, 0.04, kar(KAI, 1.04));
      if (!kp) { S.b("kbBoya").dort([...p, Z + ZE + 0.02], [...A[j], Z + ZE + 0.02].slice(), [...C[j], Z + ZE + 0.02], [...C[i], Z + ZE + 0.02], [0, 0, 1, 0, 1, 1, 0, 1].reverse(), YES); G.kut(T, -G.l / 2, G.l / 2, 0, ZE + 0.12, -0.18, 0, KAI); G.kut(T, -G.l / 2, G.l / 2, ZE + 0.12, ZE + 0.15, -0.21, 0.03, kar(KAI, 1.05)); }
      // projektörler
      if (!kp) for (const x of [-0.95, 0.75]) { F.kut("kbDemir", x - 0.02, x + 0.02, PL, PL + 0.08, -0.14, -0.1, renk("#777c7e")); F.kut("kbDemir", x - 0.2, x + 0.2, PL + 0.06, PL + 0.13, -0.2, -0.05, renk("#8d9291")); }
    });
    A.forEach((p, i) => { if (i === KP || i === KP + 1) return; yanak(p, C[i]); });
    // Kapı önü: basamakların iki yanındaki yanaklar
    for (const s of [-1, 1]) yanak(K(R0 - 0.02, s * 1.0, 0), K(6.45, s * 1.0, 0)); for (let i = 0; i < 3; i++) kut2(R0 - 0.05, 5.9 - i * 0.35 + (i === 2 ? 0 : 0), -0.9, 0.9, -0.1, ((i + 1) * PL) / 3, i === 2 ? KAI : kar(KAI, 0.97));
    for (const s of [-1, 1]) { const q = s > 0 ? A[(KP + 1) % 8] : A[KP], w = s > 0 ? C[(KP + 1) % 8] : C[KP], a = K(R0 - 0.02, s * 1.1, 0), b = K(6.2, s * 1.1, 0), L = s > 0 ? [a, b, w, q] : [q, w, b, a]; S.b("kbBoya").dort(...L.map((e) => [e[0], e[1], Z + ZE + 0.02]), UV, YES); const F = s > 0 ? duz(S, b, w, Z) : duz(S, w, b, Z); F.kut(T, -F.l / 2, F.l / 2, 0, ZE + 0.15, -0.18, 0, KAI); }
    // Set üstü taban
    S.b(T).duz(ccw(cv), [sek(R1 - 0.1)], Z + 0.05, kar(TRV, 0.95)); const w = K(8.2, 0, 0); void w; kut2(5.85, 8.15, -0.98, 0.98, -0.05, 0.06, kar(TRV, 1.02));
    function kut2(u0, u1, v0, v1, h0, h1, c) { const Y = S.b(T), p = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; p.forEach((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; Y.dort(K(...a, h0), K(...b, h0), K(...b, h1), K(...a, h1), [0, 0, l, 0, l, (h1 - h0) / 4, 0, (h1 - h0) / 4], kar(c, 0.95)); }); Y.dort(...p.map((a) => K(...a, h1)), p.flatMap(([u, v]) => [u / 4, v / 4]), c); }
    function yanak(p, q) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [-d[1] * 0.14, d[0] * 0.14], Y = S.b(T), h0 = PL + 0.03, h1 = ZE + 0.17, L = [[p[0] - m[0], p[1] - m[1]], [p[0] + m[0], p[1] + m[1]]], M = [[q[0] - m[0], q[1] - m[1]], [q[0] + m[0], q[1] + m[1]]], w = l / 4; Y.dort([...L[0], Z + h0], [...M[0], Z + h1], [...M[1], Z + h1], [...L[1], Z + h0], [0, 0, w, 0, w, 0.07, 0, 0.07], kar(KAI, 1.05)); Y.dort([...L[0], Z], [...M[0], Z], [...M[0], Z + h1], [...L[0], Z + h0], [0, 0, w, 0, w, 0.1, 0, 0.18], kar(KAI, 0.96)); Y.dort([...M[1], Z], [...L[1], Z], [...L[1], Z + h0], [...M[1], Z + h1], [0, 0, w, 0, w, 0.18, 0, 0.1], kar(KAI, 0.96)); Y.dort([...M[0], Z], [...M[1], Z], [...M[1], Z + h1], [...M[0], Z + h1], [0, 0, 0.07, 0, 0.07, 0.1, 0, 0.1], KAI); }
  }
  // Traverten alçak duvar üstünde mızrak uçlu demir korkuluk
  function korkuluk() {
    const PH = 0.32, ccwCv = ccw(cv); ccwCv.forEach((p, i) => {
      const q = ccwCv[(i + 1) % 5], F = duz(S, p, q, Z), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], kpi = (m[0] * n[0] + m[1] * n[1]) / Math.hypot(...m) > 0.98, kx = kpi ? (() => { const l = [(q[0] - p[0]) / F.l, (q[1] - p[1]) / F.l]; return -(m[0] * l[0] + m[1] * l[1]); })() : 0, par = kpi ? [[-F.l / 2, kx - 0.95], [kx + 0.95, F.l / 2]] : [[-F.l / 2, F.l / 2]];
      for (const [x0, x1] of par) { F.ds = i * 2.1; F.kut("kbTraverten", x0, x1, -0.5, PH - 0.06, -0.34, 0, TRV); F.kut("kbTraverten", x0 - 0.02, x1 + 0.02, PH - 0.06, PH, -0.37, 0.03, kar(TRV, 1.05)); (S.duvarHat ||= []).push([F.V(x0, 0, 0).slice(0, 2), F.V(x1, 0, 0).slice(0, 2)]);
        const z = -0.17, w = x1 - x0, nd = Math.max(1, Math.round(w / 6)); for (let j = 0; j <= nd; j++) { const x = x0 + 0.04 + ((w - 0.08) * j) / nd; F.kut("kbDemir", x - 0.035, x + 0.035, PH, PH + 0.78, z - 0.035, z + 0.035, DEM); const c = F.V(x, 0, z); S.torna("kbDemir", c, [[0.055, Z + PH + 0.78], [0.055, Z + PH + 0.81], [0.03, Z + PH + 0.83], [0.045, Z + PH + 0.87], [0.004, Z + PH + 0.95]], 8, DEM); }
        for (const y of [0.1, 0.3, 0.5]) F.kut("kbDemir", x0, x1, PH + y, PH + y + 0.018, z - 0.008, z + 0.008, DEM); const np = Math.round(w / 0.17); for (let j = 1; j < np; j++) { const x = x0 + (w * j) / np; cubuk(S, "kbDemir", F.V(x, PH + 0.02, z), F.V(x, PH + 0.6, z), 0.008, DEM, 4); const a = F.V(x, PH + 0.59, z), e = F.V(x, PH + 0.72, z), s = [F.V(x - 0.026, PH + 0.62, z), F.V(x + 0.026, PH + 0.62, z)]; S.b("kbDemir").dort(a, s[1], e, s[0], UV, DEM); if (!cep) for (const y of [0.2, 0.4]) F.kut("kbDemir", x - 0.016, x + 0.016, PH + y - 0.008, PH + y + 0.026, z - 0.016, z + 0.016, DEM); } }
    });
  }
  function bitki() {
    const f = yon(145), g = yon(55), tuya = (d, s, H, R) => { const c = [f[0] * d + g[0] * s, f[1] * d + g[1] * s], m = cep ? 10 : 22, k = cep ? 8 : 16, e = r() * 6; ag(S.b("kbTuya"), (i, j) => { const q = j / k, t = ((i % m) / m) * P2, w = R * Math.sin(Math.PI * Math.min(1, 0.16 + q * 0.84)) ** 0.7 * (1.12 - 0.5 * q) * (0.88 + 0.2 * Math.sin(i * 4.7 + j * 2.9 + e) * Math.sin(j * 1.7 + i * 1.3)); return [c[0] + w * Math.cos(t), c[1] + w * Math.sin(t), Z + 0.08 + H * q]; }, m, k, (i, j) => kar(B, 0.6 + 0.5 * (j / k) + 0.12 * Math.sin(i * 2.1 + j * 3.3)), (i, j) => [(i / m) * 3, (j / k) * 3]);
      for (let i = 0; i < (cep ? 130 : 260); i++) { const q = r() * 0.94, t = r() * P2, w = R * Math.sin(Math.PI * (0.16 + q * 0.84)) ** 0.7 * (1.12 - 0.5 * q), p = [c[0] + w * Math.cos(t), c[1] + w * Math.sin(t), Z + 0.08 + H * q], a = [Math.cos(t) * 0.05, Math.sin(t) * 0.05], b = [-Math.sin(t) * 0.035, Math.cos(t) * 0.035]; S.b("kbTuya").dort([p[0] - b[0], p[1] - b[1], p[2] - 0.03], [p[0] + b[0], p[1] + b[1], p[2] - 0.03], [p[0] + a[0] + b[0] * 0.4, p[1] + a[1] + b[1] * 0.4, p[2] + 0.07], [p[0] + a[0] - b[0] * 0.4, p[1] + a[1] - b[1] * 0.4, p[2] + 0.07], [0, 0, 0.12, 0, 0.12, 0.12, 0, 0.12], kar(B, 0.8 + r() * 0.5)); } };
    tuya(6.55, 0.15, 1.05, 0.42); tuya(6.3, -5.4, 1.15, 0.5); tuya(5.2, -5.9, 0.85, 0.42); tuya(6.3, 5.2, 1.15, 0.45); tuya(3.2, -6.4, 0.95, 0.42);
    if (S.serpistir) { const es = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => Math.hypot(x, y) > 15 && !(Math.abs(x * g[0] + y * g[1]) < 16 && x * f[0] + y * f[1] > 0 && x * f[0] + y * f[1] < 32); S.serpistir = function (b) { const d = es.call(this, b); for (const u of ["cinar", "servi", "cam"]) if (d.agac?.[u]) d.agac[u] = d.agac[u].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); if (d.lamba) d.lamba = d.lamba.filter(uz); if (d.yeni) d.yeni = d.yeni.filter(uz); return d; }; }
  }
  // Soldaki açık mavi tek katlı büfe: kalın saçak bandı, tente, camekân
  function bufe() {
    const D = "kbSiva", MV = renk("#b7bfc8"), g = Math.min(...KUY.map((p) => S.h(...p))); KUY.forEach((p, i) => { const q = KUY[(i + 1) % 6], F = duz(S, p, q, g), l = F.l / 2, on = i !== 5; F.kut(D, -l, l, -0.4, 0.75, -0.2, 0, kar(MV, 1.05)); F.kut("kbVitrin", -l, l, 0.75, 2.9, -0.2, -0.05, B); const m = Math.max(1, Math.round(F.l / 1.05)); for (let j = 0; j <= m; j++) { const x = -l + (F.l * j) / m; F.kut(D, x - 0.035, x + 0.035, 0.75, 2.9, -0.05, 0.02, renk("#d5dade")); } F.kut(D, -l, l, 2.9, 4.0, -0.2, 0.0, MV); F.kut(D, -l - 0.1, l + 0.1, 3.75, 4.35, -0.2, 0.28, MV); F.kut(D, -l - 0.12, l + 0.12, 4.32, 4.42, -0.2, 0.32, kar(MV, 1.12)); F.kut(D, -l, l, 4.42, 4.8, -0.2, 0.05, kar(MV, 0.96));
        if (on && F.l > 3.5) { const nb = Math.round(F.l / 0.25); for (let j = 0; j < nb; j++) { const x0 = -l + (F.l * j) / nb, x1 = x0 + F.l / nb; S.b(D).dort(F.V(x0, 2.75, 1.25), F.V(x1, 2.75, 1.25), F.V(x1, 3.4, 0.03), F.V(x0, 3.4, 0.03), UV, renk(j % 2 ? "#c9d3da" : "#a9bccb")); S.b(D).dort(F.V(x0, 2.6, 1.26), F.V(x1, 2.6, 1.26), F.V(x1, 2.76, 1.25), F.V(x0, 2.76, 1.25), UV, renk(j % 2 ? "#c9d3da" : "#a9bccb")); } for (const x of [-l + 0.1, l - 0.1]) cubuk(S, "kbDemir", F.V(x, 0, 1.2), F.V(x, 2.75, 1.2), 0.025, renk("#d8dcde"), 6); } }); S.b(D).duz(KUY, null, g + 4.75, kar(MV, 0.85)); const c = [-24, 15.5]; S.torna("kbDemir", c, [[0.13, g + 4.7], [0.13, g + 6.0], [0.19, g + 6.02], [0.19, g + 6.2], [0.02, g + 6.3]], 10, renk("#3a3d3e"));
  }
  // Sağ arkadaki alçak dükkânlar; tabela yazıları işlenmedi
  function dukkan() {
    const D = "kbSiva", g = Math.min(...DUK.map((p) => S.h(...p))), W = renk("#cfc9bc"); DUK.forEach((p, i) => { const q = DUK[(i + 1) % 4], F = duz(S, p, q, g), l = F.l / 2; if (i < 1 || i === 3) { F.kut(D, -l, l, -0.4, 0.4, -0.2, 0, kar(W, 0.8)); F.kut("kbVitrin", -l, l, 0.4, 2.5, -0.2, -0.06, B); const m = Math.round(F.l / 1.4); for (let j = 0; j <= m; j++) { const x = -l + (F.l * j) / m; F.kut(D, x - 0.05, x + 0.05, 0.4, 2.5, -0.06, 0.02, renk("#5c5f60")); } F.kut(D, -l, l, 2.5, 3.6, -0.2, 0, W); F.kut(D, -l, l, 2.55, 2.68, 0, 1.6, renk("#7d3b30")); } else F.kut(D, -l, l, -0.4, 3.6, -0.2, 0, W); F.kut(D, -l - 0.1, l + 0.1, 3.5, 3.68, -0.2, 0.15, kar(W, 0.9)); }); S.b(D).duz(DUK, null, g + 3.62, renk("#9a958c"));
  }
}
