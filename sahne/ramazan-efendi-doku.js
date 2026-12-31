// Ramazan Efendi Türbesi'nin malzemeleri: dışı ortak takımdan, içi burada (kaplamaların tamamı çizim).
import { icEk } from "./bulut-d-ic34.js";
import { yaz } from "./bursa-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Ic, Mt, tek } from "./bursevi-hayrani-doku.js";
import { idMalzeme, badana } from "./istanbul-dort-ortak.js";

const hali = () => { const [c, x] = tuval(512), r = rasgele(1616); x.fillStyle = "#8d8b88"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 26000; i++) { const v = r(); x.fillStyle = `rgba(${v < 0.5 ? "40,38,38" : "226,224,220"},${0.06 + r() * 0.16})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); } lekele(x, 512, 512, 1617, 0.12); return c; };
// Çuha: ince tüylü, parlamayan düz kumaş
const cuha = () => { const [c, x] = tuval(512), r = rasgele(1602); x.fillStyle = "#e6e6e6"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 42000; i++) { x.fillStyle = r() < 0.5 ? `rgba(120,120,120,${0.05 + r() * 0.14})` : `rgba(255,255,255,${0.06 + r() * 0.16})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 1.5, 1 + r() * 1.5); } return c; };
// Cilalı ahşabın boyuna damarları
const damar = () => { const [c, x] = tuval(512), r = rasgele(1603); x.fillStyle = "#f0f0f0"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 420; i++) { const a = r() * 512, w = 1 + r() * 5; x.strokeStyle = r() < 0.6 ? `rgba(70,45,30,${0.03 + r() * 0.08})` : `rgba(255,240,215,${0.03 + r() * 0.09})`; x.lineWidth = w; for (const s of [-512, 0, 512]) { x.beginPath(); x.moveTo(a + s, 0); x.bezierCurveTo(a + s + 10, 170, a + s - 10, 340, a + s, 512); x.stroke(); } } return c; };
// Kasetli tavan: 0,42 m'lik kareler, kenarları çıtalı
const tavan = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1586), a = n / 4; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 0.86 + r() * 0.2; x.fillStyle = `rgb(${124 * v},${66 * v},${42 * v})`; x.fillRect(i * a, j * a, a, a); for (let k = 0; k < 26; k++) { x.strokeStyle = `rgba(${r() < 0.6 ? "40,18,10" : "170,110,80"},${0.08 + r() * 0.14})`; x.lineWidth = 1 + r() * 2; const y = j * a + r() * a; x.beginPath(); x.moveTo(i * a, y); x.bezierCurveTo(i * a + a / 3, y + r() * 6 - 3, i * a + a / 1.5, y + r() * 6 - 3, i * a + a, y); x.stroke(); } x.fillStyle = "rgba(30,12,8,.85)"; x.fillRect(i * a, j * a, a, 7); x.fillRect(i * a, j * a, 7, a); x.fillStyle = "rgba(226,164,122,.75)"; x.fillRect(i * a + 7, j * a + 7, a - 7, 3); x.fillRect(i * a + 7, j * a + 7, 3, a - 7); } return c; };
// Baştaki levha: fotoğraftaki yazının tamamı (üstte "هو الباقي")
const levha = () => { const [c, x] = tuval(512, 300); x.fillStyle = "#f3f2ee"; x.fillRect(0, 0, 512, 300); x.textAlign = "center"; x.fillStyle = "#1d1c1b"; x.font = "600 50px Arial, sans-serif"; x.fillText("RAMAZAN MAHFÎ", 256, 186); x.font = "400 34px Arial, sans-serif"; x.fillText("EFENDİ HAZRETLERİ", 256, 228); x.beginPath(); x.roundRect(132, 246, 248, 40, 18); x.fill(); x.fillStyle = "#fff"; x.font = "600 27px Arial, sans-serif"; x.fillText("D. 1542  V. 1616", 256, 276); yaz(x, "هو الباقي", 256, 78, 210, 92, "#1d1c1b"); return c; };
// Yeşil örtünün sırma çiçekli bezemesi
const ortu = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1542); x.fillStyle = "#129070"; x.fillRect(0, 0, n, n); lekele(x, n, n, 1543, 0.1); for (let i = 0; i < 40; i++) { const X = ((i % 6) + 0.5 + (((i / 6) | 0) % 2) * 0.5) * (n / 6), Y = (((i / 6) | 0) + 0.5) * (n / 6.6), a = r() * 6.3; x.save(); x.translate(X % n, Y); x.rotate(a); x.strokeStyle = x.fillStyle = "#0a6a52"; x.lineWidth = 3; x.beginPath(); x.moveTo(-26, 8); x.quadraticCurveTo(0, -12, 28, 4); x.stroke(); for (const [u, v, q] of [[-20, 0, 0.6], [-6, -8, -0.5], [8, -7, 0.7], [20, 2, -0.4]]) { x.beginPath(); x.ellipse(u, v, 11, 4, q, 0, 7); x.fill(); } x.restore(); } return c; };
// Duvardaki çerçeveli levha: yazısı okunamadığından altın dal bezemesi
const hat = () => { const [c, x] = tuval(512, 200); x.fillStyle = "#cfd3cc"; x.fillRect(0, 0, 512, 200); x.fillStyle = "#1f3d31"; x.fillRect(26, 26, 460, 148); x.fillStyle = "#d9bf77"; x.fillRect(38, 38, 436, 124); x.strokeStyle = "#5b4720"; x.fillStyle = "#5b4720"; x.lineWidth = 4; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(256, 100); x.bezierCurveTo(256 + s * 60, 40, 256 + s * 120, 160, 256 + s * 195, 100); x.stroke(); for (let i = 1; i < 9; i++) { x.beginPath(); x.ellipse(256 + s * i * 22, 100 - Math.sin(i * 0.85) * 22 + (i % 2 ? 12 : -12), 13, 5, s * (i % 2 ? 0.6 : -0.6), 0, 7); x.fill(); } } for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; x.beginPath(); x.ellipse(256 + 14 * Math.cos(a), 100 + 14 * Math.sin(a), 11, 6, a, 0, 7); x.fill(); } return c; };

// Gri damarlı eski mermer (kapı söveleri ve basamaklar)
const mermer = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1604); x.fillStyle = "#dedbd4"; x.fillRect(0, 0, n, n); lekele(x, n, n, 1605, 0.14); for (let i = 0; i < 46; i++) { let X = r() * n, Y = r() * n; x.strokeStyle = r() < 0.7 ? `rgba(108,106,104,${0.1 + r() * 0.24})` : `rgba(160,134,104,${0.1 + r() * 0.2})`; x.lineWidth = 0.8 + r() * 4; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 7; k++) { X += 20 + r() * 44; Y += (r() - 0.35) * 34; x.lineTo(X, Y); } x.stroke(); } for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(70,66,60,${0.12 + r() * 0.25})`; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } return c; };
let onb = null; unutulacak(() => (onb = null));
export function reMalzeme() {
  if (onb) return onb; const D = (c) => doku(c), gz = gozenekDoku();
  return (onb = { ...idMalzeme(), ...icEk("icRe"),
    reKir: kirM(false, 1616, { ust: 0.14, ustB: 0.04, akinti: 0.05, leke: 0.04, dip: 0.6, dipB: 0.14, renk: [112, 100, 84], yosun: [104, 94, 76] }), reMermer: Mt({ map: D(mermer()), roughness: 0.6 }),
    icReSiva: Ic({ map: D(badana(1601)), roughness: 0.95 }), icReHali: Ic({ map: D(hali()), roughness: 1 }), icReTavan: Ic({ map: D(tavan()), roughness: 0.3 }), icReAhsap: Ic({ map: D(damar()), roughness: 0.5, envMapIntensity: 0.55 }), icReKumas: Ic({ map: D(cuha()), roughness: 1, envMapIntensity: 0.35 }), icReOrtu: Ic({ map: D(ortu()), roughness: 0.7 }), icReSirma: Ic({ roughness: 0.35, metalness: 0.45 }), icReDemir: Ic({ roughness: 0.38, metalness: 0.4 }), icReDuz: Ic({ roughness: 0.7 }), icReMermer: Ic({ map: gz, roughness: 0.6 }),
    icReCam: Mt({ color: "#ffffff", emissive: "#e8efe4", emissiveIntensity: 0.9 }), icReFanus: Ic({ color: "#fff4dc", emissive: "#ffe2b0", emissiveIntensity: 1.2 }), icReLevha: tek(levha(), { roughness: 0.6 }, Ic), icReHat: tek(hat(), { roughness: 0.6 }, Ic)
  });
}
