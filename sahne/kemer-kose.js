// Kemer köşesi: orgu() sıraları kemer boşluğunun kenarında basamaklı kesilir. Kalan üçgen boşluğu, komşu sıranın renginde ve yalnız kemer dişinin dışında kapatır; derzleri örtmez.
// D: orgu'ya verilen kemB boşluğu, sira(h) → [sıranın altı, malzeme, renk]; dik kenar her sıranın altındaki kemer genişliğidir.
export function kemerKose(Y, M, D, sira, { d = -0.002, ad = 0.026 } = {}) {
  const [L0, R0] = D.w(D.y), x = (L0 + R0) / 2; for (let h = D.y; h < D.h1 + 0.3; h += ad) {
    const [alt, m, c] = sira(h + ad / 2), a = h >= D.h1 ? 0 : (D.w(h + ad)[1] - x), b = alt >= D.h1 - 0.004 ? 0 : D.w(Math.max(D.y + 0.001, alt))[1] - x; if (b - a < 0.004) continue;
    for (const e of [-1, 1]) { const p = x + (e < 0 ? -b : a), q = x + (e < 0 ? -a : b); Y(m).dort(M(p, h, d), M(q, h, d), M(q, h + ad, d), M(p, h + ad, d), [p / 4, h / 4, q / 4, h / 4, q / 4, (h + ad) / 4, p / 4, (h + ad) / 4], c); }
  }
}
