// Yâ Vedûd Türbesi'nin kaplamaları. Tamamı çizim; renk ve biçimler Commons'taki serbest fotoğraflardan.
// Kapı üstündeki kitabe ile pencere arasındaki kitabenin ilk beş satırı fotoğraftan harf harf okundu. Altıncı satırı tam okunamadı; yerine bezeme kondu.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, yaz } from "./bursa-ortak.js";
import { malzemeler, cz, leke, yol, dal, oval } from "./barok-ortak.js";

// Gözenekli taş: yatay oyuk dizileri ve akıntı lekeleri
const gozenek = (c, k) => { const x = c.getContext("2d"), w = c.width, h = c.height; let s = 1876; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let b = 0; b < 60 * k; b++) { const Y0 = r() * h, X0 = r() * w, g = w * (0.06 + r() * 0.2), H = h * (0.004 + r() * 0.02); for (let i = 0; i < 46; i++) { const X = X0 + r() * g, Y = Y0 + (r() - 0.5) * H * 2, L = w * (0.0015 + r() * r() * 0.012); x.fillStyle = `rgba(66,58,44,${0.12 + r() * 0.42})`; for (const o of [0, -w]) { x.fillRect(X + o, Y, L, Math.max(1, (h / 1024) * (1 + r() * 2.4))); } } } for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(70,66,58,${r() * 0.08})`; x.fillRect(r() * w, r() * h, w * (0.004 + r() * 0.03), h * (0.06 + r() * 0.2)); } return c; };
const kapiKit = () => cz(1024, 400, "#b4b8b9", (x, w, h) => {
  leke(x, w, h, 12, 0.16); const G = "#94702c"; x.strokeStyle = "#7f8485"; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12);
  // Basamaklı kartuş; alt ortada küçük bir uç
  yol(x, [[34, 36], [w - 34, 36], [w - 34, 178], [w - 92, 178], [w - 92, h - 46], [w / 2 + 34, h - 46], [w / 2, h - 22], [w / 2 - 34, h - 46], [92, h - 46], [92, 178], [34, 178]], null, G, 8);
  yaz(x, "جنتمكان سلطان عبد العزيز خان حضرتلرينك روح شريفلريچون", w / 2, 112, 916, 128, "#7d5a1c", "#dfe1e0"); yaz(x, "والدهٔ محترمه لرى اتمام و معمور ايلدى سنه ١٢٩٣", w / 2, 262, 790, 124, "#7d5a1c", "#dfe1e0");
});
const kucukKit = () => cz(768, 1056, "#dcdcd8", (x, w, h) => {
  leke(x, w, h, 5, 0.14); const G = "#7d5f26", K = "#8f7033"; x.strokeStyle = G; x.lineWidth = 14; x.strokeRect(12, 12, w - 24, h - 24); const s = 148, L = ["فاتح سلطان محمد خان غازى ايله", "معاً برابر تشريف ايدن آيا صوفيه", "جامع شريفنده كرامتى ظهور ايدن", "الشيخ عبد الودود دده ده", "اكرى قپو قرشوسنده"];
  L.forEach((t, i) => { const Y = 26 + i * s, e = i === 4 ? 470 : 690; yaz(x, t, w / 2, Y + s / 2, e, s * 0.8, K, "#f4f2ea"); x.lineWidth = 9; x.strokeStyle = G; if (i === 4) x.strokeRect(w / 2 - 270, Y + 4, 540, s - 8); else if (i < 3) { x.beginPath(); x.moveTo(20, Y + s); x.lineTo(w - 20, Y + s); x.stroke(); } });
  for (let k = 0; k < 4; k++) dal(x, 120 + k * 176, 26 + 5.5 * s, 56, k % 2 ? 1 : -1, k * 1.4, K, 7, 6.6); x.beginPath(); x.moveTo(20, 26 + 6 * s); x.lineTo(w - 20, 26 + 6 * s); x.stroke(); void oval;
});
let onb = null; unutulacak(() => (onb = null));
export function yvMalzeme(cep) {
  if (onb) return onb; const { Y, tek, mrm, M } = malzemeler(cep), n = cep ? 512 : 1024;
  return (onb = { ...M,
    yvTas: isle(Y({ map: doku(gozenek(blok(1293, ["#e0d3b6", "#d3c5a6", "#e8dcc2", "#c9bb9d", "#dccdac"], { sira: 9, w0: 0.7, w1: 1.7, derz: "#b89d62", dg: 1.7, yas: 0.24, n }), 1)), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.05 }),
    yvSilme: isle(Y({ map: doku(gozenek(cz(512, 512, "#d8cbb0", (x, w, h) => { leke(x, w, h, 8, 0.3); leke(x, w, h, 9, 0.2); }), 0.6)), roughness: 0.93 }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 0.5, doy: 0.05 }),
    yvDose: Y({ map: doku(gozenek(blok(41, ["#d9c9a9", "#cfbd9a", "#e0d2b6", "#d4c3a2"], { sira: 8, w0: 0.95, w1: 1.05, derz: "#a8987a", dg: 1.4, yas: 0.16, n }), 0.6)), roughness: 0.75 }),
    yvKapiKit: Y({ map: tek(kapiKit(), true), roughness: 0.55 }), yvKucukKit: Y({ map: tek(kucukKit(), true), roughness: 0.55 }),
    yvDemir: Y({ roughness: 0.5, metalness: 0.35 }), yvYaprak: Y({ roughness: 0.85 }), yvBeton: isle(Y({ roughness: 0.92 }), "siva", { uv: [3, 3], guc: 0.3, kabart: 0.3, doy: 0.05 }), yvCelik: Y({ roughness: 0.55, metalness: 0.15 }), mhMermer: Y({ map: mrm, roughness: 0.55 })
  });
}
