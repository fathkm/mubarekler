// AZİZ MAHMUD HÜDÂYÎ KÜLLİYESİ, BATI YANI: üst sokaktan inen merdiven, caminin yol yüzü, köşkün altı, minare, Fatma Hanım Sultan açık türbesi
// Ölçüler merdiven başından çekilmiş fotoğraftan çözüldü. t: caminin batı köşesinden yüz boyunca, o: yüzden yola doğru, h: taş döşemeden yukarı
import * as THREE from "three";
import { renk, cepheYap, lahit } from "./yapi.js";
import { cubuk } from "./hudayi.js";

const PI = Math.PI, K0 = [-22.6, -7.9], D = [0.774, 0.6332], N = [-0.6332, 0.774];
export const bw = (t, o) => [K0[0] + D[0] * t + N[0] * o, K0[1] + D[1] * t + N[1] * o];
export const bt = (x, y) => { const X = x - K0[0], Y = y - K0[1]; return [X * D[0] + Y * D[1], X * N[0] + Y * N[1]]; };
export const DUV = { o: 5.05, t0: -16.5, t1: 10.4, h: 4.05 }; // bahçe duvarı
const C = { krem: renk("#f8e2b6"), silme: renk("#e9e2d3"), pano: renk("#d6b894"), oluk: renk("#5b5c62"), koyu: renk("#827d75"), acik: renk("#d9d5cc"), yesil: renk("#26352f"), mer: renk("#ced2d1"), kaide: renk("#cfd2cf"), min: renk("#f6e6c6"), demir: renk("#1d2423") };

export function batiYap(S, o, HC) {
  const g = o.P - 0.12, V = (t, q, h) => [...bw(t, q), g + h], kt = (ad, t, q, h, L, W, H, c, uv) => S.kutu(ad, bw(t, q), D, g + h, L, W, H, c, uv);
  // yüz düzleminde (t, h) çizilen parçayı o yönünde kalınlaştırır; yüz yola bakar
  const Mo = (q) => new THREE.Matrix4().makeBasis(new THREE.Vector3(D[0], 0, -D[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(N[0], 0, -N[1]).negate().multiplyScalar(-1)).setPosition(bw(0, q)[0], g, -bw(0, q)[1]);

  /* Merdiven: koyu basamak, burnunda açık şerit */
  const EN = 4.55, om = 0.38 + EN / 2, DT = 0.4, DH = 0.165; kt("andezit", -0.92, om, -0.5, 0.42, EN, 0.52, C.koyu); kt("mermer", -2.22, om, -0.3, 2.2, EN, 0.465, renk("#cfccc6")); kt("andezit", -1.0, om, 0.0, 0.36, EN, 0.17, C.koyu);
  const son = S.ham(...bw(-17, om)) - g, nB = Math.max(6, Math.round((Math.min(son, 5.2) - DH) / DH)); let t = -3.3;
  for (let i = 0; i < nB; i++, t -= DT) { const h = DH * (i + 2); kt("andezit", t - DT / 2 - 0.1, om, h - 0.8, DT + 0.22, EN, 0.8, C.koyu); kt("mermer", t - 0.03, om, h - 0.045, 0.095, EN, 0.051, C.acik); }
  o.batiBas = [t, DH * (nB + 1)];
  { const L = -t - 3.3, H = DH * nB, u = (x, y) => V(-3.3 - L * x, 4.55, DH + H * x + y); for (const y of [0.52, 0.95]) cubuk(S, "krom", u(0, y), u(1, y), 0.025); for (let i = 0; i <= 7; i++) cubuk(S, "krom", u(i / 7, -0.1), u(i / 7, 0.95), 0.022); }

  /* Bahçe duvarı: moloz taş, üstünde taş harpuşta ve sık demir parmaklık */
  { const mr = renk("#dccfcb"), { o: q, t0, t1, h } = DUV; for (let a = t0; a < t1 - 0.01; a += (t1 - t0) / 9) { const L = (t1 - t0) / 9, m = a + L / 2, y = Math.max(h, (o.batiBas[1] + 0.9) * Math.min(1, Math.max(0, (-m - 6) / 8)) + h * 0.2); kt("moloz", m, q + 0.27, -0.6, L + 0.02, 0.5, y + 0.6, mr); kt("mermer", m, q + 0.27, y, L + 0.03, 0.72, 0.17, renk("#b9bcba")); { const n = Math.round(L / 0.14), z = y + 0.17; for (let i = 0; i < n; i++) { const c = bw(a + ((i + 0.5) * L) / n, q + 0.3); S.kutu("demir", c, D, g + z, 0.022, 0.022, 2.05 + (i % 2) * 0.1, C.demir, 1); } for (const e of [0.2, 1.45, 1.7]) kt("demir", m, q + 0.3, z + e, L, 0.04, 0.045, C.demir, 1); if (m > -11) kt("siva", m + (a + L > t1 - 0.1 ? -0.3 : 0), q + 1.2, y - 1, a + L > t1 - 0.1 ? L - 0.55 : L + 0.02, 1.45, 0.98, renk("#5f6b3a")); } }
    kt("moloz", t1 - 0.24, q + 1.9, -0.6, 0.5, 2.9, h + 0.6, mr); kt("mermer", t1 - 0.24, q + 1.9, h, 0.72, 2.9, 0.17, renk("#b9bcba"));
    for (let a = -11; a < 9.6; a += 1.5) (S.caliL ||= []).push([...bw(a, q + 2.25 + (Math.round(a * 2) % 3) * 0.15), 1.75]);
    // Duvar üstündeki lamba direği
    S.kademe("demir", bw(3.5, q + 0.62), [[0.1, g + h], [0.1, g + h + 0.7], [0.06, g + h + 0.75], [0.055, g + 9.3]], 10, renk("#22282a")); cubuk(S, "demir", V(3.5, q + 0.62, 9.2), V(3.6, q - 0.35, 9.5), 0.045, renk("#22282a")); S.kutu("demir", bw(3.62, q - 0.6), N, g + 9.5, 0.6, 0.2, 0.07, renk("#22282a"), 1); }

  /* Caminin yol yüzü: sıva panolar, plasterler, koyu saçaklar, oluklar, kapı önü basamakları */
  const L = 12.79;
  { const y0 = 4.52, sl = (h, H, c) => kt("siva", L / 2, c / 2, h, L + c, c, H, C.silme);
    for (const [a, b] of [[0, 0.95], [4.35, 5.25], [7.55, 7.95], [10.75, 11.5]]) kt("siva", (a + b) / 2, 0.05, 0, b - a, 0.1, HC - 0.2, C.krem);
    for (const [h, H, c] of [[0, 0.5, 0.1], [y0, 0.12, 0.13], [y0 + 0.12, 0.2, 0.09], [y0 + 0.32, 0.12, 0.17], [HC - 0.95, 0.09, 0.13], [HC - 0.42, 0.14, 0.17], [HC - 0.28, 0.16, 0.3], [HC - 0.12, 0.12, 0.42]]) sl(h, H, c);
    const boru = (p, r = 0.065) => { for (let i = 1; i < p.length; i++) cubuk(S, "demir", V(...p[i - 1]), V(...p[i]), r, C.oluk, 8); };
    for (const x of [0.22, 4.86, 10.2]) { boru([[x, 0.5, HC - 0.1], [x, 0.24, HC - 0.75], [x, 0.24, y0 + 0.62], [x, 0.36, y0 + 0.4], [x, 0.36, y0 - 0.12], [x, 0.24, y0 - 0.34], [x, 0.24, 0.3]]); S.kutu("demir", bw(x, 0.24), D, g + 0.02, 0.2, 0.2, 0.5, C.oluk, 1); }
    // Kapıların önünde köşesi yuvarlak koyu basamaklar
    const bas = (t0, t1, n, dh) => { for (let k = 0; k < n; k++) { const a = t0 + k * 0.13, b = t1 - k * 0.2, q = 1.95 - k * 0.2, r = 0.42, s = new THREE.Shape(); s.moveTo(a, 0); s.lineTo(b, 0); s.lineTo(b, q - r); s.quadraticCurveTo(b, q, b - r, q); s.lineTo(a + r, q); s.quadraticCurveTo(a, q, a, q - r); s.closePath(); S.b("andezit").geo(new THREE.ExtrudeGeometry(s, { depth: (k ? 1 : 1.4) * dh, bevelEnabled: false, curveSegments: 6 }), new THREE.Matrix4().makeBasis(new THREE.Vector3(D[0], 0, -D[1]), new THREE.Vector3(N[0], 0, -N[1]), new THREE.Vector3(0, 1, 0)).setPosition(K0[0], g + dh * (k ? k : -0.4), -K0[1]), renk("#a8a297"), 0.4); } };
    bas(1.05, 4.95, 5, 0.19); bas(7.8, 11.5, 5, 0.19);
    for (const [m, w, h] of [[2.55, 2.75, 4.72], [9.45, 3, 4.72]]) { const a = m - w / 2, b = m + w / 2; for (const [h1, h2, c] of [[h, h + 0.32, C.yesil], [h - 0.05, h + 0.27, renk("#1d2925")]]) { const p = [V(a, 1.45, h1), V(b, 1.45, h1), V(b, 0.02, h2), V(a, 0.02, h2)]; S.b("demir").dort(...(c === C.yesil ? p : p.reverse()), [0, 0, 1, 0, 1, 1, 0, 1], c); } kt("demir", m, 1.45, h - 0.07, w, 0.05, 0.12, C.yesil); for (const e of [a, b]) { S.kutu("demir", bw(e, 0.74), N, g + h - 0.03, 1.42, 0.05, 0.1, C.yesil, 1); cubuk(S, "demir", V(e, 0.1, h - 0.55), V(e, 0.6, h - 0.02), 0.02, C.yesil); }
      for (let i = 0; i < 15; i++) S.b("demir").geo(new THREE.TorusGeometry(w / 34, 0.012, 4, 8), Mo(1.45).multiply(new THREE.Matrix4().makeTranslation(a + ((i + 0.5) * w) / 15, h - 0.14, 0)), C.yesil); }
  }

  /* Köşkün altı: çift ince sütun, basık kemerli geçit */
  for (const q of [5.55, 4.82]) S.kademe("siva", bw(12.75, q), [[0.17, g - 0.2], [0.17, g + 0.16], [0.13, g + 0.2], [0.125, g + 3.98], [0.16, g + 4.02], [0.16, g + 4.12]], 16, C.krem);
  { const s = new THREE.Shape(), p = new THREE.Path(), a = 0.3, b = 4.55, c = 2.35, R = 1.55; s.moveTo(0, -0.3); s.lineTo(4.75, -0.3); s.lineTo(4.75, 4.1); s.lineTo(0, 4.1); s.closePath(); p.moveTo(a, -0.29); p.lineTo(b, -0.29); p.lineTo(b, c); p.bezierCurveTo(b, c + R * 0.75, b - 0.9, c + R, b - 1.7, c + R); p.lineTo(a + 1.7, c + R); p.bezierCurveTo(a + 0.9, c + R, a, c + R * 0.75, a, c); p.closePath(); s.holes.push(p);
    S.b("siva").geo(new THREE.ExtrudeGeometry(s, { depth: 2.6, bevelEnabled: false, curveSegments: 14 }), new THREE.Matrix4().makeBasis(new THREE.Vector3(N[0], 0, -N[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(D[0], 0, -D[1])).setPosition(bw(13.35, 0)[0], g, -bw(13.35, 0)[1]), renk("#e6dac2"), 0.25); }
  cepheYap(S, "siva", bw(15.9, 9), bw(15.9, 4.75), g, 4.1, [{ x: 2.6, w: 1.1, y: 1.05, h: 2, t: "duz", c: "#e9e2d0", cg: 0.12, iz: "surme" }], { r: renk("#e6dac2"), kalin: 0.25 });

  /* Minare: kesme taş gövde, düz boğumlu şerefe altı */
  { const c = bw(16.7, -3.3), T = C.min; S.kutu("siva", c, D, g + 4, 2.5, 2.5, 3.4, C.krem); S.torna("kesme", c, [[1.3, g + 7.3], [0.99, g + 8.2]], 20, T, 2); S.torna("kesme", c, [[0.99, g + 8.2], [0.95, g + 14.6]], 30, T, 2);
    S.kademe("mermer", c, [[0.95, g + 14.55], [1.02, g + 14.6], [1.02, g + 14.72], [0.96, g + 14.78], [1.02, g + 15.1], [1.16, g + 15.45], [1.4, g + 15.8], [1.56, g + 16.08], [1.62, g + 16.2], [1.67, g + 16.26], [1.67, g + 16.36], [1.6, g + 16.4], [1.6, g + 17.36], [1.66, g + 17.38], [1.66, g + 17.48], [1.46, g + 17.48], [1.46, g + 16.4], [0.8, g + 16.4]], 36, T);
    S.torna("kesme", c, [[0.82, g + 16.3], [0.77, g + 21.6]], 28, T, 2); S.kademe("mermer", c, [[0.77, g + 21.4], [0.9, g + 21.55], [0.9, g + 21.8], [1, g + 21.9]], 28, T); S.torna("kursun", c, [[1.02, g + 21.9], [0.5, g + 25], [0.03, g + 27.6]], 32, [1, 1, 1], 4); S.alem(c, g + 27.4, 0.9); (S.serefe ||= []).push([...c, g + 17.1]); }

  /* Fatma Hanım Sultan açık türbesi: mermer kaide, köşe ve orta sütunceler, dilimli alt pencere, sivri üst kemer, tel kubbe */
  { const A = 6.1, m = [-4.32, -3.05], y0 = 3.42, yK = 5.72, H = 8.06, mr = C.mer, ir = renk("#2c3230"), orta = bw(...m);
    S.kutu("mermer", orta, D, g - 1, A + 0.36, A + 0.36, y0 + 1, C.kaide); S.kutu("mermer", orta, D, g + y0, A + 0.74, A + 0.74, 0.14, renk("#d9dbd7"));
    for (let k = 0; k < 4; k++) { const f = (k * PI) / 2, d = [D[0] * Math.cos(f) - D[1] * Math.sin(f), D[1] * Math.cos(f) + D[0] * Math.sin(f)], n = [-d[1], d[0]], P = (x, z) => [orta[0] + d[0] * x + n[0] * (A / 2 + z), orta[1] + d[1] * x + n[1] * (A / 2 + z)], M = (z) => new THREE.Matrix4().makeBasis(new THREE.Vector3(d[0], 0, -d[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-n[0], 0, n[1])).setPosition(P(0, z)[0], g, -P(0, z)[1]);
      const kesit = (X, W, h0, hs, hp, dis = 0) => { const q = new THREE.Path(), a = W / 2; q.moveTo(X - a, h0); q.lineTo(X + a, h0); q.lineTo(X + a, hs); if (!dis) { q.quadraticCurveTo(X + a * 0.82, hs + (hp - hs) * 0.72, X, hp); q.quadraticCurveTo(X - a * 0.82, hs + (hp - hs) * 0.72, X - a, hs); } else { const e = (z) => [X + a * (1 - z), hs + (hp - hs) * Math.pow(z, 0.78)]; for (let i = 0; i < dis; i++) { const [x1, y1] = e((i + 1) / dis), [x2, y2] = e(i / dis); q.quadraticCurveTo((x1 + x2) / 2 - 0.02, (y1 + y2) / 2 - 0.11, x1, y1); } for (let i = dis; i > 0; i--) { const [x1, y1] = e((i - 1) / dis), [x2, y2] = e(i / dis); q.quadraticCurveTo(2 * X - (x1 + x2) / 2 + 0.02, (y1 + y2) / 2 - 0.11, 2 * X - x1, y1); } } q.closePath(); return q; };
      const s = new THREE.Shape([[-A / 2, y0 + 0.1], [A / 2, y0 + 0.1], [A / 2, H - 0.3], [-A / 2, H - 0.3]].map((v) => new THREE.Vector2(...v)));
      for (const X of [-1.5, 1.5]) { s.holes.push(kesit(X, 1.3, y0 + 0.16, 4.75, 5.22, 5), kesit(X, 2.4, yK, 5.86, 7, 0)); }
      S.b("mermer").geo(new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: false, curveSegments: 5 }), M(0), mr, 0.3);
      // kemer çevresinde ince silme, sütun başlıkları hizasında kuşak, saçak
      for (const X of [-1.5, 1.5]) { const p = Array.from({ length: 17 }, (_, i) => { const z = (i / 16) * 2 - 1, w = Math.abs(z); return [X + z * 1.36, 5.86 + 1.42 * Math.pow(1 - w, 0.62)]; }); for (let i = 1; i < p.length; i++) cubuk(S, "mermer", [...P(p[i - 1][0], 0.02), g + p[i - 1][1]], [...P(p[i][0], 0.02), g + p[i][1]], 0.035, renk("#a7adad"), 5); 
        for (const [W, h0, h1, hs, hp] of [[1.3, y0 + 0.16, 5.2, 4.75, 5.22], [2.4, yK, 7, 5.86, 7]]) { const ust = (e) => { const u = Math.abs(e) / (W / 2); return hs + (hp - hs) * Math.pow(Math.max(0, 1 - u), 0.6); }, n1 = Math.round(W / 0.105); for (let i = 1; i < n1; i++) { const e = -W / 2 + (i * W) / n1; S.kutu("demir", P(X + e, -0.16), d, g + h0, 0.028, 0.028, Math.min(ust(e), h1) - h0, ir, 1); } for (let h = h0 + 0.1; h < hp - 0.06; h += 0.105) { let w = W / 2; while (w > 0.03 && ust(w) < h) w -= 0.03; S.kutu("demir", P(X, -0.16), d, g + h, w * 2, 0.034, 0.034, ir, 1); } } }
      S.kutu("mermer", P(0, 0.05), d, g + 5.6, A + 0.3, 0.2, 0.12, renk("#dadcd8"), 0.4); S.kutu("mermer", P(0, 0.03), d, g + 7.36, A + 0.12, 0.06, 0.07, renk("#dadcd8"), 0.4);
      for (const x of [-A / 2, 0]) { const c = P(x, 0.06), sr = renk("#d2cdbb"); S.kademe("mermer", c, [[0.19, g + y0 + 0.14], [0.19, g + y0 + 0.24], [0.13, g + y0 + 0.3], [0.125, g + 5.12], [0.16, g + 5.14], [0.16, g + 5.2], [0.13, g + 5.22], [0.17, g + 5.4], [0.28, g + 5.6]], 8, sr); } }
    S.kutu("mermer", orta, D, g + H - 0.3, A + 0.1, A + 0.1, 0.2, mr); S.kutu("mermer", orta, D, g + H - 0.12, A + 0.34, A + 0.34, 0.13, renk("#b9bdba"));
    { const r = 2.75, y = g + H, dm = renk("#aab0ae"), F = (a, z) => [orta[0] + Math.cos(a) * r * Math.cos(z), orta[1] + Math.sin(a) * r * Math.cos(z), y + r * 0.98 * Math.sin(z)]; for (let i = 0; i < 24; i++) for (let j = 0; j < 10; j++) cubuk(S, "demir", F((i * PI) / 12, j * 0.15), F((i * PI) / 12, (j + 1) * 0.15), i % 3 ? 0.018 : 0.04, dm); for (const z of [0, 0.35, 0.75, 1.1]) for (let i = 0; i < 32; i++) cubuk(S, "demir", F((i * PI) / 16, z), F(((i + 1) * PI) / 16, z), z ? 0.018 : 0.045, dm); S.torna("demir", orta, [[0.1, y + 2.65], [0.17, y + 2.9], [0.06, y + 3.1], [0.02, y + 3.6]], 12, renk("#5fae97")); }
    lahit(S, orta, N, g + y0 + 0.14, { L: 2.4 }); }
}

/* Köşkün ahşap yüzlerindeki alt kafesler */
export function kafesPano(S, F, xs, y, w, h) {
  for (const x of xs) { S.kutu("duz", F.at(x, 0.0), F.d, y, w, 0.05, h, renk("#d5cdb8"), 1); const n = 9; for (let i = -n; i <= n; i++) for (const e of [1, -1]) { // çapraz çıtalar, pano içinde kırpılır
      const a = Math.max(0, i / n), b = Math.min(1, 1 + i / n); if (b - a < 0.06) continue; const q = (s) => { const X = (e > 0 ? s : 1 - s) * w - w / 2, Y = (s - i / n) * h; return [...F.at(x + X, 0.035), y + Y]; }; cubuk(S, "duz", q(a), q(b), 0.011, renk("#f3ecd9"), 4); } }
}
