// Gazi Osman Paşa Türbesi'nin kaplamaları. Tamamı çizim; renk ve desenler Commons'taki serbest fotoğraflardan.
// Kubbe eteğindeki kuşakta Âyetü'l-Kürsî (Bakara 255) okunur; metin yayımlanmış Kur'an metninden. Kuşağın aslı kûfî hatlıdır, burada nesihle yazıldı.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { sarma, yaz, blok } from "./bursa-ortak.js";
import { malzemeler, cz, leke } from "./barok-ortak.js";

const KURSI = ["بسم الله الرحمن الرحيم الله لا إله إلا هو الحي القيوم لا تأخذه سنة ولا نوم له ما في السماوات", "وما في الأرض من ذا الذي يشفع عنده إلا بإذنه يعلم ما بين أيديهم وما خلفهم", "ولا يحيطون بشيء من علمه إلا بما شاء وسع كرسيه السماوات والأرض ولا يئوده حفظهما وهو العلي العظيم"];
// Üç parça üst üste; her satır çevrenin üçte biri
const kursi = () => cz(2048, 768, "#ece4cf", (x, w) => KURSI.forEach((t, i) => { const Y = i * 256; x.strokeStyle = "#a98a45"; x.lineWidth = 5; for (const y of [Y + 16, Y + 240]) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.font = '700 112px Amiri, "Traditional Arabic", serif'; const m = x.measureText(t).width; x.save(); x.translate(w / 2, Y + 130); x.scale(Math.min(1.6, (w - 36) / m), 1); yaz(x, t, 0, 0, 1e6, 112, "#9c7d38"); x.restore(); }));
const levha = () => cz(1024, 128, "#1c1710", (x, w, h) => { x.fillStyle = "#d8b75c"; x.fillRect(8, 8, w - 16, h - 16); x.strokeStyle = "#1c1710"; x.lineWidth = 3; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = "#1c1710"; x.font = "700 62px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("GAZİ OSMAN PAŞA TÜRBESİ", w / 2, h / 2 + 4, w - 70); });
// Kabartma: açık taş üstünde kıvrık dallar
const oyma = (z, k, ac, o = 1) => () => cz(1024 * o, 512 * o, z, (x, w, h) => { x.scale(o, o); for (const [d, c] of [[4, k], [0, ac]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) sarma(x, 64 + i * 128 + d, 64 + j * 128 + d, 62, (i + j) % 2 ? 1 : -1, { dal: c, yaprak: [c, c], cicek: [c, c, z], kalin: 9, bas: i + j }); leke(x, w / o, h / o, 5, 0.14); });
const meander = () => cz(256, 64, "#6f5a48", (x, w) => { x.strokeStyle = "#dccfae"; x.lineWidth = 6; for (let i = 0; i < 4; i++) { const X = i * 64; x.beginPath(); x.moveTo(X, 52); x.lineTo(X + 6, 52); x.lineTo(X + 6, 14); x.lineTo(X + 52, 14); x.lineTo(X + 52, 40); x.lineTo(X + 24, 40); x.lineTo(X + 24, 28); x.lineTo(X + 38, 28); x.stroke(); x.beginPath(); x.moveTo(X + 6, 52); x.lineTo(X + 64, 52); x.stroke(); } x.fillStyle = "#e6dabb"; x.fillRect(0, 0, w, 4); x.fillRect(0, 60, w, 4); });
const kadife = (z) => () => cz(256, 256, z, (x, w, h, r) => { for (let i = 0; i < 900; i++) { x.fillStyle = r() < 0.5 ? "rgba(0,0,0,.09)" : "rgba(255,255,255,.035)"; x.fillRect(r() * w, r() * h, 3 + r() * 18, 2 + r() * 8); } leke(x, w, h, 7, 0.22); });

let onb = null; unutulacak(() => (onb = null));
export function gopMalzeme(cep) {
  if (onb) return onb; const { Y, ic, tek, M } = malzemeler(cep, {}), n = cep ? 512 : 1024;
  return (onb = { ...M,
    goTas: isle(Y({ map: cep ? M.blTas.map : doku(blok(1900, ["#b3ac9d", "#a8a294", "#bdb6a6", "#a19b8e", "#b6ae9c"], { sira: 7, w0: 0.8, w1: 1.7, derz: "#85837d", dg: 2, yas: 0.26, n, damar: 2 })), roughness: 0.86 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.45, doy: 0.04 }), goLevha: Y({ map: tek(levha(), true), roughness: 0.45 }), goOyma: Y({ map: doku(oyma("#b9b5ab", "#77736a", "#d6d2c8", cep ? 0.5 : 1)()), roughness: 0.8 }), goKapi: Y({ roughness: 0.42 }),
    icGoSiva: isle(ic({ color: "#e9e6dd", roughness: 0.95 }), "siva", { uv: [4, 4] }), icGoKursi: ic({ map: tek(kursi(), true), roughness: 0.8 }), icGoHali: isle(ic({ color: "#8c1226", roughness: 1 }), "hali", { uv: [2, 2], guc: 0.4, kabart: 0.7, doy: 0.1, dik: false }), icGoMor: ic({ map: doku(kadife("#4a1236")()), roughness: 0.95 }), icGoPerde: ic({ map: doku(kadife("#2a1420")()), roughness: 1 }), icGoSerit: ic({ map: doku(meander()), roughness: 0.6 }), icGoFes: ic({ color: "#1fa3a0", roughness: 0.9 }), icGoCam: ic({ color: "#cfe0d6", emissive: "#e6f0ea", emissiveIntensity: 1 })
  });
}
