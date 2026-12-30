// GÖMEÇLİ DEDE TÜRBESİ (Bayındır, İzmir): dört yanı kemerle açılan “baldaken” türbe; alçak sekizgen kasnaklı, kiremit çatılı.
// Dayanak: Commons'taki tek fotoğraf (bahçe duvarının dışından). Kamera duvar, kemer ve saçak çizgileriyle çözüldü; ölçek göz yüksekliğinden, yaklaşık.
// Yön: gün ışığı ve arkadaki uzun yapının haritadaki yeriyle bulundu; türbe, o yapıya göre kayıttan yaklaşık 5 m kuzeye kondu.
// Tahmin: arkadaki iki yüz, tonozun biçimi, zemin, parmaklığın girişi, bahçe duvarının uçları. Kabir fotoğrafta görünmüyor, çizilmedi.
// Yerel eksen: b levhalı yüzün baktığı yön (batı), a o yüze bakarken sağ (güney); h duvarın dışındaki en alçak toprak.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { tuval, doku } from "./dokular.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { cimen } from "./bulut-a-hazire.js";
import { aMalzeme, agacEkle } from "./bulut-a-ortak.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  moz: T_(["#8c6245", "#7b4f3b", "#97754f", "#6f5c4b", "#a88a60", "#85573c", "#8a7a63"]), har: renk("#a06f58"), duv: T_(["#9a7a4c", "#8b6a45", "#7a6852", "#a98a55", "#857a68", "#7c4f34", "#b39a68", "#75634b", "#6a5340", "#94602f"]), tug: T_(["#a35a42", "#96503b", "#ad644a", "#8c4a38"]), tugH: renk("#b88a72"), krem: renk("#ece6d2").map((v, i) => v * [1.1, 1.05, 0.93][i]), kremK: renk("#d5cdb4"), kir: T_(["#c47a58", "#b86f50", "#cf8a66", "#ab6549", "#c28563"]), siv: renk("#dcd8cf"), ahs: renk("#4b3427"), dem: renk("#1b1b1d"), kap: T_(["#b9b2a2", "#aaa292", "#c8c1b1"]), top: renk("#b49f6c"), sam: T_(["#cdb878", "#bba464", "#dbca92", "#a8935a"]), zem: T_(["#b3a996", "#a79d8b", "#beb4a1"]), kab: renk("#a39a8c"), yas: T_(["#6f8a45", "#7f9a52", "#5d763a", "#a07a4a"])
};
const L = 4.5, D = 4.8, HF = 1.28, HC = 4.08, HE = 4.34, HD = 5.1, DR = 1.81, T0 = 0.62, A0 = -10, A1 = 9, B0 = -9, B1 = 14, KW = 1.145;
const levhaT = () => { const [c, x] = tuval(1024, 480); x.fillStyle = "#cdd2bb"; x.fillRect(0, 0, 1024, 480); x.strokeStyle = "#8d9580"; x.lineWidth = 8; x.strokeRect(10, 10, 1004, 460); x.fillStyle = "#2c2c26"; x.textAlign = "center"; x.font = "800 96px Arial, sans-serif"; x.fillText("GÖMEÇLİ DEDE", 512, 130); return c; }; // alt satırlar fotoğrafta okunmuyor, boş bırakıldı

export function gomecliDede(S) {
  const X = eksen(S, [0, 5], 263.5, [3, 3], -HF + 0.05), { P, ab, W: V, g, pol, hat } = X, cep = !!S.cep, K = [[-L, 0], [0, 0], [0, -D], [-L, -D]], CC = [-L / 2 + 0.3, -1.4], cz = (a) => 7.38 + 0.33 * a, yapi = (a, b, k = 0) => a > -L - k && a < k && b > -D - k && b < k, alan = (a, b, k = 0) => a > A0 - k && a < A1 + k && b > B0 - k && b < B1 + k;
  const dis = (a, b) => 0.8 - 0.05 * Math.max(-5, Math.min(6, a)) - 0.2 * Math.min(4.5, b - cz(a)), kapida = (a) => a > -4.35 && a < -3.05, zz = (a, b) => (b < cz(a) - 0.12 ? HF : kapida(a) && b < cz(a) + 1.4 ? HF + (dis(a, b) - HF) * Math.max(0, (b - cz(a) + 0.12) / 1.52) : dis(a, b));
  for (const B of S.binalar) { const q = [0, 1].map((k) => B.p.reduce((t, p) => t + p[k], 0) / B.p.length); if (Math.hypot(q[0] - 27.7, q[1] - 7.3) < 3) Object.assign(B, { kat: 1, A: 0 }); }
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 4, tepe: 7, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("go", S.cep, 1500, () => ({ goYap: Mt({ roughness: 0.85, side: 2 }), goKabuk: Mt({ roughness: 0.96 }), goLevha: Mt({ map: doku(levhaT(), { tekrar: false, tam: true }), roughness: 0.6 }) })), hedefKay: [0, 0], bakisAyar: { u: 0.52, e: 0.02, d: 9.6, dik: { s: 0.45, e: 0.03, d: 11 } }, yayDar: [-1, 3], yama: { m: P(0, 2), y: 32 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(A0, Math.min(A1, a)), b2 = Math.max(B0, Math.min(B1, b)), d = Math.hypot(a - a2, b - b2), z = g + zz(a2, b2) - (d ? 0.03 : 0.35); return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (yapi(a, b, 0.25)) return false; if (Math.abs(b - cz(a)) < 0.45) return kapida(a); return alan(a, b) ? true : undefined; },
    dolu: [pol(K)], sil: () => false, alan: [["zemin", pol([[A0, B1], [A1, B1], [A1, B0], [A0, B0]])]], agac: [], yuru: [...P(3, 5.5), ...P(-1, 10.5)]
  });
  o.kamBos = (x, y) => { const [a, b] = ab(x, y); return alan(a, b) && !yapi(a, b, 0.2) ? g + zz(a, b) + 1.1 : undefined; };
  o.ziyaret = () => [
    { yol: [V(1.5, 11.6, 1.8), V(-1.2, 10.2, 2.0)], bak: V(-2.0, 0, 3.0), ad: "Gömeçli Dede Türbesi", yazi: "İzmir’in Bayındır ilçesindeyiz. Türbe, taş duvarla çevrili bir bahçenin içindedir. Kaynağa göre 15. ya da 16. yüzyıldan kalmadır ve yayınlarda Gömeçlik Dede adıyla da geçer." },
    { yol: [V(-3.6, 8.2, 2.4), V(-3.0, 4.4, 2.85), V(-1.6, 3.6, 2.85)], bak: V(-2.1, 0, 3.1), ad: "Kemerler", yazi: "Dört yanı kemerle açılan bu biçime “baldaken” türbe denir. Kemerler tuğladan, ayaklar ince yassı taşlardandır; çatıyı alçak, sekizgen bir kasnak yükseltir. Levhanın yalnız ilk satırı okunuyor." },
    { yol: [V(0.6, 2.9, 2.85), V(1.9, -0.2, 2.85), V(1.6, -1.8, 2.85)], bak: V(-2.4, -2.5, 2.7), ad: "Türbenin içi", yazi: "Beyaz sıvalı tonozun altında, kemerleri ahşap gergiler bağlar. Kabrin biçimi fotoğrafta görünmediği için çizilmedi; arka yüzler de öndekilere bakılarak yaklaşık yapıldı." },
    { yol: [V(2.2, 0.6, 2.85), V(1.4, 3.6, 2.85)], bak: V(-1.8, -1, 3.0), ad: "Dua", yazi: "Gömeçli Dede’nin kim olduğuna dair bilgi bulunamamıştır. Bayındır’daki Hacı Sinan ve Cinli Mescid türbeleri de aynı biçimdedir. Ruhuna bir Fâtiha okuyalım." }
  ];
  o.insan = () => [];
  takimla(S, "go", o, R.moz, R.har, 1500); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "go", X, [0, 5], r, T), { kut, cb } = Q, F3 = (M, d) => (u, h) => { const p = M(u, h, d), k = ab(p[0], p[1]); return [k[0], k[1], p[2] - g]; };
  const ek = { g: 0.36, h: 0.095, derz: 0.012, cik: 0.004, arka: false, oyn: 0.95, kal: 0.022, K: R.moz, H: R.har }, ekD = { g: cep ? 0.44 : 0.33, h: cep ? 0.17 : 0.105, derz: 0.02, cik: 0.004, oyn: 0.98, kal: 0.03, K: R.duv, H: R.har };
  function govde() {
    for (let i = 0; i < 4; i++) {
      const p = K[i], q = K[(i + 1) % 4], M = hat(p, q), l = M.l, x = l / 2, siv = i % 2, y = siv ? 2.7 : 2.72, H = siv ? 1.02 : 0.98, f = (u) => { const t = Math.min(1, Math.abs(u - x) / KW); return y + H * (siv ? Math.sqrt(1 - t ** 1.45) ** 1.05 : Math.sqrt(1 - t * t)); }, e = 0.27, egri = (n = 36) => Array.from({ length: n + 1 }, (_, k) => { const u = x + KW * Math.cos((k / n) * PI); return [u, k === 0 || k === n ? y : f(u)]; });
      const A = [[x - KW, HF - 0.1], [x + KW, HF - 0.1], ...egri()]; const dl0 = [[x - KW - 0.2, x + KW + 0.2, HF - 0.4, y]]; for (let k = 0; k < 9; k++) { const h0 = y + ((H + 0.2) * k) / 9, h1 = y + ((H + 0.2) * (k + 1)) / 9, w = (KW + 0.2) * Math.sqrt(1 - ((k + 0.35) / 9) ** 2); dl0.push([x - w, x + w, h0, h1]); } { const kk = A.map(([u, h]) => [u, Math.max(HF - 0.29, h)]); pano("goHarc", M, D4(0, l, HF - 0.3, HC), 0.003, R.har, undefined, [kk]); cokgenOrgu(T, "go", M, 0, l, HF - 0.3, HC, ek, dl0, r); } Q.kemerT(M, f, KW, y, e, 0.05, -0.12, R.tug, { x, bas: HF, a: 0.062, harc: R.tugH });
      yanlar("goBoya", M, [...A, A[0]].reverse(), -0.1, -T0, R.krem); // sıvalı kemer içi
      const N = hat([0, 1].map((k) => q[k] + (K[(i + 2) % 4][k] - q[k]) * (T0 / Math.hypot(K[(i + 2) % 4][0] - q[0], K[(i + 2) % 4][1] - q[1])) + (p[k] - q[k]) * (T0 / l)), [0, 1].map((k) => p[k] + (K[(i + 3) % 4][k] - p[k]) * (T0 / Math.hypot(K[(i + 3) % 4][0] - p[0], K[(i + 3) % 4][1] - p[1])) + (q[k] - p[k]) * (T0 / l))), sn = N.l / 2, so = ((siv ? L : D) - 2 * T0) / 2, R2 = sn * sn + so * so, ust = (u) => 2.18 + Math.sqrt(Math.max(0, R2 - so * so - (u - sn) ** 2)), dl = [[sn - KW, HF - 0.1], [sn + KW, HF - 0.1], ...Array.from({ length: 37 }, (_, k) => { const u = KW * Math.cos((k / 36) * PI); return [sn + u, k === 0 || k === 36 ? y : f(x + u)]; })]; pano("goBoya", N, [[0, HF - 0.2], [N.l, HF - 0.2], ...Array.from({ length: 25 }, (_, k) => { const u = N.l * (1 - k / 24); return [u, ust(u)]; })], 0, R.krem, undefined, [dl]);
      // Ahşap gergi, demir parmaklık
      kut("Ahsap", M, x - KW, x + KW, 2.71, 2.82, -0.22, R.ahs, -0.34); if (i !== 2) { const z = F3(M, -0.35); for (const h of [HF + 0.12, HF + 0.95]) cb("Demir", z(x - KW, h), z(x + KW, h), 0.016, R.dem, 6); for (let k = 1; k < 13; k++) cb("Demir", z(x - KW + (2 * KW * k) / 13, HF + 0.12), z(x - KW + (2 * KW * k) / 13, HF + 0.95), 0.009, R.dem, 5); }
      Q.kirpi(p, q, HC, R.tug, { n: 2, kas: 0.055 });
    }
    // Yelken tonoz ve zemin
    { const cx = -L / 2, cy = -D / 2, sx = L / 2 - T0, sy = D / 2 - T0, R2 = sx * sx + sy * sy, n = 18, z = (i, j) => { const u = -sx + (2 * sx * i) / n, v = -sy + (2 * sy * j) / n; return V(cx + u, cy + v, 2.18 + Math.sqrt(Math.max(0, R2 - u * u - v * v))); }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) Y("Yap").dort(z(i, j + 1), z(i + 1, j + 1), z(i + 1, j), z(i, j), u4, R.krem); for (let a = -L + 0.05; a < -0.1; a += 0.44) for (let b = -D + 0.05; b < -0.1; b += 0.47) Y("Mermer").dort(V(a, b, HF + 0.02), V(a + 0.434, b, HF + 0.02), V(a + 0.434, b + 0.464, HF + 0.02), V(a, b + 0.464, HF + 0.02), u4, kar(sec(R.zem), 0.95 + r() * 0.1)); }
    // Alt çatı, sekizgen kasnak, üst çatı
    const c8 = Math.tan(PI / 8), O = (k) => { const q = DR + k; return [[-q * c8, q], [q * c8, q], [q, q * c8], [q, -q * c8], [q * c8, -q], [-q * c8, -q], [-q, -q * c8], [-q, q * c8]].map(([a, b]) => [a - L / 2, b - D / 2]); }, Ek = (k) => [[-L - k, k], [k, k], [k, -D - k], [-L - k, -D - k]], E = Ek(0.2), Ic = Ek(-0.75), ZK = 4.62; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y("Yap").dort(V(...E[i], HE - 0.03), V(...E[j], HE - 0.03), V(...Ic[j], ZK - 0.02), V(...Ic[i], ZK - 0.02), u4, R.kir[3]); Q.kiremit("Kiremit", [...E[i], HE], [...E[j], HE], [...Ic[j], ZK], [...Ic[i], ZK], R.kir, { k: 0.19, boy: 0.32 }); }
    const N = O(0), U = O(0.17); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, M = hat(N[i], N[j]); pano("goSiva", M, D4(0, M.l, 4.3, 4.88), 0, R.siv); Q.kirpi(N[i], N[j], 4.85, R.tug, { n: 2, en: 0.11, kas: 0.05 }); const C1 = [-L / 2, -D / 2, HD + 0.62]; Y("Yap").dort(V(...U[i], HD - 0.03), V(...U[j], HD - 0.03), V(...C1.slice(0, 2), C1[2] - 0.03), V(...C1.slice(0, 2), C1[2] - 0.03), u4, R.kir[3]); Q.kiremit("Kiremit", [...U[i], HD], [...U[j], HD], C1, C1, R.kir, { k: 0.18, boy: 0.32 }); const mh = (p, q) => { const n = 7; for (let k = 0; k < n; k++) { const f = (t) => p.map((v, m) => v + (q[m] - v) * t); cb("Kiremit", f(k / n), f((k + 1.1) / n), 0.06, kar(sec(R.kir), 0.9 + r() * 0.2), 8); } }; mh([...U[i], HD + 0.05], [C1[0], C1[1], C1[2] + 0.05]); if (!i) { const w = 1.0, l0 = M.l / 2 - 0.55, Lv = D4(l0, l0 + w, 4.46, 4.93); const G = (u, h, d) => M(u, h, d + 0.12 + (h - 4.46) * 0.25); pano("goLevha", G, Lv, 0.03, [1, 1, 1], (u, h) => [(u - l0) / w, (h - 4.46) / 0.47]); yanlar("goBoya", G, [...Lv, Lv[0]], 0.03, 0, renk("#a9ae98")); } }
    for (const [i, j] of [[0, 0], [1, 1], [2, 2], [3, 3]]) { const p = [...E[i], HE + 0.05], q = [...Ic[j], ZK + 0.05], n = 4; for (let k = 0; k < n; k++) { const f = (t) => p.map((v, m) => v + (q[m] - v) * t); cb("Kiremit", f(k / n), f((k + 1.1) / n), 0.065, sec(R.kir), 8); } }
  }
  function bahce() {
    const d = 0.42, parca = (a0, a1, z1, uc0, uc1) => { const p = [a0, cz(a0)], q = [a1, cz(a1)], M = hat(p, q), N = hat(q, p), l = M.l, z0 = Math.min(dis(...p), dis(...q)) - 0.25; cokgenOrgu(T, "go", M, 0, l, z0, z1, ekD, [], r); cokgenOrgu(T, "go", (u, h, t) => N(u, h, t + d), 0, l, HF - 0.1, z1, { ...ekD, g: 0.45, h: 0.2 }, [], r); const nx = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l], uc = (c, s) => { const e = [c[0] + nx[0] * d, c[1] + nx[1] * d], G = s ? hat(c, e) : hat(e, c); cokgenOrgu(T, "go", G, 0, G.l, dis(c[0], c[1]) - 0.2, z1, { ...ekD, g: 0.3, h: 0.13 }, [], r); }; if (uc0) uc(p, 0); if (uc1) uc(q, 1);
      // Kapak taşları
      const m = Math.max(1, Math.round((l + 0.12) / 0.85)); for (let i = 0; i < m; i++) { const u0 = -0.06 + ((l + 0.12) * i) / m, u1 = -0.06 + ((l + 0.12) * (i + 1)) / m - 0.008, c = kar(sec(R.kap), 0.94 + r() * 0.12), h = z1 + 0.085 + r() * 0.008; Y("Tas").dort(M(u0, h, 0.06), M(u1, h, 0.06), M(u1, h, -d - 0.06), M(u0, h, -d - 0.06), [u0, 0, u1, 0, u1, 0.5, u0, 0.5], c); kut("Tas", M, u0, u1, z1, h, 0.06, kar(c, 0.88), 0); kut("Tas", (u, h2, t) => N(u, h2, t + d), l - u1, l - u0, z1, h, 0.06, kar(c, 0.88), 0); if (!i || i === m - 1) { const G = i ? hat([q[0], q[1]], [q[0] + nx[0] * d, q[1] + nx[1] * d]) : hat([p[0] + nx[0] * d, p[1] + nx[1] * d], p); kut("Tas", G, -0.06, d + 0.06, z1, h, 0.06, c, 0); } } };
    parca(-3.03, 0.5, 1.81, 1, 1); parca(0.5, A1, 1.39, 0, 0); parca(A0, -4.4, 1.81, 0, 1);
    // Demir bahçe kapısı
    { const M = hat([-4.4, cz(-4.4) - 0.2], [-3.03, cz(-3.03) - 0.2]), z = F3(M, 0); for (const h of [HF + 0.08, HF + 0.55, HF + 1.0]) cb("Demir", z(0, h), z(M.l, h), 0.02, R.dem, 6); for (let k = 0; k <= 12; k++) cb("Demir", z((M.l * k) / 12, HF + 0.05), z((M.l * k) / 12, HF + 1.02), 0.012, R.dem, 5); }
    Q.ortu("Harc", A0, A1, B0, B1, 0.33, (a, b) => [zz(a, b) - 0.01, kar(b > cz(a) ? R.top : renk("#a3966f"), 0.93 + 0.1 * Math.sin(a * 1.7 + b) * Math.sin(b * 1.1))], 2); const F = (k) => { const a = A0 + k() * (A1 - A0), b = B0 + k() * (B1 - B0); return yapi(a, b, 0.1) || Math.abs(b - cz(a) + 0.2) < 0.32 ? null : [a, b]; }; cimen(S, "goYap", V, cep ? 14000 : 60000, F, r, R.sam, [0.025, 0.09], (a, b) => zz(a, b));
    for (let i = 0; i < (cep ? 40 : 110); i++) { const a = -2 + r() * 7, b = cz(a) + 0.1 + r() * 0.8, t = r() * 3, l = 0.1 + r() * 0.3, z = dis(a, b) + 0.03; cb("Kabuk", [a, b, z], [a + l * Math.cos(t), b + l * 0.3 * Math.sin(t), z + r() * 0.12], 0.003, kar(R.sam[2], 0.9 + r() * 0.2), 4); }
    agacEkle(S, [["servi", ...P(-4.6, 1.9), 1.05, "servi"], ["cinar", ...P(-7.2, -6.5), 1.05, "ihlamur"], ["cinar", ...P(-9.3, -1.5), 1.0, "mese"], ["cinar", ...P(5.6, -7.6), 0.55, "mese"], ["cinar", ...P(8.4, 2.6), 0.5, "mese"]]);
    { Q.dallan([1.9, -7.6, HF], [0.05, 0, 0.99], 1.5, 0.07, cep ? 4 : 5, renk("#a8a094"), [], 1.0); }
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y), 0.2); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[A0, A1, B0, B1]]); govde(); bahce(); };
  return o;
}
