// ÜMMÜ SULTAN TÜRBESİ (Birgi, 1310): altıgen planlı, moloz taş duvarlı, kiremit örtülü alçak kubbeli türbe; yol ayrımında durur.
// Dayanak: Commons'taki tek fotoğraf (iki yüzü tam, üçüncüsünü yandan gösterir). Kamera çatı ve duvar köşelerinden çözüldü; ölçü haritadaki altıgen izden.
// Tahmin: fotoğrafın hangi yönden çekildiği (yüzlerin eninden, eğimden ve gölgeden: güneydoğu), görünmeyen üç yüz ile kapının yeri (çizilmedi), içi.
// Yerel eksen: b fotoğraftaki yüzün baktığı yön, a o yüze bakınca sağ; h ön sol köşenin dibinden yukarı.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { agacEkle, aMalzeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  tas: T_(["#71665d", "#645a51", "#7c7166", "#5d5651", "#66564e", "#84796c", "#574f48"]), gri: T_(["#524e48", "#46433e", "#5e5b53", "#4e4c46"]), har: renk("#8a7d66"), tug: T_(["#815f50", "#775447", "#8c6958"]), mer: renk("#cfc8ba"), mer2: renk("#beb6a8"), bet: renk("#a3978a"), kir: T_(["#8d4f3b", "#7c4132", "#9d6149", "#6b4038", "#5a4640", "#94705c"]), cer: renk("#33291f"), cam: renk("#15181a"),
  kal: T_(["#a59f95", "#989289", "#b1aba0", "#8b867e"]), kd: renk("#6f695e"), kap: T_(["#b7a68c", "#a89880", "#c3b298"]), ot: T_(["#5b7a35", "#6d8c42"])
};
const HC = 4.25, G1 = 6.6, K = [[-1.53, 2.65], [1.53, 2.65], [2.95, 0], [1.6, -2.65], [-1.5, -2.65], [-3.7, 0]];
const zz = (a, b) => 0.1 + 0.065 * Math.max(-7, Math.min(7, a)) - 0.04 * (Math.max(-7, Math.min(7, b)) - 2.65) - 0.03;

export function ummuSultan(S) {
  const X = eksen(S, [0, 0], 125, [3, 2.65], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [-0.2, 0], icK = (a, b, k) => K.every((p, i) => { const q = K[(i + 1) % 6], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return ((a - p[0]) * -(q[1] - p[1]) + (b - p[1]) * (q[0] - p[0])) / l < k; }), alan = (a, b) => Math.hypot(a, b) < G1;
  const buyut = (k) => K.map((p, i) => { const o2 = K[(i + 5) % 6], n = K[(i + 1) % 6], f = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; }, A = f(o2, p), B = f(p, n), d = 1 + A[0] * B[0] + A[1] * B[1]; return [p[0] + (k * (A[0] + B[0])) / d, p[1] + (k * (A[1] + B[1])) / d]; });
  // Türbenin iki yanından geçen dar taş yolda taşıt akışı kadraja girmesin: yol durur, yalnız sınıfı küçültülür
  S.yollar = S.yollar.map((y) => (y.tur === "tertiary" && y.p.length < 7 && y.p.some((q) => Math.hypot(...ab(...q)) < 13) ? { ...y, tur: "residential", en: Math.min(y.en, 4.2) } : y));
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 5, tepe: 6.9, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("umsl", S.cep, 1310, () => ({ umslYap: Mt({ roughness: 0.85, side: 2 }) })), hedefKay: P(-0.3, 0).map((v, i) => v - P(...CC)[i]), bakisAyar: { u: -0.35, e: 0.06, d: 9.4, dik: { s: -0.35, e: 0.08, d: 13.4 } }, yayDar: [-3, 3], yama: { m: P(0, 0), y: 20 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(a, b), z = g + zz(a, b) - (d < G1 + 0.3 ? 0.12 : 0); return z + (h - z) * yum(G1 + 0.3, G1 + 5, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icK(a, b, 0.35)) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol(K)], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 2; }, alan: [["zemin", Array.from({ length: 28 }, (_, i) => P((G1 + 0.2) * Math.sin((i / 28) * 2 * PI), (G1 + 0.2) * Math.cos((i / 28) * 2 * PI)))]], agac: [], yuru: [...P(0, 5.5), ...P(-4, 4)]
  });
  o.ziyaret = () => [
    { yol: [V(-3.2, 7.4, 1.6), V(-1.6, 6.6, 1.6)], bak: V(-0.3, 1.5, 2.3), ad: "Ümmü Sultan Türbesi", yazi: "Ödemiş’in Birgi beldesindeyiz. Türbenin inşa kitâbesi 1310 yılını gösterir; Aydınoğulları’ndan kalan ve tarihi bilinen en eski eser sayılır." },
    { yol: [V(0.2, 5.4, 1.6), V(-0.05, 4.7, 1.6)], bak: V(0, 2.6, 1.7), ad: "Pencere", yazi: "Moloz taş duvarın yer yer mermer parçalarla örüldüğü görülür. Pencerenin iki yanı tuğla, denizliği mermerdir. Camdan, karanlık odanın karşı duvarındaki kemerli pencere de seçilir. Odanın içini gösteren başka fotoğraf olmadığı için gerisi boş bırakıldı." },
    { yol: [V(-3.2, 4.4, 1.6), V(-4.4, 3.4, 1.6)], bak: V(-2.4, 1.2, 1.9), ad: "Altıgen plan", yazi: "Yapı içten ve dıştan altıgendir; bu plan sonradan Tire’deki iki türbede de kullanıldı. Kapının bulunduğu yüz fotoğrafta görünmediği için arka yüzler sade bırakıldı." },
    { yol: [V(-1.6, 5.4, 1.6), V(-0.8, 5.8, 1.6)], bak: V(0, 2, 1.9), ad: "Ümmü Sultan", yazi: "Ümmü Sultan, Aydın Bey’in kızı ve Aydınoğlu Mehmed Bey’in kız kardeşidir. Kaynaklarda Sultan Şah ve Hanzade Hatun adlarıyla da anılır; hayatının ayrıntıları bilinmez." },
    { yol: [V(0.8, 6.0, 1.6), V(0.4, 6.4, 1.6)], bak: V(-0.1, 2, 2.2), ad: "Dua", yazi: "Ümmü Sultan’a ve burada yatanlara bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "umsl", o, R.tas, R.har, 1310); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "umsl", X, [0, 0], r, T), { kut, cb } = Q, F3 = (M, d) => (u, h) => { const q = M(u, h, d), [a, b] = ab(q[0], q[1]); return [a, b, h]; };
  // Pencereden görünen karanlık oda ve karşı duvardaki kemerli pencere (fotoğrafta seçiliyor)
  const oda = (M, u) => {
    const a = u - 1.25, b = u + 1.25, h0 = 0.15, h1 = 3.9, d0 = -0.25, d1 = -4.7, C = (k) => kar(R.har, k), uk = [0, 0, 1, 0, 1, 1, 0, 1], iki = (p, q, s, t, c) => { Y("Harc").dort(p, q, s, t, uk, c); Y("Harc").dort(t, s, q, p, uk, c); };
    iki(M(a, h0, d0), M(a, h0, d1), M(a, h1, d1), M(a, h1, d0), C(0.13)); iki(M(b, h0, d0), M(b, h0, d1), M(b, h1, d1), M(b, h1, d0), C(0.16)); iki(M(a, h0, d0), M(b, h0, d0), M(b, h0, d1), M(a, h0, d1), C(0.2)); iki(M(a, h1, d0), M(b, h1, d0), M(b, h1, d1), M(a, h1, d1), C(0.1)); pano("umslHarc", M, D4(a, b, h0, h1), d1, C(0.11));
    const c = u - 0.12, w = 0.4, y0 = 1.02, y1 = 1.98, ker = (w2, t, dx = 0) => [[c + dx - w2, y0 + t], [c + dx + w2, y0 + t], ...Array.from({ length: 13 }, (_, i) => { const f = (i / 12) * PI; return [c + dx + w2 * Math.cos(f), y1 + (0.34 - t) * Math.sin(f)]; })]; pano("umslHarc", M, ker(w + 0.05, -0.04, 0.03), d1 + 0.02, C(1.5)); pano("umslTas", M, ker(w, 0), d1 + 0.04, kar(R.gri[2], 1.25)); pano("umslMermer", M, [[c - w, y0], [c + w, y0], [c + w, y0 + 0.17], [c + w * 0.1, y0 + 0.24], [c - w, y0 + 0.13]], d1 + 0.05, kar(R.mer, 1.4)); kut("Demir", M, c - w, c + w, 1.92, 1.95, d1 + 0.07, R.cer, d1 + 0.05);
  };
  // Kemerli küçük pencere: tuğla yanlar, taş kemer, mermer denizlik, demir doğrama
  const pencere = (M, u, w, h0, hs, h1, sade) => { const n = 14, O = [[u - w, h0], [u + w, h0]]; for (let i = 0; i <= n; i++) { const t = (i / n) * PI; O.push([u + w * Math.cos(t), hs + (h1 - hs) * Math.sin(t)]); }
    const e = 0.17, D = [u - w - e, u + w + e, h0 - 0.02, h1 + 0.26], dis = (t) => [u + (w + e) * Math.cos(t), hs + (h1 - hs + 0.25) * Math.sin(t)], ic = (t) => [u + w * Math.cos(t), hs + (h1 - hs) * Math.sin(t)]; const sr = h1 + 0.5; pano("umslHarc", M, D4(u - w - e - 0.35, u + w + e + 0.35, h0 - 0.5, sr), -0.012, kar(R.har, 0.8), undefined, [O]); pano("umslHarc", M, [[u - w - e, h0 - 0.02], [u + w + e, h0 - 0.02], ...Array.from({ length: n + 1 }, (_, i) => dis((i / n) * PI))], 0.006, R.har, undefined, [O]); const k = Math.round((hs - h0) / 0.155); for (const s of [-1, 1]) for (let i = 0; i < k; i++) { const a = h0 + ((hs - h0) * i) / k + 0.012, b = h0 + ((hs - h0) * (i + 1)) / k - 0.012, p = s < 0 ? u - w - e + 0.01 : u + w + 0.005, q = p + e - 0.015; pano("umslTas", M, D4(p, q, a, b), 0.012, kar(sec(R.tug), 0.9 + r() * 0.2)); } for (let i = 0; i < 11; i++) { const a = ((i + 0.1) / 11) * PI, b = ((i + 0.9) / 11) * PI, p = ic(a), q = ic(b), s = dis(b), t = dis(a), K2 = (v, z) => [v[0] + (z[0] - v[0]) * 0.06, v[1] + (z[1] - v[1]) * 0.06]; pano("umslTas", M, [K2(p, t), K2(t, p), K2(s, q), K2(q, s)], 0.012, kar(sec(R.tas), 0.9 + r() * 0.2)); }
    yanlar("umslHarc", M, [...O, O[0]].reverse(), 0.006, -0.25, kar(R.har, 0.7)); if (sade) pano("umslCam", M, O, -0.2, R.cam); else oda(M, u); const f = F3(M, -0.16), L = O.map((p) => [u + (p[0] - u) * 0.96, h0 + (p[1] - h0) * 0.985 + 0.01]); for (let i = 0; i < L.length; i++) cb("Demir", f(...L[i]), f(...L[(i + 1) % L.length]), 0.02, R.cer, 5); cb("Demir", f(u - w, hs), f(u + w, hs), 0.016, R.cer, 5); if (!sade) kut("Mermer", M, u - w - e - 0.04, u + w + 0.12, h0 - 0.22, h0, 0.045, R.mer, -0.2); else kut("Mermer", M, u - w - 0.06, u + w + 0.06, h0 - 0.24, h0, 0.045, R.mer, -0.2); return D; };
  const EK = { g: 0.3, h: 0.14, derz: 0.022, cik: 0.016, kal: 0.012, cift: 0.3, H: R.har, renk: () => (r() < 0.17 ? sec(R.gri) : sec(R.tas)), oyn: 0.85 };
  function duvarlar() {
    for (let i = 0; i < 6; i++) { const p = K[(i + 5) % 6], q = K[i], M = hat(p, q), L = M.l, z0 = Math.min(zz(...p), zz(...q)) - 0.25, D = []; if (i === 1) { const u = 1.505; D.push(pencere(M, u, 0.375, 1.24, 2.04, 2.24)); const par = (L2) => { pano("umslMermer", M, L2, 0.018, R.mer2); yanlar("umslMermer", M, [...L2, L2[0]], 0.018, 0, kar(R.har, 0.8)); }; par([[0.97, 0.29], [1.2, 0.3], [1.52, 0.27], [1.68, 0.36], [1.7, 0.52], [1.6, 0.72], [1.4, 0.84], [1.24, 0.89], [1.0, 0.87]]); par([[1.76, 0.4], [1.84, 0.28], [2.06, 0.29], [2.07, 0.62], [1.98, 0.68], [1.78, 0.66]]); pano("umslHarc", M, D4(0.75, 2.3, 0.1, 1.02), -0.012, kar(R.har, 0.8)); D.push([1.02, 1.62, 0.3, 0.83], [1.8, 2.03, 0.3, 0.64]); }
      if (i === 0) D.push(pencere(M, 2.43, 0.26, 1.29, 2.02, 2.24, 1)); cokgenOrgu(T, "umsl", M, 0, L, z0, HC, i > 2 ? { ...EK, g: 0.32, h: 0.19 } : EK, D, r); }
    for (const p of K) cb("Harc", [...p, zz(...p) - 0.2], [...p, HC], 0.03, kar(R.har, 0.95), 8);
    // Beton saçak pervazı
    const kat = (L) => { let on; for (const [d, h, c, ad] of L) { const s = buyut(d); if (on) for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; Y(ad).dort(V(...on[0][i], on[1]), V(...on[0][j], on[1]), V(...s[j], h), V(...s[i], h), [0, 0, 1.4, 0, 1.4, 0.12, 0, 0.12], c); } on = [s, h]; } }; kat([[-0.02, HC, R.bet, "Beton"], [0.12, HC, R.bet, "Beton"], [0.12, HC + 0.11, R.bet, "Beton"], [-0.3, HC + 0.12, R.bet, "Beton"]]);
    // Kiremit örtü: altıgen etekten yuvarlak kubbeye
    const ES = buyut(0.17), rd = 1.87, z1 = 4.7, zc = 4.03, Rk = 1.99, f00 = 0.344, E2 = { k: 0.19, boy: 0.32, kab: 0.055 }; for (let i = 0; i < 6; i++) { const p = ES[i], q = ES[(i + 1) % 6], N = (v) => { const l = Math.hypot(...v); return [(v[0] / l) * rd, (v[1] / l) * rd]; }, m = 2; for (let j = 0; j < m; j++) { const e = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], a = e(j / m), b = e((j + 1) / m), a2 = N(a), b2 = N(b); Q.kiremit("Kiremit", [...a, HC + 0.13], [...b, HC + 0.13], [...b2, z1], [...a2, z1], R.kir, E2); const kt = 4; for (let t = 0; t < kt; t++) { const fd = 0.94 * (PI / 2) - f00, f0 = f00 + (t / kt) * fd, f1 = f00 + ((t + 1) / kt) * fd, G = (v, f) => [((v[0] * Rk) / rd) * Math.cos(f), ((v[1] * Rk) / rd) * Math.cos(f), zc + Rk * Math.sin(f)]; Q.kiremit("Kiremit", G(a2, f0), G(b2, f0), G(b2, f1), G(a2, f1), R.kir, { ...E2, k: 0.19 * Math.max(0.55, Math.cos(f0)) }); } } cb("Kiremit", [...p, HC + 0.17], [...N(p), z1 + 0.04], 0.07, sec(R.kir), 8); }
    S.torna("umslKiremit", P(0, 0), [[0.26, g + 6.0], [0.22, g + 6.06], [0.1, g + 6.1], [0.01, g + 6.11]], 14, R.kir[0]);
  }
  function zemin() {
    // Türbenin dibinde düzensiz kapak taşları
    const E = buyut(0.75); for (let i = 0; i < 6; i++) { const p = K[i], q = K[(i + 1) % 6], p2 = E[i], q2 = E[(i + 1) % 6], n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.55); for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const F = (t, s) => { const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, x2 = p2[0] + (q2[0] - p2[0]) * t, y2 = p2[1] + (q2[1] - p2[1]) * t; return [x + (x2 - x) * s, y + (y2 - y) * s]; }, sm = 0.45 + 0.16 * Math.sin(k * 2.7 + i), s0 = j ? sm : 0, s1 = j ? 1 : sm, d = 0.02, kd = (t) => t + 0.12 * Math.sin(k * 3 + j * 2 + i) / n * (j ? 1 : 0), L = [F(kd(k / n) + d / 2, s0 + d), F(kd(k / n) + d / 2, s1 - d), F(kd((k + 1) / n) - d / 2, s1 - d), F(kd((k + 1) / n) - d / 2, s0 + d)]; Y("Tas").dort(...L.map(([a, b]) => V(a, b, zz(a, b) + 0.05)), [0, 0, 0.4, 0, 0.4, 0.4, 0, 0.4], kar(sec(R.kap), 0.94 + r() * 0.12)); } const M = hat(p2, q2); for (let k = 0; k < 6; k++) { const a = p2.map((v, e) => v + ((q2[e] - v) * k) / 6), b = p2.map((v, e) => v + ((q2[e] - v) * (k + 1)) / 6); Y("Tas").dort(V(...a, zz(...a) - 0.03), V(...b, zz(...b) - 0.03), V(...b, zz(...b) + 0.05), V(...a, zz(...a) + 0.05), u4, R.kap[1]); } void M; }
    // Granit parke: dalgalı sıralar
    const s = cep ? 0.16 : 0.115; for (let i = Math.floor(-G1 / s); i * s < G1; i++) for (let j = Math.floor(-G1 / s); j * s < G1; j++) { const a = (i + (j % 2 ? 0.5 : 0) + (r() - 0.5) * 0.15) * s, b = j * s + 0.12 * Math.sin(a * 0.9 + 1) + (r() - 0.5) * 0.012; if (!alan(a, b) || icK(a, b, 0.72)) continue; const w = s * (0.42 + r() * 0.03), l = s * (0.41 + r() * 0.04), t = (r() - 0.5) * 0.2, L = [[-w, -l], [w, -l], [w, l], [-w, l]].map(([x, y]) => [a + x - y * t, b + y + x * t]); Y("Tas").dort(...L.map(([x, y]) => V(x, y, zz(x, y) + 0.008 * r())), u4, kar(sec(R.kal), 0.88 + r() * 0.2)); }
    Q.ortu("Harc", -G1, G1, -G1, G1, 0.44, (a, b, u) => (!u && (Math.hypot(a, b) > G1 || icK(a, b, -0.4)) ? null : [zz(a, b) - 0.012, R.kd]), 2);
    cimen(S, "umslYap", V, cep ? 200 : 700, (k) => { const i = Math.floor(k() * 6), p = K[i], q = K[(i + 1) % 6], t = k(); return [(p[0] + (q[0] - p[0]) * t) * (1.02 + 0.03 * k()), (p[1] + (q[1] - p[1]) * t) * (1.02 + 0.03 * k())]; }, r, R.ot, [0.02, 0.09], (a, b) => zz(a, b) + 0.04);
    agacEkle(S, [["cam", ...P(8.2, -7.5), 1.25, "karacam"]]);
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[-G1, G1, -G1, G1]]); duvarlar(); zemin(); };
  return o;
}
