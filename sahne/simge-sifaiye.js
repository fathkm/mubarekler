// Sivas Şifaiye Medresesi (I. İzzeddin Keykâvus Dârüşşifâsı, 1217), şehir simgesi: yakından 2,6 km'ye kadar dış görünüş; Çifte Minareli Medrese'nin karşısındadır.
// Dayanak: yer, yön, oturum, avlu ve külahın yeri OpenStreetMap; cephe düzeni Wikimedia Commons fotoğraflarından ("Şifaiye Medrese (Sivas)" ve alt kategorileri).
// Yükseklikler fotoğraf oranından tahmindir: duvar 8, taçkapı 13, türbe saçağı 13,6, külah ucu 20,4 m. Türbe cephesindeki çini kitabelerin yerine düz çini ve bezeme konur; içi yoktur.
// Eksenler: (0,0) yapının ortası, y taçkapının baktığı yön (batı), x kuzey.
import { rk, kar, cok, dk, ofset } from "./simge-yap.js";
import { medreseTakim, KOYU } from "./simge-medrese.js";
import { tasTakim, tasAg } from "./simge-tas.js";

const PI = Math.PI, TAS = [0.95, 0.83, 0.64], TAS2 = [0.82, 0.71, 0.55], AK = [1.04, 0.95, 0.8], TUG = [0.66, 0.4, 0.3], TUG2 = [0.8, 0.56, 0.42], KUL = [0.8, 0.84, 0.9], YEN = [0.98, 0.88, 0.71], CINI = rk("#3f9db0"), LAC = rk("#2c5f86"), DIP = -7;

// Fotoğraftan ölçülen taş payları: beyazımsı ve sarı küfeki karışık, yer yer boz
const ORGU = [
  { renk: [TAS, YEN], sira: 0.42, boy: 0.95, derz: 0.022, koyu: 0.42, yama: 9, yk: 0.6, sk: 0.05, kir: 0.24, ton: [[0.13, 0.68, 0.67, 0.67], [0.33, 0.9, 0.86, 0.76], [0.32, 1.06, 1.09, 1.17], [0.22, 1.16, 1.25, 1.52]] },
  { renk: [TUG], sira: 0.085, boy: 0.26, derz: 0.014, koyu: 0.3, yama: 1.6, yk: 0.35, ton: [[0.25, 0.72, 0.74, 0.76], [0.3, 0.93, 0.92, 0.9], [0.3, 1.1, 1.08, 1.05], [0.15, 1.3, 1.36, 1.4]] }
];

export function sifaiye({ yakin, sade, sahne, d = 999, komsu }) {
  const ac = yakin || (!!sahne.cep && !sade), t = tasTakim(medreseTakim(yakin, sade), ORGU, ac), { S, K, D, yuz, uc, yan, kapak, silme, at, kusak, torna, alem, delikli, orgu, serit, bordur, kavsara, avlu, dizi, ton } = t;
  const W = 27.5, B = 30.8, H = 8, PW = 5.8, PH = 13, Y1 = B + 1.5, AX0 = -15.2, AX1 = 10.5, AY0 = -16.8, AY1 = 15.4, TB = [-23.8, -0.5], O = { d: 0.2, sira: 0.62, boy: 1.35 };
  yan(S, dk(-W, W, -B, B), DIP, 0, TAS2);
  /* --- Dış duvarlar: iki sıra küçük pencere, taş çörtenler, güneyde türbe eyvanının taşkın bölümü --- */
  const alt = (x, w = 0.95, h = 1.75) => [x, 0.95, w, h, 1, KOYU, 0.4], ust = (x) => [x, 6.35, 0.5, 0.7, 1, KOYU, 0.25], maz = (x) => [x, 5.35, 0.42, 0.42, 0, KOYU, 0.15];
  const corten = (a, b, L) => { if (sade) return; const q = at(a, b)[1]; for (const x of L) for (const [o0, o1] of [[0, 0.75]]) { const p = [q(x - 0.16, 0, o0), q(x - 0.16, 0, o1), q(x + 0.16, 0, o1), q(x + 0.16, 0, o0)].map((v) => v.slice(0, 2)); yan(S, p.slice().reverse(), 6.05, 6.32, AK); kapak(S, p.slice().reverse(), 6.32, AK); } };
  const duvar = (a, b, A, U, M, r = TAS, h = H) => { orgu(a, b, 0, h, [...A.map((x) => alt(x)), ...U.map(ust), ...M.map(maz)], r, O); corten(a, b, U); serit(at(a, b)[1], 0, at(a, b)[0], h - 0.02, h + 0.22, 0.12, AK); };
  // güney cephesi (x = -W): batıdan doğuya bakışta solda taçkapı köşesi
  duvar([-W, B], [-W, 7], [4, 9.5, 14, 18, 21.8], [4, 9.5, 15, 20.5], [12, 17.6]); duvar([-W, -8], [-W, -B], [3, 7.5, 12, 17, 20.5], [5.5, 11, 17.5], [2.5, 14]); { const x = -W - 0.7, a = [x, 7], b = [x, -8]; yan(S, dk(x, -W, -8, 7), DIP, 0, TAS2); duvar(a, b, [3, 7.5, 12], [3.4, 11.6], [7.5], YEN, 8.9); orgu([-W, 7], a, 0, 8.9, [], TAS, O); orgu(b, [-W, -8], 0, 8.9, [], TAS, O); }
  duvar([W, -B], [W, B], [5, 12, 19, 26, 33, 40, 47, 55], [8.5, 22, 36, 50], [15, 29, 43], TAS2); duvar([-W, -B], [W, -B], [6, 13, 42, 49], [9, 18, 37, 46], [27.5], TAS2);
  /* --- Batı cephesi ve taçkapı --- */
  for (const e of [1, -1]) { const a = e > 0 ? [W, B] : [-PW, B], b = e > 0 ? [PW, B] : [-W, B], u = (v) => (e > 0 ? W - PW - v : v); duvar(a, b, [], [u(6), u(15)], [u(3.4)], TAS); orgu(a, b, 1.7, 1.71, [], TAS); if (!sade) for (const v of [3.4, 11]) { const q = at(a, b)[1]; serit(q, u(v) - 0.5, u(v) + 0.5, 2.2, 3.4, 0.02, KOYU); serit(q, u(v) - 0.62, u(v) + 0.62, 3.4, 3.58, 0.08, AK); } }
  { const a = [PW, Y1], b = [-PW, Y1], q = at(a, b)[1], c = PW, IG = 2.75; yan(S, ofset(dk(-PW, PW, B, Y1), 0.12), DIP, 0.7, TAS2); orgu([PW, B - 6], a, 0, PH, [], TAS, O); orgu(b, [-PW, B - 6], 0, PH, [], TAS, O); orgu([-PW, B - 6], [PW, B - 6], H, PH, [[PW, H + 1.6, 1.6, 2, 0, KOYU, 0.3]], TAS2, O); kapak(S, dk(-PW, PW, B - 6, Y1), PH, TAS2);
    kavsara([IG, Y1], [-IG, Y1], 0, 9.6, IG, IG * 2 - 0.2, 4.9, 9.35, TAS, { ic: 2.1, kapi: [3.1, 4.3], n: 8, kr: [0.12, 0.1, 0.09] }); for (const s of [0, 1]) { const x0 = s ? c + IG : 0, x1 = s ? 2 * c : c - IG; orgu(q(x0, 0).slice(0, 2), q(x1, 0).slice(0, 2), 0, 9.6, [], TAS, O); } orgu(a, b, 9.6, PH, [], TAS, O);
    if (!sade) { for (const s of [-1, 1]) { bordur(q, c + s * 3.45 - 0.33, 0.8, 11.3, 0.66, kar(TAS, 0.97)); serit(q, c + s * 4.05 - 0.08, c + s * 4.05 + 0.08, 0.8, 11.8, 0.12, AK); bordur(q, c + s * 4.85 - 0.38, 0.8, 12, 0.76, kar(TAS, 0.95)); serit(q, c + s * 5.6 - 0.14, c + s * 5.6 + 0.14, 0, PH, 0.13, AK); } bordur(q, 11.05, c - 3.1, c + 3.1, 0.6, kar(TAS, 0.97), 1); serit(q, c - 4.1, c + 4.1, 11.8, 11.96, 0.12, AK); serit(q, 0, 2 * c, PH - 0.4, PH, 0.2, AK); const n = yakin ? 16 : 8, P = (R, i, o) => { const f = PI * (1 - i / n); return q(c + R * Math.cos(f), 7.35 + R * Math.sin(f), o); }; for (const [r0, r1, o, r] of [[2.85, 3.12, 0.15, AK]]) for (let i = 0; i < n; i++) { yuz(S, P(r0, i, o), P(r0, i + 1, o), P(r1, i + 1, o), P(r1, i, o), r); yuz(S, P(r1, i, o), P(r1, i + 1, o), P(r1, i + 1, 0), P(r1, i, 0), kar(r, 0.95)); } } }
  /* --- Çatı, avlu, ana eyvan ve türbenin çinili cephesi --- */
  { const o = dk(-W, W, -B, B), i = dk(AX0, AX1, AY0, AY1); o.forEach((a, k) => { const j = (k + 1) % 4; yuz(S, [...a, H + 0.05], [...o[j], H + 0.05], [...i[j], H + 0.05], [...i[k], H + 0.05], [0.72, 0.68, 0.6]); }); const e = dk(-W - 0.7, AX0 - 0.6, -8, 7); orgu([AX0 - 0.6, -8], [AX0 - 0.6, 7], H, 8.9, [], TAS, O); orgu([-W, -8], [AX0 - 0.6, -8], H, 8.9, [], TAS, O); orgu([AX0 - 0.6, 7], [-W, 7], H, 8.9, [], TAS, O); kapak(S, e, 8.92, [0.74, 0.7, 0.62]); const m = dk(-8.6, 4, -B + 0.4, AY0 - 0.5); m.forEach((a, k) => orgu(a, m[(k + 1) % 4], H, 10, [], TAS2, O)); kapak(S, m, 10, [0.72, 0.68, 0.6]); silme(S, m, 9.8, 0.2, 0.15, AK); }
  const elle = d < 45; // türbenin kendi sahnesi: avluyu, çinili cepheyi ve kasnağı izzeddin-sifaiye.js çizer
  if (!elle) avlu(AX0, AX1, AY0, AY1, 0.1, H, TAS, { eyvan: [7, 7.2], alt: 4, zem: [0.75, 0.69, 0.58] });
  if (!sade && !elle) { const y = (AY0 + AY1) / 2, a = [AX0 + 0.06, y + 3.3], b = [AX0 + 0.06, y - 3.3]; void a; const q = at(b, [AX0 + 0.06, y + 3.3])[1], Q = (x, h, o) => q(6.6 - x, h, o), pl = (x0, x1, y0, y1, o, r) => yuz(D, [AX0 + 0.06 + o, y - 3.3 + x0, y0], [AX0 + 0.06 + o, y - 3.3 + x1, y0], [AX0 + 0.06 + o, y - 3.3 + x1, y1], [AX0 + 0.06 + o, y - 3.3 + x0, y1], r); void Q; pl(0, 6.6, 0.1, 6.3, 0, rk("#a9694c")); pl(0.2, 6.4, 5.55, 6.05, 0.03, CINI); for (const x of [1.15, 3.3, 5.45]) { pl(x - 0.8, x + 0.8, 4.45, 5.2, 0.03, LAC); pl(x - 0.75, x + 0.75, 2.75, 4.2, 0.03, CINI); pl(x - 0.55, x + 0.55, 2.8, 4, 0.06, rk("#c59a7c")); pl(x - (x === 3.3 ? 0.5 : 0.62), x + (x === 3.3 ? 0.5 : 0.62), x === 3.3 ? 0.1 : 0.9, 2.5, 0.05, rk("#33261d")); } }
  /* --- On köşeli tuğla türbe: kemerli nişler, çini benekler, kurşun külah --- */
  if (!elle && !komsu?.(-36, -0.7)) { const r = 4.55, h0 = 8.9, h1 = 13.6, p = cok(TB, r, 10, PI / 10), L = 2 * r * Math.sin(PI / 10); yan(S, cok(TB, r + 0.5, 10, PI / 10), h0, h0 + 0.35, TAS); kapak(K, cok(TB, r + 0.5, 10, PI / 10), h0 + 0.35, [0.6, 0.55, 0.52]);
    p.forEach((a, i) => { const b = p[(i + 1) % 10], [l, q] = at(a, b); delikli(S, a, b, [h0 + 0.35, h1], sade ? [] : [[L / 2, h0 + 0.55, 2, 2.75, 2, null, 0]], TUG, 0.22); if (sade) return; yuz(S, q(0.2, h0 + 0.4, -0.22), q(l - 0.2, h0 + 0.4, -0.22), q(l - 0.2, h0 + 3.5, -0.22), q(0.2, h0 + 3.5, -0.22), TUG2); kusak(S, a, b, [L / 2, h0 + 0.55, 2, 2.75, 2], 0.16, 0.07, kar(TUG, 1.1)); serit(q, 0.18, l - 0.18, h1 - 1.05, h1 - 0.92, 0.07, kar(TUG, 1.12)); for (const x of [0.18, l - 0.3]) serit(q, x, x + 0.12, h0 + 0.5, h1 - 1.05, 0.07, kar(TUG, 1.12));
      if (yakin) for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) { const x = L / 2 - 0.66 + j * 0.44 + (k % 2 ? 0.11 : -0.11), y = h0 + 0.85 + k * 0.38; if (Math.abs(x - L / 2) > 0.95 - Math.max(0, k - 3) * 0.3) continue; const e = 0.15, V = (u, v) => q(x + u, y + v, -0.19); yuz(D, V(0, -e), V(e, 0), V(0, e), V(-e, 0), (j + k) % 3 ? rk("#d9c1a4") : CINI); } });
    const s = cok(TB, r + 0.42, 10, PI / 10), T = 20.4, m = TB; yan(S, p, h1 - 0.35, h1, kar(TUG, 0.8), s); yan(K, s, h1, h1 + 0.14, kar(KUL, 0.6)); s.forEach((a, i) => { const b = s[(i + 1) % 10], n = yakin ? 3 : 1; for (let k = 0; k < n; k++) { const f = (v) => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, h1 + 0.14]; uc(K, f(k / n), f((k + 1) / n), [...m, T], ton(KUL, 0.1)); } }); alem(m, T - 0.15, 0.5, rk("#55504a")); }
  void torna; void dizi;
  return tasAg(t, sahne, "sifaiye", ORGU, ac);
}
