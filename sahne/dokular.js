// Kaplamaların ana çizimi burada; yüzey gerçekliği foto.js içindeki fotoğraf dokularından gelir.
import * as THREE from "three";
import { isle, unutulacak } from "./foto.js";

export const rasgele = (t) => () => { t |= 0; t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const tuval = (w, h = w) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })]; };
export { tuval };

/* Telefonda bellek: kaplamalar yarı ölçüye iner, ekran kartına gidince çizim tuvali boşaltılır.
   tam: ölçüsü korunur; canli: sonradan yeniden çizilir, dokunulmaz */
const sirada = [];
export function daralt(sinir = 512) {
  for (const [t, tam] of sirada.splice(0)) {
    let c = t.image; if (!c?.getContext) continue; const b = Math.max(c.width, c.height);
    if (!tam && b > sinir) { const k = sinir / b, y = document.createElement("canvas"); y.width = Math.max(4, Math.round(c.width * k)); y.height = Math.max(4, Math.round(c.height * k)); const x = y.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); t.image = c = y; } else if (!tam) continue;
    t.onUpdate = () => { t.onUpdate = null; c.width = c.height = 1; };
  }
}
export function doku(c, { renk = true, tekrar = true, aniso = 8, tam = false, canli = false } = {}) {
  const t = new THREE.CanvasTexture(c); if (!canli) sirada.push([t, tam]);
  if (renk) t.colorSpace = THREE.SRGBColorSpace;
  if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

// Yükseklik tuvalinden normal haritası
function normal(c, guc) {
  const { width: w, height: h } = c, a = c.getContext("2d").getImageData(0, 0, w, h).data, [n, x] = tuval(w, h), o = x.createImageData(w, h), d = o.data;
  const y = (i, j) => a[(((j + h) % h) * w + ((i + w) % w)) * 4] / 255;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const dx = (y(i - 1, j) - y(i + 1, j)) * guc, dy = (y(i, j + 1) - y(i, j - 1)) * guc, l = 1 / Math.hypot(dx, dy, 1), k = (j * w + i) * 4;
    d[k] = (dx * l * 0.5 + 0.5) * 255; d[k + 1] = (dy * l * 0.5 + 0.5) * 255; d[k + 2] = (l * 0.5 + 0.5) * 255; d[k + 3] = 255;
  }
  x.putImageData(o, 0, 0); return n;
}

// Yumuşak, dikişsiz gürültü
export function gurultu(n, tohum, oktav = [[8, 1], [16, 0.5], [32, 0.25], [64, 0.13]]) {
  const r = rasgele(tohum), v = new Float32Array(n * n), X = new Uint16Array(n), X1 = new Uint16Array(n), S = new Float64Array(n), A = new Float64Array(n), B = new Float64Array(n); let top = 0;
  for (const [g, a] of oktav) { // yatay ara değerler satır başına bir kez hesaplanır; nokta nokta hesap telefonda saniyeler tutuyordu
    const k = Float32Array.from({ length: g * g }, r); top += a;
    for (let i = 0; i < n; i++) { const x = (i / n) * g, f = x - (x | 0); X[i] = (x | 0) % g; X1[i] = (X[i] + 1) % g; S[i] = f * f * (3 - 2 * f); }
    const satir = (y, h) => { const o = (y % g) * g; for (let i = 0; i < n; i++) h[i] = k[o + X[i]] * (1 - S[i]) + k[o + X1[i]] * S[i]; };
    let son = -1; for (let j = 0; j < n; j++) {
      const y = (j / n) * g, Y = y | 0, f = y - Y, t = f * f * (3 - 2 * f), u = a * (1 - t), w = a * t, o = j * n; if (Y !== son) { satir(Y, A); satir(Y + 1, B); son = Y; }
      for (let i = 0; i < n; i++) v[o + i] += A[i] * u + B[i] * w;
    }
  }
  for (let i = 0; i < v.length; i++) v[i] /= top; return v;
}

// Renk, yükseklik, pürüz ve gece ışığını aynı anda çizen yardımcı
class Levha {
  constructor(w, h, renk, tohum) {
    this.w = w; this.h = h; this.r = rasgele(tohum); this.tohum = tohum;
    [this.c, this.x] = tuval(w, h); [this.yc, this.y] = tuval(w / 2, h / 2); [this.pc, this.p] = tuval(w / 2, h / 2); [this.ec, this.e] = tuval(w / 2, h / 2);
    for (const k of [this.y, this.p, this.e]) k.scale(0.5, 0.5);
    this.k(0, 0, w, h, renk, 128, 0.9); this.e.fillStyle = "#000"; this.e.fillRect(0, 0, w, h);
  }
  k(x, y, w, h, renk, yuk, puruz, metal = 0) {
    if (renk) { this.x.fillStyle = renk; this.x.fillRect(x, y, w, h); }
    if (yuk != null) { this.y.fillStyle = `rgb(${yuk},${yuk},${yuk})`; this.y.fillRect(x, y, w, h); }
    if (puruz != null) { this.p.fillStyle = `rgb(0,${puruz * 255},${metal * 255})`; this.p.fillRect(x, y, w, h); }
  }
  yol(ciz, renk, yuk, puruz, metal = 0) {
    for (const [c, r] of [[this.x, renk], [this.y, yuk != null && `rgb(${yuk},${yuk},${yuk})`], [this.p, puruz != null && `rgb(0,${puruz * 255},${metal * 255})`]]) if (r) { c.fillStyle = r; c.beginPath(); ciz(c); c.fill(); }
  }
  isik(ciz, renk) { this.e.fillStyle = renk; this.e.beginPath(); ciz(this.e); this.e.fill(); }
  // Yağmur izi, kir ve ton farkı
  eskit(guc = 0.1) {
    const n = 256, g = gurultu(n, this.tohum + 7), [c, x] = tuval(n), o = x.createImageData(n, n);
    for (let i = 0; i < n * n; i++) { const v = (g[i] - 0.5) * 2; o.data.set(v > 0 ? [255, 246, 230, v * 255 * guc] : [40, 32, 24, -v * 255 * guc * 1.5], i * 4); }
    x.putImageData(o, 0, 0); this.x.imageSmoothingEnabled = true; this.x.drawImage(c, 0, 0, this.w, this.h);
    for (let i = 0; i < (this.w * this.h) / 9000; i++) { const X = this.r() * this.w, Y = this.r() * this.h, H = 20 + this.r() * 90, q = this.x.createLinearGradient(0, Y, 0, Y + H); q.addColorStop(0, `rgba(50,42,32,${guc * 0.5})`); q.addColorStop(1, "rgba(50,42,32,0)"); this.x.fillStyle = q; this.x.fillRect(X, Y, 1 + this.r() * 3, H); }
  }
  bitir(guc = 3, ek = {}) {
    { const { width: w, height: h } = this.pc, a = this.p.getImageData(0, 0, w, h), y = this.yc.getContext("2d").getImageData(0, 0, w, h).data; for (let i = 0; i < y.length; i += 4) a.data[i] = y[i]; this.p.putImageData(a, 0, 0); } // kırmızı kanal: yükseklik (pencere derinliği)
    const p = doku(this.pc, { renk: false });
    return new THREE.MeshStandardMaterial({ map: doku(this.c), normalMap: doku(normal(this.yc, guc), { renk: false }), roughnessMap: p, metalnessMap: p, metalness: 1, roughness: 1, emissiveMap: doku(this.ec), emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true, ...ek });
  }
}

const SICAK = ["#ffc678", "#ffd79a", "#ffb35c", "#ffe2b0", "#f7e8cf"];
// Pencere: camda gök yansıması, arkasında tül, stor ya da koyu perde; bazılarında yarı inik panjur
function cam(L, x, y, w, h, { cerceve = "#f2efe8", kayit = 2, yatay = 0, isikPay = 0.42, kalin = 5, panjur = 0 } = {}) {
  const r = L.r;
  L.k(x - 4, y - 4, w + 8, h + 8, "#6d6559", 70, 0.9);
  L.k(x, y, w, h, cerceve, 100, 0.6);
  const W = (w - kalin * (kayit + 1)) / kayit, bol = yatay ? [yatay, 1 - yatay] : [1], H = h - kalin * (bol.length + 1), perde = r(), koyu = r();
  const acik = r() < isikPay, ton = SICAK[(r() * SICAK.length) | 0], guc = 0.45 + r() * 0.55, stor = 0.3 + r() * 0.45, kumas = ["#efe9dc", "#e6dccb", "#d9cdb8", "#b98f74", "#8f9aa0", "#c9b48c"][(r() * 6) | 0];
  let Y = y + kalin;
  for (const b of bol) {
    for (let i = 0; i < kayit; i++) {
      const X = x + kalin + i * (W + kalin), hh = H * b, g = L.x.createLinearGradient(X, Y, X + W * 0.6, Y + hh);
      g.addColorStop(0, koyu < 0.5 ? "#93a9b7" : "#6f8594"); g.addColorStop(0.35, "#41525e"); g.addColorStop(1, "#1c252b");
      L.k(X, Y, W, hh, g, 60, 0.12, 0.35); const c = L.x, y0 = y + kalin, yy = y0 + (h - 2 * kalin) * stor;
      if (perde > 0.22 && perde < 0.68) { c.fillStyle = "rgba(238,234,224,.62)"; const t = i ? 0.12 : 0, e = perde > 0.5 ? 0.6 : 1; c.fillRect(X + (i ? W * (1 - e) : 0), Y, W * e, hh); for (let q = 0; q < W * e; q += 4 + r() * 4) { c.fillStyle = `rgba(90,88,84,${0.08 + r() * 0.16})`; c.fillRect(X + (i ? W * (1 - e) : 0) + q, Y, 1.5 + r() * 1.5, hh); } c.fillStyle = `rgba(20,26,30,${0.12 + t})`; c.fillRect(X, Y, W, hh); }
      else if (perde >= 0.68 && perde < 0.84) { const alt = Math.min(Y + hh, yy); if (alt > Y) { c.fillStyle = kumas; c.globalAlpha = 0.86; c.fillRect(X, Y, W, alt - Y); c.globalAlpha = 1; c.fillStyle = "rgba(40,34,28,.35)"; c.fillRect(X, alt - 2, W, 2); } }
      else if (perde >= 0.84) { c.fillStyle = kumas; c.globalAlpha = 0.8; const e = W * 0.42; c.fillRect(i ? X + W - e : X, Y, e, hh); c.globalAlpha = 1; for (let q = 0; q < e; q += 5) { c.fillStyle = "rgba(30,24,18,.22)"; c.fillRect((i ? X + W - e : X) + q, Y, 2, hh); } }
      c.fillStyle = "rgba(210,226,236,.13)"; c.beginPath(); c.moveTo(X + W * 0.15, Y); c.lineTo(X + W * 0.6, Y); c.lineTo(X + W * 0.25, Y + hh); c.lineTo(X, Y + hh); c.lineTo(X, Y + hh * 0.3); c.fill(); // çapraz yansıma
      if (acik) { const q = L.e.createLinearGradient(0, Y, 0, Y + hh); q.addColorStop(0, ton); q.addColorStop(1, "#8a4f1e"); L.e.globalAlpha = guc; L.e.fillStyle = q; L.e.fillRect(X, Y, W, hh); L.e.globalAlpha = 1; }
    }
    Y += H * b + kalin;
  }
  if (r() < panjur) { const pH = h * [0.28, 0.45, 0.7, 1][(r() * 4) | 0], t = 205 + r() * 30; L.k(x + 2, y + 2, w - 4, pH - 4, `rgb(${t},${t - 4},${t - 14})`, 112, 0.7); for (let q = 8; q < pH - 4; q += 7) { L.x.fillStyle = "rgba(60,54,44,.32)"; L.x.fillRect(x + 2, y + q, w - 4, 1.6); } L.e.fillStyle = "#000"; L.e.fillRect(x + 2, y + 2, w - 4, pH - 4); }
  const g = L.x.createLinearGradient(0, y, 0, y + h * 0.3); g.addColorStop(0, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); L.x.fillStyle = g; L.x.fillRect(x, y, w, h * 0.3);
}
// Mermer denizlik ve iki ucundan akan yağmur izi
const akma = (L, x, y, w, H, a) => { const g = L.x.createLinearGradient(0, y, 0, y + H); g.addColorStop(0, `rgba(62,54,42,${a})`); g.addColorStop(1, "rgba(62,54,42,0)"); L.x.fillStyle = g; L.x.fillRect(x, y, w, H); };
const denizlik = (L, x, y, w, renk = "#d8d2c6") => { L.k(x, y, w, 9, renk, 215, 0.8); L.x.fillStyle = "rgba(30,25,18,.32)"; L.x.fillRect(x, y + 9, w, 7); for (const X of [x + 1, x + w - 8]) { akma(L, X, y + 9, 7, 26 + L.r() * 46, 0.2 + L.r() * 0.24); akma(L, X + 2, y + 9, 2.5, 40 + L.r() * 60, 0.24); } };

function kesmeTas(L, sira, renkler, bas = 0, son = L.h) {
  const H = (son - bas) / sira;
  for (let j = 0; j < sira; j++) { let x = -L.r() * 90; while (x < L.w) { const W = 70 + L.r() * 80; L.k(x + 1.5, bas + j * H + 1.5, W - 3, H - 3, renkler[(L.r() * renkler.length) | 0], 140 + L.r() * 30, 0.92); x += W; } }
}
const sivri = (c, x, y, w, h) => { const s = y + w * 0.62; c.moveTo(x, y + h); c.lineTo(x, s); c.quadraticCurveTo(x + w * 0.06, y + w * 0.2, x + w / 2, y); c.quadraticCurveTo(x + w * 0.94, y + w * 0.2, x + w, s); c.lineTo(x + w, y + h); c.closePath(); };

/* Her cephe dokusu 4 pencere aralığı x 4 kat (12 m x 12,4 m) */
const CEPHE = {
  // Aralıklar kattan kata aynı düzende: geniş oda, balkon, mutfak, oda
  apartman() {
    const L = new Levha(1024, 1024, "#ece6da", 11); L.eskit(0.045);
    for (let k = 0; k < 4; k++) {
      const y = k * 256; L.k(0, y + 249, 1024, 7, "#e0d8c9", 170, 0.9); L.x.fillStyle = "rgba(60,50,38,.2)"; L.x.fillRect(0, y, 1024, 3);
      cam(L, 44, y + 60, 168, 132, { kayit: 3, yatay: 0.28, panjur: 0.3 }); denizlik(L, 34, y + 194, 188);
      { const x = 256; L.x.fillStyle = "rgba(34,28,22,.34)"; L.x.fillRect(x + 12, y, 232, 236); const g = L.x.createLinearGradient(0, y, 0, y + 90); g.addColorStop(0, "rgba(20,16,12,.55)"); g.addColorStop(1, "rgba(20,16,12,0)"); cam(L, x + 58, y + 34, 140, 200, { kayit: 2, yatay: 0.72, panjur: 0.12 }); L.x.fillStyle = g; L.x.fillRect(x + 12, y, 232, 90);
        L.k(x + 10, y + 158, 236, 90, "#ded6c7", 225, 0.9); L.k(x + 8, y + 152, 240, 8, "#cfc7b8", 240, 0.8); L.k(x + 10, y + 244, 236, 10, "#c4bcad", 235, 0.9); akma(L, x + 14, y + 160, 9, 80, 0.28); akma(L, x + 236, y + 160, 8, 84, 0.3); akma(L, x + 90 + L.r() * 60, y + 160, 16, 60, 0.14); }
      { const x = 512; cam(L, x + 86, y + 66, 84, 104, { kayit: 2, panjur: 0.1 }); denizlik(L, x + 76, y + 172, 104); if (L.r() < 0.5) { L.k(x + 192, y + 74, 20, 20, "#c9c5bb", 210, 0.6); L.x.fillStyle = "#77736a"; L.x.fillRect(x + 196, y + 79, 12, 10); akma(L, x + 194, y + 94, 16, 70, 0.34); } }
      { const x = 768; cam(L, x + 60, y + 58, 128, 136, { kayit: 2, yatay: 0.28, panjur: 0.3 }); denizlik(L, x + 50, y + 196, 148); L.k(x + 238, y, 9, 256, "#dcd7cc", 235, 0.6); L.x.fillStyle = "rgba(50,42,32,.3)"; L.x.fillRect(x + 247, y, 4, 256); L.k(x + 235, y + 120, 15, 5, "#b9b4a9", 240, 0.6); }
    }
    return L.bitir(3.2);
  },
  // Batı Karadeniz ve İç Anadolu konağı: beyaz sıva, koyu ahşap kuşak, dikme ve pencereler (Göynük, Safranbolu, Mudurnu, Beypazarı)
  konak() {
    const L = new Levha(1024, 1024, "#fbf8f1", 57), k1 = "#4a2e20", k2 = "#5a3a29"; L.eskit(0.05);
    for (let k = 0; k < 4; k++) {
      const y = k * 256; L.k(0, y + 240, 1024, 12, k1, 225, 0.7); L.x.fillStyle = "rgba(30,20,12,.28)"; L.x.fillRect(0, y + 252, 1024, 4); L.x.fillRect(0, y, 1024, 5);
      for (let a = 0; a < 4; a++) {
        const x = a * 256; if (a % 2 === 0) L.k(x - 5, y, 10, 240, k1, 212, 0.7); if (!a) L.k(1019, y, 5, 240, k1, 212, 0.7);
        for (const X of a % 2 ? [x + 92] : [x + 40, x + 146]) { const Y = y + 52, W = 70, H = 138; L.k(X - 8, Y - 8, W + 16, H + 16, k2, 208, 0.65); L.k(X - 12, Y - 14, W + 24, 6, k1, 225, 0.65); cam(L, X, Y, W, H, { cerceve: "#6b4632", kayit: 2, yatay: 0.34, isikPay: 0.5 }); L.k(X - 11, Y + H + 7, W + 22, 6, k1, 225, 0.65); }
      }
    }
    return L.bitir(3);
  },
  ahsap() {
    const L = new Levha(1024, 1024, "#e9dfcd", 23);
    for (let y = 0; y < 1024; y += 16) { const t = 214 + L.r() * 26; L.k(0, y, 1024, 14, `rgb(${t + 12},${t + 6},${t - 6})`, 165, 0.75); L.k(0, y + 13, 1024, 3, "#8d816d", 80, 0.9); }
    L.eskit(0.09);
    for (let k = 0; k < 4; k++) {
      L.k(0, k * 256 + 240, 1024, 16, "#f4ede0", 225, 0.7); L.x.fillStyle = "rgba(40,30,20,.3)"; L.x.fillRect(0, k * 256, 1024, 7);
      for (let a = 0; a < 4; a++) {
        const x = a * 256, y = k * 256; L.k(x - 9, y, 18, 240, "#f4ede0", 205, 0.7);
        const X = x + 82, Y = y + 44, W = 92, H = 164;
        L.k(X - 14, Y - 12, W + 28, H + 24, "#f6f0e4", 200, 0.7); L.yol((c) => { c.moveTo(X - 20, Y - 12); c.lineTo(X + W / 2, Y - 32); c.lineTo(X + W + 20, Y - 12); c.closePath(); }, "#f6f0e4", 225, 0.7);
        cam(L, X, Y, W, H, { kayit: 2, yatay: 0.4, isikPay: 0.5 }); denizlik(L, X - 18, Y + H + 8, W + 36, "#fbf6ec");
        if (k % 2 === 0) for (const s of [-1, 1]) { const q = s < 0 ? X - 50 : X + W + 14; L.k(q, Y, 36, H, "#5e7566", 190, 0.75); for (let i = 6; i < H - 4; i += 8) L.k(q + 4, Y + i, 28, 3, "#445648", 130, 0.8); }
      }
    }
    return L.bitir(3);
  },
  tas() {
    const L = new Levha(1024, 1024, "#a89a84", 31); kesmeTas(L, 40, ["#d8cbb3", "#cfc1a7", "#ddd2bd", "#c7b89d", "#d3c8b4"]); L.eskit(0.16);
    for (let k = 0; k < 4; k++) {
      L.k(0, k * 256 + 238, 1024, 18, "#e2d8c5", 230, 0.85); L.x.fillStyle = "rgba(30,22,14,.32)"; L.x.fillRect(0, k * 256, 1024, 9);
      for (let a = 0; a < 4; a++) { const x = a * 256 + 74, y = k * 256 + 46; L.yol((c) => sivri(c, x - 16, y - 20, 140, 188), "#e8dfcd", 220, 0.85); cam(L, x, y + 20, 108, 142, { kayit: 2, yatay: 0.35, cerceve: "#6b4a30" }); denizlik(L, x - 16, y + 164, 140, "#e6dcc9"); }
    }
    return L.bitir(3.4);
  },
  modern() {
    const L = new Levha(1024, 1024, "#dcdcd8", 47); L.eskit(0.06);
    for (let k = 0; k < 4; k++) { L.k(0, k * 256 + 196, 1024, 60, "#e9e8e3", 200, 0.7); L.k(0, k * 256 + 194, 1024, 3, "#8e8f8d", 90, 0.8); for (let a = 0; a < 4; a++) cam(L, a * 256 + 10, k * 256 + 24, 236, 166, { kayit: 3, cerceve: "#55595c", isikPay: 0.36, kalin: 6 }); }
    return L.bitir(2.6);
  },
  kamu() {
    const L = new Levha(1024, 1024, "#ead9b8", 59); L.eskit(0.1);
    for (let k = 0; k < 4; k++) { L.k(0, k * 256 + 236, 1024, 20, "#f5efe1", 225, 0.8); for (let a = 0; a < 4; a++) { const x = a * 256; L.k(x - 14, k * 256, 28, 236, "#f1e8d5", 190, 0.8); L.k(x + 58, k * 256 + 24, 140, 192, "#f7f1e3", 200, 0.8); cam(L, x + 72, k * 256 + 38, 112, 164, { kayit: 2, yatay: 0.3, isikPay: 0.3 }); denizlik(L, x + 52, k * 256 + 212, 152, "#fbf7ec"); } }
    return L.bitir(3);
  },
  // Cami duvarı: altta dikdörtgen, üstte sivri kemerli pencereler
  cami() {
    const L = new Levha(1024, 1024, "#d8cfbd", 67); L.eskit(0.13);
    for (let k = 0; k < 2; k++) for (let a = 0; a < 4; a++) {
      const x = a * 256 + 70, u = k * 512 + 34, d = k * 512 + 278;
      L.yol((c) => sivri(c, x - 12, u - 12, 140, 204), "#efe7d8", 215, 0.85); L.yol((c) => sivri(c, x, u, 116, 184), "#2b3339", 60, 0.3, 0.3);
      for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const X = x + 13 + i * 18, Y = u + 26 + j * 17.5; if (Y < u + 60 && Math.abs(i - 2.5) > 1.6) continue; for (const [c, r] of [[L.x, "#7fa1ac"], [L.e, "#ffbf6a"]]) { c.fillStyle = r; c.globalAlpha = 0.85; c.beginPath(); c.arc(X, Y, 6.4, 0, 7); c.fill(); c.globalAlpha = 1; } }
      L.k(x - 12, d - 12, 140, 208, "#f0e9db", 220, 0.8); L.k(x, d, 116, 184, "#20272c", 60, 0.2, 0.35); L.isik((c) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) c.rect(x + i * 19.3 + 3, d + j * 23 + 3, 14, 17); }, "#c07a34");
      for (let i = 1; i < 6; i++) L.k(x + i * 19.3 - 2, d, 4, 184, "#4a4d4e", 170, 0.5, 0.7); for (let i = 1; i < 8; i++) L.k(x, d + i * 23 - 2, 116, 4, "#4a4d4e", 170, 0.5, 0.7);
      L.yol((c) => sivri(c, x - 6, d - 70, 128, 58), "#cfc2a9", 175, 0.9);
    }
    return L.bitir(3.2);
  },
  dukkan() {
    const L = new Levha(1024, 256, "#cfc6b6", 71), R = ["#8c2f2a", "#2d5a4f", "#27466b", "#b7822c", "#5a4636", "#e7e2d6"]; L.eskit(0.1);
    for (let a = 0; a < 4; a++) {
      const x = a * 256, r = R[(L.r() * R.length) | 0];
      if (a === 3) { L.k(x + 70, 44, 116, 212, "#efe8da", 190, 0.8); L.k(x + 82, 56, 92, 200, "#5b3d28", 110, 0.5); for (const i of [0, 1]) for (const j of [0, 1, 2]) L.k(x + 90 + i * 42, 66 + j * 62, 34, 52, "#6e4b31", 150, 0.5); continue; }
      L.k(x + 14, 62, 228, 194, "#33383b", 90, 0.5, 0.4); const g = L.x.createLinearGradient(x, 70, x + 200, 240); g.addColorStop(0, "#6f828d"); g.addColorStop(0.5, "#39444b"); g.addColorStop(1, "#20272b");
      for (const i of [0, 1, 2]) { L.k(x + 22 + i * 74, 72, 66, 176, g, 60, 0.1, 0.35); L.e.fillStyle = "#ffcf8c"; L.e.globalAlpha = 0.85; L.e.fillRect(x + 22 + i * 74, 72, 66, 176); L.e.globalAlpha = 1; }
      for (let i = 0; i < 16; i++) { L.x.fillStyle = `hsla(${L.r() * 360},35%,55%,.5)`; L.x.fillRect(x + 26 + L.r() * 190, 150 + L.r() * 70, 8 + L.r() * 18, 10 + L.r() * 22); }
      L.k(x + 8, 18, 240, 42, r, 225, 0.7); for (let i = 0; i < 12; i++) if (i % 2) { L.x.fillStyle = "rgba(255,255,255,.16)"; L.x.fillRect(x + 8 + i * 20, 18, 20, 42); }
      L.x.fillStyle = "rgba(0,0,0,.35)"; L.x.fillRect(x + 8, 60, 240, 12);
    }
    return L.bitir(3);
  },
  siva() { const L = new Levha(512, 512, "#f1ece2", 83); L.eskit(0.06); return L.bitir(1.5); },
  kesme() { const L = new Levha(512, 512, "#d6ccb8", 89); L.eskit(0.14); return L.bitir(1); },
  mermer() {
    const L = new Levha(1024, 1024, "#f1ede5", 97), x = L.x;
    for (let i = 0; i < 46; i++) { x.strokeStyle = `rgba(${120 + L.r() * 40},${122 + L.r() * 40},${132 + L.r() * 36},${0.06 + L.r() * 0.16})`; x.lineWidth = 0.6 + L.r() * 5; x.beginPath(); let X = L.r() * 1024, Y = L.r() * 1024; x.moveTo(X, Y); for (let j = 0; j < 9; j++) { X += (L.r() - 0.3) * 150; Y += (L.r() - 0.4) * 110; x.lineTo(X, Y); } x.stroke(); }
    L.eskit(0.05); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const X = i * 256 + (j % 2) * 128; L.k(X, j * 128, 2, 128, "rgba(90,84,74,.45)", 95); L.k(X, j * 128, 256, 2, "rgba(90,84,74,.45)", 95); }
    return L.bitir(1.6, { roughness: 0.55 });
  },
  kiremit() { const L = new Levha(512, 512, "#a9624a", 101); L.eskit(0.22); return L.bitir(1, { side: THREE.DoubleSide }); },
  kursun() {
    const L = new Levha(512, 512, "#8794a0", 103); L.eskit(0.24);
    for (let i = 0; i < 4; i++) { const x = i * 128; L.k(x, 0, 10, 512, "#98a5b0", 240, 0.5, 0.35); L.x.fillStyle = "rgba(20,26,34,.4)"; L.x.fillRect(x + 10, 0, 5, 512); for (let j = 0; j < 4; j++) L.k(x, j * 128 + (i % 2) * 64, 128, 4, "#6d7985", 170, 0.55, 0.3); }
    L.p.fillStyle = "rgba(0,140,90,.55)"; L.p.fillRect(0, 0, 512, 512);
    return L.bitir(2.2, { side: THREE.DoubleSide });
  },
  // İznik üslubunda çini pano
  cini() {
    const L = new Levha(512, 512, "#f4f6f3", 107), x = L.x, K = "#1c4590", F = "#1d8f94", M = "#c0402b";
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
      x.save(); x.translate(a * 256 + 128, b * 256 + 128);
      for (let i = 0; i < 8; i++) { x.save(); x.rotate((i * Math.PI) / 4); x.strokeStyle = F; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 26); x.bezierCurveTo(40, 50, -34, 78, 6, 116); x.stroke(); x.fillStyle = i % 2 ? K : M; x.beginPath(); x.moveTo(0, 58); x.bezierCurveTo(26, 70, 20, 98, 0, 112); x.bezierCurveTo(-20, 98, -26, 70, 0, 58); x.fill(); x.fillStyle = "#f4f6f3"; x.beginPath(); x.ellipse(0, 88, 5, 12, 0, 0, 7); x.fill(); x.restore(); }
      x.fillStyle = K; x.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 17 : 34, q = (i * Math.PI) / 8; x.lineTo(r * Math.cos(q), r * Math.sin(q)); } x.fill(); x.fillStyle = M; x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill(); x.restore();
      for (const [p, q] of [[0, 0], [256, 0], [0, 256], [256, 256]]) { x.fillStyle = K; x.beginPath(); x.arc(a * 256 + p, b * 256 + q, 30, 0, 7); x.fill(); x.fillStyle = "#f4f6f3"; x.beginPath(); x.arc(a * 256 + p, b * 256 + q, 17, 0, 7); x.fill(); x.fillStyle = F; x.beginPath(); x.arc(a * 256 + p, b * 256 + q, 9, 0, 7); x.fill(); }
    }
    for (let i = 0; i < 4; i++) { L.k(i * 128, 0, 2, 512, "rgba(60,70,80,.4)", 90); L.k(0, i * 128, 512, 2, "rgba(60,70,80,.4)", 90); }
    L.p.fillStyle = "rgb(0,46,0)"; L.p.fillRect(0, 0, 512, 512); return L.bitir(1.5);
  }
};
// Düzensiz taş örgüsü (Voronoi)
function tasOrgu(n, g, tohum, renkler, derz) {
  const r = rasgele(tohum), P = Array.from({ length: g * g }, (_, i) => [(i % g) + 0.15 + r() * 0.7, ((i / g) | 0) + 0.15 + r() * 0.7, renkler[(r() * renkler.length) | 0], 0.88 + r() * 0.2]), [c, x] = tuval(n), [yc, yx] = tuval(n), o = x.createImageData(n, n), q = yx.createImageData(n, n), gr = gurultu(n, tohum + 3);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = (i / n) * g, Y = (j / n) * g; let a = 9, b = 9, s = null; for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { const I = Math.floor(X) + di, J = Math.floor(Y) + dj, p = P[((J + g) % g) * g + ((I + g) % g)], d = Math.hypot(X - p[0] - (I - ((I + g) % g)), Y - p[1] - (J - ((J + g) % g))); if (d < a) { b = a; a = d; s = p; } else if (d < b) b = d; }
    const e = b - a, k = (j * n + i) * 4, t = Math.min(1, e / 0.12), v = (0.8 + gr[j * n + i] * 0.4) * s[3]; for (let z = 0; z < 3; z++) o.data[k + z] = derz[z] * (1 - t) + s[2][z] * v * t; o.data[k + 3] = 255; const h = 60 + 150 * Math.min(1, e / 0.22) + gr[j * n + i] * 40; q.data.set([h, h, h, 255], k);
  }
  x.putImageData(o, 0, 0); yx.putImageData(q, 0, 0); return [c, yc];
}
const duzMalzeme = (c, yc, puruz, guc, metal = 0, ek = {}) => new THREE.MeshStandardMaterial({ map: doku(c), normalMap: doku(normal(yc, guc), { renk: false }), roughness: puruz, metalness: metal, vertexColors: true, ...ek });
Object.assign(CEPHE, {
  lambri() { // yatay ahşap kaplama, 2 m
    const L = new Levha(1024, 1024, "#efece6", 211); for (let j = 0; j < 11; j++) { const y = (j * 1024) / 11, h = 1024 / 11, t = 228 + L.r() * 22, g = L.y.createLinearGradient(0, y, 0, y + h); L.k(0, y, 1024, h, `rgb(${t + 4},${t + 2},${t - 3})`, null, 0.72); g.addColorStop(0, "#8a8a8a"); g.addColorStop(0.9, "#e8e8e8"); g.addColorStop(1, "#303030"); L.y.fillStyle = g; L.y.fillRect(0, y, 1024, h); L.x.fillStyle = "rgba(25,22,18,.55)"; L.x.fillRect(0, y + h - 7, 1024, 7); L.x.fillStyle = "rgba(255,255,255,.2)"; L.x.fillRect(0, y, 1024, 3); for (let i = 0; i < 26; i++) { L.x.fillStyle = `rgba(70,58,44,${0.03 + L.r() * 0.07})`; L.x.fillRect(L.r() * 1024, y + L.r() * h, 120 + L.r() * 420, 1 + L.r() * 2); } const d = L.r() * 1024; L.x.fillStyle = "rgba(25,22,18,.4)"; L.x.fillRect(d, y, 3, h); }
    L.eskit(0.07); return L.bitir(2.6);
  },
  almasik() { // iki sıra tuğla, bir sıra taş, 2 m
    const L = new Levha(1024, 1024, "#c9bda9", 223), T = ["#c9bda9"], U = ["#a8573c", "#b5654a", "#9a4c35", "#b9705a", "#a35f48"]; let y = 0; while (y < 1020) { let x = -L.r() * 80; while (x < 1024) { const w = 110 + L.r() * 120; L.k(x + 5, y + 5, w - 9, 112, T[0], 165, 0.92); x += w; } y += 122; for (let k = 0; k < 2; k++) { x = -L.r() * 90; while (x < 1024) { L.k(x + 4, y + 7, 118, 26, U[(L.r() * 5) | 0], 170, 0.9); x += 126; } y += 41.5; } }
    L.eskit(0.16); return L.bitir(3);
  },
  tugla() { const L = new Levha(1024, 1024, "#b3a696", 227), U = ["#a2523a", "#b0624a", "#8f4632", "#b56c55", "#9c5a45", "#7f4231"]; for (let j = 0; j < 26; j++) for (let i = -1; i < 9; i++) L.k(i * 128 + (j % 2) * 64 + 4, (j * 1024) / 26 + 4, 120, 1024 / 26 - 7, U[(L.r() * 6) | 0], 160 + L.r() * 40, 0.92); L.eskit(0.15); return L.bitir(3); },
  tuglaA() { const L = new Levha(1024, 1024, "#bdb3a2", 229), U = ["#d3c5ae", "#dccfb9", "#c6b69c", "#d8c8ab", "#cbbda6", "#bcab90"]; for (let j = 0; j < 26; j++) for (let i = -1; i < 9; i++) L.k(i * 128 + (j % 2) * 64 + 4, (j * 1024) / 26 + 4, 120, 1024 / 26 - 7, U[(L.r() * 6) | 0], 160 + L.r() * 40, 0.92); L.eskit(0.15); return L.bitir(3); }, // açık renkli tuğla
  moloz() { const L = new Levha(256, 256, "#c4ab84", 229); L.eskit(0.12); return L.bitir(1); },
  serit() { // Diyarbakır işi: bir sıra kara bazalt, bir sıra açık taş, 2 m
    const L = new Levha(1024, 1024, "#5c5955", 231), K = ["#55534f", "#605d58", "#4c4a47"], A = ["#d3b9a0", "#dcc8b0", "#c7a78e", "#d8c4ae"]; for (let j = 0; j < 4; j++) { let x = -L.r() * 160; while (x < 1024) { const w = 170 + L.r() * 170, T = j % 2 ? A : K; L.k(x + 3, j * 256 + 3, w - 5, 251, T[(L.r() * T.length) | 0], 165 + L.r() * 25, 0.9); x += w; } } L.eskit(0.16); return L.bitir(2.4); },
  metal() { const L = new Levha(512, 512, "#e6e8e9", 233); for (let i = 0; i < 8; i++) { L.k(i * 64, 0, 9, 512, "#f6f7f7", 250, 0.45, 0.4); L.x.fillStyle = "rgba(20,24,28,.35)"; L.x.fillRect(i * 64 + 9, 0, 5, 512); } L.eskit(0.14); L.p.fillStyle = "rgb(0,130,90)"; L.p.fillRect(0, 0, 512, 512); return L.bitir(2.4, { side: THREE.DoubleSide }); },
  ahsapTavan() { const L = new Levha(512, 512, "#a8835a", 239); for (let i = 0; i < 10; i++) { const t = L.r() * 26; L.k(i * 51.2, 0, 48, 512, `rgb(${166 + t},${128 + t},${86 + t})`, 170, 0.75); L.x.fillStyle = "rgba(40,24,10,.6)"; L.x.fillRect(i * 51.2 + 48, 0, 4, 512); } return L.bitir(2, { side: THREE.DoubleSide }); },
  altinKusak() { // yazı taklidi yapılmadı; yalnızca kıvrık dal bezemesi
    const L = new Levha(1024, 256, "#1d3f38", 241), x = L.x; x.strokeStyle = "#dcb04c"; x.fillStyle = "#e6bf5e"; x.lineWidth = 7; for (const y of [14, 242]) { x.beginPath(); x.moveTo(0, y); x.lineTo(1024, y); x.stroke(); } x.lineWidth = 6; for (let i = 0; i < 8; i++) { const X = i * 128 + 64, s = i % 2 ? 1 : -1; x.beginPath(); x.moveTo(X - 64, 128); x.bezierCurveTo(X - 40, 128 - s * 100, X + 40, 128 - s * 100, X + 64, 128); x.stroke(); x.beginPath(); x.arc(X, 128 - s * 22, 26, 0, 5); x.stroke(); for (let k = 0; k < 5; k++) { const a = k * 1.256; x.beginPath(); x.ellipse(X + 15 * Math.cos(a), 128 + s * 48 + 15 * Math.sin(a), 12, 7, a, 0, 7); x.fill(); } } L.k(0, 0, 0, 0, null, null, null); L.p.fillStyle = "rgb(0,90,120)"; L.p.fillRect(0, 0, 1024, 256); return L.bitir(1);
  },
  ciniDuvar() { // devşirme çinilerden pano pano örülmüş yüzey, 6 m
    const n = 1536, [c, x] = tuval(n), r = rasgele(251), K = "#1b3f8f", K2 = "#2f62b8", F = "#1f9296", M = "#bf3b28", Z = "#eef3f2", Y = "#2f7d58"; x.fillStyle = Z; x.fillRect(0, 0, n, n);
    const cicek = (X, Y0, s, a, b) => { x.save(); x.translate(X, Y0); for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); x.fillStyle = i % 2 ? a : b; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(s * 0.42, -s * 0.3, s * 0.3, -s * 0.85, 0, -s); x.bezierCurveTo(-s * 0.3, -s * 0.85, -s * 0.42, -s * 0.3, 0, 0); x.fill(); } x.fillStyle = Z; x.beginPath(); x.arc(0, 0, s * 0.24, 0, 7); x.fill(); x.fillStyle = a; x.beginPath(); x.arc(0, 0, s * 0.13, 0, 7); x.fill(); x.restore(); };
    const lale = (X, Y0, s, a) => { x.save(); x.translate(X, Y0); x.rotate(a); x.strokeStyle = Y; x.lineWidth = s * 0.09; x.beginPath(); x.moveTo(0, s); x.quadraticCurveTo(s * 0.3, s * 0.3, 0, 0); x.stroke(); x.fillStyle = M; x.beginPath(); x.moveTo(0, -s); x.bezierCurveTo(s * 0.55, -s * 0.4, s * 0.3, s * 0.1, 0, s * 0.1); x.bezierCurveTo(-s * 0.3, s * 0.1, -s * 0.55, -s * 0.4, 0, -s); x.fill(); x.restore(); };
    const desen = [(X, Y0, s) => { x.fillStyle = Z; x.fillRect(X, Y0, s, s); cicek(X + s / 2, Y0 + s / 2, s * 0.4, K, F); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { x.fillStyle = K2; x.beginPath(); x.arc(X + a * s, Y0 + b * s, s * 0.17, a * 1.57 + b * (a ? 1.57 : -1.57), a * 1.57 + b * (a ? 1.57 : -1.57) + 1.6); x.lineTo(X + a * s, Y0 + b * s); x.fill(); } }, (X, Y0, s) => { x.fillStyle = "#dfe9ee"; x.fillRect(X, Y0, s, s); x.strokeStyle = K; x.lineWidth = s * 0.05; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(X + s / 2, Y0 + s / 2, s * (0.14 + i * 0.12), i * 1.4, i * 1.4 + 4.3); x.stroke(); } cicek(X + s / 2, Y0 + s / 2, s * 0.17, M, K2); }, (X, Y0, s) => { x.fillStyle = Z; x.fillRect(X, Y0, s, s); lale(X + s * 0.3, Y0 + s * 0.45, s * 0.26, -0.35); lale(X + s * 0.72, Y0 + s * 0.55, s * 0.26, 0.4); cicek(X + s * 0.52, Y0 + s * 0.2, s * 0.14, K, F); }, (X, Y0, s) => { x.fillStyle = K; x.fillRect(X, Y0, s, s); cicek(X + s / 2, Y0 + s / 2, s * 0.43, Z, F); cicek(X + s / 2, Y0 + s / 2, s * 0.2, M, Z); }];
    const pano = [[0, 0, 5, 7, 0], [5, 0, 4, 7, 1], [9, 0, 5, 7, 2], [14, 0, 4, 7, 3], [0, 7, 4, 6, 2], [4, 7, 5, 6, 0], [9, 7, 4, 6, 1], [13, 7, 5, 6, 0], [0, 13, 18, 5, 1]], s = n / 18; for (const [a, b, w, h, d] of pano) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) desen[d](a * s + i * s, b * s + j * s, s); x.strokeStyle = K; x.lineWidth = s * 0.24; x.strokeRect(a * s + s * 0.12, b * s + s * 0.12, w * s - s * 0.24, h * s - s * 0.24); x.strokeStyle = F; x.lineWidth = s * 0.08; x.strokeRect(a * s + s * 0.3, b * s + s * 0.3, w * s - s * 0.6, h * s - s * 0.6); }
    x.fillStyle = "rgba(60,70,80,.28)"; for (let i = 0; i < 18; i++) { x.fillRect(i * s, 0, 2, n); x.fillRect(0, i * s, n, 2); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(90,80,60,${r() * 0.07})`; x.fillRect(r() * n, r() * n, 20 + r() * 90, 20 + r() * 90); } return new THREE.MeshStandardMaterial({ map: doku(c, { aniso: 16 }), roughness: 0.2, metalness: 0, vertexColors: true });
  }
});
const hazir = {}; unutulacak(() => { for (const k in hazir) delete hazir[k]; sirada.length = 0; });
// Her kaplamaya hangi fotoğraf, hangi ölçüyle işlenecek
const K12 = [12, 12.2], FOTO = {
  apartman: ["siva", { uv: K12, guc: 0.6, kabart: 0.7, doy: 0.4 }], konak: ["siva", { uv: K12, guc: 0.6, kabart: 0.6, doy: 0.3 }], kamu: ["siva", { uv: K12, guc: 0.9, kabart: 0.7, doy: 0.5 }], modern: ["puruzlu", { uv: K12, guc: 0.55, kabart: 0.4, doy: 0.2 }], dukkan: ["puruzlu", { uv: [12, 3.2], guc: 0.6, kabart: 0.4, doy: 0.3 }], ahsap: ["ahsap", { uv: K12, guc: 0.45, kabart: 0.35, doy: 0.2, cevir: true }], tas: ["puruzlu", { uv: K12, guc: 0.9, kabart: 0.9, doy: 0.5 }],
  cami: ["tas", { uv: [12, 10.4], guc: 1, kabart: 1.1, doy: 0.55 }], kesme: ["tas", { uv: [4, 4], guc: 1, kabart: 1.1, doy: 0.35 }], siva: ["siva", { uv: [4, 4], guc: 0.75, kabart: 0.4, doy: 0.4 }], mermer: ["puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.3, doy: 0.25, dik: false }],
  kiremit: ["kiremit", { uv: [2.4, 2.4], guc: 1, kabart: 1.5, doy: 0.75, dik: false }], moloz: ["moloz", { uv: [3, 3], guc: 1, kabart: 1.6, doy: 0.9 }], tugla: ["puruzlu", { uv: [2, 2], guc: 0.8, kabart: 0.7, doy: 0.4 }], tuglaA: ["puruzlu", { uv: [2, 2], guc: 0.8, kabart: 0.7, doy: 0.4 }], serit: ["puruzlu", { uv: [2, 2], guc: 0.8, kabart: 0.6, doy: 0.4 }], almasik: ["moloz", { uv: [2, 2], guc: 0.95, kabart: 1.3, doy: 0.7 }], lambri: ["ahsap", { uv: [2, 2], guc: 0.4, kabart: 0.35, doy: 0.2, cevir: true, dik: false }], ahsapTavan: ["ahsap", { uv: [2, 2], guc: 0.8, kabart: 0.6, doy: 0.6, dik: false }]
};
// Pencereler ve sövelere gerçek derinlik: bakış ışını yükseklik haritasında yürür, güneşin gölgesi de oyuğa düşer
const DERIN = { apartman: [12, 12.4, 0.24], ahsap: [12, 12.4, 0.13], konak: [12, 12.4, 0.16], tas: [12, 12.4, 0.3], modern: [12, 12.4, 0.2], kamu: [12, 12.4, 0.26], cami: [12, 12.4, 0.36], dukkan: [12, 3.1, 0.22] }; let derinlikVar = false;
export const derinligiAc = (v) => (derinlikVar = v);
function oy(m, [bx, by, dr]) {
  const eski = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (h, g) => {
    eski?.call(m, h, g); let f = h.fragmentShader; h.uniforms.uOy = { value: new THREE.Vector3(1 / bx, 1 / by, dr) };
    f = f.replace("#include <uv_pars_fragment>", "#include <uv_pars_fragment>\nvec2 hamUv(){ return vMapUv; } uniform vec3 uOy; vec2 gUv,gX,gY; float gGol,gDer;\n#define vMapUv gUv\n#define vNormalMapUv gUv\n#define vRoughnessMapUv gUv\n#define vMetalnessMapUv gUv\n#define vEmissiveMapUv gUv");
    f = f.replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
      gUv=hamUv(); gX=dFdx(gUv); gY=dFdy(gUv); gGol=1.; gDer=0.;
      { float uz=length(vViewPosition), D=uOy.z*(1.-smoothstep(70.,150.,uz)); if(D>.004){
        vec3 p=-vViewPosition, N=normalize(vNormal), a=dFdx(p), b=dFdy(p), bp=cross(b,N), ap=cross(N,a), T=normalize(bp*gX.x+ap*gY.x), B=normalize(bp*gX.y+ap*gY.y), V=p/uz;
        float vn=max(-dot(V,N),.16); vec2 ad=vec2(dot(V,T),dot(V,B))/vn*D*uOy.xy, u0=gUv; const float n=14.; float t=0.,y=0.,ot=0.,oy_=0.;
        for(float i=0.;i<n;i++){ y=clamp((.5-textureGrad(roughnessMap,u0+ad*t,gX,gY).r)*3.7,0.,1.); if(y<=t) break; ot=t; oy_=y; t+=1./n; }
        float k=t>0.?clamp((oy_-ot)/max((oy_-ot)+(t-y),1e-4),0.,1.):0.; t=mix(ot,t,k); gUv=u0+ad*t; gDer=t;
        #if NUM_DIR_LIGHTS > 0
        vec3 L=directionalLights[0].direction; float ln=dot(L,N); if(t>.06&&ln>.02){ vec2 g=vec2(dot(L,T),dot(L,B))/max(ln,.12)*D*uOy.xy; float e=0.; for(float i=1.;i<=7.;i++){ float s=t*(1.-i/7.5); e=max(e,s-clamp((.5-textureGrad(roughnessMap,gUv+g*(t-s),gX,gY).r)*3.7,0.,1.)); } gGol=1.-smoothstep(.02,.16,e); }
        #endif
      } }`);
    f = f.replace("#include <map_fragment>", THREE.ShaderChunk.map_fragment + "\ndiffuseColor.rgb*=1.-gDer*.22;").replace("#include <roughnessmap_fragment>", THREE.ShaderChunk.roughnessmap_fragment).replace("#include <metalnessmap_fragment>", THREE.ShaderChunk.metalnessmap_fragment).replace("#include <emissivemap_fragment>", THREE.ShaderChunk.emissivemap_fragment).replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps);
    f = f.replace(/texture2D\(\s*(map|normalMap|roughnessMap|metalnessMap|emissiveMap)\s*,\s*(\w+)\s*\)/g, "textureGrad($1,$2,gX,gY)");
    f = f.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );", "getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gGol;"));
    h.fragmentShader = f;
  };
  m.customProgramCacheKey = () => (key ? key.call(m) : "") + "oy"; return m;
}
export const cephe = (ad) => { if (!hazir[ad]) { hazir[ad] = CEPHE[ad](); if (FOTO[ad]) isle(hazir[ad], ...FOTO[ad]); if (derinlikVar && DERIN[ad]) oy(hazir[ad], DERIN[ad]); } return hazir[ad]; };
export const cepheVar = (ad) => ad in CEPHE;
export const hazirCepheler = () => Object.entries(hazir);

/* Zemin desenleri: [tuval, metre] */
export function zeminDesenleri() {
  const D = {}, yap = (ad, m, n, taban, tohum, ek, kontrast = 26) => {
    const [c, x] = tuval(n), g = gurultu(n, tohum, [[4, 0.5], [16, 0.6], [64, 0.7], [128, 0.6]]), o = x.createImageData(n, n);
    for (let i = 0; i < n * n; i++) { const v = (g[i] - 0.5) * 2 * kontrast; const k = i * 4; o.data[k] = taban[0] + v; o.data[k + 1] = taban[1] + v; o.data[k + 2] = taban[2] + v * 0.85; o.data[k + 3] = 255; }
    x.putImageData(o, 0, 0); ek?.(x, n, rasgele(tohum + 1)); D[ad] = [c, m];
  };
  yap("asfalt", 9, 512, [116, 112, 106], 1, (x, n, r) => { for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(50,50,54,${0.12 + r() * 0.16})`; x.fillRect(r() * n * 0.7, r() * n * 0.7, 40 + r() * 140, 30 + r() * 90); } }, 20);
  yap("zemin", 11, 512, [172, 163, 146], 2, null, 24);
  yap("cim", 13, 512, [92, 106, 58], 3, (x, n, r) => { for (let i = 0; i < 5200; i++) { x.strokeStyle = `hsla(${70 + r() * 32},${30 + r() * 20}%,${26 + r() * 26}%,.5)`; const X = r() * n, Y = r() * n; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 5, Y - 4 - r() * 5); x.stroke(); } }, 40);
  yap("toprak", 12, 512, [112, 116, 74], 4, (x, n, r) => { for (let i = 0; i < 3200; i++) { x.fillStyle = `hsla(${44 + r() * 46},28%,${24 + r() * 30}%,.45)`; x.fillRect(r() * n, r() * n, 2 + r() * 4, 1 + r() * 3); } }, 40);
  yap("kaldirim", 3.2, 256, [168, 163, 154], 5, null, 14);
  yap("tasDoseme", 3, 256, [142, 136, 127], 6, null, 12);
  yap("saha", 8, 256, [72, 122, 74], 7, null, 12);
  yap("mermerZ", 6, 512, [214, 210, 202], 8, (x, n, r) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { const X = i * 128 + (j % 2) * 64, Y = j * 85.3; x.fillStyle = `rgba(${r() < 0.5 ? "255,253,248" : "92,88,84"},${r() * 0.2})`; for (const q of [X, X - n]) x.fillRect(q, Y, 128, 85.3); x.strokeStyle = "rgba(96,90,82,.5)"; x.lineWidth = 1.6; for (const q of [X, X - n]) x.strokeRect(q, Y, 128, 85.3); } }, 12);
  yap("andezitZ", 4.8, 512, [150, 148, 146], 12, (x, n, r) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { const w = n / 6, X = i * w + (j % 2) * w * 0.5, Y = j * 64; x.fillStyle = `rgba(${r() < 0.5 ? "235,232,226" : "50,50,54"},${r() * 0.2})`; for (const q of [X, X - n]) x.fillRect(q, Y, w, 64); x.strokeStyle = "rgba(60,58,56,.55)"; x.lineWidth = 1.5; for (const q of [X, X - n]) x.strokeRect(q, Y, w, 64); } }, 14);
  yap("tuglaZ", 2.4, 256, [168, 98, 74], 10, (x, n, r) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "230,160,130" : "70,30,20"},${r() * 0.25})`; x.fillRect(i * 32, j * 32, 32, 32); x.strokeStyle = "rgba(90,66,52,.7)"; x.lineWidth = 2; x.strokeRect(i * 32, j * 32, 32, 32); } }, 14);
  yap("yaprakYer", 5, 512, [104, 88, 62], 11, (x, n, r) => { const R = ["#8a6a3a", "#6e5230", "#a3803f", "#7c4f2b", "#5c4a30", "#93743f", "#6f7340"]; for (let i = 0; i < 2600; i++) { x.save(); x.translate(r() * n, r() * n); x.rotate(r() * 6.28); x.globalAlpha = 0.8; x.fillStyle = R[(r() * R.length) | 0]; x.beginPath(); x.ellipse(0, 0, 3 + r() * 6, 1.6 + r() * 3, 0, 0, 7); x.fill(); x.restore(); } }, 22);
  D.molozZ = [tasOrgu(512, 8, 261, [[128, 122, 116], [98, 95, 94], [168, 160, 148], [142, 128, 110], [186, 180, 170], [112, 104, 98]], [120, 112, 100])[0], 3.4];
  return D;
}

/* Su yüzeyi için dikişsiz dalga normalleri */
export function dalga() {
  const n = 256, g = gurultu(n, 55, [[6, 1], [12, 0.7], [24, 0.45], [48, 0.2]]), [c, x] = tuval(n), o = x.createImageData(n, n);
  for (let i = 0; i < n * n; i++) { const v = (1 - Math.abs(g[i] * 2 - 1)) * 255; const k = i * 4; o.data[k] = o.data[k + 1] = o.data[k + 2] = v; o.data[k + 3] = 255; }
  x.putImageData(o, 0, 0); return doku(normal(c, 5), { renk: false });
}
export function ayrinti() {
  const n = 512, g = gurultu(n, 91, [[8, 0.5], [32, 0.7], [128, 1], [256, 0.9]]), [c, x] = tuval(n), o = x.createImageData(n, n);
  for (let i = 0; i < n * n; i++) { const v = 128 + (g[i] - 0.5) * 330; const k = i * 4; o.data[k] = o.data[k + 1] = o.data[k + 2] = v; o.data[k + 3] = 255; }
  x.putImageData(o, 0, 0); return doku(c, { renk: false });
}
