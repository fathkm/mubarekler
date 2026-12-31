// ŞEYH ABDÜLKADİR EFENDİ TÜRBESİ (Eyüpsultan çarşısı): kesme küfeki duvar, yeşil lokma parmaklıklı tek pencere, üstünde yeşil sıva kuşağı ve kiremitli sundurma çatı.
// Dayanak: Commons'taki iki serbest fotoğraf (Ali Osman Dilekoğlu, 2026): sokak yüzü (kamera ve ölçüler ondan çözüldü) ve pencereden içerisi.
// Tahminler: odanın derinliği, yan ve arka yüzler, sokaktaki kesin yeri (haritada bu yapı ayrı çizili değildir). İki yandaki dükkânlar yazısız ve sadedir. Pencere üstündeki küçük levhanın yazısı kesin okunamadığı için boş bırakıldı.
// Fotoğraftaki sokak lambası ve çöp kutusu, yapının önünü kapattığı için çizilmedi.
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { orgu, dik, eskime, lokma, soMalzeme } from "./surici-orgu.js";
import { D4, mermerM, yerM, kufekiT, kufekiM } from "./pasa-ortak.js";
import { yonV, kupTasT, besikSanduka } from "./dort-turbe-ortak.js";
import { kavuk } from "./barok-ortak.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { ag, gozenek } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { eskit } from "./bursa-ortak.js";
import { cali } from "./vezir-ortak.js";
import { cepheM, kabaSivaT } from "./bulut-k-ortak.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { abkTas: { tane: 0.4, liken: 0.25, iz: 0.35, lk: [0.33, 0.32, 0.28] }, abkDuz: { tane: 0.35, liken: 0.2, iz: 0.35, lk: [0.33, 0.32, 0.28] }, abkMermer: { tane: 0.3, liken: 0.15, iz: 0.25, lk: [0.33, 0.32, 0.28] }, abkSiva: { tane: 0.3, liken: 0.12, iz: 0.4, lk: [0.33, 0.32, 0.28] } };

const AZ = 50, U0 = -3.86, U1 = 3.45, PW = 0.72, PA = 0.48, PB = 2.02, HK = 2.6, HY = 3.7, DR = -4.5, KD = 0.78; // yön; yüzün iki ucu; pencere; korniş altı; saçak; arka duvar; duvar kalınlığı
const isit = (L, k) => L.map((c) => [c[0] * k, c[1] * k, c[2] * k]);
const R = { tas: isit(T_(["#c1b8ac", "#c6beb3", "#bab1a5", "#cbc4ba", "#bdb2a6", "#c4bdb4"]), 1.55), harc: T_(["#a69d91"])[0], korn: isit(T_(["#b9b2a8"]), 1.45)[0], yesil: isit(T_(["#6a7566"]), 1.25)[0], oluk: T_(["#6d746b"])[0], demir: T_(["#2f7a4d"])[0], soveY: T_(["#2c6a45"])[0], boya: T_(["#e6e6e2"])[0], kir: T_(["#8a5a55", "#744a48", "#9a7068", "#6a4544", "#a88a80"]), krem: T_(["#cfc3a4"])[0], beyaz: T_(["#d5d7d8"])[0], kirmizi: T_(["#a32c3c"])[0], sari: isit(T_(["#efd286"]), 1.15)[0], tugla: T_(["#a8705c"])[0], siyah: T_(["#1b1c1e"])[0], cam: T_(["#39434a"])[0], ortuY: T_(["#8f9c62"])[0], ortuT: T_(["#2f7f92"])[0], ortuK: T_(["#173d35"])[0], sarik: T_(["#5a2f2b"])[0], yap: T_(["#3f5f33", "#4f7340", "#345229"]), cita: T_(["#a98a45"])[0], bordur: T_(["#6a6e74"])[0] };
// Gözenekli küfeki: ince delikler, seyrek yatay damar
const tasT = () => { const g = gozenek(), [c, x] = tuval(1024), r = rasgele(1604); x.drawImage(g, 0, 0, 1024, 1024); for (let i = 0; i < 3600; i++) { const X = r() * 1024, y = r() * 1024, w = 0.8 + r() ** 4 * 7, h = 0.5 + r() ** 3 * 1.9; x.fillStyle = `rgba(48,40,34,${0.18 + r() * 0.42})`; x.beginPath(); x.ellipse(X, y, w * 0.6, h, (r() - 0.5) * 0.5, 0, 7); x.fill(); } for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(90,78,66,${0.05 + r() * 0.1})`; x.fillRect(r() * 1024 - 80, r() * 1024, 60 + r() * 220, 1 + r() * 3); } eskit(c, x, 1611, 0.2); return c; };
const haliT = () => { const [c, x] = tuval(512), r = rasgele(1603); x.fillStyle = "#4c1f1f"; x.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const X = i * 64 + 32, Y = j * 64 + 32; x.fillStyle = (i + j) % 2 ? "#5f2a26" : "#371a20"; x.beginPath(); x.moveTo(X, Y - 26); x.quadraticCurveTo(X + 26, Y, X, Y + 26); x.quadraticCurveTo(X - 26, Y, X, Y - 26); x.fill(); for (let k = 0; k < 8; k++) { const a = (k * PI) / 4 + 0.2; x.fillStyle = "#6f4a3c"; x.beginPath(); x.ellipse(X + 9 * Math.cos(a), Y + 9 * Math.sin(a), 5, 2.2, a, 0, 7); x.fill(); } } for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.5 ? "rgba(20,8,8,.2)" : "rgba(220,180,150,.1)"; x.fillRect(r() * 512, r() * 512, 2, 1); } return c; };
const parkeT = () => { const [c, x] = tuval(1024), r = rasgele(1606); x.fillStyle = "#4c555c"; x.fillRect(0, 0, 1024, 1024); for (let j = 0; j < 40; j++) for (let i = -1; i < 20; i++) { const g = 118 + r() * 34; x.fillStyle = `rgb(${g * 0.9},${g},${g * 1.05})`; x.fillRect(i * 51.2 + (j % 2) * 25.6 + 1.5, j * 25.6 + 1.5, 48, 22.5); } eskit(c, x, 1607, 0.14); return c; };
const ic = (d, o = {}) => { return Mt({ map: d, roughness: 0.92, emissive: "#ffffff", emissiveMap: d, emissiveIntensity: 0.03, ...o }); };
const malz = (cep) => soMalzeme("abk", cep, 1603, (Y) => { const m = doku(Y(tasT()), { tam: true }), sv = doku(Y(kabaSivaT(1605)), { tam: true }), iz = doku(Y(kufekiT(1608, 0.5)), { tam: true }); return { abkTas: kufekiM(m), abkDuz: kufekiM(m), abkMermer: mermerM(Y, 1609, "#e6ebf0", 0.7), abkSiva: Mt({ map: sv, roughness: 0.95 }), abkBoya: Mt({ roughness: 0.55 }), abkDemir: Mt({ roughness: 0.5, metalness: 0.15 }), abkCam: Mt({ color: "#28323a", roughness: 0.12, metalness: 0.35 }), abkKiremit: Mt({ roughness: 0.92 }), abkOt: Mt({ roughness: 1 }), abkIcSiva: ic(iz), abkIcKumas: ic(iz, { roughness: 0.85 }), abkIcAhsap: ic(iz, { roughness: 0.5, emissiveIntensity: 0.03 }), abkSarik: Mt({ color: "#4d2623", roughness: 0.9 }), abkHali: ic(doku(Y(haliT()), { tam: true }), { emissiveIntensity: 0.02 }), abkParke: yerM(Y, parkeT()), abkKaldirim: yerM(Y, kupTasT(1610, [150, 152, 156], { sira: 10, en: [150, 210], derz: "#7d8084", renkO: 5 })) }; });

export function seyhAbdulkadir(S) {
  const n = yonV(AZ), O = [-0.3 * (n[0] + n[1]), 0.3 * (n[0] - n[1])], g = S.ham(...O) + 0.06, r = rasgele(1603), cep = !!S.cep, M = cepheM(O, AZ, g), Q = M.q, W = (u, d, h) => M(u, h, d), B = [1, 1, 1];
  const yer = (x, y, h) => { const [u, d] = M.ters(x, y), e = Math.hypot(Math.max(0, -11 - u, u - 11), Math.max(0, -5 - d, d - 9)), q = Math.min(1, e / 7), z = g - 0.05; return z + (h - z) * q * q * (3 - 2 * q); }, dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
  const o = {
    C: O, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(-0.2, -1), yari: 5, on: yonV(AZ), tepe: 5.2, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, icMalzeme: () => yasli(malz(cep), YAS), yama: { m: Q(0, 2), y: 16 }, yayDar: [-8, 7], yer,
    serbest: (x, y) => { const [u, d] = M.ters(x, y); return u > -7.4 && u < 7.9 && d < 0.5 && d > -9 ? false : undefined; },
    dolu: [[Q(-7.25, 0), Q(-7.25, -5), Q(7.4, -5), Q(7.4, 0)]], alan: [], agac: [],
    sil: (b) => { const [u, d] = M.ters(...b.m); return (u > -7 && u < 8 && d > -14 && d < 0.5 && !(u > 7.2)) || (u > -9 && u < 14 && d > 6 && d < 18); }, // arkadaki sarı yapı yeniden çizilir; karşıdaki iki ev bakış için kaldırılır
    yuru: [...Q(-3, 4.5), ...Q(0, 1.4)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 12 : 16)), e: k ? 0.13 : 0.09, d: k ? 14.5 : 10.6 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-4.6, 6.6, 1.75), W(-3.6, 5.2, 1.7)], bak: M(-0.3, 1.75), ad: "Şeyh Abdülkadir Efendi Türbesi", yazi: "Şeyh Abdülkadir Efendi, Sultan I. Ahmed’in imamı ve Osmanlı’nın ilk şeyhülkurrâsıydı. Bu sade kesme taş türbeyi 1603’te kendisi yaptırdı. Sokak yüzü fotoğrafa göre çizildi; yanları, arkası ve sokaktaki yeri yaklaşıktır." },
    { yol: [W(-0.9, 3.4, 1.7), W(-0.2, 2.5, 1.66)], bak: M(0, 1.45), ad: "Yeşil parmaklıklı pencere", yazi: "Kaynağa göre türbenin yanındaki sebil, pencerelerinden biridir. Bugün sokağa yeşil demir parmaklıklı tek pencere bakar. Üstteki küçük levhanın yazısı kesin okunamadığı için boş bırakıldı." },
    { yol: [W(0.3, 0.95, 1.56), W(0.262, 0.05, 1.53)], bak: dikMi() ? M(-0.3, 0.72, -2.9) : M(-0.12, 0.85, -2.9), ad: "Pencereden", yazi: "İçeride tek sanduka vardır; örtüleri yeşil ve turkuazdır. Şeyh Abdülkadir Efendi 1606’da vefat etti. Sokaktan bakılarak burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "abk", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar, kutu } = T;
  // Yüzleri iki noktadan kuran düz duvar: (a → b) soldan sağa bakılır
  const duvar = (ad, a, b, h0, h1, c, uv = 4) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y(ad).dort(W(...a, h0), W(...b, h0), W(...b, h1), W(...a, h1), [0, h0 / uv, l / uv, h0 / uv, l / uv, h1 / uv, 0, h1 / uv], c); }, tavan = (ad, u0, u1, d0, d1, h, c) => Y(ad).duz([Q(u0, d1), Q(u1, d1), Q(u1, d0), Q(u0, d0)].reverse(), null, g + h, c, 4), blok = (ad, u0, u1, d0, d1, h0, h1, c) => { duvar(ad, [u0, d1], [u1, d1], h0, h1, c); duvar(ad, [u1, d1], [u1, d0], h0, h1, kar(c, 0.85)); duvar(ad, [u0, d0], [u0, d1], h0, h1, kar(c, 0.9)); };
  function yuz() {
    const ton = eskime(r, { H: HK, ak: 0.2, nem: 0.28, leke: 0.16, nemH: 0.8, akH: 1.4 }), pn = [dik(0, PW, PA, PB), dik(0.03, 0.95, PB, PB + 0.19)], op = { K: R.tas, harc: R.harc, r, ton, ince: !cep, g: 0.0018, kose: 0.013, oyn: 0.004, pah: 0.006, kal: [-0.003, 0.008], dip: -0.007, ara: 0.07, boy: cep ? [0.36, 0.48] : [0.27, 0.4], en: cep ? [0.7, 1.4] : [0.45, 1.35] };
    orgu(Y("Tas"), Y("Harc"), M, { ...op, u0: U0, u1: U1, h0: -0.35, h1: HK, delik: pn }); const N = (s, h, d = 0) => M(U1 + d, h, -s); orgu(Y("Tas"), Y("Harc"), N, { ...op, u0: 0, u1: 1.4, h0: -0.35, h1: HK, delik: [] });
    kutu("abkTas", M, 0.03, PB + 0.003, 1.9, 0.185, -0.2, 0.012, R.tas[3]); kutu("abkTas", M, 0, PA - 0.13, 1.66, 0.13, -0.2, 0.05, kar(R.tas[1], 0.95));
    // Pencere: yeşil boyalı yanlar, lokma parmaklık
    const p = D4(-PW, PW, PA, PB); yanlar("abkSiva", M, [...p, p[0]], 0.004, -0.62, R.soveY); lokma(S, "abkDemir", M, -PW, PW, PA, PB, -0.06, R.demir, { a: 0.135, q: 0.0105, k: 0.019 });
    // Mermer levha: yazısı kesin okunamadığı için boş
    kutu("abkMermer", M, -0.01, 2.225, 0.72, 0.37, 0, 0.03, B); { const c = T_(["#9aa6b2"])[0]; for (const [a, b] of [[[-0.34, 2.25], [0.32, 2.25]], [[0.32, 2.25], [0.32, 2.57]], [[0.32, 2.57], [-0.34, 2.57]], [[-0.34, 2.57], [-0.34, 2.25]]]) cubuk(S, "abkBoya", M(...a, 0.031), M(...b, 0.031), 0.004, c, 4); }
    // Taş korniş: parça parça, altı kaval
    const K = [[0, HK - 0.04], [0.03, HK], [0.045, HK + 0.06], [0.09, HK + 0.12], [0.15, HK + 0.15], [0.155, HK + 0.165], [0.16, HK + 0.25], [0.02, HK + 0.29]]; let u = U0; while (u < U1 - 0.05) { const b = u + 0.95 + r() * 0.35 > U1 - 0.4 ? U1 + 0.02 : u + 0.95 + r() * 0.35, t = 0.92 + r() * 0.14, oy = (r() - 0.5) * 0.015, a = u; ag(Y("Tas"), (i, j) => M(a + 0.006 + (b - a - 0.012) * i, K[j][1] + oy, K[j][0]), 1, K.length - 1, (i, j) => kar(R.korn, t * [0.6, 0.62, 0.7, 0.72, 0.8, 1, 1.05, 1][j]), (i, j) => [(a + (b - a) * i) / 4, j * 0.03]); if (b < U1) kutu("abkHarc", M, b, HK - 0.02, 0.012, 0.27, 0, 0.1, kar(R.harc, 0.5)); u = b; }
    // Yeşil sıva kuşağı, oluk, boru
    duvar("Siva", [U0, -0.02], [U1, -0.02], HK + 0.24, HY, R.yesil); { const p = [[-0.02, HK], [-4.8, HK], [-4.8, HY + 0.98], [-0.02, HY + 0.05]].map(([q, h]) => W(U1, q, h)); Y("Siva").dort(...p, [0, 0.6, 1.2, 0.6, 1.2, 1.2, 0, 0.9], kar(R.yesil, 0.9)); } kutu("abkBoya", M, (U0 + U1) / 2, HY - 0.1, U1 - U0 + 0.3, 0.04, -0.05, 0.24, kar(R.oluk, 0.7)); kutu("abkSiva", M, (U0 + U1) / 2, HY - 0.08, U1 - U0 + 0.34, 0.14, 0.2, 0.33, R.oluk); const bo = [[-3.55, HY - 0.06, 0.24], [-3.6, HY - 0.3, 0.1], [-3.52, 3.2, 0.1], [-3.56, 2.8, 0.1], [-3.62, 2.62, 0.22], [-3.63, 2.55, 0.22]]; for (let i = 1; i < bo.length; i++) cubuk(S, "abkBoya", M(...bo[i - 1]), M(...bo[i]), 0.045, kar(R.oluk, 0.75), 9);
    // Kiremit çatı: öne eğimli
    const e0 = -0.2, a = M(U0 - 0.14, HY + 0.05, 0.36), b = M(U1 + 0.16, HY + 0.05, 0.36), t = M((U0 + U1) / 2 + 0.01, HY + 1.05, DR - 0.3), E = egik(a, b, t); void e0; kiremit(Y("Kiremit"), E, E.L, () => E.l / 2, r, () => kar(R.kir[(r() * 5) | 0], 0.9 + r() * 0.3), { en: 0.165, boy: 0.3, k: cep ? 3 : 5 });
  }
  function oda() {
    const u0 = -3.2, u1 = 2.9, d1 = -KD, H = 2.85, s = kar(R.beyaz, 0.42), z = 0.12, X = (u, d, h) => W(u, d, h), dz = (a, b, h0, h1, c, ad = "IcSiva") => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y(ad).dort(X(...a, h0), X(...b, h0), X(...b, h1), X(...a, h1), [0, 0, l / 4, 0, l / 4, (h1 - h0) / 4, 0, (h1 - h0) / 4], c); };
    dz([u0, DR], [u1, DR], z, H, kar(s, 0.9)); dz([u0, d1], [u0, DR], z, H, kar(s, 0.8)); dz([u1, DR], [u1, d1], z, H, kar(s, 0.8)); for (const [a, b, h0, h1] of [[u1, PW, z, H], [-PW, u0, z, H], [PW, -PW, z, PA], [PW, -PW, PB, H]]) dz([a, d1], [b, d1], h0, h1, kar(s, 0.7)); Y("Hali").duz([Q(u0, d1), Q(u1, d1), Q(u1, DR), Q(u0, DR)].reverse(), null, g + z, B, 1.6); Y("IcSiva").duz([Q(u0, d1), Q(u1, d1), Q(u1, DR), Q(u0, DR)], null, g + H, kar(s, 0.75), 4);
    // Beyaz doğrama: sol kanat kapalı, sağ kanat içeri açık
    { const kn = (N, a, b) => { const w = 0.065, c = R.boya, kt = (u, h, ww, hh, d0 = -0.03, d1b = 0.02, k = 1) => kutu("abkIcAhsap", N, u, h, ww, hh, d0, d1b, kar(c, k)), m = (a + b) / 2, hm = 1.02, hs = PB - 0.02; kt(a + w / 2, PA, w, hs - PA); kt(b - w / 2, PA, w, hs - PA); for (const h of [PA, hm, hs - 0.09]) kt(m, h, b - a, h === hm ? 0.085 : 0.08); for (const f of [1 / 3, 2 / 3]) kt(a + (b - a) * f, PA, 0.05, hm - PA); }, D = -0.66; kn((u, h, d = 0) => M(u, h, D + d), -PW, 0.0); kn((u, h, d = 0) => { const s2 = PW - u, a = 1.2; return M(PW - 0.02 - s2 * Math.cos(a) - d * Math.sin(a), h, D - s2 * Math.sin(a) + d * Math.cos(a)); }, 0.0, PW); }
    // Sanduka: ayak ucu pencereye yakın, baş ucu arkada
    const A = [-0.38, -1.95], e = [Math.sin(0.06), -Math.cos(0.06)], V = (s2, t, h) => X(A[0] + e[0] * s2 + e[1] * -t * -1, A[1] + e[1] * s2 - e[0] * t * -1, z + h), k = (a, b, w, h, tp, c, q) => besikSanduka(S, "abkIcKumas", (s2, t, hh) => V(a + s2, t, hh), { L: b - a, w, h, t: tp, renk: c, serit: q, kal: 0.007 }); k(0, 2.0, 0.36, 0.42, 0.74, R.ortuK, null); k(0.03, 0.72, 0.372, 0.435, 0.757, R.ortuY, kar(R.ortuK, 0.8)); k(0.72, 1.3, 0.374, 0.437, 0.76, R.ortuT, kar(R.ortuK, 0.8)); k(1.3, 1.97, 0.372, 0.435, 0.757, T_(["#5d6476"])[0], kar(R.ortuK, 0.8)); const p = V(1.78, 0, 0.78); cubuk(S, "abkIcAhsap", V(1.78, 0, 0.6), V(1.78, 0, 0.8), 0.05, R.sarik, 8); kavuk(S, [p[0], p[1]], p[2] - 0.05, 0.52, "abkSarik", "abkSarik", { n: 7 });
    // Arka duvardaki iki çerçeve: yazıları okunmadığı için içleri düz
    for (const [u, h, w, hh, c] of [[-0.02, 1.62, 0.4, 0.44, R.cita], [-0.5, 1.68, 0.34, 0.46, T_(["#4a3c2a"])[0]]]) { const N = (x, y, d = 0) => M(u + x, h + y, DR + 0.02 + d); kutu("abkIcAhsap", N, 0, 0, w + 0.08, hh + 0.08, -0.015, 0.012, c); kutu("abkIcAhsap", N, 0, 0.04, w, hh, 0.01, 0.016, T_(["#1f1d1a"])[0]); for (const q of [0.045, 0.07]) { const P = [[-w / 2 + q, 0.04 + q], [w / 2 - q, 0.04 + q], [w / 2 - q, 0.04 + hh - q], [-w / 2 + q, 0.04 + hh - q]]; P.forEach((v, i) => cubuk(S, "abkIcAhsap", N(...v, 0.018), N(...P[(i + 1) % 4], 0.018), 0.004, kar(R.cita, 0.8), 4)); } }
  }
  function cevre() {
    // Soldaki dükkân: krem kepenk, beyaz ayak, düz kırmızı alın
    const u0 = -7.25, u1 = U0; duvar("Boya", [u0, 0.02], [u1 - 0.55, 0.02], -0.3, 2.75, R.krem); for (let i = 0; i < 28; i++) kutu("abkBoya", M, (u0 + u1 - 0.55) / 2, 0.05 + i * 0.098, u1 - 0.55 - u0, 0.012, 0.02, 0.032, kar(R.krem, 0.72)); kutu("abkBoya", M, u1 - 0.29, -0.3, 0.5, 3.1, -0.1, 0.22, R.beyaz); kutu("abkBoya", M, (u0 + u1) / 2 - 0.02, 2.75, u1 - u0, 0.12, 0, 0.5, kar(R.beyaz, 0.8)); kutu("abkBoya", M, (u0 + u1) / 2 - 0.02, 2.86, u1 - u0, 1.75, -0.1, 0.42, R.kirmizi); blok("Siva", u0, u1, -9, 0, -0.3, 4.75, R.beyaz); tavan("Siva", u0, u1, -9, 0, 4.75, kar(R.beyaz, 0.7)); kutu("abkBoya", M, u1 + 0.03, HK + 0.3, 0.05, 1.9, -0.5, 0.02, R.siyah);
    // Sağdaki alçak yapı: camlı ön yüz, üstünde beyaz korkuluklu teras
    const a = U1, b = 7.5, d = -1.3; blok("Siva", a, b, -9, d, -0.3, 3.35, R.beyaz); tavan("Siva", a, b, -9, d, 3.35, kar(R.beyaz, 0.75)); pano("abkCam", (u, h, q = 0) => M(u, h, d + 0.02 + q), D4(a + 0.35, b - 0.3, 0.35, 2.5), 0); for (let i = 0; i <= 4; i++) kutu("abkBoya", M, a + 0.35 + ((b - a - 0.65) * i) / 4, 0.3, 0.07, 2.25, d, d + 0.06, R.siyah); for (const h of [0.3, 1.9, 2.5]) kutu("abkBoya", M, (a + b) / 2 + 0.02, h, b - a - 0.6, 0.07, d, d + 0.06, R.siyah); for (const h of [3.65, 3.95, 4.25]) cubuk(S, "abkBoya", M(a + 0.1, h, d - 0.05), M(b, h, d - 0.05), 0.018, R.beyaz, 5); for (let i = 0; i <= 4; i++) cubuk(S, "abkBoya", M(a + 0.1 + ((b - a - 0.1) * i) / 4, 3.35, d - 0.05), M(a + 0.1 + ((b - a - 0.1) * i) / 4, 4.27, d - 0.05), 0.022, R.beyaz, 5);
    // Arkadaki sarı yapı ve solundaki tuğla bölüm
    blok("Siva", -1.4, U1 + 0.3, -15.5, -4.95, 0, 9.2, R.sari); tavan("Siva", -1.4, U1 + 0.3, -15.5, -4.95, 9.2, kar(R.sari, 0.6)); kutu("abkBoya", M, U1 / 2 - 0.55, 9.15, U1 + 1.9, 0.16, -5.1, -4.7, kar(R.beyaz, 0.8)); blok("Siva", U1 + 0.3, 7.2, -15.5, -6.2, 0, 8.8, R.sari); tavan("Siva", U1 + 0.3, 7.2, -15.5, -6.2, 8.8, kar(R.sari, 0.6)); for (const h of [4.3, 6.6]) { pano("abkCam", (u, y, q = 0) => M(u, y, -6.17 + q), D4(U1 + 0.7, 6.9, h, h + 1.5), 0); for (let i = 0; i <= 3; i++) kutu("abkBoya", M, U1 + 0.7 + ((6.2 - U1) * i) / 3, h, 0.06, 1.5, -6.18, -6.12, R.beyaz); } blok("Siva", U0, -1.4, -12, -5.6, 0, 6.1, R.tugla); tavan("Siva", U0, -1.4, -12, -5.6, 6.1, kar(R.tugla, 0.7)); for (const u of [-3.1, -2.2]) S.torna("abkBoya", Q(u, -6.4), [[0.09, g + 6.1], [0.09, g + 6.6], [0.16, g + 6.62], [0.16, g + 6.7], [0.02, g + 6.78]], 10, kar(R.oluk, 1.2));
    // Kaldırım, bordür, parke yol, babalar
    const yz = (ad, d0, d1, h, c, k) => { for (let u = -11; u < 11; u += 2) { const p = (x, y) => { const q = Q(x, y); return [q[0], q[1], g + h]; }; Y(ad).dort(p(u, d1), p(u + 2, d1), p(u + 2, d0), p(u, d0), [u / k, d1 / k, (u + 2) / k, d1 / k, (u + 2) / k, d0 / k, u / k, d0 / k], c); } }; yz("Kaldirim", -1.4, 1.95, 0, isit([B], 1.1)[0], 4); yz("Duz", 1.95, 2.3, 0.004, R.bordur, 4); yz("Parke", 2.3, 9, -0.012, B, 4);
    for (const u of [-6.2, -4.11, -2.1, -0.02, 2.05, 4.1, 6.15]) { const p = Q(u, 2.0), z = g; S.torna("abkBoya", p, [[0.14, z], [0.14, z + 0.04], [0.085, z + 0.08], [0.07, z + 0.25], [0.064, z + 0.66], [0.058, z + 0.7], [0.004, z + 0.71]], 14, R.siyah); }
    for (let i = 0; i < (cep ? 3 : 9); i++) cali(S, "abk", Q(U1 + 0.08 + r() * 0.35, -0.35 + r() * 0.25), g + 1.35 + r() * 1.0, { R: 0.24 + r() * 0.1, H: 0.28 + r() * 0.12, n: cep ? 80 : 240, L: R.yap, r, boy: 0.05 }); cubuk(S, "abkBoya", M(U1 + 0.2, 0, -0.3), M(U1 + 0.22, 1.5, -0.3), 0.02, T_(["#5a4a38"])[0], 6);
  }
  o.yap = () => { const bos = (x, y) => { const [u, d] = M.ters(x, y); return u > -12 && u < 12 && d > -16 && d < 12; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); yuz(); oda(); cevre(); };
  return o;
}
