// Düzensiz moloz örgü: her taş ayrı, kenarları kırık çokgen; aralarında taşın ucunu yer yer örten açık harç. Evhadüddîn ve İç Karaaslan türbeleri kullanır.
// M(u, h, d): u bakana göre sağa, h yukarı, d dışa (metre)
const kar = (c, k) => c.map((v) => v * k);
export function moloz(S, r, ad) {
  const Y = () => S.b(ad), cep = !!S.cep, sec = (L) => L[(r() * L.length) | 0];
  function tas(M, p, d, c) {
    const m = p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]), N = p.length, e = [(r() - 0.5) * d * 0.5, (r() - 0.5) * d * 0.5], hal = (b, z) => p.map(([u, h], i) => { const l = Math.hypot(u - m[0], h - m[1]) || 1, k = Math.max(0.3, 1 - (b * (1 + 0.5 * Math.sin(i * 2.7 + uk[0] * 9))) / l); return [m[0] + (u - m[0]) * k, m[1] + (h - m[1]) * k, z + (z > 0 ? e[0] * Math.sign(u - m[0]) + e[1] * Math.sign(h - m[1]) : 0)]; }), uk = [r(), r()], X = (q) => [q[0] / 4 + uk[0], q[1] / 4 + uk[1]], H = cep ? [hal(0, -0.012), hal(0.016, d)] : [hal(0, -0.012), hal(0.007, d * 0.62), hal(0.026, d)];
    for (let k = 1; k < H.length; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, L = [H[k - 1][i], H[k - 1][j], H[k][j], H[k][i]]; Y().dort(...L.map((q) => M(...q)), L.flatMap(X), kar(c, k === 1 ? 0.8 : 0.96)); }
    const T = H.at(-1); for (let i = 1; i + 1 < N; i += 2) { const L = [T[0], T[i], T[i + 1], T[Math.min(i + 2, N - 1)]]; Y().dort(...L.map((q) => M(...q)), L.flatMap(X), c); }
  }
  // Kırık kenarlı taş çevresi
  function cevre(u0, u1, h0, h1, kab) {
    const w = u1 - u0, h = h1 - h0, k = Math.min(w, h), j = (s = 1) => (r() - 0.5) * kab * s, a = () => k * (0.03 + r() * r() * 0.26), q = [a(), a(), a(), a()], P = [[u0 + q[0], h0 + j()], [u1 - q[1], h0 + j()], [u1 + j(0.7), h0 + q[1] * 0.8], [u1 + j(0.7), h1 - q[2] * 0.8], [u1 - q[2], h1 + j()], [u0 + q[3], h1 + j()], [u0 + j(0.7), h1 - q[3] * 0.8], [u0 + j(0.7), h0 + q[0] * 0.8]]; if (cep) return P;
    if (w > 0.24) { P.splice(5, 0, [u0 + w * (0.35 + r() * 0.3), h1 + j(0.9)]); P.splice(1, 0, [u0 + w * (0.35 + r() * 0.3), h0 + j(0.9)]); } return P;
  }
  /* L: yarı en; bos: [u0, u1, h0, h1] açıklıklar; boy: taş yüksekliği aralığı; en: taş eni çarpanı; renk(h) */
  function orgu(M, L, h0, h1, { bos = [], renkler, boy = [0.12, 0.27], en = 1, kab = 0.022, tasma = [0.008, 0.03], ara = [0.006, 0.014], ton = () => 1 } = {}) {
    const say = cep ? 1.35 : 1; let h = h0; while (h < h1 - 0.05) {
      let dh = (boy[0] + r() * (boy[1] - boy[0])) * say; if (h1 - h - dh < boy[0] * 0.8) dh = h1 - h; let par = [[-L, L]]; for (const [a, b, c, e] of bos) if (h < e - 0.03 && h + dh > c + 0.03) par = par.flatMap(([p, q]) => (a >= q || b <= p ? [[p, q]] : [[p, Math.min(q, a)], [Math.max(p, b), q]].filter(([x, y]) => y - x > 0.06)));
      for (const [p, q] of par) { let u = p; while (u < q - 0.02) { let w = dh * (0.9 + r() * r() * 3.4 + (u === p ? 0.6 : 0)) * en; if (q - u - w < dh * 0.8) w = q - u; const f = ara[0] + r() * (ara[1] - ara[0]), c = () => kar(sec(renkler), (0.8 + r() * 0.36) * ton(h)), d = () => tasma[0] + r() * (tasma[1] - tasma[0]), a0 = u + (u === p ? 0.002 : f), a1 = u + w - (u + w > q - 0.01 ? 0.002 : f), z = r();
        const uy = (r() - 0.5) * 0.03; if (dh > 0.19 && w < dh * 2.2 && z < 0.34) { const y = h + dh * (0.35 + r() * 0.3); tas(M, cevre(a0, a1, h + f, y - f * 0.6, kab), d(), c()); if (z < 0.12 && w > 0.2) { const x = a0 + (a1 - a0) * (0.4 + r() * 0.2); tas(M, cevre(a0, x - f, y + f * 0.6, h + dh - f, kab), d(), c()); tas(M, cevre(x + f, a1, y + f * 0.6, h + dh - f, kab), d(), c()); } else tas(M, cevre(a0, a1, y + f * 0.6, h + dh - f, kab), d(), c()); } else tas(M, cevre(a0, a1, h + f + Math.max(0, uy), h + dh - f + Math.min(0, uy), kab), d(), c()); u += w; } }
      h += dh; }
  }
  return { tas, cevre, orgu };
}
