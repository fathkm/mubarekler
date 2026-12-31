// Seyyid Mahmûd Suzânî Türbesi (Sivrihisar): renkler ve kaplamalar (tamamı çizim). Renkler Canercangul'un fotoğrafından ölçüldü.
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { M, kuruotT, ortakM } from "./bulut-d-ahlat-doku.js";
import { orgu } from "./mem-u-zin-doku.js";
import { karoDiz } from "./bulut-d-tas32.js";

const G_ = (h, k = 1) => renk(h).map((v) => v * k);
export const R = { bir: [1, 1, 1], mermer: G_("#d8d2c2"), kesme: G_("#c9c3b0"), siva: G_("#dfd3b8"), sivaK: G_("#d9cbab"), ahsap: G_("#33261b"), ahsapA: G_("#7a5836"), kiremit: ["#b9664c", "#a9573f", "#c67a5e", "#9c4e3a", "#c98a70"].map((h) => G_(h)), hars: G_("#cbb59c"), alem: G_("#a98d66"), sac: G_("#d9dad6"), serit: G_("#80868a"), pembe: G_("#9c8580"), pembeA: G_("#b3a29a"), cer: G_("#73787e"), kara: G_("#0c0a09"), celik: G_("#a6a9ab"), sanduka: G_("#b9a988"), kum: G_("#bcae8c"), ot: ["#a39a62", "#8c8a50", "#b8a873", "#6f7a40"].map((h) => G_(h)), cim: ["#5c7a34", "#6c8a3e", "#4c6a2c", "#7f8f4a"].map((h) => G_(h)) };
const tuglaT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(4401); x.fillStyle = "#6f4c3a"; x.fillRect(0, 0, n, n); const H = n / 30; for (let s = 0; s < 30; s++) for (let i = -1; i < 9; i++) { const X = i * 128 + (s % 2) * 64; x.fillStyle = ["#a35f42", "#8f5038", "#b06d4e", "#7f4631"][(r() * 4) | 0]; x.fillRect(X + 2, s * H + 3, 124, H - 6); } return c; };
export const MOLOZ = karoDiz(4452, { sira: 15, en: [0.16, 0.5] });
export const MERMER = karoDiz(4453, { sira: 9, en: [0.35, 0.9] });
export const TRAV = karoDiz(4454, { sira: 10, en: [0.4, 1.0] });
export const sqMalzeme = (cep) => sekizMalzeme("sq", cep, 4400, { guc: 0.6 }, () => ({
  sqMoloz: M(orgu(4402, { sira: 15, en: [0.16, 0.5], diz: MOLOZ, K: ["#8d8877", "#7b776a", "#9a8f78", "#a0998a", "#85745c", "#6e6c62", "#8a6f58"], harc: "#a89f8c", derz: 0.008, oyna: 0.09 })), sqMolozGolge: M(orgu(4402, { sira: 15, en: [0.16, 0.5], diz: MOLOZ, K: ["#8d8877", "#7b776a", "#9a8f78", "#a0998a", "#85745c", "#6e6c62", "#8a6f58"], harc: "#a89f8c", derz: 0.008, oyna: 0.09 })), sqMermer: M(orgu(4403, { sira: 9, en: [0.35, 0.9], diz: MERMER, K: ["#d6d0bf", "#dfd9c8", "#cbc6b8", "#d8cfb8", "#c4beb0"], harc: "#a59c88", derz: 0.005, oyna: 0.012, gol: 0.25, leke: 0.35 })), sqTrav: M(orgu(4404, { sira: 10, en: [0.4, 1.0], diz: TRAV, K: ["#dfd5b8", "#d3c7a6", "#e4dcc2", "#c9bb98", "#bcae8a", "#e0d7bc"], harc: "#b1a68e", derz: 0.004, oyna: 0.012, gol: 0.2, leke: 1 })),
  sqTugla: M(tuglaT), sqDos: M(orgu(4405, { sira: 7, en: [0.4, 0.9], K: ["#97938a", "#a8a49a", "#85827a", "#b3aea2"], harc: "#5e6844", derz: 0.03, oyna: 0.2 })), sqCim: M(kuruotT(4406, "#8f8a5c", ["#a39a62", "#b8a873", "#6f7a40", "#8c8a50", "#c2b686"])), sqYes: M(kuruotT(4407, "#5a7238", ["#6c8a3e", "#4c6a2c", "#7f8f4a", "#5c7a34"])), sqCam: Mt({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.08, metalness: 0.1, depthWrite: false, side: 2 }), ...ortakM("sq", cep, 4410, "#d2cfc6", { renk: [84, 72, 52] })
}));
