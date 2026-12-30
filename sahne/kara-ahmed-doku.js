// Kara Ahmed Paşa Türbesi'nin kaplamaları: yatay izli küfeki, yuvarlak delikli petek, kelime-i tevhid levhası, mermer tanıtım levhası, yeşil demir kapı
import { kirM } from "./bulut-d-ortak.js";
import { levhaYer } from "./pasa-ortak.js";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, yaz } from "./bursa-ortak.js";
import { cz, leke, bres, malzemeler, olcek } from "./barok-ortak.js";

// Küfekinin yatay tabakalı, gözenekli yüzü
const tabaka = (c, k = 1, tohum = 1558) => { const x = c.getContext("2d"), w = c.width, h = c.height; let s = tohum; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 5200 * k; i++) { const X = r() * w, Y = r() * h, L = w * (0.004 + r() * r() * 0.075), d = r() < 0.62; x.fillStyle = d ? `rgba(62,56,48,${0.07 + r() * 0.22})` : `rgba(248,244,232,${0.05 + r() * 0.2})`; const H = Math.max(1, (h / 1024) * (0.6 + r() * 1.9)); x.fillRect(X, Y, L, H); if (X + L > w) x.fillRect(X - w, Y, L, H); } return c; };
const petek = () => cz(384, 720, null, (x, w, h) => { x.fillStyle = "#d3cdbd"; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "destination-out"; const a = w / 5.2, b = a * 0.88; for (let j = 0; j < 14; j++) for (let i = -1; i < 7; i++) { x.beginPath(); x.arc((i + 0.1 + (j % 2) * 0.5) * a, h - (j + 0.7) * b, a * 0.4, 0, 7); x.fill(); } x.globalCompositeOperation = "source-atop"; x.strokeStyle = "rgba(150,112,58,.5)"; x.lineWidth = 5; for (let j = 0; j < 14; j++) for (let i = -1; i < 7; i++) { x.beginPath(); x.arc((i + 0.1 + (j % 2) * 0.5) * a, h - (j + 0.7) * b, a * 0.41, 0.4, 2.6); x.stroke(); } });
const kitabe = () => cz(1024, 400, "#d2cfc6", (x, w, h) => { leke(x, w, h, 3, 0.16); x.strokeStyle = "#8d897e"; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28); x.strokeStyle = "#e9e6dd"; x.lineWidth = 5; x.strokeRect(24, 24, w - 48, h - 48); for (const [t, X] of [["لا إله إلا الله", 0.745], ["محمد رسول الله", 0.262]]) { yaz(x, t, w * X, h * 0.52, w * 0.43, 190, "#8c8064", "rgba(255,255,255,.55)"); yaz(x, t, w * X - 2, h * 0.52 - 2, w * 0.43, 190, "#5c513b"); } });
const levha = () => cz(1024, 512, "#f0f1f0", (x, w, h) => { leke(x, w, h, 8, 0.05); x.fillStyle = "#1c2024"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, y, b, en] of [["(1558)", 92, 46, 200], ["GAZİ", 160, 62, 200], ["(KARA) AHMET PAŞA", 236, 66, 560], ["TÜRBESİ (Ö.1555)", 312, 64, 540], ["KANUNİ SULTAN SÜLEYMAN", 390, 66, 800], ["DÖNEMİ SADRAZAMLARINDAN", 464, 66, 880]]) { x.font = `700 ${b}px Arial, sans-serif`; x.fillText(t, w / 2, y, en); } });
const kapi = () => cz(512, 1024, "#1f4d3c", (x, w, h, r) => { for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "8,26,20" : "80,134,110"},${r() * 0.12})`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 40 + r() * 200); } for (const s of [0, 1]) for (const [y, H] of [[60, 440], [540, 440]]) { x.strokeStyle = "#0f2a20"; x.lineWidth = 9; x.strokeRect(s * 256 + 26, y, 204, H); x.strokeStyle = "#3c7a61"; x.lineWidth = 4; x.strokeRect(s * 256 + 33, y + 7, 190, H - 14); } x.fillStyle = "#0b1f17"; x.fillRect(w / 2 - 4, 0, 8, h); x.fillStyle = "#2c614b"; x.fillRect(w / 2 + 6, 0, 16, h); });

let onb = null; unutulacak(() => (onb = null));
const griye = (c) => { const x = c.getContext("2d"); x.globalCompositeOperation = "saturation"; x.globalAlpha = 0.85; x.fillStyle = "#808080"; x.fillRect(0, 0, c.width, c.height); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; return c; };
export function kaMalzeme(cep) {
  if (onb) return onb; const { Y, tek, M } = malzemeler(cep, { tas: { renk: ["#c2bba9", "#b7b09e", "#cbc4b3", "#ada693"] } }); olcek(cep); const n = cep ? 512 : 1024, pur = (m, uv, g = 0.42) => isle(Y(m), "puruzlu", { uv, guc: g, kabart: 0.5, doy: 0.06 });
  // Yağmur akıntısı, saçak altı karartı ve dip nemi: saydam örtüler; kaldırım: gri taş levha
  const kir = { kaKir: kirM(cep, 1571, { ust: 0.85, ustB: 0.09, akinti: 0.5, leke: 0.24, dip: 0.4, dipB: 0.06, renk: [58, 52, 44], yosun: [78, 74, 60] }), kaKirD: kirM(cep, 1572, { ust: 0.6, ustB: 0.16, akinti: 0.55, leke: 0.42, dip: 0.6, dipB: 0.2, renk: [70, 64, 55], yosun: [84, 80, 62] }), kaDos: Y({ map: doku(griye(levhaYer(1573, [138, 135, 129], { en: 5, boy: 9, fark: 0.12 }))), roughness: 0.93 }) };
  return (onb = { ...M, ...kir,
    kaTas: pur({ map: doku(tabaka(blok(1558, ["#bdb7aa", "#b6b0a3", "#c3bdb0", "#b0aa9d", "#b9b1a1", "#bfb9ad"], { sira: 11, w0: 0.6, w1: 1.5, derz: "#8b8579", dg: 1.6, yas: 0.13, n, damar: 2 }), 1.7)), roughness: 0.92 }, [4, 4], 0.24),
    kaDuz: pur({ map: doku(tabaka(cz(512, 512, "#b9b3a6", (x, w, h) => leke(x, w, h, 4, 0.16)), 0.6)), roughness: 0.92 }, [2, 2], 0.24),
    kaMoloz: pur({ map: doku(tabaka(blok(77, ["#a99d86", "#98896f", "#b9ae98", "#8d8069", "#b3a285"], { sira: 15, w0: 0.22, w1: 0.62, derz: "#6d6454", dg: 6, yas: 0.4, n }), 0.6)), roughness: 0.96 }, [3, 3], 0.6),
    kaPetek: Y({ map: tek(petek()), alphaTest: 0.5, roughness: 0.85 }), kaKitabe: Y({ map: tek(kitabe(), true), roughness: 0.6 }), kaLevha: Y({ map: tek(levha(), true), roughness: 0.4 }), kaKapi: Y({ map: tek(kapi()), roughness: 0.5 }),
    kaBres: Y({ map: doku(bres("#8a5a50", ["#6d3d36", "#b98a7e", "#d8c4b8", "#9c6458", "#e3d9d0"], 5)), roughness: 0.6 }), kaSiva: pur({ map: doku(cz(512, 512, "#ffffff", (x, w, h, r) => { leke(x, w, h, 21, 0.3); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(70,66,60,${r() * 0.12})`; x.beginPath(); x.ellipse(r() * w, r() * h, 12 + r() * 60, 8 + r() * 40, r() * 3, 0, 7); x.fill(); } })), roughness: 0.95 }, [4, 4], 0.4)
  });
}
