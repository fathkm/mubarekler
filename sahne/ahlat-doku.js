// Ahlat kümbetleri (Çifte Kümbetler, Emîr Bayındır, Emir Ali, Hasan Padişah): renkler ve kaplamalar (tamamı çizim).
// Taş renkleri her yapının kendi Commons fotoğraflarından ölçüldü (Francesco Bini, Dosseman, Volker Höhfeld; CC BY-SA 4.0).
import { doku, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { yaslandir } from "./kumbet-yas.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, palmet, dal, kirp, dolu, cerceve, SERIT, daire } from "./hudavend-hatun-oyma.js";
import { Mt, Ic, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

const PI2 = Math.PI * 2;
export const RENK = {
  // Hüseyin Timur: koyu tuğla kızılı; pahlar likenli boz
  timur: { tas: T_(["#c4805a", "#bb7651", "#cb8a63", "#b26d4a", "#c67d56", "#bf7b58", "#d0926c"]), kaide: T_(["#a07865", "#8f6a5a", "#ab8370", "#96705f", "#a77c66", "#87665b", "#b18b76"]), pah: T_(["#a59a8a", "#948a7c", "#b4a997", "#8a7d70", "#bdb39f", "#9d8a78"]), kulah: T_(["#b99c84", "#a98a72", "#c6ac94", "#9d7c66", "#bfa78f", "#ad8b72"]), kusak: T_(["#b07c60", "#a27057", "#bb886b"]), oyma: renk("#cd8c66"), beyaz: T_(["#dcc0a0", "#d3b592", "#e4ccae"]), derz: renk("#8a6550") },
  // Buğatay Aka: daha turuncu, külahı açık likenli
  bugatay: { tas: T_(["#c57f55", "#bb744c", "#cd8a60", "#b46a45", "#c8794f", "#d09468", "#bd7d5a"]), kaide: T_(["#b18367", "#a4765c", "#bb8f73", "#987061", "#b58a72", "#a87c60"]), pah: T_(["#b3a898", "#a2978a", "#c2b7a5", "#978a7d", "#aa9680"]), kulah: T_(["#cbb096", "#bd9f84", "#d6c0a8", "#b08d73", "#cfb8a0", "#c0a288"]), kusak: T_(["#a98a74", "#9a7d69", "#b69a83"]), oyma: renk("#ce8d63"), beyaz: T_(["#dcc0a0"]), derz: renk("#d0a88a") },
  // Hasan Padişah: pembemsi kahve, ak taş kuşak, gri kahve külah
  hasan: { tas: T_(["#bb8060", "#ae7555", "#c48b6a", "#a26a4c", "#bd805d", "#b67c5c", "#ca9471", "#a87257"]), kaide: T_(["#a88570", "#987764", "#b4917b", "#8b6c5e", "#ad8468", "#9f7f6d", "#b98e70"]), pah: T_(["#a59f92", "#949085", "#b3ad9f", "#8a867d", "#aba48f"]), kulah: T_(["#a18a74", "#927b67", "#ac9580", "#86705e", "#a4886e", "#988370"]), kusak: T_(["#b38c74", "#a67f69", "#be9880"]), oyma: renk("#c6947a"), beyaz: T_(["#e2c6ac", "#dabd9f", "#ead2ba"]), derz: renk("#d2b49c") },
  // Emîr Bayındır: boz kızıl, mescidi alacalı
  bayindir: { tas: T_(["#c58d6c", "#bb8263", "#cd9877", "#b37a5b", "#c48b6a", "#d0a081", "#bd866a"]), kaide: T_(["#b98f78", "#a97c66", "#c49d86", "#9d705b", "#b18470", "#b57a5c", "#a58c7d"]), pah: T_(["#bbab9a", "#ab9a8a", "#c8b9a7", "#a08f80", "#b59a84"]), kulah: T_(["#cdbba6", "#c0aa93", "#d8c8b4", "#b3957d", "#c9b39d", "#dccfbe", "#b98e74"]), kusak: T_(["#a88f7c", "#9a816f", "#b59d8a"]), oyma: renk("#ca9473"), beyaz: T_(["#d8bb9b"]), derz: renk("#d3b59c"), mescit: T_(["#b9805f", "#a87156", "#c69272", "#94695a", "#ae7d66", "#c08a62", "#9b8478", "#8b7468", "#c79d7c", "#b56f4d"]) },
  // Emir Ali: morumsu gri, likenli
  ali: { tas: T_(["#a89389", "#9b867d", "#b5a096", "#8f7b73", "#ad9284", "#a18f88", "#b89b8a"]), kaide: T_(["#b0927f", "#a38473", "#bd9f8c", "#977868", "#a98c80"]), pah: T_(["#b0a59a", "#a0958a", "#c0b5a9", "#94887f", "#aa9484"]), kulah: T_(["#c2b2a7", "#b3a195", "#d2c5bb", "#a58f83", "#bca99c", "#dad0c8", "#a88877"]), kasnak: T_(["#b38a74", "#a57c67", "#c09880", "#9b7565", "#ab8f82"]), duvar: T_(["#c2a596", "#b79585", "#cbb1a3", "#c08d77", "#a89387"]), oyma: renk("#a8968a"), ic: T_(["#94705c", "#846250", "#a1806b", "#7b5a4b", "#a5765a", "#8a7264"]), akS: T_(["#bfac90", "#b3a088"]), alS: T_(["#7d5e50", "#725548"]), derz: renk("#8d7d72") }
};
// Gölgede gökyüzünün mavisi taşı morartıyordu; kaide, pah ve külah tonları biraz ısıtıldı
for (const p of Object.values(RENK)) for (const a of ["kaide", "pah", "kulah", "duvar", "kasnak"]) if (p[a]) p[a] = p[a].map(([x, y, z]) => [x * 0.98, y * 0.93, z * 0.78]);
for (const a of ["tas", "kaide", "pah", "kulah", "kasnak", "duvar"]) RENK.ali[a] = RENK.ali[a].map((c) => { const l = (c[0] + c[1] + c[2]) / 3; return c.map((v, i) => (v * 0.35 + l * 0.65 * [1.02, 1, 0.93][i]) * 0.78); }); // fotoğraflarda taş boz griye yakın
{ const m = [0, 1, 2].map((i) => RENK.bayindir.mescit.reduce((a, c) => a + c[i], 0) / RENK.bayindir.mescit.length); RENK.bayindir.mescit = RENK.bayindir.mescit.map((c) => c.map((v, i) => (v * 0.5 + m[i] * 0.5) * [1, 0.98, 0.9][i])); }
for (const a of ["timur", "bugatay", "hasan", "bayindir"]) RENK[a].pah = RENK[a].pah.map(([x, y, z]) => [x, y * 0.94, z * 0.84]);
RENK.ali.tas = RENK.ali.tas.map(([x, y, z]) => [x * 0.95, y * 0.92, z * 0.8]);
export const SR = { zincir: 0, yildiz: 1, rumi: 2, burma: 3 }, SK = { hasir: 0, dugum: 1, geo: 2, halat: 3 }, KS = 4;

for (const a of ["ic", "akS", "alS"]) RENK.ali[a] = RENK.ali[a].map((c) => c.map((v, i) => v * [1.36, 1.3, 1.2][i])); // kubbe altı fotoğraftakinden karanlık kalıyordu

// Fotoğrafla yan yana: taşlar birbirine çok yakın tonda, daha boz ve kahve; derz belli belirsiz. Tonlar ortalamaya çekilir
for (const p of Object.values(RENK)) { const ort = (L) => [0, 1, 2].map((i) => L.reduce((a, c) => a + c[i], 0) / L.length); for (const a in p) { if (["beyaz", "derz", "oyma"].includes(a)) continue; const m = ort(p[a]), g = (m[0] + m[1] + m[2]) / 3, q = ["akS", "alS"].includes(a) ? 1 : 0.84, z = ["tas", "mescit", "kusak"].includes(a) ? 0.84 : ["pah", "kaide"].includes(a) ? 0.9 : 1; p[a] = p[a].map((c) => c.map((v, i) => (g + (m[i] * 0.58 + v * 0.42 - g) * q) * [1, 1, z][i])); }
  const m = ort(p.tas); p.derz = p.derz.map((v, i) => v * 0.3 + m[i] * 0.86 * 0.7); const g = (p.oyma[0] + p.oyma[1] + p.oyma[2]) / 3; p.oyma = p.oyma.map((v, i) => (g + (v - g) * 0.84) * [1, 1, 0.86][i]); }

// Emir Ali: likenli boz yüzün arasında kızılca taşlar kalır
{ const A = RENK.ali; A.duvar = A.duvar.map(([x, y, z]) => [x * 0.96, y * 0.96, z * 0.84]); A.tas = [...A.tas.map(([x, y, z]) => [x * 1.03, y * 0.93, z * 1.04]), A.duvar[0], A.duvar[3], A.duvar[1]].map((c) => c.map((v) => v * 0.9)); }

// Fotoğraf ile aynı bakıştaki çizim ölçülüp oranlandı (gövde, kaide, pah, külah): Çifte Kümbetler daha kızıl, Bayındır'ın kaidesi daha koyu
const ORAN = { timur: { hep: [1.12, 1.03, 0.96], kulah: [1.18, 1.24, 1.3], pah: [1.02, 1.16, 1.3], kaide: [0.96, 1, 1.06] }, bugatay: { hep: [0.94, 1.2, 1.24], kulah: [1.22, 0.92, 0.82], pah: [0.97, 0.76, 0.74], kaide: [0.92, 0.78, 0.74] }, bayindir: { hep: [1.04, 0.9, 0.78], kaide: [0.72, 0.78, 0.88], pah: [0.82, 0.9, 1], kulah: [0.96, 1.08, 1.18], mescit: [0.92, 0.92, 0.95], kusak: [0.74, 0.78, 0.84] }, hasan: { hep: [1, 0.92, 0.84], kulah: [1, 1.08, 1.16] }, ali: { hep: [1, 1, 1] } };
for (const p in ORAN) for (const a in RENK[p]) { const h = ORAN[p].hep, e = ORAN[p][a] || [1, 1, 1], f = (c) => c.map((v, i) => v * h[i] * e[i]); if (!/^(ic|akS|alS)$/.test(a)) RENK[p][a] = Array.isArray(RENK[p][a][0]) ? RENK[p][a].map(f) : f(RENK[p][a]); }
// Taş taş ton farkı: her takımda birkaç koyu ve birkaç açık blok
for (const p of Object.values(RENK)) for (const a of ["tas", "kaide", "mescit"]) if (p[a]) p[a] = p[a].map((c, i) => c.map((v) => v * [1.06, 0.88, 1.02, 0.8, 1.1, 0.95, 1.04][i % 7]));

/* ---------- Şeritler: 256 en, 1024 boy, dikişsiz ---------- */
// Zincir: iki kol her dönemde düğümlenir, arada altıgen ve kare derin gözler kalır (Hasan Padişah'ın dikey şeritleri)
const zincir = (x, X, W, H) => { const n = 8, p = H / n, m = X + W / 2, a = W * 0.31, e = W * 0.1; for (let k = -1; k <= n; k++) { const y = k * p; for (const s of [-1, 1]) { bant(x, [[m + s * a, y - p * 0.12], [m + s * a, y + p * 0.42], [m + s * a * 0.32, y + p * 0.62], [m + s * a * 0.32, y + p * 0.78], [m + s * a, y + p * 0.98]], e, { alt: 25 }); bant(x, [[m + s * a, y + p * 0.18], [m + s * W * 0.46, y + p * 0.18]], e * 0.8, { alt: 25 }); } bant(x, [[m - a, y + p * 0.18], [m + a, y + p * 0.18]], e * 0.85, { alt: 25 }); } };
const yildiz = (x, X, W, H) => SERIT.yildiz(x, X, W, H, 6);
// Kıvrık dal ve rûmîler
const rumi = (x, X, W, H) => { const n = 5, p = H / n, m = X + W / 2; for (let k = 0; k < n; k++) { const y = (k + 0.5) * p; for (const s of [-1, 1]) { dal(x, m + s * W * 0.22, y, W * 0.2, s > 0 ? 2.3 : 0.8, s, W * 0.05, { tur: 4.6, n: 3 }); bant(x, [[m, y - p * 0.5], [m + s * W * 0.34, y - p * 0.18], [m + s * W * 0.34, y + p * 0.18], [m, y + p * 0.5]], W * 0.05); } palmet(x, m, y + p * 0.2, -Math.PI / 2, W * 0.26, 5); } };
const burma = (x, X, W, H) => { const n = 14, p = H / n; dolu(x, X, 0, W, H, 40); for (let k = -4; k < n + 4; k++) bant(x, [[X - 6, k * p], [X + W + 6, k * p + W * 0.55]], p * 0.62, { alt: 20 }); };
// Kaide üstündeki koyu kuşak: fotoğraftaki gibi tuğla dizisi düzeninde kısa yatay yarıklar
const hasir = (x, X, W, H) => { const c = 6, q = W / c, n = 8, p = H / n; dolu(x, X, 0, W, H, 190); for (let i = 0; i < c; i++) for (let k = -1; k <= n; k++) { const y = (k + (i % 2) * 0.5) * p; dolu(x, X + (i + 0.36) * q, y + p * 0.14, q * 0.36, p * 0.66, 38); dolu(x, X + (i + 0.72) * q, y + p * 0.44, q * 0.28, p * 0.07, 105); } };
// Emîr Bayındır'ın frizi: eğri kollu düğüm geçmesi
const dugum = (x, X, W, H) => { const n = 7, p = H / n, m = X + W / 2; for (const [f, q] of [[0, 1], [0.5, 1], [0.25, 0.52], [0.75, 0.52]]) { const L = []; for (let i = 0; i <= 140; i++) L.push([m + W * 0.36 * q * Math.sin((i / 140) * n * Math.PI + f * PI2), (i / 140) * H]); bant(x, L, W * 0.07, { oluk: 0.22, alt: 30 }); } for (let k = 0; k <= n; k++) for (const s of [-1, 1]) daire(x, m + s * W * 0.2, k * p, W * 0.035, 230); };
const geo = (x, X, W, H) => SERIT.gecme(x, X, W, H);
const atlas = (F, tohum, atla = []) => oyma(1024, 1024, (x) => F.forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, 78); f(x, i * 256, 256, 1024); if (!atla.includes(i)) cerceve(x, i * 256, 256, 1024, 9); })), { tohum, zemin: 58, dip: 0.36, leke: 0.16 });
/* ---------- Panolar: 4 x 2 göz ---------- */
// 0 yıldızlı gülçe, 1 düz yapraklı gülçe, 2 lale kollu gülçe, 3 kemer içi dal | 4 Bayındır'ın dallı panosu, 5 köşeli labirent, 6 okunamayan yazının yerine baklava geçme, 7 iç içe geçen halka
export const PN = { yildiz: 0, cark: 1, gul: 2, kemer: 3, dalli: 4, labirent: 5, yazi: 6, halka: 7 };
const cember = (X, Y, q, n = 60) => Array.from({ length: n }, (_, i) => [X + q * Math.cos((i / n) * PI2), Y + q * Math.sin((i / n) * PI2)]);
const panolar = () => oyma(2048, 1024, (x) => {
  const goz = (i, f, z = 205) => { const X = (i % 4) * 512, Y = (i >> 2) * 512; kirp(x, X, Y, 512, 512, () => { dolu(x, X, Y, 512, 512, z); f(X + 256, Y + 256, X, Y); }); };
  const gul = (X, Y, f) => { daire(x, X, Y, 250, 60); f(); bant(x, cember(X, Y, 236), 18, { kap: true }); };
  goz(0, (X, Y) => gul(X, Y, () => { for (const [n, q, w] of [[12, 160, 92], [6, 70, 76]]) for (let k = 0; k < n; k++) { const t = ((k + 0.5) / n) * PI2; bant(x, Array.from({ length: 6 }, (_, i) => [X + q * Math.cos(t) + w * 0.62 * Math.cos((i / 6) * PI2 + t), Y + q * Math.sin(t) + w * 0.62 * Math.sin((i / 6) * PI2 + t)]), 15, { kap: true }); } daire(x, X, Y, 24, 235); }));
  goz(1, (X, Y) => gul(X, Y, () => { for (let k = 0; k < 14; k++) { const t = (k / 14) * PI2; bant(x, Array.from({ length: 16 }, (_, i) => { const f = (i / 16) * PI2, q = 126 + 92 * Math.cos(f), w = 24 * Math.sin(f) * (q / 150); return [X + q * Math.cos(t) - w * Math.sin(t), Y + q * Math.sin(t) + w * Math.cos(t)]; }), 12, { kap: true, alt: 30 }); } daire(x, X, Y, 26, 240); })); // düz yapraklı gülçe: kancalı çark izlenimi vermesin
  goz(2, (X, Y) => gul(X, Y, () => { for (let k = 0; k < 8; k++) { const t = (k / 8) * PI2; dal(x, X + 150 * Math.cos(t), Y + 150 * Math.sin(t), 58, t, k % 2 ? 1 : -1, 14, { n: 3, yap: false }); palmet(x, X + 30 * Math.cos(t + 0.39), Y + 30 * Math.sin(t + 0.39), t + 0.39, 92, 3); } daire(x, X, Y, 24, 240); }));
  goz(3, (X, Y, a, b) => { for (const s of [-1, 1]) { dal(x, X + s * 120, Y + 40, 92, s > 0 ? 2.4 : 0.7, s, 20, { n: 3 }); dal(x, X + s * 120, Y + 190, 88, s > 0 ? 3.6 : -0.5, -s, 20, { n: 3 }); } palmet(x, X, b + 480, -Math.PI / 2, 230, 5); palmet(x, X, b + 250, -Math.PI / 2, 170, 5); }, 60);
  goz(4, (X, Y, a, b) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const u = a + 86 + i * 170, v = b + 64 + j * 128; dal(x, u, v, 62, (i + j) % 2 ? 0.6 : 2.6, (i + j) % 2 ? 1 : -1, 15, { n: 3 }); bant(x, [[u - 85, v + 64], [u, v + 48], [u + 85, v + 64]], 14); } }, 66);
  goz(5, (X, Y, a, b) => { const n = 13, c = 512 / n, ic = (i, j) => { const q = Math.min(i, j, n - 1 - i, n - 1 - j); return q % 2 === 0 || (q % 4 === 1 && i === n >> 1 && j < n >> 1) || (q % 4 === 3 && j === n >> 1); }; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (!ic(i, j)) continue; const u = a + (i + 0.5) * c, v = b + (j + 0.5) * c; for (const [p, q] of [[1, 0], [0, 1]]) if (i + p < n && j + q < n && ic(i + p, j + q)) bant(x, [[u, v], [u + p * c, v + q * c]], c * 0.55, { alt: 62 }); } }, 60);
  goz(6, (X, Y, a, b) => { for (let j = 0; j < 2; j++) for (const s of [-1, 1]) bant(x, Array.from({ length: 17 }, (_, i) => [a + i * 32, b + 131 + j * 250 + s * (i % 2 ? 78 : -78)]), 17); for (const y of [6, 256, 506]) bant(x, [[a, b + y], [a + 512, b + y]], 12); }, 80); // okunamayan yazının yerine baklava geçme
  goz(7, (X, Y) => gul(X, Y, () => { for (let k = 0; k < 12; k++) { const t = (k / 12) * PI2; bant(x, cember(X + 112 * Math.cos(t), Y + 112 * Math.sin(t), 108, 30), 13, { kap: true }); } daire(x, X, Y, 20, 240); }));
}, { tohum: 1481, zemin: 200, dip: 0.4, leke: 0.1 });

let onb = null; unutulacak(() => (onb = null));
export function ahlatMalzeme(cep, icli = false) {
  if (!onb || (icli && !onb.icAtTas)) { // içi gezilen kümbet, içi gezilmeyenden sonra açılırsa iç malzemeler eklenir
    const gz = gozenekDoku(), kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, K = ([c, k], t, b = 3) => Mt({ map: doku(kc(c), { tekrar: t, tam: true }), bumpMap: doku(kc(k), { renk: false, tekrar: t, tam: true }), bumpScale: b, roughness: 0.95 });
    onb ??= {
      atTas: yaslandir(isle(Mt({ map: gz, roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.5, kabart: 1.3, doy: 0.08, buyut: 0.6 }), { tane: 0.42, liken: 0.22, iz: 0.22, lk: [0.42, 0.33, 0.25] }), atKaide: yaslandir(isle(Mt({ map: gz, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.6, kabart: 1.5, doy: 0.1, buyut: 0.7 }), { tane: 0.5, liken: 0.85, iz: 0.24, doygun: 0.9 }), atDuz: yaslandir(isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.6, doy: 0.08 }), { tane: 0.4, liken: 0.25, iz: 0.2, lk: [0.42, 0.34, 0.26] }),
      atSerit: yaslandir(K(atlas([zincir, yildiz, rumi, burma], 1279, [3]), true, 4), { tane: 0.35, liken: 0.2, iz: 0.2, lk: [0.42, 0.34, 0.26] }), atKusak: yaslandir(K(atlas([hasir, dugum, geo, burma], 1280, [3]), true, 5), { tane: 0.4, liken: 0.22, iz: 0.2, lk: [0.46, 0.4, 0.32] }), atPano: K(panolar(), false, 4), atKara: Mt({ color: "#0f0c0a", roughness: 0.7 }), atCam: Mt({ color: "#33414a", roughness: 0.1, metalness: 0.3 }), atDemir: Mt({ roughness: 1, metalness: 0, envMapIntensity: 0.5 }), atAhsap: isle(Mt({ map: gz, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.4, doy: 0.1 }), atOt: Mt({ roughness: 1 })
    };
    if (icli) Object.assign(onb, { icAtTas: isle(Ic({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.1 }), icAtDuz: Ic({ map: gz, roughness: 0.95 }), icAtKara: Ic({ color: "#171310", roughness: 0.9 }), icAtAhsap: Ic({ color: "#ffffff", roughness: 0.65 }), icAtGun: Ic({ color: "#ffffff", emissive: "#e8f0fb", emissiveIntensity: 1.05 }),
      icAtDos: isle(Ic({ map: doku(kc(blok(1287, ["#b3a18f", "#a59482", "#bfae9b", "#ab9a8b"], { sira: 8, w0: 0.5, w1: 0.9, derz: "#75685b", dg: 3, yas: 0.25, n: 512 }))), roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.08, dik: false }) });
  }
  return onb;
}
