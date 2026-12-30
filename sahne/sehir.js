// Gerçek şehir verisinden bina, cami, türbe ve zemin üretir.
// Yerel düzlem: x doğu, y kuzey (metre), türbe (0,0). Three.js karşılığı: (x, yükseklik, -y)
import { sokakEsya, tabela } from "./sokak-esya.js";
import * as THREE from "three";
import { rasgele, zeminDesenleri, tuval } from "./dokular.js";
import { asilAl } from "./asil.js";
import { simgeAl, simgeDolu } from "./simge.js";
import { iklim, iklimAdi } from "./arazi.js";
import { turSec, igneli } from "./bitki-tur.js";

export const R = 480;            // ayrıntılı alanın yarısı
const G = R * 2;                 // 1 m'lik ızgara
const renk = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const sinir = (v, a, b) => Math.min(b, Math.max(a, v));
const yumusak = (a, b, x) => { const t = sinir((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const BEYAZ = [1, 1, 1];

/* ---------- Geometri yığını ---------- */
const KONAK = /Göynük|Mudurnu|Taraklı|Safranbolu|Beypazarı|Osmaneli|İskilip/;
export class Yigin {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  v(x, y, h, n, u, v, c, k = 1) { this.p.push(x, h, -y); this.n.push(n[0], n[1], n[2]); this.u.push(u, v); this.c.push(c[0] * k, c[1] * k, c[2] * k); return this.p.length / 3 - 1; }
  // a,b,c,d: [x,y,h] saat yönünün tersine; uv: 4 çift; koyu: alt kenarın gölgesi
  dort(a, b, c, d, uv, r = BEYAZ, koyu = 1) {
    const e = [b[0] - a[0], b[2] - a[2], -(b[1] - a[1])], f = [d[0] - a[0], d[2] - a[2], -(d[1] - a[1])];
    if (Math.abs(f[0]) + Math.abs(f[1]) + Math.abs(f[2]) < 1e-6) { f[0] = c[0] - a[0]; f[1] = c[2] - a[2]; f[2] = -(c[1] - a[1]); }
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; let l = Math.hypot(...n);
    if (l < 1e-10) { // ilk iki nokta çakışık: yön köşegenlerden (sıfır yön ekranda kırıntı yapar)
      const g = [c[0] - a[0], c[2] - a[2], a[1] - c[1]], k = [d[0] - b[0], d[2] - b[2], b[1] - d[1]]; n = [g[1] * k[2] - g[2] * k[1], g[2] * k[0] - g[0] * k[2], g[0] * k[1] - g[1] * k[0]]; l = Math.hypot(...n); if (l < 1e-12) { n = [0, 1, 0]; l = 1; }
    }
    n = n.map((x) => x / l);
    const i = this.v(...a, n, uv[0], uv[1], r, koyu); this.v(...b, n, uv[2], uv[3], r, koyu); this.v(...c, n, uv[4], uv[5], r); this.v(...d, n, uv[6], uv[7], r);
    this.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  duz(p, ic, h, r = BEYAZ, m = 4) { // yatay kapak
    const V = (q) => q.map(([x, y]) => new THREE.Vector2(x, y)), d = V(p), D = (ic || []).map(V), t = THREE.ShapeUtils.triangulateShape(d, D), h0 = this.p.length / 3;
    for (const q of [d, ...D]) for (const { x, y } of q) this.v(x, y, h, [0, 1, 0], x / m, y / m, r);
    for (const [a, b, c] of t) { const q = [d, ...D].flat(), A = q[a], B = q[b], C = q[c]; (B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y) > 0 ? this.i.push(h0 + a, h0 + b, h0 + c) : this.i.push(h0 + a, h0 + c, h0 + b); }
  }
  geo(g, m, r = BEYAZ, uvK = 0.25) { // hazır THREE geometrisi ekle (dünya matrisiyle)
    const q = g.index ? g.toNonIndexed() : g, P = q.attributes.position, N = q.attributes.normal, U = q.attributes.uv, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m), b = this.p.length / 3;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.u.push(U ? U.getX(i) * uvK : 0, U ? U.getY(i) * uvK : 0); this.c.push(...r); this.i.push(b + i); }
  }
  kur() {
    const g = new THREE.BufferGeometry();
    for (const [a, d, n] of [["position", this.p, 3], ["normal", this.n, 3], ["uv", this.u, 2], ["color", this.c, 3]]) g.setAttribute(a, new THREE.BufferAttribute(new Float32Array(d), n));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(this.i), 1)); return g;
  }
}

/* ---------- Çokgen yardımcıları ---------- */
const ikili = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; };
const alan = (p) => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
const orta = (p) => { let x = 0, y = 0, s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const k = p[j][0] * p[i][1] - p[i][0] * p[j][1]; s += k; x += (p[j][0] + p[i][0]) * k; y += (p[j][1] + p[i][1]) * k; } return Math.abs(s) < 1e-6 ? p[0] : [x / (3 * s), y / (3 * s)]; };
const icinde = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
function temizle(p) { // tekrar eden ve doğru üstündeki noktaları at, yönü düzelt
  let q = p.filter((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.25; });
  q = q.filter((b, i) => { const a = q[(i + q.length - 1) % q.length], c = q[(i + 1) % q.length], k = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); return Math.abs(k) > 0.035 * Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.hypot(c[0] - b[0], c[1] - b[1]); });
  if (q.length < 3) return null; return alan(q) < 0 ? q.reverse() : q;
}
function ofset(p, d) {
  return p.map((b, i) => {
    const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], L1 = Math.hypot(b[0] - a[0], b[1] - a[1]), L2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const n1 = [(b[1] - a[1]) / L1, -(b[0] - a[0]) / L1], n2 = [(c[1] - b[1]) / L2, -(c[0] - b[0]) / L2], k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [b[0] + ((n1[0] + n2[0]) / k) * d, b[1] + ((n1[1] + n2[1]) / k) * d];
  });
}
function kutuBul(p) { // en küçük çevreleyen dikdörtgen
  let en = null;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of p) { const x = q[0] * u[0] + q[1] * u[1], y = -q[0] * u[1] + q[1] * u[0]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const A = (x1 - x0) * (y1 - y0); if (!en || A < en.A - 0.01) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; en = { A, u, L: x1 - x0, W: y1 - y0, m: [mx * u[0] - my * u[1], mx * u[1] + my * u[0]] }; }
  }
  if (en.L < en.W) { en.u = [-en.u[1], en.u[0]]; [en.L, en.W] = [en.W, en.L]; }
  return en;
}
const dik = (u) => [-u[1], u[0]];
const kose = (m, u, L, W) => { const v = dik(u); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [m[0] + (u[0] * a * L) / 2 + (v[0] * b * W) / 2, m[1] + (u[1] * a * L) / 2 + (v[1] * b * W) / 2]); };
const cokgen = (m, r, n, faz = 0) => Array.from({ length: n }, (_, i) => { const a = faz + (i / n) * 2 * Math.PI; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]; });

const CATI = ["#e9e4de", "#cdd2cc", "#b9c4be", "#f2e6da", "#a9b9b4", "#d6d8d0", "#c3b8ae", "#9fb0ab", "#8a8078", "#b4d0cc"]; // eskimiş kiremit tonları
const YOL = { motorway: 11, trunk: 10, primary: 9, secondary: 8, tertiary: 7, primary_link: 6, secondary_link: 5.5, tertiary_link: 5, trunk_link: 6, residential: 5.6, unclassified: 5.4, living_street: 4.6, service: 3.6, busway: 6, pedestrian: 5, footway: 2.1, steps: 2.4, path: 1.4, track: 2.8, cycleway: 1.8 };
const ARABA_YOLU = /motorway|trunk|primary|secondary|tertiary|residential|unclassified|living|service|busway/;

let DESEN; // zemin desenleri türbeden türbeye değişmez
const SUR_ADI = /(^|\s)Surlar[ıi]?$/; // haritada tek parça bina olarak duran tarihî surlar
export class Sehir {
  constructor(v, t, { cep = 0, hafif = false } = {}) { // cep/hafif modellerden önce bilinmeli: elle modeller kurulurken okur
    this.cep = cep; this.hafif = hafif;
    [this.v, this.simge] = simgeAl(v, t); this.t = t; this.y = {}; let s = 7; for (const c of t.id) s = (s * 31 + c.charCodeAt(0)) | 0; this.r = rasgele(s);
    this.h0 = this.ham(0, 0); this.ekAgac = []; this.lambaNok = []; this.merkez = [0, 0];
    this.bh = new Float32Array(G * G); this.yer = new Uint8Array(G * G); // yer: 1 yol, 2 kaldırım, 3 mezarlık, 4 orman, 5 çim, 6 saha/otopark
    this.denizAyikla(); simgeDolu(this); this.hazirla();
  }
  b(ad) { return (this.y[ad] ||= new Yigin()); }
  sec(a) { return a[(this.r() * a.length) | 0]; }

  /* ---- Arazi ---- */
  ham(x, y) {
    const { n, adim, yari, h } = this.v.arazi, gx = sinir((x + yari) / adim, 1, n - 2.001), gy = sinir((y + yari) / adim, 1, n - 2.001), i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j;
    const k = (a, b, c, d, t) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    const s = (q) => k(h[q * n + i - 1], h[q * n + i], h[q * n + i + 1], h[q * n + i + 2], fx);
    return Math.max(1.1, k(s(j - 1), s(j), s(j + 1), s(j + 2), fy) / 10);
  }
  h(x, y) { if (this.asil?.yer) return this.asil.yer(x, y, this.ham(x, y)); const d = Math.hypot(x, y), [a, b] = this.asil?.duz || [13, 34]; return d > b ? this.ham(x, y) : this.h0 + (this.ham(x, y) - this.h0) * yumusak(a, b, d); }

  doldur(p, f) {
    let a = 1e9, b = -1e9; for (const q of p) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); }
    for (let j = Math.max(0, Math.ceil(a + R - 0.5)); j < Math.min(G, b + R - 0.5); j++) {
      const y = j - R + 0.5, x = []; for (let i = 0, k = p.length - 1; i < p.length; k = i++) if (p[i][1] > y !== p[k][1] > y) x.push(((p[k][0] - p[i][0]) * (y - p[i][1])) / (p[k][1] - p[i][1]) + p[i][0]);
      x.sort((m, n) => m - n); for (let i = 0; i + 1 < x.length; i += 2) for (let q = Math.max(0, Math.ceil(x[i] + R - 0.5)); q < Math.min(G, x[i + 1] + R - 0.5); q++) f(j * G + q);
    }
  }
  gi(x, y) { const i = Math.floor(x + R), j = Math.floor(y + R); return i < 0 || j < 0 || i >= G || j >= G ? -1 : j * G + i; }
  bina(x, y) { const i = this.gi(x, y); return i < 0 ? 0 : this.bh[i]; }
  yerde(x, y) { const i = this.gi(x, y); return i < 0 ? 0 : this.yer[i]; }

  hazirla() {
    const v = this.v, t = this.t;
    this.alanlar = v.alan.map(([c, p]) => [c, temizle(ikili(p))]).filter((a) => a[1]);
    for (const [c, p] of this.alanlar) { const k = { mezarlik: 3, orman: 4, cim: 5, saha: 6, otopark: 6 }[c]; if (k) this.doldur(p, (i) => (this.yer[i] = k)); }
    this.yollar = v.yol.filter((y) => YOL[y[0]] && !y[4]).map((y) => ({ tur: y[0], en: y[1] > 1 && y[1] < 16 ? y[1] : YOL[y[0]], tas: y[2], p: ikili(y[3]), alan: y[6], kopru: y[5] }));
    for (const y of this.yollar) {
      if (y.alan) { this.doldur(y.p, (i) => (this.yer[i] = 2)); continue; }
      const e = y.en / 2, kal = ARABA_YOLU.test(y.tur) && y.tur !== "service" ? e + 1.7 : e;
      for (let i = 1; i < y.p.length; i++) { const [a, b] = [y.p[i - 1], y.p[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d <= L; d += 0.8) { const X = a[0] + ((b[0] - a[0]) * d) / (L || 1), Y = a[1] + ((b[1] - a[1]) * d) / (L || 1); for (let m = -kal; m <= kal; m += 0.9) for (let n = -kal; n <= kal; n += 0.9) { const r = Math.hypot(m, n); if (r > kal) continue; const q = this.gi(X + m, Y + n); if (q >= 0) { if (r <= e) this.yer[q] = 1; else if (this.yer[q] !== 1) this.yer[q] = 2; } } } }
    }
    this.binalar = [];
    for (const b of v.bina) {
      const p = temizle(ikili(b.p)); if (!p || b.tur === "roof" || b.tur === "construction" || b.tur === "train_station") continue;
      const A = alan(p); if (A < 7) continue;
      const m = orta(p); if (Math.max(Math.abs(m[0]), Math.abs(m[1])) > R - 8) continue;
      this.binalar.push({ ...b, ...(b.tur === "mausoleum" && A > 500 ? { tur: "cami", h: 8.5 } : {}), p, ic: b.ic?.map((q) => temizle(ikili(q))).filter(Boolean).map((q) => q.reverse()), A, m, k: kutuBul(p), d: Math.hypot(...m) });
    }
    // Aslına göre modellenen türbeler: genel modelin yerini kendi yapıları alır
    this.levhalar = []; const as = (this.asil = asilAl(this, t)); if (as) {
      // Tamamlayıcı haritadan gelen binalar elle kurulan yapıların, avlunun ve ziyaret yolunun üstüne binmesin
      { const B = [...as.dolu, ...as.alan.map((q) => q[1])].filter((p) => p.length > 2), nok = [[as.yuru[0], as.yuru[1]], [as.yuru[2], as.yuru[3]], ...(as.ziyaret ? as.ziyaret().flatMap((d) => d.yol.map((q) => [q[0], q[1]])) : [])], O = (p) => { const r = []; p.forEach((q, i) => { const e = p[(i + 1) % p.length], n = Math.max(1, Math.ceil(Math.hypot(e[0] - q[0], e[1] - q[1]) / 2)); for (let k = 0; k < n; k++) r.push([q[0] + ((e[0] - q[0]) * k) / n, q[1] + ((e[1] - q[1]) * k) / n]); }); return r; };
        this.binalar = this.binalar.filter((b) => { if (!b.ek || b.d > 90 || as.cepheler?.some((q) => icinde(b.p, ...q))) return true; const o = [b.m, ...O(b.p)]; return !nok.some((q) => icinde(b.p, ...q) || o.some((e) => Math.hypot(e[0] - q[0], e[1] - q[1]) < 1.5)) && !B.some((p) => o.some((q) => icinde(p, ...q)) || O(p).some((q) => icinde(b.p, ...q))); }); }
      const cik = this.binalar.filter((b) => as.sil(b)); as.bina = cik.sort((a, b) => b.A - a.A)[0]; if (as.hepsi) as.dolu.push(...cik.map((b) => b.p)); this.binalar = this.binalar.filter((b) => !cik.includes(b)); for (const [k, p] of as.alan) this.doldur(p, (i) => (this.yer[i] = k === "mezarlik" ? 3 : k === "cim" ? 5 : 2)); this.merkez = as.merkez;
      // Haritada türbenin üstünü kaplayan sınır ya da isimsiz yapı: kendi başına duran türbe çatının altında kalmasın (cami ve tarihî yapı korunur)
      if (as.d && as.d.tip !== "cephe") this.binalar = this.binalar.filter((b) => /^(cami|tarihi)$/.test(b.tur || "") || b.A < 60 || !icinde(b.p, ...as.merkez)); }
    // Türbenin kendi yapısı: temsilî modelimiz onun ölçüsüne oturur
    const aday = !as && this.binalar.filter((b) => !b.parca && b.d < 14 && (b.tur === "turbe" || (t.model === "mescid" && icinde(b.p, 0, 0)))).sort((a, b) => a.d - b.d)[0];
    if (aday && t.model !== "acik" && t.model !== "uzun") { this.taban = aday; this.binalar = this.binalar.filter((b) => b !== aday); }
    // Cami avlusu ile harimi ayır
    for (const c of this.binalar) if (c.tur === "cami" && !c.parca) { const ic = this.binalar.filter((b) => b.parca && b !== c && icinde(c.p, ...b.m)); if (ic.filter((b) => b.cati === "dome").length > 2) { // haritada gerçek üç boyutlu parçaları olan büyük camiler
        c.parcalar = ic.filter((b) => !(b.A < 62 && b.h > 26)); c.harim = 1; for (const b of ic) b.atla = 1; const mn = []; for (const b of ic.filter((b) => b.A < 62 && b.h > 26).sort((a, b) => b.h - a.h)) if (!mn.some((q) => Math.hypot(q.m[0] - b.m[0], q.m[1] - b.m[1]) < 5)) { mn.push(b); b.atla = 0; b.tur = "minare"; b.h = Math.min(b.h, 76); } c.minareli = mn.length; continue; }
      const harim = ic.filter((b) => !b.alt && b.A > 120).sort((a, b) => b.A - a.A)[0]; if (harim) { c.avlu = harim; harim.tur = "cami"; harim.harim = 1; harim.parca = 0; for (const b of ic) if (b !== harim && b.alt > 12) b.atla = 1; } }
    this.binalar = this.binalar.filter((b) => !b.atla);
    for (const b of this.binalar) { b.yuk = this.yukseklik(b); this.doldur(b.p, (i) => (this.bh[i] = Math.max(this.bh[i], b.yuk + 2))); }
    this.yamaKur();
    if (as) { for (const p of as.dolu) this.doldur(p, (i) => (this.bh[i] = 9)); this.yari = as.yari; const l = Math.hypot(...as.on); this.on = as.on.map((q) => q / l); this.kh = this.h(...this.merkez); this.tepe = this.kh + as.tepe; } else this.kahramanYeri();
  }

  yamaKur() {
    const r = rasgele(61), m = this.merkez, kirsal = this.t.kirsal || this.t.id === "kirklar-sultan" || this.t.id === "hz-yusa", Y = (this.yamalar = []), uzak = (x, y, q) => Math.hypot(x - m[0], y - m[1]) > q;
    for (const b of this.binalar) { if (b.minare || b.A > 6000) continue; const v = r(), k = kirsal ? (v < 0.55 ? "zemin" : v < 0.8 ? "kaldirim" : "toprak") : v < 0.34 ? "kaldirim" : v < 0.5 ? "tasDoseme" : v < 0.68 ? "asfalt" : v < 0.8 ? "cim" : "zemin", p = ofset(b.p, 1.6 + r() * 2.6); if (alan(p) > b.A) Y.push([k, p, 0.85]); }
    const leke = (x, y, q, k, a) => { const n = 22, f = r() * 6, e = 0.6 + r() * 0.5, d = r() * 3, L = (z) => Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832, w = q * z * (1 + 0.24 * Math.sin(t * 3 + f) + 0.16 * Math.sin(t * 5 + f * 2)), X = Math.cos(t) * w, V = Math.sin(t) * w * e; return [x + X * Math.cos(d) - V * Math.sin(d), y + X * Math.sin(d) + V * Math.cos(d)]; }); for (const z of [1.34, 1.22, 1.11, 1, 0.88]) Y.push([k, L(z), a * 0.33]); if (k === "cim") this.doldur(L(0.98), (i) => { if (!this.yer[i]) this.yer[i] = 5; }); };
    for (let i = 0, n = 0; i < 2600 && n < (kirsal ? 170 : 300); i++) { const q = i < 1100 ? 150 : R * 0.97, x = (r() * 2 - 1) * q, y = (r() * 2 - 1) * q; if (this.yerde(x, y) || this.bina(x, y) || !uzak(x, y, 24)) continue; const v = r(); leke(x, y, 4 + r() * (kirsal ? 13 : 9), kirsal ? (v < 0.5 ? "zemin" : "cim") : v < 0.36 ? "toprak" : v < 0.68 ? "cim" : v < 0.86 ? "asfalt" : "zemin", 0.95); n++; }
  }
  yukseklik(b) {
    if ((b.A < 34 && b.h > 17) || b.tur === "minare") return (b.minare = 1), Math.min(b.h || 26, 76);
    if (SUR_ADI.test(b.ad || "") && b.tur === "tarihi") { b.sur = 1; return 9; } if (b.avlu) return 6.5; if (b.parcalar) return 14;
    if (b.tur === "cami") return b.harim ? 14.5 : sinir(b.h && b.h < 16 ? b.h : 3.9 + Math.sqrt(b.A) * 0.36, 4.4, 15);
    if (b.tur === "turbe") return sinir(3 + Math.sqrt(b.A) * 0.32, 4, 8);
    const koy = this.t.kirsal || this.t.id === "kirklar-sultan" || this.t.id === "hz-yusa", r = this.r();
    let kat = b.kat || (b.h ? Math.round(b.h / 3.1) : 0);
    if (b.parca && !b.h && b.A > 34) { b.tur = "tarihi"; b.kat = b.A > 700 ? 2 : 1; return b.kat * 3.4 + 1; }
    if (!kat && b.A < 2200) { // külliye ve hazire kenarındaki yapılar alçaktır
      let mz = 0; for (const [i, q] of b.p.entries()) { const e = [q[0] + (q[0] - b.m[0]) * 0.12, q[1] + (q[1] - b.m[1]) * 0.12]; if (this.yerde(...e) === 3) mz++; } if (mz > 1 || (b.d < 45 && this.binalar.some((c) => c.tur === "cami" && c.A > 700 && Math.hypot(c.m[0] - b.m[0], c.m[1] - b.m[1]) < 85))) { b.tur = "tarihi"; kat = b.A < 320 ? 1 : 2; } }
    if (!kat && b.A < 260 && this.yerde(...b.m) === 3) { b.tur = "tarihi"; b.kat = 1; return 4.2; } // hazire içindeki küçük yapı: türbedar odası, muvakkithane
    if (!kat && b.A < 700 && !/apartments|hospital|school/.test(b.tur || "") && KONAK.test(this.t.semt || "")) kat = b.A < 45 ? 1 : r < 0.62 ? 2 : 3;
    if (!kat) kat = b.A < 28 ? 1 : /hospital|university/.test(b.tur) ? 4 : /school|public|government|dormitory/.test(b.tur) ? 3 : b.tur === "apartments" ? 4 + ((r * 3) | 0) : koy ? 1 + ((r * 2.4) | 0) : b.tur === "tarihi" ? 2 : b.A < 90 ? 2 + ((r * 2.3) | 0) : b.A < 420 ? 3 + ((r * 3) | 0) : 2 + ((r * 2) | 0);
    b.kat = Math.min(kat, 34); return b.kat * 3.1 + 0.4;
  }

  kahramanYeri() {
    const t = this.t; let L = 14, W = 11; if (t.model === "uzun") [L, W] = [24, 9];
    // En yakın yola bakan yön
    let en = 1e9, yon = [0, -1];
    for (const y of this.yollar) for (const p of y.p) { const d = Math.hypot(...p); if (d > 5 && d < en) { en = d; yon = [p[0] / d, p[1] / d]; } }
    if (this.taban) { const { u, m, L: a, W: b } = this.taban.k, s = [[u, a], [[-u[0], -u[1]], a], [dik(u), b], [[u[1], -u[0]], b]]; let iy = -9;
      for (const [d] of s) { let bos = 0; for (let q = 6; q < 26; q++) for (const w of [-3, 0, 3]) if (!this.bina(m[0] + d[0] * (q + a / 2) - d[1] * w, m[1] + d[1] * (q + a / 2) + d[0] * w)) bos++; const puan = bos / 60 + 0.5 * (d[0] * yon[0] + d[1] * yon[1]); if (puan > iy) { iy = puan; this.on = d; } } this.merkez = m; }
    else if (t.model === "kubbeli") { let iy = -9; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832, d = [Math.cos(a), Math.sin(a)]; let bos = 0; for (let q = 8; q < 34; q++) for (const w of [-3, 0, 3]) if (!this.bina(d[0] * q - d[1] * w, d[1] * q + d[0] * w)) bos++; const puan = bos / 78 + 0.3 * (d[0] * yon[0] + d[1] * yon[1]); if (puan > iy) { iy = puan; this.on = d; } } }
    else { // hazire: verilen noktaya en yakın boş yere otur
      const u0 = Math.atan2(yon[1], yon[0]); let iy = 1e9;
      for (let r = 0; r < 24; r += 1.5) for (let a = 0; a < 6.28; a += r ? 0.52 : 7) for (const e of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
        const m = [r * Math.cos(a), r * Math.sin(a)], f = [Math.cos(u0 + e), Math.sin(u0 + e)]; let dolu = 0;
        for (let i = -L / 2 - 0.5; i <= L / 2 + 0.5; i++) for (let j = -W / 2 - 0.5; j <= W / 2 + 0.5; j++) { const x = m[0] - f[1] * i + f[0] * j, y = m[1] + f[0] * i + f[1] * j; if (this.bina(x, y)) dolu += 3; else if (this.yerde(x, y) === 1) dolu += 1.2; }
        const puan = dolu + r * 1.4 + (e ? 1 : 0); if (puan < iy) { iy = puan; this.merkez = m; this.on = f; }
      }
    }
    this.olcu = [L, W];
    const m = this.merkez, yari = this.taban ? this.taban.k.L / 2 : t.model === "kubbeli" ? 7 : L / 2;
    this.yari = yari; this.kh = this.h(...m);
    if (this.taban || t.model === "kubbeli") this.doldur(this.taban ? this.taban.p : cokgen(m, 7, 12), (i) => (this.bh[i] = 11));
  }

  /* ---- Yapı parçaları ---- */
  surCiz(b) { // arazinin eğimini izleyen, taş ve tuğla sıralı sur; üstü yıpranmış, mazgalları yer yer eksik
    const r = rasgele(4177), H = 8.6, bol = (p) => p.flatMap((a, i) => { const c = p[(i + 1) % p.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.ceil(L / 4)); return Array.from({ length: n }, (_, k) => [a[0] + ((c[0] - a[0]) * k) / n, a[1] + ((c[1] - a[1]) * k) / n]); });
    const kat = [["kesme", -1.6, 2.7], ["tugla", 2.7, 3.15], ["kesme", 3.15, 5.7], ["tugla", 5.7, 6.15], ["kesme", 6.15, 99]], ton = (x, y, h) => { const k = 0.84 + 0.1 * Math.sin(x * 0.31 + y * 0.17) + 0.07 * Math.sin(x * 0.11 - y * 0.43 + h * 0.6); return [k * 0.84, k * 0.79, k * 0.71]; }, tug = (k) => [k[0] * 0.8, k[1] * 0.56, k[2] * 0.47];
    const cev = [b.p, ...(b.ic || [])].map((p) => bol(p).map((q) => ({ q, g: this.h(...q), u: H + 0.55 * Math.sin(q[0] * 0.23 + q[1] * 0.31) - (r() < 0.14 ? 0.9 * r() : 0) })));
    for (const p of cev) { let S0 = 0; for (let i = 0; i < p.length; i++) {
      const a = p[i], c = p[(i + 1) % p.length], L = Math.hypot(c.q[0] - a.q[0], c.q[1] - a.q[1]); if (L < 0.05) continue; const s0 = S0 / 4, s1 = (S0 + L) / 4; S0 += L;
      for (const [ad, y0, y1] of kat) { const k = ton(...a.q, y0), ya = Math.min(y1, a.u), yc = Math.min(y1, c.u); this.b(ad).dort([...a.q, a.g + y0], [...c.q, c.g + y0], [...c.q, c.g + yc], [...a.q, a.g + ya], [s0, y0 / 4, s1, y0 / 4, s1, yc / 4, s0, ya / 4], ad === "tugla" ? tug(k) : k, y0 < 0 ? 0.6 : undefined); }
      if (L > 1.6 && Math.hypot(...a.q) < 260 && r() > 0.34) { const w = [(c.q[0] - a.q[0]) / L, (c.q[1] - a.q[1]) / L], t = 0.5 + (r() - 0.5) * 0.2; this.kutu("kesme", [a.q[0] + w[0] * L * t - w[1] * 0.4, a.q[1] + w[1] * L * t + w[0] * 0.4], w, Math.min(a.g + a.u, c.g + c.u) - 0.3, Math.min(L * 0.6, 1.7), 0.7, 1.1 + r() * 0.9, ton(...a.q, 9)); }
    } }
    const V = (p) => p.map((e) => new THREE.Vector2(...e.q)), T = cev.flat(), Y = this.b("kesme");
    for (const f of THREE.ShapeUtils.triangulateShape(V(cev[0]), cev.slice(1).map(V))) { let [a, c, e] = f.map((i) => T[i]); if ((c.q[0] - a.q[0]) * (e.q[1] - a.q[1]) - (c.q[1] - a.q[1]) * (e.q[0] - a.q[0]) < 0) [c, e] = [e, c]; const v = (n) => [...n.q, n.g + n.u], w = (n) => [n.q[0] / 4, n.q[1] / 4]; Y.dort(v(a), v(c), v(e), v(e), [...w(a), ...w(c), ...w(e), ...w(e)], [0.72, 0.73, 0.6]); }
  }
  duvar(ad, p, y0, y1, { r = BEYAZ, kat = 4, aralik = 4, genis = 3, katYuk = 3.1, ku = 0, kv = 0, koyu = 0.62, duzAd = "siva" } = {}) {
    const n = Math.max(1, Math.round((y1 - y0) / katYuk)), Y = this.b(ad);
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue;
      if (L < genis * 0.62) { this.b(duzAd).dort([...a, y0], [...b, y0], [...b, y1], [...a, y1], [0, 0, L / 4, 0, L / 4, (y1 - y0) / 4, 0, (y1 - y0) / 4], r, koyu); continue; }
      const m = Math.max(1, Math.round(L / genis)), u0 = (ku + i) / aralik, u1 = u0 + m / aralik, v0 = kv / kat, v1 = v0 + n / kat, orta1 = y0 + Math.min(2.4, (y1 - y0) / 2), vo = v0 + ((orta1 - y0) / (y1 - y0)) * (v1 - v0);
      Y.dort([...a, y0], [...b, y0], [...b, orta1], [...a, orta1], [u0, v0, u1, v0, u1, vo, u0, vo], r, koyu); // dip gölgesi
      Y.dort([...a, orta1], [...b, orta1], [...b, y1], [...a, y1], [u0, vo, u1, vo, u1, v1, u0, v1], r);
    }
  }
  silme(ad, p, y, h, d, r = BEYAZ) {
    const o = ofset(p, d), Y = this.b(ad);
    for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length, L = Math.hypot(o[j][0] - o[i][0], o[j][1] - o[i][1]) / 4; Y.dort([...o[i], y], [...o[j], y], [...o[j], y + h], [...o[i], y + h], [0, 0, L, 0, L, h / 4, 0, h / 4], r); Y.dort([...o[i], y + h], [...o[j], y + h], [...p[j], y + h], [...p[i], y + h], [0, 0, L, 0, L, d / 4, 0, d / 4], r); Y.dort([...p[i], y], [...p[j], y], [...o[j], y], [...o[i], y], [0, 0, L, 0, L, d / 4, 0, d / 4], r, 0.6); }
  }
  kutu(ad, m, u, y0, L, W, H, r = BEYAZ, koyu = 0.75) {
    const c = kose(m, u, L, W), Y = this.b(ad);
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], l = (i % 2 ? W : L) / 4; Y.dort([...a, y0], [...b, y0], [...b, y0 + H], [...a, y0 + H], [0, 0, l, 0, l, H / 4, 0, H / 4], r, koyu); }
    Y.dort([...c[0], y0 + H], [...c[1], y0 + H], [...c[2], y0 + H], [...c[3], y0 + H], [0, 0, L / 4, 0, L / 4, W / 4, 0, W / 4], r);
  }
  // Döndürülmüş kesit: [[yarıçap, yükseklik], ...]
  torna(ad, m, kesit, n, r = BEYAZ, uk = 1, vk = 0.25) {
    const Y = this.b(ad), s = Y.p.length / 3; let v = 0;
    kesit.forEach(([q, h], k) => {
      const a = kesit[Math.max(0, k - 1)], b = kesit[Math.min(kesit.length - 1, k + 1)]; let nr = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nr, ny) || 1; nr /= l; ny /= l; if (k) v += Math.hypot(q - kesit[k - 1][0], h - kesit[k - 1][1]);
      for (let i = 0; i <= n; i++) { const t = (i / n) * 2 * Math.PI, c = Math.cos(t), z = Math.sin(t); Y.v(m[0] + q * c, m[1] + q * z, h, [c * nr, ny, -z * nr], (i / n) * uk, v * vk, r); }
      if (k) for (let i = 0; i < n; i++) { const e = s + (k - 1) * (n + 1) + i, f = e + n + 1; Y.i.push(e, e + 1, f + 1, e, f + 1, f); }
    });
  }
  // Keskin kenarlı silindir halkası (her kademe ayrı)
  kademe(ad, m, kesit, n, r, uk = 2) { for (let i = 1; i < kesit.length; i++) this.torna(ad, m, [kesit[i - 1], kesit[i]], n, r, uk); }
  kubbe(m, y, q, H = q * 0.94, n = 40) { const k = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * (Math.PI / 2); k.push([Math.max(0.01, q * Math.cos(a)), y + H * Math.sin(a)]); } this.torna("kursun", m, k, n, BEYAZ, Math.max(2, Math.round(q * 1.3)), 0.22); }
  alem(m, y, s = 1) {
    this.torna("altin", m, [[0.13, 0], [0.09, 0.25], [0.3, 0.5], [0.09, 0.78], [0.21, 1], [0.07, 1.2], [0.13, 1.35], [0.04, 1.5], [0.03, 1.75]].map(([a, b]) => [a * s, y + b * s]), 12, BEYAZ);
    this.b("altin").geo(new THREE.TorusGeometry(0.27 * s, 0.045 * s, 8, 20, 4.9), new THREE.Matrix4().makeTranslation(m[0], y + 2.02 * s, -m[1]).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2 + 0.7)));
  }
  kasnak(m, y, q, H, n = 16, ic) { // pencereli kubbe kasnağı
    const p = cokgen(m, q, n, Math.PI / n), Y = this.b("cami"); p.forEach((a, i) => { const b = p[(i + 1) % n], u = (i % 4) * 0.25; Y.dort([...a, y], [...b, y], [...b, y + H], [...a, y + H], [u + 0.035, 0.765, u + 0.215, 0.765, u + 0.215, 0.985, u + 0.035, 0.985], BEYAZ, 0.85); });
    this.silme("kesme", p, y + H - 0.15, 0.3, 0.22); this.b("kursun").duz(ofset(p, 0.22), ic, y + H + 0.15);
  }
  kirma({ m, u, L, W }, y, { tasma = 0.5, egim = 0.52, r = BEYAZ, ad = "kiremit", alt = true, baca = true } = {}) { // dört yana kırma çatı
    const a = L + 2 * tasma, b = W + 2 * tasma, c = kose(m, u, a, b), H = Math.min((b / 2) * egim, 4.6), y0 = y - tasma * egim * 0.6, y1 = y0 + H, e = Math.max(0, (a - b) / 2), s = [m[0] - u[0] * e, m[1] - u[1] * e], t = [m[0] + u[0] * e, m[1] + u[1] * e], Y = this.b(ad), v = Math.hypot(b / 2, H) / 2.4, k = 2.4;
    Y.dort([...c[0], y0], [...c[1], y0], [...t, y1], [...s, y1], [0, 0, a / k, 0, (a - b / 2) / k, v, b / 2 / k, v], r, 0.92); Y.dort([...c[2], y0], [...c[3], y0], [...s, y1], [...t, y1], [0, 0, a / k, 0, (a - b / 2) / k, v, b / 2 / k, v], r, 0.92);
    Y.dort([...c[1], y0], [...c[2], y0], [...t, y1], [...t, y1], [0, 0, b / k, 0, b / 2 / k, v, b / 2 / k, v], r, 0.92); Y.dort([...c[3], y0], [...c[0], y0], [...s, y1], [...s, y1], [0, 0, b / k, 0, b / 2 / k, v, b / 2 / k, v], r, 0.92);
    if (alt) { this.b("duz").dort([...c[3], y0 - 0.02], [...c[2], y0 - 0.02], [...c[1], y0 - 0.02], [...c[0], y0 - 0.02], [0, 0, 1, 0, 1, 1, 0, 1], renk("#8a6a4c")); this.silme("duz", c, y0 - 0.02, 0.16, 0.05, renk("#e9e0cf")); }
    if (baca && this.r() < 0.7) { const q = [m[0] + u[0] * L * (this.r() - 0.5) * 0.5 + dik(u)[0] * W * 0.2, m[1] + u[1] * L * (this.r() - 0.5) * 0.5 + dik(u)[1] * W * 0.2]; this.kutu("siva", q, u, y0 + H * 0.3, 0.8, 0.55, H * 0.7 + 0.9, renk("#cdbba3")); this.kutu("duz", q, u, y0 + H + 0.9, 1, 0.75, 0.12, renk("#7d6a58")); }
    return y1;
  }
  sacak(p, y, d, w) { // çokgen çatı: kiremit etek ve düz üst
    const o = ofset(p, d), i = ofset(p, -w), Y = this.b("kiremit"), h = (w + d) * 0.42; for (let n = 0; n < o.length; n++) { const m = (n + 1) % o.length, L = Math.hypot(o[m][0] - o[n][0], o[m][1] - o[n][1]) / 2.4; Y.dort([...o[n], y], [...o[m], y], [...i[m], y + h], [...i[n], y + h], [0, 0, L, 0, L, 1.5, 0, 1.5]); } Y.duz(i, null, y + h, BEYAZ, 2.4);
  }
  levha(yazi, m, n, y, en, boy, zemin, murekkep) { const l = Math.hypot(...n); this.levhalar.push({ yazi, m, n: n.map((q) => q / l), y, en, boy, zemin, murekkep }); }
  minare(m, g, H, serefeSay = 1) {
    const q = 0.62 + H * 0.0095, T = renk("#fffaf0"), a = (x, y) => [x, g + y * H];
    const k = cokgen(m, q * 1.75, 4, 0.785 + (this.camiAci || 0)); this.duvar("kesme", k, g - 2, g + H * 0.15, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: T, duzAd: "kesme" }); this.silme("kesme", k, g + H * 0.15, 0.3, 0.16, T); this.b("kesme").duz(k, null, g + H * 0.15 + 0.3, T);
    this.torna("kesme", m, [a(q * 1.3, 0.155), a(q, 0.22)], 12, T, 2); this.torna("kesme", m, [a(q, 0.22), a(q * 0.9, 0.6)], 16, T, 2);
    this.kademe("kesme", m, [[q * 1.06, g + 0.215 * H], [q * 1.12, g + 0.222 * H], [q * 1.0, g + 0.232 * H]], 16, T);
    if (serefeSay > 1) { const s = g + 0.44 * H; this.kademe("mermer", m, [[q * 0.94, s], [q * 1.14, s + 0.45], [q * 1.4, s + 0.95], [q * 1.72, s + 1.45], [q * 1.72, s + 2.45], [q * 1.62, s + 2.45], [q * 1.62, s + 1.5], [q * 0.9, s + 1.5]], 20, T); }
    const s = g + 0.6 * H; this.kademe("mermer", m, [[q * 0.9, s], [q * 1.12, s + 0.45], [q * 1.12, s + 0.55], [q * 1.38, s + 0.95], [q * 1.38, s + 1.05], [q * 1.68, s + 1.45], [q * 1.68, s + 2.45], [q * 1.58, s + 2.45], [q * 1.58, s + 1.5], [q * 0.7, s + 1.5]], 20, T);
    this.torna("kesme", m, [[q * 0.76, s + 1.4], [q * 0.72, g + 0.8 * H]], 16, T, 2); this.kademe("mermer", m, [[q * 0.72, g + 0.79 * H], [q * 0.9, g + 0.8 * H], [q * 0.9, g + 0.808 * H]], 16, T);
    this.torna("kursun", m, [[q * 0.96, g + 0.806 * H], [q * 0.5, g + 0.88 * H], [0.03, g + 0.965 * H]], 20, BEYAZ, 4); this.alem(m, g + 0.955 * H, 0.9);
    this.serefe = (this.serefe || []).concat([[m[0], m[1], s + 2.1]]);
  }

  // Sivri kemerli revak. m: arka orta nokta, f: ön yön
  revak(m, f, g, en, der, goz, H, kubbeli = true) {
    const s = [f[1], -f[0]], u = dik(f), w = en / goz, M = (x, d) => [m[0] + s[0] * -x + f[0] * d, m[1] + s[1] * -x + f[1] * d], bas = H * 0.56, ust = H - 0.35;
    const cephe = (W, n) => { const c = new THREE.Shape(), a = W / n; c.moveTo(0, ust); c.lineTo(0, bas); for (let i = 0; i < n; i++) { const x = i * a + 0.2, X = (i + 1) * a - 0.2, o = (x + X) / 2, t = Math.min(ust - 0.35, bas + (X - x) * 0.56); c.lineTo(x, bas); c.quadraticCurveTo(x + 0.05, bas + (t - bas) * 0.72, o, t); c.quadraticCurveTo(X - 0.05, bas + (t - bas) * 0.72, X, bas); } c.lineTo(W, bas); c.lineTo(W, ust); c.closePath(); return new THREE.ExtrudeGeometry(c, { depth: 0.42, bevelEnabled: false, curveSegments: 10 }); };
    const yer = (g3, A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], X = new THREE.Vector3(d[0], 0, -d[1]), Z = new THREE.Vector3(d[1], 0, d[0]), mt = new THREE.Matrix4().makeBasis(X, new THREE.Vector3(0, 1, 0), Z); mt.setPosition(A[0] - Z.x * 0.21, g, -A[1] - Z.z * 0.21); this.b("mermer").geo(g3, mt, BEYAZ, 0.22); };
    const sol = M(-en / 2, der), sag = M(en / 2, der); // önden bakınca
    yer(cephe(en, goz), sag, sol); yer(cephe(der, 1), sol, M(-en / 2, 0)); yer(cephe(der, 1), M(en / 2, 0), sag);
    for (let i = 0; i <= goz; i++) { const c = M(-en / 2 + i * w, der); this.kademe("mermer", c, [[0.34, g], [0.34, g + 0.16], [0.26, g + 0.3]], 14, BEYAZ); this.torna("mermer", c, [[0.2, g + 0.28], [0.18, g + bas - 0.5]], 16, renk("#e6e0d6"), 1); this.torna("mermer", c, [[0.18, g + bas - 0.5], [0.24, g + bas - 0.3], [0.33, g + bas - 0.06], [0.33, g + bas]], 14, BEYAZ); }
    const o = M(0, der / 2), k = kose(o, s, en + 0.42, der + 0.42); this.b("duz").dort([...k[3], g + ust - 0.02], [...k[2], g + ust - 0.02], [...k[1], g + ust - 0.02], [...k[0], g + ust - 0.02], [0, 0, 1, 0, 1, 1, 0, 1], renk("#d9d0bf")); this.silme("mermer", k, g + ust, 0.22, 0.14); this.silme("mermer", k, g + ust + 0.22, 0.16, 0.26); this.b("kursun").duz(ofset(k, 0.26), null, g + ust + 0.38);
    if (kubbeli) for (let i = 0; i < goz; i++) { const c = M(-en / 2 + (i + 0.5) * w, der / 2), q = Math.min(w, der) * 0.4; this.torna("kesme", c, [[q * 1.05, g + ust + 0.36], [q * 1.05, g + ust + 0.62]], 24, BEYAZ, 3); this.kubbe(c, g + ust + 0.6, q, q * 0.78, 24); this.alem(c, g + ust + 0.55 + q * 0.78, 0.42); }
    this.kutu("mermer", M(0, der / 2 + 0.15), s, g - 1.2, en + 1.1, der + 0.9, 1.24); this.kutu("mermer", M(0, der + 0.9), s, g - 1.2, en * 0.62, 0.9, 1.1); this.lambaNok.push([...M(0, der / 2), g + ust - 1.1]);
  }

  /* ---- Camiler ---- */
  camiParca(b) { // haritadaki gerçek yükseklik ve kubbe ölçüleriyle büyük cami
    const g = this.h(...b.m), T = /Ayasofya/.test(b.ad || "") ? renk("#efc6ae") : BEYAZ, dip = Math.min(...b.p.map((q) => this.h(...q))) - 1.5, K = this.b("kursun");
    for (const q of b.parcalar) {
      const kub = q.cati === "dome", kon = q.cati === "pyramidal", h = q.h || 8, alt = q.alt || 0, ch = Math.min(q.catih || (kub ? h - alt : 0), h - alt), ust = g + h - ch, y0 = alt ? g + alt - 0.3 : dip, R0 = Math.sqrt(q.A / Math.PI), yuv = Math.max(...q.p.map((e) => Math.hypot(e[0] - q.m[0], e[1] - q.m[1]))) < R0 * 1.12;
      if (ust - y0 > 0.35) { const ad = ust - g > 5 && ust - y0 > 3.4 && q.A > 90 ? "cami" : "kesme"; if (alt) this.duvar(ad, q.p, y0, ust, ad === "cami" ? { kat: Math.max(1, Math.round((ust - y0) / 7)), katYuk: Math.min(8, ust - y0), genis: 3.8, kv: 1, duzAd: "kesme", r: T } : { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme", r: T }); else { this.duvar("kesme", q.p, dip, g + 0.7, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme", r: T }); this.duvar(ad, q.p, g + 0.7, ust, ad === "cami" ? { kat: Math.max(1, Math.round((ust - g) / 8)), katYuk: 8, genis: 3.8, kv: 1, duzAd: "kesme", koyu: 0.8, r: T } : { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme", r: T }); } }
      if (q.A > 40) this.silme("kesme", q.p, ust - 0.15, 0.28, 0.24, T);
      if (kub && yuv) { const k = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI / 2; k.push([Math.max(0.01, R0 * Math.cos(a)), ust + ch * Math.sin(a)]); } this.torna("kursun", q.m, k, R0 > 6 ? 56 : 20, BEYAZ, Math.max(2, Math.round(R0 * 1.3)), 0.22); this.alem(q.m, g + h - 0.1, Math.min(2.4, 0.35 + R0 * 0.13)); }
      else if (kub || kon) { // yarım kubbe: tepe noktası düz kenarın ortasında
        let e = q.m, L = 0, top = 0; q.p.forEach((a, i) => { const c = q.p[(i + 1) % q.p.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); top += l; if (l > L) { L = l; if (l > R0 * 1.15) e = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; } }); if (kon) e = q.m;
        const N = kon ? 1 : 9, hal = (i) => { const a = (i / N) * Math.PI / 2, f = kon ? 1 - i : Math.cos(a), z = ust + ch * (kon ? i : Math.sin(a)); return q.p.map((c) => [e[0] + (c[0] - e[0]) * f, e[1] + (c[1] - e[1]) * f, z]); };
        for (let i = 0; i < N; i++) { const A = hal(i), B = hal(i + 1), v = (i / N) * R0 * 0.35, w = ((i + 1) / N) * R0 * 0.35; let u = 0; A.forEach((a, j) => { const n = (j + 1) % A.length, l = Math.hypot(q.p[n][0] - q.p[j][0], q.p[n][1] - q.p[j][1]) * 0.22; K.dort(a, A[n], B[n], B[j], [u, v, u + l, v, u + l, w, u, w]); u += l; }); }
      } else K.duz(ofset(q.p, 0.2), q.ic, g + h + 0.1);
    }
  }
  cami(b) {
    if (b.parcalar) { this.camiParca(b); if (b.minareli) return; }
    const g = this.h(...b.m), k = b.k, s = Math.min(k.L, k.W), oran = b.A / (k.L * k.W), H = b.yuk, kucuk = b.tur === "turbe", dip = Math.min(...b.p.map((q) => this.h(...q))) - 1.5; this.camiAci = Math.atan2(k.u[1], k.u[0]);
    this.duvar("kesme", b.p, dip, g + 0.7, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme" }); this.silme("kesme", b.p, g + 0.6, 0.18, 0.12);
    this.duvar("cami", b.p, g + 0.7, g + H, { kat: 2, katYuk: b.harim ? 7 : Math.max(4, H), genis: kucuk ? 3 : 3.6, kv: 1, duzAd: "kesme", koyu: 0.8 }); this.silme("kesme", b.p, g + H - 0.15, 0.3, 0.2); this.silme("kesme", b.p, g + H + 0.15, 0.25, 0.42);
    if (b.avlu) { // revaklı avlu: yan yana küçük kubbeler
      this.b("kursun").duz(ofset(b.p, 0.42), b.ic, g + H + 0.4); const v = dik(k.u);
      for (let i = -k.L / 2 + 2.6; i < k.L / 2; i += 5.1) for (let j = -k.W / 2 + 2.6; j < k.W / 2; j += 5.1) { const c = [k.m[0] + k.u[0] * i + v[0] * j, k.m[1] + k.u[1] * i + v[1] * j]; if (cokgen(c, 2.6, 8).some((q) => !icinde(b.p, ...q) || icinde(b.avlu.p, ...q)) || Math.hypot(c[0] - this.merkez[0], c[1] - this.merkez[1]) < 9.6) continue; this.torna("kesme", c, [[2.1, g + H + 0.35], [2.1, g + H + 0.8]], 24, BEYAZ, 4); this.kubbe(c, g + H + 0.78, 2, 1.6, 24); this.alem(c, g + H + 2.3, 0.4); }
      return;
    }
    const cs = ofset(b.p, 0.42);
    if (!kucuk && s < 8.5 && oran > 0.72) this.kirma(k, g + H + 0.45, { baca: false });
    else if (s < 4.5 || oran < 0.55) this.b("kursun").duz(cs, b.ic, g + H + 0.4);
    else {
      this.b("kursun").duz(cs, b.ic, g + H + 0.4); const q = Math.min(s * (b.harim ? 0.34 : 0.37), 12), y = g + H + 0.35, v = dik(k.u), c = k.m, buyuk = s > 17, dh = q * (kucuk ? 0.3 : 0.38), at = (a, d) => [c[0] + k.u[0] * a + v[0] * d, c[1] + k.u[1] * a + v[1] * d];
      let yk = y;
      if (buyuk) { // yarım kubbeler ve köşe kubbeleri
        yk = y + q * 0.42; this.torna("kesme", c, [[q * 1.1, y], [q * 1.1, yk]], 32, BEYAZ, 8);
        for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) this.kubbe(at(a * q * 0.78, d * q * 0.78), y, q * 0.62, q * 0.56, 32);
        for (const a of [-1, 1]) for (const d of [-1, 1]) { const m = at(a * q * 1.08, d * q * 1.08); this.kasnak(m, y, q * 0.27, q * 0.2, 8); this.kubbe(m, y + q * 0.2 + 0.15, q * 0.27, q * 0.25, 20); this.alem(m, y + q * 0.45, 0.5); }
        for (let i = 0; i < 8; i++) { const a = this.camiAci + ((i + 0.5) / 8) * 6.2832, m = [c[0] + Math.cos(a) * q * 1.16, c[1] + Math.sin(a) * q * 1.16]; this.kademe("kesme", m, [[0.62, y], [0.62, yk + dh * 0.72], [0.74, yk + dh * 0.78]], 8, BEYAZ); this.kubbe(m, yk + dh * 0.76, 0.72, 0.85, 12); }
      } else if (s > 9) for (const a of [-1, 1]) for (const d of [-1, 1]) { const m = at(a * (k.L / 2 - 0.9), d * (k.W / 2 - 0.9)); this.kademe("kesme", m, [[0.5, y], [0.5, y + 1.3], [0.62, y + 1.4]], 8, BEYAZ); this.kubbe(m, y + 1.38, 0.6, 0.7, 12); }
      this.kasnak(c, yk, q * 1.04, dh, buyuk ? 24 : 16); this.kubbe(c, yk + dh + 0.12, q, q * 0.88, 48); this.alem(c, yk + dh + q * 0.88, 0.7 + q * 0.09);
    }
    if (!kucuk) {
      const c = kose(k.m, k.u, k.L + 1.6, k.W + 1.6).filter((q) => Math.hypot(q[0] - this.merkez[0], q[1] - this.merkez[1]) > this.yari + 6.5).sort((a, d) => d[1] - d[0] * 0.6 - (a[1] - a[0] * 0.6)), hz = this.binalar.some((m) => m.minare && Math.hypot(m.m[0] - b.m[0], m.m[1] - b.m[1]) < 45) || this.v.minare.some((m) => Math.hypot(m[0] - b.m[0], m[1] - b.m[1]) < 40);
      if (!hz && b.A > 60) for (let i = 0; i < Math.min(c.length, b.harim || b.A > 1100 ? 2 : 1); i++) this.minare(c[i], this.h(...c[i]), b.harim ? 48 : sinir(14 + Math.sqrt(b.A) * 0.85, 17, 46));
    }
  }

  /* ---- Konutlar ---- */
  konut(b) {
    const T = b.tur || "", r = this.r(), g = this.h(...b.m), H = b.yuk, dip = Math.min(...b.p.map((q) => this.h(...q))) - 1.2, k = b.k, oran = b.A / (k.L * k.W);
    let s = /school|public|government|university|hospital|dormitory|religious/.test(T) ? "kamu" : /office|commercial|hotel|retail/.test(T) ? (r < 0.5 ? "tas" : "modern") : T === "tarihi" || T === "kilise" ? (r < 0.6 ? "tas" : "ahsap") : b.kat <= 3 && b.A < 170 && r < 0.5 ? "ahsap" : r < 0.12 ? "tas" : r > 0.9 || b.kat > 8 ? "modern" : "apartman";
    if (b.kat <= 4 && b.A < 900 && KONAK.test(this.t.semt || "") && r > (Math.hypot(...b.m) < 260 ? 0.1 : 0.3)) s = "konak"; // tarihî ev dokusuyla bilinen ilçeler
    const P = { konak: ["#ffffff", "#ffffff", "#ffffff", "#fffaf0", "#fdf2e0"], apartman: ["#fffaf0", "#fbeccd", "#f4dca8", "#efc9ac", "#dfe6cc", "#d3dee4", "#ffffff", "#e9d3a9", "#e6b99b", "#d9d6cf", "#f6ead2", "#ffffff", "#cfc8bb", "#f0d9cd", "#e6cd92", "#dcb6ac", "#eddcae"], ahsap: ["#ffffff", "#e9cfa8", "#c9d6c4", "#d8b9a2", "#c4d2da", "#f0e2c2", "#b98d74"], tas: ["#ffffff", "#f3e8d8"], modern: ["#ffffff", "#e8e4dc"], kamu: ["#ffffff", "#f6e6d0"] }, ton = renk(this.sec(P[s])), ku = (this.r() * 4) | 0, kv = (this.r() * 4) | 0;
    this.duvar("siva", b.p, dip, g + 0.35, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: renk("#a59c8e") });
    let y = g + 0.35, dk = 0; const ust = g + H, ku0 = ku;
    if (b.kat >= 2 && !/kamu/.test(s) && r > 0.35 && b.A > 50) { let yol = 0; for (let a = 0; a < 6.28; a += 0.7) if (this.yerde(b.m[0] + Math.cos(a) * (k.L / 2 + 5), b.m[1] + Math.sin(a) * (k.L / 2 + 5)) in { 1: 1, 2: 1 }) yol++; if (yol > 2) { this.duvar("dukkan", b.p, y, y + 3.2, { kat: 1, katYuk: 3.2, ku, koyu: 0.72 }); y += 3.2; dk = 1; this.silme("siva", b.p, y - 0.08, 0.16, 0.14); } }
    this.duvar(s, b.p, y, ust, { r: ton, ku, kv }); for (const q of b.ic || []) this.duvar(s, q, dip, ust, { r: ton, ku, kv }); let duz = 0;
    if (oran > 0.8 && !b.ic?.length && k.W < 19 && b.kat < 8 && s !== "modern" && this.r() > 0.12) { const cr = renk(this.sec(CATI)); duz = -1; const sac = Math.abs(Math.round(b.m[0] * 7 + b.m[1] * 13)) % 100 < 14; this.kirma(k, ust + 0.2, sac ? { ad: "kursun", r: renk(b.A % 2 < 1 ? "#a7a39c" : "#8f7d76") } : { r: cr }); if (!sac) this.mahya(k, ust + 0.2, cr); }
    else {
      const w = Math.min(k.W * 0.24, 2.8), i = !b.ic?.length && s !== "modern" && b.kat < 8 ? ofset(b.p, -w) : null, et = w * 0.5, iy = i && alan(i) > b.A * 0.2 && i.every((q) => icinde(b.p, ...q)) && !i.some((q, n) => { const m = i[(n + 1) % i.length], a = b.p[n], d = b.p[(n + 1) % b.p.length]; return (m[0] - q[0]) * (d[0] - a[0]) + (m[1] - q[1]) * (d[1] - a[1]) <= 0; });
      if (iy) { duz = -1 - et; const cr = renk(this.sec(CATI)), o = ofset(b.p, 0.45), Y = this.b("kiremit"), h = w * 0.5; for (let n = 0; n < o.length; n++) { const m = (n + 1) % o.length, L = Math.hypot(o[m][0] - o[n][0], o[m][1] - o[n][1]) / 2.4; Y.dort([...o[n], ust - 0.05], [...o[m], ust - 0.05], [...i[m], ust + h], [...i[n], ust + h], [0, 0, L, 0, L - w / 2.4, 1.2, w / 2.4, 1.2], cr); } Y.duz(i, null, ust + h, cr, 2.4); this.silme("duz", b.p, ust - 0.2, 0.16, 0.43, renk("#e9e0cf")); }
      else {
        this.b("siva").duz(b.p, b.ic, ust, renk("#a8a196")); this.duvar("siva", b.p, ust, ust + 0.75, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: ton, koyu: 1 }); this.silme("siva", b.p, ust + 0.7, 0.12, 0.1); const e = ofset(b.p, -0.28); if (alan(e) > 0) this.duvar("siva", e.slice().reverse(), ust, ust + 0.75, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: ton }); duz = 1;
        for (let n = 0; n < Math.min(5, b.A / 90); n++) { const q = [b.m[0] + (this.r() - 0.5) * k.L * 0.55, b.m[1] + (this.r() - 0.5) * k.W * 0.55]; if (!icinde(b.p, ...q)) continue; n ? this.kutu("duz", q, k.u, ust, 1 + this.r(), 0.9, 0.9, renk("#c9cac6")) : this.kutu("siva", q, k.u, ust, 3.4, 2.8, 2.5, ton); }
      }
    }
    this.donat(b, s, ton, y, ust, ku0, dk, duz);
  }
  // Çatı sırtlarına mahya kiremidi
  mahya({ m, u, L, W }, y, r) {
    if (Math.hypot(m[0] - this.merkez[0], m[1] - this.merkez[1]) > (this.cep ? 60 : 170)) return;
    const a = L + 1, b = W + 1, c = kose(m, u, a, b), H = Math.min((b / 2) * 0.52, 4.6), y0 = y - 0.156, y1 = y0 + H, e = Math.max(0, (a - b) / 2), s = [m[0] - u[0] * e, m[1] - u[1] * e, y1], t = [m[0] + u[0] * e, m[1] + u[1] * e, y1], Y = this.b("kiremit"), rk = r.map((q) => q * 0.8);
    for (const [p, q] of [[c[0], s], [c[3], s], [c[1], t], [c[2], t], ...(e > 0.3 ? [[s, t]] : [])]) { const P = [p[0], p[1], p[2] ?? y0], d = [q[0] - P[0], q[1] - P[1]], l = Math.hypot(...d) || 1, n = [(-d[1] / l) * 0.17, (d[0] / l) * 0.17], up = 0.13, k = l / 2.4; const A = [P[0], P[1], P[2] + up], B = [q[0], q[1], q[2] + up]; Y.dort([P[0] - n[0], P[1] - n[1], P[2] - 0.03], [q[0] - n[0], q[1] - n[1], q[2] - 0.03], B, A, [0, 0.3, k, 0.3, k, 0.4, 0, 0.4], rk); Y.dort([q[0] + n[0], q[1] + n[1], q[2] - 0.03], [P[0] + n[0], P[1] + n[1], P[2] - 0.03], A, B, [0, 0.3, k, 0.3, k, 0.4, 0, 0.4], rk); }
  }
  // Yakındaki binaların gerçek çıkıntıları: balkon, klima, tente, yağmur borusu, güneş enerjisi, çanak anten
  donat(b, s, ton, y, ust, ku, dk, duz) {
    const m = this.merkez, uz = Math.hypot(b.m[0] - m[0], b.m[1] - m[1]) - Math.max(b.k.L, b.k.W) / 2; if (uz > (this.cep > 1 ? 30 : this.cep ? 55 : this.hafif ? 100 : 150) || b.A < 30) return;
    let th = 5; for (const v of b.m) th = (th * 31 + Math.round(v * 10)) | 0; const r = rasgele(th), sec = (a) => a[(r() * a.length) | 0], tur = r(), yakin = uz < 70, ton2 = r() < 0.55 ? ton.map((q) => Math.min(1, q * 1.12)) : renk(sec(["#f7f3ea", "#d9b48f", "#c98f6d", "#b9c4b0", "#a9b8c2", "#e6cf9c", "#cfcac0"])), demir = renk(sec(["#2b2f31", "#e8e6e0", "#5a4a3a", "#39453f"]));
    b.p.forEach((a, i) => {
      const c = b.p[(i + 1) % b.p.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 2.4) return; const u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], n = [u[1], -u[0]], M = Math.max(1, Math.round(L / 3)), w = L / M, N = Math.max(1, Math.round((ust - y) / 3.1)), fh = (ust - y) / N, at = (x, o) => [a[0] + u[0] * x + n[0] * o, a[1] + u[1] * x + n[1] * o], bos = (x, o) => !this.bina(...at(x, o)) && this.yerde(...at(x, Math.min(o, 1.1))) !== 1;
      if (!this.bina(...at(L / 2, 2.4)) && s !== "modern") this.kutu("siva", at(0.22, 0.07), u, y, 0.1, 0.11, ust - y, renk("#d9d4c8"), 1);
      if (dk && L > 5 && uz < 110 && [2, 4, 6].some((e) => { const z = this.yerde(...at(L / 2, e)); return z === 1 || z === 2; })) for (let j = 0; j < M; j++) { const no = Math.abs(((th >> 3) + i * 7 + j * 5) | 0); if (w < 2.3 || (s === "apartman" && (ku + i + j) % 4 === 1) || no % 5 === 0 || !bos((j + 0.5) * w, 1.2)) continue; const Y = y - 0.28, e0 = j * w + 0.12, e1 = (j + 1) * w - 0.12; this.kutu("duz", at((e0 + e1) / 2, 0.12), u, Y - 0.02, e1 - e0 + 0.04, 0.2, 0.46, renk("#3a3633"), 1); tabela(this, at(e0, 0.23), at(e1, 0.23), Y, no); }
      if (dk) { let q = 0, rk = null; for (let j = 0; j < M; j++) { if (q-- <= 0) { q = (r() * 3) | 0; rk = r() < 0.62 ? renk(sec(["#8c2f2a", "#2d5a4f", "#27466b", "#b7822c", "#d8cdb8", "#6d2436", "#3f4a3a"])) : null; } if (!rk || (ku + i * 1 + j) % 4 === 3 || !bos((j + 0.5) * w, 2)) continue; const Y = y - 3.2, A = at(j * w + 0.04, 0.03), B = at((j + 1) * w - 0.04, 0.03), C = at((j + 1) * w - 0.04, 1.35), D = at(j * w + 0.04, 1.35), h1 = Y + 2.86, h2 = Y + 2.34, uv = [0, 0, 1, 0, 1, 1, 0, 1], T = this.b("duz"), ic = rk.map((e) => e * 0.55);
        T.dort([...D, h2], [...C, h2], [...B, h1], [...A, h1], uv, rk); T.dort([...A, h1], [...B, h1], [...C, h2], [...D, h2], uv, ic); T.dort([...D, h2 - 0.22], [...C, h2 - 0.22], [...C, h2], [...D, h2], uv, rk.map((e) => e * 0.85)); T.dort([...C, h2 - 0.22], [...D, h2 - 0.22], [...D, h2], [...C, h2], uv, ic); } }
      if (L < 1.9 * 1.5) return;
      for (let j = 0; j < M; j++) { const sut = (ku + i + j) % 4, x = (j + 0.5) * w;
        if (s === "apartman" && sut === 1 && w > 2.4 && bos(x, 2.6)) for (let f = dk ? 0 : 1; f < N; f++) {
          const Y = y + f * fh, bw = w * 0.93, D = 1.12, kapali = tur > 0.7 ? r() < 0.55 : r() < 0.12, dolu = tur < 0.45 || kapali; this.kutu("siva", at(x, D / 2), u, Y - 0.15, bw, D, 0.15, ton2, 1); const P = [[at(x, D - 0.05), u, bw, 0.1], [at(x - bw / 2 + 0.05, D / 2), n, D - 0.02, 0.1], [at(x + bw / 2 - 0.05, D / 2), n, D - 0.02, 0.1]]; { const O = this.b("siva"), k = [at(x - bw / 2, 0), at(x + bw / 2, 0), at(x + bw / 2, D), at(x - bw / 2, D)]; O.dort([...k[0], Y - 0.15], [...k[1], Y - 0.15], [...k[2], Y - 0.15], [...k[3], Y - 0.15], [0, 0, 0.7, 0, 0.7, 0.3, 0, 0.3], ton2.map((q) => q * 0.8)); }
          if (dolu) for (const [q, d, l, e] of P) this.kutu("siva", q, d, Y, l, e, 0.92, ton2, 0.94);
          else { for (const [q, d, l] of P) for (const h of [0.12, 0.95]) this.kutu("demir", q, d, Y + h, l, 0.045, 0.045, demir, 1); if (yakin) { const K = Math.round(bw / 0.17); for (let e = 0; e <= K; e++) this.kutu("demir", at(x - bw / 2 + 0.05 + ((bw - 0.1) * e) / K, D - 0.05), u, Y + 0.12, 0.022, 0.022, 0.84, demir, 1); for (const z of [-1, 1]) for (let e = 1; e < 6; e++) this.kutu("demir", at(x + z * (bw / 2 - 0.05), (D * e) / 6), u, Y + 0.12, 0.022, 0.022, 0.84, demir, 1); } }
          if (kapali) { for (const [q, d, l] of P) this.kutu("isikCam", q, d, Y + 0.92, l - 0.03, 0.03, fh - 1.1, BEYAZ, 1); const ce = renk("#efede6"); for (let e = 0; e <= 4; e++) this.kutu("duz", at(x - bw / 2 + 0.04 + ((bw - 0.08) * e) / 4, D - 0.04), u, Y + 0.92, 0.06, 0.07, fh - 1.08, ce, 1); for (const h of [0.92, fh - 0.22]) for (const [q, d, l] of P) this.kutu("duz", q, d, Y + h, l, 0.075, 0.06, ce, 1); }
          else if (yakin && r() < 0.2) { let e = -bw / 2 + 0.2; const C = ["#f2f0ea", "#b7c7d6", "#c25b4e", "#3e4f6b", "#e7d9a8", "#7f9c84"]; while (e < bw / 2 - 0.45) { const g = 0.28 + r() * 0.35; this.kutu("duz", at(x + e + g / 2, D + 0.13), u, Y + 0.95 - 0.5 - r() * 0.25, g, 0.02, 0.5, renk(sec(C)), 0.9); e += g + 0.05 + r() * 0.1; } }
          else if (yakin && r() < 0.25) this.kutu("yesil", at(x + (r() - 0.5) * bw * 0.6, D - 0.02), u, Y + 0.86, 0.7, 0.24, 0.3, BEYAZ, 0.7);
        } else if (s !== "tas" && sut !== 1 && r() < 0.9 && bos(x, 1.2)) for (let f = 0; f < N; f++) if (r() < 0.13) { const q = at(x + w * 0.41, 0.2), Y = y + f * fh + fh * 0.2; this.kutu("duz", q, u, Y, 0.78, 0.3, 0.54, renk("#e3e2dc"), 0.9); this.kutu("duz", at(x + w * 0.41 - 0.1, 0.355), u, Y + 0.07, 0.42, 0.012, 0.4, renk("#6d7174"), 1); }
      }
    });
    // Çatı üstü
    const sicak = !/^(Rize|Trabzon|Artvin|Giresun|Ordu|Zonguldak|Bartın|Kastamonu|Sinop|Bolu|Düzce)$/.test(this.t.il || ""), U = b.k.u[1] > 0.7 || b.k.u[1] < -0.7 ? dik(b.k.u) : b.k.u, V = dik(U), tepeYer = (q) => { // o noktadaki çatı yüksekliği
      if (duz > 0) return ust; if (duz < -1) return ust - 1 - duz; const x = q[0] - b.k.m[0], z = q[1] - b.k.m[1], w = dik(b.k.u), e = Math.min(b.k.L / 2 + 0.5 - Math.abs(x * b.k.u[0] + z * b.k.u[1]), b.k.W / 2 + 0.5 - Math.abs(x * w[0] + z * w[1])); return ust + 0.04 + Math.max(0, Math.min(e * 0.52, 4.6)); };
    const KN = duz > 0 ? [[b.m[0], b.m[1]]] : []; if (b.A > 60) for (let e = 0, z = 1 + ((r() * Math.min(4, b.A / 80)) | 0); e < z; e++) { const q = [b.m[0] + (r() - 0.5) * b.k.L * 0.5, b.m[1] + (r() - 0.5) * b.k.L * 0.5]; if (!icinde(b.p, ...q) || KN.some((k) => Math.hypot(k[0] - q[0], k[1] - q[1]) < 3.6)) continue; KN.push(q); let h = tepeYer(q); const yV = Math.sign(V[1] || 1);
      if (sicak && r() < (duz > 0 ? 0.7 : 0.4)) { for (const o of [-1, 0, 1]) for (const d of [0, 0.8, 1.6]) h = Math.max(h, tepeYer([q[0] + U[0] * o + V[0] * d * yV, q[1] + U[1] * o + V[1] * d * yV]) - d * 0.8); const T = this.b("duz"), k = [[-0.95, 0], [0.95, 0], [0.95, 1.4], [-0.95, 1.4]].map(([o, d]) => [q[0] + U[0] * o + V[0] * d * Math.sign(V[1] || 1), q[1] + U[1] * o + V[1] * d * Math.sign(V[1] || 1), h + 0.35 + d * 0.95]); const cm = renk("#22303f"); T.dort(...k, [0, 0, 1, 0, 1, 1, 0, 1], cm); T.dort(k[1], k[0], k[3], k[2], [0, 0, 1, 0, 1, 1, 0, 1], renk("#8b8f91")); const t = [q[0] + V[0] * 1.55 * Math.sign(V[1] || 1), q[1] + V[1] * 1.55 * Math.sign(V[1] || 1)]; this.b("duz").geo(new THREE.CylinderGeometry(0.27, 0.27, 1.9, 9), new THREE.Matrix4().makeRotationY(Math.atan2(U[1], U[0])).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).setPosition(t[0], h + 1.95, -t[1]), renk("#e4e6e6")); for (const o of [-0.8, 0.8]) this.kutu("demir", [t[0] + U[0] * o, t[1] + U[1] * o], U, h - 0.6, 0.05, 0.05, 2.4, renk("#8b8f91"), 1); }
      else { this.kutu("demir", q, U, h - 0.8, 0.05, 0.05, 1.7, renk("#8b8f91"), 1); const M4 = new THREE.Matrix4().makeRotationY(0.5).multiply(new THREE.Matrix4().makeRotationX(-0.6)).setPosition(q[0], h + 0.95, -q[1]), G1 = new THREE.CircleGeometry(0.33, 12), rn = renk("#a9a9a4"); this.b("duz").geo(G1, M4, rn); this.b("duz").geo(new THREE.CircleGeometry(0.33, 12).rotateY(Math.PI), M4, renk("#85857f")); } }
  }

  uzaklar() {
    const S = ["apartman", "apartman", "kamu", "tas", "modern"], T = ["#f4e8d4", "#ead9c0", "#e6dccb", "#dfe2e0", "#f0dccb", "#ffffff"].map(renk), K = CATI.map(renk);
    for (const [h, d] of this.v.uzakBina) {
      const p = temizle(ikili(d)); if (!p) continue; const m = orta(p), g = this.ham(...m), H = Math.max(4, Math.min(h, 120)), k = kutuBul(p), s = H > 32 ? "modern" : this.sec(S), ton = this.sec(T);
      this.duvar(s, p, g - 2, g + H, { r: ton, ku: (this.r() * 4) | 0, kv: (this.r() * 4) | 0, koyu: 0.75 });
      if (alan(p) / (k.L * k.W) > 0.78 && k.W < 20 && H < 26) this.kirma(k, g + H, { alt: false, baca: false, r: this.sec(K) }); else this.b("siva").duz(p, null, g + H, renk(this.r() < 0.5 ? "#a8a196" : "#b58a72"));
    }
  }

  /* ---- Türbe ---- */
  korkuluk(p, y, H, ara = 0.2, r = renk("#23302c")) {
    for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; for (const h of [0.1, H * 0.55, H - 0.06]) this.kutu("demir", o, u, y + h, L, 0.05, 0.05, r, 1); for (let d = ara / 2; d < L; d += ara) { const q = [a[0] + u[0] * d, a[1] + u[1] * d]; this.kutu("demir", q, u, y, 0.032, 0.032, H, r, 1); this.kutu("altin", q, u, y + H, 0.05, 0.05, 0.09, BEYAZ, 1); } }
  }
  kabir(m, u, y, L, W, H, bas) { // mermer lahit, baş ve ayak taşı
    this.kutu("mermer", m, u, y, L + 0.5, W + 0.5, 0.18); this.kutu("mermer", m, u, y + 0.18, L, W, H); this.kutu("mermer", m, u, y + 0.18 + H, L + 0.14, W + 0.14, 0.1); this.kutu("yesil", m, u, y + 0.28 + H, L - 0.3, W - 0.3, 0.06);
    for (const s of [-1, 1]) { const q = [m[0] + (u[0] * s * L) / 2, m[1] + (u[1] * s * L) / 2], t = s < 0 ? bas : bas * 0.78; this.torna("mermer", q, [[0.17, y + H], [0.14, y + t]], 12); if (s < 0) this.torna("mermer", q, [[0.14, y + t], [0.3, y + t + 0.1], [0.34, y + t + 0.26], [0.26, y + t + 0.44], [0.13, y + t + 0.54], [0.01, y + t + 0.6]], 16); else this.torna("mermer", q, [[0.14, y + t], [0.2, y + t + 0.1], [0.01, y + t + 0.34]], 12); }
  }
  govde(p, f, g, H, kubbeli) { // gerçek pencere boşlukları olan mermer cephe
    const n = p.length, acil = p.map((a, i) => { const b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return (f[0] * (b[1] - a[1]) - f[1] * (b[0] - a[0])) / L; }), on = acil.indexOf(Math.max(...acil)), Y = new THREE.Vector3(0, 1, 0);
    this.silme("mermer", p, g - 0.9, 1.35, 0.26); this.silme("mermer", p, g + 0.45, 0.16, 0.14);
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn = [d[1], -d[0]], goz = Math.max(1, Math.floor((L - 0.6) / 3.1)) | (i === on ? 1 : 0), w = L / goz, s = new THREE.Shape([[0, 0], [L, 0], [L, H], [0, H]].map((q) => new THREE.Vector2(...q))), kapi = i === on ? (goz - 1) / 2 : -1, ust = H > 6;
      const at = (x, o) => [a[0] + d[0] * x + nn[0] * o, a[1] + d[1] * x + nn[1] * o];
      for (let j = 0; j < goz; j++) {
        const x = (j + 0.5) * w, pw = Math.min(0.62, w * 0.24), k = j === kapi, y0 = k ? 0.05 : 1.15, y1 = k ? 2.75 : 2.95, W = k ? 0.8 : pw, h = new THREE.Path([[x - W, y0], [x - W, y1], [x + W, y1], [x + W, y0]].map((q) => new THREE.Vector2(...q))); s.holes.push(h);
        for (const e of [-1, 1]) this.kutu("mermer", at(x + e * (W + 0.1), 0.05), d, g + y0 - 0.1, 0.2, 0.18, y1 - y0 + 0.2, renk("#fffdf6"), 1); this.kutu("mermer", at(x, 0.07), d, g + y1, W * 2 + 0.6, 0.24, 0.2, renk("#fffdf6"), 1);
        this.b("cini").dort([...at(x - W, 0.03), g + y1 + 0.28], [...at(x + W, 0.03), g + y1 + 0.28], [...at(x + W, 0.03), g + y1 + 0.95], [...at(x - W, 0.03), g + y1 + 0.95], [0, 0, W * 0.8, 0, W * 0.8, 0.27, 0, 0.27]);
        if (k) for (const e of [-1, 1]) { this.kutu("duz", at(x + e * 0.4, -0.3), d, g, 0.76, 0.08, 2.72, renk("#5a3a22")); for (const q of [0.25, 1.05, 1.85]) this.kutu("duz", at(x + e * 0.4, -0.25), d, g + q, 0.52, 0.05, 0.62, renk("#74492a")); }
        else { for (let q = -2; q <= 2; q++) this.kutu("demir", at(x + (q * W) / 2.6, -0.12), d, g + y0, 0.035, 0.035, y1 - y0, renk("#2a2f30"), 1); for (let q = 1; q < 7; q++) this.kutu("demir", at(x, -0.12), d, g + y0 + (q * (y1 - y0)) / 7, W * 2, 0.035, 0.035, renk("#2a2f30"), 1); this.kutu("mermer", at(x, 0.1), d, g + y0 - 0.2, W * 2 + 0.5, 0.3, 0.12, renk("#fffdf6"), 1); }
        if (ust) { const u0 = 4.35, u1 = H - 1.15, q = pw * 0.86, h2 = new THREE.Path(); h2.moveTo(x - q, u0); h2.lineTo(x - q, u1 - q); h2.quadraticCurveTo(x - q * 0.9, u1 - q * 0.3, x, u1); h2.quadraticCurveTo(x + q * 0.9, u1 - q * 0.3, x + q, u1 - q); h2.lineTo(x + q, u0); h2.closePath(); s.holes.push(h2);
          for (const e of [-0.33, 0.33]) this.kutu("duz", at(x + e * q * 1.1, -0.2), d, g + u0, 0.05, 0.05, u1 - u0 - q * 0.35, renk("#efe9dc"), 1); for (let e = 1; e < 5; e++) this.kutu("duz", at(x, -0.2), d, g + u0 + (e * (u1 - u0)) / 5.6, q * 2, 0.05, 0.05, renk("#efe9dc"), 1); }
      }
      if (i === on) for (const e of [-1, 1]) { const x = L / 2 + e * Math.min(1.75, L / 2 - 0.55), W = Math.min(0.5, w * 0.2); if (goz > 1 && w < 3.4) continue; this.b("cini").dort([...at(x - W, 0.02), g + 0.85], [...at(x + W, 0.02), g + 0.85], [...at(x + W, 0.02), g + 2.85], [...at(x - W, 0.02), g + 2.85], [0, 0, W, 0, W, 1, 0, 1]); }
      const e = new THREE.ExtrudeGeometry(s, { depth: 0.46, bevelEnabled: false, curveSegments: 8 }), m = new THREE.Matrix4().makeBasis(new THREE.Vector3(d[0], 0, -d[1]), Y, new THREE.Vector3(nn[0], 0, -nn[1])); m.setPosition(a[0] - nn[0] * 0.46, g, -(a[1] - nn[1] * 0.46)); this.b("mermer").geo(e, m, BEYAZ, 0.19);
      this.b("isikCam").dort([...at(0.2, -0.42), g], [...at(L - 0.2, -0.42), g], [...at(L - 0.2, -0.42), g + H], [...at(0.2, -0.42), g + H], [0, 0, 1, 0, 1, 1, 0, 1]);
    }
    this.silme("mermer", p, g + H - 0.62, 0.14, 0.09); this.silme("mermer", p, g + H - 0.12, 0.2, 0.2); this.silme("mermer", p, g + H + 0.08, 0.2, 0.38); this.silme("mermer", p, g + H + 0.28, 0.14, 0.52);
    return on;
  }
  kahraman() {
    if (this.asil) return this.asil.yap();
    const t = this.t, m = this.merkez, f = this.on, g = this.kh + 0.35, s = dik(f);
    if (t.model === "kubbeli" || t.model === "mescid") {
      let p, ap, W, D;
      if (this.taban) { const k = this.taban.k, yan = Math.abs(f[0] * k.u[0] + f[1] * k.u[1]) > 0.7; [D, W] = yan ? [k.L, k.W] : [k.W, k.L]; D = Math.max(D, 6.4); W = Math.max(W, 6.4); p = kose(m, s, W, D); ap = Math.min(W, D) / 2; if (alan(p) < 0) p.reverse(); }
      else { const q = 7.1; p = cokgen(m, q, 8, Math.atan2(f[1], f[0]) + Math.PI / 8); ap = q * 0.924; D = ap * 2; W = 5.4; }
      const mescid = t.model === "mescid", H = mescid ? 5 : this.taban ? sinir(5.4 + ap * 0.34, 6.4, 8.6) : 8.6; this.govde(p, f, g, H, !mescid);
      if (mescid) { this.kirma({ m, u: W > D ? s : f, L: Math.max(W, D) + 0.6, W: Math.min(W, D) + 0.6 }, g + H + 0.5, { baca: false }); this.tepe = g + H + 3.5; }
      else {
        this.b("kursun").duz(ofset(p, 0.52), null, g + H + 0.42); const q = ap * (this.taban ? 0.74 : 0.86), y = g + H + 0.4, dh = 1.2 + q * 0.2;
        this.kademe("mermer", m, [[q * 1.16, y], [q * 1.16, y + 0.35], [q * 1.08, y + 0.4]], 32, BEYAZ, 8); this.kasnak(m, y + 0.35, q * 1.07, dh, 16);
        const kp = this.taban ? kose(m, s, W - 1.3, D - 1.3) : cokgen(m, 6.5, 8, Math.atan2(f[1], f[0]) + Math.PI / 8); for (const c of kp) { this.kademe("mermer", c, [[0.46, y], [0.46, y + 1.3], [0.6, y + 1.42]], 8, BEYAZ); this.kubbe(c, y + 1.4, 0.56, 0.7, 12); this.alem(c, y + 2.05, 0.3); }
        this.kubbe(m, y + dh + 0.5, q, q * 0.96, 64); this.alem(m, y + dh + 0.42 + q * 0.96, 1.05); this.tepe = y + dh + q + 2;
      }
      if (!mescid || W > 6) { const goz = this.taban && W > 9 ? 5 : 3, en = this.taban ? Math.min(W - 0.4, goz * 2.7) : 8.4, der = 3.2; this.revak([m[0] + (f[0] * D) / 2, m[1] + (f[1] * D) / 2], f, g, en, der, goz, mescid ? 3.9 : 4.7, !mescid); this.kapi = [m[0] + f[0] * (D / 2 + der + 1), m[1] + f[1] * (D / 2 + der + 1)]; }
    } else {
      const [L, W] = this.olcu, c = kose(m, s, L, W), y = this.kh, bosluk = 1.3, on1 = [m[0] + (f[0] * W) / 2, m[1] + (f[1] * W) / 2], cevre = [], uzun = t.model === "uzun";
      const A = [on1[0] + s[0] * bosluk, on1[1] + s[1] * bosluk], B = [on1[0] - s[0] * bosluk, on1[1] - s[1] * bosluk], ks = kose(m, s, L, W); const [k0, k1] = [[on1[0] + (s[0] * L) / 2, on1[1] + (s[1] * L) / 2], [on1[0] - (s[0] * L) / 2, on1[1] - (s[1] * L) / 2]], arka = (q) => [q[0] - f[0] * W, q[1] - f[1] * W]; cevre.push(A, k0, arka(k0), arka(k1), k1, B);
      const dh = uzun ? 0.75 : 1.05; for (let i = 1; i < cevre.length; i++) { const a = cevre[i - 1], b = cevre[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; this.kutu("kesme", o, u, y - 1.5, l, 0.5, dh + 1.5); this.kutu("mermer", o, u, y + dh, l + 0.1, 0.62, 0.12); }
      this.korkuluk(cevre, y + dh + 0.12, uzun ? 1.1 : 1.25);
      for (const q of cevre) { this.kutu("kesme", q, f, y - 1.5, 0.72, 0.72, 1.5 + dh + 1.45); this.kutu("mermer", q, f, y + dh + 1.45, 0.9, 0.9, 0.16); this.torna("mermer", q, [[0.3, y + dh + 1.6], [0.26, y + dh + 1.75], [0.32, y + dh + 1.92], [0.01, y + dh + 2.25]], 14); }
      if (uzun) { this.kabir(m, s, y + 0.05, 17, 1.7, 0.55, 2.7); this.korkuluk([...kose(m, s, 18.6, 3.2), kose(m, s, 18.6, 3.2)[0]], y + 0.05, 1.05, 0.24, renk("#2d5a45")); }
      else { this.kabir([m[0] - f[0] * 0.6, m[1] - f[1] * 0.6], f, y + 0.05, 2.7, 1.15, 0.72, 2.05); for (let i = 0; i < 9; i++) { const a = (i % 5) - 2, b = i < 5 ? -0.32 : 0.12; if (!a && b > 0) continue; if (!a) continue; const q = [m[0] + s[0] * a * 2.45 + f[0] * W * b, m[1] + s[1] * a * 2.45 + f[1] * W * b]; this.kabir(q, f, y + 0.02, 1.9, 0.72, 0.3, 1 + this.r() * 0.6); } }
      for (const q of c) this.ekAgac.push(["servi", q[0] * 1 + (q[0] - m[0]) * 0.12, q[1] + (q[1] - m[1]) * 0.12, 0.85 + this.r() * 0.35]);
      this.kapi = [on1[0] + f[0] * 1.5, on1[1] + f[1] * 1.5]; this.tepe = y + 4; this.lambaNok.push([...A, y + dh + 2.5], [...B, y + dh + 2.5]);
    }
  }

  *kur() { // parça parça kurulur, arayüz donmasın
    this.kahraman(); yield "Türbe";
    let i = 0; for (const b of this.binalar) { if (b.minare) this.minare(b.m, this.h(...b.m), b.yuk); else if (b.tur === "cami" || b.tur === "turbe") this.cami(b); else if (b.alt > 6) continue; else if (b.sur) this.surCiz(b); else this.konut(b); if (++i % 120 === 0) yield "Sokaklar"; }
    for (const [x, y, h] of this.v.minare) if (Math.hypot(x, y) < R && !this.binalar.some((b) => b.minare && Math.hypot(b.m[0] - x, b.m[1] - y) < 6)) this.minare([x, y], this.h(x, y), sinir(h || 30, 18, 60));
    for (const [cit, H, d] of this.v.duvar) { const p = ikili(d); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = Math.hypot(o[0] - this.merkez[0], o[1] - this.merkez[1]); if (L < 0.4 || Math.max(Math.abs(o[0]), Math.abs(o[1])) > R || q < this.yari + 5) continue; const n = Math.ceil(L / 8), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let k = 0; k < n; k++) { const c = [a[0] + u[0] * L * ((k + 0.5) / n), a[1] + u[1] * L * ((k + 0.5) / n)], y = this.h(...c); if (cit) { if (q < 130) this.korkuluk([[c[0] - (u[0] * L) / n / 2, c[1] - (u[1] * L) / n / 2], [c[0] + (u[0] * L) / n / 2, c[1] + (u[1] * L) / n / 2]], y, 1.3, 0.34); } else { const h = sinir(H || 1.9, 0.6, 9); this.kutu("kesme", c, u, y - 1.2, L / n + 0.05, 0.42, h + 1.2); this.kutu("kesme", c, u, y + h, L / n + 0.1, 0.56, 0.1); } } } }
    for (let i = 0; i < this.v.cesme.length; i += 2) { const c = [this.v.cesme[i], this.v.cesme[i + 1]], y = this.h(...c); if (Math.hypot(...c) > R || this.bina(...c)) continue; this.kademe("mermer", c, [[1.5, y - 0.5], [1.5, y + 0.25], [1, y + 0.25], [1, y + 2.4], [1.2, y + 2.5], [1.2, y + 2.7]], 8, BEYAZ); this.kubbe(c, y + 2.7, 1.15, 0.8, 16); this.alem(c, y + 3.45, 0.4); }
    try { sokakEsya(this); } catch (e) { console.warn("sokak eşyası", e); } yield "Uzaktaki mahalleler"; this.uzaklar(); yield "Zemin";
  }

  /* ---- Zemin resmi ---- */
  zemin(px, yari, mx = 0, my = 0, sinif = false) { // sinif: renk yerine zeminin cinsi (fotoğraf katmanı) çizilir
    const [c, x] = tuval(px), D = (DESEN ||= zeminDesenleri()), P = (ad) => { const [k, m] = D[ad], p = x.createPattern(k, "repeat"); p.setTransform(new DOMMatrix().scale(m / k.width)); return p; }, S = {}; for (const k in D) S[k] = P(k);
    if (sinif) { const T = { asfalt: "#00ffff", zemin: "#000000", cim: "#0000ff", toprak: "#ffff00", kaldirim: "#00ff00", tasDoseme: "#ff0000", yaprakYer: "#ffff00" }, var1 = new Set(); for (const k in S) var1.add((S[k] = T[k] || "#000000")); // yalnız cins renkleri geçer, çizgi ve gölge süsleri düşer
      for (const oz of ["fillStyle", "strokeStyle", "shadowColor"]) { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, oz); Object.defineProperty(x, oz, { set(v) { d.set.call(this, oz !== "shadowColor" && var1.has(v) ? v : "rgba(0,0,0,0)"); }, get() { return d.get.call(this); } }); } }
    x.setTransform(px / (2 * yari), 0, 0, px / (2 * yari), px / 2 - (mx * px) / (2 * yari), px / 2 + (my * px) / (2 * yari)); // y ekseni aşağı = güney
    const cok = (p) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, -b) : x.moveTo(a, -b))); x.closePath(); }, hat = (p) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, -b) : x.moveTo(a, -b))); };
    const kirsal = this.t.kirsal || this.t.id === "kirklar-sultan" || this.t.id === "hz-yusa"; x.fillStyle = kirsal ? S.toprak : S.kaldirim; x.fillRect(mx - yari, -my - yari, 2 * yari, 2 * yari); if (!kirsal) { x.globalAlpha = 0.55; x.fillStyle = S.zemin; x.fillRect(mx - yari, -my - yari, 2 * yari, 2 * yari); x.globalAlpha = 1; }
    for (const [p, o] of this.v.uzakYesil) { cok(ikili(p)); x.fillStyle = o ? S.toprak : S.cim; x.globalAlpha = 0.9; x.fill(); x.globalAlpha = 1; }
    for (const [k, p] of this.alanlar) { cok(p); x.fillStyle = S[{ mezarlik: "cim", orman: "toprak", cim: "cim", saha: "saha", otopark: "asfalt" }[k]] || "#4d9db0"; x.fill(); if (k === "cim") { x.strokeStyle = "rgba(205,198,184,.9)"; x.lineWidth = 0.3; x.stroke(); } }
    // Bina çevresi ve boş arsalar: parke, beton, toprak, ot; tek düze bej zemin yok
    for (const [k, p, a] of this.yamalar || []) { cok(p); x.globalAlpha = a; x.fillStyle = S[k]; x.fill(); } x.globalAlpha = 1;
    // Binaların dibindeki yumuşak gölge
    x.save(); x.shadowColor = "rgba(24,18,10,.75)"; x.shadowBlur = (2.6 * px) / (2 * yari); x.fillStyle = "#57503f"; x.beginPath(); // hepsi tek seferde: bina bina gölgelemek saniyeler alıyordu
    for (const q of [...this.binalar.map((b) => b.p), ...(this.taban ? [this.taban.p] : [])]) { let al = 0; for (let i = 0, j = q.length - 1; i < q.length; j = i++) al += q[j][0] * q[i][1] - q[i][0] * q[j][1]; (al < 0 ? [...q].reverse() : q).forEach(([a, b], i) => (i ? x.lineTo(a, -b) : x.moveTo(a, -b))); x.closePath(); } x.fill(); x.restore();
    x.lineCap = x.lineJoin = "round"; const ar = this.yollar.filter((y) => ARABA_YOLU.test(y.tur) && !y.alan), ya = this.yollar.filter((y) => !ARABA_YOLU.test(y.tur) || y.alan);
    for (const y of ar) if (y.tur !== "service") { hat(y.p); x.strokeStyle = "rgba(60,54,46,.55)"; x.lineWidth = y.en + 3.7; x.stroke(); x.strokeStyle = S.kaldirim; x.lineWidth = y.en + 3.4; x.stroke(); }
    for (const y of ya) { const s = y.tur === "path" || y.tur === "track" ? S.zemin : y.tas || y.tur === "pedestrian" || y.tur === "steps" ? S.tasDoseme : S.kaldirim; if (y.alan) { cok(y.p); x.fillStyle = s; x.fill(); } else { hat(y.p); x.strokeStyle = "rgba(60,54,46,.35)"; x.lineWidth = y.en + 0.3; x.stroke(); x.strokeStyle = s; x.lineWidth = y.en; x.stroke(); } }
    for (const y of ar) { hat(y.p); x.strokeStyle = "rgba(176,171,161,.95)"; x.lineWidth = y.en + 0.3; x.stroke(); }
    for (const y of ar) { hat(y.p); x.strokeStyle = y.tas ? S.tasDoseme : S.asfalt; x.lineWidth = y.en; x.stroke(); }
    x.lineCap = "butt"; for (const y of ar) if (/primary|secondary|tertiary|trunk/.test(y.tur) && y.en > 5) { hat(y.p); x.strokeStyle = "rgba(240,238,228,.75)"; x.lineWidth = 0.14; x.setLineDash([3, 4.5]); x.stroke(); x.setLineDash([]); }
    if (this.asil) { // aslındaki zemin düzeni
      for (const [k, p] of this.asil.alan) { cok(p); x.fillStyle = S[{ mezarlik: "yaprakYer", tasZ: "tasDoseme", kaldirimZ: "kaldirim", cim: "cim" }[k] || k]; x.fill(); if (k !== "mezarlik" && k !== "cim") { x.strokeStyle = "rgba(70,62,52,.45)"; x.lineWidth = 0.14; x.stroke(); } }
      if (this.asil.esik) { // kapı önü döşemesi araba yoluna taşmasın: yol üstte kalır, yalnız eşik döşemesi durur
        x.save(); x.beginPath(); for (const [, p] of this.asil.alan) { p.forEach(([a, b], i) => (i ? x.lineTo(a, -b) : x.moveTo(a, -b))); x.closePath(); } x.clip(); x.lineCap = "round"; for (const y of ar) { hat(y.p); x.strokeStyle = y.tas ? S.tasDoseme : S.asfalt; x.lineWidth = y.en; x.stroke(); } x.restore();
        cok(this.asil.esik); x.fillStyle = S.mermerZ || S.kaldirim; x.fill(); }
      x.save(); x.shadowColor = "rgba(24,18,10,.8)"; x.shadowBlur = (1.5 * px) / (2 * yari); x.fillStyle = "rgba(60,52,40,.9)"; for (const p of this.asil.dolu) { cok(p); x.fill(); } x.restore(); return c;
    }
    // Türbenin önündeki taş avlu
    const m = this.merkez, q = this.yari + 5.5, g = x.createRadialGradient(m[0], -m[1], q * 0.8, m[0], -m[1], q + 2.5); x.save(); x.beginPath(); x.arc(m[0], -m[1], q, 0, 7); x.fillStyle = S.kaldirim; x.fill(); x.strokeStyle = "rgba(232,226,212,.95)"; x.lineWidth = 0.4; x.stroke(); g.addColorStop(0, "rgba(30,22,12,.32)"); g.addColorStop(1, "rgba(30,22,12,0)"); if (this.taban || this.t.model === "kubbeli") { x.fillStyle = g; x.fill(); } x.restore();
    if (this.t.model === "acik" || this.t.model === "uzun") { cok(kose(m, dik(this.on), ...this.olcu)); x.fillStyle = S.cim; x.fill(); }
    return c;
  }
  suMaskesi(n) {
    const v = this.v, h = this.suH; if (h && n === 1024 && ["arazi", "su", "uzakYesil", "alan", "uzakBina", "bina"].every((k) => h.v[k] === v[k])) { this.suH = null; return h.c; } // suda() aynı resmi az önce çizdi
    const { yari } = this.v.arazi, [c, x] = tuval(n); x.fillStyle = "#000"; x.fillRect(0, 0, n, n); x.setTransform(n / (2 * yari), 0, 0, -n / (2 * yari), n / 2, n / 2);
    for (const k of [1, 0]) for (const [p, dis] of this.v.su) { if (dis !== k) continue; const q = ikili(p); if (k && Math.min(...q.map((a) => this.ham(...a))) > 7) continue; x.beginPath(); q.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = k ? "#fff" : "#000"; x.fill(); }
    // Aynı resmin yeşili orman ve yeşil alan, mavisi yerleşim: uzak arazinin gölgelendiricisi okur (kırmızı, yani su değişmez)
    const yol = (p) => { for (let i = 0; i < p.length; i += 2) i ? x.lineTo(p[i], p[i + 1]) : x.moveTo(p[i], p[i + 1]); x.closePath(); }; x.globalCompositeOperation = "lighter"; x.lineJoin = "round";
    for (const [p, o] of this.v.uzakYesil) { x.beginPath(); yol(p); x.fillStyle = o ? "#00ff00" : "#000000"; x.fill(); } for (const [k, p] of this.v.alan) if (k === "orman") { x.beginPath(); yol(p); x.fillStyle = "#00ff00"; x.fill(); }
    // on binlerce noktayı tek yola eklemek noktadan noktaya yavaşlıyor (yarım saniye); yüzer binalık parçalar birleştirilir, resim aynıdır
    const B = new Path2D(), L = [...this.v.uzakBina.map((b) => b[1]), ...this.v.bina.map((b) => b.p)]; for (let i = 0; i < L.length; i += 100) { const q = new Path2D(); for (const p of L.slice(i, i + 100)) { for (let k = 0; k < p.length; k += 2) k ? q.lineTo(p[k], p[k + 1]) : q.moveTo(p[k], p[k + 1]); q.closePath(); } B.addPath(q); }
    x.fillStyle = x.strokeStyle = "#0000ff"; x.fill(B); x.globalAlpha = 0.5; for (const w of [34, 14]) { x.lineWidth = w; x.stroke(B); }
    return c;
  }

  /** Harita ve uydu verisindeki tekneler bina sanılmış olabilir: her yanı 30 m deniz olan bina çizilmez. Kıyıdaki iskele ve yalılar kalır. */
  denizAyikla() {
    const { v } = this; if (!v.su?.some((s) => s[1])) return; const deniz = (p) => { let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } x *= 2 / p.length; y *= 2 / p.length; return [[0, 0], [30, 0], [-30, 0], [0, 30], [0, -30], [21, 21], [-21, 21], [21, -21], [-21, -21]].every(([a, b]) => Math.max(Math.abs(x + a), Math.abs(y + b)) < v.arazi.yari - 8 && this.suda(x + a, y + b)); };
    const bina = v.bina.filter((b) => b.ad || !deniz(b.p)), uzakBina = v.uzakBina.filter((b) => !deniz(b[1])); if (bina.length < v.bina.length || uzakBina.length < v.uzakBina.length) this.v = { ...v, bina, uzakBina };
  }
  suda(x, y) {
    const n = 1024, { yari } = this.v.arazi; if (!this.suV) { const c = this.suMaskesi(n); this.suH = { v: this.v, c }; this.suV = c.getContext("2d").getImageData(0, 0, n, n).data; }
    const k = (a, b) => this.suV[(sinir(((yari - b) / (2 * yari)) * n | 0, 0, n - 1) * n + sinir(((a + yari) / (2 * yari)) * n | 0, 0, n - 1)) * 4] > 100; return k(x, y) || k(x + 4, y) || k(x - 4, y) || k(x, y + 4) || k(x, y - 4);
  }

  /* ---- Serpiştirme: ağaç, mezar taşı, lamba, araba ---- */
  /** Yerleşim payı (0-255): uzak arazi maskesinin mavisi */
  yerlesim(x, y) { this.suda(0, 0); const { yari } = this.v.arazi; return this.suV[(sinir((((yari - y) / (2 * yari)) * 1024) | 0, 0, 1023) * 1024 + sinir((((x + yari) / (2 * yari)) * 1024) | 0, 0, 1023)) * 4 + 2]; }
  /** Doğal örtü: ormanda taçları değen dolgu, çalı, kaya, kavak dizisi, zeytinlik ve fıstıklık. Hepsi üç ağaç listesine yazılır ki elle modellerin ayıklaması bunlara da işlesin. */
  dogaEk(A, ik, { engel, bos, onde, tur, kirsal }) {
    const m = this.merkez, bit = iklim(this.t.il).bit, r = rasgele(733), cep = this.cep, kat = cep > 1 ? 0.3 : cep ? 0.65 : this.hafif ? 0.8 : 1, HU = 3.1, dolu = new Set(), hk = (x, y) => Math.floor(x / HU) + "_" + Math.floor(y / HU);
    const kar = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }, gur = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = yumusak(0, 1, x - i), b = yumusak(0, 1, y - j), u = kar(i, j), v = kar(i, j + 1); return (u + (kar(i + 1, j) - u) * a) * (1 - b) + (v + (kar(i + 1, j + 1) - v) * a) * b; };
    const yakinVar = (x, y, c) => { for (let a = -c; a <= c; a++) for (let b = -c; b <= c; b++) if (dolu.has(hk(x + a * HU, y + b * HU))) return true; return false; }, koy = (x, y) => dolu.add(hk(x, y)); for (const k of ["cinar", "servi", "cam"]) for (const q of A[k]) koy(q[0], q[1]);
    const alan = [...(this.asil?.alan || []).map((a) => a[1]), ...(this.asil?.dolu || [])], temiz = (x, y, q) => Math.hypot(x - m[0], y - m[1]) > this.yari + q && !engel(x, y, q) && !alan.some((p) => icinde(p, x, y)), dogal = (x, y, k) => k === 4 || (!k && this.yerlesim(x, y) < 40), islak = bit[0] > 0.9;
    // Orman dolgusu; nemli iklimde haritada çizilmemiş yamaç da ağaçlıktır
    let n = 0; const EN = (islak ? 6800 : 4200) * kat; for (let i = 0; i < 60000 && n < EN; i++) {
      const f = r() * 6.283, q = 12 + (R * 1.3) * r() ** 0.8, x = m[0] + Math.cos(f) * q, y = m[1] + Math.sin(f) * q, s = r(), v = r(); if (Math.max(Math.abs(x), Math.abs(y)) > R - 6) continue; const k = this.yerde(x, y); if (k !== 4 && !(islak && !k)) continue; if (!dogal(x, y, k)) continue;
      const g = gur(x / 70 + 3, y / 70) * 0.6 + gur(x / 21 + 9, y / 21) * 0.4, es = k === 4 ? (islak ? 0.1 : 0.3) : 0.17; if (s > yumusak(es, es + 0.22, g) || yakinVar(x, y, q < 200 ? 0 : v < 0.5 ? 1 : 0) || !bos(x, y, 2.4) || !temiz(x, y, k === 4 ? 6 : 13) || onde(x, y, 6)) continue;
      A.cinar.push([x, y, (0.5 + 0.5 * yumusak(es, es + 0.4, g)) * (0.72 + 0.5 * v) * (islak ? 1.22 : 1), tur("orman", x, y)]); koy(x, y); n++; }
    // Dizi kavaklar (bozkırda dere ve tarla kenarı), dikme zeytinlik ve fıstıklık
    if (/^(ic|dogu)$/.test(ik)) for (let i = 0, d = 0; i < 160 && d < 7; i++) { const f = r() * 6.283, q = 70 + 330 * r(), x0 = m[0] + Math.cos(f) * q, y0 = m[1] + Math.sin(f) * q; if (!dogal(x0, y0, this.yerde(x0, y0)) || onde(x0, y0, 60)) continue; const gx = this.ham(x0 + 8, y0) - this.ham(x0 - 8, y0), gy = this.ham(x0, y0 + 8) - this.ham(x0, y0 - 8), a = Math.atan2(gx, -gy) + (r() - 0.5) * 0.3, N = 9 + ((r() * 17) | 0), sb = 0.7 + r() * 0.35; let kon = 0;
      for (let j = 0; j < N; j++) { const x = x0 + Math.cos(a) * j * 2.7 + (r() - 0.5) * 0.7, y = y0 + Math.sin(a) * j * 2.7 + (r() - 0.5) * 0.7, k = this.yerde(x, y); if ((k && k !== 4 && k !== 5) || Math.max(Math.abs(x), Math.abs(y)) > R - 6 || !bos(x, y, 2) || !temiz(x, y, 12) || onde(x, y, 60) || r() < 0.08) continue; A.cinar.push([x, y, sb * (0.82 + r() * 0.3), "kavak"]); koy(x, y); kon++; } if (kon > 4) d++; }
    if (/^(akdeniz|guneydogu)$/.test(ik)) for (let i = 0, d = 0; i < 160 && d < 6; i++) { const f = r() * 6.283, q = 60 + 360 * r(), x0 = m[0] + Math.cos(f) * q, y0 = m[1] + Math.sin(f) * q, a = r() * 1.57, ca = Math.cos(a), sa = Math.sin(a); if (this.yerde(x0, y0) || !dogal(x0, y0, 0)) continue; let kon = 0; const t = ik === "akdeniz" || r() < 0.35 ? "zeytin" : "badem";
      for (let j = -4; j < 5; j++) for (let l = -3; l < 4; l++) { const X = j * 6.6 + (r() - 0.5) * 1.3, Y = l * 6.6 + (r() - 0.5) * 1.3, x = x0 + X * ca - Y * sa, y = y0 + X * sa + Y * ca; if (this.yerde(x, y) || Math.max(Math.abs(x), Math.abs(y)) > R - 6 || !bos(x, y, 2.2) || !temiz(x, y, 10) || onde(x, y, 4) || yakinVar(x, y, 1) || r() < 0.1) continue; A.cinar.push([x, y, 0.72 + r() * 0.42, t]); koy(x, y); kon++; } if (kon > 12) d++; }
    // Çalı ve taş: türbeye yaklaştıkça sık; öbek öbek
    const CN = 1500 * kat * (0.35 + bit[1] * 0.75) * (islak ? 1.9 : 1), KN = 900 * kat * bit[3], cad = { ic: "cali", dogu: "geven" }[ik] || "cali"; let c = 0, t = 0; for (let i = 0; i < 34000 && (c < CN || t < KN); i++) {
      const f = r() * 6.283, q = 5 + 235 * r() ** 0.85, x = m[0] + Math.cos(f) * q, y = m[1] + Math.sin(f) * q, s = r(), v = r(), k = this.yerde(x, y); if (!dogal(x, y, k) || Math.max(Math.abs(x), Math.abs(y)) > R - 6 || !bos(x, y, 1.2) || this.yerde(x + 1, y) === 1 || this.yerde(x - 1, y) === 1) continue; const eg = Math.hypot(this.ham(x + 6, y) - this.ham(x - 6, y), this.ham(x, y + 6) - this.ham(x, y - 6)) / 12, duzluk = !kirsal && !k && eg < 0.09; if (duzluk && v * 3 > 1) continue; const g = gur(x / 26 + 40, y / 26) * 0.55 + gur(x / 8, y / 8 + 7) * 0.45;
      if (s < 0.6) { if (c < CN && v < yumusak(0.34, 0.66, g) && temiz(x, y, 7) && !(onde(x, y, 0) && q < 22)) { const u = r(); A.cinar.push([x, y, (0.35 + u * u * 1.05) * (q < 30 ? 0.7 : 1), cad === "cali" && /ic|guneydogu/.test(ik) && kar(x, y) < 0.45 ? "geven" : cad]); c++; } }
      else if (!duzluk && t < KN && v < yumusak(0.4, 0.62, 1 - g) && temiz(x, y, 5)) { const u = r(); A.cinar.push([x, y, 0.12 + u ** 4 * 0.75, "kaya"]); t++; } }
  }
  serpistir(bakis) {
    const r = this.r, m = this.merkez, A = { cinar: [], servi: [], cam: [], uzak: [] }, tas = [], lamba = [], araba = [], ot = [];
    // Kamera ile türbenin arasını açık tut
    const engel = (x, y, q = 3.5) => { const dx = x - m[0], dy = y - m[1], d = Math.hypot(dx, dy); if (d < this.yari + q) return true; if (!bakis || d > bakis[2] + 6) return false; const a = (dx * bakis[0] + dy * bakis[1]) / d; return a > 0.86 && d < 46; };
    const bos = (x, y, q = 1.6) => !this.suda(x, y) && !this.bina(x, y) && !this.bina(x + q, y) && !this.bina(x - q, y) && !this.bina(x, y + q) && !this.bina(x, y - q);
    // Dördüncü öge türdür (iklime göre); elle yazılmış listelerde tür yoktur, adıyla çizilir. Bakışın önünde yüksek tür kullanılmaz
    const ik = iklimAdi(this.t.il), kr = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); }, onde = (x, y, ek = 10) => { const dx = x - m[0], dy = y - m[1], d = Math.hypot(dx, dy); return !!bakis && d < bakis[2] + ek && (dx * bakis[0] + dy * bakis[1]) / (d || 1) > 0.76; }, YUKSEK = /gurgen|kavak|ladin|karacam|kizilcam/, tur = (yer, x, y, ad) => { const t = ad || turSec(ik, yer, x, y, kr(x, y)); return YUKSEK.test(t) && onde(x, y) ? (ik === "karadeniz" ? "ihlamur" : "mese") : t; };
    if (this.asil) for (const [t, x, y, s] of this.asil.agac) A[t].push([x, y, s]);
    for (const [t, x, y, s] of this.ekAgac) if (bos(x, y, 0.6) && !(bakis && ((x - m[0]) * bakis[0] + (y - m[1]) * bakis[1]) / Math.hypot(x - m[0], y - m[1]) > 0.3)) A[t].push([x, y, s]);
    for (let i = 0; i < this.v.agac.length; i += 2) { const x = this.v.agac[i], y = this.v.agac[i + 1]; if (Math.max(Math.abs(x), Math.abs(y)) < R - 5 && !engel(x, y, 2) && !this.bina(x, y)) A.cinar.push([x, y, 0.75 + r() * 0.6, tur("park", x, y)]); }
    const kirsal = this.t.kirsal || this.t.id === "kirklar-sultan" || this.t.id === "hz-yusa";
    for (let i = 0; i < 26000; i++) {
      const u = r(), q = R * 0.99 * (u < 0.45 ? 0.36 : 1), x = (r() * 2 - 1) * q, y = (r() * 2 - 1) * q, k = this.yerde(x, y), s = r(); if (k === 1 || k === 2 || k === 6 || !bos(x, y)) continue; const top = A.cinar.length + A.servi.length + A.cam.length; if (top > 1500) break;
      if (k === 3 && s < 0.085 && !engel(x, y)) (r() < 0.75 ? A.servi : A.cinar).push([x, y, 0.65 + r() * 0.6, tur("park", x, y)]);
      else if (k === 4 && s < 0.17 && !engel(x, y)) (r() < 0.45 ? A.cam : A.cinar).push([x, y, 0.7 + r() * 0.65, tur("orman", x, y)]);
      else if (k === 5 && s < 0.055 && !engel(x, y)) (r() < 0.2 ? A.servi : A.cinar).push([x, y, 0.6 + r() * 0.6, tur("park", x, y)]);
      else if (!k && s < (kirsal ? 0.06 : 0.032) && bos(x, y, 3) && !engel(x, y, 5)) (r() < 0.25 ? A.cam : A.cinar).push([x, y, 0.5 + r() * 0.5, tur("kir", x, y)]);
    }
    for (const q of A.servi) if (q[3]) q[3] = "servi"; for (const q of A.cam) if (q[3]) q[3] = kr(q[1], q[0]) < 0.6 ? tur("orman", q[0], q[1], igneli(ik)) : q[3];
    this.dogaEk(A, ik, { engel, bos, onde, tur, kirsal });
    // Türbe çevresinde iç içe geçmiş serpme ağaç seyreltilir (elle dizilenler kalır, onlara da yanaşılmaz)
    { const kon = [], AL = ["cinar", "servi", "cam"], yak = (q) => Math.hypot(q[0] - m[0], q[1] - m[1]) < 120, agac = (q) => !/^(cali|geven|kaya)$/.test(q[3] || ""); for (const k of AL) for (const q of A[k]) if (!q[3] && yak(q)) kon.push(q);
      for (const k of AL) A[k] = A[k].filter((q) => { if (!q[3] || !agac(q) || !yak(q)) return true; if (kon.some((p) => Math.abs(p[0] - q[0]) < 3.2 && Math.hypot(p[0] - q[0], p[1] - q[1]) < 3.2)) return false; kon.push(q); return true; }); }
    // Yukarıdan bakış çizgisini kesen serpme ağaç konmaz (elle dizilenlere dokunulmaz)
    if (bakis) { const BOY = { cinar: 10, ihlamur: 9.5, gurgen: 11.2, mese: 7, cam: 9.5, karacam: 12.5, kizilcam: 10.5, ladin: 16, kavak: 15, servi: 11.5, zeytin: 4.7, badem: 4.7 }, h0 = this.h(...m); for (const k of ["cinar", "servi", "cam"]) A[k] = A[k].filter(([x, y, b, t]) => { if (!t || t === "kaya") return true; const dx = x - m[0], dy = y - m[1], d = dx * bakis[0] + dy * bakis[1]; return d < 0 || d > 230 || Math.abs(dx * bakis[1] - dy * bakis[0]) > this.yari + 7 || this.h(x, y) + (BOY[t] || 1.3) * b < h0 + (d > 95 ? 0.5 * d + 8 : 0.68 * d); }); }
    for (let i = 0; i < 60000 && tas.length < 2600; i++) { const q = i < 26000 ? 110 : 400, x = m[0] + (r() * 2 - 1) * q, y = m[1] + (r() * 2 - 1) * q; if (this.yerde(x, y) === 3 && bos(x, y, 0.9) && Math.hypot(x - m[0], y - m[1]) > (this.asil ? 3 : this.yari + 4.5)) tas.push([Math.round(x / 1.5) * 1.5 + r() * 0.4, Math.round(y / 2.1) * 2.1 + r() * 0.4, 0.75 + r() * 0.6, (r() - 0.5) * 0.5, r() < 0.4 ? 1 : 0]); }
    for (let i = 0; i < 30000 && ot.length < 5200; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 95, x = m[0] + Math.cos(a) * q, y = m[1] + Math.sin(a) * q, k = this.yerde(x, y); if ((k === 3 || k === 4 || k === 5 || (!k && (kirsal || this.yerlesim(x, y) < 40))) && !this.bina(x, y) && q > this.yari + 6 && !this.suda(x, y)) ot.push([x, y, 0.35 + r() * 0.5]); }
    for (const y of this.yollar) {
      if (y.alan || /path|track|steps|cycleway/.test(y.tur)) continue; let d = r() * 14; const arabali = /residential|living|tertiary|unclassified/.test(y.tur);
      for (let i = 1; i < y.p.length; i++) {
        const [a, b] = [y.p[i - 1], y.p[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]];
        for (; d < L; d += 27) { const x = a[0] + u[0] * d + n[0] * (y.en / 2 + 0.7), z = a[1] + u[1] * d + n[1] * (y.en / 2 + 0.7); if (Math.max(Math.abs(x), Math.abs(z)) < R - 4 && !this.bina(x, z) && this.yerde(x, z) !== 1 && this.yerde(x, z) !== 3 && !(bakis && Math.hypot(x - m[0] - bakis[0] * bakis[2], z - m[1] - bakis[1] * bakis[2]) < 6) && !(this.asil?.on && ((dx, dz, f) => { const o = dx * f[0] + dz * f[1]; return o > -1 && o < this.asil.yari + 9 && Math.abs(dx * f[1] - dz * f[0]) < 3.2; })(x - m[0], z - m[1], this.asil.on)) /* türbe kapısının önü açık kalsın */ && lamba.length < 420 && !lamba.some((q) => Math.hypot(q[0] - x, q[1] - z) < 13)) lamba.push([x, z]); } d -= L;
        if (arabali && y.en > 4.4) for (let e = 6; e < L - 6; e += 5.4) if (r() < 0.36) { const o = y.en / 2 - 1.05, x = a[0] + u[0] * e + n[0] * o, z = a[1] + u[1] * e + n[1] * o; if (Math.hypot(x, z) < 330 && !this.bina(x, z) && Math.hypot(x - m[0], z - m[1]) > this.yari + 9 && this.yerde(x, z) !== 3 && araba.length < 260) araba.push([x, z, Math.atan2(u[1], u[0])]); }
      }
    }
    // Uzak ormanlar
    const { yari } = this.v.arazi, O = this.v.uzakYesil.filter((a) => a[1]).map((a) => ikili(a[0])), ak = O.map((p) => Math.abs(alan(p))), T = ak.reduce((a, b) => a + b, 0);
    // Öbek öbek ve karışık boyda: sık yerde büyük ağaçlar, kenarda seyrek ve bodur; yakın yamaçlar daha sık (uzağını gölgelendirici çizer)
    const ur = rasgele(311), kar = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }, gur = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = yumusak(0, 1, x - i), b = yumusak(0, 1, y - j), u = kar(i, j), v = kar(i, j + 1); return (u + (kar(i + 1, j) - u) * a) * (1 - b) + (v + (kar(i + 1, j + 1) - v) * a) * b; };
    O.forEach((p, i) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [a, b] of p) { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); } const n = Math.min(ak[i] / 95, (7500 * ak[i]) / T); for (let k = 0, d = 0; k < n && d < n * 9; d++) { const x = x0 + ur() * (x1 - x0), y = y0 + ur() * (y1 - y0), q = Math.hypot(x, y), g = gur(x / 85, y / 85) * 0.6 + gur(x / 24 + 9, y / 24) * 0.4, s = ur(); if (Math.max(Math.abs(x), Math.abs(y)) < R || q > yari * 0.97 || s > yumusak(0.3, 0.62, g) * (q < 1300 ? 1 : 0.55) + 0.04 || !icinde(p, x, y) || this.suda(x, y)) continue; A.uzak.push([x, y, 0.5 + yumusak(0.35, 0.75, g) * 0.55 + ur() * ur() * 0.6, turSec(ik, "orman", x, y, kr(x, y))]); k++; } });
    // Nemli iklimde (Karadeniz) haritada çizilmemiş yamaçlar da ağaçlıktır: yerleşim, yol ve su dışında, eğimli yerde öbekler
    if (iklim(this.t.il).bit[0] > 0.9) { this.suda(0, 0); const son = Math.min(this.cep ? 8600 : 12000, A.uzak.length + (this.cep ? 1600 : this.hafif ? 3200 : 5000)), yerlesim = (x, y) => this.suV[(sinir(((yari - y) / (2 * yari)) * 1024 | 0, 0, 1023) * 1024 + sinir(((x + yari) / (2 * yari)) * 1024 | 0, 0, 1023)) * 4 + 2] > 40;
      for (let d = 0; d < 40000 && A.uzak.length < son; d++) { const f = ur() * 6.283, q = 135 + 1345 * ur() ** 1.4, x = Math.cos(f) * q, y = Math.sin(f) * q, g = gur(x / 95, y / 95) * 0.6 + gur(x / 26 + 9, y / 26) * 0.4, k = this.yerde(x, y); if (ur() > yumusak(0.36, 0.6, g) || (k && k !== 4) || this.bina(x, y) || yerlesim(x, y) || this.suda(x, y) || Math.hypot(this.ham(x + 15, y) - this.ham(x - 15, y), this.ham(x, y + 15) - this.ham(x, y - 15)) < 3.6) continue; A.uzak.push([x, y, 0.5 + yumusak(0.4, 0.75, g) * 0.5 + ur() * ur() * 0.55, turSec(ik, "orman", x, y, kr(x, y))]); } }
    // Hareketli araçların güzergâhları
    const hat = this.yollar.filter((y) => /primary$|secondary$|tertiary$|trunk$/.test(y.tur) && !y.alan).map((y) => { let L = 0; const s = [0]; for (let i = 1; i < y.p.length; i++) s.push((L += Math.hypot(y.p[i][0] - y.p[i - 1][0], y.p[i][1] - y.p[i - 1][1]))); return { p: y.p, s, L, en: y.en }; }).filter((h) => h.L > 45);
    // Otlar: türbeye yakın yerde sık, uzaklaştıkça seyrek gerçek ot sapları
    const cr = rasgele(97), cimen = [], CN = this.cimenSay || 15000; for (let i = 0; i < CN * 5 && cimen.length < CN; i++) { const a = cr() * 6.283, q = cr() ** 0.72 * 62, x = m[0] + Math.cos(a) * q, y = m[1] + Math.sin(a) * q, k = this.yerde(x, y), v = cr(); if ((k === 3 || k === 5 || (k === 4 && v < 0.45) || ((kirsal || (!k && this.yerlesim(x, y) < 40)) && !k && v < 0.8)) && !this.bina(x, y) && !this.suda(x, y) && q > this.yari + 1.2 && !(this.asil?.alan || []).some(([c, p]) => c !== "mezarlik" && c !== "cim" && icinde(p, x, y))) cimen.push([x, y, 0.55 + cr() * 0.75, cr()]); }
    // Bugünkü mezarlar: mermer çerçeveli, kıbleye dik, sıra sıra. İstanbul'un eski hazirelerinde Osmanlı taşları ağır basar.
    const yeni = []; let eski = tas; if (this.t.y && tas.length) {
      const [bo, en] = this.t.konum.map((q) => (q * Math.PI) / 180), kb = 0.6948, kl = 0.3738, kz = Math.atan2(Math.sin(kb - bo), Math.cos(en) * Math.tan(kl) - Math.sin(en) * Math.cos(kb - bo)), K = [Math.sin(kz), Math.cos(kz)], U = [-K[1], K[0]], pay = this.asil?.eskiMezar ? 0 : /^(İstanbul|Edirne)$/.test(this.t.il || "") ? 0.3 : /^Bursa$/.test(this.t.il || "") ? 0.55 : 0.86, dolu = new Set();
      eski = []; for (const q of tas) { if (cr() > pay) { eski.push(q); continue; } const a = q[0] * U[0] + q[1] * U[1], b = q[0] * K[0] + q[1] * K[1], i = Math.round(a / 2.9), j = Math.round(b / 1.75), k = i + "_" + j; if (dolu.has(k)) continue; dolu.add(k); if (Math.sin(i * 1.7 + j * 0.31) + Math.sin(j * 0.9 - i * 0.6) + cr() * 1.6 < 0.35) continue; const x = U[0] * (i * 2.9 + (cr() - 0.5) * 0.3) + K[0] * j * 1.75, y = U[1] * (i * 2.9 + (cr() - 0.5) * 0.3) + K[1] * j * 1.75; if (this.yerde(x, y) === 3 && !this.bina(x, y) && Math.hypot(x - m[0], y - m[1]) > this.yari + 3.4) yeni.push([x, y, Math.atan2(U[1], U[0]), cr()]); }
      // Uzun eski taş, alçak mermer çerçevenin üstüne binerse uzaktan haç gibi görünür: çerçevelere yakın olanlar konmaz
      const HU = 3, hz = new Map(), hk = (x, y) => Math.floor(x / HU) + "_" + Math.floor(y / HU); for (const q of yeni) { const k = hk(q[0], q[1]); hz.has(k) ? hz.get(k).push(q) : hz.set(k, [q]); }
      eski = eski.filter((q) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const r of hz.get(hk(q[0] + a * HU, q[1] + b * HU)) || []) if (Math.hypot(r[0] - q[0], r[1] - q[1]) < 2.1) return false; return true; });
    }
    return { agac: A, tas: eski, yeni, cimen, lamba, araba, ot: ot.filter((q) => Math.hypot(q[0] - m[0], q[1] - m[1]) > 48), hat };
  }

  // Türbeyi en iyi gören kamera konumu
  bakisBul() {
    if (this.asil) { this.asil.bakisSec?.(); const { u, e, d } = this.asil.bakis, l = Math.hypot(...u); return { u: u.map((q) => q / l), e, d }; }
    const m = this.merkez, y0 = this.kh, H = (this.tepe || y0 + 8) - y0, acikYer = this.t.model === "acik" || this.t.model === "uzun", d = Math.max(20, this.yari * (acikYer ? 2.05 : 2.5) + H * 1.25), ideal = acikYer ? 0.44 : 0.3, kenar = acikYer ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.24, -0.12, 0, 0.12, 0.24]; let en = null;
    for (let i = 0; i < 36; i++) for (const e of [0.2, 0.32, 0.46, 0.62]) { const a = (i / 36) * 6.2832, u = [Math.cos(a), Math.sin(a)]; let ka = 0; for (let q = this.yari + 2; q < d; q += 1) for (const k of kenar) { const w = k * this.yari * 2.6 * (1 - (q / d) * 0.75), x = m[0] + u[0] * q - u[1] * w, y = m[1] + u[1] * q + u[0] * w, b = this.bina(x, y); if (b && this.h(x, y) + b > y0 + H * 0.3 + q * Math.tan(e) * 0.95) ka++; } const x = m[0] + u[0] * d, y = m[1] + u[1] * d, zemin = this.h(x, y) - y0, su = [500, 800, 1200].filter((q) => this.ham(m[0] - u[0] * q, m[1] - u[1] * q) < 2).length * 0.22, puan = su - ka * 0.12 - Math.abs(e - ideal) * 1.3 + 0.75 * (u[0] * this.on[0] + u[1] * this.on[1]) - (zemin > d * Math.tan(e) ? 3 : 0); if (!en || puan > en.puan) en = { puan, u, e, d }; }
    return en;
  }
}
