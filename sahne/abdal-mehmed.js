// ABDAL MEHMED TÜRBESİ (Bursa): taş ve tuğla sıralarıyla örülü gövde, öne taşan yüksek taçkapı, sekizgen kasnak, kurşun kubbe.
// Dayanak: Commons'taki dört serbest fotoğraf (Haluk Cömertel, Mustafa Duman; CC BY 3.0), OpenStreetMap'teki bina sınırı. Yükseklikler kapının önündeki insandan kestirildi. Arka yüzün fotoğrafı yok, yan yüzün benzeri çizildi.
// (a, b): kapı yüzüne bakana göre sağa ve yapıdan dışa, kapıya doğru; h: zeminden.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { doku, rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { kemerN } from "./bursa-ortak.js";
import { tasDuvar, duzM, ot } from "./uc-kumbetler-orgu.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { kursunCiz } from "./hamza-bey-orgu.js";
import { takim, sirala, kf, dikis } from "./tahir-zuhre-orgu.js";
import { yasli } from "./bulut-c-yas.js";
import { PI, kar, malzeme, yarim, aralikAc, profil } from "./cimcime-ortak.js";
import { turler } from "./bulut-c-cevre.js";

const AZ = Math.atan2(-0.619, -0.785), A = 4.1, PY = 2.8, PD = 1.9, BH = 5.55, PH = 6.1, AR = 5.2, KA = 3.72, KH = 7.0, TEP = 9.7;
const R = {
  tas: T_(["#d2c4a9", "#c6b496", "#dacdb5", "#bdaa8b", "#cdbda0", "#b8a485"]), koyu: T_(["#a48f72", "#968062", "#ad9a7c"]), tugla: T_(["#a0654d", "#925842", "#ad7057", "#864e3b", "#9a5f49"]), acik: T_(["#b98a6e", "#ad7d62", "#c29478"]), dz: renk("#b59c86"),
  mermer: T_(["#dedbd2", "#d2cec4", "#e4e1d9"]), demir: renk("#1f2422"), beyaz: renk("#e3e6e6"), sac: renk("#2c2a29"), kursun: T_(["#b9bcbd", "#aeb2b4", "#c3c5c5"]), ahsap: T_(["#7a5237", "#6c4830", "#855b3e"]), siva: renk("#d8c79f"), kiremit: T_(["#b5583c", "#a54e35", "#c0654a", "#99482f"]), tas2: T_(["#b9b7b1", "#aeaca6", "#c3c1bb"])
};
// Fotoğraftaki gözenekli küfeki taşı ve yıpranmış tuğla
const YAS = { abgTas: { tane: 0.95, liken: 0.5, iz: 0.24, ton: [0.9, 0.86, 0.79], lk: [0.24, 0.19, 0.14] }, abgTugla: { tane: 0.65, liken: 0.24, iz: 0.22, ton: [0.72, 0.74, 0.74], lk: [0.27, 0.2, 0.16] }, abgKursun: { tane: 0.2, liken: 0.15, iz: 0.2, ton: [0.95, 0.95, 0.95], lk: [0.42, 0.41, 0.39] } };
const mlz = (cep) => malzeme("abg", cep, () => ({ abgTugla: Mt({ roughness: 0.95 }), abgKursun: Mt({ map: doku(yarim(cep)(kursunCiz(4401)), { tam: true }), roughness: 0.6, metalness: 0.25 }), abgCam: Mt({ roughness: 0.15, metalness: 0.4 }) }));

export function abdalMehmed(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [0.68 - kay[0], 0.86 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.h0 + 0.02, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1450), cep = !!S.cep, dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)], ON = A + PD;
  // Fotoğraftaki ahşap ev kapının sağındadır: haritadaki dernek binasının batı ucu
  const EV = { m: [11.6 - kay[0], -10.4 - kay[1]], u: [0.994, 0.106], L: 9.6, W: 7.4 }, ev = (a, b) => [EV.m[0] + EV.u[0] * a - EV.u[1] * b, EV.m[1] + EV.u[1] * a + EV.u[0] * b], evIc = (x, y) => { const X = x - EV.m[0], Y = y - EV.m[1]; return [X * EV.u[0] + Y * EV.u[1], -X * EV.u[1] + Y * EV.u[0]]; };
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.4 && Math.abs(b) < A + 0.4) return false; if (Math.abs(a) < PY + 0.4 && b > 0 && b < ON + 0.35) return false; const [p, q] = evIc(x, y); if (Math.abs(p) < EV.L / 2 + 0.3 && Math.abs(q) < EV.W / 2 + 0.3) return false; if (a < -A && a > -11.4 && b > -7 && b < 4.2) return false; return undefined; };
  const o = {
    A, C, g, P, W, serbest, T: P, merkez: C, yari: 7, on: n, tepe: TEP, vakit: "ogle", duz: [17, 34], dolu: [dk(-A, A, -A, A), dk(-PY, PY, A, ON), [ev(-4.8, -3.7), ev(4.8, -3.7), ev(4.8, 3.7), ev(-4.8, 3.7)]], engeller: [], insanOto: 0,
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6 || Math.hypot(b.m[0] + kay[0] - 16.2, b.m[1] + kay[1] + 9.8) < 8, alan: [["kaldirimZ", dk(-21, 24, -9, 19)], ["cim", dk(-11, -A, -6.6, 3.9)], ["cim", dk(A, A + 1.5, -A, A + 0.6)]],
    agac: [["cam", ...P(-7.2, 2.2), 1.25, "karacam"], ["cam", ...P(-7.6, -1.6), 1.35, "karacam"], ["cam", ...P(-7, -5.2), 1.2, "karacam"], ["cinar", ...P(-13.5, 8.5), 0.55]], bakis: { u: [-0.1, -0.995], e: 0.06, d: 19 }, hedefKay: [0.6, -0.9], yuru: [...P(3, 17), ...P(0.6, 9)], icMalzeme: () => yasli(mlz(S.cep), YAS)
  };
  o.bakisSec = () => { if (globalThis.innerWidth < globalThis.innerHeight * 0.8) Object.assign(o.bakis, { e: 0.1, d: 27 }); }; o.bakisSec();
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [W(6, 18, 3), W(3.6, 14, 2)], bak: W(0, 3, 4.2), ad: "Abdal Mehmed Türbesi", yazi: "Abdal Mehmed, Sultan II. Murad devrinde yaşamış cezbeli bir velîdir. Sultanın onun adına yaptırdığı cami ve çeşme de bu meydanın çevresindedir." },
    { yol: [W(4.6, 12.2, 1.8), W(1.6, 11, 1.8)], bak: W(0, ON, 3.5), ad: "Taçkapı", yazi: "Öne taşan yüksek kapı bölümünü iç içe iki kemer süsler. Dıştaki kemer bütünüyle tuğladır; kapının üstündekinde taş ile tuğla sırayla dizilir. Aralarındaki yüzeyde küçük tuğlalar ve altıgen parçalar vardır." },
    { yol: [W(2.2, 9.6, 2.6), W(1.2, 9.2, 3.2)], bak: W(0, ON, 5), ad: "Boş kitabe yeri", yazi: "Kemerin üstündeki mermer levhada bugün okunan bir yazı yoktur. Yanındaki taş ve tuğla sıraları birbirini izler; taşların arasına dik tuğlalar konmuştur. Bu, erken Osmanlı Bursa'sının sevilen örgüsüdür." },
    { yol: [W(8.4, 8.4, 2.2), W(9.4, 3.4, 2.2)], bak: W(A, -0.2, 3), ad: "Yan yüz", yazi: "Geniş bir sivri kemer bütün yüzü kuşatır. Ortasında yuvarlak camlı bir tepe penceresi, altında mermer çerçeveli, demir parmaklıklı iki pencere vardır." },
    { yol: [ye(W(8.8, 11, 0)), ye(W(8.8, 14, 0))], bak: W(0, 0, 7.4), ad: "Saçak ve kubbe", yazi: "Saçaklarda tuğlalar köşeleri dışa gelecek biçimde dizilir ve testere dişini andırır. Kubbe sekiz köşeli bir kasnağa oturur; üstü kurşun kaplıdır." },
    { yol: [W(1.4, 9.4, 1.7), W(0.2, 8.4, 1.65)], bak: W(0, ON, 1.75), ad: "Kapının önünde", yazi: "Türbenin içini gösteren serbest bir fotoğraf bulamadık; içeriyi uydurmamak için ziyaret kapıda biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-1.5, 8.2), S.h(...P(-1.5, 8.2)), P(0, 4), "dua", cep ? "ceketli" : "hanim", 1], [...P(-6.2, 10.5), S.h(...P(-6.2, 10.5)), P(0, 5), "bagli", "amca"]];
  const T = takim(S, "abg", { r, L: R.tugla, dz: R.dz }), { Y, sec, pano, yanlar, kutu, izgara } = T, D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], leke = (u, h) => (0.95 + 0.09 * Math.sin(u * 1.9 + h * 0.7) * Math.sin(h * 1.6 + u * 0.4)) * (1 - 0.24 * Math.exp(-h / 0.4)) * (0.8 + 0.2 * Math.min(1, Math.max(0, (BH + 0.3 - h) / 0.8)));

  // Bir taş, üç tuğla sırası. kaset: taşların arasına dik tuğla; koyuP: koyu, gözenekli taşların payı
  const TS = 0.34, TG = 0.083, bo = cep ? 0.46 : 0.235;
  function orgu(M, h0, h1, U, { delik = [], kaset = () => false, koyuP = 0.2 } = {}) {
    let h = h0, j = 0; while (h < h1 - 0.02) {
      const h2 = Math.min(h1, h + TS), dik = kaset(h); let k = 0, renkte = false; const rr = () => (renkte ? r() : dik && k++ % 2 ? 0 : 0.45 + r() * 0.55); let s = 0;
      tasDuvar(Y("Tas"), M, [h, h2], U, { r: rr, en: dik ? [0.085, 0.62] : [0.3, 0.72], g: 0.007, gu: 0.006, dd: 0.014, delik, derz: R.dz, kal: () => (r() - 0.5) * 0.016, renk: (_, z, u, y) => { renkte = true; const tg = dik && s++ % 2; return kar(tg ? sec(R.tugla) : r() < koyuP ? sec(R.koyu) : sec(R.tas), (0.86 + r() * 0.2) * leke(u, y)); } });
      h = h2; if (h >= h1 - 0.02) break; const h3 = Math.min(h1, h + 3 * TG); tasDuvar(Y("Tugla"), M, sirala(h, h3, TG), U, { r, en: [bo * 0.8, bo * 1.15], g: 0.011, gu: 0.005, dd: 0.013, delik, derz: R.dz, kal: () => (r() - 0.5) * 0.012, renk: (_, z, u, y) => kar(sec(R.tugla, z), (0.84 + z() * 0.28) * leke(u, y)) }); h = h3; j++;
    }
  }
  // Parça parça kemer: P iç, Q dış çizgi; dizi: [[boy, renk]..] sırayla
  function kemer(M, W0, H, y, e, d, dizi, { boy = 0, x = 0, He = e } = {}) {
    const p = kemerN(W0, H, y, 48, x), q = kemerN(W0 + e, H + He, y, 48, x); if (boy) for (const L of [p, q]) { L.unshift([L[0][0], y - boy]); L.push([L.at(-1)[0], y - boy]); } const N = p.length - 1, Z = [0]; for (let i = 1; i <= N; i++) Z.push(Z[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    const at = (L, s) => { let i = 1; while (i < N && Z[i] < s) i++; const k = (s - Z[i - 1]) / (Z[i] - Z[i - 1]); return [0, 1].map((v) => L[i - 1][v] + (L[i][v] - L[i - 1][v]) * k); }, top = dizi.reduce((a, c) => a + c[0], 0), kat = Math.max(1, Math.round(Z[N] / top)), ol = Z[N] / (kat * top); let s = 0;
    for (let i = 0; i < kat * dizi.length; i++) { const [w, K, ad = "Tugla"] = dizi[i % dizi.length], s0 = s + 0.006, s1 = s + w * ol - 0.006, m = w > 0.12 ? 2 : 1, c = kar(sec(K), 0.84 + r() * 0.26); s += w * ol; for (let j = 0; j < m; j++) { const a = s0 + ((s1 - s0) * j) / m, b = s0 + ((s1 - s0) * (j + 1)) / m, k = [at(q, a), at(q, b), at(p, b), at(p, a)]; Y(ad).dort(...k.reverse().map((v) => M(...v, d)), k.flatMap((v) => [v[0] / 4 + i * 0.13, v[1] / 4]), c); } }
    for (let i = 1; i <= N; i++) { const uv = [0, 0, 0.05, 0, 0.05, 0.02, 0, 0.02]; Y("Duz").dort(M(...p[i - 1], d - 0.012), M(...p[i], d - 0.012), M(...q[i], d - 0.012), M(...q[i - 1], d - 0.012), uv, R.dz); Y("Duz").dort(M(...q[i - 1], d - 0.03), M(...q[i], d - 0.03), M(...q[i], d), M(...q[i - 1], d), uv, kar(R.dz, 0.7)); }
  }
  // Testere dişli saçak: iki sıra çapraz tuğla, aralarında düz sıralar, üstte koyu saç örtü
  function sacak(M, a, b, h, { sol = 1, sag = 1, cik = 0.2, tek = false } = {}) {
    const z = 0.07, S1 = (y, d, ad, c, b2 = z) => { const x0 = a - sol * d, x1 = b + sag * d; kutu(ad, M, (x0 + x1) / 2, y, x1 - x0, b2, -0.1, d, c, 0.6); }; let y = h; const kat = tek ? 1 : 2;
    for (let k = 0; k < kat; k++) { const d = 0.03 + k * 0.085; S1(y, d, "abgTugla", kar(sec(R.tugla), 0.95)); y += z; S1(y, d - 0.02, "abgTugla", kar(R.tugla[3], 0.45)); const L = b - a + (sol + sag) * d, m = Math.round(L / (cep ? 0.24 : 0.155)); for (let i = 0; i < m; i++) { const u = a - sol * d + ((i + 0.5) * L) / m, p = M(u, 0, d + 0.012), q = M(u + 1, 0, d + 1.012), l = Math.hypot(q[0] - p[0], q[1] - p[1]); S.kutu("abgTugla", [p[0], p[1]], [(q[0] - p[0]) / l, (q[1] - p[1]) / l], g + y, 0.105, 0.105, z + 0.004, kar(sec(R.tugla), 0.95 + r() * 0.25)); } y += z; }
    S1(y, cik, "abgTugla", kar(R.tugla[1], 0.95)); y += z; S1(y, cik + 0.09, "abgKursun", R.sac, 0.075); return y + 0.075;
  }
  const yuz = (k) => { const a = AZ + (k * PI) / 2; return duzM(C, a, A, g); };

  function govde() {
    for (const k of [0, 1, 2, 3]) { const M = yuz(k);
      if (k === 0) { for (const s of [-1, 1]) orgu(M, 0, BH, () => (s < 0 ? [-A, -PY] : [PY, A]), { koyuP: 0.12 }); sacak(M, -A, -PY, BH, { sag: 0 }); sacak(M, PY, A, BH, { sol: 0 }); continue; }
      const pt = kf(0.29, 0.34, 4.0), dl = [[-0.98], [0.98]].map(([u]) => ({ u0: u - 0.36, u1: u + 0.36, alt: 0.5, ust: () => 2.08 })).concat([{ u0: -0.29, u1: 0.29, alt: 3.18, ust: (u) => pt(u) }]); orgu(M, 0, BH, () => [-A, A], { delik: dl, koyuP: 0.28, kaset: (h) => h > 2.3 && h < 5 });
      kemer(M, 2.35, 2.2, 2.45, 0.34, 0.022, [[0.075, R.tugla], [0.075, R.tugla], [0.075, R.tugla], [0.17, R.tas, "Tas"]]);
      for (const x of [-0.98, 0.98]) pencere(M, x); petek(M); sacak(M, -A, A, BH); }
    // Kurşun kaplı dam: saçaktan kasnağa hafif yükselir
    const q = A + 0.22, h0 = BH + 0.42, h1 = BH + 0.72, i0 = KA * 0.9; const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; K.forEach((a, i) => { const b = K[(i + 1) % 4]; Y("Kursun").dort(W(a[0] * q, a[1] * q, h0), W(b[0] * q, b[1] * q, h0), W(b[0] * i0, b[1] * i0, h1), W(a[0] * i0, a[1] * i0, h1), [0, 0, 2, 0, 1.8, 0.2, 0.2, 0.2], R.kursun[1]); });
  }
  function pencere(M, x) {
    kemer(M, 0.5, 0.52, 2.5, 0.2, 0.018, [[0.07, R.tugla], [0.07, R.tugla], [0.11, R.tas, "Tas"]], { x }); pano("abgDuz", M, D4(x - 0.52, x + 0.52, 0.34, 2.26), 0.03, R.mermer[0], undefined, [D4(x - 0.36, x + 0.36, 0.5, 2.08)]); yanlar("abgDuz", M, [[x - 0.52, 0.34], [x - 0.52, 2.26], [x + 0.52, 2.26], [x + 0.52, 0.34], [x - 0.52, 0.34]], 0.03, -0.02, kar(R.mermer[1], 0.85)); yanlar("abgDuz", M, [[x - 0.36, 0.5], [x - 0.36, 2.08], [x + 0.36, 2.08], [x + 0.36, 0.5], [x - 0.36, 0.5]], 0.03, -0.3, kar(R.mermer[1], 0.75));
    izgara(M, x - 0.36, x + 0.36, 0.5, 2.08, -0.05, { a: 0.12, b: 0.13, q: 0.011, c: renk("#c9cccb") }); pano("abgCam", M, D4(x - 0.36, x + 0.36, 0.5, 2.08), -0.28, renk("#20282b")); kutu("abgDuz", M, x, 0.5, 0.04, 1.58, -0.28, -0.24, renk("#e2e2dd")); kutu("abgDuz", M, x, 1.45, 0.72, 0.04, -0.28, -0.24, renk("#e2e2dd"));
  }
  function petek(M) { // alçı tepe penceresi: yuvarlak gözler
    const f = kf(0.29, 0.34, 4.0), dis = [[-0.29, 3.18], [0.29, 3.18], ...kemerN(0.29, 0.34, 4.0, 20).reverse()], D = []; for (let j = 0; j < 8; j++) for (const u of j % 2 ? [-0.085, 0.085] : [-0.17, 0, 0.17]) { const h = 3.29 + j * 0.145, q = 0.062; if (Math.abs(u) + q > 0.27 || h + q + 0.02 > f(Math.abs(u) + q * 0.7)) continue; D.push(Array.from({ length: cep ? 8 : 14 }, (_, i, m = cep ? 8 : 14) => [u + q * Math.cos((i / m) * 2 * PI), h + q * Math.sin((i / m) * 2 * PI)])); }
    pano("abgDuz", M, dis, -0.06, renk("#e8e6e0"), undefined, D); pano("abgCam", M, dis, -0.12, renk("#1c2326")); yanlar("abgDuz", M, [...dis, dis[0]], 0.012, -0.12, renk("#dedbd3"));  profil(Y("Duz"), M, dis.slice(1).concat([dis[0]]), [[-0.07, 0, 0.7], [-0.06, 0.03, 0.95], [0, 0.03, 1], [0.01, 0, 0.8]], renk("#e2dfd6"));
  }
  function kapi() {
    const M = duzM(C, AZ, ON, g), yan = (s) => duzM(P(0, A + PD / 2), AZ + (s * PI) / 2, PY, g), f = kf(1.25, 1.0, 3.35), ka = kf(0.9, 0.95, 2.2), kd = (u) => ka(u);
    orgu(M, 0, PH, () => [-PY, PY], { delik: [{ u0: -1.25, u1: 1.25, alt: -1, ust: f }, { u0: -0.62, u1: 0.62, alt: 4.92, ust: () => 5.42 }], kaset: (h) => h > 0.5, koyuP: 0.4 });
    kemer(M, 1.25, 1.0, 3.35, 0.42, 0.02, [[0.072, R.tugla]]); for (const s of [-1, 1]) yanlar("abgDuz", M, [[s * 1.25, 0], [s * 1.25, 3.35]], 0, -0.13, R.dz); { const p = kemerN(1.25, 1.0, 3.35, 30); yanlar("abgTugla", M, p, 0.02, -0.13, kar(R.tugla[1], 0.7)); }
    // Girintinin içi: altta taş ve tuğla, üstte küçük tuğlalar, arada altıgen parçalar
    const N = (u, h, d = 0) => M(u, h, d - 0.12), dl = [{ u0: -0.9, u1: 0.9, alt: -1, ust: kd }], Uf = (h) => { if (h <= 3.35) return [-1.25, 1.25]; let w = 1.25; while (w > 0.02 && f(w) < h) w -= 0.01; return [-w, w]; }; orgu(N, 0, 2.52, () => [-1.25, 1.25], { delik: dl, koyuP: 0.3 }); tasDuvar(Y("Tugla"), N, sirala(2.52, 4.34, 0.068), Uf, { r, en: [0.13, 0.19], g: 0.009, gu: 0.007, dd: 0.012, delik: dl, derz: kar(R.dz, 1.08), renk: (j, z) => kar(sec(R.acik, z), 0.84 + z() * 0.24) });
    for (let j = 0; j < 3; j++) for (let i = -9; i <= 9; i++) { const u = (i + (j % 2) * 0.5) * 0.135, h = 3.02 + j * 0.118, q = 0.066; if (Math.abs(u) > 1.16 || h < Math.max(kd(Math.min(0.9, Math.abs(u))) + 0.5, 0) && Math.abs(u) < 1.2 && h < 2.2 + 1.45 * Math.sqrt(Math.max(0, 1 - (u / 1.32) ** 2)) + 0.05) continue; const p = Array.from({ length: 6 }, (_, k) => [u + q * Math.cos(PI / 6 + (k * PI) / 3), h + q * Math.sin(PI / 6 + (k * PI) / 3)]); pano("abgTugla", N, p, 0.014, kar(r() < 0.35 ? renk("#c9b58d") : sec(R.acik), 0.9 + r() * 0.25)); }
    kemer(N, 0.9, 0.95, 2.2, 0.34, 0.03, [[0.17, R.tas, "Tas"], [0.055, R.tugla], [0.055, R.tugla], [0.055, R.tugla]], { boy: 0.5, He: 0.42 });
    { const p = [[-0.9, 0], ...kemerN(0.9, 0.95, 2.2, 30), [0.9, 0]]; yanlar("abgDuz", N, p, 0.03, -0.42, renk("#d9d3c6")); const c = R.beyaz, e = 0.055, ic = (d) => [[-0.9 + d, 0.12], [0.9 - d, 0.12], ...kemerN(0.9 - d, 0.95 - d, 2.2, 24).reverse()], K = (u, h, d = 0) => N(u, h, d - 0.34);
      pano("abgCam", K, ic(0.02), -0.03, renk("#2a3236")); pano("abgDemir", K, ic(0), 0.02, c, undefined, [ic(e)]); pano("abgDemir", K, D4(-0.86, 0.86, 0.12, 1.28), 0.02, c); kutu("abgDemir", K, 0, 1.28, 1.76, 0.06, -0.01, 0.045, c); kutu("abgDemir", K, 0, 2.2, 1.76, 0.07, -0.01, 0.045, c); for (const u of [-0.06, 0.52, -0.56]) { const t1 = ka(u); kutu("abgDemir", K, u, u === -0.06 ? 0.12 : 1.28, u === -0.06 ? 0.075 : 0.032, t1 - (u === -0.06 ? 0.12 : 1.28) - 0.04, -0.01, 0.04, c); } for (const u of [0.23, -0.31]) kutu("abgDemir", K, u, 1.28, 0.028, ka(u) - 1.32, -0.01, 0.035, c); for (const h of [1.74, 2.55]) kutu("abgDemir", K, 0, h, 1.7 - (h > 2.3 ? 0.42 : 0), 0.03, -0.01, 0.035, c); kutu("abgKara", K, -0.13, 1.1, 0.04, 0.16, 0.02, 0.05); }
    kutu("abgDuz", M, 0, -0.05, 2.1, 0.17, -0.5, 0.42, R.mermer[1]);
    // Boş mermer levha, tuğla çerçevesi
    pano("abgDuz", M, D4(-0.62, 0.62, 4.92, 5.42), -0.05, R.mermer[2]); yanlar("abgTugla", M, [[-0.62, 4.92], [-0.62, 5.42], [0.62, 5.42], [0.62, 4.92], [-0.62, 4.92]], 0.03, -0.05, kar(R.tugla[0], 0.8)); profil(Y("Tugla"), M, [[-0.62, 4.92], [-0.62, 5.42], [0.62, 5.42], [0.62, 4.92]], [[0.01, 0, 0.6], [0.015, 0.03, 0.95], [0.07, 0.03, 1], [0.08, 0, 0.7]], R.tugla[2]);
    sacak(M, -PY, PY, PH); pano("abgKursun", (a, b, h) => W(a, b, h), D4(-PY - 0.25, PY + 0.25, ON - 0.72, ON + 0.25), PH + 0.5, R.sac);
    // Yanlar: ön dilim yüksek, gerisi alçak saçaklı
    for (const s of [-1, 1]) { const K = yan(s), on = s < 0 ? -1 : 1, bas = PD / 2; orgu(K, 0, AR, () => [-bas, bas], { koyuP: 0.1 }); orgu(K, AR, PH, () => (on < 0 ? [-bas, -bas + 0.5] : [bas - 0.5, bas]), { koyuP: 0.1 }); if (on < 0) { sacak(K, -bas, -bas + 0.5, PH, { sol: 1, sag: 0 }); sacak(K, -bas + 0.5, bas, AR, { sol: 0, sag: 0, tek: true, cik: 0.14 }); } else { sacak(K, bas - 0.5, bas, PH, { sol: 0, sag: 1 }); sacak(K, -bas, bas - 0.5, AR, { sol: 0, sag: 0, tek: true, cik: 0.14 }); } }
    const G = duzM(P(0, ON - 0.5), AZ + PI, 0, g); orgu(G, AR, PH, () => [-PY, PY]); sacak(G, -PY, PY, PH, { cik: 0.1, tek: true }); { const v = [[-PY - 0.2, A - 0.1], [PY + 0.2, A - 0.1], [PY + 0.2, ON - 0.5], [-PY - 0.2, ON - 0.5]]; Y("Kursun").dort(W(...v[3], AR + 0.3), W(...v[2], AR + 0.3), W(...v[1], AR + 0.42), W(...v[0], AR + 0.42), [0, 0, 1.4, 0, 1.4, 0.4, 0, 0.4], R.kursun[0]); }
    // Sokak levhası, küçük bilgi levhası, elektrik panosu
    { const p = M(-2.35, 0, 0.03); S.levha("TANAL CADDESİ", [p[0], p[1]], n, g + 2.35, 0.5, 0.22, "#1d6b3c", "#ffffff"); } kutu("abgDuz", M, 1.95, 2.0, 0.42, 0.3, 0.01, 0.035, renk("#5d3a2c")); { const m = P(-3.55, ON - 0.5), u = t; S.kutu("abgDuz", m, u, g - 0.1, 0.8, 0.5, 0.2, R.tas2[2]); S.kutu("abgDuz", m, u, g + 0.1, 0.7, 0.4, 1.1, renk("#a9aeae")); S.kutu("abgDuz", m, u, g + 1.2, 0.8, 0.5, 0.06, renk("#b9bdbc")); }
  }
  function kasnak() {
    const e = KA * Math.tan(PI / 8); for (let k = 0; k < 8; k++) { const M = duzM(C, AZ + (k * PI) / 4, KA, g); orgu(M, BH + 0.4, KH, () => [-e, e], { kaset: () => true, koyuP: 0.3 }); sacak(M, -e, e, KH, { sol: 0.41, sag: 0.41 }); }
    const y = KH + 0.43, q = KA + 0.02, L = [[KA + 0.32, y - 0.03], [q, y + 0.12]], H = TEP - 0.12 - y - 0.12; for (let i = 1; i <= 16; i++) { const f = (i / 16) * (PI / 2); L.push([Math.max(0.02, q * Math.cos(f)), y + 0.12 + H * Math.sin(f) ** 1.12]); } S.torna("abgKursun", C, L.map(([a, h]) => [a, g + h]), cep ? 32 : 64, R.kursun[0], 8, 0.25); dikis(S, "abgKursun", C, L.map(([a, h]) => [a, g + h]), 24, kar(R.kursun[1], 0.82), { q: 0.028, i0: 1 }); S.torna("abgKursun", C, [[0.3, g + TEP - 0.2], [0.24, g + TEP - 0.06], [0.02, g + TEP]], 14, kar(R.kursun[1], 0.85));
  }
  function cevre() {
    // Çimlikler: alçak taş bordür; ağaçlı olanın üstünde siyah demir parmaklık
    const bord = (p, q, par) => { const a = P(...p), b = P(...q), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; S.kutu("abgTas", m, u, g - 0.15, l + 0.2, 0.2, 0.33, R.tas2[0]); if (!par) return; const z = g + 0.18, at = (s, h) => [a[0] + u[0] * s, a[1] + u[1] * s, z + h]; for (const h of [0.08, 0.6, 0.76]) cubuk(S, "abgDemir", at(0, h), at(l, h), 0.013, R.demir, 5); const N = Math.round(l / (cep ? 0.22 : 0.13)); for (let i = 0; i <= N; i++) { const s = (i * l) / N, d = i % 14 === 0; cubuk(S, "abgDemir", at(s, 0), at(s, d ? 0.86 : 0.76), d ? 0.022 : 0.007, R.demir, 4); if (!cep && i < N && i % 2 === 0) { const c = at(s + l / N / 2, 0.68), M4 = new THREE.Matrix4().makeTranslation(c[0], c[2], -c[1]).multiply(new THREE.Matrix4().makeRotationY(Math.atan2(u[1], u[0]))); S.b("abgDemir").geo(new THREE.TorusGeometry(0.05, 0.008, 4, 10), M4, R.demir); } } };
    bord([-A - 0.2, 4], [-11, 4], 1); bord([-11, 4], [-11, -6.6], 1); bord([-11, -6.6], [-A - 0.2, -6.6], 1); bord([A + 1.6, 4.8], [A + 1.6, -A], 0); bord([PY + 0.2, 4.8], [A + 1.6, 4.8], 0);
    if (!cep) { const K = T_(["#5f7a3a", "#6d8a44", "#54702f"]); for (let i = 0; i < 90; i++) { const s = i % 3; ot(Y("Ot"), W(s ? -A - 0.3 - r() * 6.4 : A + 0.15 + r() * 1.3, s ? -6.3 + r() * 10 : -A + r() * 8.6, 0.02), 0.08 + r() * 0.1, r, K, 6); } }
  }
  // Komşu ahşap ev: sıvalı giriş katı, çıkmalı ahşap üst katlar (fotoğraftaki görünüşüyle, sadeleştirilmiş)
  function ahsapEv() {
    const z = g - 0.05, u = EV.u, L = EV.L, D = EV.W, yz = (m, l, d, k) => { const c = [[0, d / 2], [1, l / 2], [2, d / 2], [3, l / 2]][k], az = Math.atan2(u[0], u[1]) + PI + (k * PI) / 2 - PI / 2; return { M: duzM(m, az, c[1], z), w: k % 2 ? d : l }; };
    const kutle = (m, l, d, h0, h1, ah, pen) => { S.kutu(ah ? "abgAhsap" : "abgDuz", m, u, z + h0, l, d, h1 - h0, ah ? R.ahsap[0] : R.siva, 0.8); for (let k = 0; k < 4; k++) { const { M, w } = yz(m, l, d, k); if (ah) { for (let h = h0 + 0.1; h < h1; h += cep ? 0.36 : 0.18) kutu("abgAhsap", M, 0, h, w, 0.03, 0, 0.018, kar(sec(R.ahsap), 0.75 + r() * 0.2)); for (const s of [-1, 1]) kutu("abgAhsap", M, s * (w / 2 - 0.08), h0, 0.16, h1 - h0, 0, 0.035, kar(R.ahsap[1], 0.8)); } const N = pen(k, w); for (const [x, hw, y0, y1] of N) { pano("abgCam", M, D4(x - hw, x + hw, y0, y1), 0.03, renk("#30383b")); for (const s of [-1, 1]) kutu("abgAhsap", M, x + s * hw, y0, 0.1, y1 - y0, 0, 0.07, kar(R.ahsap[1], ah ? 0.7 : 0.9)); for (const h of [y0 - 0.06, (y0 + y1) / 2 + 0.15, y1]) kutu("abgAhsap", M, x, h, 2 * hw + 0.18, 0.08, 0, 0.075, kar(R.ahsap[1], 0.75)); kutu("abgAhsap", M, x, y0, 0.05, y1 - y0, 0, 0.055, R.ahsap[1]); } } };
    const cati = (m, l, d, h, yk) => { const v = [u, [-u[1], u[0]]], q = (a, b, k) => [m[0] + v[0][0] * a + v[1][0] * b, m[1] + v[0][1] * a + v[1][1] * b, z + k], e = 0.6, a = l / 2 + e, b = d / 2 + e, s = Math.max(0.05, a - b); S.kutu("abgAhsap", m, u, z + h - 0.1, 2 * a, 2 * b, 0.1, R.ahsap[1]); for (const [A0, B0, C0, D0] of [[q(-a, -b, h), q(a, -b, h), q(s, 0, h + yk), q(-s, 0, h + yk)], [q(a, b, h), q(-a, b, h), q(-s, 0, h + yk), q(s, 0, h + yk)], [q(a, -b, h), q(a, b, h), q(s, 0, h + yk), q(s, 0, h + yk)], [q(-a, b, h), q(-a, -b, h), q(-s, 0, h + yk), q(-s, 0, h + yk)]]) { const li = (p, k, f) => p.map((x, i) => x + (k[i] - x) * f), n1 = cep ? 14 : 30, m1 = cep ? 5 : 9; for (let j = 0; j < m1; j++) for (let i = 0; i < n1; i++) { const f0 = i / n1, f1 = (i + 0.93) / n1, k0 = j / m1, k1 = (j + 1) / m1, al = (f, k) => li(li(A0, B0, f), li(D0, C0, f), k), kal = (p, w) => [p[0], p[1], p[2] + w]; S.b("abgTugla").dort(kal(al(f0, k0), 0.07), kal(al(f1, k0), 0.07), kal(al(f1, k1), 0.02), kal(al(f0, k1), 0.02), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(sec(R.kiremit), 0.85 + r() * 0.25)); } S.b("abgTugla").dort(A0, B0, C0, D0, [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kiremit[3], 0.55)); } };
    kutle(EV.m, L, D, 0, 3.1, 0, (k, w) => (k === 0 ? [[-3, 0.8, 0.3, 2.5], [-0.8, 0.8, 0.3, 2.5], [1.8, 0.5, 0.05, 2.3]] : k === 3 ? [[-1.4, 0.75, 0.3, 2.5], [1.2, 0.5, 0.05, 2.3]] : [[0, 0.45, 1.1, 2.3]])); kutle(ev(-0.1, -0.15), L + 1.1, D + 1.1, 3.1, 5.9, 1, (k, w) => (k % 2 ? [-2.2, -0.9, 0.9, 2.2] : [-3.6, -2.3, -0.2, 1.1, 3.4]).map((x) => [x, 0.4, 3.85, 5.35])); cati(ev(-0.1, -0.15), L + 1.1, D + 1.1, 5.9, 1.5);
    const m2 = ev(1.6, 0.3); kutle(m2, 5.4, 5.2, 5.8, 8.6, 1, () => [-1.3, 0, 1.3].map((x) => [x, 0.38, 6.75, 8.05])); cati(m2, 5.4, 5.2, 8.6, 1.4);
  }
  o.yap = () => { turler(S, o); aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return (a > -12 && a < 12 && b > -9 && b < 20) || Math.hypot(...evIc(x, y)) < 8; }); govde(); kapi(); kasnak(); cevre(); ahsapEv(); };
  return o;
}
