// Ebû Şeybe el-Hudrî Türbesi'nin içi: iki duvarı sur taşı, iki duvarı pembe sıva, tahta tavan, uzun sanduka. Dayanak: Sadrettin'in 2023 tarihli iç fotoğrafı (Commons, CC BY-SA 4.0).
// Tahmin: batı duvarının pencereleri dıştan alındı; tavan yüksekliği fotoğrafın oranından. Sırma yazı doğrulanamadığı için örtüde yalnız dal ve çiçek vardır.
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { yayN, PI, kar } from "./cimcime-ortak.js";
import { canliYap } from "./barok-ortak.js";
import { ebMalzeme, R } from "./ebu-seybe-doku.js";
import { D4, FL, KAPI, KW, KH, PEN, PW, PY0, PY1, BP } from "./ebu-seybe.js";

const A0 = -3.35, A1 = 4.35, B0 = -2.75, B2 = 2.75, HT = 3.5, B1 = [1, 1, 1];
export function ebIc(S, o) {
  const { P, W, g, r, T_: T } = o, cep = !!S.cep, { pano, yanlar, kutu, izgara } = T, Y = (ad) => S.b("icEb" + ad), cev = (p) => [...p, p[0]].reverse();
  const ic = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], M = (u, h, z = 0) => W(p[0] + d[0] * u - d[1] * z, p[1] + d[1] * u + d[0] * z, FL + h); M.l = l; return M; };
  const Ku = ic([A0, B0], [A1, B0]), Do = ic([A1, B0], [A1, B2]), Gu = ic([A1, B2], [A0, B2]), Ba = ic([A0, B2], [A0, B0]); // odanın içinden bakanın soldan sağa yürüyüşü; z içeri doğru
  const nis = (u, w, y0, yk) => [[u - w / 2, y0], [u + w / 2, y0], ...yayN(w / 2, w * 0.42, yk, 0, 16, u).reverse()];
  pano("icEbSur", Ku, D4(0, Ku.l, 0, HT), 0, [0.96, 0.94, 0.9], (u, h) => [u / 4, h / 4]); pano("icEbSur", Do, D4(0, Do.l, 0, HT), 0, [0.9, 0.88, 0.84], (u, h) => [u / 4 + 0.4, h / 4 + 0.1]);
  const pen = (M, L, kap) => { const y0 = PY0 - FL, y1 = PY1 - FL, N = L.map(([u, w]) => nis(u, w + 0.42, y0 - 0.02, y1 - 0.12)); if (kap !== undefined) N.push(nis(kap, KW + 0.1, 0, KH + 0.06)); pano("icEbSiva", M, D4(0, M.l, 0, HT), 0, R.icSiva, undefined, N); for (const p of N) yanlar("icEbSiva", M, cev(p), 0, -0.26, kar(R.icSiva, 0.9));
    L.forEach(([u, w], i) => { const p = N[i], h1 = y1 - 0.02; pano("icEbSiva", M, p, -0.26, kar(R.icSiva, 0.94)); pano("icEbGun", M, D4(u - w / 2, u + w / 2, y0, h1), -0.25); izgara(M, u - w / 2, u + w / 2, y0, h1, -0.235, { a: cep ? 0.2 : 0.145, b: cep ? 0.24 : 0.16, q: 0.009, c: [0.12, 0.12, 0.12] }); kutu("icEbDuz", M, u, y0 - 0.05, w + 0.42, 0.05, -0.26, 0.03, R.mermer[0]); for (const [x, h, b, q] of [[u - w / 2 + 0.03, y0, 0.08, h1 - y0], [u + w / 2 - 0.03, y0, 0.08, h1 - y0], [u, y0, 0.09, h1 - y0], [u, y0, w, 0.08], [u, h1 - 0.08, w, 0.08], [u, y0 + (h1 - y0) * 0.56, w, 0.09]]) kutu("icEbAhsap", M, x, h, b, q, -0.225, -0.17, R.dograma); }); };
  pen(Gu, PEN.map((a) => [A1 - a, PW]), A1 - KAPI); pen(Ba, BP.map((b) => [B2 - b, 0.95]));
  // Süpürgelik, tavan silmesi, tavan tahtaları
  for (const [M, u0, u1] of [[Ku, 0, Ku.l], [Do, 0, Do.l], [Ba, 0, Ba.l], [Gu, 0, A1 - KAPI - KW / 2 - 0.05], [Gu, A1 - KAPI + KW / 2 + 0.05, Gu.l]]) kutu("icEbAhsap", M, (u0 + u1) / 2, 0, u1 - u0, 0.1, 0, 0.025, kar(R.dograma, 0.8));
  for (const M of [Ku, Do, Gu, Ba]) kutu("icEbAhsap", M, M.l / 2, HT - 0.12, M.l, 0.12, 0, 0.05, kar(R.kapi, 0.85));
  { const m = cep ? 20 : 30, w = (B2 - B0) / m, z = FL + HT; for (let i = 0; i < m; i++) { const b0 = B0 + i * w, b1 = b0 + w, c = kar(R.kapi, 0.95 + r() * 0.35); Y("Ahsap").dort(W(A0, b0, z), W(A1, b0, z), W(A1, b1, z), W(A0, b1, z), [0, i * 0.17, 3.8, i * 0.17, 3.8, i * 0.17 + 0.09, 0, i * 0.17 + 0.09], c); if (i) cubuk(S, "icEbAhsap", W(A0, b0, z - 0.012), W(A1, b0, z - 0.012), 0.016, kar(R.kapi, 0.6), 4); } }
  // Zemin: gri halı, duvar diplerinde ve sanduka çevresinde koyu örgülü kuşak
  const yz = (ad, a0, a1, b0, b1, h, uv, c = B1) => Y(ad).dort(W(a0, b0, FL + h), W(a1, b0, FL + h), W(a1, b1, FL + h), W(a0, b1, FL + h), uv, c); yz("Hali", A0 - 0.02, A1 + 0.02, B0 - 0.02, B2 + 0.4, 0, [0, 0, 7.7, 0, 7.7, 5.9, 0, 5.9]);
  const cer = (a0, a1, b0, b1, q) => { const k = 4 * q, l = (b1 - b0 - 2 * q) / k; for (const b of [b0, b1 - q]) yz("Serit", a0, a1, b, b + q, 0.004, [0, 0, (a1 - a0) / k, 0, (a1 - a0) / k, 1, 0, 1]); for (const x of [a0, a1 - q]) Y("Serit").dort(W(x, b0 + q, FL + 0.004), W(x, b1 - q, FL + 0.004), W(x + q, b1 - q, FL + 0.004), W(x + q, b0 + q, FL + 0.004), [0, 0, l, 0, l, 1, 0, 1], B1); }; cer(A0 + 0.04, A1 - 0.04, B0 + 0.04, B2 - 0.04, 0.24); cer(-2.75, 2.75, -1.5, 0.9, 0.22);
  // Sanduka: beşik çatılı uzun örtü
  const X0 = -2.05, X1 = 2.45, bm = -0.3, HW = 0.68, H0 = 0.74, H1 = 1.2, kes = [[HW + 0.05, 0.02], [HW, H0 * 0.5], [HW - 0.02, H0], [HW * 0.5, (H0 + H1) / 2 + 0.03], [0, H1]], uz = [0]; for (let i = 1; i < kes.length; i++) uz.push(uz[i - 1] + Math.hypot(kes[i][0] - kes[i - 1][0], kes[i][1] - kes[i - 1][1])); const tl = uz[uz.length - 1], N = cep ? 24 : 60;
  for (const s of [1, -1]) ag(Y("Ortu"), (i, j) => { const u = i / N, k = kes[j], d = j ? 1 : 1 + 0.03 * Math.sin(i * 1.7); return W(X0 + (X1 - X0) * u, bm + s * k[0] * d, FL + k[1]); }, N, kes.length - 1, () => B1, (i, j) => [s > 0 ? i / N : 1 - i / N, uz[j] / tl]);
  for (const [x, s] of [[X0, -1], [X1, 1]]) { const p = [...kes, ...kes.slice().reverse().map(([w, h]) => [-w, h])], M = (u, h, z = 0) => W(x + s * z, bm + u, FL + h); pano("icEbOrtu", M, p, 0.004, B1, (u, h) => [0.3 + u / 4.5, Math.min(0.98, h / tl)]); }
  yz("Duz", X0 - 0.28, X1 + 0.28, bm - 1.0, bm + 1.0, 0.007, [0, 0, 1, 0, 1, 1, 0, 1], [0.5, 0.45, 0.38]);
  // Baştaki kavuk ve ona sarılı kadife
  { const c = P(X0 - 0.02, bm), K = cep ? 28 : 56, L = [[0.36, 0.05], [0.33, 0.5], [0.3, 0.95], [0.24, 1.2], [0.17, 1.5], [0.12, 1.75], [0.1, 1.86]]; ag(Y("Kadife"), (i, j) => { const a = (i / K) * 2 * PI, [q, h] = L[j], w = q * (1 + 0.1 * Math.sin(a * 9 + j * 0.4) * (1 - j / 8)), k = Math.cos(a) > 0 ? 1 + 0.35 * (1 - j / 6) : 1; return W(X0 - 0.02 + Math.cos(a) * w * k, bm + Math.sin(a) * w * 1.05, FL + h); }, K, L.length - 1, (i) => kar(R.kadife, 0.85 + 0.3 * Math.abs(Math.sin(i * 0.99))));
    const y = g + FL + 1.84, kv = [[0.1, 0], [0.19, 0.03], [0.255, 0.1], [0.28, 0.19], [0.265, 0.29], [0.2, 0.37], [0.1, 0.415], [0.004, 0.425]]; ag(Y("Kadife"), (i, j) => { const a = (i / K) * 2 * PI, [q, h] = kv[j], w = q * (1 + 0.012 * Math.sin(a * 14 + j * 1.6)); return [c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w, y + h]; }, K, kv.length - 1, (i, j) => kar(R.sarik, 0.9 + 0.15 * Math.sin(i * 0.8 + j)));
    for (const s of [1, -1]) { let e = null; for (let i = 0; i <= 14; i++) { const u = i / 14, q = 0.14 + (HW - 0.13) * u, h = q < HW * 0.5 ? H1 - (q / (HW * 0.5)) * 0.2 : 1.0 - ((q - HW * 0.5) / (HW * 0.5)) * 0.25, p = W(X0 + 0.16 + 0.7 * Math.sin((u * PI) / 2), bm + s * q, FL + h + 0.02 + 0.24 * (1 - u) ** 5); if (e) cubuk(S, "icEbAltin", e, p, 0.011, B1, 5); e = p; } } }
  // Pirinç avize: iki kat kol, mum biçimli lambalar
  { const c = P(0.9, 0.1), y = g + FL + 2.25, u = (a, h) => [a, y + h]; cubuk(S, "icEbAltin", [...c, g + FL + HT], [...c, y + 0.6], 0.008, B1, 5); S.torna("icEbAltin", c, [u(0.01, 0.62), u(0.05, 0.56), u(0.02, 0.5), u(0.05, 0.4), u(0.025, 0.3), u(0.07, 0.2), u(0.03, 0.1), u(0.09, 0.0), u(0.1, -0.06), u(0.06, -0.14), u(0.03, -0.2), u(0.01, -0.24)], 16);
    for (const [m, q, h, f] of [[8, 0.36, 0.02, 0], [4, 0.2, 0.3, 0.4]]) for (let i = 0; i < m; i++) { const a = f + (i / m) * 2 * PI, V = (d, z) => [c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, y + z]; let e = V(0.04, h); for (let j = 1; j <= 6; j++) { const k = j / 6, z = V(0.04 + (q - 0.04) * k, h - 0.1 * Math.sin(k * PI) + 0.07 * k * k); cubuk(S, "icEbAltin", e, z, 0.008, B1, 5); e = z; } const p = [e[0], e[1]], z = e[2]; S.torna("icEbAltin", p, [[0.008, z], [0.035, z + 0.012], [0.012, z + 0.02], [0.012, z + 0.09]], 8); S.torna("icEbAlev", p, [[0.012, z + 0.09], [0.022, z + 0.11], [0.022, z + 0.18], [0.004, z + 0.21]], 8); } }
}
export function ebCanli(o, S, K, sahne) {
  const at = (a, b, h) => { const q = o.W(a, b, h); return [q[0], q[2], -q[1]]; };
  return canliYap(S, K, sahne, ebMalzeme(S.cep), { at, spot: [0.5, -1.7, 3.4], hedef: [0.1, 0.1, 0.8], guc: 13, isik: [["#ffeeda", [0.9, 0.1, 2.75], 6, 9], ["#eef4ff", [-2.2, 1.9, 2.1], 4, 8], ["#eef4ff", [3, 1.6, 2.2], 3, 8]], gun: ["icEbGun"], bas: [["icEbAlev", 1.6]], kam: [-1.2, 1.7, 2.0], icerde(x, y, h) { const [a, b] = o.ab(x, y); return h > o.g && h < o.g + FL + HT + 0.1 && a > A0 - 0.1 && a < A1 + 0.1 && b > B0 - 0.1 && b < B2 + 0.12; } });
}
