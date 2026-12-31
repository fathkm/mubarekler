// Gazi Osman Paşa Türbesi'nin kaplamaları. Tamamı çizim; renk ve desenler Commons'taki serbest fotoğraflardan.
// Kubbe eteğindeki kuşakta Âyetü'l-Kürsî (Bakara 255) okunur; metin yayımlanmış Kur'an metninden. Kûfî harfler gazi-osman-yazi.js içinde çizilir.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { sarma, blok } from "./bursa-ortak.js";
import { KURSI, kufi, kufiCiz } from "./gazi-osman-yazi.js";
import { malzemeler, cz, leke } from "./barok-ortak.js";

// Üç parça üst üste; her satır çevrenin üçte biri
const kursi = (o) => () => cz(2688 * o, 1056 * o, "#dedacf", (x, w, h) => { const K = kufi(KURSI); for (let i = 0; i < 3; i++) { const Y = (i * h) / 3, H = h / 3; x.fillStyle = "#9a7f3c"; for (const y of [0.045, 0.935]) x.fillRect(0, Y + y * H, w, 0.02 * H); kufiCiz(x, K, ((i * K.en) / 3) - 0.35 * 0, ((i + 1) * K.en) / 3, 0, Y + 0.03 * H, w, H * 0.93, "#8a6f2e"); } });
// Fotoğrafta harf harf okunan mermer levha
const YAZI = ["PİLEVNE SAVAŞININ ÜNLÜ KOMUTANI", "MÜŞİR(MAREŞAL)GAZİ OSMAN PAŞA", "1832 YILINDA TOKAT DA DOĞDU", "1900 YILINDA İSTANBULDA RAHMETE KAVUŞTU", "1877 YILI PİLEVNE SAVAŞININ KAHRAMAN GAZİ", "VE ŞEHİTLERİ NUR İÇİNDE YATSIN", "", "ESKİ MUHARİPLER CEMİYETİ", "İSTANBUL İL İDARE KURULU"];
const levha = () => cz(1024, 576, "#f2efe5", (x, w, h) => { leke(x, w, h, 9, 0.08); x.fillStyle = "#33312d"; x.textBaseline = "middle"; YAZI.forEach((t, i) => { if (!t) return; x.font = `600 ${i === 1 ? 50 : i > 6 ? 38 : 43}px "DejaVu Sans", Arial, sans-serif`; x.fillText(t, i > 6 ? 58 : 34, 46 + i * 60 + (i > 6 ? -6 : 0), i === 2 ? 700 : i === 5 ? 800 : i > 6 ? 640 : 956); }); });
// Duvardaki tanıtım camı: yalnız fotoğrafta açıkça okunan başlık yazıldı
const tabela = () => cz(512, 768, "#93a0a3", (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#a9b6ba"); g.addColorStop(1, "#7f8a8b"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = "#2b2f38"; x.textAlign = "center"; x.font = "600 34px Georgia, serif"; x.fillText("Plevne Kahramanı", w / 2, 70); x.font = "700 52px Georgia, serif"; x.fillText("Gazi Osman Paşa", w / 2, 132); });
const kursun = () => cz(512, 512, "#85888b", (x, w, h, r) => { for (let i = 0; i < 260; i++) { const X = r() * w, l = 40 + r() * 260, y = r() * h; x.fillStyle = r() < 0.55 ? `rgba(196,200,203,${0.04 + r() * 0.12})` : `rgba(58,60,63,${0.05 + r() * 0.14})`; x.fillRect(X, y, 2 + r() * 14, l); } leke(x, w, h, 12, 0.2); });
// Kabartma: açık taş üstünde kıvrık dallar
const oyma = (z, k, ac, o = 1) => () => cz(1024 * o, 512 * o, z, (x, w, h) => { x.scale(o, o); for (const [d, c] of [[4, k], [0, ac]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) sarma(x, 64 + i * 128 + d, 64 + j * 128 + d, 62, (i + j) % 2 ? 1 : -1, { dal: c, yaprak: [c, c], cicek: [c, c, z], kalin: 9, bas: i + j }); leke(x, w / o, h / o, 5, 0.14); });
const meander = () => cz(256, 64, "#6b5a58", (x, w) => { x.strokeStyle = "#e0dcd6"; x.lineWidth = 6; for (let i = 0; i < 4; i++) { const X = i * 64; x.beginPath(); x.moveTo(X, 52); x.lineTo(X + 6, 52); x.lineTo(X + 6, 14); x.lineTo(X + 52, 14); x.lineTo(X + 52, 40); x.lineTo(X + 24, 40); x.lineTo(X + 24, 28); x.lineTo(X + 38, 28); x.stroke(); x.beginPath(); x.moveTo(X + 6, 52); x.lineTo(X + 64, 52); x.stroke(); } x.fillStyle = "#d8d2c8"; x.fillRect(0, 0, w, 4); x.fillRect(0, 60, w, 4); });
const kadife = (z) => () => cz(256, 256, z, (x, w, h, r) => { for (let i = 0; i < 5200; i++) { x.strokeStyle = r() < 0.55 ? "rgba(0,0,0,.1)" : "rgba(255,225,250,.05)"; x.lineWidth = 0.6 + r(); const X = r() * w, Y = r() * h; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 5, Y + 2 + r() * 6); x.stroke(); } leke(x, w, h, 7, 0.16); });

let onb = null; unutulacak(() => (onb = null));
export function gopMalzeme(cep) {
  if (onb) return onb; const { Y, ic, tek, M } = malzemeler(cep, {}), n = cep ? 512 : 1024;
  return (onb = { ...M,
    goTas: isle(Y({ map: cep ? M.blTas.map : doku(blok(1900, ["#b5ab97", "#a89f8d", "#bfb5a1", "#9f9786", "#b8ad98"], { sira: 10, w0: 0.5, w1: 1.15, derz: "#7d7a73", dg: 2, yas: 0.42, n, damar: 3 })), roughness: 0.86 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.45, doy: 0.04 }), goKursun: Y({ map: doku(kursun()), roughness: 0.6, metalness: 0.12 }), goTabela: Y({ map: tek(tabela(), true), roughness: 0.3 }), goLevha: Y({ map: tek(levha(), true), roughness: 0.45 }), goOyma: Y({ map: doku(oyma("#b9b5ab", "#77736a", "#d6d2c8", cep ? 0.5 : 1)()), roughness: 0.8 }), goKapi: Y({ roughness: 0.42 }),
    icGoSiva: isle(ic({ color: "#e6e4df", roughness: 0.95 }), "siva", { uv: [4, 4] }), icGoKursi: ic({ map: tek(kursi(cep ? 0.6 : 1)(), true), roughness: 0.8 }), icGoHali: isle(ic({ color: "#8e0a28", roughness: 1 }), "hali", { uv: [2, 2], guc: 0.4, kabart: 0.7, doy: 0.1, dik: false }), icGoMor: ic({ map: doku(kadife("#521845")()), roughness: 0.95 }), icGoPerde: ic({ map: doku(kadife("#21121a")()), roughness: 1 }), icGoSerit: ic({ map: doku(meander()), roughness: 0.6 }), icGoFes: ic({ color: "#17b0ab", roughness: 0.9 }), icGoTas: ic({ map: doku(cz(256, 256, "#b9b8b6", (x, w, h, r) => { for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? "rgba(90,90,92,.22)" : "rgba(235,235,232,.25)"; x.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 4); } leke(x, w, h, 4, 0.1); })), roughness: 0.9 }), icGoBillur: ic({ color: "#f4f4ee", emissive: "#fff6e0", emissiveIntensity: 0.35, transparent: true, opacity: 0.6, roughness: 0.2 }), icGoCam: ic({ color: "#cfe0d6", emissive: "#e6f0ea", emissiveIntensity: 1 })
  });
}
