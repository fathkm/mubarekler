// HAS YUNUS BEY TÜRBESİ (Haydar, Rızapaşa Yokuşu'nun başı): taş ve tuğla sıralı, tek yüzü sokağa açılan küçük yapı. Üstte tuğla kirpi saçak, solda yeşil parmaklıklı pencere, sağda kapı; önünde yeşil korkuluk ve çiçeklikler.
// Dayanak: Commons'taki tek serbest fotoğraf. Ölçüler fotoğrafın kamera çözümünden (tuğla sıralarının uçları, pencere, kapı; ortalama sapma 1,3 piksel), yer kayıttaki noktadan, yön sokaktan.
// Tahminler: derinlik, komşu yapıların fotoğrafa girmeyen bölümleri. Öndeki çıplak ağaç cepheyi örttüğü için konulmadı. Soldaki levhada iki satırın rakamları kesin okunamadı, o satırlar boş bırakıldı.
// Yerel eksen: a cepheye bakanın sağına (batı), b sokağa (kuzey), h yukarı; (0, 0) cephenin sol dibi.
import { ciplak } from "./bulut-c-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, profil } from "./cimcime-ortak.js";
import { dik, eskime, testere } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval } from "./dokular.js";
import { renk } from "./yapi.js";
import { eskit } from "./bursa-ortak.js";
import { siraOr, eMalzeme, levhaM, doseme, izSer, saydam, asinmaT, parkeT, yerM } from "./bulut-e-ortak.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { hybTas: { tane: 0.4, liken: 0.28, iz: 0.4, ton: [1.04, 1.03, 1], lk: [0.33, 0.32, 0.28] }, hybDuz: { tane: 0.35, liken: 0.2, iz: 0.35, lk: [0.33, 0.32, 0.28] }, hybMermer: { tane: 0.35, liken: 0.2, iz: 0.3, lk: [0.33, 0.32, 0.28] } };

const AZ = 353, L = 4.23, HU = 3.82, HO = 4.1; // cephe eni, saçak altı, oluk
const BANT = [0.27, 0.61, 0.95, 1.33, 1.62, 1.97, 2.3, 2.66, 2.99, 3.27, 3.61], BB = 0.135; // tuğla kuşaklarının alt kotları ve yüksekliği
const R = {
  tas: T_(["#fdeed6", "#f6e6cd", "#fff4de", "#ecdcc4", "#f8e7cb"]).map((c) => kar(c, 1.28)), harc: renk("#cfc0a8"), tugla: T_(["#b0705f", "#a36453", "#bb7f6e", "#955a4b"]), tuglaK: T_(["#6d3329", "#5c2b24", "#7a3c30"]), demir: renk("#2d5a3f"), kapi: renk("#335a42"), beyaz: renk("#fbf0dc"), siva: renk("#d8cbb6"), gri: renk("#a9a698"), kafe: renk("#f0e6d5"),
  turuncu: renk("#c4552f"), ahsap: renk("#a06a48"), ahsapK: renk("#6a4c38"), boru: renk("#8c9187"), boruB: renk("#dfdacd"), tabela: renk("#4d4a3a"), saksi: renk("#e3d9c6"), set: T_(["#c9bda6", "#bbae97", "#d4c9b3", "#ada18c"]), setH: renk("#a89b86"), cicek: T_(["#a9c4de", "#c8d3ea", "#e7dfe6", "#d8bcd3", "#8fb2d6", "#f0ece4"]), camgobegi: T_(["#5cb6cc", "#7cc6d6", "#a8d2dc", "#c9c7e2"]), yaprak: T_(["#5f7a3f", "#6f8a48"])
};
const levhaT = (w, h, satir, boy) => { const [c, x] = tuval(w, h); x.fillStyle = "#d9d3c8"; x.fillRect(0, 0, w, h); eskit(c, x, 77, 0.12); x.fillStyle = "#2b2926"; x.textAlign = "center"; x.textBaseline = "middle"; satir.forEach((t, i) => { if (!t) return; x.font = `600 ${boy}px "DejaVu Sans", Verdana, sans-serif`; x.fillText(t, w / 2, (h * (i + 1)) / (satir.length + 1), w * 0.88); }); x.fillStyle = "#6d675e"; for (const [a, b] of [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]]) { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); } return c; };
const hyMalzeme = (cep) => eMalzeme("hyb", cep, 1952, (Y) => ({ hybYarik: saydam(asinmaT(1953, { n: 260, kuv: 0.9 })), hybLev1: levhaM(levhaT(1024, 540, ["HAMİ OĞULLARI", "KABİLE REİSİN KARDEŞİ", "OTLUK BELİ SAVAŞINDA", "ŞEHİT OLMUŞTUR", "", "DERYA KAPTANLIĞI YAPMIŞTIR", ""], 50), cep, { roughness: 0.7 }), hybLev2: levhaM(levhaT(640, 560, ["FATİH DEVRİ", "KAPTANI", "DERYALARINDAN", "HAS YUNUS PAŞA", "RUHUNA FATİHA"], 58), cep, { roughness: 0.7 }), hybCamY: Mt({ color: "#2c3636", roughness: 0.12, metalness: 0.3 }), hybIc: Mt({ color: "#191b18", roughness: 1 }), hybParke: yerM(Y(parkeT(["#b3a894", "#a89d8a", "#bdb29e", "#a0957f"], "#6f6757", 71, [64, 42.66]))) }));

export function hasYunusBey(S) {
  const X = eksen(S, [2.4, 2.0], AZ, [10, 9], 0.06), { P, ab, W, g, hat, Q, n: n0, t: t0 } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 4.5, tepe: 5.2, icMalzeme: () => yasli(hyMalzeme(cep), YAS), icKat: g, merkez: P(2.1, -0.6), hedefKay: [n0[0] * 0.6, n0[1] * 0.6], bakisAyar: { u: -0.12, e: 0.02, d: 8.4, dik: { s: -0.05, e: 0.04, d: 11.5 } }, yayDar: [-8, 8], vakit: "ogle",
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b < 1.75 && b > -8 && a > -5 && a < 8) return a > 3.25 && a < 4.1 && b > 0.35; if (b >= 1.75 && b < 11 && a > -7 && a < 9) return true; return undefined; },
    dolu: [Q(-0.6, L, -5.5, 0), Q(-0.6, 2.95, 1.5, 1.8)], sil: (b) => { const [a, c] = ab(...b.m); return a > -5 && a < 8.5 && c > -6 && c < 2; },
    alan: [["tasZ", Q(-7, 9, 0, 9)]], yuru: [...P(0.5, 6), ...P(3.5, 2.6)]
  });
  o.ziyaret = () => [
    { yol: [W(0.4, 7.4, 1.65), W(1.3, 5.9, 1.6)], bak: W(2.1, 0, 2.15), ad: "Has Yunus Bey Türbesi", yazi: "Süleymaniye’nin alt tarafında, Rızapaşa Yokuşu’nun başındadır. Önceleri Hacı Yûnus Baba Türbesi diye bilinirdi; Has Yunus Bey’e ait olduğu düşünülerek 1952’de yenilendi. Araştırmacılar onun kabrinin Enez’de olduğunu belirtir." },
    { yol: [W(0.6, 4, 1.6), W(1.2, 2.5, 1.6)], bak: W(1.25, 0, 2.1), ad: "Pencere ve levhalar", yazi: "Taş sıraları arasında ikişer sıra tuğla vardır. Pencerenin sağındaki levhada “Fatih devri kaptanı deryalarından Has Yunus Paşa ruhuna Fatiha” yazar. Soldaki levhada fotoğraftan kesin okunamayan tarih satırları boş bırakıldı." },
    { yol: [W(3.0, 3.6, 1.6), W(3.55, 2.3, 1.6)], bak: W(3.1, -0.2, 1.35), ad: "Kapı", yazi: "Kapının üstünde taş hafifletme kemeri vardır. İçinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "hyb", o, R.tas, R.harc, 1952); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, M = hat([0, 0], [L, 0]), tas = (k = 1) => kar(sec(R.tas), k * (0.96 + r() * 0.07));
  const PW = [0.84, 1.65, 1.21, 2.32], KW = [1.02, 1.47, 3.21, 3.66], DW = [2.71, 3.5, 0, 2.0];

  function cephe() {
    const ton = eskime(r, { H: HU, ak: 0.2, nem: 0.24, leke: 0.16, akH: 1, nemH: 0.6 }), H = [-0.4]; for (const b of BANT) H.push(b, b + BB); H.push(HU + 0.05);
    // Tuğlasız taş alanlar: pencere ve kapı çevresi
    const A = [[0.6, 1.9, 1.05, 2.655], [2.48, 3.72, -0.4, 2.3], [KW[0], KW[1], KW[2], KW[3]]], dl = A.map(([a, b, c, d]) => dik((a + b) / 2, (b - a) / 2, c, d));
    // Taş sıraları kuşakların arasına, tuğla kuşaklar aralarına
    for (let i = 0; i + 1 < H.length; i += 2) siraOr(T, R.tas, R.harc, M, -0.24, L, [H[i], H[i + 1]], dl, { ton, en: cep ? [0.6, 1.2] : [0.4, 0.95] });
    pano("hybTas", M, D4(-0.24, L, -0.4, HU + 0.05), -0.004, kar(R.tas[1], 0.97), undefined, A.map(([a, b, c, d]) => D4(a, b, c, d)));
    BANT.forEach((h) => { let S0 = [[-0.04, L]]; for (const [a, b, c, d] of A) if (h + BB > c + 0.02 && h < d - 0.02) S0 = S0.flatMap(([p, q]) => (b <= p || a >= q ? [[p, q]] : [[p, Math.max(p, a - r() * 0.05)], [Math.min(q, b + r() * 0.05), q]])).filter(([p, q]) => q - p > 0.04); for (const [p, q] of S0) for (let j = 0; j < 2; j++) { let u = p; while (u < q - 0.01) { let w = 0.24 + r() * 0.16; if (u + w > q - 0.1) w = q - u; const y = h + 0.012 + j * 0.062, c = kar(sec(R.tugla), (0.95 + r() * 0.3) * ton(u, h)); kutu("hybTugla", M, u + w / 2, y, w - 0.006, 0.05, -0.02, 0.004 + r() * 0.006, c); u += w; } } });
    pencere(); kapi(); levhalar();
    pano("hybYarik", M, D4(0, 0.6, 0, HU), 0.012, [1, 1, 1], (u, h) => [u / 2, h / 2]); pano("hybYarik", M, D4(1.9, 2.48, 0, HU), 0.012, [1, 1, 1], (u, h) => [u / 2, h / 2]); izSer(T, "hybIz", M, 0, L, 2.9, HU, { d: 0.013, w: 7 }); izSer(T, "hybNem", M, 0, 2.48, -0.05, 0.9, { d: 0.013, w: 4.5 });
  }
  // Taş çerçeveli açıklık: x orta, w yarı en; kemer yalın çizgi olarak
  function taslar(a, b, h0, h1, delik, kem) {
    const [d0, d1, c0, c1] = delik, x = (d0 + d1) / 2, [ky, kh, kw, us] = kem, blok = (p, k, d = 0.005) => { pano("hybTas", M, p, d, tas(k)); };
    // Söve taşları, lento, hafifletme kemerinin taşları
    const bl = (u0, u1, y0, y1) => { if (u1 - u0 > 0.02 && y1 - y0 > 0.02) blok(D4(u0 + 0.002, u1 - 0.002, y0 + 0.002, y1 - 0.002)); }; pano("hybHarc", M, D4(a, b, h0, h1), -0.004, R.harc, undefined, [D4(d0, d1, c0, c1)]);
    let y = h0; while (y < c1 - 0.02) { let e = Math.min(c1, y + 0.36 + r() * 0.22); if (c1 - e < 0.2) e = c1; bl(a, d0, y, e); const e2 = e; bl(d1, b, y, e2); y = e; } if (c0 > h0 + 0.02) bl(d0, d1, h0, c0);
    // Lento: üstü kemer altına uyan tek taş; üstünde dıştan da yaya uyan altı kama taş, tuğla kuşaklar bu yaya dayanıp kesilir
    const yay = (n) => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [x + t * kw, ky + kh * (1 - t * t)]; }), N = yay(16); blok([[a, c1 + 0.002], [b, c1 + 0.002], [b, h1], [x + kw + 0.03, h1], ...N.slice().reverse(), [x - kw - 0.03, h1], [a, h1]], 1.0);
    const n = 6, ic = (t) => [x + t * kw, ky + kh * (1 - t * t) + 0.004], dis = (t) => [x + t * kw * 1.1, us - 0.24 * t * t], D2 = 0.016; pano("hybHarc", M, [...Array.from({ length: 13 }, (_, i) => ic(-1 + i / 6)), ...Array.from({ length: 13 }, (_, i) => dis(1 - i / 6))], D2 - 0.003, kar(R.harc, 0.9));
    for (let i = 0; i < n; i++) { const t0a = -1 + (2 * i) / n, t1 = -1 + (2 * (i + 1)) / n, m = (t0a + t1) / 2, q = (p, s) => [p[0] + s * 0.003, p[1]]; blok([q(ic(t0a), 1), ic(m), q(ic(t1), -1), q(dis(t1), -1), dis(m), q(dis(t0a), 1)], 0.98 + r() * 0.08, D2); }
    profil(Y("Duz"), M, N, [[-0.012, 0.004, 0.55], [-0.004, 0.026, 0.95], [0.012, 0.026, 0.9], [0.016, 0.016, 0.5]], R.tas[3]);
  }
  function pencere() {
    const [a, b, c, d] = PW, x = (a + b) / 2; taslar(0.6, 1.9, 1.05, 2.655, PW, [2.58, 0.1, 0.4, 3.05]); yanlar("hybDuz", M, [[a, c], [a, d], [b, d], [b, c], [a, c]], 0.004, -0.3, tas(0.75)); const z = -0.06, e = R.demir;
    for (const s of [-1, 1]) kutu("hybBoya", M, x + s * ((b - a) / 2 - 0.025), c, 0.05, d - c, z - 0.02, z + 0.035, e); for (const h of [c, d - 0.05]) kutu("hybBoya", M, x, h, b - a, 0.05, z - 0.02, z + 0.035, e); for (let i = 1; i < 6; i++) cubuk(S, "hybBoya", M(a + ((b - a) * i) / 6, c, z), M(a + ((b - a) * i) / 6, d, z), 0.009, e, 5); for (let i = 1; i < 7; i++) cubuk(S, "hybBoya", M(a, c + ((d - c) * i) / 7, z + 0.008), M(b, c + ((d - c) * i) / 7, z + 0.008), 0.009, e, 5);
    pano("hybCamY", M, D4(a, b, c, d), -0.2); kutu("hybBoya", M, x, c, 0.06, d - c, -0.21, -0.17, e); for (const h of [c + 0.02, c + 0.55, d - 0.06]) kutu("hybBoya", M, x, h, b - a, 0.05, -0.21, -0.17, e);
    // Tepedeki dört gözlü küçük pencere
    { const [p, q, k, l] = KW, m = (p + q) / 2, w = q - p; pano("hybIc", M, D4(p, q, k, l), -0.14); yanlar("hybDuz", M, [[p, k], [p, l], [q, l], [q, k], [p, k]], 0.01, -0.14, kar(R.beyaz, 0.7)); for (const u of [p + 0.03, m, q - 0.03]) kutu("hybDuz", M, u, k, 0.06, l - k, -0.06, 0.015, R.beyaz); for (const h of [k, (k + l) / 2 - 0.03, l - 0.06]) kutu("hybDuz", M, m, h, w, 0.06, -0.06, 0.013, R.beyaz); }
  }
  function kapi() {
    const [a, b, c, d] = DW, x = (a + b) / 2; taslar(2.48, 3.72, -0.4, 2.3, DW, [2.26, 0.1, 0.4, 2.76]); yanlar("hybDuz", M, [[a, c], [a, d], [b, d], [b, c]], 0.004, -0.45, tas(0.72)); kutu("hybDuz", M, x, -0.12, 1.1, 0.14, -0.45, 0.12, tas(0.85)); { /* eşiğin ardı loş, sade bir hacim: içinin fotoğrafı yok, eşya konmaz */ const O = D4(a - 0.5, b + 0.45, 0.01, d + 0.3); pano("hybDuz", M, O, -2.4, tas(0.3)); yanlar("hybDuz", M, [...O, O[0]].reverse(), -0.46, -2.4, tas(0.26)); }
    // Kapı kanadı içeri aralık durur: sağ söveye menteşeli
    const K = hat([b - 0.42, -0.95], [b - 0.02, -0.3]); const w = K.l; kutu("hybBoya", K, w / 2, 0.02, w, d - 0.04, -0.03, 0.02, R.kapi); for (const h of [0.12, 0.72, 1.32]) { kutu("hybBoya", K, w / 2, h, w - 0.12, 0.52, 0.0, 0.032, kar(R.kapi, 0.85)); kutu("hybBoya", K, w / 2, h + 0.04, w - 0.2, 0.44, 0.0, 0.037, kar(R.kapi, 1.1)); } for (const e of [-1, 1]) kutu("hybBoya", M, x + e * ((b - a) / 2 - 0.025), 0, 0.05, d, -0.28, -0.22, R.kapi); kutu("hybBoya", M, x, d - 0.05, b - a, 0.05, -0.28, -0.22, R.kapi);
  }
  function levhalar() { const lv = (ad, p, q, k, l) => { kutu("hybMermer", M, (p + q) / 2, k, q - p, l - k, 0, 0.026, R.beyaz); pano(ad, M, D4(p, q, k, l), 0.028, [1, 1, 1], (u, h) => [(u - p) / (q - p), (h - k) / (l - k)]); }; lv("hybLev1", -0.16, 0.8, 1.68, 2.2); lv("hybLev2", 1.86, 2.36, 1.66, 2.1); izSer(T, "hybIz", M, -0.16, 0.8, 1.7, 2.2, { d: 0.031, w: 2.5 }); }
  /* ---------- Kirpi saçak, oluk ve üstteki gri duvar ---------- */
  function sacak() {
    kutu("hybTugla", M, L / 2, HU + 0.0, L + 0.1, 0.05, -0.1, 0.03, R.tuglaK[0]); testere(T, M, -0.24, L, HU + 0.045, { d0: 0.02, d1: 0.12, b: 0.06, a: 0.15, K: R.tuglaK }); testere(T, M, -0.24, L, HU + 0.135, { d0: 0.1, d1: 0.22, b: 0.06, a: 0.15, K: R.tuglaK }); testere(T, M, -0.24, L, HU + 0.225, { d0: 0.2, d1: 0.32, b: 0.06, a: 0.15, K: R.tuglaK });
    // Kurşuni sac damlık ve oluk
    Y("Kursun").dort(W(-0.05, 0.42, HO + 0.05), W(L, 0.42, HO + 0.05), W(L, -0.4, HO + 0.28), W(-0.05, -0.4, HO + 0.28), [0, 0, 1, 0, 1, 0.3, 0, 0.3], R.gri); const N = 8, q = 0.075, C = (a, i, k) => { const f = PI + (i / N) * PI; return W(a, 0.45 + Math.cos(f) * q * k, HO + 0.05 + Math.sin(f) * q * k); }; for (let i = 0; i < N; i++) { Y("Boya").dort(C(-0.1, i, 1), C(-0.1, i + 1, 1), C(L, i + 1, 1), C(L, i, 1), [0, 0, 0, 0.02, 1, 0.02, 1, 0], kar(R.boru, 0.8 + 0.3 * (i / N))); for (let a = 0.5; a < L; a += 1) Y("Boya").dort(C(a, i, 1.08), C(a, i + 1, 1.08), C(a + 0.03, i + 1, 1.08), C(a + 0.03, i, 1.08), [0, 0, 0, 0.02, 0.02, 0.02, 0.02, 0], kar(R.boru, 0.65)); }
    const G = hat([-1.9, -0.4], [L + 3.2, -0.4]); pano("hybSiva", G, D4(0, G.l, 3.9, 8.6), 0, R.gri); izSer(T, "hybIz", G, 0, G.l, 6.4, 8.6, { d: 0.012, w: 7 }); for (const x of [2.1, 4.1, 6.2, 8.1]) { pano("hybCamY", G, D4(x - 0.42, x + 0.42, 5.0, 6.3), 0.01); for (const e of [-1, 1]) kutu("hybDuz", G, x + e * 0.42, 5.0, 0.08, 1.3, 0, 0.05, R.beyaz); for (const h of [4.96, 6.26]) kutu("hybDuz", G, x, h, 0.92, 0.08, 0, 0.05, R.beyaz); }
    for (const H of [hat([L + 3.2, -0.4], [L + 3.2, -6]), hat([L + 3.2, -6], [-1.9, -6]), hat([-1.9, -6], [-1.9, -0.4])]) pano("hybSiva", H, D4(0, H.l, -0.3, 8.6), 0, R.gri); S.b("hybKursun").dort(W(-1.9, -0.4, 8.6), W(L + 3.2, -0.4, 8.6), W(L + 3.2, -6, 8.6), W(-1.9, -6, 8.6), [0, 0, 2, 0, 2, 1.5, 0, 1.5], R.gri); kutu("hybDuz", G, G.l / 2, 8.55, G.l + 0.2, 0.16, -0.1, 0.12, R.siva);
  }
  /* ---------- Yanlar: solda sıvalı duvar, borular ve eski ahşap dükkân; sağda beyaz kafe ve turuncu sac kasa ---------- */
  function yanlarim() {
    const A = hat([-0.8, 0.42], [-0.24, 0.42]); pano("hybSiva", A, D4(0, A.l, -0.3, HO), 0, R.siva); pano("hybSiva", hat([-0.24, 0.42], [-0.24, -0.4]), D4(0, 0.82, -0.3, HO), 0, kar(R.siva, 0.9)); izSer(T, "hybNem", A, 0, A.l, -0.3, 1.4, { d: 0.01, w: 3 });
    cubuk(S, "hybBoya", W(-0.3, 0.5, -0.1), W(-0.24, 0.46, HO), 0.05, R.boru, 10); cubuk(S, "hybBoya", W(-0.62, 0.52, -0.1), W(-0.55, 0.5, 2.7), 0.05, R.boruB, 10); cubuk(S, "hybBoya", W(-0.55, 0.5, 2.7), W(-0.45, 0.5, 4.0), 0.055, kar(R.tuglaK[0], 0.9), 10); cubuk(S, "hybBoya", W(-0.74, 0.5, -0.1), W(-0.71, 0.5, 4.0), 0.035, R.ahsapK, 8); for (const h of [1.0, 2.6]) kutu("hybBoya", A, 0.32, h, 0.6, 0.05, 0.0, 0.14, R.boru);
    // Ahşap dükkân: çerçeveli tahta kepenkler, üstte yazısız koyu tabela
    const D = hat([-4.3, 0.62], [-0.86, 0.62]), l = D.l; pano("hybAhsap", D, D4(0, l, -0.3, 3.1), -0.05, R.ahsapK); for (let i = 0; i < 3; i++) { const u = l - 0.62 - i * 1.17; pano("hybAhsap", D, D4(u - 0.5, u + 0.5, 0.35, 2.0), 0.0, kar(R.ahsap, 0.9 + r() * 0.2)); for (const e of [-1, 1]) kutu("hybAhsap", D, u + e * 0.54, 0, 0.09, 2.75, -0.04, 0.05, R.ahsapK); kutu("hybAhsap", D, u, 2.02, 1.0, 0.1, -0.04, 0.05, kar(R.ahsap, 0.7)); pano("hybAhsap", D, D4(u - 0.5, u + 0.5, 2.12, 2.7), -0.02, kar(R.ahsapK, 0.8)); kutu("hybAhsap", D, u, 0.0, 1.0, 0.35, -0.04, 0.03, kar(R.ahsap, 0.75)); }
    kutu("hybBoya", D, l / 2, 2.75, l + 0.05, 0.62, 0, 0.16, R.tabela); kutu("hybBoya", D, l / 2, 3.32, l + 0.1, 0.09, 0, 0.2, R.beyaz); pano("hybSiva", D, D4(0, l, 3.1, 7.6), -0.02, kar(R.siva, 0.9)); for (const H of [hat([-0.86, 0.62], [-0.86, -5]), hat([-4.2, -5], [-4.2, 0.62])]) pano("hybSiva", H, D4(0, H.l, -0.3, 7.6), 0, kar(R.siva, 0.85)); S.b("hybKursun").dort(W(-4.2, 0.62, 7.6), W(-0.86, 0.62, 7.6), W(-0.86, -5, 7.6), W(-4.2, -5, 7.6), [0, 0, 1, 0, 1, 1.5, 0, 1.5], R.gri); for (const x of [0.95, 2.5]) { pano("hybCamY", D, D4(x - 0.42, x + 0.42, 4.5, 6.1), 0); for (const e of [-1, 1]) kutu("hybDuz", D, x + e * 0.42, 4.5, 0.08, 1.6, 0, 0.05, R.beyaz); for (const h of [4.46, 6.06]) kutu("hybDuz", D, x, h, 0.92, 0.08, 0, 0.05, R.beyaz); }
    // Kafe: beyaz badanalı duvar, kapı, üstte turuncu sac kasa
    const B = hat([L, 0.3], [L + 3.2, 0.3]), k = R.kafe; pano("hybSiva", B, D4(0, B.l, -0.3, 3.9), 0, k); pano("hybSiva", hat([L, -0.4], [L, 0.3]), D4(0, 0.7, -0.3, 3.9), 0, kar(k, 0.92)); kutu("hybDuz", B, 1.75, 2.42, 2.4, 0.5, 0, 0.2, k); pano("hybCamY", B, D4(0.95, 1.75, 0, 2.2), 0.012); for (const u of [0.92, 1.35, 1.78]) kutu("hybDuz", B, u, 0, 0.07, 2.25, 0, 0.05, k); pano("hybCamY", B, D4(2.0, 2.95, 0.8, 2.2), 0.012); for (const u of [2.0, 2.95]) kutu("hybDuz", B, u, 0.75, 0.07, 1.5, 0, 0.05, k); for (const h of [0.75, 2.2]) kutu("hybDuz", B, 2.475, h, 1.02, 0.07, 0, 0.05, k);
    kutu("hybBoya", B, 1.95, 3.0, 2.5, 2.45, 0, 0.7, R.turuncu); for (let i = 0; i <= 12; i++) kutu("hybBoya", B, 0.75 + i * 0.2, 3.05, 0.07, 2.35, 0.69, 0.73, kar(R.turuncu, 0.85)); for (let i = 0; i < 4; i++) { const H = hat([L + 0.7, 0.3], [L + 0.7, 1.0]); kutu("hybBoya", H, 0.1 + i * 0.2, 3.05, 0.07, 2.35, 0, 0.03, kar(R.turuncu, 0.85)); } for (const h of [3.0, 5.38]) kutu("hybBoya", B, 1.95, h, 2.56, 0.08, 0, 0.75, kar(R.turuncu, 0.8));
    cubuk(S, "hybBoya", W(L + 0.1, 0.38, -0.1), W(L + 0.1, 0.38, 3.9), 0.045, R.boruB, 10); cubuk(S, "hybBoya", W(L + 0.1, 0.38, 2.35), W(L + 1.0, 0.5, 2.5), 0.03, R.boruB, 8);
  }
  /* ---------- Yeşil korkuluk, çiçeklikler, zemin ---------- */
  function onu() {
    const K = hat([-0.62, 1.6], [2.97, 1.6]), l = K.l, e = R.demir; for (const h of [0.08, 0.98]) cubuk(S, "hybBoya", K(0, h, 0), K(l, h, 0), 0.018, e, 6); const n = Math.round(l / 0.125); for (let i = 0; i <= n; i++) cubuk(S, "hybBoya", K((l * i) / n, 0.0, 0), K((l * i) / n, 0.98, 0), 0.0085, e, 5); for (const a of [0, l / 2, l]) cubuk(S, "hybBoya", K(a, 0, 0), K(a, 1.0, 0), 0.02, e, 6); const Y1 = hat([-0.62, 0.5], [-0.62, 1.6]); for (const h of [0.08, 0.98]) cubuk(S, "hybBoya", Y1(0, h, 0), Y1(1.1, h, 0), 0.018, e, 6); for (let i = 1; i < 9; i++) cubuk(S, "hybBoya", Y1((1.1 * i) / 9, 0, 0), Y1((1.1 * i) / 9, 0.98, 0), 0.0085, e, 5); for (const a of [2.35]) cubuk(S, "hybBoya", K(a, 0.02, -0.03), K(a + 0.3, 0.96, -0.03), 0.01, e, 5);
    // Saksılar ve yapma ortancalar
    const cicek = (a0, a1, L2) => { const w = a1 - a0, m = hat([a0, 1.66], [a1, 1.66]); kutu("hybDuz", m, w / 2, 0.72, w, 0.24, 0, 0.2, R.saksi); kutu("hybDuz", m, w / 2, 0.93, w + 0.05, 0.045, -0.02, 0.23, kar(R.saksi, 1.04)); const k = cep ? 40 : 150; for (let i = 0; i < k; i++) { const u = r() * (w + 0.16) - 0.08, d = -0.05 + r() * 0.32, h = 1.0 + r() * 0.16 * Math.sin(PI * Math.min(1, Math.max(0, (u + 0.08) / (w + 0.16)))) + 0.02, q = 0.024 + r() * 0.016, c = sec(L2); const V = (f, t, s = 1) => m(u + Math.cos(f) * Math.cos(t) * q * s, h + Math.sin(t) * q * s, d + Math.sin(f) * Math.cos(t) * q * s); for (let y = 0; y < 3; y++) for (let z = 0; z < 5; z++) { const t0a = -0.9 + y * 0.8, t1 = t0a + 0.8, f0 = (z / 5) * 2 * PI, f1 = ((z + 1) / 5) * 2 * PI, s = 0.7 + r() * 0.6; Y("Duz").dort(V(f0, t0a, s), V(f0, t1, s), V(f1, t1, s), V(f1, t0a, s), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 0.82 + y * 0.08 + r() * 0.1)); } } for (let i = 0; i < 22; i++) { const u = r() * w, q = m(u, 0.98, 0.2 * r()); Y("Ot").dort(q, m(u + 0.05, 0.95, 0.24), m(u + 0.09, 1.0, 0.28), m(u + 0.03, 1.03, 0.24), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], sec(R.yaprak)); } }; cicek(0.15, 0.98, R.cicek); cicek(1.72, 2.28, R.cicek); cicek(2.4, 2.86, R.camgobegi);
    doseme(Y("Parke"), W, -6.5, 8.8, 0.05, 8.6, 0.0, 4, [1.05, 0.98, 0.88], 4);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 10 && b > -8 && b < 11; }; aralikAc(S, o, bos); bosalt(S, o, [[-8, 10, -8, 11]]); cephe(); sacak(); yanlarim(); onu(); ciplak(S, o, "hybDuz", 1.72, 1.2, 0, 6.2, 0.07, [0.12, 0.1, 0.085], r, { kat: 3, ilk: 0.62, yat: 0.5 }); };
  return o;
}
