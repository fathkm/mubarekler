// ABDÜSSELÂM ÇELEBİ TÜRBESİ (Küçükçekmece): altı kenarlı kesme taş gövde, kurşun kubbe; önünde dalgalı alınlıklı, pembe sıvalı, mermer köşeli giriş bölümü.
// Dayanak: Commons'taki serbest fotoğraf. Ölçüler fotoğrafın kamera çözümünden; yer ve yön haritadaki yapıdan. Fotoğraftaki cami köşesi haritadakiyle yarım metre içinde çakıştı; kayıttaki nokta 50 metre kadar güneydedir.
// Tahminler: arka yüzler ve sağ yan (görünenin eşi sayıldı), caminin görünmeyen bölümleri, içi. Alınlıktaki kitabe okunamadığı için yerinde yalın dal bezemesi var.
// Yerel eksen: a girişe bakanın sağına (doğu), b dışarı (güney), h yukarı; (0, 0) giriş yüzünün ortası.
import { cevreEkle, komsuRenk, dokuntu } from "./bulut-d-cevre.js";
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, aralikAc } from "./cimcime-ortak.js";
import { dik, eskime, silmeCok, kubbe } from "./surici-orgu.js";
import { sivF, sivN } from "./ahmed-gazi-becin-ortak.js";
import { eksen, sahneO, bosalt, takimla, cimen } from "./sahabe-ortak.js";
import { D4, dalSerit } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { rasgele as rasgeleD, tuval } from "./dokular.js";
import { renk } from "./yapi.js";
import { ters, kemerYuz, siraOr, sirala, topuzlu, eMalzeme, levhaM, doseme, izSer, izT, saydam, asinmaT, parkeT, yerM } from "./bulut-e-ortak.js";

const AZ = 177.4, W2 = 2.22, DJ = 3.81, KN = 4.57, OB = -DJ - 0.866 * KN, HG = 4.26, HE = 3.66, HA = 4.31; // giriş yarı eni, giriş derinliği, altıgen kenarı ve ortası, gövde, saçak, alın tepesi
const R = {
  tas: T_(["#bfae95", "#b8a88f", "#c6b499", "#aea48f", "#b3a992", "#c1a88d", "#a9a28f"]), harc: renk("#8b7f6d"), mermer: T_(["#c4bdb0", "#bab3a6", "#ccc5b8"]), pembe: renk("#957c71"), moloz: T_(["#c2a78f", "#b59a83", "#cbb39b", "#a98f7a", "#a2937f"]), molozH: renk("#937d6e"),
  kursun: renk("#6d7480"), kursunK: renk("#5b616a"), demir: renk("#1d4639"), kapi: renk("#6e3a26"), cami: renk("#ae9f97"), camiAlt: renk("#777071"), silme: renk("#bdb6b0"), beton: renk("#a79c8c"), bordur: T_(["#989184", "#8b8478"]), ot: T_(["#7d7a45", "#6f7a3c", "#8a8350"])
};
const alin = (u) => { const t = Math.min(1, Math.abs(u) / 1.74); return HE + (HA - HE) * 0.5 * (1 + Math.cos(PI * t)); };
/* ---------- Dokular ---------- */
// Alınlık levhaları: yazı yerine oyma dal
const alinT = (h, ust) => { const [c, x] = tuval(1024, h); x.fillStyle = "#cfcdc8"; x.fillRect(0, 0, 1024, h); const n = ust ? 3 : 2, s = h / (n + 0.4); for (let i = 0; i < n; i++) { const w = ust ? 1024 * [0.52, 0.78, 0.94][i] : 1024 * [0.6, 0.92][i]; x.drawImage(dalSerit(w | 0, (s * 0.82) | 0, null, "#8f8d89", { n: (w / 90) | 0, boy: 0.42, kal: 0.2, cizgi: 4, dalga: 0.12, tohum: 11 + i }), (1024 - w) / 2, h * 0.08 + i * s); x.fillStyle = "#a5a39e"; if (i) x.fillRect((1024 - w) / 2 - 20, h * 0.05 + i * s, w + 40, 4); } return c; };
const acMalzeme = (cep) => eMalzeme("asc", cep, 1526, (Y) => ({ ascYarik: saydam(asinmaT(1527, { n: 330, kuv: 1.3 })), ascPas: saydam(izT(0.6, 1528, { n: 260, kuv: 0.8 })), ascKilit: yerM(Y(parkeT(["#ad9184", "#a3897d", "#b39a8b", "#9d8d82", "#a99c8f"], "#6d6258", 61, [51.2, 25.6]))), ascAlin: levhaM(alinT(512, 1), cep, { roughness: 0.85 }), ascAlin2: levhaM(alinT(300, 0), cep, { roughness: 0.85 }), ascIc: Mt({ color: "#2b211c", roughness: 1 }), ascCamY: Mt({ color: "#4c5a66", roughness: 0.14, metalness: 0.25 }) }));

export function abdusselamCelebi(S) {
  const X = eksen(S, [26.65, 46.55], AZ, [13, 15], 0.25), { P, ab, W, g, hat, Q, pol, n: n0, t: t0 } = X, cep = !!S.cep;
  // Kaldırımın yola bakan kenarı (fotoğraftaki bordür çizgisi)
  const KEN = [[-15, -6.6], [-7.8, -5.9], [-1.2, -3.75], [1.55, -3.25], [6.4, 3.1], [9, 6.5]], ken = (b) => { let i = 1; while (i < KEN.length - 1 && KEN[i][0] < b) i++; const [b0, a0] = KEN[i - 1], [b1, a1] = KEN[i]; return a0 + ((a1 - a0) * (b - b0)) / (b1 - b0); };
  const zem = (a, b) => -0.17 + 0.15 * Math.max(0, Math.min(6, a + 1.5)) * yum(6.5, 0.8, b);
  const o = sahneO(S, X, {
    yari: 7, tepe: 7.6, icMalzeme: () => acMalzeme(cep), icKat: g, merkez: P(-0.8, -3.2), hedefKay: [t0[0] * -0.5 + n0[0] * 0.8, t0[1] * -0.5 + n0[1] * 0.8], bakisAyar: { u: -0.4, e: 0.035, d: 12.5, dik: { s: -0.3, e: 0.06, d: 23 } }, yayDar: [-18, 5], vakit: "ogle",
    serbest: (x, y) => { const [a, b] = ab(x, y); if ((Math.abs(a) < W2 + 0.4 && b > -DJ && b < 0.95) || Math.hypot(a, b - OB) < KN + 0.4) return false; if (b > 0.9 && b < 14 && a > -10 && a < 9) return true; return undefined; },
    dolu: [Q(-W2, W2, -DJ, 0), Q(-3.6, 3.6, OB - 3.9, -DJ)], sil: (b) => { const [a, c] = ab(...b.m); return (Math.abs(a) < 5 && c < 1 && c > -13) || (b.tur === "cami" && Math.hypot(a, c) < 40); },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 14), Math.max(0, Math.abs(b) - 15)), k = Math.max(-15, Math.min(9, b)), z = g + (a > ken(k) + 3.4 && b < 6 ? zem(a, b) - 0.09 : -0.65); return z + (h - z) * yum(0, 12, d); },
    agac: [["cam", ...P(8.2, -16), 1.25], ["servi", ...P(-12.6, -1.5), 1.1], ["servi", ...P(-13.4, 2.4), 0.95], ["cinar", ...P(10.5, -9), 0.42], ["cinar", ...P(13, -4.5), 0.4]], yuru: [...P(-3.5, 8), ...P(-0.6, 2.2)]
  });
  o.ziyaret = () => [
    { yol: [W(-5.4, 12.5, 1.6), W(-4.4, 10, 1.5)], bak: W(-0.6, -3, 2.7), ad: "Abdüsselâm Çelebi Türbesi", yazi: "Küçükçekmece’deki külliyenin bir parçasıdır, caminin kıble duvarının hemen önünde durur. Altı kenarlı, kesme taş, kurşun kubbeli sade bir yapıdır. Mimar Sinan’ın eseri sayılır." },
    { yol: [W(-1.6, 6, 1.55), W(-0.4, 3.6, 1.55)], bak: W(0, 0, 2.5), ad: "Giriş yüzü", yazi: "Dalgalı alınlıklı giriş bölümü pembe sıvalı, köşeleri ve kapı çerçevesi mermerdir. Alınlıkta bir kitabe levhası vardır; fotoğrafta okunamadığı için burada yerine sade dal bezemesi konuldu." },
    { yol: [W(-6.2, 3.4, 1.4), W(-7.2, -1.6, 1.4)], bak: W(-2.9, -5.6, 2.5), ad: "Gövde ve pencere", yazi: "Gövdenin her yüzünde mermer çerçeveli, yeşil demir parmaklıklı bir pencere olduğu kabul edildi; fotoğrafta yalnız bu yüz görünüyor. Yaslandığı giriş bölümünün yan duvarı moloz taştır." },
    { yol: [W(-1.4, 3.2, 1.45), W(-0.1, 2.0, 1.55)], bak: W(0.05, -1, 1.7), ad: "Kapı", yazi: "Yanlarında iki dar kemerli pencere bulunan kapı, demir parmaklıklı bir kanatla kapalıdır. İçinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "asc", o, R.tas, R.harc, 1526); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, mer = (k = 1) => kar(sec(R.mermer), k * (0.96 + r() * 0.06));
  const yk = (w, y, H, x, n = 22) => (H < w * 1.02 ? Array.from({ length: n + 1 }, (_, i) => { const f = PI - (i / n) * PI; return [x + Math.cos(f) * w, y + Math.sin(f) * H]; }) : sivN(w, H, y, n, x));

  /* ---------- Giriş yüzü ---------- */
  function on() {
    const M = hat([-W2, 0], [W2, 0]), u = (a) => a + W2, PC = 1.405, pw = 0.245, dv = [1.24, 2.79], c = R.pembe, D0 = [u(-0.56), u(0.56), 0.54, 2.5];
    const pen = (s) => [[u(s * PC) - pw, dv[0]], ...yk(pw, dv[1], 0.245, u(s * PC), 16), [u(s * PC) + pw, dv[0]]], ust = Array.from({ length: 41 }, (_, i) => { const a = -W2 + (i / 40) * 2 * W2; return [u(a), alin(a) - 0.02]; });
    pano("ascSiva", M, [[0, -0.6], [2 * W2, -0.6], ...ust.slice().reverse()], 0, c, undefined, [pen(-1), pen(1), D4(...D0)]);
    izSer(T, "ascPas", M, 0.4, 4.05, -0.2, 1.2, { d: 0.006, w: 4.1 }); izSer(T, "ascIz", M, 0.4, 4.05, 2.6, 3.66, { d: 0.006, w: 9 });
    // Dar pencereler: tek dikme, sekiz yatay çubuk
    for (const s of [-1, 1]) { const x = u(s * PC), p = pen(s); yanlar("ascSiva", M, [...p, p[0]], 0, -0.4, kar(c, 0.72)); pano("ascIc", M, p, -0.4); const f = (t) => dv[1] + Math.sqrt(Math.max(0, pw * pw - (t - x) ** 2)), z = -0.06; cubuk(S, "ascBoya", M(x, dv[0], z), M(x, f(x), z), 0.012, R.demir, 6); for (let i = 0; i < 8; i++) { const h = 1.38 + i * 0.196; cubuk(S, "ascBoya", M(x - pw, h, z), M(x + pw, h, z), 0.009, R.demir, 5); S.torna("ascBoya", M(x, 0, z).slice(0, 2), [[0.004, g + h - 0.026], [0.024, g + h - 0.012], [0.024, g + h + 0.012], [0.004, g + h + 0.026]], 7, R.demir); } }
    kapi(M, u); alinlik(M, u);
    // Mermer köşe ayakları, altta kaba kaide
    for (const s of [-1, 1]) { const x = u(s * (W2 - 0.17)), d0 = s > 0 ? 0.42 : 0.0; kutu("ascMermer", M, x, 0.55, 0.36, HE - 0.75, -0.42, 0.05, mer(0.98)); kutu("ascMermer", M, x, HE - 0.24, 0.4, 0.1, -0.42, 0.07, mer()); kutu("ascMermer", M, x, HE - 0.14, 0.44, 0.13, -0.42, 0.09, mer(1.04)); kutu("ascMermer", M, x, 0.5, 0.41, 0.06, -0.44, 0.08, mer(0.92)); let h = -0.35 + d0 * 0.6; while (h < 0.49) { const b = Math.min(0.5 - h, 0.17 + r() * 0.13); kutu("ascTas", M, x + (r() - 0.5) * 0.03, h, 0.42 + r() * 0.06, b - 0.012, -0.46, 0.08 + r() * 0.05, kar(sec(R.tas), 0.72 + r() * 0.2)); h += b; } izSer(T, "ascNem", M, x - 0.18, x + 0.18, 0.55, 1.5, { d: 0.056, w: 3, kay: s }); izSer(T, "ascIz", M, x - 0.18, x + 0.18, 1.7, HE - 0.24, { d: 0.056, w: 3, kay: s + 1.4 }); }
  }
  function kapi(M, u) {
    const x = u(0), dz = "ascMermer"; for (const s of [-1, 1]) { kutu(dz, M, x + s * 0.745, 0.54, 0.37, 1.72, -0.35, 0.07, mer()); kutu(dz, M, x + s * 0.72, 2.24, 0.44, 0.13, -0.35, 0.095, mer(1.03)); kutu(dz, M, x + s * 0.53, 2.36, 0.1, 0.15, -0.35, 0.07, mer(0.95)); } kutu(dz, M, x, 2.37, 1.86, 0.36, -0.35, 0.085, mer(1.02)); kutu(dz, M, x, 2.69, 1.9, 0.05, -0.1, 0.11, mer()); kutu(dz, M, x, 0.43, 1.92, 0.12, -0.4, 0.14, mer(0.94)); yanlar("ascMermer", M, [[x - 0.56, 0.54], [x - 0.56, 2.5], [x + 0.56, 2.5], [x + 0.56, 0.54]], 0, -0.5, mer(0.8));
    kutu("ascTas", M, x, 0.2, 1.4, 0.23, 0, 0.42, kar(R.mermer[1], 0.95)); kutu("ascTas", M, x - 0.05, -0.2, 1.66, 0.42, 0, 0.8, kar(R.mermer[1], 0.88)); izSer(T, "ascNem", M, x - 0.88, x + 0.78, -0.2, 0.22, { d: 0.804, w: 3 });
    topuzlu(S, "ascBoya", M, x - 0.55, x + 0.55, 0.56, 2.44, -0.12, R.demir, { a: 0.22, b: 0.235, q: 0.0105, k: 0.024 }); kutu("ascBoya", M, x, 0.55, 0.035, 1.9, -0.14, -0.09, R.demir); kutu("ascBoya", M, x + 0.02, 1.42, 0.05, 0.11, -0.12, -0.07, renk("#2a2622"));
    // Parmaklığın ardında loş giriş ve fotoğrafta kızıl kahverengi görünen iç kapı
    pano("ascIc", M, D4(x - 1.4, x + 1.4, -0.2, 3), -3.6); for (const [p, q] of [[x - 0.56, x - 1.4], [x + 1.4, x + 0.56]]) S.b("ascIc").dort(M(p, 0, p < x ? -0.5 : -3.6), M(q, 0, p < x ? -3.6 : -0.5), M(q, 3, p < x ? -3.6 : -0.5), M(p, 3, p < x ? -0.5 : -3.6), [0, 0, 1, 0, 1, 1, 0, 1]); S.b("ascTas").dort(M(x - 0.555, 0.545, -0.35), M(x + 0.555, 0.545, -0.35), M(x + 1.2, 0.54, -3.6), M(x - 1.2, 0.54, -3.6), [0, 0, 0.3, 0, 0.3, 0.8, 0, 0.8], [0.2, 0.185, 0.17]); kutu("ascAhsap", M, x, 0.54, 1.1, 2.0, -3.6, -3.5, R.kapi);
  }
  function alinlik(M, u) {
    const x = u(0), K = sivF(0.53, 0.53, 3.2, x), N = Array.from({ length: 21 }, (_, i) => { const t = x + 0.53 * (1 - (i / 20) * 2); return [t, K(t)]; }); pano("ascAlin", M, [[x - 0.53, 3.2], [x + 0.53, 3.2], ...N], 0.03, [0.74, 0.74, 0.75], (a, h) => [(a - x + 0.53) / 1.06, (h - 3.2) / 0.53]); yanlar("ascMermer", M, [[x + 0.53, 3.2], ...N, [x - 0.53, 3.2], [x + 0.53, 3.2]], 0.03, 0, mer(0.85));
    const B = Array.from({ length: 17 }, (_, i) => { const t = 1 - (i / 16) * 2; return [x + 0.61 * t, 2.8 + 0.25 * Math.sqrt(1 - t * t * 0.999)]; }); pano("ascAlin2", M, [...B, [x - 0.61, 2.8]], 0.028, [0.72, 0.72, 0.73], (a, h) => [(a - x + 0.61) / 1.22, (h - 2.8) / 0.25]); yanlar("ascMermer", M, [...B, B[0]], 0.028, 0, mer(0.85)); for (const s of [-1, 1]) { const q = [[x + s * 0.53, 3.17], [x + s * 0.53, 2.98], [x + s * 0.3, 3.1], [x + s * 0.14, 3.17]]; pano("ascMermer", M, s > 0 ? q.slice().reverse() : q, 0.026, mer()); }
  }
  /* ---------- Giriş bölümünün yanları ve dalgalı kurşun örtüsü ---------- */
  function yan() {
    for (const [s, M] of [[-1, hat([-W2, -DJ - 0.2], [-W2, -0.36])], [1, hat([W2, -0.36], [W2, -DJ - 0.2])]]) {
      const L = M.l, x = s < 0 ? L - 1.24 : 1.24, w = 0.44, f = sivF(w, 0.46, 2.66, x), y = [[x - w, 1.12], ...sivN(w, 0.46, 2.66, 18, x), [x + w, 1.12]];
      const e = w + 0.12, mo = (h0, h1, u0, u1) => T.moloz(M, h0, h1, u0, u1, R.moloz, R.molozH, { boy: cep ? [0.2, 0.3] : [0.12, 0.2], en: cep ? [0.25, 0.5] : [0.13, 0.36], ton: (a, h) => 0.82 + 0.18 * Math.min(1, (h + 0.4) / 1.3) }); mo(-0.5, HE - 0.02, 0, x - e); mo(-0.5, HE - 0.02, x + e, L); mo(-0.5, 1.0, x - e, x + e); mo(3.24, HE - 0.02, x - e, x + e); pano("ascDuz", M, D4(x - e, x + e, 1.0, 3.24), 0, R.moloz[0], undefined, [y]);
      yanlar("ascDuz", M, [...y, y[0]], 0.03, -0.42, kar(R.moloz[1], 0.8)); profil(Y("Duz"), M, y, [[-0.005, 0.0, 0.7], [0.0, 0.035], [0.1, 0.03, 0.92], [0.11, -0.01, 0.6]], R.moloz[0]); pano("ascIc", M, y, -0.42); topuzlu(S, "ascBoya", M, x - w, x + w, 1.14, 3.12, -0.08, R.demir, { a: 0.29, b: 0.2, q: 0.0095, k: 0.022, ust: f }); izSer(T, "ascIz", M, 0, L, 1.6, HE, { d: 0.04, w: 5 });
    }
    // Örtü: alın eğrisi geriye uzar
    const n = cep ? 24 : 44, A = Array.from({ length: n + 1 }, (_, i) => { const a = -W2 - 0.13 + (i / n) * (2 * W2 + 0.26); return [a, alin(a) + 0.02]; }), K = Y("Kursun"), k = R.kursunK; for (let i = 0; i < n; i++) { const [a, h] = A[i], [b, e] = A[i + 1], uv = [a / 4, 0, b / 4, 0, b / 4, 1, a / 4, 1]; K.dort(W(a, 0.16, h + 0.075), W(b, 0.16, e + 0.075), W(b, -DJ - 0.4, e + 0.075), W(a, -DJ - 0.4, h + 0.075), uv, kar(R.kursun, 0.75)); K.dort(W(a, 0.16, h), W(b, 0.16, e), W(b, 0.16, e + 0.075), W(a, 0.16, h + 0.075), [0, 0, 0.1, 0, 0.1, 0.02, 0, 0.02], k); K.dort(W(b, 0.16, e), W(a, 0.16, h), W(a, -0.05, h), W(b, -0.05, e), [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], kar(k, 0.55)); }
    for (const s of [-1, 1]) { const a = s * (W2 + 0.13), z = alin(W2) + 0.02, V = [W(a, -DJ - 0.4, z), W(a, 0.16, z), W(a, 0.16, z + 0.075), W(a, -DJ - 0.4, z + 0.075)], uv = [0, 0, 1, 0, 1, 0.02, 0, 0.02]; K.dort(...(s < 0 ? V : [V[1], V[0], V[3], V[2]]), uv, k); const B = [W(a, 0.16, z), W(a, -DJ, z), W(s * W2, -DJ, z), W(s * W2, 0.16, z)]; K.dort(...(s < 0 ? B : B.slice().reverse()), uv, kar(k, 0.5)); }
    if (!cep) for (let j = 1; j < 7; j++) { const b = -j * 0.6; for (let i = 0; i < n; i++) cubuk(S, "ascKursun", W(A[i][0], b, A[i][1] + 0.08), W(A[i + 1][0], b, A[i + 1][1] + 0.08), 0.018, R.kursun, 4); }
  }
  /* ---------- Altıgen gövde ---------- */
  function govde() {
    const V = Array.from({ length: 6 }, (_, i) => { const f = PI / 2 + PI / 6 + (i * PI) / 3; return [Math.cos(f) * KN, OB + Math.sin(f) * KN]; }), HK = [-0.6, ...sirala(-0.25, HG, [0.26, 0.36], r)], ton = eskime(r, { H: HG, ak: 0.26, nem: 0.26, leke: 0.2, akH: 1.4, nemH: 0.7 });
    // V[0]-V[5]: giriş yüzü; sırayla saat yönünün tersi
    for (let i = 0; i < 6; i++) { const M = hat(V[(i + 1) % 6], V[i]), L = M.l, giris = i === 5, x = L / 2, w = 0.625; if (giris) { siraOr(T, R.tas, R.harc, M, 0, L, HK, [dik(L / 2, W2 - 0.12, -0.6, HE - 0.1)], { ton, g: 0.004, kose: 0.022, oyn: 0.007, pah: 0.018, kal: [-0.004, 0.034], dip: -0.024, ara: 0.16 }); continue; }
      const cw = w + 0.24, f = sivF(w, 0.66, 2.4, x), y = [[x - w, 0.53], ...sivN(w, 0.66, 2.4, 26, x), [x + w, 0.53]], dy = [[x - cw + 0.04, 0.33], ...sivN(cw - 0.04, 0.94, 2.36, 26, x), [x + cw - 0.04, 0.33]], HH = HK.filter((h) => h >= 0.33), tu = HH.find((h) => h > 3.36) ?? 3.6;
      const F = sivF(cw - 0.04, 0.94, 2.36, x); siraOr(T, R.tas, R.harc, M, 0, L, HK, [dik(x, cw, 0.33, tu)], { ton, g: 0.004, kose: 0.022, oyn: 0.007, pah: 0.018, kal: [-0.004, 0.034], dip: -0.024, ara: 0.16 }); kemerYuz(T, "ascTas", M, x - cw, x + cw, 0.33, tu, dy, { f: F, x, w: cw - 0.04, H: HH.filter((h) => h > 2.4), c: R.tas[0], derz: kar(R.harc, 0.9) });
      pano("ascMermer", M, dy, 0.018, mer(0.98), undefined, [y]); yanlar("ascMermer", M, [...dy, dy[0]].reverse(), 0, 0.018, mer(0.8)); yanlar("ascMermer", M, [...y, y[0]], 0.018, -0.5, mer(0.82)); kutu("ascMermer", M, x, 0.31, 2 * cw + 0.04, 0.12, -0.1, 0.05, mer()); pano("ascIc", M, y, -0.5); topuzlu(S, "ascBoya", M, x - w, x + w, 0.54, 3.06, -0.12, R.demir, { a: 0.18, b: 0.195, q: 0.0105, k: 0.024, ust: f });
      pano("ascYarik", M, D4(0, L, 0, HG), 0.02, [1, 1, 1], (u, h) => [(u + i * 3) / 2.3, h / 2.3], [dy]); izSer(T, "ascIz", M, 0, L, 2.4, HG, { d: 0.022, w: 5.6, kay: i * 1.3 }); izSer(T, "ascNem", M, 0, L, -0.3, 1.1, { d: 0.022, w: 6, kay: i });
    }
    const p = ters(pol(V)); silmeCok(Y("Duz"), p, g, [[0, HG - 0.03, 0.8], [0.03, HG, 0.7], [0.03, HG + 0.05]], R.tas[1]); silmeCok(Y("Kursun"), p, g, [[0.03, HG + 0.04, 0.4], [0.08, HG + 0.09, 0.6], [0.16, HG + 0.18, 0.75], [0.24, HG + 0.215, 0.9], [0.25, HG + 0.24, 1.15], [0.05, HG + 0.33, 1.4], [-0.62, HG + 0.62, 1.5]], R.kursunK, kar(R.kursun, 0.8));
    if (!cep) for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const M = hat(V[(i + 1) % 6], V[i]), u = ((j + 0.5) / 5) * M.l; cubuk(S, "ascKursun", M(u, HG + 0.06, 0.05), M(u, HG + 0.26, 0.25), 0.014, kar(R.kursun, 0.6), 5); }
    kubbe(S, "ascKursun", P(0, OB), g + 4.72, 3.66, 2.3, 28, R.kursun, { ara: 1 }); S.torna("ascBoya", P(0, OB), [[0.05, 6.98], [0.03, 7.05], [0.022, 7.3], [0.008, 7.62]].map(([a, h]) => [a, g + h]), 8, R.kursunK);
  }
  /* ---------- Arkadaki cami: yeri haritadan, görünen kıble duvarı fotoğraftan ---------- */
  function cami() {
    const K = [[-1.0, 72.0], [9.3, 53.7], [22.4, 61.0], [12.1, 79.3]].map((q) => ab(...q)), H = 7.95, kn = (M, x, h, w, b, kafes) => { const N = [[x - w, h], ...yk(w, h + b - w * 1.05, w * 1.05, x, 14), [x + w, h]]; pano("ascCamY", M, N, 0.012, kafes ? [0.8, 0.8, 0.8] : [1, 1, 1]); profil(Y("Boya"), M, [...N, N[0]], [[-0.02, 0.0, 0.7], [-0.02, 0.05], [0.1, 0.05], [0.1, 0.0, 0.7]], renk("#e9e7e4")); if (kafes) { for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) { const u = x - w + ((i + 0.5) / 6) * 2 * w, v = h + 0.12 + j * 0.24; if (v > h + b - 0.15) continue; pano("ascBoya", M, Array.from({ length: 6 }, (_, z) => { const f = (z / 6) * 2 * PI; return [u + Math.cos(f) * 0.115, v + Math.sin(f) * 0.12]; }), 0.02, renk("#e4e2de"), undefined, [Array.from({ length: 6 }, (_, z) => { const f = (z / 6) * 2 * PI; return [u + Math.cos(f) * 0.07, v + Math.sin(f) * 0.075]; })]); } } else { kutu("ascBoya", M, x, h, 0.06, b, 0.01, 0.045, renk("#e9e7e4")); kutu("ascBoya", M, x, h + b * 0.52, 2 * w, 0.06, 0.01, 0.045, renk("#e9e7e4")); } };
    for (let i = 0; i < 4; i++) { const M = hat(K[i], K[(i + 1) % 4]), L = M.l; pano("ascSiva", M, D4(0, L, 1.3, H), 0, R.cami); pano("ascSiva", M, D4(0, L, -1.5, 1.3), 0.03, R.camiAlt); izSer(T, "ascIz", M, 0, L, 5.6, H, { d: 0.034, w: 11, k: 0.8 }); const xs = i === 1 ? [2.6, L - 2.6] : Array.from({ length: i % 2 ? 3 : 4 }, (_, j) => (L * (j + 0.5)) / (i % 2 ? 3 : 4)); for (const x of xs) { kn(M, x, 4.6, 0.62, 1.95, true); kn(M, x, 1.7, 0.66, 2.1, false); } }
    const p = ters(pol(K)); silmeCok(Y("Siva"), p, g, [[0, H - 0.3], [0.12, H - 0.22], [0.12, H - 0.1], [0.3, H], [0.3, H + 0.22, 1.1]], R.silme); silmeCok(Y("Kursun"), p, g, [[0.32, H + 0.22], [-1.6, H + 0.7]], kar(R.kursun, 0.8), kar(R.kursun, 0.8));
    // Mihrap çıkıntısı: yarım yuvarlak, üstü koni
    { const M = hat(K[1], K[2]), x = M.l / 2 + 0.1, L = [[1.06, 0.82], [1.12, 0.9], [1.12, 1.02], [1.0, 1.05], [1.0, 3.0], [0.86, 3.5], [0.45, 4.05], [0.02, 4.2]]; for (let k = 1; k < L.length; k++) for (let i = 0; i < 16; i++) { const q = (j, [w, h]) => { const f = PI - (j / 16) * PI; return M(x + Math.cos(f) * w, h, Math.sin(f) * w); }; Y("Siva").dort(q(i, L[k - 1]), q(i + 1, L[k - 1]), q(i + 1, L[k]), q(i, L[k]), [0, 0, 0.1, 0, 0.1, 0.3, 0, 0.3], kar(R.cami, k < 4 ? 0.9 : 1)); } kutu("ascBoya", M, 10.9, 1.75, 0.85, 0.85, 0.02, 0.4, renk("#dcdad4")); }
    // Kubbe yeri ve çapı fotoğraftaki görünüşe göre
    { const M = hat(K[1], K[2]), c = M(9.7, 0, -5.5).slice(0, 2), z = H + 0.25; S.torna("ascSiva", c, [[4.55, z - 0.2], [4.55, z + 0.62], [4.72, z + 0.7], [4.72, z + 0.86]].map(([a, h]) => [a, g + h]), 48, R.silme); kubbe(S, "ascKursun", c, g + z + 0.84, 4.5, 2.95, 32, R.kursun, { ara: 1 }); S.torna("ascBoya", c, [[0.16, 0], [0.08, 0.15], [0.2, 0.4], [0.05, 0.62], [0.15, 0.82], [0.03, 1.0], [0.1, 1.16], [0.01, 1.55]].map(([a, h]) => [a, g + z + 3.75 + h]), 12, renk("#c9a23c")); }
  }
  /* ---------- Zemin: asfalt yol, bordür, kilit taşlı kaldırım ---------- */
  function zemin() {
    const n = 46, b0 = -15, b1 = 9, m = 16, yol = -0.32; doseme(Y("Asfalt"), W, -13.5, 13, -15, 13, (a, b) => yol - 0.02 * yum(6, 13, b), 4, [0.2, 0.2, 0.205], 6);
    for (let j = 0; j < n; j++) { const p = b0 + ((b1 - b0) * j) / n, q = b0 + ((b1 - b0) * (j + 1)) / n, A = (b, i) => ken(b) + ((12.5 - ken(b)) * i) / m; for (let i = 0; i < m; i++) { const L = [[A(p, i), p], [A(q, i), q], [A(q, i + 1), q], [A(p, i + 1), p]], ad = L[0][0] < -2.3 && p < 1.3 ? "Duz" : "Kilit"; Y(ad).dort(...L.map(([a, b]) => W(a, b, zem(a, b))), L.flatMap(([a, b]) => [a / 4, b / 4]), ad === "Duz" ? R.beton : [1, 1, 1]); } }
    // Bordür taşları
    for (let i = 1; i < KEN.length; i++) { const [p, a0] = KEN[i - 1], [q, a1] = KEN[i], M = hat([a0, p], [a1, q]), l = M.l, k = Math.max(1, Math.round(l / 0.8)); for (let z = 0; z < k; z++) { const f = (z + 0.5) / k, ust = zem(a0 + (a1 - a0) * f + 0.1, p + (q - p) * f) + 0.02; kutu("ascDuz", M, f * l, yol - 0.12, l / k - 0.015, ust - yol + 0.12, -0.2, 0.02, kar(sec(R.bordur), 0.92 + r() * 0.12)); } }
    cimen(S, "ascOt", W, 90, (z) => { const b = -8 + z() * 9.5, a = ken(b) + 0.1 + z() * 0.5; return [a, b, zem(a, b)]; }, r, R.ot, [0.04, 0.12]);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -15 && a < 14 && b > -17 && b < 14; }; aralikAc(S, o, bos); bosalt(S, o, [[-9, 14, -17, 14], [-32, -3, -34, -7]]); on(); yan(); govde(); cami(); zemin(); };
  // Sağ arkadaki turuncu cepheli apartmanlar ve yola dökülmüş kuru yapraklar
  komsuRenk(S, (b) => { const [a, c] = ab(...b.m); return a > 6 && a < 48 && c < -8 && c > -60 ? "#e0714a" : null; });
  cevreEkle(S, o, () => dokuntu(S, 420, (q) => { const b = -6 + q() * 17; return P(ken(Math.max(-14, Math.min(8.9, b))) - 9 * q() ** 1.6, b); }, () => g - 0.32, ["#b48a4a", "#8f6a38", "#c9a868", "#7a5a34"], rasgeleD(1530), 0.055));
  return o;
}
