// Eskime izleri ("k" işi): düzensiz kenarlı leke, derzden taşan harç, konuma göre koyulaşan duvar. N(s, h, k): s sağa, h yukarı, k dışarı.
const kar = (c, k) => c.map((v) => v * k);
export function izTakim({ pano, r, cep }) {
  // Köşeli, düzensiz leke: w ve b yarı boylar
  const leke = (ad, N, u, h, w, b, k, c) => { const n = cep ? 7 : 11, z = r() * 6; pano(ad, N, Array.from({ length: n }, (_, i) => { const t = ((i + (r() - 0.5) * 0.7) / n) * 2 * Math.PI, e = 0.62 + r() * 0.3 + 0.16 * Math.sin(3 * t + z), cs = Math.cos(t), sn = Math.sin(t); return [u + Math.sign(cs) * Math.abs(cs) ** 0.75 * w * e, h + Math.sign(sn) * Math.abs(sn) ** 0.75 * b * e]; }), k, c); };
  // Derz boyunca elle çekilmiş açık harç: hs derz yükseklikleri, n şerit sayısı, bos(u, h) dolu olmayan yer
  const harc = (ad, N, [u0, u1], hs, n, k, renk, { boy = [0.2, 0.75], en = [0.006, 0.02], bos } = {}) => { for (let i = 0; i < (cep ? n / 2 : n); i++) { const l = boy[0] + r() * (boy[1] - boy[0]), a = u0 + r() * (u1 - u0 - l), h = hs[(r() * hs.length) | 0]; if (a < u0 || (bos && [0, 0.5, 1].some((f) => bos(a + l * f, h)))) continue; const m = cep ? 3 : 6, y = (f) => (en[0] + r() * (en[1] - en[0])) * Math.min(1, 3 * f * (1 - f) + 0.25), A = [], B = []; for (let j = 0; j <= m; j++) { const f = j / m; A.push([a + l * f, h - y(f)]); B.unshift([a + l * f, h + y(f)]); } pano(ad, N, [...A, ...B], k, typeof renk === "function" ? renk(a, h) : renk); } };
  // Silme altından süzülen su izi: h üst kenar, w yarı en, b boy; aşağı doğru sivrilir
  const akinti = (ad, N, u, h, w, b, k, c) => { const e = (r() - 0.5) * w; pano(ad, N, [[u - w, h], [u - w * (0.55 + r() * 0.3), h - b * (0.4 + r() * 0.2)], [u + e - w * 0.15, h - b], [u + e + w * 0.2, h - b * 0.92], [u + w * (0.5 + r() * 0.3), h - b * (0.35 + r() * 0.3)], [u + w, h]], k, c); };
  return { leke, harc, akinti };
}
// Takımı olmayan modeller için dışbükey çokgen: ad tam kaplama adı, L saat yönünün tersine [s, h]
export const yelpaze = (S, m = 4) => (ad, N, L, k, c) => { const n = L.length, Y = S.b(ad); for (let i = 1; i + 1 < n; i += 2) { const q = [0, i, i + 1, Math.min(i + 2, n - 1)].map((j) => L[j]); Y.dort(...q.map(([u, h]) => N(u, h, k)), q.flatMap(([u, h]) => [u / m, h / m]), c); } };
// Renkleri dünya konumuna göre çarpan takım: ton(p) çarpan ya da [r, g, b] çarpanı verir
export const tonlu = (T, ton) => ({ ...T, Y: (ad) => { const F = T.Y(ad); return { dort: (a, b, c, d, uv, w) => { const t = ton([0, 1, 2].map((i) => (a[i] + c[i]) / 2)); F.dort(a, b, c, d, uv, typeof t === "number" ? kar(w, t) : w.map((v, i) => v * t[i])); } }; } });
