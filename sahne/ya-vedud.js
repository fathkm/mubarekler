// YÂ VEDÛD (ŞEYH ABDÜLVEDÛD) TÜRBESİ, Ayvansaray/İstanbul: 1876'da Pertevniyal Vâlide Sultan'ın yaptırdığı kesme taş türbe; çevre yolu yapılırken bugünkü yerine taşındı
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest fotoğraflar, Eyüpsultan Belediyesi'nin tanıtım sayfası. Yükseklikler fotoğraf oranından; fotoğrafta görünmeyen yüzler ve çatı eğimi kestirmedir.
// Serbest lisanslı iç fotoğraf yok: ziyaret kapıda biter. Yerel eksen P(a, b): a kapı cephesinden dışarı, b cepheye bakınca sağa; h döşemeden metre.
import { ccw } from "./yapi.js";
import { yvMalzeme } from "./ya-vedud-doku.js";
import { yvCevre } from "./ya-vedud-cevre.js";
import { cevre, duz } from "./mihrisah-ortak.js";
import { P2, kar, cubuk, renk, B } from "./barok-ortak.js";

const A = 3, BB = 3.225, TAS = renk("#ffffff"), KOY = renk("#ddd6c8"), GRL = renk("#383d44"), AHS = renk("#74452a"), AHK = renk("#4a2a19");
const pen = (x, w = 1.1) => ({ x, w, y: 1.02, h: 2.74, dik: w / 2, p: 2 }), KAPI = { x: 2.42, w: 0.74, y: 0.5, h: 2.2, dik: 0.37, p: 2 };

export function yaVedud(S) {
  const C = [1.4, -2.5], on = [0.868, -0.496], sag = [0.496, 0.868], P = (a, b) => [C[0] + a * on[0] + b * sag[0], C[1] + a * on[1] + b * sag[1]], ab = (x, y) => [(x - C[0]) * on[0] + (y - C[1]) * on[1], (x - C[0]) * sag[0] + (y - C[1]) * sag[1]], Z = S.ham(...C) + 0.05, Q = (a, b, h) => [...P(a, b), Z + h];
  const o = { C, merkez: C, yari: 5.2, on, P, T: P, ab, Q, Z, tepe: 6.6, vakit: "sabah", insanOto: 0, engeller: [], dolu: [ccw([P(A, -BB), P(A, BB), P(-A, BB), P(-A, -BB)])], alan: [], agac: [], yayDar: [-10, 3], bakis: { u: [Math.cos(-0.62), Math.sin(-0.62)], e: 0.12, d: 11.8 }, yuru: [...P(8, 1.6), ...P(4.6, 1.2)], icMalzeme: () => yvMalzeme(S.cep), get cep() { return !!S.cep; } };
  yvCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [Q(9.6, -0.6, 2.0), Q(8.2, 0.2, 1.8)], bak: Q(3, -0.1, 2.5), ad: "Yâ Vedûd Türbesi", yazi: "İstanbul'un fethinde bulunan Şeyh Abdülvedûd burada anılır. \"Yâ Vedûd\" zikriyle tanındığı için bu adla bilinir. Bugünkü taş türbe 1876'da yapılmıştır." },
    { yol: [Q(6.6, -0.6, 1.72), Q(4.75, -0.85, 1.66)], bak: Q(3, -0.97, 1.72), ad: "Pencere arasındaki kitabe", yazi: "Kitabe onu Fatih Sultan Mehmed ile birlikte Ayasofya'ya gelen ve orada kerameti görülen Şeyh Abdülvedûd Dede diye anar." },
    { yol: [Q(5.6, -3.4, 1.72), Q(5.4, -5.1, 1.9)], bak: Q(3, -1.2, 2.9), ad: "Kemerli pencereler", yazi: "Türbeye dokuz pencere ışık verir. Kemerlerin ortasında kıvrımlı kilit taşı, demirlerin üstünde ışın gibi açılan çubuklar vardır." },
    { yol: [Q(6.6, 0.6, 1.72), Q(5.2, 2.3, 1.75)], bak: Q(3, 2.4, 3.4), ad: "Kapı kitabesi", yazi: "Yaldızlı iki satır, türbeyi annesinin Sultan Abdülaziz'in ruhu için tamamlattığını bildirir. Altındaki tarih 1293, yani 1876'dır." },
    { yol: [Q(4.55, 2.36, 1.68)], bak: Q(3, 2.35, 1.5), ad: "Kapının önünde dua", yazi: "İçeride Yâ Vedûd Hazretleri'nin ahşap sandukasıyla üç kabir daha bulunur. İçerinin serbest lisanslı bir fotoğrafı bulunamadı; ziyaret kapının önünde, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...Q(4.6, 0.75, 0), P(3, 0.6), "dua", "amca"], [...Q(6.4, -2.6, 0), P(3, -1.5), "dua", "hanim"]];
  o.yap = () => { govde(); cati(); yvCevre(S, o); }; return o;

  // Keskin kenarlı silme: her kademe ayrı yüzey
  function sert(F, ad, y, P, r, op) { for (let j = 1; j < P.length; j++) { const e = P[j][1] - P[j - 1][1], dz = P[j][0] - P[j - 1][0], k = dz > 0.004 && e < dz * 2 ? 0.72 + 0.2 * Math.min(1, e / dz) : 1; F.silme(ad, y, [P[j - 1], P[j]], () => kar(r, k), { ...op, uc: 1 }); } }
  // Pervaz: üç kademeli kemer ve kıvrımlı kilit taşı
  function kemer(F, q, z, g = 0.25, k = 1) { const n = S.cep ? 12 : 22, L = cevre(q, n).slice(1, -1), s = g / 0.25; { const Pf = [[0, z], [0, z + 0.05], [0.075 * s, z + 0.055], [0.075 * s, z + 0.08], [0.15 * s, z + 0.085], [0.15 * s, z + 0.11], [0.2 * s, z + 0.14], [0.25 * s, z + 0.14], [0.25 * s, z]]; for (let j = 1; j < Pf.length; j++) F.cerc("yvSilme", L, [Pf[j - 1], Pf[j]], kar(TAS, j % 2 && j > 1 ? 0.84 : 1)); }
    // Kilit taşı: üstü dışa kıvrılan, yüzü dört boğumlu küçük konsol
    const t = q.y + q.h, w = 0.085 * k, H = 0.25 * k; F.kut("yvSilme", q.x - w, q.x + w, t - 0.05, t + H - 0.02, z, z + 0.12, KOY); for (const e of [-0.75, -0.25, 0.25, 0.75]) { const c = [[t - 0.055, 0.13], [t - 0.03, 0.155], [t + H * 0.3, 0.135], [t + H * 0.65, 0.16], [t + H * 0.9, 0.2], [t + H, 0.19]]; F.boru("yvSilme", [c[0], ...c].map(([h]) => [q.x + e * w, h]).slice(1), z + 0.125, 0.021 * k, TAS, false, S.cep ? 5 : 8); for (const [h, g2] of [[t + H - 0.035 * k, 0.17], [t - 0.035, 0.13]]) F.kut("yvSilme", q.x + e * w - 0.018 * k, q.x + e * w + 0.018 * k, h - 0.02, h + 0.02, z, z + g2, TAS); } F.kut("yvSilme", q.x - w * 1.15, q.x + w * 1.15, t + H - 0.01, t + H + 0.025, z, z + 0.185, TAS); }
  // Ahşap doğrama ve önünde dövme demir şebeke
  function pencere(F, q) { const x0 = q.x - q.w / 2, x1 = q.x + q.w / 2, ys = q.y + q.h - q.dik, D = "yvDemir", k = S.cep ? 3 : 5; F.icYan("yvSilme", q, 0, -0.42, KOY); F.dolgu("blCam", q, -0.36, renk("#4c5256"));
    { const z0 = -0.36, z1 = -0.27, W = "blAhsap"; for (const [a, b] of [[x0, x0 + 0.08], [q.x - 0.055, q.x + 0.055], [x1 - 0.08, x1]]) F.kut(W, a, b, q.y, ys, z0, z1, AHS); for (const h of [q.y, q.y + 0.56, q.y + 1.12, q.y + 1.68, ys - 0.05]) F.kut(W, x0, x1, h, h + 0.09, z0, z1 - 0.01, h > ys - 0.1 ? AHK : AHS); F.boru(W, cevre({ ...q, w: q.w - 0.08, dik: q.dik - 0.04, h: q.h - 0.04 }, 12).slice(1, -1), -0.31, 0.045, AHS, false, 4); for (const s of [-1, 0, 1]) F.boru(W, [[q.x, ys], [q.x + s * 0.3, ys + 0.43 - Math.abs(s) * 0.03 + (s ? 0 : 0.07)]], -0.31, 0.032, AHS, false, 4); }
    const z = -0.1, n = 9; for (let i = 0; i < n; i++) { const x = x0 + 0.03 + (i * (q.w - 0.06)) / (n - 1); cubuk(S, D, F.V(x, q.y, z), F.V(x, ys - 0.2, z), 0.0135, GRL, k); } for (const h of [0.28, 0.8, 1.32, 1.84]) { cubuk(S, D, F.V(x0, q.y + h, z), F.V(x1, q.y + h, z), 0.013, GRL, k); for (let i = 0; i < n; i++) { const x = x0 + 0.03 + (i * (q.w - 0.06)) / (n - 1); F.kut(D, x - 0.022, x + 0.022, q.y + h - 0.024, q.y + h + 0.024, z - 0.022, z + 0.022, GRL); } }
    F.kut(D, x0, x1, ys - 0.215, ys - 0.185, z - 0.02, z + 0.02, GRL); F.boru(D, cevre({ ...q, w: q.w - 0.02, dik: q.dik - 0.01, h: q.h - 0.01 }, 14).slice(1, -1), z, 0.014, GRL, false, 4); const c = ys + 0.14; F.kut(D, x0 + 0.02, x1 - 0.02, ys + 0.02, ys + 0.044, z - 0.012, z + 0.012, GRL); for (const s of [-1, 1]) { F.boru(D, [[x0 + 0.02, ys + (s > 0 ? -0.18 : 0.02)], [x1 - 0.02, ys + (s > 0 ? 0.02 : -0.18)]], z + 0.01, 0.012, GRL, false, 4); for (const [r, y] of [[0.05, -0.09], [0.04, 0.09], [0.035, 0.26]]) F.boru(D, Array.from({ length: 12 }, (_, i) => { const t = i * 0.75, e = r * (1 - i * 0.06); return [q.x + s * (0.45 - y * 0.2) + e * Math.cos(t), ys + y + e * Math.sin(t)]; }), z, 0.009, GRL, false, 4); }
    F.boru(D, Array.from({ length: 10 }, (_, i) => { const t = (i / 9) * Math.PI; return [q.x + 0.1 * Math.cos(t), c + 0.1 * Math.sin(t)]; }), z + 0.01, 0.013, GRL, false, 4); F.kut(D, q.x - 0.13, q.x + 0.13, c - 0.014, c + 0.014, z - 0.01, z + 0.02, GRL); for (let i = 0; i <= 8; i++) { const t = (i / 8) * Math.PI, R = Math.min(0.34, (0.52 ** 2 - 0.2 ** 2 * Math.cos(t) ** 2) ** 0.5 - 0.2 * Math.sin(t) - 0.01); cubuk(S, D, F.V(q.x + 0.1 * Math.cos(t), c + 0.1 * Math.sin(t), z), F.V(q.x + R * Math.cos(t), c + R * Math.sin(t), z), 0.012, GRL, k); } }

  function govde() {
    const F = [duz(S, P(A, -BB), P(A, BB), Z), duz(S, P(A, BB), P(-A, BB), Z), duz(S, P(-A, BB), P(-A, -BB), Z), duz(S, P(-A, -BB), P(A, -BB), Z)], gon = [1, 1, 0];
    F.forEach((f, i) => {
      const l = f.l / 2, W = i === 0 ? [pen(-2.2), pen(0.2)] : i === 2 ? [pen(-2.05), pen(0), pen(2.05)] : [pen(-1.5), pen(1.5)], O = i === 0 ? [...W, KAPI] : W, kp = i === 0; f.ds = i * 1.7;
      f.duvar("yvTas", -0.9, 5.05, O, TAS); W.forEach((q) => { pencere(f, q); });
      // Kaide, denizlik silmesi ve ayak kaidesi
      const kes = kp ? [[-l, KAPI.x - 0.37], [KAPI.x + 0.37, l]] : [[-l, l]]; for (const [a, b] of kes) { const g = [a < -l + 0.01 ? 1 : 0, b > l - 0.01 ? 1 : 0, 0]; f.silme("yvTas", 0, [[0.09, -0.9], [0.09, 0.8]], TAS, { x0: a, x1: b, gon: g }); sert(f, "yvSilme", 0.8, [[0.09, 0], [0.11, 0.015], [0.112, 0.045], [0.135, 0.055], [0.15, 0.085], [0.15, 0.105], [0.13, 0.115], [0.16, 0.13], [0.175, 0.16], [0.175, 0.2], [0.15, 0.215], [-0.02, 0.22]], TAS, { x0: a, x1: b, gon: g }); if (kp) for (const x of [a, b]) if (Math.abs(x) < l - 0.01) f.kut("yvTas", x - 0.003, x + 0.003, -0.4, 1.0, -0.02, 0.09, KOY); }
      const ar = []; { let e = -l; for (const q of [...O].sort((a, b) => a.x - b.x)) { ar.push([e, q.x - q.w / 2]); e = q.x + q.w / 2; } ar.push([e, l]); }
      for (const [a, b] of ar) { const g = [a < -l + 0.01 ? 1 : 0, b > l - 0.01 ? 1 : 0, 0]; sert(f, "yvSilme", 1.02, [[0.13, 0], [0.13, 0.085], [0.1, 0.092], [0.115, 0.12], [0.115, 0.15], [0.085, 0.165], [0.07, 0.19], [0.075, 0.21], [0.06, 0.225], [0.04, 0.25], [0, 0.26]], TAS, { x0: a, x1: b, gon: g }); }
      // Üzengi kuşağı: kapının yanında küçük kemere yer bırakır
      const imp = [[0, 0], [0.045, 0.004], [0.05, 0.05], [0.07, 0.055], [0.075, 0.095], [0.1, 0.115], [0.125, 0.14], [0.13, 0.175], [0, 0.185]]; for (let k = 0; k < ar.length; k++) { let [a, b] = ar[k]; if (kp && k === 2) b = 1.9; if (kp && k === 3) a = l - 0.2; sert(f, "yvSilme", 3.03, imp, TAS, { x0: a, x1: b, gon: [a < -l + 0.01 ? 1 : 0, b > l - 0.01 ? 1 : 0, 0] }); }
      W.forEach((q) => kemer(f, q, 0));
      // Kemer araları ve ayak yüzleri hafifçe öne çıkar
      const cik = kp ? [[-0.59, -0.35], [0.75, 1.86]] : W.flatMap((q) => [[q.x - q.w / 2 - 0.26, q.x - q.w / 2], [q.x + q.w / 2, q.x + q.w / 2 + 0.26]]); for (const [a, b] of cik) f.kut("yvTas", a, b, 1.2, 3.05, 0, 0.045, TAS); if (kp) for (const [a, b] of [[-0.59, 1.86]]) { const n = 24, X = Array.from({ length: n + 1 }, (_, j) => a + ((b - a) * j) / n), q = W[1]; f.ser("yvTas", X, (x) => { const d = Math.abs(x - q.x), R = q.w / 2 + 0.24; return d < R ? Math.max(3.2, q.y + q.h - q.dik + Math.sqrt(R * R - d * d)) : 3.2; }, () => 4.5, 0.045, TAS); for (const x of [a, b]) { f.kut("yvTas", x - 0.004, x + 0.004, 3.2, 4.5, 0, 0.046, KOY); f.kut("yvDemir", x + (x < 0 ? -0.012 : 0), x + (x < 0 ? 0 : 0.012), 1.28, 4.42, 0, 0.004, renk("#4a463e")); }; }
      // Saçak silmesi, düz parapet, üst silme
      sert(f, "yvSilme", 4.42, [[0, 0], [0.04, 0.02], [0.05, 0.08], [0.1, 0.11], [0.11, 0.17], [0.2, 0.25], [0.25, 0.28], [0.26, 0.36], [0.22, 0.39], [0.04, 0.42]], TAS, { gon }); f.silme("yvTas", 4.84, [[0.04, 0], [0.04, 0.24]], TAS, { gon }); sert(f, "yvSilme", 5.06, [[0.04, 0], [0.09, 0.03], [0.1, 0.08], [0.16, 0.13], [0.17, 0.18], [-0.2, 0.18]], TAS, { gon }); f.silme("yvDemir", 5.24, [[0.1, 0], [0.22, 0.0], [0.23, 0.07], [0.1, 0.08]], GRL, { gon });
    });
    kapi(F[0]);
  }
  function kapi(F) { const q = KAPI, D = "yvDemir", KP = renk("#1b1e24"), KP2 = renk("#2a2e35"), x0 = q.x - q.w / 2, x1 = q.x + q.w / 2, ys = q.y + q.h - q.dik; F.icYan("yvSilme", q, 0, -0.34, KOY); F.dolgu(D, q, -0.24, KP); F.boru(D, cevre({ ...q, w: q.w - 0.05, dik: q.dik - 0.02, h: q.h - 0.02 }, 12), -0.22, 0.022, KP2, true, 4); for (const h of [0.62, 1.32]) { F.kut(D, x0 + 0.02, x1 - 0.02, q.y + h, q.y + h + 0.05, -0.24, -0.215, KP2); for (const x of [x0 + 0.08, q.x, x1 - 0.08]) F.kut(D, x - 0.012, x + 0.012, q.y + h + 0.012, q.y + h + 0.036, -0.215, -0.2, GRL); }
    F.kut(D, x1 - 0.05, x1 - 0.005, 1.0, 1.12, -0.24, -0.19, GRL); F.boru(D, Array.from({ length: 12 }, (_, i) => [x0 + 0.13 + 0.05 * Math.cos((i / 12) * P2), 1.62 + 0.05 * Math.sin((i / 12) * P2)]), -0.19, 0.008, renk("#4b5058"), true, 5); F.kut(D, x0 + 0.115, x0 + 0.145, 1.65, 1.7, -0.24, -0.18, GRL);
    kemer(F, q, 0, 0.17, 0.72); for (const [a, b] of [[x0 - 0.17, x0], [x1, x1 + 0.17]]) { sert(F, "yvSilme", 2.14, [[0, 0], [0.05, 0.01], [0.055, 0.06], [0.08, 0.1], [0.11, 0.13], [0.12, 0.17], [0, 0.19]], TAS, { x0: a, x1: b }); F.kut("yvTas", a, b, 1.2, 2.15, 0, 0.035, TAS); }
    F.kut("yvSilme", x0, x1, 0.2, q.y, -0.34, 0.08, KOY); F.kut("yvSilme", x0 - 0.12, x1 + 0.2, -0.3, 0.3, 0, 0.62, renk("#c9c2b4"));
    F.kut("mhMermer", 1.875, 3.08, 3.215, 3.575, 0, 0.012, renk("#cfd0cd")); F.levha("yvKapiKit", 1.88, 3.075, 3.22, 3.57, 0.016, [0, 0, 1, 1]); F.kut("mhMermer", -1.255, -0.765, 1.255, 1.915, 0, 0.03, renk("#dcdcd8")); F.levha("yvKucukKit", -1.245, -0.775, 1.265, 1.905, 0.033, [0, 0, 1, 1]);
  }
  function cati() { // belediyenin tanıtımına göre ahşap ve kiremit; eğimi kestirme
    const y0 = Z + 5.3, y1 = Z + 6.55, a = A + 0.1, b = BB + 0.1, c = [[a, -b], [a, b], [-a, b], [-a, -b]].map((q) => P(...q)), s = P(0, -0.35), t = P(0, 0.35), Y = S.b("kiremit"), k = 2.4, L = 2 * b, v = Math.hypot(a, 1.2) / k; for (const [p, q, r, e, l] of [[c[0], c[1], t, s, L], [c[1], c[2], t, t, 2 * a], [c[2], c[3], s, t, L], [c[3], c[0], s, s, 2 * a]]) Y.dort([...p, y0], [...q, y0], [...r, y1], [...e, y1], [0, 0, l / k, 0, l / 2 / k + 0.1, v, l / 2 / k - 0.1, v], B, 0.92); for (const [p, q] of [[c[0], s], [c[1], t], [c[2], t], [c[3], s], [s, t]]) cubuk(S, "kiremit", [...p, p === s ? y1 : y0], [...q, y1], 0.07, B, 6);
  }
}
