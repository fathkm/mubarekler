// HZ. EYYÛB TÜRBESİ (Eyyüp Nebi köyü, Viranşehir): bal renkli kesme taştan kare mekân, önünde beş gözlü camlı revak; ortada paslı saç kaplı büyük kubbe, revak üstünde üç küçük kubbe.
// Dayanak: Commons'taki iki serbest fotoğraf (Ramazan B., 2010, CC BY 3.0 ve revakın camsız eski hâli) ile OpenStreetMap'te adıyla çizili 14,75 x 11,2 m'lik sınır. Yükseklikler fotoğraf oranından.
// Ön yüzün doğu-güneydoğuya baktığı ışıktan çıkarıldı (tahmin). Yan ve arka yüzler ile çevredeki ağaçların yeri kestirme. İç fotoğraf yok: içerisi ve sanduka modellenmedi, ziyaret kapıda biter.
// Yerel eksen P(a, b): b ön yüze doğru, a dışarıdan bakana göre sağa.
import { ccw } from "./yapi.js";
import { duz } from "./mihrisah-ortak.js";
import { P2, UV, kar, cokgen, cubuk, ag, B, renk } from "./barok-ortak.js";
import { etMalzeme, TAS, OYM, BAZ, AHS, GUM, KAP, ZEM } from "./eyyub-turbe-doku.js";
import { yasli } from "./bulut-c-yas.js";
import { turler } from "./bulut-c-cevre.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { etTas: { tane: 0.4, liken: 0.28, iz: 0.3, lk: [0.33, 0.32, 0.28] }, etDuz: { tane: 0.35, liken: 0.22, iz: 0.3, lk: [0.33, 0.32, 0.28] }, etSac: { tane: 0.3, liken: 0.08, iz: 0.45, ton: [0.95, 0.9, 0.84], lk: [0.3, 0.26, 0.2] } };

const EN = 5.6, BO = 7.37, DR = BO - 3.7, YK = 4.4, ES = 0.2, GZ = 1.56, SU = 0.36, PT = GZ + SU, KD = [0, DR - 5.45]; // yarı en, yarı boy, revak arkası, duvar üstü, eşik, göz açıklığı, sütun, aralık, kubbe ortası
const TR = { a0: -10, a1: 10.5, b0: -10.5, b1: 13.4, gap: 1.45 }, MZ = [7.9, 3.6];

export function eyyubTurbe(S) {
  const f = [0.9, -0.436], e = [0.436, 0.9], Z = S.ham(0, 0) + 0.15, cep = !!S.cep, r = S.r.bind(S), P = (a, b) => [e[0] * a + f[0] * b, e[1] * a + f[1] * b], ab = (x, y) => [x * e[0] + y * e[1], x * f[0] + y * f[1]], ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h], Q = (a, b, h) => [...P(a, b), Z + h], dk = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]), yum = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }; let kat = Z;
  const o = {
    merkez: [0, 0], yari: 9.6, on: f, tepe: 12, vakit: "ogle", insanOto: 0, T: P, get icKat() { return kat; }, bakis: { u: [f[0] + e[0] * -0.16, f[1] + e[1] * -0.16], e: 0.09, d: 27 }, hedefKay: P(0, 0),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, TR.a0 - a, a - TR.a1), Math.max(0, TR.b0 - b, b - TR.b1)); return d < 0.3 ? Z : Z - 0.12 + (h - Z + 0.12) * yum((d - 2) / 22); }, yama: { m: [0, 0], y: 30 },
    dolu: [dk(-EN, EN, -BO, BO)], alan: [["kaldirimZ", dk(TR.a0, TR.a1, TR.b0, TR.b1)], ["toprak", dk(-1.7, 1.7, TR.b1, 24)]], engeller: [], sil: (b) => Math.hypot(...b.m) < 13,
    agac: [["servi", ...P(9.4, 15.8), 1.45], ["cinar", ...P(-9.6, 17), 1.15, "mese"], ["cam", ...P(-13.5, 6), 1.25, "karacam"], ["cam", ...P(-13, -6), 1.3, "karacam"], ["cinar", ...P(-7.5, -14.5), 1.05], ["cinar", ...P(3, -15.5), 1.1], ["servi", ...P(12.6, -9), 1.35], ["servi", ...P(12.4, 3.5), 1.3], ["cinar", ...P(-15, 13.5), 1.2, "mese"]],
    yuru: [...P(0, 20), ...P(0, 10)], icMalzeme: () => yasli(etMalzeme(S.cep), YAS),
    serbest: (x, y) => { const [a, b] = ab(x, y); kat = Z; if (a > TR.a0 - 0.4 && a < TR.a1 + 0.4 && b > TR.b0 - 0.4 && b < TR.b1 + 0.4) { if (Math.abs(a) < TR.gap - 0.3 && b > TR.b1 - 0.9) return true; if (a < TR.a0 + 0.5 || a > TR.a1 - 0.5 || b < TR.b0 + 0.5 || b > TR.b1 - 0.5) return false; if (Math.abs(a) < EN + 0.4 && Math.abs(b) < BO + 0.4) return false; if (Math.abs(a - MZ[0]) < 1.1 && Math.abs(b - MZ[1]) < 1.7) return false; return true; } return undefined; },
    ziyaret: () => [
      { yol: [Q(-7, 27, 6), Q(-4.5, 22, 3.4), Q(-2.2, 18.4, 2)], bak: Q(0, 2, 4.6), ad: "Hz. Eyyûb Türbesi", yazi: "Viranşehir’in Eyyüp Nebi köyündeki bu türbe Hz. Eyyûb’a nispet edilir. Kabrinin yeri kesin bilinmez; başka yerlere dair rivayetler de vardır. Burası makam olarak ziyaret edilir." },
      { yol: [Q(0, 16, 1.75), Q(1.6, 12.2, 1.7)], bak: Q(-0.4, BO, 2.7), ad: "Revak", yazi: "Ön yüzde dört taş sütuna oturan beş kaş kemer vardır. Kemerlerin arası sonradan ahşap doğrama ve camla kapatılmıştır. Üstlerinden koyu bazalt bir kuşak geçer." },
      { yol: [Q(3, 14.5, 2.4), ye(Q(6.5, 23, 0))], bak: Q(-0.2, 0, 5.8), ad: "Kubbeler", yazi: "Revakın üstünde üç küçük kubbe sıralanır. Arkadaki kare mekânı sekizgen kasnağa oturan, metal kaplı büyük kubbe örter." },
      { yol: [Q(1, 15, 2), Q(0.2, 11.6, 1.7)], bak: Q(0, BO, 1.75), ad: "Kapıda", yazi: "Kur’an’da Hz. Eyyûb’un sabrı övülür: “Biz onu sabırlı bulmuştuk. O ne güzel kuldu!” (Sâd sûresi, 44). Kapıda durulur, saygıyla selam verilir ve Allah’a dua edilir." }
    ],
    insan: () => [[...P(-2.7, 10.4), Z, P(-0.6, 0), "dua", "amca"], [...P(5.6, 11.9), Z, P(MZ[0], MZ[1]), "bagli", "hanim", 1]],
    yap: () => { turler(S, o); onyuz(); govde(); kubbeler(); teras(); mezar(); bitki(); }
  };
  return o;

  // Kaş kemerin alt kenarı: başlık üstünden yarım yuvarlak omuz, ortada sivri uç
  function kas(x) { const w = GZ / 2, t = Math.min(1, Math.abs(x) / w); if (t > 0.74) return 2.5 + 0.17 * Math.sqrt(Math.max(0, 1 - ((t - 0.74) / 0.26) ** 2)); if (t > 0.34) return 2.67 + 0.06 * (1 - (t - 0.34) / 0.4) ** 1.4 + 0.03 * Math.sin(((0.74 - t) / 0.4) * Math.PI); return 2.73 + 0.13 * ((0.34 - t) / 0.34) ** 1.5; }
  function onyuz() {
    const F = duz(S, P(-EN, BO), P(EN, BO), Z), T = "etTas", D = "etDuz", xs = [-2, -1, 0, 1, 2].map((i) => i * PT), n = cep ? 14 : 28, L = xs[4] + GZ / 2;
    F.kut(D, -EN - 0.05, EN + 0.05, -0.3, ES, -0.5, 0.09, kar(TAS, 0.96)); for (const s of [-1, 1]) F.duvar(T, ES, 2.5, [], TAS, s > 0 ? { x0: L, x1: EN } : { x0: -EN, x1: -L });
    // Kemer üstü duvar: göz göz
    for (const x0 of xs) { const X = Array.from({ length: n + 1 }, (_, i) => x0 - GZ / 2 + (GZ * i) / n); F.ser(T, X, (x) => kas(x - x0), () => 3.05, 0, TAS); for (let i = 0; i < n; i++) { const a = X[i], b = X[i + 1]; S.b(D).dort(F.V(a, kas(a - x0), 0), F.V(b, kas(b - x0), 0), F.V(b, kas(b - x0), -0.34), F.V(a, kas(a - x0), -0.34), [a / 4, 0, b / 4, 0, b / 4, 0.08, a / 4, 0.08], kar(TAS, 0.72)); } F.boru(D, X.map((x) => [x, kas(x - x0) + 0.02]), 0.0, 0.022, kar(TAS, 0.98), false, 5); }
    for (let i = 0; i < 4; i++) { const x = (xs[i] + xs[i + 1]) / 2; F.duvar(T, 2.5, 3.05, [], TAS, { x0: x - SU / 2, x1: x + SU / 2 }); } for (const s of [-1, 1]) F.duvar(T, 2.5, 3.05, [], TAS, s > 0 ? { x0: L, x1: EN } : { x0: -EN, x1: -L });
    ustDuvar(F, 1); for (const x of xs) sutunce(F, x);
    // Sütunlar: pahlı kare gövde, silmeli kaide, oymalı başlık
    for (let i = 0; i < 4; i++) { const x = (xs[i] + xs[i + 1]) / 2, k = (w, y0, y1, c = 1, z = w) => F.kut(D, x - w, x + w, y0, y1, -0.17 - z, -0.17 + z, kar(TAS, c)); k(0.21, ES, ES + 0.12, 0.92); k(0.185, ES + 0.12, ES + 0.2, 1); k(0.15, ES + 0.2, ES + 0.26, 0.85); for (let j = 0; j < 5; j++) { const h0 = ES + 0.26 + j * 0.355; k(0.14, h0 + 0.004, h0 + 0.351, 0.94 + r() * 0.12); } k(0.155, 2.235, 2.27, 0.9); k(0.16, 2.27, 2.42, 0.86); for (const d of [0, 1]) { const M = d ? null : F; if (M) F.levha("etOyma", x - 0.175, x + 0.175, 2.28, 2.42, -0.005, [0, 0.3, 0.32, 1]); } k(0.185, 2.42, 2.46, 0.95); k(0.2, 2.46, 2.51, 1.05); }
    for (const s of [-1, 1]) F.kut(D, s > 0 ? L - 0.004 : -L - 0.3, s > 0 ? L + 0.3 : -L + 0.004, ES, 2.52, -0.42, -0.004, kar(TAS, 0.95)); for (let i = 0; i < 4; i++) { const x = (xs[i] + xs[i + 1]) / 2; F.kut(D, x - SU / 2 - 0.004, x + SU / 2 + 0.004, ES, 2.52, -0.42, -0.2, kar(TAS, 0.8)); } // uç gözlerin söveleri, sütun arkası
    xs.forEach((x, i) => dograma(F, x, i === 2));
    F.levha("etLevha", -0.4, 0.28, 3.04, 3.52, 0.06, [0, 0, 1, 1]); F.kut("etMaden", -0.41, 0.29, 3.03, 3.53, 0, 0.05, renk("#3b3428"));
    // Kapı önü: kırmızı örtü ve ahşap rampa
    F.kut("etKumas", -GZ / 2, GZ / 2, ES, ES + 0.02, -0.3, 0.14, renk("#a51f2a")); for (let i = 0; i < 9; i++) F.kut("etAhsap", -1.3, 1.3, 0.1, 0.15, 0.12 + i * 0.125, 0.235 + i * 0.125, kar(renk("#b0653f"), 0.92 + r() * 0.16)); for (let i = 0; i < 6; i++) F.kut("etAhsap", -1.28 + i * 0.5, -1.2 + i * 0.5, 0, 0.1, 0.12, 1.23, kar(AHS, 0.7));
  }
  // Bazalt kuşak, üst örgü, oymalı saçak; her yüzde ortak
  function ustDuvar(F, on) {
    const l = F.l / 2; F.duvar("etTas", 3.05, YK - 0.3, [], TAS); let x = -l; while (x < l - 0.02) { const w = Math.min(0.2 + r() * 0.26, l - x), d = r() < 0.5 ? 0 : 0.045; F.kut("etDuz", x + 0.006, x + w - 0.006, 3.05 + d, 3.32 - (r() < 0.4 ? 0.04 : 0), 0, 0.012, kar(BAZ, 0.8 + r() * 0.5)); x += w; }
    F.ser("etOyma", [-l - 0.05, l + 0.05], () => YK - 0.27, () => YK - 0.06, 0.07, B, (u, h) => [u / 1.6, (h - YK + 0.27) / 0.21]); F.silme("etDuz", YK - 0.32, [[0, 0], [0.05, 0.03], [0.069, 0.05]], kar(TAS, 0.9), { gon: [1, 1, 0] }); F.silme("etDuz", YK - 0.07, [[0.07, 0], [0.13, 0.02], [0.15, 0.07], [0.15, 0.13], [-0.25, 0.17]], kar(TAS, 0.88), { gon: [1, 1, 0] }); void on;
  }
  function sutunce(F, x) { const n = 18, R = 0.17, y = 3.66; S.b; ag(S.b("etDuz"), (i, j) => { const t = (i / (n * 2)) * P2, q = R * (j ? (i % 2 ? 0.86 : 1) : 0.16); return F.V(x + q * Math.cos(t), y + q * 0.8 * Math.sin(t), j ? (i % 2 ? 0.012 : 0.05) : 0.03); }, n * 2, 1, (i) => kar(OYM, i % 2 ? 0.62 : 1.25), (i, j) => [i / 40, j / 20]); F.disk("etDuz", x, y, 0.035, 0.03, 0.055, [0, 0, 0.05, 0.05], kar(OYM, 1.2)); }
  function dograma(F, x, kapi) {
    const D = "etAhsap", z = -0.2, w = GZ / 2 - 0.0, k = (a, b, y0, y1, d = 0.05, c = AHS) => F.kut(D, x + a, x + b, y0, y1, z - 0.05, z + d, c), y0 = ES, n = 16, X = Array.from({ length: n + 1 }, (_, i) => x - w + (2 * w * i) / n); F.ser("etCam", X, () => 2.24, (u) => kas(u - x), z - 0.02, B); F.levha("etCam", x - w, x + w, y0 + 0.75, 2.2, z - 0.02, [0, 0, 1, 1]);
    // kemeri izleyen ahşap kasa
    for (let i = 0; i < n; i++) { const a = X[i], b = X[i + 1]; S.b(D).dort(F.V(a, kas(a - x) - 0.07, z + 0.05), F.V(b, kas(b - x) - 0.07, z + 0.05), F.V(b, kas(b - x), z + 0.05), F.V(a, kas(a - x), z + 0.05), [a, 0, b, 0, b, 0.05, a, 0.05], AHS); } for (const s of [-1, 1]) k(s > 0 ? w - 0.08 : -w, s > 0 ? w : -w + 0.08, y0, 2.52, 0.06); k(-w, w, 2.16, 2.26, 0.06);
    if (!kapi) { k(-0.0, 0.08, y0 + 0.75, 2.2); F.levha(D, x - w, x + w, y0, y0 + 0.75, z, [0, 0, 0.8, 0.4], kar(AHS, 0.85)); k(-w, w, y0, y0 + 0.09, 0.06); k(-w, w, y0 + 0.7, y0 + 0.79, 0.06); // içteki açılır kanat
      for (const [a, b, h0, h1] of [[0.08, 0.13, 1.0, 2.16], [w - 0.13, w - 0.08, 1.0, 2.16], [0.08, w - 0.08, 1.0, 1.06], [0.08, w - 0.08, 2.1, 2.16]]) k(a, b, h0, h1, 0.07, kar(AHS, 1.12)); for (const [a, h] of [[-0.42, 0.52], [-0.2, 0.62], [-0.2, 0.42], [0.06, 0.52], [0.3, 0.62], [0.3, 0.42], [-0.42, 0.32], [0.06, 0.32]]) k(a - 0.1, a + 0.12, y0 + h, y0 + h + 0.035, 0.03, kar(AHS, 1.3)); for (let i = 1; i < 6; i++) k(-w + (2 * w * i) / 6 - 0.006, -w + (2 * w * i) / 6 + 0.006, y0 + 0.09, y0 + 0.7, 0.012, kar(AHS, 0.6)); }
    else { const m = -0.2; F.levha(D, x - w, x + w, y0, y0 + 0.85, z, [0, 0, 0.8, 0.4], kar(AHS, 0.8)); k(m - 0.05, m + 0.05, y0, 2.18, 0.07); for (const [a, b, kn] of [[-w + 0.08, m - 0.05, 2], [m + 0.05, w - 0.08, 3]]) { k(a, a + 0.07, y0, 2.16); k(b - 0.07, b, y0, 2.16); for (const [h0, h1] of [[y0, y0 + 0.1], [y0 + 0.78, y0 + 0.9], [2.06, 2.16]]) k(a, b, h0, h1); for (let i = 1; i < kn; i++) { const u = a + 0.07 + ((b - a - 0.14) * i) / kn; k(u - 0.02, u + 0.02, y0 + 0.9, 2.06, 0.04); } for (const h of [y0 + 1.08, 1.9]) k(a + 0.07, b - 0.07, h - 0.02, h + 0.02, 0.04); for (let q = 0; q < kn; q++) for (let j = 0; j < 3; j++) { const u = a + 0.09 + ((b - a - 0.18) * q) / kn, v = (b - a - 0.18) / kn; k(u + 0.015, u + v - 0.015, y0 + 0.13 + j * 0.215, y0 + 0.3 + j * 0.215, 0.035, kar(AHS, 1.15)); } } cubuk(S, "etMaden", F.V(x + m + 0.1, 1.16, z + 0.12), F.V(x + m + 0.19, 1.16, z + 0.12), 0.008, kar(GUM, 0.7), 6); F.kut("etMaden", x + m + 0.08, x + m + 0.11, 1.06, 1.24, z + 0.05, z + 0.075, GUM); }
  }
  function govde() {
    const c = [[-EN, -BO], [EN, -BO], [EN, BO], [-EN, BO]].map(([a, b]) => P(a, b)); // arka, yanlar
    for (const [p, q, yan] of [[c[1], c[0], 0], [c[2], c[1], 1], [c[0], c[3], -1]]) { const F = duz(S, p, q, Z), sg = yan > 0 ? -1 : 1, x = yan ? sg * (F.l / 2 - 1.9) : 0, O = yan ? [{ x, w: 1.5, y: ES + 0.75, h: 1.9, dik: 0.3, p: 1.5 }, { x: -sg * 2.2, w: 0.8, y: 1.3, h: 1.4, dik: 0.4, p: 2 }] : [{ x: -2.4, w: 0.8, y: 1.3, h: 1.4, dik: 0.4, p: 2 }, { x: 2.4, w: 0.8, y: 1.3, h: 1.4, dik: 0.4, p: 2 }]; F.ds = yan * 1.3 + 3; F.duvar("etTas", -0.3, 3.05, O, TAS); F.kut("etDuz", -F.l / 2 - 0.04, F.l / 2 + 0.04, -0.3, ES, 0, 0.09, kar(TAS, 0.95)); ustDuvar(F, 0); for (const q of O) { F.icYan("etDuz", q, 0, -0.22, kar(TAS, 0.75)); F.dolgu("etCam", q, -0.2); F.kut("etAhsap", q.x - 0.03, q.x + 0.03, q.y, q.y + q.h - 0.02, -0.2, -0.15, AHS); F.kut("etAhsap", q.x - q.w / 2, q.x + q.w / 2, q.y + q.h * 0.62, q.y + q.h * 0.62 + 0.06, -0.2, -0.15, AHS); F.kut("etDuz", q.x - q.w / 2 - 0.08, q.x + q.w / 2 + 0.08, q.y - 0.1, q.y, 0, 0.05, TAS); } }
    S.b("etDuz").duz(dk(-EN, EN, -BO, BO), null, Z + YK + 0.05, [0.55, 0.56, 0.58]);
  }
  function kubbeler() {
    // Sekizgen kasnak
    const c = P(...KD), a0 = Math.atan2(f[1], f[0]), sek = (q) => cokgen(8, q, a0).map(([x, y]) => [c[0] + x, c[1] + y]), k = sek(3.78); k.forEach((p, i) => { const F = duz(S, p, k[(i + 1) % 8], Z + YK); F.ds = i; F.duvar("etTas", 0, 1.86, [], kar(TAS, 1.06)); F.silme("etDuz", 1.78, [[0, 0], [0.06, 0.02], [0.08, 0.08], [0.08, 0.13], [-0.3, 0.17]], kar(TAS, 0.8), { gon: [0.414, 0.414, 0] }); });
    kubbe(c, Z + YK + 1.95, 3.58, 0.85, 3.55, 18, 1); for (const s of [-1, 0, 1]) { const q = P(s * 3.35, BO - 1.85); S.torna("etDuz", q, [[1.2, Z + YK], [1.2, Z + YK + 0.2], [1.12, Z + YK + 0.24]], 24, TAS); kubbe(q, Z + YK + 0.22, 1.13, 0.12, 0.92, 12, 0); }
    ALEM(c, Z + YK + 1.95 + 0.85 + 3.5, 1); for (const s of [-1, 0, 1]) ALEM(P(s * 3.35, BO - 1.85), Z + YK + 1.22, 0.68);
  }
  // Saç kubbe: her dilim ayrı tonda, birleşimlerde kabartma dikiş; güneş gören yanda alt levhalar ağarmış
  function kubbe(c, y, R, d, H, nk, buyuk) {
    const m = cep ? 2 : 4, k = cep ? 9 : 16, f0 = Math.atan2(f[1], f[0]), pr = (q) => (q < 0.16 ? [R * (0.985 + 0.015 * Math.sin((q / 0.16) * 1.57)), y + (d * q) / 0.16] : [Math.max(0.01, R * Math.cos(((q - 0.16) / 0.84) * 1.5708)), y + d + H * Math.sin(((q - 0.16) / 0.84) * 1.5708)]);
    for (let i = 0; i < nk; i++) { const u0 = f0 + (i / nk) * P2, ton = 0.62 + r() * 0.3, sic = r(), aci = ((((i + 0.5) / nk) * 360) + 360) % 360, ak = buyuk && aci > 20 && aci < 75 ? 0.75 : buyuk && aci > 0 && aci < 20 ? 0.2 : 0; ag(S.b("etSac"), (a, j) => { const t = u0 + ((a / m) * P2) / nk, [q, h] = pr(j / k); return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), h]; }, m, k, (a, j) => { const q = j / k, s = ak * (q < 0.55 ? 1 : 0.35), g = [1.0, 0.88 + 0.06 * sic, 0.84 + 0.1 * sic].map((v) => v * ton * (q < 0.5 ? 1 : 0.9)); return g.map((v, z) => v + ([3.7, 3.8, 3.9][z] - v) * s); }, (a, j) => [(i + a / m) * 0.31, (j / k) * 1.6]);
      const w = (j) => { const [q, h] = pr(j / k); return [c[0] + (q + 0.012) * Math.cos(u0), c[1] + (q + 0.012) * Math.sin(u0), h + 0.01]; }; for (let j = 0; j < k; j++) cubuk(S, "etSac", w(j), w(j + 1), buyuk ? 0.032 : 0.02, [1.05, 0.98, 0.95], 4); }
    if (buyuk) for (const q of [0.5]) { const [R1, h] = pr(q), n = cep ? 36 : 72; for (let i = 0; i < n; i++) { const w = (j) => [c[0] + (R1 + 0.01) * Math.cos((j / n) * P2), c[1] + (R1 + 0.01) * Math.sin((j / n) * P2), h]; cubuk(S, "etSac", w(i), w(i + 1), 0.018, [0.75, 0.68, 0.66], 4); } } S.torna("etSac", c, [[R + 0.12, y - 0.06], [R + 0.13, y], [R - 0.02, y + 0.06]], cep ? 32 : 64, [0.7, 0.62, 0.6]);
  }
  // Gümüş renkli alem: üst üste küreler, tepede açık ay halkası
  function ALEM(c, y, s) { const T = (L) => S.torna("etMaden", c, L.map(([a, b]) => [a * s, y + b * s]), cep ? 10 : 18, GUM), kure = (h, q, b = 0.8) => T(Array.from({ length: 9 }, (_, i) => { const t = -Math.PI / 2 + (i / 8) * Math.PI; return [Math.max(0.02, q * Math.cos(t)), h + q * b * Math.sin(t)]; })); T([[0.2, -0.05], [0.16, 0.05], [0.06, 0.12], [0.04, 0.2]]); kure(0.3, 0.13); kure(0.56, 0.17, 0.62); T([[0.035, 0.3], [0.03, 0.7], [0.022, 1.15]]); kure(0.78, 0.075); const n = 22, w = (i) => { const t = 1.95 + (i / n) * 5.5; return [c[0] + e[0] * 0.13 * s * Math.cos(t), c[1] + e[1] * 0.13 * s * Math.cos(t), y + (1.27 + 0.14 * Math.sin(t)) * s]; }; for (let i = 0; i < n; i++) cubuk(S, "etMaden", w(i), w(i + 1), (0.008 + 0.014 * Math.sin((i / n) * Math.PI)) * s, GUM, 6); }

  /* ================= Teras ve taş korkuluk ================= */
  function teras() {
    const T = "etZemin", { a0, a1, b0, b1, gap } = TR; S.b(T).duz(dk(a0, a1, b0, b1), [dk(-EN, EN, -BO, BO)], Z + 0.012, ZEM, 4);
    for (const [p, q] of [[[a0, b1], [-gap, b1]], [[gap, b1], [a1, b1]], [[a1, b1], [a1, b0]], [[a1, b0], [a0, b0]], [[a0, b0], [a0, b1]]]) korkuluk(p, q); for (const s of [-1, 1]) { const c = P(s * gap, b1); S.kutu("etDuz", c, e, Z - 0.6, 0.34, 0.34, 1.5, kar(KAP, 1.35)); S.kutu("etDuz", c, e, Z + 0.88, 0.42, 0.42, 0.2, kar(KAP, 0.95)); }
  }
  function korkuluk(p, q) {
    const F = duz(S, P(...p), P(...q), Z), l = F.l / 2, D = "etDuz"; (S.duvarHat ||= []).push([P(...p), P(...q)]); F.kut(D, -l, l, -0.7, 0.02, -0.17, 0.17, kar(KAP, 1.1)); F.kut(D, -l, l, 0.02, 0.14, -0.13, 0.13, kar(KAP, 1.3)); const nk = Math.round(F.l / 0.95); for (let i = 0; i < nk; i++) { const x = -l + (F.l * i) / nk; F.kut(D, x + 0.004, x + F.l / nk - 0.004, 0.86, 1.07, -0.19, 0.19, kar(KAP, 0.72 + r() * 0.5)); }
    const nb = Math.round(F.l / 0.36); for (let i = 0; i < nb; i++) { const x = -l + ((i + 0.5) * F.l) / nb, ty = kar(KAP, 1.15 + r() * 0.35), m = 4, H = 0.72; if (i % 9 === 8) { F.kut(D, x - 0.12, x + 0.12, 0.14, 0.86, -0.12, 0.12, ty); continue; }
      // zikzak kesilmiş dikme: yüzleri sırayla içe ve dışa kırılır
      const kes = (j) => { const g = j % 2 ? 0.115 : 0.07; return [[x - g, -g], [x + g, -g], [x + g, g], [x - g, g]].map(([u, z]) => F.V(u, 0.14 + (H * j) / (m * 2), z)); }; const Y = S.b(D); for (let j = 0; j < m * 2; j++) { const A = kes(j), C = kes(j + 1); for (let u = 0; u < 4; u++) { const v = (u + 1) % 4; Y.dort(A[u], A[v], C[v], C[u], [0, j / 40, 0.05, j / 40, 0.05, (j + 1) / 40, 0, (j + 1) / 40], kar(ty, j % 2 ? 1.05 : 0.72)); } } }
  }
  // Sağ yandaki basamaklı taş mezar: kimin olduğu fotoğraftan okunmuyor
  function mezar() { const c = P(...MZ), k = (L, W, h0, h1, t = 1) => S.kutu("etDuz", c, f, Z + h0, L, W, h1 - h0, kar(KAP, t)); k(2.9, 1.8, 0, 0.2, 1.1); k(2.4, 1.3, 0.2, 0.42, 1.25); k(2.0, 0.8, 0.42, 0.56, 1); const b = P(MZ[0], MZ[1] - 0.85); S.kutu("etDuz", b, e, Z + 0.5, 0.26, 0.2, 0.78, kar(KAP, 0.8)); S.torna("etDuz", b, [[0.13, Z + 1.28], [0.1, Z + 1.36], [0.01, Z + 1.4]], 10, kar(KAP, 0.8)); }
  function bitki() {
    // Kapıya inen yolun iki yanında zakkumlar
    const zak = (a, b, H) => { const c = P(a, b), y = S.h(...c), n = cep ? 220 : 760; for (let i = 0; i < 6; i++) { const t = r() * P2, q = 0.3 + r() * 0.5; cubuk(S, "etAhsap", [c[0], c[1], y], [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), y + H * (0.6 + r() * 0.3)], 0.018, renk("#6b5a44"), 4); } for (let i = 0; i < n; i++) { const t = r() * P2, h = r(), q = (0.25 + 0.75 * Math.sqrt(r())) * (0.3 + 0.75 * Math.sin(0.3 + h * 2.4)), p = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), y + 0.25 + h * H], cc = r() < 0.06, w = cc ? 0.05 : 0.036, L = cc ? 0.07 : 0.2, u = t + (r() - 0.5), d = [Math.cos(u) * L, Math.sin(u) * L, (r() - 0.2) * L], s = [-Math.sin(u) * w, Math.cos(u) * w]; S.b("etIbre").dort([p[0] - s[0], p[1] - s[1], p[2]], [p[0] + s[0], p[1] + s[1], p[2]], [p[0] + d[0] + s[0] * 0.3, p[1] + d[1] + s[1] * 0.3, p[2] + d[2]], [p[0] + d[0] - s[0] * 0.3, p[1] + d[1] - s[1] * 0.3, p[2] + d[2]], [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], cc ? renk("#ff9ab8").map((v) => v * 3) : kar([0.9, 1.15, 0.8], 1.1 + r() * 0.9)); } };
    for (const [a, b, h] of [[-6.6, 14.6, 1.5], [-8.6, 14.9, 1.8], [7.4, 14.8, 1.4], [-11.3, 9, 1.9], [-11.2, 1.5, 1.8], [12, 5, 1.6]]) zak(a, b, h);
    if (S.serpistir) { const es = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => { const [a, b] = ab(x, y); return !(a > -17 && a < 17 && b > -14 && b < 40); }; S.serpistir = function (b) { const d = es.call(this, b); for (const u of ["cinar", "servi", "cam"]) if (d.agac?.[u]) d.agac[u] = d.agac[u].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); if (d.lamba) d.lamba = d.lamba.filter(uz); if (d.yeni) d.yeni = d.yeni.filter(uz); if (d.tas) d.tas = d.tas.filter(([x, y]) => { const [a, b2] = ab(x, y); return !(a > TR.a0 - 1 && a < TR.a1 + 1 && b2 > TR.b0 - 1 && b2 < TR.b1 + 1) && !(Math.abs(a) < 11 && b2 > 0 && b2 < 36); }); return d; }; }
  }
  void UV;
}
