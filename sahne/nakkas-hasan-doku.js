// Nakkaş Hasan Paşa Türbesi'nin kaplamaları: kasnak saçağının oyma kuşağı, revak saçağının zikzaklı altı, renkli kemer taşı, kaldırım. Tamamı çizim; desen düzeni Commons'taki serbest fotoğraflardan.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cz, leke, bres, P2 } from "./barok-ortak.js";
import { mezMalzeme, akinti } from "./fatma-sultan-mezar.js";

// Birbirine geçen iki dalga ve aralarında üç dilimli yaprak
const friz = () => cz(512, 256, "#a89f90", (x, w, h, r) => {
  const dalga = (f, y, g, c, l, dy = 0) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = -4; i <= 132; i++) x.lineTo((i / 128) * w, y + dy + g * Math.cos((i / 128) * P2 * 2 + f)); x.stroke(); };
  x.fillStyle = "#6f675b"; x.fillRect(0, 34, w, 170); for (const [f, y] of [[0, 118], [Math.PI, 118]]) { dalga(f, y, 56, "#3f382f", 30, 6); dalga(f, y, 56, "#cfc6b6", 24); dalga(f, y, 56, "#efe8da", 7, -5); }
  for (let i = 0; i < 4; i++) for (const s of [1]) { const X = ((i + 0.5) * w) / 4, Y = 118; for (const [q, a, c, k] of [[0, 0, "#3f382f", 1.15], [0, -3, "#ddd5c6", 1]]) for (let j = 0; j < 4; j++) { const t = (j / 4) * P2 + 0.785; x.fillStyle = c; x.beginPath(); x.ellipse(X + 15 * Math.cos(t) * k, Y + a + 15 * Math.sin(t) * k * s, 13 * k, 9 * k, t, 0, 7); x.fill(); } }
  x.fillStyle = "#d8d0c1"; x.fillRect(0, 0, w, 34); x.fillStyle = "#8d8475"; x.fillRect(0, 30, w, 5); x.fillStyle = "#cfc7b8"; x.fillRect(0, 204, w, 52); for (let i = 0; i < 20; i++) { x.fillStyle = "#6f675b"; x.fillRect(i * 25.6, 222, 25.6, 34); x.fillStyle = "#e5ddcf"; x.beginPath(); x.ellipse(i * 25.6 + 12.8, 236, 10, 16, 0, 0, 7); x.fill(); } leke(x, w, h, 5, 0.3); akinti(x, w, h, r, 40, 0.2);
});
// Saçak altı: krem boyalı tahta, dış kenarda kırmızı zikzak (v=1 dış kenar)
const sacak = () => cz(512, 512, "#d8cfbd", (x, w, h, r) => {
  for (let i = 0; i < 8; i++) { x.fillStyle = ["#d3c9b6", "#dcd3c2", "#cdc3af"][i % 3]; x.fillRect(i * 64, 0, 62, h); x.fillStyle = "#a89c86"; x.fillRect(i * 64 + 62, 0, 2, h); }
  for (const [y, d, l, c] of [[118, 46, 13, "#a4513c"], [146, 46, 6, "#c08a62"], [92, 46, 5, "#7d3a2b"]]) { x.strokeStyle = c; x.lineWidth = l; x.lineJoin = "miter"; x.beginPath(); for (let i = -1; i <= 17; i++) x.lineTo(i * 32, y + (i % 2 ? d / 2 : -d / 2)); x.stroke(); } x.fillStyle = "#e6decd"; x.fillRect(0, 0, w, 26); leke(x, w, h, 8, 0.16); void r;
});
const kaldirim = () => cz(512, 512, "#7e7a73", (x, w, h, r) => { for (let j = 0; j < 16; j++) for (let i = -1; i < 9; i++) { x.fillStyle = ["#a29d94", "#99948b", "#aba69d", "#918c84"][(r() * 4) | 0]; x.fillRect(i * 64 + (j % 2 ? 32 : 0) + 1.5, j * 32 + 1.5, 61, 29); } leke(x, w, h, 3, 0.2); });
const doseme = () => cz(512, 512, "#6a645a", (x, w, h, r) => { let y = 0; for (let j = 0; j < 7; j++) { const b = h / 7; let X = -r() * 80; while (X < w) { const l = 70 + r() * 110; x.fillStyle = ["#9a948a", "#8f897f", "#a69f94", "#857f75"][(r() * 4) | 0]; x.fillRect(X + 2, y + 2, l - 4, b - 4); X += l; } y += b; } leke(x, w, h, 19, 0.3); for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(82,100,48,${r() * 0.4})`; x.beginPath(); x.ellipse(r() * w, ((r() * 7) | 0) * (h / 7) + (r() - 0.5) * 8, 3 + r() * 12, 2 + r() * 4, 0, 0, 7); x.fill(); } });

let onb = null; unutulacak(() => (onb = null));
export function nkMalzeme(cep) {
  if (onb) return onb; const { ortak: { Y, tek }, M } = mezMalzeme(cep, { kufeki: ["#bab5a9", "#b2ada1", "#c0bbb0", "#aba598", "#b7b1a3"], derz: "#8e877a", sira: 10 }), pur = (m, uv, g = 0.35) => isle(Y(m), "puruzlu", { uv, guc: g, kabart: 0.5, doy: 0.06 });
  return (onb = { ...M, nkFriz: pur({ map: doku(friz()), roughness: 0.93 }, [2, 2]), nkSacak: Y({ map: doku(sacak()), roughness: 0.85 }), nkKaldirim: pur({ map: doku(kaldirim()), roughness: 0.95 }, [2, 2]), nkDoseme: pur({ map: doku(doseme()), roughness: 0.97 }, [2, 2], 0.4),
    nkBres: pur({ map: doku(bres("#ab9487", ["#9a8074", "#b9a79b", "#c6b8ad", "#8f766b"], 5)), roughness: 0.8 }, [2, 2]), nkKirmizi: pur({ map: doku(cz(256, 256, "#9a5a49", (x, w, h) => leke(x, w, h, 7, 0.3))), roughness: 0.9 }, [2, 2]), nkDograma: Y({ color: "#6b3a24", roughness: 0.55 }), nkCam: Y({ color: "#1c2429", roughness: 0.12, metalness: 0.3 }), nkYesil: Y({ color: "#1f4a38", roughness: 0.8 }), nkSiyah: Y({ color: "#1c1e20", roughness: 0.6, metalness: 0.2 }) });
}
