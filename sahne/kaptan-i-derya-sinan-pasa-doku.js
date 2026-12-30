// Kaptanıderyâ Sinan Paşa kabrinin kaplamaları (tamamı çizim).
import { tuval, doku, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { genelM, kabartM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.32, 1.23, 1.09]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#a89c84"])), derz: renk("#7d725f"), od: [1.32, 1.24, 1.0], sil: isik([renk("#a69c7c")])[0], odK: [0.8, 0.78, 0.7], mermer: isik([renk("#e2d9c6")])[0], mermer2: isik([renk("#d2c8b4")])[0], cizgi: renk("#a59b88"), demir: renk("#1d1c1b"), demirK: renk("#3a332c"), ahsap: renk("#3a2a1f"), esik: isik([renk("#b7a88f")])[0], koyu: renk("#15130f"), toprak: renk("#8a7657"), moloz: [1.22, 1.1, 0.95], beton: isik([renk("#8c8371")])[0], kapak: isik([renk("#9d9382")])[0],
  ot: T_(["#84a33e", "#9cb84a", "#668535"]), otK: T_(["#bfae5c", "#d0b566", "#a3a84e"]), yap: T_(["#6f9c36", "#86b340", "#58852f", "#9cc650"])
};
// Od taşı: yeşile çalan boz zeminde açık ve koyu, köşeli taneler
const odB = () => { const n = 1024, r = rasgele(5411), [c, x] = tuval(n), [k, y] = tuval(n); x.fillStyle = "#a9a489"; x.fillRect(0, 0, n, n); y.fillStyle = "#a0a0a0"; y.fillRect(0, 0, n, n);
  for (let i = 0; i < 260; i++) { const X = r() * n, Y = r() * n, q = 40 + r() * 110, g = x.createRadialGradient(X, Y, 0, X, Y, q); const v = r() < 0.5 ? "120,122,92" : "196,190,164"; g.addColorStop(0, `rgba(${v},.32)`); g.addColorStop(1, `rgba(${v},0)`); x.fillStyle = g; x.fillRect(X - q, Y - q, 2 * q, 2 * q); }
  for (let i = 0; i < 7000; i++) { const X = r() * n, Y = r() * n, q = 1.5 + r() ** 6 * 20, m = 5 + Math.floor(r() * 3), a0 = r() * 6, a = r(), P = Array.from({ length: m }, (_, j) => { const f = a0 + (j / m) * 6.283, s = q * (0.6 + r() * 0.6); return [Math.cos(f) * s, Math.sin(f) * s * 0.8]; }); for (const ox of [0, X < 40 ? n : -n]) for (const oy of [0, Y < 40 ? n : -n]) for (const [z, f] of [[x, a < 0.42 ? `rgba(84,82,62,${0.14 + r() * 0.3})` : a < 0.85 ? `rgba(206,200,176,${0.25 + r() * 0.4})` : `rgba(150,138,106,${0.4 + r() * 0.3})`], [y, a < 0.42 ? "rgba(70,70,70,.5)" : "rgba(190,190,190,.35)"]]) { z.fillStyle = f; z.beginPath(); P.forEach(([p, w], j) => z[j ? "lineTo" : "moveTo"](X + ox + p, Y + oy + w)); z.fill(); } }
  for (let i = 0; i < 1500; i++) { const X = r() * n, Y = r() * n, q = 0.8 + r() * 2.4; x.fillStyle = "rgba(48,46,34,.5)"; x.beginPath(); x.arc(X, Y, q, 0, 7); x.fill(); y.fillStyle = "#303030"; y.beginPath(); y.arc(X, Y, q, 0, 7); y.fill(); } return [c, k]; };
export const spMalzeme = (cep) => genelM("sp", cep, 5421, (Y) => ({ ...tasYuz("sp", cep), spDuzM: Mt({ map: duzT(), roughness: 0.6 }), spDuz: Mt({ map: duzT(), roughness: 0.88 }), spYaprak: Mt({ roughness: 0.72 }), spOd: kabartM(odB().map(Y), cep, {}, 3), spMoloz: kabartM(siraMoloz(5431, ["#a89c8a", "#998c7a", "#b7ab98", "#a09382", "#ada08d", "#8f8373"], "#93846f", { sira: 17, w0: 0.14, w1: 0.62, bos: 0.12 }).map(Y), cep, {}, 3) }), { goz: 1.2, iz: 1.3, nem: 1.4 });
