// Gerçekten açık kapı: cephe boşluğunun arkasında kapak yüzü yoktur, kanatlar içeri açıktır. cepheYap ile aynı öğeleri alır; iz: "acik" olan öğe geçilir kapıdır.
import * as THREE from "three";
import { renk, B, uz, ccw, cepheYap } from "./yapi.js";

// Boyalı ahşap kanat. Adında "kapi" geçtiği için ziyaret yolunu çıkaran plan bunu taş duvar saymaz; iki kanadın arası dolu görünmez
let km = null; export const kapiMalzeme = () => ({ kapiAhsap: (km ||= new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.62 })) });
const TAM = [0, 0, 1, 0, 1, 1, 0, 1];
// q: { x, w, y, h, kr, kr2, kanat: 0|1|2, kz: kanat menteşesinin duvar yüzünden içeriye uzaklığı, don: açılma (derece), tek: menteşe yanı (tek kanatta), ters: yüzü içeri bakan iç duvarda kanat yüz tarafına açılır }
export function acikKanat(S, { at, d, n }, g, q, kalin = 0.35) {
  const { x, w, y = 0, h, kr = "#5a3a22", kr2 = kr, kanat = w > 1.15 ? 2 : 1, ters = false, kz = ters ? 0 : kalin, don = 84, tek = 1, ad = "kapiAhsap", kal = 0.05 } = q; if (!kanat) return;
  for (const e of kanat === 2 ? [-1, 1] : [tek]) {
    const W = kanat === 2 ? w / 2 - 0.02 : w - 0.04, f = (don * Math.PI) / 180, m = at(x + e * (w / 2 - 0.02), -kz), k = ters ? -1 : 1, u = [-e * d[0] * Math.cos(f) - k * n[0] * Math.sin(f), -e * d[1] * Math.cos(f) - k * n[1] * Math.sin(f)], v = [-u[1], u[0]], o = (s, t) => [m[0] + u[0] * s + v[0] * t, m[1] + u[1] * s + v[1] * t], H = h - (q.t && q.t !== "duz" ? w * 0.2 : 0.03);
    S.kutu(ad, o(W / 2, 0), u, g + y + 0.02, W, kal, H, renk(kr), 1); for (const s of [-1, 1]) for (const [p, k] of [[0.08, 0.26], [0.42, 0.24], [0.72, 0.2]]) S.kutu(ad, o(W / 2, s * (kal / 2 + 0.006)), u, g + y + H * p, W * 0.66, 0.016, H * k, renk(kr2), 1);
  }
}
export function cepheAcik(S, ad, a, b, g, H, L, o = {}) {
  const K = L.filter((q) => q.iz === "acik"); if (!K.length) return cepheYap(S, ad, a, b, g, H, L, o); const { kalin = 0.35, cam = true, camAd = "isikCam" } = o;
  const c = cepheYap(S, ad, a, b, g, H, L.map((q) => (q.iz === "acik" ? { ...q, iz: "yok" } : q)), { ...o, cam: false });
  for (const q of L) { if (q.iz === "acik") { acikKanat(S, c, g, q, kalin); continue; } if (cam) { const y0 = g + q.y - 0.05, y1 = g + q.y + q.h + 0.05, p = c.at(q.x - q.w / 2 - 0.05, -kalin + 0.02), r = c.at(q.x + q.w / 2 + 0.05, -kalin + 0.02); S.b(camAd).dort([...p, y0], [...r, y0], [...r, y1], [...p, y1], TAM); } }
  return c;
}
export function govdeAcik(S, ad, p, g, H, spec, o) { p = ccw(p); p.forEach((a, i) => { const b = p[(i + 1) % p.length], L = uz(a, b); if (L > 0.3) cepheAcik(S, ad, a, b, g, H, spec(i, L, a, b) || [], o); }); return p; }
// Kapı önüne basamak: m eşik ortası, n dışa bakan yön, üst kottan zemine en çok 18 cm'lik adımlarla iner
export function basamaklar(S, ad, m, n, w, ust, { en = 0.32, r = B, en0 = 0.5, adim = 0.17 } = {}) {
  const u = [-n[1], n[0]], alt = S.h(m[0] + n[0] * (en0 + en), m[1] + n[1] * (en0 + en)), k = Math.max(0, Math.ceil((ust - alt) / adim) - 1); for (let i = 0; i <= k; i++) { const s = i ? en0 + (i - 0.5) * en : en0 / 2, D = i ? en : en0; S.kutu(ad, [m[0] + n[0] * s, m[1] + n[1] * s], u, alt - 0.5, w + i * 0.06, D + 0.01, ust - i * ((ust - alt) / (k + 1)) - alt + 0.5, r); } return k;
}
