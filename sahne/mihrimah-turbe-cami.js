// Türbenin yanındaki Mihrimah Sultan Camii (İskele Camii): arka plan için sade kütle. Sınır ve minarelerin yeri OpenStreetMap; yükseklikler ve cephe düzeni yaklaşıktır.
// Fotoğrafta görünen kısmı: kurşun saçaklı son cemaat yeri, sütunları, kırmızı-beyaz taşlı kemerleri ve minare.
import { kar, PI, kemerTas } from "./cimcime-ortak.js";
import { dik, eskime, kubbe } from "./surici-orgu.js";
import { D4, orguYap } from "./vezir-ortak.js";
import { baklavali } from "./pasa-ortak.js";
import { kemN } from "./sekiz-ortak.js";

export const CK = [[-35, -42.5], [-21, -51], [2.4, -50.8], [1.2, -35.3], [9.4, -34.4], [9.4, -22.7], [1.2, -22], [1.1, -5.3], [-6.9, -5.3], [-18, -9], [-36, -12.7]]; // yapının yerdeki sınırı (yerel eksen)
const H0 = -13, B0 = -42.5, B1 = -12.7, A0 = -35.5, ZE = 5.1; // harim: kuzeybatı duvarı, güneybatı ve kuzeydoğu duvarı, kıble duvarı; saçak kotu
export function camiCiz(S, o, X, R, bl) {
  const { W, P, g } = X, { r, T_: T } = o, { Y, sec, pano, kutu } = T, cep = !!S.cep, or = orguYap(T, "mt", R.camiTas, R.harc, { ...bl, boy: [0.5, 0.75], en: [1.2, 2.6], ara: 0.07 });
  // Son cemaat yeri: dış sıra sütunlar, kemerler, geniş kurşun saçak
  const D = [[1.0, -5.7], [1.0, -22.6], [9.2, -22.6], [9.2, -34.4], [1.0, -34.4], [1.0, -50.4]];
  for (let i = 0; i + 1 < D.length; i++) {
    const M = X.hat(D[i + 1], D[i]), L = M.l, n = Math.max(2, Math.round(L / 3.3)), q = L / n, w = q / 2 - 0.3, H = w * 0.95, y = 3.55, ust = ZE - 0.12, alt = [[0, y]]; for (let k = 0; k < n; k++) alt.push(...kemN("bas", w, H, y, cep ? 10 : 18, (k + 0.5) * q)); alt.push([L, y]);
    for (const d of [0.22, -0.22]) pano("mtDuz", M, [...alt, [L, ust], [0, ust]], d, R.camiTas[d > 0 ? 0 : 1]);
    for (let k = 0; k < n; k++) { const x = (k + 0.5) * q, N = kemN("bas", w, H, y, 18, x), Q = kemN("bas", w + 0.28, H + 0.26, y, 18, x); T.yanlar("mtDuz", M, N.slice().reverse(), 0.22, -0.22, R.camiTas[1]); for (const e of cep ? [1] : [1, -1]) { const m = e > 0 ? M : (u, h, d = 0) => M(L - u, h, -d), z = (K) => (e > 0 ? K : kemN("bas", K === N ? w : w + 0.28, K === N ? H : H + 0.26, y, 18, L - x)); kemerTas(Y("Duz"), m, z(N), z(Q), 13, 0.23, (j) => sec(j % 2 ? R.kizil : R.beyaz), { dd: 0.01, bos: 0.002 }); } }
    for (let k = 0; k <= n; k++) { if (k === 0 && i + 2 < D.length) continue; const p = M(k * q, 0, 0).slice(0, 2); S.torna("mtMermer", p, [[0.3, g + 0.3], [0.3, g + 0.42], [0.22, g + 0.5], [0.19, g + 3.0]], cep ? 10 : 18, R.sutun); baklavali(Y("Mermer"), p, X.t, g + 3.0, g + 3.56, 0.19, 0.3, R.baslik, true); }
  }
  // Döşeme ve basamak
  for (const [a0, a1, b0, b1] of [[H0, 1.35, -50.8, -5.45], [1.35, 9.55, -34.7, -22.3]]) S.kutu("mtDuz", P((a0 + a1) / 2, (b0 + b1) / 2), X.t, g - 0.3, a1 - a0, b1 - b0, 0.62, R.seki[1], 0.9);
  const egik = (L, z0, z1, uv) => { const q = L.map(([a, b], i) => W(a, b, i < 2 ? z0 : z1)); Y("Kursun").dort(...q, uv, kar(R.kursun, 0.96)); Y("Siva").dort(q[3], q[2], q[1], q[0], uv, kar(R.siva, 0.55)); };
  // Kurşun örtü: duvardan dışa inen eğik yüzler ve kalın kenar
  egik([[2.3, -52], [2.3, -4.4], [H0, -4.4], [H0, -52]].map(([a, b]) => [a, b]), ZE, 8.2, [0, 0, 11, 0, 11, 4, 0, 4]); egik([[10.4, -35.6], [10.4, -21.4], [1.2, -21.4], [1.2, -35.6]], ZE, 6.0, [0, 0, 4, 0, 4, 2, 0, 2]);
  for (const [p, q] of [[[2.3, -4.4], [2.3, -21.4]], [[2.3, -35.6], [2.3, -52]], [[10.4, -21.4], [10.4, -35.6]], [[1.4, -21.4], [10.4, -21.4]], [[10.4, -35.6], [1.4, -35.6]], [[H0, -4.4], [2.3, -4.4]]]) { const M = X.hat(q, p); kutu("mtKursun", M, M.l / 2, ZE - 0.1, M.l, 0.16, -0.05, 0.05, R.kursunK); }
  T.pano("mtSiva", X.hat([H0, -4.4], [2.3, -4.4]), [[0, ZE], [15.3, ZE], [0, 8.2]], 0, kar(R.camiTas[1], 0.9));
  // Harim: kesme taş duvarlar, üç sıra pencere
  const yz = [[X.hat([A0, B1], [H0, B1]), 1], [X.hat([H0, B1], [H0, B0]), 0], [X.hat([H0, B0], [A0, B0]), 1], [X.hat([A0, B0], [A0, B1]), 1]]; for (const [M, alt] of yz) { const L = M.l, n = Math.round(L / 4.4), wl = []; for (let i = 0; i < n; i++) for (const [h, b, w] of alt ? [[1.3, 2.4, 0.75], [5.2, 2.6, 0.65], [9.2, 1.9, 0.6]] : [[1.3, 2.2, 0.7], [9.2, 1.9, 0.6]]) wl.push([((i + 0.5) * L) / n, h, b, w]); or(M, 0, L, -0.5, 12, wl.map(([x, h, b, w]) => dik(x, w, h, h + b)), { ton: eskime(r, { H: 12, ak: 0.3, nem: 0.2, leke: 0.05, akH: 3 }) }); for (const [x, h, b, w] of wl) { pano("mtKara", M, D4(x - w, x + w, h, h + b), -0.25, [2, 2, 2.1]); T.yanlar("mtDuz", M, [...D4(x - w, x + w, h, h + b), [x - w, h]], 0, -0.25, R.camiTas[1]); if (h > 4) { const K = kemN("siv", w, w * 1.1, h + b - w * 1.1, 14, x); pano("mtTas", M, [[x - w, h + b - w * 1.1], ...K, [x + w, h + b - w * 1.1], [x + w, h + b + 0.02], [x - w, h + b + 0.02]], -0.004, R.camiTas[0]); } } kutu("mtDuz", M, L / 2, 12, L + 0.5, 0.3, -0.2, 0.25, R.camiTas[2]); kutu("mtKursun", M, L / 2, 12.3, L + 0.7, 0.12, -0.2, 0.35, R.kursunK); }
  Y("Kursun").duz([[A0, B0], [H0, B0], [H0, B1], [A0, B1]].map((q) => P(...q)).reverse(), null, g + 12.4, R.kursun, 4); Y("Kursun").duz([[A0, B0], [H0, B0], [H0, B1], [A0, B1]].map((q) => P(...q)), null, g + 12.4, R.kursun, 4);
  // Kubbe altı, üç yarım kubbe, köşe kuleleri
  const ca = -20.4, cb = (B0 + B1) / 2, s = 6.4, C = P(ca, cb); for (const M of X.yuzler(ca - s, ca + s, cb - s, cb + s)) { pano("mtTas", M, D4(0, 2 * s, 12, 16.9), 0, R.camiTas[0]); kutu("mtKursun", M, s, 16.9, 2 * s + 0.5, 0.14, -0.3, 0.25, R.kursunK); }
  for (const [a, b, q, h] of [[ca, cb + s, 5.2, 3.9], [ca, cb - s, 5.2, 3.9], [ca - s, cb, 5.2, 3.9], [ca - 10, cb + 10, 2.4, 1.7], [ca - 10, cb - 10, 2.4, 1.7], [ca + 4.4, cb + 11.2, 2.3, 1.6], [ca + 4.4, cb - 11.2, 2.3, 1.6]]) { const c = P(a, b); S.torna("mtDuz", c, [[q + 0.15, g + 12.3], [q + 0.15, g + 13], [q, g + 13.05]], cep ? 24 : 40, R.camiTas[1]); kubbe(S, "mtKursun", c, g + 13, q, h, 20, R.kursun); }
  S.torna("mtDuz", C, [[6.5, g + 16.9], [6.35, g + 17.1], [6.35, g + 18.9], [6.7, g + 19.05], [6.7, g + 19.2]], cep ? 32 : 56, R.camiTas[0]); for (let i = 0; i < 16; i++) { const f = (i / 16) * 2 * PI, u = [-Math.cos(f), Math.sin(f)], n = [Math.sin(f), Math.cos(f)]; S.kutu("mtKara", [C[0] + n[0] * 6.3, C[1] + n[1] * 6.3], u, g + 17.3, 0.8, 0.16, 1.4, [2, 2, 2.2], 1); }
  kubbe(S, "mtKursun", C, g + 19.15, 6.3, 5.0, 32, R.kursun, { ara: 1 }); S.torna("mtBoya", C, [[0.3, g + 24.1], [0.12, g + 24.4], [0.25, g + 24.8], [0.08, g + 25.1], [0.16, g + 25.4], [0.03, g + 25.8], [0.004, g + 26.6]], 10, R.altin);
  for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { const c = P(ca + a * s, cb + b * s); S.torna("mtDuz", c, [[1.1, g + 12], [1.1, g + 17.6], [1.25, g + 17.8], [1.1, g + 18]], 8, R.camiTas[2]); S.torna("mtKursun", c, [[1.2, g + 17.95], [0.8, g + 18.7], [0.004, g + 19.1]], 8, R.kursun); }
  for (const q of [[0, -19.4], [-22.2, -37.6]]) S.minare(q, g, 42);
}
