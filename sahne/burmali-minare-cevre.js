// Burmalı Minare Camii çevresi: traverten avlu, doğudaki basamaklı set, çim parseller, banklar, fenerler (2024-2026 fotoğraflarındaki hâliyle; parsel ölçüleri yaklaşık)
import { renk, B, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kar, T_ } from "./burmali-minare-ortak.js";
import { GA, GB, R, KB } from "./burmali-minare-doku.js";

export const TR = { a: 11.8, b: 5.2, h: 0.62, n: 4 }; // set: batı ucu, kuzey kenarı, yüksekliği, basamak sayısı
export function bmCevre(S, o) {
  const { P, K, r, w, g, U } = o, { cep, Y, kutK, bank, levha, DZ, kut } = P, kn = renk("#cfc6b8");
  const doseme = (a0, a1, b0, b1, h) => { const n = Math.max(1, Math.round((a1 - a0) / 7)), m = Math.max(1, Math.round((b1 - b0) / 7)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const A = a0 + ((a1 - a0) * i) / n, C = a0 + ((a1 - a0) * (i + 1)) / n, D = b0 + ((b1 - b0) * j) / m, E = b0 + ((b1 - b0) * (j + 1)) / m; Y("bmDoseme").dort(w(A, D, h), w(C, D, h), w(C, E, h), w(A, E, h), [A / 4, D / 4, C / 4, D / 4, C / 4, E / 4, A / 4, E / 4]); } };
  doseme(-21, 15.4, GB - 0.4, 20, 0.03); doseme(-21, -GA, -16.5, GB - 0.4, 0.03); doseme(GA, 15.4, TR.b, GB, 0.03); doseme(GA, 13, -16.5, TR.b, TR.h + 0.02); doseme(-GA, GA, -16.5, -GB, 0.03);
  // set duvarı ve dört basamak
  for (let i = 0; i < TR.n; i++) kutK("bmSilme", (GA + TR.a) / 2, TR.b + (TR.n - i) * 0.18, -0.2, TR.a - GA, (TR.n - i) * 0.36, 0.2 + ((i + 1) * TR.h) / TR.n, kar(R.yeni[i % 3], 0.94)); { const M = DZ([15.4, TR.b], [TR.a, TR.b]); P.orgu(M, [-0.2, TR.h], [-M.l / 2, M.l / 2], [], { p: R.kaide }); kutK("bmSilme", (TR.a + 15.4) / 2, TR.b - 0.16, TR.h, 15.4 - TR.a, 0.42, 0.09, kn); for (let i = 0; i <= 14; i++) cubuk(S, "bmDemir", w(TR.a + 0.15 + i * 0.24, TR.b - 0.16, TR.h + 0.09), w(TR.a + 0.15 + i * 0.24, TR.b - 0.16, TR.h + 0.95), i % 7 ? 0.011 : 0.026, B, 5); for (const h of [0.2, 0.93]) cubuk(S, "bmDemir", w(TR.a + 0.15, TR.b - 0.16, TR.h + h), w(TR.a + 3.5, TR.b - 0.16, TR.h + h), 0.018, B, 5); }
  // çim parseller, bordürleriyle
  const OT = T_(["#6f9a35", "#86b144", "#5c8429", "#97ba55"]), parsel = (a0, a1, b0, b1, h) => { Y("bmCim").dort(w(a0, b0, h + 0.13), w(a1, b0, h + 0.13), w(a1, b1, h + 0.13), w(a0, b1, h + 0.13), [a0 / 3, b0 / 3, a1 / 3, b0 / 3, a1 / 3, b1 / 3, a0 / 3, b1 / 3]); for (const [a, b, L, W] of [[(a0 + a1) / 2, b0, a1 - a0 + 0.2, 0.2], [(a0 + a1) / 2, b1, a1 - a0 + 0.2, 0.2], [a0, (b0 + b1) / 2, 0.2, b1 - b0], [a1, (b0 + b1) / 2, 0.2, b1 - b0]]) kutK("bmSilme", a, b, h - 0.2, L, W, 0.36, kn); const n = (a1 - a0) * (b1 - b0) * (cep ? 1.2 : 4); for (let i = 0; i < n; i++) ot(Y("bmBitki"), w(a0 + 0.2 + r() * (a1 - a0 - 0.4), b0 + 0.2 + r() * (b1 - b0 - 0.4), h + 0.12), 0.06 + r() * 0.07, r, OT, 3); };
  parsel(-15.6, -11.2, -2.4, 6.2, 0); parsel(-15.6, -11.2, -14.5, -4.0, 0); parsel(-20.6, -17.2, -14.5, 5.0, 0); parsel(13, 15.4, -16, TR.b - 0.5, TR.h);
  for (let i = 0; i < 7; i++) { const a = -11.7 - r() * 3.4, b = -13 + r() * 18, y = 0.12; for (let k = 0; k < 9; k++) ot(Y("bmBitki"), w(a + (r() - 0.5) * 0.3, b + (r() - 0.5) * 0.3, y), 0.34, r, T_(["#5f3a3f", "#7a4a4a", "#55713a"]), 5); }
  // kümbetin önündeki bank ile bilgi levhası, iki yanda oturma yerleri
  bank(2.75, 15.6, -Math.PI / 2 + Math.PI, 0.03); { const M = DZ([3.5, 19.1], [2.7, 19.1]); kut("bmPano", M, 0, 0, 0.8, 0.06, -0.05, 0.05, renk("#777777")); levha("bmPano", M, -0.38, 0.38, 0.06, 1.62, 0.05); kut("bmDemir", M, 0, 0.05, 0.78, 1.58, -0.05, 0.045, renk("#1b1b1c")); }
  bank(-10.4, 1.5, -Math.PI / 2, 0.03); bank(-10.4, -8.4, -Math.PI / 2, 0.03);
  for (const [a, b] of [[8.2, 19.6], [-10.6, 6.9], [-10.6, -3.2], [-20.5, 8.5], [12.4, 9]]) feneri(S, K(a, b));
  // kaide dibindeki lekeli taş sırası
  kutK("bmSilme", KB.a, KB.b + 3.06, -0.1, 6.1, 0.22, 0.16, R.kaide[3]);
}
