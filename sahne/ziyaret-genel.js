// Kendi durakları yazılmamış türbede rehberli ziyaret: uzaktan bakış, yaklaşma, kabrin önü ve çevre
export function genelZiyaret(s, b) {
  const t = s.t, m = s.merkez, u = b.u, [x0, y0, x1, y1] = t.id === "yahya-efendi" ? [m[0] + u[0] * 30, m[1] + u[1] * 30, m[0] + (u[0] * 0.7 - u[1] * 0.72) * 12, m[1] + (u[0] * 0.72 + u[1] * 0.7) * 12] : s.asil.yuru, L = Math.hypot(x1 - x0, y1 - y0) || 1, g = t.id === "eyup-sultan" || t.id === "yahya-efendi" ? 0 : Math.max(0, Math.min(0.2, (L - 4) / L)), kis = (a, n = 300) => { a = String(a || ""); if (a.length <= n) return a; const k = a.slice(0, n), i = k.lastIndexOf(". "); return i > 80 ? k.slice(0, i + 1) : k.replace(/\s\S*$/, "…"); };
  const hava = (a, d, e) => { const c = Math.cos(a), q = Math.sin(a); return [m[0] + (u[0] * c - u[1] * q) * d, m[1] + (u[0] * q + u[1] * c) * d, s.kh + Math.tan(e) * d]; }, yer = (k) => { const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k; return [x, y, Math.max(s.h(x, y), s.asil.icKat ?? -1e9) + 1.7]; }, hedef = [x1, y1, Math.max(yer(g)[2] + 0.2, s.kh + 1.9)], tepe = [...m, s.kh + (s.tepe - s.kh) * 0.35];
  return [
    { yol: [hava(0.25, b.d, b.e), hava(0, b.d * 0.8, b.e)], bak: tepe, ad: t.ad, yazi: kis(t.ozet) },
    { yol: [yer(0)], bak: [hedef[0], hedef[1], hedef[2] + 0.6], ad: "Türbenin önünde", yazi: kis(t.turbe?.[0] || t.adres) },
    { yol: [yer(g)], bak: hedef, ad: "Huzurda", yazi: kis(t.hayat?.[0] || t.ozet) },
    { yol: [yer(0), hava(0.06, b.d, b.e)], bak: tepe, ad: "Türbenin çevresi", yazi: kis(t.turbe?.[1] || t.hayat?.[1] || t.adres) }];
}
