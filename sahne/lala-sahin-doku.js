// Lala Şahin Paşa Türbesi'nin taş, tuğla, kurşun, mermer oyma ve boya kaplamaları
import * as THREE from "three";
import { doku, tuval, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, hat, kirp, dolu, palmet, dal } from "./hudavend-hatun-oyma.js";

/* Mermer oyma levhası, üstten alta: 0-590 kapı alınlığı, 600-720 lento dalı, 730-850 yaprak dizisi, 860-1010 pencere altı bezemesi */
export const OY = { panel: [0, 590], dal: [600, 720], yaprak: [730, 850], esik: [860, 1010] };
export const oyV = (y) => 1 - y / 1024;
const levha = () => oyma(1024, 1024, (x) => {
  kirp(x, 0, 0, 1024, 590, () => {
    dolu(x, 0, 0, 1024, 590, 95); const m = 512, w = 300, taban = 590, H = 436;
    const e = (k, s) => { const t = k * Math.PI * 0.5; return [m + s * w * (1 + 0) * Math.cos(t) ** 0.8, taban - H * (0.66 * Math.sin(t) + 0.34 * (k))]; };
    // kemeri izleyen yelpaze yapraklar
    for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const k = 0.04 + (i / 11) * 0.95, p = e(k, s), q = e(Math.min(1, k + 0.02), s), a = Math.atan2(q[1] - p[1], q[0] - p[0]) + (s > 0 ? 1.57 : -1.57); palmet(x, p[0] + Math.cos(a) * 14, p[1] + Math.sin(a) * 14, a, 74, 7); }
    for (const s of [-1, 1]) { const L = []; for (let i = 0; i <= 30; i++) { const [a, b] = e(i / 30, s); L.push([m + (a - m) * 1.3 + s * 12, taban - (taban - b) * 1.2]); } bant(x, L, 9); const J = []; for (let i = 0; i <= 30; i++) J.push(e(i / 30, s)); bant(x, J, 17);
      // köşelerde ince dal, sarmal uçlu yapraklar
      const u = (a, b) => [m + s * a, b]; bant(x, [u(488, 580), u(462, 470), u(470, 380), u(430, 270), u(350, 170), u(250, 90)], 8); dal(x, ...u(424, 105), 62, s > 0 ? 2.6 : 0.5, s, 9, { tur: 7, n: 5 }); dal(x, ...u(470, 330), 34, 1, -s, 7, { tur: 6, n: 3 }); for (const [a, b, t, q] of [[462, 470, -0.9, 72], [470, 400, -2.2, 66], [440, 290, -0.4, 70], [390, 215, -1.3, 78], [330, 160, -2.5, 74], [260, 95, -2.9, 70], [488, 560, -1.9, 60]]) palmet(x, ...u(a, b), s > 0 ? t : Math.PI - t, q, 3); }
    hat(x, [[8, 8], [1016, 8], [1016, 582], [8, 582]], 14, 235, true);
  });
  kirp(x, 0, 600, 1024, 120, () => { dolu(x, 0, 600, 1024, 120, 70); const L = []; for (let i = 0; i <= 128; i++) L.push([i * 8, 660 + Math.sin((i / 128) * Math.PI * 14) * 26]); bant(x, L, 9); for (let k = 0; k < 14; k++) { const X = (k + 0.5) * 73, s = k % 2 ? 1 : -1; dal(x, X, 660 + s * 4, 26, k, s, 7, { tur: 5, n: 3 }); } hat(x, [[0, 605], [1024, 605]], 12, 235); hat(x, [[0, 715], [1024, 715]], 10, 225); });
  kirp(x, 0, 730, 1024, 120, () => { dolu(x, 0, 730, 1024, 120, 62); for (let k = 0; k < 16; k++) { palmet(x, k * 64 + 32, 842, -Math.PI / 2, 98, 5); hat(x, [[k * 64, 846], [k * 64, 772]], 7, 215); } hat(x, [[0, 737], [1024, 737]], 14, 235); });
  kirp(x, 0, 860, 1024, 150, () => { dolu(x, 0, 860, 1024, 150, 190); dolu(x, 60, 900, 900, 66, 130); for (let k = 0; k < 22; k++) { const X = 78 + k * 40; bant(x, [[X, 955], [X, 912], [X + 24, 912], [X + 24, 940], [X + 12, 940], [X + 12, 926]], 6); } });
}, { zemin: 90, tohum: 1348, dip: 0.5, isik: 1.15, ton: [252, 247, 238] });

const levhaYazi = () => ciz(400, 292, "#f6f6f4", (x, w, h) => { // penceredeki uyarı levhası, fotoğraftaki metinle
  x.textAlign = "center"; x.fillStyle = "#c22626"; x.font = "600 31px Arial"; ["Bu alanda", "Mum Dikmek,", "Çaput Bağlamak,", "İçeriye Para ve Çöp Atmak"].forEach((t, i) => x.fillText(t, w / 2, 42 + i * 40, w - 20)); x.font = "800 52px Arial"; x.fillText("YASAKTIR", w / 2, 222); x.fillStyle = "#1c8a45"; x.fillRect(0, 238, w, 54); x.fillStyle = "#fff"; x.font = "600 27px Arial"; x.fillText("Lütfen Çevresini Temiz Tutalım", w / 2, 274, w - 20);
});
const kursun = () => ciz(512, 512, "#a6a8aa", (x, w, h, r) => { lekele(x, w, h, 51, 0.3); for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(${r() < 0.55 ? "58,62,68" : "226,228,230"},${0.04 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 8, 30 + r() * 150); } });
const musamba = () => ciz(512, 512, "#74747c", (x, w, h, r) => { lekele(x, w, h, 53, 0.55); lekele(x, w, h, 54, 0.4); x.strokeStyle = "rgba(206,206,220,.3)"; x.lineWidth = 2; for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) { const X = i * 64 + (j % 2) * 32, Y = j * 32; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + 16, Y + 14, X + 32, Y + 4); x.quadraticCurveTo(X + 50, Y - 8, X + 64, Y); x.moveTo(X + 32, Y + 4); x.lineTo(X + 26, Y + 32); x.stroke(); } });
const seccade = () => ciz(512, 512, "#23281f", (x, w, h) => { // sandukanın ucundaki sırmalı seccade
  const s = "#cdb277"; x.fillStyle = s; x.fillRect(0, h - 74, w, 10); x.fillRect(0, 0, 12, h); for (let i = 0; i < 90; i++) { x.fillStyle = i % 2 ? "#d9cba6" : "#bca77c"; x.fillRect(i * 5.7, h - 52, 5, 52); }
  x.strokeStyle = s; x.lineWidth = 3; for (let j = 0; j < 6; j++) for (let i = 0; i < 2; i++) { const X = 46 + i * 56, Y = 40 + j * 72; for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; x.beginPath(); x.arc(X + 15 * Math.cos(a), Y + 15 * Math.sin(a), 9, 0, 7); x.stroke(); } } x.setLineDash([5, 5]); x.beginPath(); x.moveTo(140, 0); x.lineTo(140, h - 90); x.stroke(); x.setLineDash([]);
  x.lineWidth = 5; for (const X of [235, 420]) { x.beginPath(); x.moveTo(X, 380); x.lineTo(X, 190); x.stroke(); for (let k = 0; k < 4; k++) for (const e of [-1, 1]) { x.beginPath(); x.ellipse(X + e * (26 - k * 4), 230 + k * 40, 22 - k * 2, 9, e * 0.6, 0, 7); x.stroke(); } } x.beginPath(); x.moveTo(w, 60); x.quadraticCurveTo(330, 70, 300, 0); x.lineWidth = 14; x.stroke();
});
const bayrak = () => ciz(120, 180, "#c4161c", (x) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(52, 76, 28, 0, 7); x.fill(); x.fillStyle = "#c4161c"; x.beginPath(); x.arc(60, 76, 22, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI + (i * Math.PI) / 5, q = i % 2 ? 5 : 13; x.lineTo(84 + q * Math.cos(a), 76 + q * Math.sin(a)); } x.fill(); });
const beton = () => ciz(512, 512, "#c3c2be", (x, w, h, r) => { lekele(x, w, h, 57, 0.28); for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "70,68,64" : "240,238,232"},${0.08 + r() * 0.14})`; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
const kepenk = () => ciz(256, 512, "#4c2a22", (x, w, h, r) => { for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "18,8,6" : "150,96,72"},${0.04 + r() * 0.09})`; x.fillRect(r() * w, 0, 1 + r() * 2, h); } x.strokeStyle = "rgba(16,8,6,.85)"; x.lineWidth = 5; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke(); for (const X of [14, w / 2 + 10]) for (const [a, b] of [[60, 190], [215, 345], [370, 495]]) { x.strokeStyle = "rgba(14,6,4,.7)"; x.lineWidth = 4; x.strokeRect(X, a, w / 2 - 24, b - a); x.strokeStyle = "rgba(176,120,92,.35)"; x.lineWidth = 2; x.strokeRect(X + 5, a + 5, w / 2 - 34, b - a - 10); } });

let onb = null; unutulacak(() => (onb = null));
export function lsMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, ...o }), tk = (c) => doku(c, { tekrar: false }), gz = gozenekDoku(), [oc, ok] = levha(), kp = tk(kepenk());
  const ic = (o) => { const m = D(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  const beyaz = doku(ciz(256, 256, "#ffffff", (x, w, h) => lekele(x, w, h, 61, 0.08)));
  return (onb = {
    lsTas: isle(D({ map: gz, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.75, kabart: 1.3, doy: 0.12, buyut: 0.6 }), lsMoloz: isle(D({ map: gz }), "moloz", { uv: [4, 4], guc: 0.9, kabart: 1.5, doy: 0.4 }),
    lsKursun: isle(D({ map: doku(kursun()), roughness: 0.62, metalness: 0.12 }), "puruzlu", { uv: [4, 4], guc: 0.22, kabart: 0.35, doy: 0 }), lsMermer: isle(D({ map: beyaz, roughness: 0.7 }), "mermer", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.1 }),
    lsOyma: D({ map: tk(oc), bumpMap: doku(ok, { renk: false, tekrar: false }), bumpScale: 3, roughness: 0.8 }), lsLevha: D({ map: tk(levhaYazi()), roughness: 0.5 }), lsYesil: D({ color: "#ffffff", roughness: 0.42, metalness: 0.08 }), lsKoyu: D({ color: "#0b0a09", roughness: 1 }),
    lsBeton: isle(D({ map: doku(beton()) }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.5, doy: 0 }), lsSiva: isle(D({ map: beyaz }), "siva", { uv: [4, 4], guc: 0.35, kabart: 0.6, doy: 0 }), lsBrandir: D({ color: "#ffffff", roughness: 1 }), lsOt: D({ roughness: 1 }), lsKepenk: D({ map: kp, roughness: 0.7 }), lsDuz: D({ roughness: 0.8 }),
    icLsSiva: ic({ map: beyaz, roughness: 0.95 }), icLsZemin: ic({ map: doku(musamba()), roughness: 0.42 }), icLsYesil: ic({ roughness: 0.45 }), icLsKumas: ic({ color: "#ffffff", roughness: 0.4, metalness: 0.12 }), icLsKepenk: ic({ map: kp, roughness: 0.62 }), icLsDuz: ic({ roughness: 0.6 }), icLsSeccade: ic({ map: tk(seccade()), roughness: 0.8 }), icLsBayrak: ic({ map: tk(bayrak()), roughness: 0.8 }),
    icLsAhsap: ic({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { for (let i = 0; i < 110; i++) { x.fillStyle = `rgba(30,14,8,${0.03 + r() * 0.12})`; x.fillRect(r() * w, 0, 1 + r() * 3, h); } })), roughness: 0.6 }), icLsTul: ic({ transparent: true, opacity: 0.55, roughness: 0.9, depthWrite: false }), icLsCam: ic({ transparent: true, opacity: 0.34, roughness: 0.08, metalness: 0.2, depthWrite: false }), icLsKristal: ic({ roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.82 })
  });
}
void tuval; void rasgele;
