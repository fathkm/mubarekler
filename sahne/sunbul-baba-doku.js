// Sünbül Baba Zaviyesi (Tokat): ölçüler, renkler, kaplamalar. Renkler Dosseman'ın dokuz fotoğrafından ölçüldü (Commons, CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { seritTuval, oyma, dolu, bant } from "./hudavend-hatun-oyma.js";
import { Mt, sivaD } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { moloz } from "./bulut-d-moloz.js";
import { izTuval } from "./sunbul-baba-iz.js";

const T_ = (L) => L.map((c) => renk(c)), PI2 = Math.PI * 2;
/* K(a, b): a kuzey (cepheye bakana göre sağ), b içeri doğru (batı); h bahçe yolundan metre. (0,0) taçkapının ortası */
export const L_ = { F: 1.36, PT: 7.06, PG: 2.13, MA: -7.73, MB: 6.6, MH: 6.75, TA: -12.4, TB: 4.7, TH: 3.75, EA: 7.9, EB: 6.9, EH: 10.0, WB: 11.2, WH: 6.95, PB: -0.32, NW: 0.93, ND: 0.95 };
export const R = {
  mermer: T_(["#b3b3b4", "#a6a7a9", "#bebebd", "#9b9da1", "#b0aca4", "#a9adb2"]), koyu: T_(["#7d7b78", "#6e6c69", "#8a8783", "#757370"]), sari: T_(["#bcab97", "#b0a08c", "#c8b8a4"]), kesme: T_(["#b5a892", "#a99c87", "#c0b39d", "#9f927d", "#b0a38f"]), derz: renk("#aba89f"), derzK: renk("#978d7c"), kubbe: T_(["#8d7c68", "#82725f", "#968570", "#7a6a58", "#90806c"]), derzB: renk("#c4baa8"), bas: T_(["#c0b6a5", "#b4aa99", "#cac0b0"]), sacak: T_(["#8c8477", "#80796d", "#968e80"]),
  ahsap: renk("#6e3418"), kahve: renk("#4a2317"), demir: renk("#241d1b"), boru: renk("#6b2a22"), kiremit: T_(["#8d5a47", "#7e4e3d", "#996653", "#744637", "#a5715c"])
};
export const SK = 3, SR = { rumi: 0, palmetli: 1, orgu: 2 };
// Üç satırlık kitabe ile altındaki yapraklı kuşak ve taçkapının kenar bezemesi fotoğraftan izlendi
const kitabe = (k) => izTuval("kitabe", ["#a89c89", "#6f6250", "#423829", "#d3c8b5"], k, (x, w, h) => lekele(x, w, h, 1291, 0.22)), yaprak = (k) => izTuval("yaprak", ["#8b8882", "#5b5853", "#35322e", "#b3b0aa"], k), kenar = (k) => izTuval("kenar", ["#a9a9a8", "#73726f", "#33322f", "#cfd0d0"], k);
// Altıgen geçme kabartması (taçkapı alınlığının iki yanı)
const altigen = () => oyma(256, 256, (x) => { dolu(x, 0, 0, 256, 256, 175); for (const q of [108, 74, 40]) { const L = []; for (let k = 0; k < 6; k++) L.push([128 + q * Math.cos((k / 6) * PI2 + Math.PI / 6), 128 + q * Math.sin((k / 6) * PI2 + Math.PI / 6)]); bant(x, L, 7, { kap: true, alt: 120 }); } for (let k = 0; k < 6; k++) { const a = (k / 6) * PI2, b = a + 0.9; bant(x, [[128 + 14 * Math.cos(a), 128 + 14 * Math.sin(a)], [128 + 62 * Math.cos(a), 128 + 62 * Math.sin(a)], [128 + 92 * Math.cos(b), 128 + 92 * Math.sin(b)]], 7, { alt: 120 }); } }, { tohum: 1293, zemin: 175, dip: 0.72, isik: 0.7, leke: 0.15 });
const kapi = () => ciz(512, 1024, "#d2aa92", (x, w, h, r) => { for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "70,24,8" : "255,206,170"},${r() * 0.2})`; x.fillRect((i * w) / 5, 0, w / 5, h); x.fillStyle = "rgba(24,8,2,.7)"; x.fillRect((i * w) / 5, 0, 4, h); } for (let i = 0; i < 420; i++) { x.strokeStyle = `rgba(${i % 2 ? "62,20,8" : "255,206,170"},${0.05 + r() * 0.14})`; x.lineWidth = 1 + r() * 2.5; const X = r() * w, e = (r() - 0.5) * 16; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + e, h * 0.3, X - e, h * 0.7, X, h); x.stroke(); } });
const cim = () => ciz(512, 512, "#5b7a34", (x, w, h, r) => { for (let i = 0; i < 11000; i++) { const v = r(), X = r() * w, Y = r() * h; x.strokeStyle = v < 0.45 ? `rgba(48,72,26,${0.3 + r() * 0.4})` : v < 0.93 ? `rgba(120,152,70,${0.25 + r() * 0.35})` : "rgba(138,112,76,.4)"; x.lineWidth = 1.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 8, Y + (r() - 0.5) * 8); x.stroke(); } lekele(x, w, h, 1294, 0.16); });
let onb = null; unutulacak(() => (onb = null));
export function sbMalzeme(cep) {
  if (onb) return onb; const kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, gz = gozenekDoku(), [sc, sk] = seritTuval(["rumi", "palmetli", "orgu"], 256, 1024, 1295), [tc, tk] = kitabe(1), [yc, yk] = yaprak(0.75), [ec, ek] = kenar(0.75), [ac, ak] = altigen(), kb = (c, k, b = 3, o = { tekrar: false }) => Mt({ map: doku(kc(c), o), bumpMap: doku(kc(k), { renk: false, ...o }), bumpScale: b });
  const [mc, mk] = moloz(1296, 21, 29, ["#a89a8b", "#978a7d", "#b6aa9b", "#8f8073", "#a58975", "#bdb2a3", "#867d75", "#ab8b77", "#9c8f81", "#b19c86", "#807972"], "#b8a58c", 0.62, 0.3, cep ? 1 : 2, 0.7);
  return (onb = {
    sbTas: isle(Mt({ map: gz }), "tas", { uv: [4, 4], guc: 0.2, kabart: 1, doy: 0.04, buyut: 0.6 }), sbMermer: isle(Mt({ map: gz, color: "#dde1e8", roughness: 0.75 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.04, dik: false }), sbMukar: Mt({ map: gz, roughness: 0.8 }), sbSilme: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.42, kabart: 0.5, doy: 0.06, dik: false }),
    sbMoloz: isle(Mt({ map: doku(mc), color: "#d2cabf", bumpMap: doku(mk, { renk: false }), bumpScale: 5 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.8, doy: 0.08, dik: false }), sbSerit: kb(sc, sk, 3, { tam: true }), sbKitabe: kb(tc, tk, 5), sbYaprak: kb(yc, yk, 4), sbKenar: kb(ec, ek, 5, {}), sbAltigen: kb(ac, ak, 2), sbKapi: isle(Mt({ map: doku(kc(kapi()), { tekrar: false }), roughness: 0.55 }), "ahsap", { uv: [4, 4], guc: 0.25, kabart: 0.3, doy: 0.1 }),
    sbSiva: Mt({ map: doku(sivaD(1297, 0.05)), color: "#eef0f2" }), sbKiremit: Mt({ map: gz, roughness: 0.95 }), sbYol: isle(Mt({ map: doku(kc(blok(1298, ["#b9ad9b", "#aca08d", "#c4b9a8", "#a0937f", "#b2a593"], { sira: 6, w0: 0.7, w1: 1.3, derz: "#857b6b", dg: 3, yas: 0.26 }))) }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.4, doy: 0.06, dik: false }), sbCim: Mt({ map: doku(kc(cim())), roughness: 1 }),
    sbAhsap: isle(Mt({ map: gz, roughness: 0.6 }), "ahsap", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.08 }), sbDemir: Mt({ roughness: 0.5, metalness: 0.35 }), sbKara: Mt({ color: "#100e0d", roughness: 1 }), sbCam: Mt({ color: "#4a5a66", roughness: 0.08, metalness: 0.4 }), sbPirinc: Mt({ color: "#a08d55", metalness: 0.5, roughness: 0.5 }), sbBitki: Mt({ roughness: 1 }), sbBoya: Mt({ roughness: 0.6 })
  });
}
