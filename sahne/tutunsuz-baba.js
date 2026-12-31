// TÜTÜNSÜZ BABA (RIDVÂNÎ AHMED BEY) TÜRBESİ (Edirne, Çavuşbey): bir sıra taş, üç sıra tuğla örgülü, on iki kenarlı, kurşun kubbeli türbe.
// Dayanak: Commons'taki tek dış fotoğraf. Kamera on ikigenin köşeleri, pencereler ve kapıyla çözüldü; ölçek haritadaki izden (iz saçak çizgisi sayıldı).
// Yön: arkadan gelen gün ışığı, kıble (kapının mihrabın karşısında olması) ve bahçe duvarlarının komşu yapılara göre yeriyle bulundu; kesin değildir.
// Tahmin: görünmeyen yedi yüz (kaynaktaki altı alt pencereye göre öndekilerin düzeni sürdürüldü), kubbenin eteği. İçinin fotoğrafı yoktur.
// Yerel eksen: b kapının baktığı yön (kuzeybatı), a kapıya bakarken sağ (güneybatı); h çimenden yukarı.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { cimen } from "./bulut-a-hazire.js";
import { aMalzeme, agacEkle } from "./bulut-a-ortak.js";
import { kubbe } from "./surici-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";
import { budanmis } from "./bulut-a-cevre.js";

const R = {
  tas: T_(["#948879", "#877c6e", "#9f9383", "#7e7266", "#968574", "#8b8072"]), tug: T_(["#8b6859", "#7d5a4c", "#967463", "#735145", "#866253"]), har: renk("#c6b29c"), mer: T_(["#d6cfc0", "#cbc4b5", "#ded8ca"]), hat: renk("#7f8186"), hatK: renk("#64666c"), sil: renk("#cfc7b6"), silK: renk("#a89f90"),
  kur: renk("#a3a9b1"), kurK: renk("#62666d"), ahs: renk("#4a3428"), kap: renk("#6b2f22"), kapK: renk("#4d2017"), dem: renk("#1c1d1f"), ic: renk("#191b1e"), al: renk("#c9c6bf"), kal: T_(["#bdb6a9", "#b1aa9d", "#c7c0b4"]), top: renk("#5f6336"), ot: T_(["#48632a", "#3d5722", "#587034", "#66692f"]), yap: T_(["#b98a3a", "#a4702c", "#c9a24a", "#8d5f2c"]), kab: renk("#5b5148"), lev: T_(["#8b8980", "#7b7a72"])
};
const A = 6.53, T12 = Math.tan(PI / 12), YZ = A * T12, A0 = -18, A1 = 10.5, B0 = -10, B1 = 23, HK = 7.27;

export function tutunsuzBaba(S) {
  const X = eksen(S, [0, 0], 327, [A, A], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep;
  const cok = (k) => Array.from({ length: 12 }, (_, i) => { const t = PI / 12 + (i * PI) / 6, q = k / Math.cos(PI / 12); return [q * Math.sin(t), q * Math.cos(t)]; }), alan = (a, b, k = 0) => { const [x, y] = P(a, b); return a > A0 - k && a < A1 + k && b > B0 - k && b < B1 + k && x < 10.2 && !(x < -15.5 && y < 19.3); }, zz = (a, b) => 0.03 * Math.sin(a * 0.6) * Math.cos(b * 0.5);
  const o = sahneO(S, X, {
    merkez: P(0, 0.4), yari: 8, tepe: 13.3, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("ttsz", S.cep, 1519, () => ({ ttszYap: Mt({ roughness: 0.85, side: 2 }), ttszKabuk: Mt({ roughness: 0.96 }), ttszDal: Mt({ roughness: 0.96 }) })), hedefKay: [0, 0], bakisAyar: { u: 0.22, e: 0.0, d: 21.5, dik: { s: 0.18, e: 0.02, d: 24 } }, yayDar: [-2, 2], yama: { m: P(-3, 6), y: 44 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(A0, Math.min(A1, a)), b2 = Math.max(B0, Math.min(B1, b)), d = Math.hypot(a - a2, b - b2), z = g + zz(a2, b2) - (d || !alan(a, b) ? 0.03 : 0.4); return z + (h - z) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.hypot(a, b) < A + 0.5) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol(cok(A))], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 4; }, alan: [["zemin", pol([[A0, B1], [A1, B1], [A1, B0], [A0, B0]])]], agac: [], yuru: [...P(-0.4, 13), ...P(-0.4, 9.4)]
  });
  o.ziyaret = () => [
    { yol: [V(3.6, 18.5, 1.7), V(2.2, 15.5, 1.7)], bak: V(0, 3, 4.2), ad: "Tütünsüz Baba Türbesi", yazi: "Edirne’nin Çavuşbey mahallesindeyiz. Kaynağa göre Tütünsüz Baba’nın asıl adı Rıdvânî Ahmed Bey’dir; 16. yüzyıl başında yaşadı ve Rıdvânî mahlasıyla şiirler yazdı." },
    { yol: [V(0.6, 12.6, 1.65), V(0.1, 10.4, 1.65)], bak: V(0, 6.5, 2.3), ad: "Kapı", yazi: "Kaynağa göre kapı kitâbesinde vefat yılı 1519’dur; başka kaynaklar farklı yıllar verir. Kitâbenin yazısı fotoğrafta okunmadığı için taş boş bırakıldı. İçerinin fotoğrafı da olmadığından ziyaret kapıda biter." },
    { yol: [V(-1.8, 13.6, 1.7), V(-3.2, 12.4, 1.7)], bak: V(-3.4, 5.4, 3.4), ad: "Duvar örgüsü", yazi: "Türbe on iki kenarlıdır. Duvarları bir sıra taş, üç sıra tuğlayla örülüdür. Altta altı pencere, üstte küçük tepe pencereleri vardır; arkada kalan yüzler öndekilerin düzenine göre yaklaşık yapıldı." },
    { yol: [V(-3, 15, 1.7), V(1.4, 14.2, 1.7)], bak: V(0, 6, 3.6), ad: "Dua", yazi: "Kaynağa göre türbenin altında bir mezar odası, içinde beş sanduka vardır; eşi de burada yatar. 2005’teki incelemede kubbesi yıkık, duvarları çatlaktı; bugün onarılmış hâlindedir. Ruhlarına bir Fâtiha okuyalım." }
  ];
  o.insan = () => [];
  takimla(S, "ttsz", o, R.tas, R.har, 1519); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "ttsz", X, [0, 0], r, T), { kut, cb } = Q;
  const yerel = (M, u, h, d) => { const p = M(u, h, d), k = ab(p[0], p[1]); return [k[0], k[1], p[2] - g]; }, F3 = (M, d) => (u, h) => yerel(M, u, h, d);
  const kes = (u0, u1, h0, h1, dl) => { let ar = [[u0, u1]]; for (const d of dl) if (d[2] < h1 - 0.01 && d[3] > h0 + 0.01) ar = ar.flatMap(([a, b]) => [[a, Math.min(b, d[0])], [Math.max(a, d[1]), b]].filter(([p, q]) => q - p > 0.015)); return ar; };
  const tugla = (M, u0, u1, h0, h1, d = 0.006) => Y("Tugla").dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), [u0, h0, u1, h0, u1, h1, u0, h1], kar(sec(R.tug), 0.88 + r() * 0.24));
  // Almaşık örgü: bir sıra taş (aralarında dikine tuğla), üç sıra tuğla; hepsi tek tek
  function almasik(M, u0, u1, h0, h1, dl = [], bas = 0.13) {
    pano("ttszHarc", M, D4(u0, u1, h0, h1), 0, R.har, undefined, dl.filter((d) => d[0] < u1 && d[1] > u0 && d[2] < h1 && d[3] > h0).map((d) => D4(Math.max(u0 + 0.001, d[0]), Math.min(u1 - 0.001, d[1]), Math.max(h0 + 0.001, d[2]), Math.min(h1 - 0.001, d[3])))); const P0 = 0.425, tb = 0.235;
    for (let j = Math.floor((h0 - bas) / P0); bas + j * P0 < h1; j++) { const y = bas + j * P0; { const a = Math.max(h0, y), b = Math.min(h1, y + tb); if (b - a > 0.06) for (const [p, q] of kes(u0, u1, a, b, dl)) { let u = p; while (u < q - 0.02) { let w = 0.2 + r() * 0.26; if (q - u - w < 0.18) w = q - u; const e = u + w < q - 0.02 ? w - 0.055 : w, c = kar(sec(R.tas), 0.88 + r() * 0.22), k = 0.018 * r(), m = 0.018 * r(); pano("ttszTas", M, [[u + 0.012 + k, a + 0.012], [u + e - k, a + 0.012], [u + e, a + 0.03], [u + e - m, b - 0.014], [u + 0.014 + m, b - 0.012], [u + 0.01, b - 0.03]], 0.008 + r() * 0.01, c, (x, z) => [x / 0.9 + j * 0.37, z / 0.9]); if (u + w < q - 0.02) tugla(M, u + e + 0.012, u + w - 0.004, a + 0.012, b - 0.012); u += w; } } }
      for (let i = 0; i < 3; i++) { const a = y + tb + i * 0.0633 + 0.008, b = a + 0.043; if (a < h0 || b > h1) continue; for (const [p, q] of kes(u0, u1, a, b, dl)) { let u = p + 0.004; const k = -r() * 0.2; let son = p + k; while (u < q - 0.02) { son += 0.27; const e = Math.min(q - 0.004, son - 0.012); if (e - u > 0.02) tugla(M, u, e, a, b); u = son; } } } }
  }
  const kemF = (W, y, H, us = 1.35) => (u) => y + H * Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(u) / W) ** us)), yay = (W, f, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const u = W * Math.cos((i / n) * PI); return [u, f(u)]; });
  const ters = (f, W, h) => { let a = 0, b = W; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; if (f(m) > h) a = m; else b = m; } return a; };
  const tuglaDolgu = (M, W, f, h0, y, d, ic = 0) => { const L = [[-W, h0], [W, h0], ...yay(W, f)]; pano("ttszHarc", M, L, d, R.har); for (let h = h0; h < f(0) - 0.05; h += 0.063) { const w = h + 0.05 < y ? W : ters(f, W, h + 0.05); let u = -w + 0.01, s = u - r() * 0.15; while (u < w - 0.03) { s += 0.22; const e = Math.min(w - 0.01, s - 0.012); if (e - u > 0.02 && !(ic && Math.hypot((u + e) / 2, h + 0.025 - ic) < 0.34)) tugla(M, u, e, h + 0.008, h + 0.052, d + 0.006); u = Math.max(u, s); } } };
  const daire = (x, y, q, n = 16) => Array.from({ length: n }, (_, k) => [x + q * Math.cos((k / n) * 2 * PI), y + q * Math.sin((k / n) * 2 * PI)]);
  function ustKemer(M, tur) {
    const W = 1.06, y = 5.15, f = kemF(W, y, 0.92); tuglaDolgu(M, W, f, 4.4, y, 0.01, tur === "gul" ? 5.72 : 0); Q.kemerT(M, f, W, y, 0.3, 0.035, -0.01, R.tug, { bas: 4.4, a: 0.062, harc: R.har }); { const L = yay(W + 0.33, kemF(W + 0.33, y, 1.28)).map(([u, h]) => yerel(M, u, h, 0.03)); for (let i = 1; i < L.length; i++) cb("Tugla", L[i - 1], L[i], 0.022, kar(R.tug[0], 0.9), 5); }
    if (tur === "gul") { const n = 24, D = (q, t) => [q * Math.cos(t), 5.72 + q * Math.sin(t)]; pano("ttszHarc", M, daire(0, 5.72, 0.35, 28), 0.022, R.har); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, b = ((i + 0.72) / n) * 2 * PI; pano("ttszTugla", M, [D(0.17, a), D(0.34, a), D(0.34, b), D(0.17, b)], 0.03, kar(sec(R.tug), 0.9 + r() * 0.2)); } pano("ttszTas", M, daire(0, 5.72, 0.15, 18), 0.032, R.tas[3]); pano("ttszTugla", M, daire(0, 5.72, 0.07, 12), 0.038, R.tug[0]); }
    if (tur === "petek") { const w = 0.34, h0 = 4.4, fy = kemF(w, 5.3, 0.34, 2), O = [[-w, h0], [w, h0], ...yay(w, fy, 16)]; pano("ttszBoya", M, O, 0.05, R.al); { const L = [...O, O[0]].map(([u, h]) => yerel(M, u, h, 0.045)); for (let i = 1; i < L.length; i++) cb("Tugla", L[i - 1], L[i], 0.02, R.tug[1], 5); } for (let j = 0; j < 8; j++) for (let i = -2; i <= 2; i++) { const u = (i + (j % 2 ? 0.5 : 0)) * 0.165, h = h0 + 0.12 + j * 0.145; if (Math.abs(u) > w - 0.07 || h + 0.07 > fy(u)) continue; pano("ttszCam", M, Array.from({ length: 6 }, (_, k) => [u + 0.066 * Math.cos((k / 6) * 2 * PI + PI / 6), h + 0.066 * Math.sin((k / 6) * 2 * PI + PI / 6)]), 0.056, R.ic); } }
  }
  function pencere(M, tasKem) {
    const O = D4(-0.45, 0.45, 1.16, 2.62), c = R.mer[0]; for (const [a, b, h0, h1] of [[-0.68, -0.45, 0.94, 2.86], [0.45, 0.68, 0.94, 2.86], [-0.45, 0.45, 2.62, 2.86], [-0.45, 0.45, 0.94, 1.16]]) kut("Mermer", M, a, b, h0, h1, 0.03, kar(c, 0.97 + r() * 0.05), 0); yanlar("ttszMermer", M, [...O, O[0]].reverse(), 0.03, -0.35, kar(c, 0.8)); pano("ttszCam", M, O, -0.33, R.ic); const f = F3(M, -0.06); for (let i = 1; i < 6; i++) cb("Demir", f(-0.45 + i * 0.15, 1.16), f(-0.45 + i * 0.15, 2.62), 0.012, R.dem, 6); for (let i = 1; i < 10; i++) cb("Demir", f(-0.45, 1.16 + i * 0.146), f(0.45, 1.16 + i * 0.146), 0.012, R.dem, 6);
    const fk = kemF(0.68, 2.86, 0.42, 1.5); if (tasKem) { const L = [[-0.68, 2.86], [0.68, 2.86], ...yay(0.68, fk)]; pano("ttszMermer", M, L, 0.026, kar(c, 0.97)); } else tuglaDolgu(M, 0.68, fk, 2.86, 2.86, 0.012); Q.kemerT(M, fk, 0.68, 2.86, 0.2, 0.024, 0, R.tug, { bas: 2.86, a: 0.062, harc: R.har });
  }
  function kapi(M) {
    const f = kemF(0.56, 1.72, 0.41, 1.7), fd = kemF(0.89, 2.02, 0.58, 1.9), O = [[-0.56, 0.06], [0.56, 0.06], ...yay(0.56, f)], D = [[-0.89, 0], [0.89, 0], ...yay(0.89, fd)]; pano("ttszMermer", M, D, 0.05, R.mer[1], undefined, [O]); yanlar("ttszMermer", M, [...D, D[0]], 0.05, 0, R.mer[1]); yanlar("ttszMermer", M, [...O, O[0]].reverse(), 0.05, -0.3, kar(R.mer[1], 0.8)); { const L = O.slice(2).map(([u, h]) => yerel(M, u * 1.06, 1.72 + (h - 1.72) * 1.08, 0.052)); for (let i = 1; i < L.length; i++) cb("Mermer", L[i - 1], L[i], 0.013, R.silK, 5); }
    for (const h of [0.55, 1.1, 1.62]) for (const s of [-1, 1]) cb("Mermer", yerel(M, s * 0.57, h, 0.051), yerel(M, s * 0.88, h, 0.051), 0.004, R.silK, 4);
    pano("ttszAhsap", M, O, -0.22, R.kap, (u, h) => [u / 0.7, h / 1.3]); kut("Ahsap", M, -0.02, 0.02, 0.07, 2.1, -0.2, R.kapK, -0.22); for (const s of [-1, 1]) for (const [h0, h1] of [[0.18, 0.72], [0.82, 1.62]]) { const q = [[s * 0.28 - 0.18, h0], [s * 0.28 + 0.18, h0], [s * 0.28 + 0.18, h1], [s * 0.28 - 0.18, h1]]; for (let i = 0; i < 4; i++) cb("Ahsap", yerel(M, ...q[i], -0.215), yerel(M, ...q[(i + 1) % 4], -0.215), 0.012, R.kapK, 5); kut("Ahsap", M, s * 0.28 - 0.13, s * 0.28 + 0.13, h0 + 0.05, h1 - 0.05, -0.205, kar(R.kap, 1.08), -0.22); }
    kut("Mermer", M, -0.48, 0.48, 2.7, 3.12, 0.035, kar(R.mer[1], 0.86), 0); for (const [a, b] of [[[-0.44, 2.74], [0.44, 2.74]], [[0.44, 2.74], [0.44, 3.08]], [[0.44, 3.08], [-0.44, 3.08]], [[-0.44, 3.08], [-0.44, 2.74]]]) cb("Mermer", yerel(M, ...a, 0.036), yerel(M, ...b, 0.036), 0.008, R.silK, 5); // kitâbe: yazısı okunmuyor, boş
    kut("Mermer", M, -0.8, 0.8, -0.1, 0.06, 0.35, R.mer[0], 0);
  }
  function sacak() {
    const E = [[-2.79, 8.63], [2.79, 8.63]], G = [[-4.35, 5.03], [4.35, 5.03]], he = 3.92, hr = 5.29, U = [[-1.75, A, hr], [1.75, A, hr]], k = Y("Kursun"), al = 0.2, n = 9;
    const d3 = (p, q, s, c, t = "Yap") => Y(t).dort(V(...p), V(...q), V(...s), V(...s), u4, c); k.dort(V(...E[1], he), V(...E[0], he), V(...U[0]), V(...U[1]), [0, 0, 3, 0, 3, 1, 0, 1], R.kur); d3([...E[0], he], [...G[0], he + 0.1], U[0], kar(R.kur, 0.92), "Kursun"); d3([...G[1], he + 0.1], [...E[1], he], U[1], kar(R.kur, 0.92), "Kursun");
    for (let i = 0; i <= n; i++) { const t = i / n; cb("Kursun", [E[0][0] + (E[1][0] - E[0][0]) * t, 8.63, he + 0.01], [U[0][0] + 3.5 * t, A, hr + 0.01], 0.022, kar(R.kur, 1.05), 6); if (i && i < 5) for (const s of [0, 1]) { const q = i / 5, p = [E[s][0] + (G[s][0] - E[s][0]) * q, E[s][1] + (G[s][1] - E[s][1]) * q, he + 0.1 * q + 0.01]; cb("Kursun", p, [U[s][0] * (1 + 0.1 * q), A - 0.05 * q, hr - 0.9 * q], 0.018, R.kur, 6); } }
    for (const [p, q] of [[E[0], E[1]], [G[0], E[0]], [E[1], G[1]]]) { const M = hat(p, q).l ? hat(q, p) : 0, N = hat(p, q); for (const F of [M, N]) pano("ttszAhsap", F, D4(0, F.l, he - al, he + 0.01), 0.012, R.ahs, (u, h) => [h / 0.6, u / 2]); }
    Y("Yap").dort(V(...E[0], he - 0.1), V(...E[1], he - 0.1), V(...G[1], he - 0.02), V(...G[0], he - 0.02), u4, kar(R.ahs, 0.9)); for (let i = 0; i <= 8; i++) { const t = i / 8, a = -2.7 + 5.4 * t; cb("Ahsap", [a, 8.6, he - 0.14], [a * 0.9, A, he - 0.1], 0.045, R.ahs, 4); }
    for (const s of [-1, 1]) { cb("Ahsap", [s * 1.57, A, 2.62], [s * 1.75, 8.45, he - 0.16], 0.085, R.ahs, 4); cb("Ahsap", [s * 1.57, A + 0.05, 2.45], [s * 1.57, A + 0.05, he - 0.1], 0.07, R.ahs, 4); }
  }
  function govde() {
    const K = cok(A), kat = (i, L, ad) => { let q; for (const [d, z, c] of L) { const s = cok(A + d), N = hat(s[(i + 11) % 12], s[i]); if (q) Y(ad).dort(q[0](0, q[1], 0), q[0](q[0].l, q[1], 0), N(N.l, z, 0), N(0, z, 0), [0, 0, 1.6, 0, 1.6, 0.12, 0, 0.12], c); q = [N, z]; } };
    for (let i = 0; i < 12; i++) { const M0 = hat(K[(i + 11) % 12], K[i]), h = M0.l / 2, M = Object.assign((u, y, d) => M0(u + h, y, d), { l: M0.l }), alt = i % 2 === 1, on = i === 0; almasik(M, -h, h, 0, 4.03, alt ? [[-0.67, 0.67, 0.95, 2.86]] : on ? [[-0.86, 0.86, -0.1, 2.05]] : []); almasik(M, -h, h, 4.3, HK, []); ustKemer(M, on ? "gul" : alt ? "" : "petek"); if (alt) pencere(M, i === 11 || i === 1); if (on) kapi(M);
      kat(i, [[0, 4.03, R.hatK], [0.07, 4.06, R.hatK], [0.07, 4.16, R.hat], [0.035, 4.17, R.hatK], [0.035, 4.29, R.hat], [0, 4.33, R.hat]], "Tas"); kat(i, [[0, 6.42, R.hatK], [0.07, 6.45, R.hatK], [0.07, 6.55, R.hat], [0.035, 6.56, R.hatK], [0.035, 6.66, R.hat], [0, 6.7, R.hat]], "Tas");
      kat(i, [[0, HK, R.silK], [0.05, HK + 0.02, R.silK], [0.05, HK + 0.13, R.silK], [0.09, HK + 0.15, R.sil], [0.11, HK + 0.24, R.sil], [0.18, HK + 0.35, R.sil], [0.27, HK + 0.42, R.sil], [0.28, HK + 0.52, R.sil]], "Tas"); kat(i, [[0.27, HK + 0.51, R.kurK], [0.33, HK + 0.52, R.kurK], [0.34, HK + 0.59, R.kurK], [0.27, HK + 0.61, R.kur], [-0.75, HK + 0.98, R.kur]], "Kursun"); }
    kubbe(S, "ttszKursun", P(0, 0), g + 8.5, 5.15, 4.12, 36, R.kur, { ara: 1 }); S.torna("ttszKursun", P(0, 0), [[6.1, g + 8.1], [5.3, g + 8.5], [5.24, g + 8.62], [5.12, g + 8.72]], 48, R.kur); sacak();
  }
  function cevre() {
    // Türbeyi saran taş kaldırım ve kapı yolu
    const n = 40; for (let i = 0; i < n; i++) { const t0 = (i / n) * 2 * PI, t1 = ((i + 0.985) / n) * 2 * PI, z = 0.05, q = (R0, t, h = z) => V(R0 * Math.sin(t), R0 * Math.cos(t), h), c = kar(sec(R.kal), 0.95 + r() * 0.1); Y("Mermer").dort(q(6.4, t0), q(6.4, t1), q(7.75, t1), q(7.75, t0), [0, 0, 1.1, 0, 1.2, 1.3, 0, 1.3], c); Y("Yap").dort(q(7.75, t0, -0.15), q(7.75, t1, -0.15), q(7.75, t1), q(7.75, t0), u4, kar(c, 0.8)); }
    for (let b = 7.5; b < B1 - 0.1; b += 0.62) for (const [a0, a1] of [[-1.15, -0.4], [-0.39, 0.4]]) { const c = kar(sec(R.kal), 0.93 + r() * 0.12); Y("Mermer").dort(V(a0, b, 0.045), V(a1, b, 0.045), V(a1, b + 0.61, 0.045), V(a0, b + 0.61, 0.045), [a0, b, a1, b, a1, b + 0.6, a0, b + 0.6], c); }
    // Bahçe duvarları: aynı örgü, taş kapaklı
    const duvar = (L, H, d = 0.45) => { for (let i = 1; i < L.length; i++) { const [p, q] = [L[i - 1], L[i]], M = hat(p, q), N = hat(q, p), F = (u, h, t) => N(u, h, t + d); almasik(M, 0, M.l, -0.2, H, [], -0.03); almasik(F, 0, M.l, -0.2, H, [], -0.03); const nn = Math.max(1, Math.round(M.l / 0.9)); for (let k = 0; k < nn; k++) { const u0 = (M.l * k) / nn, u1 = (M.l * (k + 1)) / nn - 0.01, c = kar(sec(R.lev), 0.95 + r() * 0.15), z = H + 0.09; Y("Tas").dort(M(u0, z, 0.08), M(u1, z, 0.08), M(u1, z + 0.02, -d - 0.08), M(u0, z + 0.02, -d - 0.08), u4, c); kut("Tas", M, u0, u1, H, z, 0.08, kar(c, 0.85), 0); kut("Tas", F, M.l - u1, M.l - u0, H, z, 0.08, kar(c, 0.85), 0); } for (const [e, s] of [[p, 0], [q, 1]]) { const t = [(q[1] - p[1]) / M.l, -(q[0] - p[0]) / M.l], e2 = [e[0] + t[0] * d, e[1] + t[1] * d], G = s ? hat(e, e2) : hat(e2, e); almasik(G, 0, G.l, -0.2, H, [], -0.03); } } };
    duvar([[8.7, -2.5], [8.1, 4.5], [6.6, 11.5]].reverse(), 1.4); duvar([[-16.9, 3.2], [-14.9, 0.4]], 1.15); duvar([[-14.9, 0.4], [-10, 1.6]], 0.9); duvar([[-10, 1.6], [-9.3, -2.2]], 0.9);
    for (const [a, b, c, d] of [[-5.3, 11.4, -3.8, 12.8], [-5.8, 13.4, -5.4, 15.6], [-4.0, 13.9, -3.6, 15.6]]) { const M = hat([a, b], [c, d]), N = hat([c, d], [a, b]), w = 0.35, k = R.lev[1]; Y("Tas").dort(M(0, 0.12, w), M(M.l, 0.12, w), M(M.l, 0.12, -w), M(0, 0.12, -w), u4, k); for (const F of [M, N]) kut("Tas", F, 0, M.l, -0.1, 0.12, w, kar(k, 0.8), 0); }
    Q.ortu("Harc", A0, A1, B0, B1, 0.45, (a, b, u) => (u || alan(a, b, 0.4) ? [zz(a, b), kar(R.top, 0.92 + 0.12 * Math.sin(a * 1.1 + b) * Math.sin(b * 0.8))] : null), 2); const F = (k) => { const a = A0 + k() * (A1 - A0), b = B0 + k() * (B1 - B0); return !alan(a, b) || Math.hypot(a, b) < 7.8 || (a > -1.2 && a < 0.45 && b > 7) ? null : [a, b]; };
    cimen(S, "ttszYap", V, cep ? 20000 : 110000, F, r, R.ot, [0.03, 0.085], (a, b) => zz(a, b)); for (let i = 0; i < (cep ? 500 : 1800); i++) { const q = F(r); if (!q) continue; const t = r() * 6.3, s = 0.03 + r() * 0.03, z = zz(...q) + 0.05 + r() * 0.03, e = (x, y, h) => V(q[0] + x * Math.cos(t) - y * Math.sin(t), q[1] + x * Math.sin(t) + y * Math.cos(t), z + h); Y("Yap").dort(e(-s, 0, 0), e(0, -s * 0.6, 0.012), e(s, 0, 0), e(0, s * 0.6, 0.01), u4, kar(sec(R.yap), 0.85 + r() * 0.3)); }
    // Güz ağaçları: önde yapraksız büyük ağaç
    const dal = cep ? 4 : 5; cb("Kabuk", [-6.82, 9.96, -0.1], [-6.95, 9.9, 1.5], 0.24, R.kab, 10); for (const [x, y, w] of [[-0.75, 0.2, 0.11], [0.7, 0.3, 0.11], [-0.2, -0.7, 0.09], [0.1, 0.7, 0.08], [0.05, 0, 0.1]]) Q.dallan([-6.95, 9.9, 1.4], [x, y, 0.85], 1.9, w * 0.85, dal, R.kab, [], 1.0); cb("Kabuk", [8.4, 6.9, -0.1], [8.45, 6.9, 1.6], 0.11, R.kab, 8); Q.dallan([8.45, 6.9, 1.55], [0.05, 0, 1], 1.7, 0.1, dal, R.kab, [], 0.9);
    agacEkle(S, [["cinar", ...P(-14.2, 8.6), 1.35, "badem"], ["cinar", ...P(9.6, 10), 1.15, "mese"], ["cinar", ...P(10, 1.5), 1.2, "ihlamur"]]);
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y), 0.2); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[A0, A1, B0, B1]]); govde(); cevre(); budanmis(S, V, [-8.6, 9.2, 0], { H: 9, q: 0.17, k: 4, ince: 0.56, r, c: R.kab }); };
  return o;
}
