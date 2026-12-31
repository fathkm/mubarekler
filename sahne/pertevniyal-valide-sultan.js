// PERTEVNİYAL VALİDE SULTAN TÜRBESİ (Aksaray): 1968-69'da camisinin gerisinde, küçültülerek yeniden kurulan sıvalı yapı. Öne taşan orta kütle, iki yanda geride kalan kanatlar, kademeli saçak, alçak sekizgen kasnak ve küçük kubbe.
// Dayanak: Commons'taki serbest fotoğraf. Ölçüler fotoğrafın kamera çözümünden; yer haritadaki türbe noktasından, yön gölgelerden ve arkadaki yapılardan (giriş doğuya bakar).
// Tahminler: arka ve yan yüzler, hazirenin fotoğrafta görünmeyen düzeni. Kapı üstündeki levhanın yazısı seçilemediği için yerinde yalın dal bezemesi var. İçi fotoğrafsız olduğundan yapılmadı.
// Yerel eksen: a girişe bakanın sağına (kuzey), b dışarı (doğu), h yukarı; (0, 0) kapının ortası.
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { silmeCok, kubbe } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla, cimen } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { tuval, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { yerM, ters, eMalzeme, levhaM, doseme, izSer, dalLevhaT } from "./bulut-e-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AZ = 95, W2 = 2.8, KW = 5.4, KB = -1.47, HC = 4.94, HP = 5.56, ARK = -8.6; // orta yarı en, kanat ucu, kanat geri çekilmesi, saçak, korkuluk, arka yüz
const R = { siva: renk("#aca199"), sivaK: renk("#9c928a"), kaide: renk("#8d847c"), kursun: renk("#4b4d50"), dam: renk("#77767a"), mermer: T_(["#9b968f", "#908b84", "#a5a099"]), mermerG: T_(["#83827f", "#777674", "#8f8d89"]), demir: renk("#a5a29a"), ic: renk("#6d6257"), kapi: renk("#cfc9bd"), kubbe: renk("#b9b4a9"), altin: renk("#d58a3f"), font: renk("#77797b"), yol: T_(["#bdb9b1", "#b1ada5", "#c7c3bb"]), kum: renk("#c9c0b1"), ot: T_(["#5f7d35", "#6f8c40", "#547030"]), siyah: renk("#26282a"), levha: renk("#b59a78") };
const cimT = () => { const N = 1024, [c, x] = tuval(N), z = rasgele(5); x.fillStyle = "#4f5a30"; x.fillRect(0, 0, N, N); for (let i = 0; i < 26000; i++) { const X = z() * N, Y = z() * N, L = 5 + z() * 11, a = z() * 6.3, k = 0.6 + z() * 0.7; x.strokeStyle = `rgba(${(84 * k) | 0},${(101 * k) | 0},${(47 * k) | 0},.75)`; x.lineWidth = 1 + z() * 1.6; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a) * L, Y + Math.sin(a) * L); x.stroke(); } for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${130 + z() * 40},${100 + z() * 30},58,.7)`; x.beginPath(); x.ellipse(z() * N, z() * N, 2 + z() * 4, 1.5 + z() * 2, z() * 3, 0, 7); x.fill(); } return c; }; // çimen, üstünde tek tük kuru yaprak
const pvMalzeme = (cep) => eMalzeme("pvs", cep, 1968, (Y) => ({ pvsCim: yerM(Y(cimT())),  pvsLevha: levhaM(dalLevhaT("#6f5743", "#e0d2b8", { satir: 2, w: 1024, h: 288, n: 10, th: 21 }), cep, { roughness: 0.7 }), pvsIc: Mt({ color: "#2a2623", roughness: 1 }), pvsCamY: Mt({ color: "#1d2022", roughness: 0.15, metalness: 0.25 }) }));

export function pertevniyal(S) {
  // Orta nokta haritadaki türbe noktasına gelecek biçimde kapı önü
  const f = (AZ * PI) / 180, C = [0.2 + Math.sin(f) * 4.6, 8.8 + Math.cos(f) * 4.6], X = eksen(S, C, AZ, [12, 14], 0.1), { P, ab, W, g, hat, Q, pol, n: n0, t: t0 } = X, cep = !!S.cep;
  const GOV = [[-KW, ARK], [KW, ARK], [KW, KB], [W2, KB], [W2, 0], [-W2, 0], [-W2, KB], [-KW, KB]];
  const o = sahneO(S, X, {
    yari: 7, tepe: 8.2, icMalzeme: () => pvMalzeme(cep), icKat: g, merkez: P(0, -2.6), hedefKay: [n0[0] * 1.6, n0[1] * 1.6], bakisAyar: { u: 0.12, e: 0.03, d: 13.4, dik: { s: 0.08, e: 0.06, d: 21 } }, yayDar: [-8, 8], vakit: "sabah",
    serbest: (x, y) => { const [a, b] = ab(x, y); if ((Math.abs(a) < KW + 0.35 && b > ARK - 0.35 && b < KB + 0.35) || (Math.abs(a) < W2 + 0.35 && b <= 0.35 && b > KB)) return false; if (b > 0.35 && b < 14 && a > (b > 5.4 ? -1.6 : -4.4) && a < 2.3) return true; return undefined; },
    dolu: [Q(-KW, KW, ARK, KB), Q(-W2, W2, KB, 0)], sil: (b) => { const [a, c] = ab(...b.m); return b.tur === "no" || (b.A > 1500 && Math.hypot(a, c) < 90) || (Math.abs(a) < 13 && c > -12 && c < 18); },
    alan: [["cimen", Q(-12, 13, -13, 16)]], agac: [["cinar", ...P(-3.2, -13.4), 1.6], ["cinar", ...P(2.6, -15), 1.45], ["cinar", ...P(-9.8, -7), 0.85], ["cinar", ...P(-14, 9), 0.75]], yuru: [...P(0, 11), ...P(0, 2.4)]
  });
  o.ziyaret = () => [
    { yol: [W(1.6, 12.6, 1.7), W(1.2, 9.6, 1.7)], bak: W(0, -1, 2.8), ad: "Pertevniyal Valide Sultan Türbesi", yazi: "Aksaray’da, Pertevniyal Valide Sultan’ın 1871’de tamamlanan camisinin avlusundadır. Yol çalışmaları yüzünden 1958’de yıkılmış, 1968-1969’da daha geriye, küçültülerek yeniden kurulmuştur." },
    { yol: [W(0.4, 6.4, 1.65), W(0.1, 4.2, 1.65)], bak: W(0, 0, 2.2), ad: "Giriş", yazi: "Kapı mermer sövelidir. Üstündeki levhanın yazısı fotoğrafta seçilemediği için burada yerine sade dal bezemesi konuldu. İçinin serbest lisanslı fotoğrafı bulunamadığından ziyaret kapıda biter." },
    { yol: [W(-1.2, 3.4, 1.65), W(-1.7, 2.3, 1.65)], bak: W(-1.63, 0, 1.95), ad: "Pencere", yazi: "Kapının iki yanında demir parmaklıklı, mermer çerçeveli birer pencere vardır. Sultan’ın naaşı bir süre Sultan II. Mahmud Türbesi’nde kaldıktan sonra buraya geri getirildi. Burada bir Fâtiha okunur." },
    { yol: [W(0.6, 7.4, 1.65), W(1.7, 7.9, 1.65)], bak: W(3.6, 5.6, 1.3), ad: "Mermer sütun taşları", yazi: "Yolun kenarındaki kabrin iki ucunda, tepeleri çiçek oymalı sütun biçiminde mermer taşlar yükselir. Hazirenin öteki bölümleri yaklaşık çizildi." }
  ];
  o.insan = () => [];
  takimla(S, "pvs", o, R.mermer, renk("#a8a297"), 1968); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, mer = (k = 1) => kar(sec(R.mermer), k * (0.97 + r() * 0.05));

  /* ---------- Gövde ---------- */
  function govde() {
    const PEN = [[-2.2, -1.04], [1.04, 2.2]], n = GOV.length; for (let i = 0; i < n; i++) { const A = GOV[(i + 1) % n], B = GOV[i], M = hat(A, B), L = M.l, on = i === 4; pano("pvsSiva", M, D4(0, L, 0.12, HC), 0, R.siva, undefined, on ? [...PEN.map(([p, q]) => D4(p + W2, q + W2, 0.65, 3.2)), D4(-0.78 + W2, 0.78 + W2, 0.12, 3.2)] : []); kutu("pvsDuz", M, L / 2, -0.35, L + 0.08, 0.5, -0.1, 0.045, R.kaide); izSer(T, "pvsNem", M, 0, L, 0.1, 0.9, { d: 0.007, w: 8, kay: i, k: 0.8 }); izSer(T, "pvsIz", M, 0, L, 3.7, HC, { d: 0.007, w: 14, kay: i * 2 }); }
    // Saçak: ince koyu kenarlı tabla, üstünde geri çekik korkuluk
    const p = ters(pol(GOV)); silmeCok(Y("Siva"), p, g, [[0, HC - 0.22], [0.02, HC - 0.13, 0.95], [0.06, HC - 0.05, 0.9], [0.13, HC, 0.85]], R.sivaK); silmeCok(Y("Kursun"), p, g, [[0.13, HC], [0.17, HC], [0.17, HC + 0.045], [-0.1, HC + 0.08, 1.2]], R.kursun); silmeCok(Y("Siva"), p, g, [[-0.1, HC + 0.07, 0.9], [-0.1, HP - 0.07], [-0.03, HP]], R.sivaK); silmeCok(Y("Duz"), p, g, [[-0.03, HP], [0.02, HP], [0.02, HP + 0.05], [-0.3, HP + 0.07]], R.dam, R.dam);
    const b = P(0, -4.6), sek = (q) => Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * 2 * PI, k = q / Math.cos(PI / 8); return [b[0] + n0[0] * Math.cos(a) * k - t0[0] * Math.sin(a) * k, b[1] + n0[1] * Math.cos(a) * k - t0[1] * Math.sin(a) * k]; }), e = ters(sek(2.25)); silmeCok(Y("Siva"), e, g, [[0.1, HP], [0.1, 6.3], [0.16, 6.34], [0.16, 6.42, 0.9], [0, 6.44], [0, 6.86], [0.06, 6.93]], R.sivaK); silmeCok(Y("Kursun"), e, g, [[0.06, 6.93], [0.12, 6.93], [0.12, 6.98], [-1.25, 7.5, 1.5]], R.kursun, R.dam); kubbe(S, "pvsKursun", b, g + 7.42, 1.05, 0.5, 14, R.kubbe, { bas: 0.02 });
    S.torna("pvsBoya", b, [[0.12, 7.88], [0.06, 7.96], [0.05, 8.05], [0.16, 8.18], [0.13, 8.3], [0.05, 8.4], [0.1, 8.5], [0.07, 8.6], [0.025, 8.7], [0.04, 8.78], [0.008, 9.15]].map(([a, h]) => [a, g + h]), 16, R.altin);
    const M = hat([-W2, 0], [W2, 0]); for (const [p2, q] of PEN) pencere(M, p2 + W2, q + W2); kapi(M, W2); for (const s of [-1, 1]) { const K = s < 0 ? hat([-KW, KB], [-W2, KB]) : hat([W2, KB], [KW, KB]), u = s < 0 ? 0.55 : K.l - 0.55; kutu("pvsBoya", K, u, 4.28, 0.24, 0.12, 0, 0.16, R.siyah); }
  }
  function cerceve(M, a, b, c, d, w, dd = 0.03) { const dz = "pvsMermer"; for (const [p, q] of [[a, a + w], [b - w, b]]) kutu(dz, M, (p + q) / 2, c, w, d - c, -0.3, dd, mer(0.92)); for (const [p, q] of [[c, c + w], [d - w, d]]) kutu(dz, M, (a + b) / 2, p, b - a - 2 * w, q - p, -0.3, dd, mer(0.92)); }
  function pencere(M, a, b) {
    cerceve(M, a, b, 0.65, 3.2, 0.17); const p = a + 0.17, q = b - 0.17, c = 0.82, d = 3.03, z = -0.05, e = R.demir; pano("pvsCamY", M, D4(p, q, c, d), -0.28);
    // Parmaklık: sık dikmeler, dört yerde küçük kare sıralı kuşak
    const n = 9, w = q - p; for (let i = 0; i <= n; i++) cubuk(S, "pvsBoya", M(p + (w * i) / n, c, z), M(p + (w * i) / n, d, z), 0.0085, e, 5); for (let k = 0; k < 5; k++) { const h = c + 0.045 + (k * (d - c - 0.17)) / 4; for (const y of [h, h + 0.075]) kutu("pvsBoya", M, (p + q) / 2, y - 0.007, w, 0.014, z - 0.012, z + 0.012, e); for (let i = 0; i < n; i++) if (i % 2 === 0) kutu("pvsBoya", M, p + (w * (i + 0.5)) / n, h, w / n, 0.075, z - 0.006, z + 0.006, kar(e, 0.92)); }
  }
  function kapi(M, x) {
    const dz = "pvsMermer"; for (const s of [-1, 1]) { kutu(dz, M, x + s * 0.685, 0.12, 0.19, 2.62, -0.35, 0.05, mer(0.92)); kutu(dz, M, x + s * 0.685, 2.78, 0.19, 0.42, -0.3, 0.05, mer(0.92)); } kutu(dz, M, x, 2.56, 1.2, 0.2, -0.35, 0.05, mer(0.95)); kutu(dz, M, x, 2.74, 1.6, 0.05, -0.1, 0.075, mer(1)); pano("pvsLevha", M, D4(x - 0.59, x + 0.59, 2.79, 3.2), 0.02, [1, 1, 1], (u, h) => [(u - x + 0.59) / 1.18, (h - 2.79) / 0.41]);
    yanlar("pvsSiva", M, [[x - 0.59, 0.12], [x - 0.59, 2.56], [x + 0.59, 2.56], [x + 0.59, 0.12]], -0.3, -1.6, kar(R.siva, 0.5)); pano("pvsIc", M, D4(x - 0.7, x + 0.7, 0, 2.7), -1.6); S.b("pvsDuz").dort(M(x - 0.59, 0.13, 0), M(x + 0.59, 0.13, 0), M(x + 0.59, 0.13, -1.6), M(x - 0.59, 0.13, -1.6), [0, 0, 0.3, 0, 0.3, 0.4, 0, 0.4], [0.42, 0.4, 0.38]);
    // Soldaki söveye açılmış açık renk kapı kanadı
    { const K = hat([-0.57, -0.36], [-0.3, -1.45]), w = K.l; kutu("pvsBoya", K, w / 2, 0.14, w, 2.38, -0.025, 0.02, kar(R.kapi, 0.42)); for (const h of [0.3, 1.0, 1.75]) kutu("pvsBoya", K, w / 2, h, w - 0.2, 0.58, 0, 0.03, kar(R.kapi, 0.5)); }
    // Basamaklar
    kutu("pvsMermer", M, x, 0.0, 1.76, 0.13, -0.3, 0.32, mer(0.9)); kutu("pvsMermer", M, x, -0.2, 2.2, 0.22, 0, 0.78, mer(0.86));
    kutu("pvsBoya", M, x - 0.96, 2.42, 0.13, 0.26, 0, 0.05, R.demir); kutu("pvsBoya", M, x + 0.94, 1.62, 0.16, 0.3, 0, 0.04, R.demir);
  }
  /* ---------- Hazire: yol, bordürler, sütun taşlar, dökme demir parmaklıklar ---------- */
  const CI = [2.1, 1.95, 1.5];
  // Soldaki eski kesme taş duvar, arkasında büyük çınar, köşedeki koyu yapraklı ağaç; çimde yapraklar
  function cevre() {
    const A2 = sokakK(S, 311); agacKoy(S, [["cinar", P(-7.6, -3.4), 0.85, "ihlamur"], ["cinar", P(-1.4, -12.6), 1.5, "cinar"]]);
    { const M = hat([-22, -9.5], [-10.8, -9.5]), RT = ["#8d8577", "#9b9384", "#7f786b", "#a69d8c"].map((q) => renk(q)); for (let j = 0; j < 9; j++) { let u = 0; while (u < M.l) { const w = Math.min(M.l - u, 0.6 + r() * 0.7); kutu("pvsDuz", M, u + w / 2, -0.2 + j * 0.36, w - 0.012, 0.35, -0.5, r() * 0.02, kar(RT[(r() * 4) | 0], 0.9 + r() * 0.2)); u += w; } } kutu("pvsDuz", M, M.l / 2, 3.04, M.l + 0.1, 0.16, -0.58, 0.08, renk("#8b8477")); }
    A2.yaprak(P, 420, (q) => [-10.5 + q() * 21, 3.2 + q() * 9], ["#a8742f", "#8c5c2a", "#c08c3a"], { boy: 0.1, z: g + 0.02, disi: (a, b) => (a > 2.4 && a < 4.6 && b > 4.4 && b < 7.6) || (a > -4 && a < -1.7 && b > 6 && b < 9.7) });
  }
  function bahce() {
    const D = Y("Duz"), tas = (a0, a1, b0, b1, h, c) => { const M = hat([a0, b1], [a1, b1]); kutu("pvsDuz", M, (a1 - a0) / 2, h - 0.35, a1 - a0, 0.35, b0 - b1, 0, c); };
    doseme(D, W, -KW - 1.3, KW + 1.3, KB, 2.75, 0.015, 4, R.kum); for (const s of [-1, 1]) doseme(D, W, s < 0 ? -KW - 1.3 : KW, s < 0 ? -KW : KW + 1.3, ARK - 1, KB, 0.015, 4, R.kum);
    doseme(Y("Cim"), W, -11.2, 11.6, 2.9, 12.8, 0.012, 3, CI); doseme(Y("Cim"), W, -11.2, -KW - 1.3, -8.5, 2.9, 0.012, 3, CI); doseme(Y("Cim"), W, KW + 1.3, 11.6, -8.5, 2.9, 0.012, 3, CI);
    // Yol taşları ve iki yanında alçak bordür
    for (let b = 0.8; b < 13.2; b += 0.92) for (let i = 0; i < 2; i++) { const a = -0.62 + i * 0.63; tas(a, a + 0.615, b, b + 0.905, 0.03 + r() * 0.008, kar(sec(R.yol), 0.92 + r() * 0.12)); }
    const bor = (a0, a1, b0, b1) => { const uz = a1 - a0 > b1 - b0, l = uz ? a1 - a0 : b1 - b0, n = Math.max(1, Math.round(l / 1.15)); for (let i = 0; i < n; i++) { const p = (l * i) / n, q = (l * (i + 1)) / n - 0.012, c = kar(sec(R.mermerG), 0.88 + r() * 0.12); uz ? tas(a0 + p, a0 + q, b0, b1, 0.3, c) : tas(a0, a1, b0 + p, b0 + q, 0.3, c); } }; bor(-8.4, -1.25, 2.75, 3.1); bor(0.95, 8.8, 2.75, 3.1); bor(-1.95, -1.05, 3.1, 3.75); bor(0.8, 1.55, 3.1, 3.75); bor(-0.98, -0.78, 3.75, 13.2); bor(0.72, 0.92, 3.75, 13.2); bor(8.5, 8.8, 3.1, 12);
    // Sütun biçimli iki mezar taşı ve kaideleri
    const sut = (a, b, z) => { const c = P(a, b), m = R.mermerG, T2 = (L, k = 1, n = 28) => S.torna("pvsMermer", c, L.map(([q, h]) => [q, g + z + h]), n, kar(m[0], k)); T2([[0.23, 0], [0.23, 0.05], [0.2, 0.09], [0.13, 0.15], [0.12, 0.2], [0.19, 0.27], [0.21, 0.33], [0.2, 0.36], [0.17, 0.38], [0.175, 0.7], [0.19, 1.3], [0.2, 1.72], [0.185, 1.74], [0.21, 1.77], [0.21, 1.8]]);
      // Tepede yaprak ve gül oymalı topuz
      T2([[0.2, 1.8], [0.17, 1.86], [0.16, 1.94], [0.1, 2.08], [0.075, 2.12], [0.085, 2.17], [0.05, 2.24], [0.004, 2.27]], 0.95); if (!cep) for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const f2 = ((i + j * 0.5) / 9) * 2 * PI, q = 0.185 - j * 0.035, h = 1.82 + j * 0.09, V = (s, y, k) => [c[0] + Math.cos(f2 + s) * k, c[1] + Math.sin(f2 + s) * k, g + z + y]; const cc = kar(sec(m), 0.86 + r() * 0.24); Y("Mermer").dort(V(-0.26, h, q), V(0.26, h, q), V(0.16, h + 0.075, q + 0.035), V(-0.16, h + 0.075, q + 0.035), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], cc); Y("Mermer").dort(V(-0.16, h + 0.075, q + 0.035), V(0.16, h + 0.075, q + 0.035), V(0.03, h + 0.13, q), V(-0.03, h + 0.13, q), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], kar(cc, 1.1)); } };
    const kabir = (a0, a1, b0, b1) => { tas(a0, a1, b0, b1, 0.18, mer(0.8)); tas(a0 + 0.18, a1 - 0.18, b0 + 0.18, b1 - 0.18, 0.42, mer(0.86)); };
    kabir(2.55, 4.45, 4.6, 7.4); sut(3.5, 5.0, 0.42); sut(3.5, 7.0, 0.42); { const c = P(3.5, 6.0); S.torna("pvsMermer", c, [[0.34, g + 0.42], [0.34, g + 0.45], [0.26, g + 0.45], [0.24, g + 0.435]], 28, mer(0.95)); S.torna("pvsOt", c, [[0.24, g + 0.436], [0.004, g + 0.438]], 20, [0.3, 0.26, 0.2]); }
    // Soldaki kabir: dört köşede sütun baba, arada bezemeli dökme demir parmaklık
    const baba = (a, b) => { const c = P(a, b); S.torna("pvsMermer", c, [[0.2, 0], [0.2, 0.22], [0.15, 0.26], [0.15, 1.42], [0.19, 1.46], [0.19, 1.54], [0.12, 1.6], [0.14, 1.72], [0.08, 1.86], [0.03, 1.95], [0.004, 1.98]].map(([q, h]) => [q, g + h]), 20, kar(sec(R.mermerG), 0.95)); };
    const cit = (A, B, c = R.font, H = 1.12, z = 0.24, sik = 0) => { const M = hat(A, B), l = M.l, n = Math.round(l / (sik ? 0.24 : 0.34)), w = l / n; kutu("pvsDuz", M, l / 2, -0.1, l, z + 0.1, -0.13, 0.13, kar(sec(R.mermerG), 0.92)); for (const h of [z + 0.05, z + 0.32, z + H * 0.74, z + H * 0.82]) kutu("pvsBoya", M, l / 2, h, l, 0.022, -0.014, 0.014, c); for (let i = 0; i <= n; i++) { const u = i * w; cubuk(S, "pvsBoya", M(u, z, 0), M(u, z + H * 0.94, 0), 0.012, c, 5); S.torna("pvsBoya", M(u, 0, 0).slice(0, 2), [[0.006, z + H * 0.92], [0.03, z + H * 0.95], [0.022, z + H * 0.99], [0.004, z + H * 1.05]].map(([q, h]) => [q, g + h]), 6, c); }
      // Kıvrım: üstte iki yana açılan yarım halkalar, altta halka
      const hal = (u, h, qx, qy, a0, a1, m) => { let p = null; for (let j = 0; j <= m; j++) { const t = a0 + ((a1 - a0) * j) / m, v = M(u + Math.cos(t) * qx, h + Math.sin(t) * qy, 0); if (p) cubuk(S, "pvsBoya", p, v, 0.0085, c, 4); p = v; } }; const m = cep ? 5 : 9; for (let i = 0; i < n; i++) { const u = (i + 0.5) * w; hal(u, z + 0.185, 0.09, 0.105, 0, 2 * PI, m + 3); hal(u - w * 0.24, z + H * 0.56, w * 0.23, 0.16, -0.4, PI + 0.4, m); hal(u + w * 0.24, z + H * 0.56, w * 0.23, 0.16, -0.4, PI + 0.4, m); hal(u, z + 0.47, w * 0.34, 0.14, PI, 2 * PI, m); if (sik) { hal(u, z + H * 0.62, w * 0.3, 0.07, 0, 2 * PI, m); hal(u, z + H * 0.9, w * 0.36, 0.09, 0, PI, m); hal(u - w / 2, z + H * 0.68, w * 0.28, 0.1, 0, 2 * PI, m); hal(u - w / 2, z + 0.13, w * 0.3, 0.07, 0, 2 * PI, m); } cubuk(S, "pvsBoya", M(u, z + 0.33, 0), M(u, z + H * 0.74, 0), 0.009, c, 4); } };
    { const F = [[-3.75, 6.15], [-1.9, 6.15], [-1.9, 9.5], [-3.75, 9.5]]; for (let i = 0; i < 4; i++) { cit(F[i], F[(i + 1) % 4], R.font, 0.98, 0.18, 1); const c = P(...F[i]); S.torna("pvsBoya", c, [[0.05, 0], [0.05, 1.14], [0.06, 1.17], [0.03, 1.2], [0.004, 1.21]].map(([q, h]) => [q, g + h]), 8, R.font); } tas(-3.4, -2.2, 6.5, 9.1, 0.3, mer(0.86)); sut(-2.6, 7.1, 0.02); sut(-3.25, 7.85, 0.02); }
    // Avlunun dış parmaklığı (sağ ve sol sınır, yaklaşık)
    const dis = renk("#b3aea2"); for (const [p, q] of [[[-10, -8.5], [-10, 2.2]], [[-10, 2.2], [-10, 12.8]], [[11.6, 12.8], [11.6, 2.2]], [[11.6, 2.2], [11.6, -8.5]], [[11.6, -8.5], [6.7, -8.5]]]) { cit(p, q, dis, 1.35, 0.42); baba(...p); } baba(6.7, -8.5);
    // Yolun iki yanındaki fenerler
    for (const [a, b] of [[-4.3, 2.2], [5.8, 1.9], [-7.3, 1.6]]) { const c = P(a, b); S.torna("pvsBoya", c, [[0.07, 0], [0.05, 0.12], [0.028, 0.2], [0.028, 1.75], [0.06, 1.8], [0.03, 1.85], [0.09, 1.92], [0.13, 2.12], [0.14, 2.14], [0.06, 2.24], [0.01, 2.32]].map(([q, h]) => [q, g + h]), 8, R.siyah); }
    cimen(S, "pvsOt", W, cep ? 300 : 1100, (z) => { let a, b; do { a = -11 + z() * 22; b = 3.2 + z() * 9.5; } while ((a > -1.1 && a < 1.05) || (a > 2.4 && a < 4.6 && b > 4.4 && b < 7.6) || (a > -4 && a < -1.7 && b > 5.9 && b < 9.7)); return [a, b, 0]; }, r, R.ot, [0.04, 0.09]);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 13 && b > -12 && b < 16; }; aralikAc(S, o, bos); bosalt(S, o, [[-13, 13, -12, 16]]); govde(); bahce(); cevre(); };
  return o;
}
