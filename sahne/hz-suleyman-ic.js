// Hz. Süleyman ve 27 Sahâbe Türbesi'nin içi: ortada bazalt ayak, dört çapraz tonoz, oymalı taş kabirler, beyaz demir parmaklık.
// Dayanak: Commons'taki iki iç ayrıntı fotoğrafı (oymalı kabir, uzun baş taşları, mızrak uçlu beyaz parmaklık). Tonoz biçimi, kabir sayısı ve yerleri tahminîdir.
import { renk, B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { canliYap } from "./barok-ortak.js";
import { kF, kapiL, kar, PI2 } from "./ozdemiroglu-ortak.js";
import { dzMalzeme, R, SR } from "./ozdemiroglu-doku.js";
import { HS } from "./hz-suleyman.js";

export function hsIc(S, o) {
  const { P, K, g, w } = o, { cep, Y, sec, r, DZ, kut, kutK, yan, levha, yuzN, tas, dose, sira } = P, ad = "icDzTas", { a0, a1, b0, b1, kt, W, H, y } = HS, x0 = a0 + 0.75, x1 = a1 - 0.35, y0 = b0 + 0.75, y1 = b1 - 0.65, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, bz = kt + 1.75, bh = 2.15, ds = { ad, derz: renk("#8d867a"), dd: 0.008 }, HT = bz + bh;
  const L = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], sr = [...sira(kt, y, 0.29), ...sira(y, HT, 0.29).slice(1)];
  for (let i = 0; i < 4; i++) { const N = DZ(L[(i + 1) % 4], L[i]), l = N.l / 2, X = i === 0 ? HS.ha.map((a) => xm - a) : i === 3 ? HS.hb.map((b) => b - ym) : [], D = X.flatMap((x) => [{ u0: x - W, u1: x + W, alt: kt + 0.12, ust: () => y }, { u0: x - W, u1: x + W, alt: y, ust: kF(W, H, y, x) }]); if (i === 2) D.push({ u0: HS.ka - xm - HS.kw, u1: HS.ka - xm + HS.kw, alt: kt, ust: kF(HS.kw, 0.55, kt + 2.15, HS.ka - xm) }); tas(N, sr, [-l, l], { ...ds, delik: D }); if (i === 1) { yuzN("icDzAhsap", N, kapiL(2.2, 0.55, kt, 0.4, kt + 1.9, 12), 0.01, 0.5, renk("#6d4128")); kut("icDzAhsap", N, 2.2, kt, 0.05, 2.25, 0.01, 0.05, renk("#54301c")); } }
  // dört çapraz tonoz
  const BX = (x1 - x0) / 4, BY = (y1 - y0) / 4, n = cep ? 10 : 16, eg = (s) => 0.7 * Math.sqrt(Math.max(0, 1 - s * s)) + 0.3 * (1 - s); for (const i of [0, 1]) for (const j of [0, 1]) { const cx = x0 + BX * (1 + 2 * i), cy = y0 + BY * (1 + 2 * j), T = renk("#8b877f"); ag(Y("icDzSiva"), (p, q) => { const u = 1 - (p / n) * 2, v = (q / n) * 2 - 1; return w(cx + u * BX, cy + v * BY, bz + bh * Math.max(eg(Math.abs(u)), eg(Math.abs(v)))); }, n, n, (p, q) => kar(T, 0.9 + ((p * 7 + q * 3) % 5) * 0.035), (p, q) => [p * 0.12, q * 0.12]); }
  // ayak
  { const e = 0.36, q = [[xm - e, ym - e], [xm + e, ym - e], [xm + e, ym + e], [xm - e, ym + e]]; for (let i = 0; i < 4; i++) { const M = DZ(q[i], q[(i + 1) % 4]); tas(M, sira(kt, bz + 0.5, 0.29), [-e, e], { ...ds, tur: () => R.koyu }); } kutK(ad, xm, ym, kt, 0.96, 0.96, 0.25, R.koyu[1]); kutK(ad, xm, ym, bz - 0.12, 0.92, 0.92, 0.14, R.baz[2]); }
  dose(ad, L, kt, renk("#77756f")); dose("icDzHali", [[x0 + 0.15, HS.gb + 0.25], [x1 - 0.15, HS.gb + 0.25], [x1 - 0.15, y1 - 0.15], [x0 + 0.15, y1 - 0.15]], kt + 0.012, B, null, 1.2);
  // beyaz parmaklık: halka dizileri, mızrak uçları
  { const M = DZ([x1, HS.gb], [x0, HS.gb]), l = M.l / 2, c = renk("#e4e3dc"), h = (v) => kt + v, m = cep ? 34 : 68; for (const v of [0.12, 0.5, 0.66, 1.18, 1.32]) cubuk(S, "icDzBoya", M(-l, h(v), 0), M(l, h(v), 0), 0.011, c, 4); for (let i = 0; i <= m; i++) { const u = -l + (2 * l * i) / m, uz = i % 2 === 0; cubuk(S, "icDzBoya", M(u, h(0), 0), M(u, h(uz ? 1.52 : 1.32), 0), 0.009, c, 4); if (uz) S.torna("icDzBoya", M.at(u), [[0.009, g + h(1.5)], [0.024, g + h(1.54)], [0.002, g + h(1.72)]], 5, c); if (i < m && !cep) for (const v of [0.58, 1.25]) { const k = u + l / m, q = 0.05; let p = null; for (let t = 0; t <= 8; t++) { const s = M(k + Math.cos((t / 8) * PI2) * q, h(v) + Math.sin((t / 8) * PI2) * q, 0); if (p) cubuk(S, "icDzBoya", p, s, 0.006, c, 3); p = s; } } } }
  /* ---- Kabirler: baş batıda ---- */
  const TAS = [renk("#b9ae9c"), renk("#a9a294"), renk("#c4b8a4"), renk("#9d988d")];
  // beli ince, dalgalı kenarlı baş taşı; iki yüzü kabartma dallı
  const sahide = (a, b, h, boy, c, tip) => { const f = boy / 1.3, L = (tip ? [[0.13, 0], [0.13, 0.95], [0.15, 1.0], [0.11, 1.08], [0.11, 1.18], [0.05, 1.27], [0, 1.3]] : [[0.2, 0], [0.2, 0.08], [0.13, 0.2], [0.17, 0.42], [0.21, 0.8], [0.18, 0.92], [0.09, 0.99], [0.09, 1.06], [0.12, 1.1], [0.1, 1.22], [0, 1.3]]).map(([u, v]) => [u, v * f]), T = [...L.map(([u, v]) => [u, h + v]), ...L.slice(0, -1).reverse().map(([u, v]) => [-u, h + v])]; const e = 0.075; for (const s of [-1, 1]) { const M = DZ(s < 0 ? [a - e, b + 0.5] : [a + e, b - 0.5], s < 0 ? [a - e, b - 0.5] : [a + e, b + 0.5]); yuzN("icDzDal", M, T, 0, 0.42, c); if (s < 0) yan("icDzTas", M, T, 0, -2 * e, kar(c, 0.9)); } };
  const lahit = (a, b, tip, i) => { const c = sec(TAS), Lx = 1.85, Wy = 0.62, H1 = 0.62, h = kt; kutK("icDzMermer", a, b, h, Lx + 0.18, Wy + 0.18, 0.1, kar(c, 0.75)); const q = [[a - Lx / 2, b - Wy / 2], [a + Lx / 2, b - Wy / 2], [a + Lx / 2, b + Wy / 2], [a - Lx / 2, b + Wy / 2]]; for (let k = 0; k < 4; k++) { const M = DZ(q[k], q[(k + 1) % 4]), l = M.l / 2; levha("icDzDal", M, -l, l, h + 0.1, h + 0.1 + H1, 0, c, [0.1 * i, 0.002, 0.1 * i + M.l * 0.42, 0.24]); for (const [v0, v1] of [[0.1, 0.17], [H1 + 0.03, H1 + 0.1]]) kut("icDzMermer", M, 0, h + v0, M.l + 0.05, v1 - v0, -0.02, 0.025, kar(c, 1.05)); }
    kutK("icDzMermer", a, b, h + 0.1 + H1, Lx + 0.1, Wy + 0.1, 0.07, c); const ht = h + H1 + 0.175, y = Y("icDzSerit"), v = Lx / 0.9; y.dort(w(a - Lx / 2, b - Wy / 2, ht), w(a + Lx / 2, b - Wy / 2, ht), w(a + Lx / 2, b + Wy / 2, ht), w(a - Lx / 2, b + Wy / 2, ht), [(SR.yildiz + 0.04) / 4, 0, (SR.yildiz + 0.04) / 4, v, (SR.yildiz + 0.96) / 4, v, (SR.yildiz + 0.96) / 4, 0], c); sahide(a - Lx / 2 + 0.14, b, ht - 0.01, tip ? 1.42 : 1.15, c, tip); sahide(a + Lx / 2 - 0.14, b, ht - 0.01, tip ? 1.2 : 0.95, c, tip); };
  let i = 0; for (const a of [17.05, 22.15]) for (const b of [4.35, 3.15, 1.75, 0.55, -0.65]) lahit(a, b, (i * 3 + (a > 20 ? 1 : 0)) % 4 < 2 ? 1 : 0, i++);
  // tavan lambası
  for (const a of [x0 + BX, x1 - BX]) { const b = y1 - BY, c = K(a, b), z = g + bz + bh; cubuk(S, "icDzDemir", [...c, z], [...c, z - 0.5], 0.01, R.demir, 5); S.torna("icDzLamba", c, [[0.05, z - 0.5], [0.13, z - 0.6], [0.13, z - 0.7], [0.004, z - 0.78]], 14); }
}
export function hsCanli(o, S, Z, sahne) {
  const M = dzMalzeme(S.cep), at = (a, b, h) => { const q = o.K(a, b); return [q[0], o.g + h, -q[1]]; };
  return canliYap(S, Z, sahne, M, { at, spot: [18.2, 6.2, 4.3], hedef: [18, 2.4, 1], guc: 24, isik: [["#ffe3bb", [17.6, 5.2, 3.7], 8, 11], ["#ffe3bb", [22.2, 5.2, 3.7], 8, 11], ["#eef3ff", [18.5, 0, 3], 6, 10]], kam: [19, 6.3, 2.5], gun: ["icDzGun"], bas: [["icDzLamba", 1.6]], icerde(x, y, h) { if (h < o.g + 0.4 || h > o.g + 5.2) return false; const [a, b] = o.ab(x, y); return a > HS.a0 + 0.4 && a < HS.a1 && b > HS.b0 + 0.4 && b < HS.b1 - 0.25; } });
}
