// Ziyaret yolu: sahnenin gerçek yüzeylerinden 10 cm'lik bir plan çıkarır ve duraklar arasında insan gibi yürünen yolu bulur.
// Duvar pahalı, kapı kanadı ucuz, boşluk bedavadır; yol bu yüzden kapıdan geçer. Yükseklik yerdeki döşemeyi, basamağı izler.
const B = 0.15, YUM = /ahsap|ahşap|kapi|demir|tunc|pirinc|bronz|kanat|perde|cam(?!i)/i, GEC = /yaprak|ot$|cimen|cicek|golge|isik|alev/i;
const SURE = 12; // ms: plan arka planda parça parça çıkarılır
const bekle = () => new Promise((r) => setTimeout(r, 0));

/** Durakları göz hizasında verir: bazı modeller durağa göz yerine yer kotu yazmıştır; durakların çoğu öyleyse hepsi insan boyuna kalkar */
export function duraklar(s) {
  const D = s.asil.ziyaret(), al = (q) => { const u = q[2] - s.h(q[0], q[1]); return u > -0.35 && u < 0.7; }, A = D.filter((d) => al(d.yol.at(-1)));
  if (A.length * 2 > D.length) for (const d of A) { const u = 1.65 - d.yol.at(-1)[2] + s.h(...d.yol.at(-1).slice(0, 2)); d.yol = d.yol.map((q) => [q[0], q[1], q[2] + u]); }
  return D;
}
export class Gecit {
  /** s: Sehir (kurulmuş), D: özgün duraklar */
  constructor(s, D, { cep = 0 } = {}) {
    this.s = s; const y = s.asil?.yuru, m = s.merkez, Y = (s.yari || 6) + 16, N = [m]; this.bas = y ? [y[0], y[1]] : [m[0] + s.on[0] * Y, m[1] + s.on[1] * Y]; N.push(this.bas);
    { // Türbe yüksek bir terasın üstündeyse (durakların çoğu asıl zeminden hep aynı kadar yukarıda) zemin o terastır
      const Z = D.map((d) => { const p = d.yol.at(-1); return p[2] - 1.65 - s.h(p[0], p[1]); }), en = Z.map((z) => [Z.filter((q) => Math.abs(q - z) < 0.7).length, z]).filter(([n, z]) => n > 2 && z > 5).sort((a, b) => b[0] - a[0])[0]; if (en) this.teras = en[1] + s.h(...D[Z.indexOf(en[1])].yol.at(-1).slice(0, 2)); }
    // Havadan bakılan durak yere iner: türbeye makul uzaklıkta, bakıldığı yönde
    this.D = D.map((d) => { const p = d.yol.at(-1).slice(), g = Math.max(this.teras ?? -1e9, s.h(p[0], p[1])), e = Math.hypot(p[0] - m[0], p[1] - m[1]); if (e > Y) { p[0] = m[0] + ((p[0] - m[0]) * Y) / e; p[1] = m[1] + ((p[1] - m[1]) * Y) / e; } N.push(p); return { d, p, hava: p[2] - g > 4.2 && e > (s.yari || 6) * 0.9 }; });
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, z] of N) { a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z); } a -= 7; b -= 7; c += 7; d += 7;
    const q = (this.c = Math.max(cep ? 0.13 : 0.1, Math.max(c - a, d - b) / (cep ? 480 : 680))), nx = (this.nx = Math.ceil((c - a) / q)), ny = (this.ny = Math.ceil((d - b) / q)), n = nx * ny; this.x0 = a; this.y0 = b; this.x1 = c; this.y1 = d;
    this.A = new Uint32Array(n * 2); this.K = new Uint32Array(n * 2); this.yon = new Uint8Array(n); this.gh = new Float32Array(n).fill(NaN); // A: dolu küpler, K: sert (taş) küpler, yon: yüzeyin baktığı yönler
    const w = (this.w4 = (nx >> 2) + 1), h = (ny >> 2) + 1; this.tab = new Int16Array(w * h); let en = 1e9, ust = -1e9; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const h0 = s.h(a + (i * 4 + 2) * q, b + (j * 4 + 2) * q), g = this.teras > h0 + 2.5 ? this.teras : h0; this.tab[j * w + i] = Math.floor((g - 3.3) / B); en = Math.min(en, g); ust = Math.max(ust, g); } this.z0 = en - 3.4; this.z1 = ust + 6.4; this.ucgen = 0;
  }
  /** serpistir() sonucundan gövde yerleri [x, y, yarıçap] */
  static agaclar(d) { return ["cinar", "servi", "cam"].flatMap((a) => (d.agac[a] || []).filter((q) => q[3] !== "kaya").map(([x, y, b]) => [x, y, (a === "servi" ? 0.75 : 0.55) * Math.max(0.6, b)])); }
  taban(k) { const j = (k / this.nx) | 0; return this.tab[(j >> 2) * this.w4 + ((k - j * this.nx) >> 2)]; }
  hucre(x, y) { const i = ((x - this.x0) / this.c) | 0, j = ((y - this.y0) / this.c) | 0; return x < this.x0 || y < this.y0 || i >= this.nx || j >= this.ny ? -1 : j * this.nx + i; }
  yer(k) { return [this.x0 + ((k % this.nx) + 0.5) * this.c, this.y0 + (((k / this.nx) | 0) + 0.5) * this.c]; }
  zemin(k) { let g = this.gh[k]; if (g !== g) { const [x, y] = this.yer(k); g = this.gh[k] = this.s.h(x, y); } return g; }

  /** Bir katmanın üçgenlerini plana işler (geometri dünya koordinatındadır) */
  async ekle(ad, g, ara) {
    if (GEC.test(ad)) return; const P = g.attributes.position?.array, N = g.attributes.normal?.array, I = g.index?.array; if (!P) return; const n = I ? I.length : P.length / 3, { x0, x1, z0, z1 } = this, Y0 = -this.y1, Y1 = -this.y0, sert = !YUM.test(ad), ad2 = this.c * 0.72; let t0 = performance.now();
    for (let q = 0; q < n; q += 3) {
      const a = (I ? I[q] : q) * 3, b = (I ? I[q + 1] : q + 1) * 3, c = (I ? I[q + 2] : q + 2) * 3, ax = P[a], bx = P[b], cx = P[c]; if ((ax < x0 && bx < x0 && cx < x0) || (ax > x1 && bx > x1 && cx > x1)) continue;
      const az = P[a + 2], bz = P[b + 2], cz = P[c + 2]; if ((az < Y0 && bz < Y0 && cz < Y0) || (az > Y1 && bz > Y1 && cz > Y1)) continue; const ay = P[a + 1], by = P[b + 1], cy = P[c + 1]; if ((ay < z0 && by < z0 && cy < z0) || (ay > z1 && by > z1 && cy > z1)) continue;
      let o = 0; if (N) { const nx = N[a] + N[b] + N[c], ny = N[a + 1] + N[b + 1] + N[c + 1], nz = -(N[a + 2] + N[b + 2] + N[c + 2]); if (Math.abs(ny) < 1.5 && Math.abs(nx) + Math.abs(nz) > 0.5) o = 1 << (Math.round(Math.atan2(nz, nx) / 0.785398 + 8) & 7); }
      this.ucgen++; this.isle(ax, -az, ay, bx, -bz, by, cx, -cz, cy, sert, o, ad2, 0);
      if (ara && (q & 1023) === 0 && performance.now() - t0 > SURE) { await bekle(); if (ara() === false) return; t0 = performance.now(); }
    }
  }
  isle(ax, ay, az, bx, by, bz, cx, cy, cz, sert, o, ad, der) {
    const { x0, y0, x1, y1 } = this; if (Math.min(ax, bx, cx) > x1 || Math.max(ax, bx, cx) < x0 || Math.min(ay, by, cy) > y1 || Math.max(ay, by, cy) < y0) return;
    if (!(Math.abs(ax) + Math.abs(ay) + Math.abs(az) + Math.abs(bx) + Math.abs(by) + Math.abs(bz) + Math.abs(cx) + Math.abs(cy) + Math.abs(cz) < 1e6)) return; // bozuk köşe
    const e1 = Math.hypot(bx - ax, by - ay, bz - az), e2 = Math.hypot(cx - bx, cy - by, cz - bz), e3 = Math.hypot(ax - cx, ay - cy, az - cz), L = Math.max(e1, e2, e3);
    if (L > 3 && der < 30) { // en uzun kenarından böl: dışarıda kalan yarı atılır
      if (L === e1) { const x = (ax + bx) / 2, y = (ay + by) / 2, z = (az + bz) / 2; this.isle(ax, ay, az, x, y, z, cx, cy, cz, sert, o, ad, der + 1); this.isle(x, y, z, bx, by, bz, cx, cy, cz, sert, o, ad, der + 1); }
      else if (L === e2) { const x = (bx + cx) / 2, y = (by + cy) / 2, z = (bz + cz) / 2; this.isle(ax, ay, az, bx, by, bz, x, y, z, sert, o, ad, der + 1); this.isle(ax, ay, az, x, y, z, cx, cy, cz, sert, o, ad, der + 1); }
      else { const x = (ax + cx) / 2, y = (ay + cy) / 2, z = (az + cz) / 2; this.isle(ax, ay, az, bx, by, bz, x, y, z, sert, o, ad, der + 1); this.isle(x, y, z, bx, by, bz, cx, cy, cz, sert, o, ad, der + 1); } return; }
    const u = Math.max(1, Math.ceil(e1 / ad)), w = Math.max(1, Math.ceil(Math.max(e3, e2) / ad)); // a ile bc arasında satır satır örnekle
    for (let i = 0; i <= w; i++) { const t = i / w, sx = ax + (cx - ax) * t, sy = ay + (cy - ay) * t, sz = az + (cz - az) * t, ex = bx + (cx - bx) * t, ey = by + (cy - by) * t, ez = bz + (cz - bz) * t, m = Math.max(1, Math.ceil(u * (1 - t))); for (let j = 0; j <= m; j++) { const f = j / m; this.koy(sx + (ex - sx) * f, sy + (ey - sy) * f, sz + (ez - sz) * f, sert, o); } }
  }
  koy(x, y, z, sert, o) {
    const i = ((x - this.x0) / this.c) | 0, j = ((y - this.y0) / this.c) | 0; if (x < this.x0 || y < this.y0 || i >= this.nx || j >= this.ny) return; const b = Math.floor(z / B) - this.tab[(j >> 2) * this.w4 + (i >> 2)]; if (b < 0 || b > 63) return;
    const k = j * this.nx + i, q = k * 2 + (b >> 5), m = 1 << (b & 31); this.A[q] |= m; if (sert) this.K[q] |= m; if (o && sert) this.yon[k] |= o;
  }
  /** İçi boş örülmüş duvarın içini doldurur: birbirine ters bakan iki yüz arasında en çok 1,5 m varsa araları doludur */
  async bitir(ara) {
    const { nx, ny, A, K, yon, c } = this, uz = Math.ceil(1.5 / c), DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1], F = (this.F = new Uint32Array(A.length)); let t0 = performance.now();
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) { const k = j * nx + i, o = yon[k]; if (!o) continue; for (let d = 0; d < 8; d++) { if (!(o & (1 << d))) continue; const dx = -DX[d], dy = -DY[d], t = (d + 4) & 7, ter = (1 << t) | (1 << ((t + 1) & 7)) | (1 << ((t + 7) & 7)), son = dx && dy ? (uz * 0.71) | 0 : uz; for (let n = 1; n <= son; n++) { const x = i + dx * n, y = j + dy * n; if (x < 1 || y < 1 || x >= nx - 1 || y >= ny - 1) break; const q = y * nx + x; if (!(yon[q] & ter) || this.taban(q) !== this.taban(k)) continue; const a = K[k * 2] & K[q * 2], b = K[k * 2 + 1] & K[q * 2 + 1]; if (!a && !b) continue; if (n * c > 0.45 && o & ter && yon[q] & (1 << d)) break; /* iki yana birden bakan yüzler kapı pervazıdır: aradaki boşluk duvar değildir */ for (let e = 1; e < n; e++) { const h = ((j + dy * e) * nx + i + dx * e) * 2; F[h] |= a; F[h + 1] |= b; } break; } } }
      if (ara && performance.now() - t0 > SURE) { await bekle(); if (ara() === false) return; t0 = performance.now(); }
    }
    this.yon = null;
  }
  var(D, k, lo, hi) { lo -= this.taban(k); hi -= this.taban(k); if (lo < 0) lo = 0; if (hi > 63) hi = 63; for (let b = lo; b <= hi; b++) if (D[k * 2 + (b >> 5)] & (1 << (b & 31))) return true; return false; }
  /** f yüksekliğinde duran kişinin bedenine değen küpler: 0 boş, 1 kapı ya da ince şey, 2 taş, 3 duvarın içi */
  engel(k, f) { const lo = Math.floor((f + 0.42) / B), hi = Math.floor((f + 1.68) / B); return this.var(this.F, k, lo, hi) ? 3 : this.var(this.K, k, lo, hi) ? 2 : this.var(this.A, k, lo, hi) ? 1 : 0; }
  /** f'den gelen kişinin bu hücrede basacağı yer; basacak yer yoksa null */
  doseme(k, f, in_ = 1.1) {
    const t = this.taban(k), g = this.zemin(k); let en = g <= f + 0.42 ? g : -1e9; for (let b = Math.min(63, Math.floor((f + 0.42) / B) - t), z = Math.max(0, Math.floor((f - in_) / B) - t); b >= z; b--) if (this.A[k * 2 + (b >> 5)] & (1 << (b & 31))) { en = Math.max(en, (b + t + 0.62) * B); break; }
    return en < f - in_ ? null : en;
  }
  /** Adımla çıkılamayan ya da inilemeyen yerde en yakın kat: yüksek eşik, set, merdivensiz kapı */
  siradaki(k, f) {
    const t = this.taban(k), g = this.zemin(k), d = (b) => this.A[k * 2 + (b >> 5)] & (1 << (b & 31)); let en = null; const al = (h) => { if (en === null || Math.abs(h - f) < Math.abs(en - f)) en = h; }; al(g);
    for (let b = Math.max(0, Math.floor((f - 5) / B) - t), u = Math.min(62, Math.floor((f + 4) / B) - t); b <= u; b++) if (d(b) && !d(b + 1)) { const h = (b + t + 0.62) * B; if (h > g - 0.3 && !this.var(this.A, k, b + t + 4, b + t + 11)) al(h); } return en;
  }
  /** Durağın kendi katı: gözün 0,9–3,2 m altındaki döşeme; havada duran bakışta null */
  kat(p) {
    const k = this.hucre(p[0], p[1]); if (k < 0) return null; const t = this.taban(k), g = this.zemin(k); let f = g < p[2] - 0.5 && g > p[2] - 3.2 ? g : null;
    for (let b = Math.min(63, Math.floor((p[2] - 0.9) / B) - t), z = Math.max(0, Math.floor((p[2] - 3.2) / B) - t); b >= z; b--) if (this.A[k * 2 + (b >> 5)] & (1 << (b & 31))) { f = Math.max(f ?? -1e9, (b + t + 0.62) * B); break; }
    return f ?? (g > p[2] + 0.3 || p[2] - g > 8 ? p[2] - 1.6 : null); // ızgaranın görmediği derin ya da yüksek kat
  }
  tavan(k, f) { return this.var(this.A, k, Math.floor((f + 2) / B), 1e4); }

  /** a'dan b'ye en ucuz yürüyüş; f0: başlangıçtaki yer yüksekliği. git: hedefe kadar; bul: ilk uyan hücre */
  async ara(a, f0, b, ara, bul, tavanM = 1e9) {
    const { nx, ny, c } = this, n = nx * ny, G = (this.G ||= new Float32Array(n)), O = (this.O ||= new Int32Array(n)), H = (this.H ||= new Float32Array(n)), S = (this.S ||= new Uint8Array(n)); G.fill(1e9); S.fill(0); let hk = new Float64Array(4096), hv = new Int32Array(4096), hn = 0;
    const it = (m, v) => { if (hn >= hk.length) { const p = new Float64Array(hn * 2), q = new Int32Array(hn * 2); p.set(hk); q.set(hv); hk = p; hv = q; } let i = hn++; while (i) { const u = (i - 1) >> 1; if (hk[u] <= m) break; hk[i] = hk[u]; hv[i] = hv[u]; i = u; } hk[i] = m; hv[i] = v; }, cek = () => { const v = hv[0], m = hk[--hn], w = hv[hn]; let i = 0; for (;;) { let q = i * 2 + 1; if (q >= hn) break; if (q + 1 < hn && hk[q + 1] < hk[q]) q++; if (hk[q] >= m) break; hk[i] = hk[q]; hv[i] = hv[q]; i = q; } hk[i] = m; hv[i] = w; return v; };
    const bx = b >= 0 ? b % nx : 0, by = b >= 0 ? (b / nx) | 0 : 0, tah = (k) => (b < 0 ? 0 : Math.hypot((k % nx) - bx, ((k / nx) | 0) - by) * c), D = [1, -1, nx, -nx, nx + 1, nx - 1, -nx + 1, -nx - 1], r1 = Math.max(1, Math.round(0.2 / c)), r2 = Math.max(2, Math.round(0.42 / c)), R1 = [r1, -r1, r1 * nx, -r1 * nx], q1 = Math.max(1, Math.round(r1 * 0.7)), q2 = Math.round(r2 * 0.7), R2 = [r2, -r2, r2 * nx, -r2 * nx, q2 * (nx + 1), -q2 * (nx + 1), q2 * (nx - 1), -q2 * (nx - 1)]; R1.push(q1 * (nx + 1), -q1 * (nx + 1), q1 * (nx - 1), -q1 * (nx - 1));
    G[a] = 0; O[a] = -1; H[a] = f0; it(tah(a), a); let t0 = performance.now(), say = 0;
    while (hn) {
      const k = cek(); if (S[k]) continue; S[k] = 1; if (k === b || (bul && bul(k, G[k], H[k]))) return k; if (G[k] > tavanM) return -1; if (!(++say & 1023) && ara && performance.now() - t0 > SURE) { await bekle(); if (ara() === false) return -1; t0 = performance.now(); }
      const i = k % nx, j = (k / nx) | 0; if (i < r2 + 2 || j < r2 + 2 || i > nx - r2 - 3 || j > ny - r2 - 3) continue; const f = H[k];
      for (let d = 0; d < 8; d++) {
        const q = k + D[d]; if (S[q]) continue; const L = d < 4 ? c : c * 1.4142; let g = this.doseme(q, f), m = 1; if (g === null) { g = this.siradaki(q, f); m += (this.kapi?.[q] ? 4 : 60) + (Math.abs(g - f) / L) * 14; } else m += Math.abs(g - f) > 0.1 ? Math.min(6, (Math.abs(g - f) / L) * 1.2) : 0; const e = this.engel(q, g); if (e) { const [X, Z] = this.yer(q); m += [0, 45, 130, 500][e] * (this.kapi?.[q] ? 0.06 : 1 + this.sapma(X, Z) ** 2 * 1.5); } if (this.s.suda?.(...this.yer(q))) m += 30; if (this.agac?.[q]) m += 60;
        let y1 = 0, y2 = 0; for (const u of R1) if (this.engel(q + u, g)) y1++; for (const u of R2) if (this.engel(q + u, g)) y2++; m += y1 * 1.3 + y2 * 0.22; const v = G[k] + L * m; if (v < G[q]) { G[q] = v; O[q] = k; H[q] = g; it(v + tah(q), q); }
      }
    } return -1;
  }
  /** Bulunan yolun noktaları [x, y, yer] ve içinden geçilen engeller */
  geri(k) { const L = []; while (k >= 0) { const h = this.H[k]; L.push([...this.yer(k), h, this.engel(k, h) || (this.O[k] >= 0 && Math.abs(h - this.H[this.O[k]]) > 0.5 ? 4 : 0), k]); k = this.O[k]; } return L.reverse(); }

  /** Bütün ziyaret: her durağın yürüyüş noktaları. */
  async yol(ara) {
    const { s, D } = this, son = []; for (const v of s.agacNok || []) this.agacKoy(v); let k0 = this.hucre(...this.bas), f0 = (this.teras !== undefined ? this.doseme(k0, this.teras + 0.1) : null) ?? this.zemin(k0), r = [];
    const basla = (p) => { const k = this.hucre(p[0], p[1]), t = this.taban(k); let f = this.zemin(k); for (let b = Math.min(63, Math.floor((p[2] - 0.9) / B) - t), z = Math.max(0, Math.floor((p[2] - 3.2) / B) - t); b >= z; b--) if (this.A[k * 2 + (b >> 5)] & (1 << (b & 31))) { f = Math.max(f, (b + t + 0.62) * B); break; } return [k, f]; };
    for (let i = 0; i < D.length; i++) {
      const q = D[i]; if (ara && ara() === false) return null; let hedef = this.hucre(q.p[0], q.p[1]); if (hedef < 0) hedef = k0;
      if (i === 0) { // ziyaret sokaktan başlar: ilk durak yerdeyse oraya sokaktan yürünür
        const [k1, f1] = q.hava ? [k0, f0] : basla(q.p), [ax, ay] = this.yer(k1), um = Math.hypot(ax - s.merkez[0], ay - s.merkez[1]), bu = [q.d.bak[0] - ax, q.d.bak[1] - ay], bl = Math.hypot(...bu) || 1, puan = (x, y) => { const u = Math.hypot(x, y), c = (x * bu[0] + y * bu[1]) / (u * bl || 1); return c < 0.35 ? -1 : u * (0.4 + c); /* sokaktan durağa, türbeye doğru yürünür */ }, uygun = (k, h) => { const [x, y] = this.yer(k); return !this.engel(k, h) && !s.bina(x, y) && Math.abs(h - (this.teras ?? this.zemin(k))) < 0.7 && Math.hypot(x - s.merkez[0], y - s.merkez[1]) > um + 1.5 ? puan(ax - x, ay - y) : -1; }; let en = -1, eg = 0;
        await this.ara(k1, f1, -1, ara, (k, g, h) => { const [x, y] = this.yer(k), z = s.yerde(x, y); if ((z === 1 || z === 2) && g < 16) { const u = uygun(k, h); if (u > 4.5 && u > eg) { en = k; eg = u; } } return g > 16; }, 16);
        if (en < 0) await this.ara(k1, f1, -1, ara, (k, g, h) => { const u = uygun(k, h); if (u > eg) { en = k; eg = u; } return g > 9; }, 9);
        const L = en < 0 ? [[...this.yer(k1), f1, 0, k1]] : this.geri(en).reverse(); r = L; k0 = k1; f0 = f1; son.push(this.durak(q, L)); continue; }
      this.hat = [this.yer(k0), ...q.d.yol]; const bul = await this.ara(k0, f0, hedef, ara); if (bul < 0) { son.push(this.durak(q, [[...this.yer(k0), f0, 0, k0]])); continue; }
      let L = this.geri(bul), n = L.length; while (n > 3 && L[n - 1][3] && (L.length - n) * this.c < 2.2) n--; if (!L[n - 1][3]) L = L.slice(0, n); // durak bir taşın üstüne düşüyorsa önünde durulur
      const fk = q.hava ? null : this.kat(q.p); if (fk !== null && Math.abs(fk - L.at(-1)[2]) > 0.9) { const p = this.yer(hedef); L.push([...p, fk, 4, hedef], [...p, fk, 0, hedef]); } // mezar odası ya da üst kat: oraya kadar yürünür, kat kısa bir kararmayla değişir
      const uc = L.at(-1); son.push(this.durak(q, L)); k0 = uc[4]; f0 = uc[2];
    } void r; return son;
  }
  /** Modeli kuranın çizdiği hatta uzaklık (m): kapalı kapı aranırken arka duvar değil o hattın yanındaki kapı seçilir */
  sapma(x, y) { const H = this.hat; if (!H) return 0; let e = 1e9; for (let i = 1; i < H.length; i++) { const a = H[i - 1], b = H[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); e = Math.min(e, Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y)); } return Math.min(e, 14); }
  agacKoy([x, y, R]) { this.agac ||= new Uint8Array(this.nx * this.ny); for (let a = -R; a <= R; a += this.c * 0.8) for (let b = -R; b <= R; b += this.c * 0.8) if (a * a + b * b < R * R) { const k = this.hucre(x + a, y + b); if (k >= 0) this.agac[k] = 1; } }
  /** İki nokta arası düz yürünebilir mi (omuz payıyla); yer yüksekliği de yürüyüşle uyuşmalı */
  acik(a, b) {
    const u = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(u / (this.c * 0.9)), r = Math.max(2, Math.round(0.3 / this.c)), { nx } = this; let f = a[2];
    for (let i = 1; i <= n; i++) { const t = i / n, k = this.hucre(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); if (k < 0 || this.agac?.[k]) return false; const g = this.doseme(k, f); if (g === null || Math.abs(g - f) > 0.45) return false; f = g; for (const d of [0, r, -r, r * nx, -r * nx]) if (this.engel(k + d, f)) return false; }
    return Math.abs(f - b[2]) < 0.3;
  }
  /** Izgaranın köşeli izini insan yürüyüşüne çevirir: düz görülen yere düz yürünür, köşeler yuvarlanır. [x, y, yer] */
  yumusat(L) {
    if (L.length < 3) return L.map((q) => q.slice(0, 3)); const S = [L[0]]; let i = 0; while (i < L.length - 1) { let j = Math.min(L.length - 1, i + 1), ad = 1; for (let t = i + 4; t < L.length; t += 4) if (this.acik(L[i], L[t])) { j = t; ad = 0; } else if (t - j > 60) break; void ad; if (j === i + 1) j = Math.min(L.length - 1, i + 2); S.push(L[j]); i = j; }
    let P = [S[0].slice(0, 3)]; for (let q = 1; q < S.length; q++) { const a = S[q - 1], b = S[q], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2)); for (let t = 1; t <= n; t++) P.push([a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n, a[2] + ((b[2] - a[2]) * t) / n]); }
    const son = P.length - 1; for (let t = 0; t < 26; t++) { const Q = P.map((q) => q.slice()); for (let q = 1; q < son; q++) { const x = (P[q - 1][0] + P[q][0] * 2 + P[q + 1][0]) / 4, y = (P[q - 1][1] + P[q][1] * 2 + P[q + 1][1]) / 4, k = this.hucre(x, y), e0 = this.sik(this.hucre(P[q][0], P[q][1]), P[q][2]), e = this.sik(k, P[q][2]); if (e <= e0) { Q[q][0] = x; Q[q][1] = y; } } P = Q; }
    { let f = P[0][2]; for (let q = 1; q < son; q++) { const g = this.doseme(this.hucre(P[q][0], P[q][1]), f + 0.1, 0.7); if (g !== null) f = g; P[q][2] = f; } } // basamaklar: yer yeniden ölçülür, sonra göz hizası yumuşar
    for (let t = 0; t < 14; t++) { const Z = P.map((q) => q[2]); for (let q = 1; q < son; q++) P[q][2] = (Z[q - 1] + Z[q] * 2 + Z[q + 1]) / 4; }
    return P;
  }
  /** Serbest yürüyüşün bir adımı: [x, y, yer]; engelde kayarak gider. Planın dışındaysa null */
  adim(x, y, dx, dy, f) {
    const r = Math.max(2, Math.round(0.24 / this.c)), { nx } = this, bos = (a, b, g) => { const k = this.hucre(a, b), i = k % nx, j = (k / nx) | 0; if (k < 0 || i < r + 1 || j < r + 1 || i > nx - r - 2 || j > this.ny - r - 2) return null; const h = this.doseme(k, g); if (h === null || Math.abs(h - g) > 0.6 || this.s.suda?.(a, b)) return null; let n = this.engel(k, h) ? 9 : 0; for (const d of [r, -r, r * nx, -r * nx]) if (this.engel(k + d, h)) n++; return [h, n]; };
    const b0 = bos(x, y, f), n0 = b0 ? b0[1] : 9, git = (a, b) => { const q = bos(a, b, f); return q && (q[1] === 0 || q[1] <= n0) ? q[0] : null; }; let g = git(x + dx, y + dy); if (g !== null) return [x + dx, y + dy, g]; g = git(x + dx, y); if (g !== null) return [x + dx, y, g]; g = git(x, y + dy); if (g !== null) return [x, y + dy, g]; return [x, y, f];
  }
  icinde(x, y, pay = 0.6) { return x > this.x0 + pay && y > this.y0 + pay && x < this.x1 - pay && y < this.y1 - pay; }
  dolu(q) { const lo = Math.floor((q[2] + 0.9) / B); return this.var(this.A, q[4], lo, lo + 3); } // bel ile göğüs arası boşsa üstünden geçilen alçak bir çubuktur
  sik(k, f) { const r = Math.max(2, Math.round(0.24 / this.c)), { nx } = this; let n = this.engel(k, f) * 9; for (const d of [r, -r, r * nx, -r * nx]) if (this.engel(k + d, f)) n++; return n; }
  durak(q, L) {
    // Geçilen engeller: aralarında 2 m'den az kalan dolu hücreler tek geçiştir (duvarın iki yüzü). Kamera önünde durur, ardında yürümeye devam eder
    const G = [], ara = Math.round(2 / this.c); let i = 0; while (i < L.length) { if (!L[i][3]) { i++; continue; } let j = i, t = 0, son = i; while (j < L.length && j - son <= ara) { if (L[j][3]) { son = j; t = Math.max(t, L[j][3]); } j++; } if (L[son][3] === 1 && t === 1 && son - i < 2 && !this.dolu(L[i])) { i = son + 1; continue; } if (i === 0 && son * this.c < 0.6 && L[son][3] < 4) { i = son + 1; continue; } let u = 0; for (let q2 = i + 1; q2 <= son; q2++) u += Math.hypot(L[q2][0] - L[q2 - 1][0], L[q2][1] - L[q2 - 1][1]); G.push({ i, j: son, tur: t, kal: +(u + this.c).toFixed(2), cati: this.tavan(L[Math.min(L.length - 1, son + 3)][4], L[Math.min(L.length - 1, son + 3)][2]) }); i = son + 1; }
    this.kapi ||= new Uint8Array(this.nx * this.ny); const w = Math.round(0.4 / this.c); for (const g of G) for (let k = g.i; k <= g.j; k++) for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) this.kapi[L[k][4] + a * this.nx + b] = 1;
    const P = []; let b0 = 0; for (const g of G) { if (g.i > b0) P.push(this.yumusat(L.slice(b0, g.i))); b0 = g.j + 1; } if (b0 < L.length) P.push(this.yumusat(L.slice(b0))); if (!P.length) P.push([L.at(-1).slice(0, 3)]);
    return { q, L, G, P, N: P.at(-1) };
  }
}
