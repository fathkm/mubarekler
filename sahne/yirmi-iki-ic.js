// Yirmi İki Sultanlar Türbesi, iç mekân: fıstık yeşili sıva, köşe ayakları ve sivri kemerler, dilimli kemer içinde mihrap, dört sıra hâlinde yirmi iki sanduka (doğudan batıya 4, 6, 7, 5).
// Dayanak: Canercangul'un kapıdan çektiği iç fotoğraf (2024, CC BY-SA 4.0) ve H. Acun, Belleten. Türk üçgenleri, etek çiçekleri ve kubbe yazılı tariften; ölçüleri ve rengi tahmindir.
import { gunlu, yerLeke } from "./bulut-c-ic.js";
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { icKubbe, kemerN } from "./bursa-ortak.js";
import { duzM, ag } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { yiMalzeme, A, R, AZ0 } from "./yirmi-iki-doku.js";
import { PENC, ALT, UST, KAPI } from "./yirmi-iki.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), UV0 = [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05];

export function yiIc(S, o) {
  const P0 = o.g + A.F0, C = o.C, r = rasgele(2222), cep = !!S.cep, e8 = A.IC * Math.tan(PI / 8), w = (a, b, h) => [...o.P(a, b), P0 + h], T = takim(S, "ic", { r, L: [B], dz: B }), { pano, yanlar, kutu, Y } = T, z0 = -A.F0, KY = 4.75, KR = 4.95, SV = R.siva;
  const IM = (k) => { const M = duzM(C, AZ0 + (k * PI) / 4, A.IC, P0); return (u, h, d = 0) => M(-u, h, -d); }, uvK = (x0, x1, y0, y1) => (u, h) => [(u - x0) / (x1 - x0), (h - y0) / (y1 - y0)], KD = -0.24, KW = 1.52, KS = 2.35, KH = 1.7;
  { const e = A.IC / Math.cos(PI / 8) + 0.6, L = Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4; return [e * Math.sin(t), e * Math.cos(t)]; }); for (let i = 0; i < 8; i++) { const p = L[i], q = L[(i + 1) % 8], u = (v) => [v[0] / 1.1, v[1] / 1.1]; Y("Hali").dort(w(0, 0, 0.004), w(...p, 0.004), w(...q, 0.004), w(...q, 0.004), [...u([0, 0]), ...u(p), ...u(q), ...u(q)], B); } }
  for (let k = 0; k < 8; k++) {
    const M = IM(k), N = (u, h, d = 0) => M(u, h, d + KD), pn = PENC.includes(k), kem = [[-KW, 0], [-KW, KS], ...kemerN(KW, KH, KS, 28), [KW, KS], [KW, 0]];
    // mihrap yüzünde dilimli kemer
    const dil = () => { const L = [[-1.36, 0], [-1.36, 1.95]], m = 18, W1 = 1.36, H1 = 1.85, f = (t) => [-W1 * Math.cos(t * PI) * 1.0, 1.95 + H1 * Math.sin(t * PI) ** 0.86]; for (let i = 0; i < m; i++) { const a = f(i / m), b = f((i + 1) / m), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); for (let j = 0; j <= 6; j++) { const q = j / 6, s = 0.32 * l * Math.sin(q * PI) ** 0.8; L.push([a[0] + dx * q - (dy / l) * s, a[1] + dy * q + (dx / l) * s]); } } L.push([W1, 1.95], [W1, 0]); return L; }, OY = k === 4 ? dil() : kem, D = k === 4 ? -0.13 : KD, G = (u, h, d = 0) => M(u, h, d + D), kp = [[-KAPI.w, 0], [-KAPI.w, KAPI.h + z0], [KAPI.w, KAPI.h + z0], [KAPI.w, 0]];
    pano("icSiva", M, [[-e8, 0], ...OY, [e8, 0], [e8, KY], [-e8, KY]], 0, kar(SV, 0.97 + (k % 2) * 0.03)); yanlar("icSiva", M, OY, 0, D, kar(SV, 0.82));
    const W1 = ALT.w + 0.06, a0 = ALT.h0 + z0 - 0.05, a1 = ALT.h1 + z0 + 0.05, U1 = UST.w + 0.05, u0 = UST.h0 + z0 - 0.05, ap = [[-W1, a0], [W1, a0], [W1, a1], [-W1, a1]], up = [[-U1, u0], [U1, u0], ...kemerN(U1, UST.H + 0.05, UST.y + z0, 14).reverse()], delik = pn ? [ap, up] : []; const LK = k === 4 ? 1.62 : 1.55;
    if (k === 0) pano("icSiva", G, [[-LK, 0], ...kp, [LK, 0], [LK, 4.12], [-LK, 4.12]], 0, kar(SV, 0.94)); else if (k !== 4) pano("icSiva", G, [[-LK, 0], [LK, 0], [LK, 4.12], [-LK, 4.12]], 0, kar(SV, 0.94), undefined, delik); else { mihrap(G); }
    if (pn) { // derin, içe doğru açılan pencereler
      const d1 = -0.72; yanlar("icSiva", G, [...ap, ap[0]], 0, d1, renk("#dfe0cf")); pano("icGun", G, ap, d1 - 0.02, B); const c = renk("#2a9d80"); for (const s of [-1, 1]) kutu("icBoya", G, s * (W1 - 0.035), a0, 0.07, a1 - a0, d1, d1 + 0.07, c); for (const h of [a0, a1 - 0.07]) kutu("icBoya", G, 0, h, 2 * W1, 0.07, d1, d1 + 0.07, c); kutu("icBoya", G, 0, a0, 0.05, a1 - a0, d1, d1 + 0.05, c); for (const q of [0.34, 0.67]) kutu("icBoya", G, 0, a0 + (a1 - a0) * q - 0.015, 2 * W1, 0.03, d1, d1 + 0.045, c);
      yanlar("icSiva", G, [...up, up[0]], 0, -0.62, renk("#e2e3d6")); pano("icRevzen", G, up, -0.6, B, uvK(-U1, U1, u0, UST.y + z0 + UST.H + 0.06)); }
  }
  /* ---- Mihrap: silmeli dikdörtgen çerçeve, sivri kemerli yarım yuvarlak niş ---- */
  function mihrap(G) {
    const nw = 0.35, y = 1.72, H = 0.5, L = [[-nw, 0], [-nw, y], ...kemerN(nw, H, y, 24), [nw, y], [nw, 0]]; pano("icSiva", G, [[-1.62, 0], ...L, [1.62, 0], [1.62, 4.05], [-1.62, 4.05]], 0, kar(SV, 0.96)); const n = 20; // yarım silindir ve üstte sivrilen yarım koni
    ag(Y("Siva"), (i, j) => { const f = (PI * i) / n; return G(-nw * Math.cos(f), j * 0.375, -0.34 * Math.sin(f)); }, n, 4, kar(SV, 0.98)); ag(Y("Siva"), (i, j) => { const f = (PI * i) / n, q = j / 10, k = 1 - 0.8 * q ** 1.5, u = -nw * 0.93 * k * Math.cos(f), h = 1.5 + 0.66 * q; return G(u, h, -0.33 * k * Math.sin(f)); }, n, 10, (i, j) => kar(SV, 0.86 + 0.012 * j)); pano("icSiva", G, [[-nw, 1.5], [nw, 1.5], [nw, y], ...kemerN(nw, H, y, 24).reverse(), [-nw, y]], -0.03, kar(SV, 0.92), undefined, [[[-nw * 0.93, 1.5], ...Array.from({ length: 11 }, (_, i) => { const q = i / 10, k = 1 - 0.8 * q ** 1.5; return [-nw * 0.93 * k, 1.5001 + 0.66 * q]; }), ...Array.from({ length: 11 }, (_, i) => { const q = 1 - i / 10, k = 1 - 0.8 * q ** 1.5; return [nw * 0.93 * k, 1.5 + 0.66 * q]; })]]); yanlar("icSiva", G, L, 0, -0.035, kar(SV, 0.75));
    for (const [x, h, e] of [[0.5, 2.52, 0.03], [0.44, 2.45, 0.022]]) for (const [u, y0, en, b] of [[-x, 0, e, h], [x, 0, e, h], [0, h - e, 2 * x, e]]) kutu("icSiva", G, u, y0, en, b, 0, 0.036, kar(SV, 1.12)); for (let i = 1; i <= 24; i++) { const K = kemerN(nw + 0.03, H + 0.03, y, 24); cubuk(S, "icSiva", G(...K[i - 1], 0.004), G(...K[i], 0.006), 0.018, kar(SV, 1.12), 5); }
    kutu("icBoya", G, 0.02, 2.8, 0.84, 0.4, 0, 0.018, renk("#2a2a26")); pano("icAyet", G, [[-0.395, 2.805], [0.435, 2.805], [0.435, 3.195], [-0.395, 3.195]], 0.021, B, uvK(-0.395, 0.435, 2.805, 3.195)); pano("icKagit", G, [[-1.06, 1.05], [-0.72, 1.05], [-0.72, 1.55], [-1.06, 1.55]], 0.02, B, uvK(-1.06, -0.72, 1.05, 1.55));
    for (const [x, h, q] of [[-0.62, 0.42, 0.17], [-0.9, 0.3, 0.1], [0.75, 0.46, 0.13], [1.05, 0.36, 0.17], [0.42, 0.25, 0.06], [-1.18, 0.5, 0.08]]) pano("icTas", G, Array.from({ length: 14 }, (_, i) => { const f = (i / 14) * 2 * PI, e = q * (0.6 + r() * 0.6); return [x + e * 1.2 * Math.cos(f), h + e * 0.8 * Math.sin(f)]; }), 0.003, renk("#a89c92"));
  }
  { const G = (u, h, d = 0) => IM(2)(u, h, d + KD); kutu("icBoya", G, 1.0, 1.75, 0.72, 1.08, 0, 0.03, renk("#3a1613")); pano("icLevha", G, [[0.645, 1.755], [1.355, 1.755], [1.355, 2.825], [0.645, 2.825]], 0.033, B, uvK(0.645, 1.355, 1.755, 2.825)); }
  /* ---- Türk üçgenleri, çiçekli etek, kubbe ---- */
  { const N = 32, H1 = 0.85, alt = (i) => { const f = (i / N) * 2 * PI, v = (((f + PI / 8) % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8, q = A.IC / Math.cos(v); return w(-q * Math.sin(f), q * Math.cos(f), KY); }, ust = (i) => { const f = (i / N) * 2 * PI; return w(-KR * Math.sin(f), KR * Math.cos(f), KY + H1); }, ic = (p, q, t, k) => { const m = [0, 1, 2].map((j) => (p[j] + q[j] + t[j]) / 3), c = w(0, 0, KY + 0.4), d = Math.hypot(c[0] - m[0], c[1] - m[1]), n = [m[0] + ((c[0] - m[0]) / d) * k, m[1] + ((c[1] - m[1]) / d) * k, m[2]]; for (const [a, b, z] of [[p, q, 0.9], [q, t, 1.0], [t, p, 0.95]]) Y("Siva").dort(a, b, n, n, UV0, kar(SV, z)); };
    for (let i = 0; i < N; i++) { ic(alt(i), alt(i + 1), ust(i + 0.5), 0.1); ic(ust(i + 0.5), ust(i + 1.5), alt(i + 1), -0.04); } const n2 = 96, h0 = KY + H1; for (const [y0, y1, q0, q1, ad] of [[h0 - 0.02, h0 + 0.05, KR - 0.06, KR - 0.06, "Siva"], [h0 + 0.05, h0 + 0.42, KR - 0.02, KR - 0.05, "Cicek"], [h0 + 0.42, h0 + 0.48, KR - 0.1, KR - 0.1, "Siva"]]) ag(Y(ad), (i, j) => { const f = (i / n2) * 2 * PI, q = j ? q1 : q0; return w(-q * Math.sin(f), q * Math.cos(f), j ? y1 : y0); }, n2, 1, ad === "Cicek" ? B : kar(SV, 1.1), (i, j) => [(i / n2) * 10, j]); icKubbe(S, "icSiva", C, P0 + h0 + 0.44, KR - 0.04, 3.1, renk("#b9c97a")); }
  /* ---- Yirmi iki sanduka ---- */
  // a merkezi, sayı, ilk ve son sıranın b'si, kavuklu olanlar
  const SIRA = [[-3.62, [1.85, 0.68, -0.5, -1.68], [0, 1]], [-1.52, [3.05, 1.86, 0.68, -0.5, -1.68, -2.86], [0, 1, 2, 3, 4, 5]], [1.42, [3.3, 2.24, 1.18, 0.12, -0.94, -2.0, -3.06], []], [3.62, [2.1, 1.05, 0, -1.05, -2.1], []]];
  const ORTU = [["Yesil", "", "", "Yesil"], ["Krem", "Bordo", "", "Yesil", "Yesil", ""], ["Mavi", "Yesil", "Yesil", "Duz", "Yesil", "Duz", "Duz"], ["", "Yesil", "Duz", "Yesil", "Duz"]];
  SIRA.forEach(([a, L, kv], s) => L.forEach((b, i) => { sanduka(a + (r() - 0.5) * 0.05, b, kv.includes(i), ORTU[s][i], s * 7 + i); o.eng.push([a - 0.95, a + 0.95, b - 0.42, b + 0.42]); }));
  function sanduka(a, b, kavuk, ort, no) {
    const L = 0.8, w0 = 0.29, h0 = 0.32, hy = 0.66, ht = 0.95, V = (x, y, h) => w(a + x, b + y, h), kk = (x0, x1, y0, y1, z, t2, c) => { const Yk = Y("Tas"), p = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; for (let i = 0; i < 4; i++) { const q = p[i], u = p[(i + 1) % 4]; Yk.dort(V(...q, z), V(...u, z), V(...u, t2), V(...q, t2), [0, 0, 0.4, 0, 0.4, 0.08, 0, 0.08], kar(c, 0.88)); } Yk.dort(V(x0, y0, t2), V(x1, y0, t2), V(x1, y1, t2), V(x0, y1, t2), [0, 0, 0.4, 0, 0.4, 0.2, 0, 0.2], c); };
    kk(-0.92, 0.92, -0.39, 0.39, 0, h0, kar(R.kaide, 0.92 + r() * 0.16)); const K = [[-w0, h0], [-w0 * 0.98, hy], [0, ht], [w0 * 0.98, hy], [w0, h0]], c = kar(R.yesil, 0.92 + r() * 0.14);
    for (let i = 1; i < 5; i++) Y("Boya").dort(V(-L, ...K[i - 1]), V(L, ...K[i - 1]), V(L, ...K[i]), V(-L, ...K[i]), UV0, kar(c, i === 2 || i === 3 ? 1.05 : 0.95)); for (const x of [-L, L]) { Y("Boya").dort(V(x, ...K[0]), V(x, ...K[4]), V(x, ...K[3]), V(x, ...K[1]), UV0, c); Y("Boya").dort(V(x, ...K[1]), V(x, ...K[3]), V(x, ...K[2]), V(x, ...K[2]), UV0, c); }
    if (kavuk) { const p = V(L - 0.16, 0, 0), y = p[2] + ht - 0.06, n = cep ? 36 : 72; S.torna("icTas", [p[0], p[1]], [[0.085, y], [0.075, y + 0.06], [0.06, y + 0.12], [0.075, y + 0.16]], 14, R.kavuk); const KP = [[0.055, 0.12], [0.125, 0.135], [0.17, 0.185], [0.187, 0.255], [0.176, 0.325], [0.135, 0.38], [0.075, 0.402], [0.04, 0.405], [0.034, 0.425], [0.002, 0.435]]; ag(Y("Tas"), (i, j) => { const f = (i / n) * 2 * PI, q = KP[j][0] * (1 + (j > 0 && j < 7 ? 0.09 * (Math.abs(Math.cos(f * 6)) ** 0.6 - 0.6) : 0)); return [p[0] + q * Math.cos(f), p[1] + q * Math.sin(f), y + KP[j][1]]; }, n, KP.length - 1, (i, j) => kar(R.kavuk, 0.62 + 0.42 * Math.abs(Math.cos((i / n) * 12 * PI)) ** 0.6)); }
    if (ort) ortu(V, L, w0, hy, ht, kavuk, ort, no);
  }
  // Örtü: sırttan iki yana dökülen kumaş; yazı kuzeyden bakınca düz okunur
  function ortu(V, L, w0, hy, ht, kavuk, ad, no) {
    const kisa = ad === "Bordo", tam = !kavuk, x0 = kisa ? -L + 0.12 : -L - 0.04, x1 = kisa ? L - 0.5 : tam ? L + 0.04 : L - 0.34, e = 0.014, alt = kisa ? 0.62 : ad === "Yesil" || ad === "Duz" ? 0.2 + 0.05 * Math.sin(no * 2.3) : 0.44, KS2 = [[w0 + 0.05, alt], [w0 + 0.045, (alt + hy) / 2], [w0 + 0.03, hy - 0.05], [w0 + 0.012, hy + 0.03], [w0 * 0.5, (hy + ht) / 2 + e + 0.012], [0, ht + e + 0.006]], U = [0]; for (let i = 1; i < 6; i++) U.push(U[i - 1] + Math.hypot(KS2[i][0] - KS2[i - 1][0], KS2[i][1] - KS2[i - 1][1])); const n = cep ? 16 : 40, kv = (x, j, s) => (j < 3 ? (0.022 - j * 0.007) * Math.sin(x * 19 + no * 1.7 + s) * (0.6 + 0.4 * Math.sin(x * 7 + no)) : 0), mat = ad === "Duz" ? "Boya" : ad, r0 = ad === "Duz" ? renk("#0f6656") : B;
    const yz = (s) => ag(Y(mat), (i, j) => { const x = x0 + ((x1 - x0) * i) / n, [y, h] = KS2[j]; return V(x, s * (y + Math.max(-0.01, kv(x, j, s))), h - (j === 0 ? 0.015 * Math.sin(x * 11 + no) : 0)); }, n, 5, (i, j) => kar(r0, 0.86 + 0.16 * Math.sin((x0 + ((x1 - x0) * i) / n) * 19 + no * 1.7 + s) * (j < 3 ? 1 : 0.35)), (i, j) => [s > 0 ? i / n : 1 - i / n, U[j] / U[5]]);
    for (const s of [1, -1]) { yz(s); if (ad === "Mavi") { const xm = (x0 + x1) / 2; for (let i = 0; i < 1; i++) ag(Y("Yesil"), (a, j) => { const x = xm + ((x1 - xm) * a) / 14, [y, h] = KS2[j]; return V(x, s * (y + 0.008 + Math.max(-0.01, kv(x, j, s))), h + 0.006); }, 14, 5, renk("#d8fff0"), (a, j) => [0.05 + (a / 14) * 0.45, U[j] / U[5]]); } ag(Y("Boya"), (i, j) => { const x = x0 + ((x1 - x0) * i) / n, [y] = KS2[0]; return V(x, s * (y + Math.max(-0.01, kv(x, 0, s)) + 0.002), alt - j * 0.035 + 0.01); }, n, 1, (i) => (i % 2 ? renk("#b98f3a") : renk("#dcbb5e"))); }
    // baş ve ayak ucunda sarkan kısım
    if (!kisa) for (const [x, d] of tam ? [[x0, -1], [x1, 1]] : [[x0, -1]]) ag(Y("Boya"), (i, j) => { const q = -1 + i / 6, y = q * (w0 + 0.045), ust = ht + 0.018 - (ht - hy) * Math.abs(q) * 1.0, h = alt + (ust - alt) * (j / 4); return V(x + d * (0.012 + 0.02 * Math.sin(i * 1.6 + no) * (1 - j / 4)), y, h); }, 12, 4, (i) => kar(ad === "Krem" ? renk("#cbb6aa") : ad === "Mavi" ? renk("#5a6aa2") : renk("#0f6656"), 0.8 + 0.2 * Math.sin(i * 1.6 + no)));
  }
}

/* ================= Işık ================= */
export function yiCanli(o, S, Kk, sahne) {
  const M = yiMalzeme(S.cep), g = o.g + A.F0, w = (a, b, h) => { const q = o.P(a, b); return [q[0], g + h, -q[1]]; }, isik = new THREE.SpotLight("#fff3da", 0, 18, 1.3, 0.85, 1.0), dolgu = new THREE.PointLight("#eef4ff", 0, 16, 1.0), yan = new THREE.PointLight("#fff4de", 0, 14, 1.1);
  isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.3; isik.shadow.camera.far = 11; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.03; isik.shadow.radius = 5; isik.position.set(...w(0.8, 2.6, 5.6)); isik.target.position.set(...w(-0.4, -0.9, 0)); dolgu.position.set(...w(0, 3.2, 2.6)); yan.position.set(...w(-0.1, -1.4, 3.2)); Kk.add(isik, isik.target, dolgu, yan); isik.target.updateMatrixWorld();
  return gunlu({
    isik, dolgu,
    icerde(x, y, h) { if (h < g - 0.4 || h > g + 9) return false; const [a, b] = o.ab(x, y); return o.uzak(a, b) < A.IC + 0.02 || (Math.abs(a) < KAPI.w && b > 0 && b < A.IC + 0.4); },
    zaman(z) { const n = z.gece > 0.7, e = n ? 0.03 : z.gece > 0.1 ? 0.4 : 1; isik.userData.g = n ? 9 : 7; dolgu.userData.g = 1.6; yan.userData.g = 2; M.icGun.emissiveIntensity = 1.05 * e; M.icRevzen.emissiveIntensity = 0.85 * e; },
    yak(a) { for (const l of [isik, dolgu, yan]) l.intensity = a ? l.userData.g ?? 6 : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 60, rt)); kam.position.set(...w(0, 1.2, 2.4)); sahne.s.add(kam); const L = Object.entries(M).filter(([k]) => k.startsWith("ic")).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of L) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  }, Kk, null, { sahne, cevre: 0.33 });
}
