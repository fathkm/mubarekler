// Cimcime Hatun, Rabia Hatun, Suya Kanmış Hatun ve Emir Şahap modellerinin ortak araçları: gözenekli taş kaplama, kemer taşları, mukarnas, silme halkası.
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d bakana doğru (metre).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { ag, tasDuvar, profil as hamProfil } from "./uc-kumbetler-orgu.js";
import { goz } from "./hudavend-hatun-oyma.js";

export const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), der = (d) => (d * PI) / 180;
export const kuzeyIsik = (az, k = 0.7) => 1 + k * Math.max(0, Math.cos(az)) ** 1.4; // güneş almayan kuzey yüzleri fotoğraftaki parlaklığa getirir
/* ---------- Kaplamalar ---------- */
const gozenekli = (tohum) => { const [c, x] = tuval(1024), r = rasgele(tohum); x.fillStyle = "#e6e3dc"; x.fillRect(0, 0, 1024, 1024); eskit(c, x, tohum + 1, 0.32); for (let i = 0; i < 24000; i++) { const q = 0.5 + r() ** 8 * 2.2; x.fillStyle = r() < 0.72 ? `rgba(44,38,32,${0.12 + r() * 0.32})` : `rgba(255,248,230,${0.15 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, q, q * (0.45 + r() * 0.4), r() * 0.8 - 0.4, 0, 7); x.fill(); } return c; };
const duzD = () => { const [c, x] = tuval(64); x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, 64, 64); return doku(c); };
// Anahtar yalnız önek değildir: aynı öneki kullanan iki türbe aynı oturumda birbirinin malzemesini almasın
const depo = new Map(); unutulacak(() => depo.clear());
export const yarim = (cep) => (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; };
// Oyma tuvali çifti → malzeme; tek tuval → levha
export const oymaM = ([c, k], cep, t, o = {}) => Mt({ map: doku(yarim(cep)(c), { tekrar: t, tam: true }), ...(cep ? {} : { bumpMap: doku(k, { renk: false, tekrar: t }), bumpScale: 3 }), roughness: 0.94, ...o });
export const levhaM = (c, cep, o = {}) => Mt({ map: doku(yarim(cep)(c), { tekrar: false, tam: true }), roughness: 0.6, ...o });
export function malzeme(on, cep, ek) {
  const ank = on + "|" + (ek.kaynak ?? ek); if (depo.has(ank)) return depo.get(ank); const gz = doku(yarim(cep)(gozenekli(9100 + on.charCodeAt(0)))), M = {
    [on + "Tas"]: isle(Mt({ map: gz, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.6, kabart: 1.7, doy: 0.1, buyut: 0.5 }), [on + "Duz"]: isle(Mt({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 1, doy: 0.08 }),
    [on + "Ahsap"]: isle(Mt({ map: duzD(), roughness: 0.5 }), "ahsap", { uv: [2, 2], guc: 0.55, kabart: 0.5, doy: 0.15 }), [on + "Demir"]: Mt({ roughness: 0.5, metalness: 0.2 }), [on + "Kara"]: Mt({ color: "#0d0b0a", roughness: 0.8 }), [on + "Ot"]: Mt({ roughness: 1 }), ...ek()
  }; depo.set(ank, M); return M;
}
// Silme: kaplama yol boyunca uzamasın diye gerçek konumdan yeniden oturtulur
export function profil(Y, M, yol, kesit, renk, o) {
  const i0 = Y.p.length / 3; hamProfil(Y, M, yol, kesit, renk, o); const a = M(0, 0, 0), t = M(1e-2, 0, 0).map((v, i) => (v - a[i]) * 100), K = kesit.length - 1;
  for (let i = i0; i < Y.p.length / 3; i++) { const q = i - i0, sg = Math.floor(q / (4 * K)), k = (Math.floor(q / 4) % K) + (q % 4 > 1 ? 1 : 0), A = yol[sg], b = yol[(sg + 1) % yol.length], s = b[1] - A[1] > 1e-6 ? -1 : 1, u = (Y.p[i * 3] - a[0]) * t[0] + (-Y.p[i * 3 + 2] - a[1]) * t[1]; Y.u[i * 2] = (s * u) / 4 + k * 0.006; Y.u[i * 2 + 1] = Y.p[i * 3 + 1] / 4 + k * 0.006; }
}
/* ---------- Kemer eğrileri ---------- */
// siv: 0 yarım daire, büyüdükçe sivri
export const yayF = (W, H, y, siv = 0.06, x = 0) => (u) => { const s = Math.min(1, Math.abs(u - x) / W); return y + H * ((1 - siv) * Math.sqrt(Math.max(0, 1 - s * s)) + siv * (1 - s)); };
export const yayN = (W, H, y, siv = 0.06, n = 28, x = 0) => { const f = yayF(W, H, y, siv, x); return Array.from({ length: n + 1 }, (_, i) => { const u = x - W * Math.cos((PI * i) / n); return [u, i === 0 || i === n ? y : f(u)]; }); };
// Işınsal kemer taşları: iki eğri arasında n taş; d: yüz, dd: derz derinliği
export function kemerTas(Y, M, P, Q, n, d, renk, { dd = 0.012, bos = 0.006, derz } = {}) {
  const N = P.length - 1, Z = [0]; for (let i = 1; i <= N; i++) Z.push(Z[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const at = (K, s) => { let i = 1; while (i < N && Z[i] < s) i++; const k = (s - Z[i - 1]) / (Z[i] - Z[i - 1]); return [0, 1].map((t) => K[i - 1][t] + (K[i][t] - K[i - 1][t]) * k); };
  for (let i = 0; i < n; i++) { const c = renk(i), m = 4, f = i * 0.37, a = (Z[N] * i) / n + bos, b = (Z[N] * (i + 1)) / n - bos; for (let j = 0; j < m; j++) { const s0 = a + ((b - a) * j) / m, s1 = a + ((b - a) * (j + 1)) / m, k = [at(P, s0), at(P, s1), at(Q, s1), at(Q, s0)]; Y.dort(...k.map((q) => M(...q, d)).reverse(), k.reverse().flatMap((q) => [q[0] / 4 + f, q[1] / 4]), c); }
    for (const [s, e] of [[a, 1], [b, -1]]) { const p = at(P, s), q = at(Q, s); Y.dort(M(...p, d), M(...q, d), M(...q, d - dd), M(...p, d - dd), [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], kar(derz || c, e > 0 ? 0.8 : 0.7)); } }
  for (let i = 1; i <= N; i++) Y.dort(M(...P[i - 1], d - dd), M(...P[i], d - dd), M(...Q[i], d - dd), M(...Q[i - 1], d - dd), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], derz || renk(0));
}
/* ---------- Mukarnaslı niş ağzı ---------- */
// MK: [[alt kot, yarı en]..], sonuncusu tepe
export const nisF = (MK) => (u) => { const a = Math.min(MK[0][1] - 1e-4, Math.abs(u)), N = MK.length; let i = 0; while (i < N - 2 && a < MK[i + 1][1]) i++; const [h0, w0] = MK[i], [h1, w1] = MK[i + 1], t = (a - w1) / (w0 - w1 || 1); return i === N - 2 ? h0 + (h1 - h0) * (1 - a / w0) ** 0.7 : h0 + (h1 - h0) * Math.sqrt(Math.max(0, 1 - t ** 2.4)); };
// Sıraları goz ile örer. dip: nişin derinliği (eksi), sy: sıradaki göz sayısı, DP: sıraların arka çizgisi (dip'in katı)
export function kavsara(Y, F, MK, sy, dip, DP, renk, { cep = false, ek = 0.05, tabla = 0 } = {}) {
  const [Td, Dz] = [Y("Tas"), Y("Duz")], [h0, w] = MK[0], N = MK.length - 1, n = cep ? 8 : 12, m = cep ? 6 : 9, pl = (d, q) => (u) => d * Math.sqrt(Math.max(0.02, 1 - 0.94 * Math.min(1, (u / q) ** 2))) - 0.01;
  { const f = pl(dip * DP[0], w); for (let i = 0; i < 14; i++) { const a = -w + (2 * w * i) / 14, b = a + (2 * w) / 14; Td.dort(F(a, h0, f(a)), F(b, h0, f(b)), F(b, h0, dip - 0.01), F(a, h0, dip - 0.01), [a / 4, 0, b / 4, 0, b / 4, 0.1, a / 4, 0.1], kar(renk(0, 0), 0.5)); } }
  for (let i = 0; i < N; i++) { const [y0, q] = MK[i], y1 = MK[i + 1][0], c = sy[i], son = i === N - 1, d0 = dip * DP[i], d1 = son ? -0.02 : dip * DP[i + 1];
    for (let j = 0; j < c; j++) { const p = -q + (2 * q * j) / c, t = -q + (2 * q * (j + 1)) / c; goz(ag, Dz, F, p, t, y0, son ? y1 - 0.03 : y1 + 0.008, pl(d0, q), pl(d1, q), renk(i, j), { n, m, ek: son ? 0.02 : ek, w: 0.92, dilim: i === N - 2 ? 3 : 0 }); }
    if (tabla) { const f = pl(d0, q), k = 16; for (const [a0, a1, z0, z1, t] of [[y0 - tabla, y0 - tabla, -0.03, 0.035, 0.55], [y0 - tabla, y0, 0.035, 0.035, 1.15], [y0, y0, 0.035, -0.03, 1.2]]) for (let j = 0; j < k; j++) { const a = -q + (2 * q * j) / k, b = -q + (2 * q * (j + 1)) / k; Dz.dort(F(a, a0, f(a) + z0), F(b, a0, f(b) + z0), F(b, a1, f(b) + z1), F(a, a1, f(a) + z1), [a / 4, 0, b / 4, 0, b / 4, 0.01, a / 4, 0.01], kar(renk(i, 0), t)); } }
    if (i > 0 && !son) for (let j = 1; j < c; j++) { const u = -q + (2 * q * j) / c, z = pl(d0, q)(u) + 0.008, s = Math.min(0.028, (q / c) * 0.35); for (const [x0, x1, k] of [[-s, 0, 0.75], [0, s, 1]]) Dz.dort(F(u, y0 - s * 1.6, z), F(u, y0 - s * 1.6, z), F(u + x1, y0 + s * 2, z + (x1 ? 0 : s)), F(u + x0, y0 + s * 2, z + (x0 ? 0 : s)), [0, 0, 0, 0, 0.02, 0.03, 0, 0.03], kar(renk(i, j), k)); } }
}
/* ---------- Dönel silme (parça parça taş tonlu) ---------- */
// K: [[h, d, ton]..] alttan üste; a0..a1 derece (kuzeyden saat yönüne)
export function halka(Y, C, R, g, K, renk, { a0 = 0, a1 = 360, cep = false, tas = 0.7, tohum = 5, ic = false } = {}) {
  const r = rasgele(tohum), L = (der(a1 - a0) * R), n = Math.max(1, Math.round(L / tas)), m = Math.max(1, Math.round((cep ? 60 : 130) * (a1 - a0) / 360 / n)); for (let i = 0; i < n; i++) { const t = 0.88 + r() * 0.22, f = r(), c = Array.isArray(renk[0]) ? renk[(r() * renk.length) | 0] : renk, A = (s) => der(a0 + ((a1 - a0) * (i + s)) / n);
    for (let j = 1; j < K.length; j++) ag(Y, (a, b) => { const q = A(ic ? a / m : 1 - a / m), [h, d] = K[j - 1 + b], w = R + (ic ? -d : d); return [C[0] + Math.sin(q) * w, C[1] + Math.cos(q) * w, g + h]; }, m, 1, kar(c, t * (K[j][2] ?? 1)), (a, b) => [f + (a / m) * (tas / 4), K[j - 1 + b][0] / 4 + j * 0.02]); }
}
// Yarım yuvarlak kaval kesiti (profil için)
export const kaval = (q, n = 7, ton = 1) => Array.from({ length: n + 1 }, (_, i) => { const t = PI * (1 - i / n); return [q * Math.cos(t), q * 1.05 * Math.sin(t) - 0.004, ton * (0.72 + 0.4 * Math.sin((i / n) * PI))]; });
export const dikD = (P, a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)];
/* ---------- Tablalı ahşap kanat ---------- */
// T: [[u, h, en, boy]..] tablalar; d: kanadın yüzü
export function kanat(T, ad, F, u0, u1, h0, h1, d, c, L) {
  T.pano(ad, F, [[u0, h0], [u1, h0], [u1, h1], [u0, h1]], d, c); for (const [u, h, w, b] of L) for (const [q, z, k] of [[0, 0.02, 0.6], [0.02, 0.028, 1.15], [0.045, 0.01, 0.65], [0.065, 0.018, 1.06]]) T.kutu(ad, F, u, h + q, w - 2 * q, b - 2 * q, d - 0.01, d + z, kar(c, k));
}
// Işınlı külah: M donelM; H sıra kotları (yay uzunluğu)
export function kulahTas(Y, M, H, r, renk, derz, { en = 0.6, kal = 0.014 } = {}) {
  for (let j = 0; j + 1 < H.length; j++) { const q = M.r((H[j] + H[j + 1]) / 2), al = Math.max(0.09, en / Math.max(0.35, q)); tasDuvar(Y, M, [H[j], H[j + 1]], () => [0, 2 * PI], { r, en: [al * 0.7, al * 1.35], g: 0.004, gu: 0.005 / Math.max(0.35, q), dd: 0.012, don: true, derz, kal: () => (r() - 0.35) * kal, renk: (i, z, u) => renk(j, z, u) }); }
}
// bos(x, y) doğru olan yerde rastgele ağaç, fener ve araba durmaz; o.agac'takiler kalır
export function aralikAc(S, o, bos) {
  if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !bos(x, y)); if (!S.serpistir) return; const eski = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => !bos(x, y);
  S.serpistir = function (b) { const d = eski.call(this, b); for (const k of ["cinar", "servi", "cam"]) if (d.agac?.[k]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); for (const k of ["lamba", "araba", "yeni"]) if (d[k]) d[k] = d[k].filter(uz); return d; };
}
