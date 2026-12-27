// Sokağın eşyası: kaldırım taşı, elektrik direkleri ve sarkan teller, çöp konteynerleri, banklar.
// Kendi rastgele dizisini kullanır; şehrin öteki parçalarının yeri değişmez.
import * as THREE from "three";
import { cubuk } from "./hudayi.js";
import { renk } from "./yapi.js";

const ANA = /^(residential|living_street|unclassified|tertiary|secondary|primary)/, SOKAK = /^(residential|living_street|unclassified|tertiary)$/;
export function sokakEsya(S) {
  if (S.cep > 1) return; const m = S.merkez, as = S.asil, il = S.t.il || "", yc = S.cep ? 60 : S.hafif ? 105 : 150, ic = as ? as.yari + 22 : S.yari + 9;
  let th = 11; for (const c of S.t.id) th = (th * 33 + c.charCodeAt(0)) | 0; const r = () => ((th = (Math.imul(th, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff);
  const uz = (x, y) => Math.hypot(x - m[0], y - m[1]), yer = (x, y) => S.yerde(x, y), icinde = (p, x, y) => { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k; };
  const elle = as ? [...as.dolu, ...as.alan.map((q) => q[1])].filter((p) => p.length > 2) : [], bos = (x, y) => !S.bina(x, y) && !S.suda(x, y) && !elle.some((p) => icinde(p, x, y));
  const TAS = renk("#b9b5ab"), BET = renk("#bdb8ac"), TEL = renk("#1d1f20"), DM = renk("#4a4f52"), direk = !/^İstanbul$/.test(il); let nk = 0, nb = 0;
  for (const Y of S.yollar) {
    if (Y.alan || Y.kopru || !ANA.test(Y.tur)) continue; const e = Y.en / 2, sok = SOKAK.test(Y.tur); let dD = 9 + r() * 14, dK = 20 + r() * 50, onceki = null;
    for (let i = 1; i < Y.p.length; i++) {
      const a = Y.p[i - 1], b = Y.p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue; const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]], at = (d, o) => [a[0] + u[0] * d + n[0] * o, a[1] + u[1] * d + n[1] * o];
      if (uz(...at(L / 2, 0)) - L / 2 > yc) { dD -= L; dK -= L; onceki = null; continue; }
      // Kaldırım taşı: yalnız gerçekten kaldırım olan yerde, eğime oturan kısa parçalar
      const N = Math.max(1, Math.round(L / 2.4)), w = L / N; for (let k = 0; k < N; k++) for (const s of [-1, 1]) { const c = at((k + 0.5) * w, s * (e + 0.08)); if (uz(...c) > yc * 0.75 || uz(...c) < ic - 8 || yer(...at((k + 0.5) * w, s * (e + 0.95))) !== 2 || yer(...at(k * w, s * (e + 0.95))) !== 2 || yer(...at((k + 1) * w, s * (e + 0.95))) !== 2 || !bos(...c)) continue;
        const h0 = S.h(...at(k * w, s * (e + 0.08))), h1 = S.h(...at((k + 1) * w, s * (e + 0.08))), A = [at(k * w + 0.01, s * e), at((k + 1) * w - 0.01, s * e), at((k + 1) * w - 0.01, s * (e + 0.17)), at(k * w + 0.01, s * (e + 0.17))], t = 0.13, G = S.b("duz"), z = [h0, h1, h1, h0], ton = TAS.map((q) => q * (0.9 + r() * 0.16)), P = (j, y) => [...A[j], z[j] + y];
        const D = (p, q, v, x) => (s > 0 ? G.dort(p, q, v, x, [0, 0, 1, 0, 1, 1, 0, 1], ton) : G.dort(q, p, x, v, [0, 0, 1, 0, 1, 1, 0, 1], ton)); D(P(1, -0.15), P(0, -0.15), P(0, t), P(1, t)); D(P(1, t), P(0, t), P(3, t), P(2, t)); D(P(3, -0.15), P(2, -0.15), P(2, t), P(3, t)); }
      // Beton direk, travers, fincanlar; ardışık direkler arasında sarkan üç tel, yakın eve bir hat
      if (sok && direk) for (; dD < L; dD += 33) { const c = at(dD, -(e + 0.75)); if (uz(...c) < ic || uz(...c) > yc || !bos(...c) || yer(...c) === 1 || yer(...c) === 3) { onceki = null; continue; } const g = S.h(...c), H = 8.6, R = [n[0], n[1]];
        S.b("duz").geo(new THREE.CylinderGeometry(0.1, 0.17, H + 0.4, 8), new THREE.Matrix4().setPosition(c[0], g + H / 2 - 0.2, -c[1]), BET); S.kutu("duz", c, R, g + H - 0.55, 1.7, 0.11, 0.11, DM); const uc = [-0.75, 0, 0.75].map((o) => [c[0] + R[0] * o, c[1] + R[1] * o, g + H - 0.24 + (o ? 0 : 0.24)]); for (const q of uc) S.b("duz").geo(new THREE.CylinderGeometry(0.035, 0.055, 0.2, 7), new THREE.Matrix4().setPosition(q[0], q[2] - 0.1, -q[1]), renk("#e6e2d8"));
        if (r() < 0.45) { S.kutu("duz", at(dD, -(e + 0.55)), u, g + 1.3, 0.42, 0.22, 0.6, renk("#a9adad")); }
        const cek = (p, q, sar, K) => { let o = p; for (let k = 1; k <= K; k++) { const t = k / K, z = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t - sar * 4 * t * (1 - t)]; cubuk(S, "demir", o, z, 0.013, TEL, 3); o = z; } };
        if (onceki && Math.hypot(onceki[1][0] - uc[1][0], onceki[1][1] - uc[1][1]) < 48) uc.forEach((q, k) => cek(onceki[k], q, 0.55 + 0.08 * k, 8)); onceki = uc;
        let en = 15, ev = null; for (const v of S.binalar) { if (v.minare || v.tur === "cami" || v.tur === "turbe" || Math.hypot(v.m[0] - c[0], v.m[1] - c[1]) > 40) continue; v.p.forEach((q, j) => { const z = v.p[(j + 1) % v.p.length], M = [(q[0] + z[0]) / 2, (q[1] + z[1]) / 2], d = Math.hypot(M[0] - c[0], M[1] - c[1]); if (d < en) { en = d; ev = [...M, Math.min(g + 7.4, S.h(...v.m) + v.yuk - 0.5)]; } }); } if (ev) cek(uc[2], ev, 0.35, 6);
      } dD -= L;
      // Çöp konteyneri
      if (sok) for (; dK < L; dK += 62 + r() * 30) { const c = at(dK, e + 0.78); if (nk >= 14 || uz(...c) < ic || uz(...c) > yc || !bos(...c) || yer(...c) !== 2) continue; nk++; const g = S.h(...c), rk = renk(r() < 0.6 ? "#7f8a8c" : r() < 0.5 ? "#2f6b46" : "#2c5a86"), ko = rk.map((q) => q * 0.72);
        S.kutu("duz", c, u, g + 0.16, 1.2, 0.86, 0.86, rk); S.kutu("duz", c, u, g + 1.02, 1.32, 0.98, 0.07, ko); S.kutu("duz", c, u, g + 1.09, 1.16, 0.7, 0.08, rk); for (const s of [-0.67, 0.67]) S.kutu("duz", at(dK + s, e + 0.78), n, g + 0.82, 0.5, 0.05, 0.06, DM); for (const x of [-0.45, 0.45]) for (const y of [-0.3, 0.3]) S.b("duz").geo(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 9).rotateX(1.5708), new THREE.Matrix4().makeRotationY(Math.atan2(u[1], u[0])).setPosition(at(dK + x, e + 0.78 + y)[0], g + 0.08, -at(dK + x, e + 0.78 + y)[1]), renk("#1c1d1e")); } dK -= L;
    }
  }
  // Yaya yolu kenarındaki banklar: yeşil alana bakan ahşap oturak
  const AH = renk("#8a5a34"); for (const Y of S.yollar) { if (Y.alan || !/^(footway|pedestrian|path)$/.test(Y.tur)) continue; let d = 8 + r() * 20; for (let i = 1; i < Y.p.length; i++) { const a = Y.p[i - 1], b = Y.p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue; const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]]; for (; d < L; d += 26) { const o = Y.en / 2 + 0.55, c = [a[0] + u[0] * d + n[0] * o, a[1] + u[1] * d + n[1] * o]; if (nb >= 16 || uz(...c) < ic || uz(...c) > yc * 0.8 || !bos(...c) || !bos(c[0] + n[0], c[1] + n[1]) || ![4, 5].includes(yer(c[0] + n[0] * 0.8, c[1] + n[1] * 0.8)) || [1, 3].includes(yer(...c))) continue; nb++; const g = S.h(...c), q = (x, y) => [c[0] + u[0] * x + n[0] * y, c[1] + u[1] * x + n[1] * y];
    for (const x of [-0.68, 0.68]) { S.kutu("demir", q(x, 0), n, g - 0.05, 0.46, 0.06, 0.45, renk("#26292a")); S.kutu("demir", q(x, 0.22), n, g + 0.4, 0.05, 0.06, 0.46, renk("#26292a")); } for (const y of [-0.17, 0, 0.17]) S.kutu("duz", q(0, y), u, g + 0.4, 1.7, 0.14, 0.045, AH); for (const h of [0.58, 0.74]) S.kutu("duz", q(0, 0.21), u, g + h, 1.7, 0.035, 0.12, AH); } d -= L; } }
}

// Dükkân tabelaları: gerçek işletme adı değil, genel esnaf adları (16 tabelalık tek doku)
const ESNAF = ["BAKKAL", "FIRIN", "ECZANE", "KASAP", "MANAV", "TERZİ", "BERBER", "LOKANTA", "ÇAY OCAĞI", "KIRTASİYE", "HIRDAVAT", "TUHAFİYE", "KURUYEMİŞ", "TATLICI", "SAATÇİ", "ÇİÇEKÇİ"];
let TAB = null;
export function tabelaMat() {
  if (TAB) return TAB; const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"), Z = [["#7d2320", "#f6efe0"], ["#f3eee2", "#6b2a1e"], ["#f5f6f4", "#b3211d"], ["#5b1d1b", "#f0dfb8"], ["#2c5a37", "#f6f1dd"], ["#24344d", "#e9e2cf"], ["#e9e4d6", "#23364f"], ["#8a5a23", "#fbf3df"]];
  ESNAF.forEach((ad, i) => { const X = (i % 2) * 512, Y = (i >> 1) * 64, [z, y] = Z[(i * 5) % 8]; x.fillStyle = z; x.fillRect(X, Y, 512, 64); x.strokeStyle = y; x.globalAlpha = 0.55; x.lineWidth = 2; x.strokeRect(X + 7, Y + 7, 498, 50); x.globalAlpha = 1; x.fillStyle = y; x.font = `${i % 3 ? 700 : 600} ${i % 3 ? 36 : 38}px ${i % 3 ? "Arial, sans-serif" : "Georgia, serif"}`; x.textAlign = "center"; x.textBaseline = "middle"; try { x.letterSpacing = "5px"; } catch { /* eski tarayıcı */ } x.fillText(ad, X + 256, Y + 34, 470); });
  const g = x.createLinearGradient(0, 0, 0, 512); for (let k = 0; k < 8; k++) { g.addColorStop(k / 8, "rgba(0,0,0,.16)"); g.addColorStop(k / 8 + 0.03, "rgba(0,0,0,0)"); g.addColorStop(k / 8 + 0.11, "rgba(40,30,20,.10)"); } x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 8; return (TAB = new THREE.MeshStandardMaterial({ map: d, roughness: 0.6, vertexColors: true }));
}
/** a: sol alt nokta, b: sağ alt nokta (cepheden bakınca), y: alt kot */
export function tabela(S, a, b, y, no, H = 0.42) {
  const i = ((no % 16) + 16) % 16, u0 = (i % 2) / 2 + 0.002, u1 = u0 + 0.496, v1 = 1 - (i >> 1) / 8 - 0.003, v0 = v1 - 0.119; S.b("tabela").dort([...a, y], [...b, y], [...b, y + H], [...a, y + H], [u0, v0, u1, v0, u1, v1, u0, v1], [1, 1, 1]);
}
