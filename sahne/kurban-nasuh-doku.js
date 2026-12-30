// Kurban Nasuh Baba Camii'nin kaplamaları (tamamı çizim).
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { genelM, tasMB, tekD } from "./bulut-b-ortak.js";

const isik = (L, k = [1.22, 1.2, 1.15]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#a5a096", "#99948a", "#b0aba1", "#928d83", "#a89f8f", "#a19d94", "#9e9380"])), acik: isik([renk("#b9b3a7")])[0], derz: renk("#8d8475"), mermer: isik([renk("#bfbdb8")])[0], kursun: renk("#565d66"), sac: renk("#6a6c6c"), boru: renk("#8f8b83"), cam: renk("#0d1112"), demir: renk("#25282a"), petek: isik([renk("#c9c5ba")])[0], pirinc: renk("#b08a4a"), minare: [1.12, 1.1, 1.06], asfalt: isik([renk("#57575a")])[0], kaldirim: isik([renk("#97948e")])[0], duvar: isik([renk("#8d8778")])[0], yaprak: T_(["#3f5f2d", "#4c7035", "#587f3e", "#33502a"]), toprak: renk("#77654f")
};
// Alçı petek: yuvarlak gözler, altıgen dizili (üst pencere 0,85 x 1,45 m)
const petekT = () => { const w = 340, h = 580, [c, x] = tuval(w, h), r = rasgele(6211), q = 34, d = 82; x.fillStyle = "#b9b5aa"; x.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.5 ? "rgba(90,84,72,.10)" : "rgba(255,255,250,.18)"; x.fillRect(r() * w, r() * h, 2, 2); } for (let j = -1; j < 9; j++) for (let i = -1; i < 5; i++) { const a = 6 + i * d + (j % 2 ? d / 2 : 0) + 41, b = 30 + j * d * 0.866; x.fillStyle = "#6f6b61"; x.beginPath(); x.arc(a, b, q, 0, 7); x.fill(); x.fillStyle = "#15191b"; x.beginPath(); x.arc(a + 2, b + 3, q - 4, 0, 7); x.fill(); } return c; };
// Düz kesme taş: ince derz, taştan taşa hafif ton farkı (4 m)
const kesmeT = () => { const n = 1024, J = 13, [c, x] = tuval(n), r = rasgele(6231), q = n / J; x.fillStyle = "#b1aca2"; x.fillRect(0, 0, n, n); for (let j = 0; j < J; j++) { let a = -r() * 120; const b0 = a; while (a < n + b0 - 1) { let w = 130 + r() * 110; if (n + b0 - a - w < 90) w = n + b0 - a; const v = 160 + r() * 26, k = `rgb(${v + 5},${v},${v - 9})`; for (const dx of [0, n]) { x.fillStyle = k; x.fillRect(a + dx, j * q, w, q); x.fillStyle = "rgba(88,80,66,.42)"; x.fillRect(a + dx, j * q, 1.5, q); } a += w; } x.fillStyle = "rgba(88,80,66,.42)"; x.fillRect(0, j * q, n, 1.5); } for (let i = 0; i < 30000; i++) { x.fillStyle = r() < 0.55 ? "rgba(70,64,54,.10)" : "rgba(255,252,244,.13)"; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } return c; };
export const knMalzeme = (cep) => genelM("kn", cep, 6221, (Y) => ({ knDuzM: Mt({ map: duzT(), roughness: 0.6 }), knDuz: Mt({ map: duzT(), roughness: 0.92 }), knYaprak: Mt({ roughness: 0.75 }), knPetek: tekD(petekT(), { roughness: 0.9 }), knKesme: tasMB(Y(kesmeT())) }), { goz: 2.0, iz: 1.5, nem: 1.5 });
