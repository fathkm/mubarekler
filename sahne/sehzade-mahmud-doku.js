// Şehzade Mahmud Türbesi (Şehzadebaşı): renkler ve kaplamalar (tamamı çizim). Dayanak: Özgür Arda BAYRAM'ın Commons'taki fotoğrafı (26.08.2026, CC BY-SA 4.0).
import { doku, tuval, rasgele } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { levhaM } from "./cimcime-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, gecmeT, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#bdb9b2", "#b6b2ab", "#c3bfb8"]), harc: renk("#a09c95"), mer: T_(["#c9c2b5", "#c0b9ac", "#cfc8bb", "#b9b2a6"]), kemer: T_(["#b0aeab", "#c9c3b6", "#b8b5af", "#c1bbae"]), kaide: renk("#aaa6a0"), silme: renk("#b7b4ae"),
  petek: renk("#dcd8cd"), kursun: renk("#8d98a8"), kursunK: renk("#4a525f"), kasnak: renk("#6d7a8c"), demir: renk("#1c1b1a"), dograma: renk("#33251d"), altin: renk("#a97c3c"), sacak: renk("#3b211a"), cita: renk("#54301f"), sutun: T_(["#d2cbc0", "#c9c2b7"]), yer: renk("#d6d3c8"), ot: T_(["#5d7a35", "#6f8c42", "#4b6a2c"]), parmak: renk("#2f5a40")
};
// Düzensiz yassı taş döşeme (kenarları birbirini tamamlar): her göze bir taş, aralarında açık harç
export function yassiTas(tohum, n = 1024, m = 7) {
  const [c, x] = tuval(n), r = rasgele(tohum), P = Array.from({ length: m * m }, (_, i) => [((i % m) + 0.5 + (r() - 0.5) * 0.82) / m, (Math.floor(i / m) + 0.5 + (r() - 0.5) * 0.82) / m, 0.91 + r() * 0.14, (r() - 0.5) * 5]), I = x.createImageData(n, n), D = I.data, gu = Array.from({ length: 4096 }, () => r());
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = i / n + 0.006 * Math.sin((j / n) * 6.2832 * 9), v = j / n + 0.006 * Math.sin((i / n) * 6.2832 * 11), a = Math.floor(u * m), b = Math.floor(v * m); let d1 = 9, d2 = 9, k = 0;
    for (let q = -2; q <= 2; q++) for (let s = -2; s <= 2; s++) { const A = a + s, B = b + q, z = (((B % m) + m) % m) * m + (((A % m) + m) % m), dx = P[z][0] + Math.floor(A / m) - u, dy = P[z][1] + Math.floor(B / m) - v, d = Math.sqrt(dx * dx + dy * dy); if (d < d1) { d2 = d1; d1 = d; k = z; } else if (d < d2) d2 = d; }
    const e = (d2 - d1) * m, t = P[k], z = (i + j * n) * 4, no = gu[(i * 7 + j * 131) & 4095] * 26 - 13, h = Math.min(1, Math.max(0, (e - 0.05 - gu[(i >> 2) * 17 + (j >> 2) * 53 & 4095] * 0.1) / 0.07)), y = e < 0.22 ? 0.93 : 1; const T = [172, 169, 158], H = [187, 182, 169];
    for (let q = 0; q < 3; q++) D[z + q] = H[q] * (1 - h) + (T[q] * t[2] * y + t[3] * (q ? -1 : 1)) * h + no; D[z + 3] = 255;
  }
  x.putImageData(I, 0, 0); for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.6 ? "rgba(70,62,52,.16)" : "rgba(240,234,224,.16)"; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 7, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } eskit(c, x, tohum + 1, 0.24); return c;
}
export const smMalzeme = (cep) => soMalzeme("sm", cep, 1603, (Y) => { const m = doku(Y(kufekiT(1604)), { tam: true }); return {
  smTas: kufekiM(m), smDuz: kufekiM(m), smMermer: mermerM(Y, 1605, "#f0eeea", 1.05), smYer: yerM(Y, yassiTas(1606, 1024, 11)), smKanat: levhaM(gecmeT(320, 768, 1607, "#17100d", [66, 46, 36]), cep, { roughness: 0.7 })
}; });
