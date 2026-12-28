// Şah Hûban, Ramazan Efendi, Molla Lutfî ve Lohusa Sultan modellerinin ortak malzemeleri ve küçük yapı araçları (kaplamaların tamamı çizim).
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d dışa; metre → [x, y, yükseklik]
import { isle, unutulacak } from "./foto.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cubuk } from "./hudayi.js";
import { renk, B } from "./yapi.js";

export const kar = (c, k) => c.map((v) => v * k), PI = Math.PI;
// Küfeki taşı: açık zeminde yatay, ince delikler; bulut gibi iri leke yok
const kufeki = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1575); x.fillStyle = "#ecebe7"; x.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { const y = r() * n, h = 2 + r() * 9, X = r() * n, w = 60 + r() * 260; for (const o of [0, -n]) { x.fillStyle = `rgba(${r() < 0.6 ? "120,108,92" : "255,253,247"},${0.03 + r() * 0.05})`; x.beginPath(); x.ellipse(X + o + w / 2, y, w / 2, h, 0, 0, 7); x.fill(); } } const yt = Array.from({ length: 34 }, () => [r() * n, 6 + r() * 26]); for (let i = 0; i < 13000; i++) { const b = yt[(r() * 34) | 0], q = 0.45 + r() ** 6 * 1.5, y = r() < 0.6 ? (b[0] + (r() + r() - 1) * b[1] + n) % n : r() * n; x.fillStyle = r() < 0.74 ? `rgba(84,74,62,${0.1 + r() * 0.3})` : `rgba(255,252,244,${0.2 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * n, y, q * (1.1 + r() * 1.3), q * 0.7, (r() - 0.5) * 0.3, 0, 7); x.fill(); } return c; };
// Temiz badana: ince taneli, çok hafif dalgalı
export const badana = (tohum) => { const n = 512, [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = "#f7f7f5"; x.fillRect(0, 0, n, n); for (let i = 0; i < 26; i++) { const X = r() * n, Y = r() * n, R = 40 + r() * 110; for (const a of [0, -n, n]) for (const b of [0, -n, n]) { const d = x.createRadialGradient(X + a, Y + b, 0, X + a, Y + b, R); d.addColorStop(0, `rgba(${r() < 0.6 ? "150,142,128" : "255,255,255"},${0.03 + r() * 0.04})`); d.addColorStop(1, "rgba(200,195,185,0)"); x.fillStyle = d; x.fillRect(X + a - R, Y + b - R, 2 * R, 2 * R); } } for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() < 0.55 ? "120,114,104" : "255,255,255"},${0.03 + r() * 0.07})`; x.fillRect(r() * n, r() * n, 1 + r(), 1 + r()); } return c; };
let onb = null; unutulacak(() => (onb = null));
export function idMalzeme() {
  if (onb) return onb; const gz = gozenekDoku(), bd = doku(badana(1577)), P = (guc, kabart, o = {}, ad = "puruzlu", uv = [4, 4]) => isle(Mt({ map: gz, ...o }), ad, { uv, guc, kabart, doy: 0.08 });
  return (onb = {
    idTas: P(0.32, 0.9, { map: doku(kufeki()), roughness: 0.95 }, "tas"), idTug: P(0.32, 0.7, { roughness: 0.95 }), idDuz: P(0.35, 0.5), idSiva: P(0.07, 0.3, { map: bd, roughness: 0.96 }, "siva"), idKursun: P(0.3, 0.25, { roughness: 0.55, metalness: 0.25 }), idMermer: P(0.12, 0.2, { map: bd, roughness: 0.6 }), idToprak: P(0.9, 1.4, { roughness: 1 }), idKiremit: P(0.5, 0.6, { roughness: 0.85 }),
    idAhsap: P(0.6, 0.6, { roughness: 0.6 }, "ahsap", [2, 2]), idKabuk: P(1.1, 2, { roughness: 1 }, "ahsap", [1.2, 1.2]), idDemir: Mt({ roughness: 0.5, metalness: 0.35 }), idBoya: Mt({ roughness: 0.6 }), idYaprak: Mt({ roughness: 0.8 }), idPirinc: Mt({ roughness: 0.4, metalness: 0.6 }), idKara: Mt({ color: "#100e0d", roughness: 0.8 }), idCam: Mt({ color: "#2b3032", roughness: 0.14, metalness: 0.2 })
  });
}
// Üstü beşik çatı gibi eğimli harpuşta: u0-u1 boyunca, d0 (arka) ile d1 (ön) arasında
export function harpusta(S, ad, M, u0, u1, h, d0, d1, c, { tas = 0.06, alin = 0.1, bas = 0.24, parca = 1.1, r = Math.random } = {}) {
  const Y = S.b(ad), m = (d0 + d1) / 2, K = [[d1 - 0.02, h - 0.05], [d1 + tas, h], [d1 + tas, h + alin], [m + 0.02, h + alin + bas], [m - 0.02, h + alin + bas], [d0 - tas, h + alin], [d0 - tas, h], [d0 + 0.02, h - 0.05]], n = Math.max(1, Math.round((u1 - u0) / parca)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) { const a = u0 + i * w + 0.003, b = u0 + (i + 1) * w - 0.003, k = kar(c, 0.92 + r() * 0.12), o = r(); for (let j = 1; j < K.length; j++) { const p = K[j - 1], q = K[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]); Y.dort(M(a, p[1], p[0]), M(b, p[1], p[0]), M(b, q[1], q[0]), M(a, q[1], q[0]), [o + a / 4, j * 0.1, o + b / 4, j * 0.1, o + b / 4, j * 0.1 + l / 4, o + a / 4, j * 0.1 + l / 4], kar(k, j === 1 || j === 7 ? 0.6 : 1)); } }
  for (const u of [u0, u1]) for (let j = 1; j + 1 < K.length; j++) Y.dort(M(u, K[0][1], K[0][0]), M(u, K[j][1], K[j][0]), M(u, K[j + 1][1], K[j + 1][0]), M(u, K[j + 1][1], K[j + 1][0]), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.9));
}
// Lokma parmaklık: çubuklar ve düğümler
export function lokma(S, M, x0, x1, h0, h1, d, { nx = 6, ny = 11, q = 0.011, c = renk("#3b4140"), top = 1, ad = "idDemir" } = {}) {
  const X = Array.from({ length: nx - 1 }, (_, i) => x0 + ((x1 - x0) * (i + 1)) / nx), H = Array.from({ length: ny - 1 }, (_, j) => h0 + ((h1 - h0) * (j + 1)) / ny);
  for (const x of X) cubuk(S, ad, M(x, h0, d), M(x, h1, d), q, c, 5); for (const h of H) cubuk(S, ad, M(x0, h, d), M(x1, h, d), q, c, 5);
  if (top && !S.cep) for (const x of X) for (const h of H) cubuk(S, ad, M(x, h - q * 1.9, d), M(x, h + q * 1.9, d), q * 2, c, 6);
}
// Ot ve çalı: yaprak yaprak
export function yesil(S, p, z, R, H, n, r, L = ["#4f6a34", "#5f7a3c", "#41582c"], boy = 0.06) { const Y = S.b("idYaprak"), N = Math.round(S.cep ? n * 0.4 : n), K = L.map(renk); for (let i = 0; i < N; i++) { const a = r() * 6.283, q = R * Math.sqrt(r()), h = H * r() * Math.sqrt(Math.max(0.05, 1 - (q / R) ** 2)), x = p[0] + q * Math.cos(a), y = p[1] + q * Math.sin(a), s = boy * (0.7 + r() * 0.7) * (S.cep ? 1.4 : 1), t = r() * 6.283, e = (r() - 0.3) * s, c = kar(K[(r() * K.length) | 0], 0.65 + 0.5 * (h / (H || 1)) + r() * 0.2), C = Math.cos(t), D = Math.sin(t); Y.dort([x - D * s * 0.3, y + C * s * 0.3, z + h], [x + C * s * 0.6, y + D * s * 0.6, z + h + e * 0.5], [x + D * s * 0.3, y - C * s * 0.3, z + h], [x - C * s * 0.5, y - D * s * 0.5, z + h - e * 0.4], [0, 0, 1, 0, 1, 1, 0, 1], c); } }
export function ot(S, p, z, r, boy = 0.12, n = 7) { const Y = S.b("idYaprak"); for (let i = 0; i < n; i++) { const a = r() * 6.283, w = 0.006, C = Math.cos(a), D = Math.sin(a), e = boy * (0.2 + r() * 0.5), h = boy * (0.5 + r() * 0.6), c = kar(renk(["#5d7436", "#6d7f40", "#7d8548"][(r() * 3) | 0]), 0.8 + r() * 0.3); Y.dort([p[0] - D * w, p[1] + C * w, z - 0.02], [p[0] + D * w, p[1] - C * w, z - 0.02], [p[0] + C * e, p[1] + D * e, z + h], [p[0] + C * e, p[1] + D * e, z + h], [0, 0, 1, 0, 1, 1, 0, 1], c); } }
// Yelpaze yapraklı palmiye
export function palmiye(S, p, z, H, r) {
  const G = renk("#6e5a45"), n = S.cep ? 8 : 12, m = S.cep ? 14 : 34; let v = null; for (let j = 0; j <= m; j++) { const t = j / m, q = 0.24 - 0.04 * t + (j % 2) * 0.035, k = [p[0] + 0.12 * Math.sin(t * 2), p[1], z - 0.1 + t * H]; if (v) cubuk(S, "idKabuk", v, k, q, kar(G, 0.75 + 0.3 * r()), n); v = k; }
  const Y = S.b("idYaprak"), N = S.cep ? 22 : 40; for (let i = 0; i < N; i++) { const a = i * 2.4, e = 1.25 - (i / N) * 2.0, L = 0.8 + r() * 0.3, C = Math.cos(a), D = Math.sin(a), u = [v[0] + C * Math.cos(e) * L, v[1] + D * Math.cos(e) * L, v[2] + Math.sin(e) * L + 0.15], c = kar(renk(i > N * 0.82 ? "#8a7a4c" : "#5c7a3e"), 0.75 + r() * 0.35); cubuk(S, "idKabuk", v, u, 0.014, kar(c, 0.9), 3);
    const s = S.cep ? 9 : 15; for (let k = 0; k < s; k++) { const f = (k / (s - 1) - 0.5) * 3.6, R = 0.75 * (1 - 0.25 * Math.abs(f) / 1.8), dx = Math.cos(f), dy = Math.sin(f), w = [C * Math.cos(e) * dx - D * dy, D * Math.cos(e) * dx + C * dy, Math.sin(e) * dx - 0.28], uc = [u[0] + w[0] * R, u[1] + w[1] * R, u[2] + w[2] * R], nn = 0.022; Y.dort(u, [u[0] + w[0] * R * 0.5 - D * nn, u[1] + w[1] * R * 0.5 + C * nn, u[2] + w[2] * R * 0.42], uc, [u[0] + w[0] * R * 0.5 + D * nn, u[1] + w[1] * R * 0.5 - C * nn, u[2] + w[2] * R * 0.42], [0, 0, 1, 0, 1, 1, 0, 1], kar(c, 0.85 + r() * 0.25)); } }
}
// Çevredeki rastgele ağaç, lamba ve taşları verilen bölgeden uzak tutar
export function ayikla(S, o, ic) { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !ic(x, y)); if (S.serpistir) { const es = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => !ic(x, y); S.serpistir = function (b) { const d = es.call(this, b); for (const t in d.agac || {}) if (Array.isArray(d.agac[t])) d.agac[t] = d.agac[t].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); for (const k of ["lamba", "yeni", "tas"]) if (d[k]) d[k] = d[k].filter(uz); return d; }; } }
export { renk, B };
