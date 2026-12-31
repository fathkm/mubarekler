// Rehberli ziyaret: kamera sokaktan yürür, kapıdan girer; durakta sağa sola bakılır, istenirse yürünür.
import * as THREE from "three";
import { Gecit, duraklar } from "./gecit.js";
const V = (x, y, z) => new THREE.Vector3(x, z, -y), YAK = (a, b, k) => a + (b - a) * k, sar = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), kis = (x, a, b) => Math.min(b, Math.max(a, x));

export const Ziyaret = (T) => class extends T {
  /** Yürüyüş planı: sahne açıldıktan sonra arkada, parça parça çıkarılır */
  gecitKur() {
    if (this.gecitS) return this.gecitS; const no = this.sira, s = this.sehir, t0 = performance.now(), ara = () => no === this.sira && performance.now() - t0 < 60000; if (!s?.asil || !this.ziyaretVar) return Promise.resolve(null);
    return (this.gecitS = (async () => { try {
      const G = new Gecit(s, duraklar(s), { cep: this.cep }); if (this.dag) s.agacNok = Gecit.agaclar(this.dag); this.kok.updateMatrixWorld(true);
      for (const m of [...this.kok.children]) { if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || !m.geometry?.attributes.normal || m === this.bitkiler?.kartM) continue; let g = m.geometry; if (!m.matrixWorld.equals(BIR)) { if (g.attributes.position.count > 60000) continue; g = g.clone().applyMatrix4(m.matrixWorld); } await G.ekle(m.name || "", g, ara); if (g !== m.geometry) g.dispose(); if (!ara()) return null; }
      await G.bitir(ara); const Y = await G.yol(ara); if (!Y || !ara()) return null; G.G = G.O = G.H = G.S = null; this.gecit = G; return (this.zY = Y); } catch (e) { console.warn("ziyaret yolu", e); return null; } })());
  }
  karart(is) { // iki yer arasında yürünecek yol yoksa kısa bir kararma
    let p = this.perdeZ; if (!p) { p = this.perdeZ = document.createElement("div"); p.style.cssText = "position:absolute;inset:0;background:#0b1118;opacity:0;pointer-events:none;transition:opacity .38s ease"; this.kap.append(p); } const no = this.sira; this.karar = true; p.style.opacity = 1;
    setTimeout(() => { this.karar = false; if (no === this.sira) is(); requestAnimationFrame(() => (p.style.opacity = 0)); }, 400);
  }
  ziyaret() {
    if (!this.ziyaretVar || this.zBekle) return; this.gir = null; this.o.autoRotate = false; this.donHaber?.(false); if (this.kip === "yuru") { this.yuru(false); this.o.autoRotate = false; } const no = this.sira; this.zBekle = true;
    Promise.race([this.gecitKur(), new Promise((r) => setTimeout(r, 7000))]).then(() => { this.zBekle = false; if (no !== this.sira || this.kip === "ziyaret") return; this.karart(() => { this.o.enabled = false; this.kip = "ziyaret"; this.tus = {}; this.dur = duraklar(this.sehir); this.zOto = true; this.golge(); this.durak(0, true); }); });
  }
  durak(i, ilk) {
    if (i < 0 || i >= this.dur.length) return this.ziyaretBitir(true); if (this.karar) return; const d = this.dur[i], once = this.zi, Y = this.zY, y = Y?.[i], p = this.k.position, goz = (j) => { const u = Y[j]; return (u.goz ??= kis(u.q.p[2] - u.N.at(-1)[2], 1.35, 1.82)); };
    const nokta = (P, a, b) => { const n = P.reduce((t, q) => t + q.length, 0); let k = 0; return P.map((q) => q.map((v) => V(v[0], v[1], v[2] + YAK(a, b, k++ / Math.max(1, n - 1))))); }; let P, kes = false; // P: arada kararan parçalar
    if (!y) { P = [[V(...d.yol.at(-1))]]; kes = !ilk; } // yol çıkarılamadıysa kararıp açılır
    else if (ilk) P = nokta(y.P, 1.65, goz(0));
    else if (i === once + 1) { P = nokta(y.P, goz(once), goz(i)); if (this.zz && !this.zGez && (this.zz.t < 1 || this.zz.P.length)) { const K = this.zz.kalan().filter((q) => q.length); if (K.length + P.length > 3 || K.reduce((t, q) => t + boy(q), 0) > 9) { P = [kisalt(P.at(-1), 6)]; kes = true; } else P = [...K, ...P]; } } // art arda İleri: kalan yol yürütülmez, durağın önüne geçilir
    else if (i === once - 1) P = nokta(Y[once].P.map((q) => q.slice().reverse()).reverse(), goz(once), goz(i));
    else { P = [[nokta([y.N], goz(i), goz(i))[0].at(-1)]]; kes = true; }
    if (this.zGez && !ilk && !kes) { const u = P[0][0].distanceTo(p); if (u > 0.4) { if (u < 7 && this.gecit?.acik([p.x, -p.z, this.zYer ?? p.y - 1.62], [P[0][0].x, -P[0][0].z, P[0][0].y - goz(once)])) P[0].unshift(p.clone()); else { P = [P.at(-1)]; kes = true; } } } this.zGez = false; this.zYer = undefined;
    const L = P.reduce((t, q) => t + boy(q), 0); if (L > 48) { P = [kisalt(P.at(-1), 12)]; kes = true; } // uzun yol: yürüyüşün son bölümü gösterilir
    this.zi = i; this.ziyaretHaber?.({ i, n: this.dur.length, ad: d.ad, yazi: d.yazi, oto: this.zOto }); const bek = 3 + d.yazi.length / 15, bak = V(...d.bak); if (y) { // göz yere indiyse bakış da insanınki gibi kalır: tavana ya da ayak ucuna dikilmez
      const u = y.q.p, G = P.at(-1).at(-1), h0 = Math.hypot(d.bak[0] - u[0], d.bak[1] - u[1]), h1 = Math.max(0.5, Math.hypot(bak.x - G.x, bak.z - G.z)), e0 = Math.atan2(d.bak[2] - u[2], h0), e1 = Math.atan2(bak.y - G.y, h1); bak.y = G.y + Math.tan(kis(e1, Math.min(e0, -0.6), Math.max(e0, 0.58))) * h1; } if (ilk) { p.copy(P[0][0]); this.bakYon = null; } if (kes) this.zz = null;
    const basla = () => this.parca(P, bak, bek, ilk || kes); if (kes) this.karart(basla); else basla();
  }
  /** Yolun ilk parçasını yürütür; ötekiler sırada bekler */
  parca(P, bak, bek, yeni) {
    const N = P[0], e = N.length > 1 && boy(N) > 0.05 ? new THREE.CatmullRomCurve3(N, false, "centripetal") : null, L = e ? boy(N) : 0; if (e) e.arcLengthDivisions = Math.min(900, N.length * 3); if (yeni) { this.k.position.copy(N[0]); this.bakYon = null; this.golgeYer(this.k.position); }
    const z = (this.zz = { e, L, t: 0, q: 0, sure: e ? Math.max(1.6, L < 14 ? L / 1.45 + 0.6 : 10.2 + (L - 14) / 3.4) : 0.01, bak, bek, P: P.slice(1), kalan: () => { const r = [this.k.position.clone()]; if (z.t < 1) N.forEach((v, j) => { if (j / (N.length - 1) > z.q + 0.02) r.push(v); }); return [r, ...z.P]; } });
  }
  golgeYer(p) { if (!this.icerde) { this.gh.copy(p); this.golge(); } }
  ziyaretAdim(dt) {
    const z = this.zz; if (!z || this.karar) return; const p = this.k.position, S = (this.zS ||= { y: 0, p: 0, tut: 0, son: 9 }), T = this.tus; z.t = Math.min(1, z.t + dt / z.sure);
    // Yürürken adım hızı düz, başta ve sonda yumuşak
    const h = Math.min(0.5, 0.9 / z.sure), x = z.t, q = (z.q = x < h ? (x * x) / (2 * h * (1 - h)) : x > 1 - h ? 1 - ((1 - x) * (1 - x)) / (2 * h * (1 - h)) : (x - h / 2) / (1 - h)); if (z.e && !this.zGez) z.e.getPointAt(kis(q, 0, 1), p);
    const kalan = z.L * (1 - q) + (z.P.length ? 9 : 0), yakin = Math.min(2.4, z.L * 0.35), b = (this.zb ||= new THREE.Vector3()).copy(z.bak); if (z.e && z.L > 2.2 && kalan > yakin && !this.zGez) { if (z.P.length && z.L * (1 - q) < 1.2) b.copy(z.P[0][0]); else z.e.getPointAt(Math.min(1, q + 2.6 / z.L), b); b.y -= 0.1; if (b.distanceToSquared(p) < 0.3) b.copy(z.bak); }
    b.sub(p); const ay = Math.atan2(-b.x, -b.z), ap = Math.atan2(b.y, Math.hypot(b.x, b.z)), B = (this.bakYon ||= { y: ay, p: ap, hy: 0 }), ks = 1 - Math.exp(-dt * (x < 1 ? 2.4 : 1.8)), dy = sar(ay - B.y); B.hy += (kis(dy * 2.4, -1.5, 1.5) - B.hy) * Math.min(1, dt * 5); B.y += Math.abs(dy) < 0.002 ? dy : B.hy * dt; B.p += (kis(ap, -1.2, 1.2) - B.p) * ks;
    // Ziyaretçinin kendi bakışı: sürükleme ve ok tuşları; elini çekip yürümeye geçince yola döner
    if (T.d) S.y += 1.5 * dt; if (T.e) S.y -= 1.5 * dt; if (T.d || T.e) { S.son = 0; this.zMesgul(); } S.son += dt; if (!S.tut && x < 1 && !this.zGez && S.son > 1.2) { const k = Math.exp(-dt * 1.6); S.y = sar(S.y) * k; S.p *= k; }
    const i = (T.i || 0) - (T.g || 0), r = (T.r || 0) - (T.l || 0); if (i || r) { this.zGez = true; S.son = 0; this.zMesgul(); this.zYuru(dt, i, r, B.y + S.y); }
    { const c = this.k, w = this.kap.clientWidth, h2 = this.kap.clientHeight, dar = w < 700; if (!c.view?.enabled || c.view.fullWidth !== w || c.view.fullHeight !== h2) c.setViewOffset(w, h2, dar ? 0 : -w * 0.13, dar ? h2 * 0.16 : h2 * 0.03, w, h2); } // yazı kartı konuyu örtmesin
    const adim = x < 1 && z.L > 1 ? Math.sin(z.L * q * 4.3) * 0.012 : 0; this.k.rotation.set(kis(B.p + S.p, -1.35, 1.35), B.y + S.y, 0, "YXZ"); if (z.e && !this.zGez) p.y += adim;
    if (x >= 1 && z.P.length && !this.zGez) return this.karart(() => this.parca(z.P, z.bak, z.bek, true)); // kapalı kapı: önünde kararır, içeride açılır
    if (x >= 1 && !S.tut) { z.s = (z.s || 0) + dt; if (this.zOto && z.s > z.bek && S.son > 6) return this.durak(this.zi + 1); }
    if (!this.icerde && Math.hypot(p.x - this.gh.x, p.z - this.gh.z) > 26) this.golgeYer(p);
  }
  zMesgul() { if (this.zz) this.zz.s = 0; }
  /** Durakta serbest yürüyüş: duvardan, sandukadan geçilmez; basamak çıkılır */
  zYuru(dt, i, r, yaw) {
    const p = this.k.position, g = this.gecit, v = (this.tus.kos ? 3.4 : 1.7) * dt, f = [-Math.sin(yaw), Math.cos(yaw)], dx = (f[0] * i + f[1] * r) * v, dy = (f[1] * i - f[0] * r) * v; if (!g) return; const yer = (this.zYer ??= p.y - 1.62), n = g.adim(p.x, -p.z, dx, dy, yer); this.zYer = n[2]; p.x = n[0]; p.z = -n[1]; p.y += (n[2] + 1.62 - p.y) * Math.min(1, dt * 7);
  }
  ziyaretBitir(kus) { this.k.clearViewOffset(); this.zz = null; this.zi = undefined; this.zGez = false; this.zYer = undefined; this.bakYon = this.zS = null; this.kip = "kus"; this.ziyaretHaber?.(null); if (kus) { const h = this.hedef(this.bakis); this.k.position.copy(h.c); this.o.target.copy(h.t); this.o.enabled = true; this.o.update(); this.gh.set(this.sehir.merkez[0], this.sehir.kh, -this.sehir.merkez[1]); this.icerde = false; this.golge(); } }
};
const BIR = new THREE.Matrix4(), boy = (N) => N.reduce((t, q, j) => (j ? t + q.distanceTo(N[j - 1]) : 0), 0), kisalt = (N, u) => { let j = N.length - 1, t = 0; while (j > 0 && t < u) t += N[j].distanceTo(N[--j]); return N.slice(j); };
