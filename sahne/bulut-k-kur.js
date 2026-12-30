// `k` işinin on ikinci turdaki modellerinin ortak başlangıcı: çevredeki ot, ağaç ve direkleri modelin yerinden çeker.
import { aralikAc } from "./cimcime-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";

export const kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export const dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export const UV = [0, 0, 1, 0, 1, 1, 0, 1];
export const dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
// bos: ot ve çimen çıkmayacak yer; agacsiz: ağaç ve direk olmayacak yer; kisa: çimenin kısaltılacağı yer
export function yeriAc(S, o, { bos, agacsiz, kisa = () => false, boy = 0.35 }) {
  aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !bos(x, y)).map((q) => (kisa(q[0], q[1]) ? [q[0], q[1], q[2] * boy, ...q.slice(3)] : q)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y));
}
