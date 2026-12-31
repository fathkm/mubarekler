// HÜSREV PAŞA TÜRBESİ (Eski Van): altı kenarlı taş türbe; içinde oymalı ceviz sanduka.
// Dayanak: Commons'taki tek fotoğraf (Dosseman, CC BY-SA 4.0), türbenin içi. Kamerası, sandukası, kapısı ve penceresi birlikte çözüldü.
// Var olan: sandukanın kademeleri, oymaları, diş dizileri, baş topuzundaki yazı; sıvalı duvarlar, taş söveler, ahşap kapı ve doğrama, demirler, taş zemin.
// Kaynağın yazısından: altı kenar, üst köşelerin kesilip on ikiye dönmesi, on iki yüzlü külah, her yüzde pencere ve üstünde tepe penceresi, içte kubbe.
// Tahmin: dış yüzler (sade), yükseklikler, kapının hangi yüzde olduğu (camiye bakan batı yüzü). Çizilmeyen: kapının taş süslemesi, kitabe.
// Yerel eksen: b kapıdan dışarı (batı), a dışarıdan bakanın sağı; h = 0 iç zemin.
import { basitIc, temas, odaTemas } from "./bulut-d-ic34.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { xzMalzeme, R, ILK, SON } from "./husrev-pasa-ipekyolu-doku.js";

const AP = 3.08, IP = 2.4, Y6 = Math.tan(PI / 6), S = AP * Y6, T = AP * Math.tan(PI / 12), KE = 3.7, KU = 4.75, HE = 5.4, HA = 10, ZE = -0.32, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const KP = [-0.52, 0.52, 0.42, 2.29], PE = [-0.6, 0.6, 0.2, 2.25];
// Sanduka ekseni: u sandukanın sağı, v ayak ucu; fotoğraf çözümünden
const TH = 0.95, SN = Math.sin(TH), CS = Math.cos(TH), J = (u, v) => { const x = u - 0.15, y = v - 0.2; return [-(x * CS + y * SN), x * SN - y * CS]; };
export function husrevPasaIpekyolu(Sh) {
  const X = eksen(Sh, [0, 0], 285, [6, 6], 0.38), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.max(0, Math.hypot(a, b) - 6);
  const Zd = (a, b) => { const q = yum(uz(a, b) / 7), z = ZE; return z + (Sh.ham(...P(a, b)) - g + 0.05 - z) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 8 ? ham(x, y, h) : g + Zd(a, b) - 0.3 * yum((8 - q) / 2); };
  const alti = (a, b) => Math.max(...Array.from({ length: 6 }, (_, i) => Math.sin((i * PI) / 3) * a + Math.cos((i * PI) / 3) * b)), ters = (a, b) => [(-a * CS + b * SN) + 0.15, (-a * SN - b * CS) + 0.2];
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 4.5, tepe: 10, vakit: "ogle", icKat: g, icMalzeme: () => xzMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: 1.2, e: 0.05, d: 16, dik: { s: 1.2, e: 0.06, d: 22 } }, yayDar: [-3, 6], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y), q = alti(a, b); if (q < IP - 0.2) { const [u, v] = ters(a, b); return !(Math.abs(u) < 0.75 && v > -1.55 && v < 1.35); } if (b > 0 && Math.abs(a) < 0.3 && q < AP + 0.4) return true; if (q < AP + 0.35) return false; return Math.hypot(a, b) < 14 && b < 4.1 ? true : undefined; },
    dolu: [X.pol(Array.from({ length: 6 }, (_, i) => { const f = ((i + 0.5) * PI) / 3; return [(Math.sin(f) * AP) / Math.cos(PI / 6), (Math.cos(f) * AP) / Math.cos(PI / 6)]; }))], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 5; }, alan: [], agac: [], yuru: [...P(12, 6), ...P(7, 3.9)]
  });
  const G = (u, v, h) => W(...J(u, v), h);
  o.ziyaret = () => [
    { yol: [W(12.5, 6.5, 1.5), W(10, 4.6, 1.4)], bak: W(0.5, 0, 4.0), ad: "Hüsrev Paşa Türbesi", yazi: "Eski Van’daki Hüsrev Paşa Camii’nin doğusuna bitişik türbe. Dışını gösteren fotoğraf bulunmadığı için dış yüzler kaynağın anlattığı biçimde ve sade çizildi: altı kenarlı gövde, on ikiye dönen üst köşeler, on iki yüzlü taş külah." },
    { yol: [W(5.6, 3.95, 1.35), W(1.2, 3.95, 1.4), W(0.05, 3.7, 1.7), W(0, 2.6, 2.0), W(-0.05, 1.8, 1.7), W(-1.35, 1.05, 1.72), G(1.1, 2.15, 1.75)], bak: G(-0.05, -0.1, 0.78), ad: "Sanduka", yazi: "Kaynağa göre onarım sırasında mezarın üstüne ceviz ağacından bir sanduka konuldu. Yüzlerini kıvrık dallar ve çok yapraklı çiçekler kaplar; kademelerin arasında sivri diş dizileri dolaşır." },
    { yol: [W(0.75, 1.55, 1.65), G(-1.35, 1.45, 1.62), G(-1.3, 0.3, 1.62)], bak: G(0, -1.12, 1.8), ad: "Baş ucu", yazi: "Baş taşının yerinde yuvarlak bir ahşap topuz durur; üstünde altın renkli “el-Fâtiha” yazısı okunur. Kaynağa göre Van beylerbeyi Hüsrev Paşa Aralık 1587’de vefat etmiştir. Asıl türbesinin İstanbul’da olduğunu yazanlar da vardır." }
  ];
  basitIc(o, Sh, xzMalzeme, "icXz", W, [-2.7, 2.7, -2.7, 2.7, -0.3, 8], { spot: [-0.6, 1.4, 3.6], hedef: [0.1, -0.2, 0.4], guc: 15, isik: [["#f6f5f2", [-1.2, 0.4, 2.9], 4.5, 8], ["#f3f4f6", [1.0, -0.8, 3.2], 4, 8]], kam: [-1.4, 0.2, 1.8] }); o.icMerkez = P(0, 0);
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 6.5; }); takimla(Sh, "xz", o, R.koyu, R.koyu, 3930); const { r, T_: K } = o, { Y, pano, yanlar } = K, C = R.ic, I = (n) => Sh.b("icXz" + n), cub = (ad, p, q, k, c, n = 6) => cubuk(Sh, ad, p, q, k, c, n);
  const N = Array.from({ length: 6 }, (_, i) => { const f = (i * PI) / 3, s = Math.sin(f), c = Math.cos(f); return (u, h, d = 0) => W(s * (AP + d) + c * u, c * (AP + d) - s * u, h); }), acik = (i) => (i ? PE : KP);
  // Dışarıdan bakınca sağ = +a olmalı: i = 0'da (u,h) → (u, AP)

  function dis() {
    for (let i = 0; i < 6; i++) {
      const n = N[i], [u0, u1, h0, h1] = acik(i), pe = D4(u0, u1, h0, h1), tp = [[-0.2, 3.05], [0.2, 3.05], ...Array.from({ length: 11 }, (_, j) => { const f = (j / 10) * PI; return [Math.cos(f) * 0.2, 3.3 + Math.sin(f) * 0.2]; })];
      pano("xzYan", n, [[-S, -0.8], [S, -0.8], [S, KE], [T, KU], [-T, KU], [-S, KE]], 0, R.tas, (u, h) => [(u + S) / 3.56 + i * 0.31, (h - ILK) / (SON - ILK)], [pe, tp]); yanlar("xzTas", n, kapa(pe), 0, -(AP - IP), kar(R.tas, 0.85)); yanlar("xzTas", n, kapa(tp), 0, -(AP - IP) - 0.1, kar(R.tas, 0.7));
      const y = Y("Tas"); for (const [a, b, c, d] of [[u0 - 0.2, u0, h0 - 0.12, h1 + 0.2], [u1, u1 + 0.2, h0 - 0.12, h1 + 0.2], [u0, u1, h1, h1 + 0.2]]) kut(y, n, a, b, c, d, 0, 0.05, kar(R.tas, 1.04), 2); kut(y, n, u0 - 0.24, u1 + 0.24, h0 - 0.14, h0, 0, 0.09, kar(R.tas, 0.95), 2); kut(y, n, -S, S, -0.8, 0.0, 0, 0.07, kar(R.tas, 0.86), 2);
      if (i) { // Üç dilimli kemer: ince bir kabartma
        const m = (u0 + u1) / 2, z = h1 + 0.24, q = (u1 - u0) / 2 + 0.2, L = []; for (let j = 0; j <= 8; j++) { const f = PI * (1 - (j / 8) * 0.62); L.push([m - q * 0.5 + Math.cos(f) * q * 0.5, z + Math.sin(f) * q * 0.42]); } for (let j = 0; j <= 10; j++) { const f = PI * (0.86 - (j / 10) * 0.72); L.push([m + Math.cos(f) * q * 0.42, z + 0.24 + Math.sin(f) * q * 0.42]); } for (let j = 0; j <= 8; j++) { const f = PI * (0.62 - (j / 8) * 0.62); L.push([m + q * 0.5 + Math.cos(f) * q * 0.5, z + Math.sin(f) * q * 0.42]); } for (let j = 1; j < L.length; j++) cub("xzTas", n(...L[j - 1], 0.01), n(...L[j], 0.01), 0.035, kar(R.tas, 1.02), 6); }
      // Tepe penceresi: demir ızgara; alt pencere: lokmalı demir ve ahşap doğrama
      for (const u of [-0.08, 0.08]) cub("xzDuzB", n(u, 3.05, -0.3), n(u, 3.48, -0.3), 0.009, R.demir, 4); for (const h of [3.18, 3.33]) cub("xzDuzB", n(-0.2, h, -0.3), n(0.2, h, -0.3), 0.009, R.demir, 4);
      if (i) { for (let j = 1; j < 8; j++) { const u = u0 + ((u1 - u0) * j) / 8; cub("xzDuzB", n(u, h0, -0.2), n(u, h1, -0.2), 0.009, R.demir, 4); } for (let j = 1; j < 13; j++) { const h = h0 + ((h1 - h0) * j) / 13; cub("xzDuzB", n(u0, h, -0.2), n(u1, h, -0.2), 0.009, R.demir, 4); } }
      // Kesik köşe ve on iki kenarlı kuşak
      const M = N[(i + 1) % 6], k = n(S, KE), a = n(T, KU), b = M(-T, KU), a2 = n(T, HE), b2 = M(-T, HE); Y("Yan").dort(k, b, a, a, [0.5, 0, 0.72, 0.17, 0.28, 0.17, 0.28, 0.17], kar(R.tas, 1.02)); Y("Yan").dort(a, b, b2, a2, [0, 0.8, 0.46, 0.8, 0.46, 0.9, 0, 0.9], R.tas); Y("Yan").dort(n(-T, KU), a, a2, n(-T, HE), [0.5, 0.8, 0.96, 0.8, 0.96, 0.9, 0.5, 0.9], R.tas);
    }
    const ko = (q, i) => { const f = ((i + 0.5) * PI) / 6, e = q / Math.cos(PI / 12); return [Math.sin(f) * e, Math.cos(f) * e]; }, hal = (q0, z0, q1, z1, ad, c, U) => { for (let i = 0; i < 12; i++) { const A = ko(q0, i), B = ko(q0, i - 1), D = ko(q1, i - 1), E = ko(q1, i); Y(ad).dort(W(...B, z0), W(...A, z0), W(...A, z0).map((v, t) => W(...E, z1)[t]), W(...D, z1), U(i), c); } }, bs = (i) => [i, 0, i + 0.8, 0, i + 0.8, 0.06, i, 0.06];
    hal(AP, HE, AP + 0.14, HE + 0.08, "Tas", kar(R.tas, 0.7), bs); hal(AP + 0.14, HE + 0.08, AP + 0.18, HE + 0.24, "Tas", kar(R.tas, 1.0), bs); hal(AP + 0.18, HE + 0.24, AP + 0.05, HE + 0.28, "Tas", kar(R.tas, 1.1), bs); { const n = 8, z = (t) => HE + 0.28 + (HA - HE - 0.28) * t; for (let j = 0; j < n; j++) { const t = j / n, e = (j + 1) / n; hal((AP + 0.05) * (1 - t), z(t), Math.max(0.05, (AP + 0.05) * (1 - e)), z(e), "Kul", R.tas, (i) => [i * 0.37 - 0.21 * (1 - t), t * 1.36, i * 0.37 + 0.21 * (1 - t), t * 1.36, i * 0.37 + 0.21 * (1 - e), e * 1.36, i * 0.37 - 0.21 * (1 - e), e * 1.36]); } }
    Sh.torna("xzTas", P(0, 0), [[0.06, HA - 0.06], [0.16, HA + 0.04], [0.1, HA + 0.14], [0.17, HA + 0.28], [0.1, HA + 0.42], [0.02, HA + 0.62]].map(([q, h]) => [q, g + h]), 14, kar(R.tas, 0.85), 1, 1);
    for (let i = 0; i < 3; i++) kut(Y("Tas"), N[0], -0.95 + i * 0.03, 0.95 - i * 0.03, -0.8, 0.36 - (2 - i) * 0.23, 0, 1.0 - i * 0.3, kar(R.tas, 0.95 + 0.04 * i), 2);
  }
  function ici() {
    const ip = (ad, n, L, d, c, f, b) => pano("icXz" + ad, n, L, d, c, f, b), uS = (u, h) => [u / 3, h / 3], s0 = IP * Y6, HK = 3.75;
    for (let i = 0; i < 6; i++) { // iç yüz: içeriden bakanın sağı −u
      const n = N[i], q = (u, h, d = 0) => n(-u, h, -(AP - IP) - d), [u0, u1, h0, h1] = acik(i), pe = D4(-u1, -u0, h0, h1), tp = [[-0.2, 3.05], [0.2, 3.05], ...Array.from({ length: 11 }, (_, j) => { const f = (j / 10) * PI; return [Math.cos(f) * 0.2, 3.3 + Math.sin(f) * 0.2]; })], c = kar(C.siva, [1, 0.95, 1.02, 0.98, 1.02, 0.95][i]);
      ip("Siva", q, D4(-s0, s0, 0, HK), 0, c, (u, h) => [u / 3 + i * 0.37, h / 3], [D4(-u1 - 0.24, -u0 + 0.24, 0, h1 + 0.34), tp]); ip("Tas", q, D4(-u1 - 0.24, -u0 + 0.24, 0, h1 + 0.34), 0.012, C.tas, (u, h) => [u / 1.4 + i * 0.3, h / 1.4], [pe]); yanlar("icXzTas", q, kapa(pe), 0.012, -(AP - IP), kar(C.tas, 0.85)); yanlar("icXzSiva", q, kapa(tp), 0, -(AP - IP) - 0.05, kar(C.siva, 1.15));
      const w = kar(C.cer, 1), y = I("Ah"), cr = (a, b, e, d, z0 = -0.36, z1 = -0.28, k = w) => kut(y, q, a, b, e, d, z0, z1, k, 0.8); cr(-u1, -u1 + 0.07, h0, h1); cr(-u0 - 0.07, -u0, h0, h1); cr(-u1, -u0, h1 - 0.08, h1); cr(-u1, -u0, h0, h0 + 0.05);
      if (i) { cr(-0.035, 0.035, h0, h1); cr(-u1, -u0, h0 + 1.28, h0 + 1.36); for (const [a, b] of [[-u1 + 0.07, -0.035], [0.035, -u0 - 0.07]]) for (const [e, d] of [[h0 + 0.05, h0 + 1.28], [h0 + 1.36, h1 - 0.08]]) { cr(a, a + 0.05, e, d, -0.34, -0.26); cr(b - 0.05, b, e, d, -0.34, -0.26); cr(a, b, e, e + 0.05, -0.34, -0.26); cr(a, b, d - 0.05, d, -0.34, -0.26); } for (let j = 1; j < 8; j++) { const u = -u1 + ((u1 - u0) * j) / 8; cub("icXzDuz", q(u, h0, -0.46), q(u, h1, -0.46), 0.009, C.demir, 4); } for (let j = 1; j < 13; j++) { const h = h0 + ((h1 - h0) * j) / 13; cub("icXzDuz", q(-u1, h, -0.46), q(-u0, h, -0.46), 0.009, C.demir, 4); } }
      else { // İçeri açılan ahşap kanat, solda
        const L = 0.92, z0 = -0.28, f = 1.42, D = (u, h, d = 0) => q(-u1 + 0.07 + Math.cos(f) * u - Math.sin(f) * d, h, z0 + Math.sin(f) * u + Math.cos(f) * d), k = kar(C.kap, 1); kut(y, D, 0, L, h0 + 0.03, h1 - 0.06, -0.05, 0, k, 0.8); for (const [a, b, e, d] of [[0, 0.12, 0, 1.8], [L - 0.12, L, 0, 1.8], [0, L, 0, 0.14], [0, L, 0.78, 0.9], [0, L, 1.66, 1.8]]) for (const s of [0, 1]) kut(y, D, a, b, h0 + 0.03 + e, Math.min(h1 - 0.06, h0 + 0.03 + d), s ? 0 : -0.065, s ? 0.015 : -0.05, kar(k, 1.25), 0.8); kut(I("Duz"), D, L - 0.004, L + 0.004, 1.15, 1.5, -0.04, -0.01, C.pirinc); cub("icXzDuz", D(L - 0.06, 1.38, 0.015), D(L - 0.06, 1.38, 0.07), 0.01, C.demir); cub("icXzDuz", D(L - 0.06, 1.38, 0.07), D(L - 0.18, 1.38, 0.07), 0.01, C.demir); kut(I("Tas"), q, -0.75, 0.75, 0, 0.21, 0.01, 0.34, kar(C.tas, 0.9), 1.4); }
      // Köşelerde kubbeye geçiş: düz üçgenler
      const n2 = N[(i + 1) % 6], m = 8, R0 = IP; for (let j = 0; j < m; j++) { const a0 = (i * PI) / 3 + (j / m) * (PI / 3), a1 = (i * PI) / 3 + ((j + 1) / m) * (PI / 3), al = (f) => { const e = ((f / (PI / 3)) % 1) * (PI / 3), z = Math.min(e, PI / 3 - e); return IP / Math.cos(z); }, V = (f, e, h) => W(Math.sin(f) * e, Math.cos(f) * e, h); I("Siva").dort(V(a1, al(a1), HK), V(a0, al(a0), HK), V(a0, R0, HK + 0.42), V(a1, R0, HK + 0.42), [j / 8, 0, (j + 1) / 8, 0, (j + 1) / 8, 0.15, j / 8, 0.15], kar(C.kub, 0.97)); void n2; }
    }
    { const n = 48, m = 14; ag(I("Siva"), (i, j) => { const f = (i / n) * 2 * PI, t = (j / m) * (PI / 2); return W(Math.sin(f) * Math.cos(t) * IP, Math.cos(f) * Math.cos(t) * IP, HK + 0.42 + Math.sin(t) * 2.05); }, n, m, (i, j) => kar(C.kub, 1 - 0.1 * (j / m)), (i, j) => [(i / n) * 5, (j / m) * 1.3]); }
    { const L = Array.from({ length: 6 }, (_, i) => { const f = ((i + 0.5) * PI) / 3, e = IP / Math.cos(PI / 6) + 0.01; return [Math.sin(f) * e, Math.cos(f) * e]; }), y = I("Zem"), n = 10; for (let i = 0; i < 6; i++) { const A = L[i], B = L[(i + 1) % 6]; for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n, p = (q, t) => [q[0] * t, q[1] * t], e = [p(A, a), p(B, a), p(B, b), p(A, b)]; y.dort(...e.map((v) => W(...v, 0)), e.flatMap(([u, v]) => [u / 2.6 + 0.4, v / 2.6 + 0.3]), C.zem); } } }
  }
  // Zemindeki yosunlar, kapı üstünde dökülen sıva
  function iz() {
    const top = (F, m, k, u0, h0, ru, rh, z) => { const L = Array.from({ length: m }, (_, i) => { const f = (i / m) * 2 * PI, e = 0.65 + r() * 0.5; return [u0 + Math.cos(f) * ru * e, h0 + Math.sin(f) * rh * e]; }), y = I("Duz"); for (let i = 0; i < m; i++) { const A = L[i], B = L[(i + 1) % m], c = F(u0, h0, z); y.dort(c, F(...A, z), F(...B, z), F(...B, z), uv, k); } };
    const Fz = (u, v, z) => G(u, v, z); for (const [u, v, s, n] of [[-0.95, 0.35, 0.09, 260], [-0.8, 0.62, 0.06, 140], [-0.72, 1.12, 0.1, 520], [-0.5, 1.32, 0.07, 220]]) for (let i = 0; i < n; i++) { const q = 0.003 + r() * r() * 0.014; top(Fz, 5, C.yos[(r() * 3) | 0], u + (r() + r() + r() - 1.5) * s * 1.3, v + (r() + r() + r() - 1.5) * s * 1.6, q, q, 0.004 + i * 0.00001); }
    const n = N[0], q = (u, h, d) => n(-u, h, -(AP - IP) - d); top(q, 15, kar(C.siva, 0.72), -0.3, 2.94, 0.36, 0.13, 0.006); top(q, 15, C.dok, -0.3, 2.95, 0.33, 0.11, 0.008); for (let i = 0; i < 26; i++) top(q, 6, r() < 0.5 ? C.dokA : kar(C.dok, 0.8), -0.3 + (r() - 0.5) * 0.42, 2.95 + (r() - 0.5) * 0.12, 0.02 + r() * 0.05, 0.012 + r() * 0.025, 0.01 + i * 0.0001);
    for (const [L] of [[[[-0.62, 2.9], [-0.7, 2.88], [-0.78, 2.92], [-0.86, 2.86], [-0.94, 2.9], [-1.05, 2.84], [-1.12, 2.7], [-1.1, 2.62]]], [[[0.0, 2.93], [0.12, 2.96], [0.26, 2.9], [0.4, 2.94], [0.56, 2.9], [0.7, 2.97]]]]) for (let i = 1; i < L.length; i++) cub("icXzDuz", q(...L[i - 1], 0.003), q(...L[i], 0.003), 0.005, C.dok, 4);
  }
  function sanduka() {
    // Kademeler: [yarım en, yarım boy, yükseklik]
    const E = [[0.47, 1.1, 0], [0.47, 1.1, 0.225], [0.485, 1.115, 0.235], [0.485, 1.115, 0.28], [0.46, 1.09, 0.285], [0.395, 1.015, 0.455], [0.41, 1.03, 0.465], [0.41, 1.03, 0.515], [0.36, 0.985, 0.525], [0.36, 0.985, 1.045], [0.38, 1.02, 1.06], [0.38, 1.02, 1.115], [0.365, 1.005, 1.13]], c = C.oy, cz = C.ah;
    const ko = ([w, l, h]) => [[-w, l, h], [w, l, h], [w, -l, h], [-w, -l, h]], yz = (ad, A, B, f, k) => { const a = ko(A), b = ko(B); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, L = (i % 2 ? A[1] : A[0]) * 2; I(typeof ad === "function" ? ad(i) : ad).dort(G(...a[i]), G(...a[j]), G(...b[j]), G(...b[i]), f(L), kar(k, i % 2 ? 0.94 : 1)); } }, tk = () => uv, bd = (e) => (L) => [0, 0, Math.round(L / e) || 1, 0, Math.round(L / e) || 1, 1, 0, 1], dz = (L) => [0, 0, L, 0, L, 0.08, 0, 0.08];
    yz("B1", E[0], E[1], bd(1.1), c); for (const [i, j, k] of [[1, 2, 0.7], [2, 3, 1.1], [3, 4, 1.4], [5, 6, 0.7], [6, 7, 1.1], [7, 8, 1.4], [9, 10, 0.6], [10, 11, 1.1], [11, 12, 1.5]]) yz("Ah", E[i], E[j], dz, kar(cz, k)); yz("B2", E[4], E[5], bd(1.0), c); yz((i) => (i % 2 ? "GY" : "GU"), E[8], E[9], tk, c);
    // Diş dizileri: aşağı bakan küçük piramitler
    for (const [w, l, h, b, n] of [[0.487, 1.117, 0.273, 0.05, 13], [0.412, 1.032, 0.508, 0.05, 12], [0.382, 1.022, 1.108, 0.05, 11]]) { const Q = ko([w, l, h]); for (let i = 0; i < 4; i++) { const A = Q[i], B = Q[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nn = [t[1] * -1, t[0]], m = Math.round(i % 2 ? (n * L) / (2 * w) : n), s = L / m, on = i === 0 ? [0, 1] : i === 1 ? [1, 0] : i === 2 ? [0, -1] : [-1, 0], V = (u, z, d) => G(A[0] + t[0] * u + on[0] * d, A[1] + t[1] * u + on[1] * d, h - z); void nn; for (let j = 0; j < m; j++) { const u = j * s, p = V(u + 0.06 * s, 0, 0), q = V(u + 0.94 * s, 0, 0), a = V(u + s / 2, b, 0), z = V(u + s / 2, b * 0.35, 0.016), y = I("Duz"); y.dort(p, a, z, z, uv, C.disA); y.dort(a, q, z, z, uv, C.ahA); y.dort(q, p, z, z, uv, C.dis); } } }
    // Kırma kapak: baş ucu dik, ayak ucu eğimli
    const [w, l, h] = [0.365, 1.005, 1.13], hr = 1.47, e = 0.37, A = [-w, l, h], B = [w, l, h], D = [w, -l, h], F = [-w, -l, h], r0 = [0, l - e, hr], r1 = [0, -l, hr], x0 = e / (2 * l); I("KU").dort(G(...A), G(...B), G(...r0), G(...r0), [0, 0, 1, 0, 0.5, 1, 0.5, 1], c); I("KY").dort(G(...F), G(...A), G(...r0), G(...r1), [0, 0, 1, 0, 1 - x0, 1, 0, 1], c); I("KY").dort(G(...B), G(...D), G(...r1), G(...r0), [0, 0, 1, 0, 1, 1, x0, 1], kar(c, 0.9)); I("Ah").dort(G(...D), G(...F), G(...r1), G(...r1), [0, 0, 1, 0, 0.5, 1, 0.5, 1], cz);
    const ct = (p, q, k = 0.02) => cub("icXzAh", G(...p), G(...q), k, kar(cz, 1.15), 6); ct(r0, r1, 0.022); ct(A, r0, 0.022); ct(B, r0, 0.022); for (const [p, q] of [[A, B], [B, D], [D, F], [F, A]]) ct(p, q, 0.016); for (const [u, v] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) cub("icXzAh", G(u * 0.357, v * 0.982, 0.525), G(u * 0.357, v * 0.982, 1.045), 0.022, kar(cz, 1.1), 8);
    // Baş tahtası ve topuz
    const by = -l - 0.05, n = 26, L = [[-0.17, 1.06], [0.17, 1.06], ...Array.from({ length: n + 1 }, (_, i) => { const f = -0.75 + (i / n) * (PI + 1.5); return [Math.cos(f) * 0.225, 1.46 + Math.sin(f) * 0.225]; })], M = (u, z, d = 0) => G(u, by + d, z), M2 = (u, z, d = 0) => G(-u, by - d, z), uw = (u, z) => [z / 1.2, u / 1.2]; pano("icXzAh", M, L, 0.045, kar(cz, 0.95), uw); pano("icXzAh", M2, L, 0.045, kar(cz, 0.85), uw); yanlar("icXzAh", M, kapa(L), 0.045, -0.045, kar(cz, 1.1));
    const [pa, pb] = J(0, by); Sh.torna("icXzAh", P(pa, pb), [[0.05, 1.66], [0.075, 1.68], [0.075, 1.7], [0.055, 1.715], [0.08, 1.73], [0.12, 1.755], [0.142, 1.8], [0.147, 1.85], [0.135, 1.91], [0.105, 1.96], [0.06, 1.995], [0.045, 2.0], [0.055, 2.012], [0.055, 2.025], [0.045, 2.035], [0.06, 2.045], [0.09, 2.075], [0.1, 2.12], [0.092, 2.17], [0.06, 2.22], [0.025, 2.255], [0.002, 2.275]].map(([q, z]) => [q, g + z]), 28, kar(cz, 0.95), 2, 1);
    // Topuzdaki yazı: fotoğrafın çekildiği yana dönük
    { const m = 10, k = 6, f0 = -0.35, rz = (z) => { const T0 = [[1.755, 0.12], [1.8, 0.142], [1.85, 0.147], [1.91, 0.135], [1.96, 0.105]]; for (let i = 1; i < T0.length; i++) if (z <= T0[i][0]) { const [a, b] = [T0[i - 1], T0[i]], t = (z - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; } return 0.105; }; ag(I("Yazi"), (i, j) => { const f = f0 + (i / m - 0.5) * 1.7, z = 1.765 + (j / k) * 0.175, q = rz(z) + 0.003; return G(Math.sin(f) * q, by + Math.cos(f) * q, z); }, m, k, () => kar(C.oy, 0.85), (i, j) => [i / m, j / k]); }
  }
  function cevre() {
    const e = 14, n = 50; ag(Y("Cim"), (i, j) => { const a = e - (2 * e * i) / n, b = -e + (2 * e * j) / n; return W(a, b, Zd(a, b)); }, n, n, (i, j) => { const q = 0.9 + 0.1 * Math.sin(i * 0.8 + j * 0.5); return [q, q, q]; }, (i, j) => [(e - (2 * e * i) / n) / 2.8, (-e + (2 * e * j) / n) / 2.8]);
    otlar(K, W, Zd, r, cep ? 4000 : 20000, (q) => { const f = q() * 6.28, l = 13 * Math.sqrt(q()), a = Math.cos(f) * l, b = Math.sin(f) * l; return alti(a, b) < AP + 0.1 || (Math.abs(a) < 1.1 && b > 0 && b < 4.2) ? null : [a, b, 0.05 + 0.2 * q() * q()]; }, R.ot);
  }
  o.yap = () => { dis(); ici(); iz(); sanduka(); cevre(); bosalt(Sh, o, [[-12, 12, -12, 12]]); };
  return o;
}
