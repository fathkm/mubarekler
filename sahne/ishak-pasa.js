// İSHAK PAŞA TÜRBESİ (Konya, Şems Parkı): kaba yonu taştan küp gövde, tuğla kasnak ve üstünde küçük taş çıkıntılar olan tuğla kubbe.
// Dayanak: Commons'taki tek dış fotoğraf. Taban ölçüsü haritadan, yükseklikler fotoğrafın kamerası çözülerek alındı.
// Tahminler: pencereli yüzün yönü (güney), sol ve arka yüzler (düz bırakıldı), kapının yeri. İçerinin fotoğrafı yok; çizilmedi.
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { kemerN, yum, eskit } from "./bursa-ortak.js";
import { yon, duzM, tasDuvar, profil } from "./uc-kumbetler-orgu.js";
import { unutulacak } from "./foto.js";
import { sems } from "./sems.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const DR = Math.PI / 180, A0 = 180 * DR, W = 3.05, D = 3.1, SAC = 3.75, UST = 3.93, KA = 2.6, KU = 4.72, DB = 4.9, DR0 = 2.42, DH = 2.35, kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
const TAS = T_(["#b7afa5", "#a89f94", "#c0b9af", "#9f968a", "#aea495", "#ada69e"]), KIR = T_(["#9e8e82", "#9b8c80"]), DUZ = T_(["#d3cbbf", "#ccc3b6", "#dad3c8"]), HARC = renk("#ebe6dd"), KAL = T_(["#cfc6ba", "#c8bfb2", "#d5cdc2"]), AHS = renk("#8f5626"), DEM = renk("#2a2725");

// İri gözenekli taş ve tuğla sıraları
const kaba = () => { const [c, x] = tuval(512), [k, y] = tuval(512), r = rasgele(611); x.fillStyle = "#efebe5"; x.fillRect(0, 0, 512, 512); eskit(c, x, 612, 0.34); y.fillStyle = "#9a9a9a"; y.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const X = r() * 512, Y = r() * 512, q = 0.5 + r() ** 5 * 3.4, a = r() * 3, e = 0.45 + r() * 0.5, koyu = r() < 0.68; x.fillStyle = koyu ? `rgba(70,58,46,${0.16 + r() * 0.34})` : `rgba(255,252,244,${0.18 + r() * 0.3})`; y.fillStyle = koyu ? `rgba(20,20,20,${0.3 + r() * 0.5})` : `rgba(235,235,235,${0.2 + r() * 0.4})`; for (const z of [x, y]) { z.beginPath(); z.ellipse(X, Y, q, q * e, a, 0, 7); z.fill(); } } return [c, k]; };
const tugla = () => { const n = 1024, [c, x] = tuval(n), [k, y] = tuval(n), r = rasgele(613), H = n / 16, L = n / 5, K = ["#c9a891", "#d0b19b", "#c2a088", "#d6bba6", "#b99780", "#cdb29f"]; x.fillStyle = "#dfd5c8"; x.fillRect(0, 0, n, n); y.fillStyle = "#4a4a4a"; y.fillRect(0, 0, n, n); for (let j = 0; j < 16; j++) for (let i = 0; i < 5; i++) { const X = (i + (j % 2 ? 0.5 : 0) + (r() - 0.5) * 0.1) * L, w = L - 13 - r() * 12, h = H - 17 - r() * 8, Y = j * H + 8 + r() * 5, f = K[(r() * 6) | 0]; for (const d of [0, n]) { x.fillStyle = f; y.fillStyle = "#c4c4c4"; for (const z of [x, y]) { z.beginPath(); z.roundRect(X - d, Y, w, h, 9); z.fill(); } x.fillStyle = "rgba(90,60,42,.32)"; x.fillRect(X - d + 5, Y + h - 5, w - 10, 5); } } eskit(c, x, 614, 0.2); return [c, k]; };
let onb = null; unutulacak(() => (onb = null));
const malzeme = () => { if (onb) return onb; const M = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), [a, b] = kaba(), [t, u] = tugla(); return (onb = { ipTas: M({ map: doku(a, { tekrar: true }), bumpMap: doku(b, { renk: false, tekrar: true }), bumpScale: 5 }), ipDuz: M({ map: doku(a, { tekrar: true }) }), ipTugla: M({ map: doku(t, { tekrar: true, tam: true }), bumpMap: doku(u, { renk: false, tekrar: true }), bumpScale: 4 }), ipAhsap: M({ roughness: 0.55 }), ipDemir: M({ roughness: 0.5, metalness: 0.4 }), ipCam: M({ color: "#20262a", roughness: 0.12, metalness: 0.2 }) }); };

export function ishakPasa(S) {
  const m = sems(S), C = [0, 0], n0 = yon(A0), t0 = [-n0[1], n0[0]], P = (u, d) => [n0[0] * d + t0[0] * u, n0[1] * d + t0[1] * u], ud = (x, y) => [x * t0[0] + y * t0[1], x * n0[0] + y * n0[1]], hc = S.ham(...C), G = m.yer(...C, hc) + 0.1; // d: 0 türbenin ortası, öne doğru artar
  const dik = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), ON = D + 0.75, YAN = W + 1.05, GERI = -D - 0.35;
  const yer = (x, y, b) => { const h = m.yer(x, y, b), [u, d] = ud(x, y), q = Math.hypot(x, y), on = yum(ON - 0.3, ON + 0.05, d), a = Math.abs(u), cukur = (1 - yum(YAN, YAN + 0.2, a)) * yum(GERI - 0.9, GERI, d), yuk = 0.52 * (1 - cukur) * (1 - yum(-1.5, ON + 0.05, d) * (a > YAN ? 1 : 0)); const z = on > 0.5 ? -0.27 : cukur > 0.5 && d < ON ? -0.06 : yuk - 0.02; return G + z + (h - G - z) * yum(10, 22, q); };
  const serbest = (x, y) => { const [u, d] = ud(x, y); return Math.abs(u) < W + 0.25 && Math.abs(d) < D + 0.25 ? false : m.serbest(x, y); };
  const V = (u, d, h) => [...P(u, d), G + h], Yy = (u, d, e = 1.65) => { const p = P(u, d); return [...p, S.h(...p) + e]; };
  const o = {
    merkez: C, yari: 6, on: n0, g: G, tepe: 7.6, G, P, T: P, serbest, dolu: [dik(-W, W, -D, D), ...m.dolu], yer, sil: (b) => m.sil(b) || Math.hypot(b.m[0], b.m[1]) < 6,
    alan: [["andezitZ", dik(-12, 14, ON, 13)], ["andezitZ", dik(-8, 9, -11, GERI - 0.9)], ["tuglaZ", dik(-12, 14, 7.6, 7.9)], ["tuglaZ", dik(-12, 14, 11.2, 11.5)], ...m.alan], yama: { m: P(0, 0.5), y: 12 },
    agac: [...m.agac],
    insanOto: 0, vakit: "ogle", bakis: { u: yon(A0 - 24 * DR), e: 0.1, d: 12.5 }, yuru: [...P(2.5, 12), ...P(0.6, 5)], engeller: m.engeller, icMalzeme: () => ({ ...m.icMalzeme(), ...malzeme() })
  };
  o.ziyaret = () => [
    { yol: [Yy(5, 13), Yy(3.4, 10.5)], bak: V(0.2, D, 2.6), ad: "İshak Paşa Türbesi", yazi: "Şems Parkı'nda, Şems-i Tebrîzî Camii'nin yakınında küçük bir türbe. Kaba yonu taşlardan örülü küp gövdenin üstünde tuğla bir kubbe yükselir." },
    { yol: [Yy(1.2, 7.5), Yy(0.1, 5.6)], bak: V(0, D, 2.3), ad: "Tuğla alınlık", yazi: "Pencerenin üstündeki sivri kemerin içi tuğlayla örülüdür. Aynı düzen yan yüzde de görülür." },
    { yol: [Yy(0, 4.5)], bak: V(0, D, 1.15), ad: "Huzurda", yazi: "Ahşap doğramalı, demir parmaklıklı pencere türbenin içine bakar. İçerinin fotoğrafı bulunamadığı için ziyaret pencerenin önünde biter. Burada durup sessizce Fâtiha okunur." },
    { yol: [Yy(3.4, 5.8), Yy(5.6, 7.6)], bak: V(0.6, 0, 4.6), ad: "Tuğla kubbe", yazi: "Sekizgen tuğla kasnağın üstündeki kubbeye iki sıra küçük üçgen çıkıntı yerleştirilmiştir. Tepede ince bir taş alem durur." },
    { yol: [Yy(1.5, 9.5), Yy(-2.5, 11.5)], bak: V(-1, D, 2.4), ad: "Çevresi", yazi: "İshak Paşa'nın hayatı hakkında güvenilir bilgi bulunamadı. Türbenin sol ve arka yüzleri fotoğrafta görünmediği için sade çizildi." }
  ];
  o.insan = () => [[...P(-4.4, 3.4), S.h(...P(-4.4, 3.4)), P(0, D), "dua", "amca"]];
  o.yap = () => { m.yap(); govdeCiz(); kasnak(); kubbe(); cevre(); };

  const r = rasgele(1391), Yb = (a) => S.b(a), sec = (L) => L[(r() * L.length) | 0];
  const kut = (ad, M, u0, u1, h0, h1, d0, d1, c, q = 1) => { const y = Yb(ad), k = (a, b, e, f, x, w, z) => y.dort(a, b, e, f, [0, 0, x * q, 0, x * q, w * q, 0, w * q], kar(c, z)), L = u1 - u0, H = h1 - h0, E = d1 - d0; k(M(u0, h0, d1), M(u1, h0, d1), M(u1, h1, d1), M(u0, h1, d1), L, H, 1); k(M(u0, h1, d1), M(u1, h1, d1), M(u1, h1, d0), M(u0, h1, d0), L, E, 1); k(M(u0, h0, d0), M(u1, h0, d0), M(u1, h0, d1), M(u0, h0, d1), L, E, 0.7); k(M(u1, h0, d1), M(u1, h0, d0), M(u1, h1, d0), M(u1, h1, d1), E, H, 0.95); k(M(u0, h0, d0), M(u0, h0, d1), M(u0, h1, d1), M(u0, h1, d0), E, H, 0.95); };
  const YUZ = [duzM(C, A0, D, G), duzM(C, A0 - 90 * DR, W, G), duzM(C, A0 + Math.PI, D, G), duzM(C, A0 + 90 * DR, W, G)], EN = [W, D, W, D];

  function govdeCiz() {
    const H = [-0.7, 0.02, 0.36, 0.72, 1.1, 1.62, 1.88, 2.18, 2.62, 3.04, 3.42, SAC], ky = kemerH(0.67);
    for (let i = 0; i < 4; i++) {
      const M = YUZ[i], pen = i < 2, x = i ? -0.05 : 0, L = pen ? [{ u0: x - 0.55, u1: x + 0.55, alt: 0.3, ust: () => 1.62 }, { u0: x - 0.67, u1: x + 0.67, alt: 2.18, ust: (u) => ky(u - x) }] : [];
      tasDuvar({ dort: (a, b, c, d, uv, q) => Yb(q.d ? "ipDuz" : "ipTas").dort(a, b, c, d, uv.map((v) => v * 4), q) }, M, H, () => [-EN[i], EN[i]], { r, en: (j) => (j < 2 ? [0.9, 1.6] : j === 5 || j === 6 ? [0.35, 0.95] : [0.45, 1.25]), g: 0.018, dd: 0.006, derz: HARC, delik: L, renk: (j, z) => { const duz = j < 3 && z() < 0.75, c = duz ? kar(DUZ[(z() * 3) | 0], 0.94 + z() * 0.08) : z() < 0.1 ? kar(KIR[(z() * 2) | 0], 0.95 + z() * 0.12) : kar(TAS[(z() * 6) | 0], 0.88 + z() * 0.18); c.d = duz; return c; } });
      if (pen) pencere((u, h, d = 0) => M(u + x, h, d));
      // Saçak: pahlı düz taşlar
      for (let u = -EN[i]; u < EN[i] - 0.05; ) { const l = EN[i] - u < 1.5 ? EN[i] - u : 0.8 + r() * 0.5, a = u, b = u + l, c = kar(sec(KAL), 0.94 + r() * 0.08), q = (s, e) => (Math.abs(s) > EN[i] - 0.01 ? s + Math.sign(s) * e : s + (s === a ? 0.004 : -0.004)), K = [[0, SAC], [0.05, SAC + 0.02], [0.13, SAC + 0.1], [0.13, UST], [-0.3, UST + 0.015]]; for (let k = 1; k < K.length; k++) { const [e, h] = K[k - 1], [f, g] = K[k]; Yb("ipDuz").dort(M(q(a, e), h, e), M(q(b, e), h, e), M(q(b, f), g, f), M(q(a, f), g, f), [a, k * 0.2, b, k * 0.2, b, k * 0.2 + 0.12, a, k * 0.2 + 0.12], kar(c, k < 3 ? 0.88 : 1)); } u = b; }
    }
    // Düz dam: kasnağa doğru hafif yükselir
    const kn = [[-1, 1], [1, 1], [1, -1], [-1, -1]]; kn.forEach(([a, b], i) => { const [c, d] = kn[(i + 1) % 4], f = 0.62; Yb("ipDuz").dort(V(a * (W - 0.25), b * (D - 0.25), UST), V(c * (W - 0.25), d * (D - 0.25), UST), V(c * W * f, d * D * f, UST + 0.07), V(a * W * f, b * D * f, UST + 0.07), [0, 0, 6, 0, 5, 1, 1, 1], kar(KAL[1], 0.9)); });
  }
  function kemerH(w) { const L = kemerN(w, 0.86, 2.18, 40); return (u) => { const a = Math.min(L.length - 1.001, Math.max(0, L.findIndex((q) => q[0] >= u) - 1)), i = a | 0, [p, q] = [L[i], L[i + 1]], t = (u - p[0]) / (q[0] - p[0] || 1); return p[1] + (q[1] - p[1]) * Math.min(1, Math.max(0, t)); }; }
  function pencere(M) {
    const w = 0.55, y0 = 0.3, y1 = 1.62, d = -0.2, sv = (a, b, c, e, k) => Yb("ipDuz").dort(M(...a, 0), M(...b, 0), M(...c, e), M(...a.slice(0, 0), ...k, e), [0, 0, 1, 0, 1, 0.2, 0, 0.2], kar(DUZ[1], 0.86));
    for (const [a, b] of [[[-w, y0], [-w, y1]], [[w, y0], [w, y1]], [[-w, y1], [w, y1]], [[-w, y0], [w, y0]]]) sv(a, b, b, d, a);
    // Doğrama: yan yana iki kanat
    Yb("ipCam").dort(M(-w, y0, d + 0.01), M(w, y0, d + 0.01), M(w, y1, d + 0.01), M(-w, y1, d + 0.01), [0, 0, 1, 0, 1, 1, 0, 1], B); for (const [a, b, h0, h1] of [[-w, -w + 0.16, y0, y1], [w - 0.13, w, y0, y1], [-0.09, 0.09, y0, y1], [-w, w, y0, y0 + 0.13], [-w, w, y1 - 0.12, y1]]) kut("ipAhsap", M, a, b, h0, h1, d, d + (a === -0.09 ? 0.07 : 0.055), kar(AHS, 0.94 + r() * 0.12)); kut("ipAhsap", M, -0.012, 0.012, y0 + 0.13, y1 - 0.12, d + 0.07, d + 0.082, kar(AHS, 0.55));
    // Lokmalı demir parmaklık
    const X = [-0.3, 0.02, 0.34], z = -0.07; for (const u of X) cubuk(S, "ipDemir", M(u, y0, z), M(u, y1, z), 0.012, DEM, 7); for (let k = 0; k < 6; k++) { const h = y0 + 0.14 + k * 0.208; cubuk(S, "ipDemir", M(-w, h, z), M(w, h, z), 0.011, DEM, 7); for (const u of X) kut("ipDemir", M, u - 0.021, u + 0.021, h - 0.021, h + 0.021, z - 0.02, z + 0.02, DEM); }
    // Kemer halkası ve tuğla alınlık
    const K = kemerN(0.67, 0.86, 2.18, 22), n = K.length, dt = -0.09; for (let i = 1; i < n; i++) { const [a, b] = [K[i - 1], K[i]]; Yb("ipTugla").dort(M(a[0], 2.18, dt), M(b[0], 2.18, dt), M(...b, dt), M(...a, dt), [a[0] / 1.6, 0, b[0] / 1.6, 0, b[0] / 1.6, (b[1] - 2.18) / 1.6, a[0] / 1.6, (a[1] - 2.18) / 1.6], renk("#e9e2d6")); Yb("ipDuz").dort(M(...a, dt), M(...b, dt), M(...b, 0.022), M(...a, 0.022), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(DUZ[0], 0.82)); }
    Yb("ipDuz").dort(M(-0.67, 2.18, dt), M(0.67, 2.18, dt), M(0.67, 2.18, 0), M(-0.67, 2.18, 0), [0, 0, 1, 0, 1, 0.1, 0, 0.1], DUZ[0]);
    const N = kemerN(0.67, 0.86, 2.18, 24).reverse(), g = 6; for (let k = 0; k < g; k++) { const c = kar(sec(DUZ), 0.9 + r() * 0.08); profil(Yb("ipDuz"), M, N.slice(k * 4, k * 4 + 5), [[0, 0.022], [-0.17, 0.022], [-0.17, -0.012, 0.55]], c); }
    if (M !== undefined && !pencere.levha) { pencere.levha = 1; const p = M(0.02, 3.3, 0.045); kut("ipDuz", M, -0.27, 0.31, 3.14, 3.46, 0, 0.035, renk("#e8eeea")); for (const [t, h] of [["İSHAK PAŞA", 3.375], ["TÜRBESİ", 3.225]]) S.levha(t, [p[0], p[1]], n0, G + h, 0.55, 0.17, "#eef3ef", "#0b5f3a"); }
  }
  function kasnak() { // sekiz yüzlü tuğla kasnak ve taş silmesi
    const y = 2 * KA * Math.tan(22.5 * DR) / 2; for (let i = 0; i < 8; i++) { const M = duzM(C, A0 + i * 45 * DR, KA, G); Yb("ipTugla").dort(M(-y, UST - 0.05, 0), M(y, UST - 0.05, 0), M(y, KU, 0), M(-y, KU, 0), [i * 1.35, 0, i * 1.35 + (2 * y) / 1.6, 0, i * 1.35 + (2 * y) / 1.6, (KU - UST) / 1.6, i * 1.35, (KU - UST) / 1.6], B);
      const K = [[0, KU - 0.01], [0.1, KU + 0.02], [0.17, KU + 0.08], [0.17, DB], [-0.3, DB + 0.05]], c = kar(sec(KAL), 1.04), t = Math.tan(22.5 * DR); for (let k = 1; k < K.length; k++) { const [e, h] = K[k - 1], [f, g] = K[k]; Yb("ipDuz").dort(M(-y - e * t, h, e), M(y + e * t, h, e), M(y + f * t, g, f), M(-y - f * t, g, f), [0, k * 0.2, 2, k * 0.2, 2, k * 0.2 + 0.1, 0, k * 0.2 + 0.1], kar(c, k < 3 ? 0.88 : 1)); } }
  }
  const kb = (s) => { const t = s * Math.PI / 2; return [DR0 * Math.cos(t) ** 0.96, DB + 0.02 + DH * (0.93 * Math.sin(t) + 0.07 * s)]; };
  function kubbe() { // her tuğla sırası ayrı halka; iki sıra üçgen taş çıkıntı
    const n = S.cep ? 40 : 64, J = 33, Y = Yb("ipTugla"); for (let j = 0; j < J; j++) { const a = kb(j / J), b = kb((j + 1) / J), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nr = (b[1] - a[1]) / l, nh = (a[0] - b[0]) / l, U = Math.max(1, Math.round((Math.PI * (a[0] + b[0])) / 0.32)) / 5, s = Y.p.length / 3, c = kar(B, 0.93 + r() * 0.1), kay = r(); for (let i = 0; i <= n; i++) { const t = (i / n) * 2 * Math.PI, cs = Math.cos(t), sn = Math.sin(t); for (const [q, v] of [[a, j], [b, j + 1]]) Y.v(q[0] * cs, q[0] * sn, G + q[1], [cs * nr, nh, -sn * nr], kay + (i / n) * U, (v % 16 || (v === j ? 0 : 16)) / 16, c); } for (let i = 0; i < n; i++) { const p = s + i * 2; Y.i.push(p, p + 2, p + 3, p, p + 3, p + 1); } }
    for (const [s, N, f] of [[0.4, 14, 0], [0.71, 8, 0.4]]) { const [q, h] = kb(s), [q2, h2] = kb(s + 0.05); for (let i = 0; i < N; i++) { const a = ((i + f) / N) * 2 * Math.PI, M = duzM(C, a, 0, G), c = kar(sec(DUZ), 0.92), e = 0.17, A = [[-e, h - 0.03, q - 0.05], [e, h - 0.03, q - 0.05], [0, h2 + 0.09, q2 - 0.12]], B1 = [[-e, h + 0.01, q + 0.13], [e, h + 0.01, q + 0.13], [0, h + 0.2, q + 0.12]], Q = (...L) => Yb("ipDuz").dort(...L.map((p) => M(...p)), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], c); Q(B1[0], B1[1], B1[2], B1[2]); for (let k = 0; k < 3; k++) { const g = (k + 1) % 3; Yb("ipDuz").dort(...[A[k], A[g], B1[g], B1[k]].map((p) => M(...p)), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], kar(c, k ? 0.95 : 0.7)); } } }
    const t = G + kb(1)[1] - 0.02; S.torna("ipDuz", C, [[0.16, t], [0.15, t + 0.06], [0.07, t + 0.1], [0.06, t + 0.17], [0.12, t + 0.25], [0.11, t + 0.32], [0.05, t + 0.38], [0.06, t + 0.44], [0.045, t + 0.55], [0.005, t + 0.66]], 16, renk("#dcdccf"));
  }
  function cevre() { // önde alçak bordür, iki yanda çukur yürüme payı ve arkada yukarı meydana çıkan basamaklar
    const M = duzM(C, A0, 0, G), t = () => kar(sec(KAL), 0.95 + r() * 0.08), par = (u0, u1, h0, h1, d0, d1, boy = 1.4) => { for (let u = u0; u < u1 - 0.05; ) { const l = u1 - u < boy * 1.5 ? u1 - u : boy; kut("ipDuz", M, u + 0.004, u + l - 0.004, h0, h1, d0, d1, t()); u += l; } };
    par(-YAN - 3, YAN + 3.2, -0.6, 0.02, D + 0.42, ON); par(-YAN, YAN, -0.4, -0.03, D - 0.02, D + 0.42);
    for (const e of [-1, 1]) { const f = (a, b) => (e > 0 ? [a, b] : [-b, -a]); for (let d = GERI; d < D; d += 1.15) kut("ipDuz", M, ...f(W - 0.02, YAN), -0.4, -0.03, d + 0.004, Math.min(D, d + 1.15) - 0.004, t()); for (let d = GERI - 0.9; d < D + 0.3; d += 1.24) kut("ipDuz", M, ...f(YAN, YAN + 0.3), -0.5, 0.56, d + 0.004, Math.min(D + 0.42, d + 1.24) - 0.004, t()); }
    par(-YAN, YAN, -0.4, -0.03, GERI, -D + 0.02); for (let k = 0; k < 3; k++) par(-YAN, YAN, -0.5, 0.15 + k * 0.185, GERI - 0.95, GERI - k * 0.3, 1.7);
  }
  // Türbenin arkasındaki uzun boylu, seyrek yapraklı ağaçlar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 516); agacKoy(S, [["cinar", P(-9.6, -7.5), 1.35, "ihlamur"], ["cinar", P(-4.6, -13), 1.3, "gurgen"], ["cinar", P(2.6, -13.6), 1.35, "ihlamur"], ["cinar", P(9.8, -7), 1.4, "gurgen"], ["cinar", P(-13.4, -2.4), 1.25, "ihlamur"]]); }; }
  return o;
}
