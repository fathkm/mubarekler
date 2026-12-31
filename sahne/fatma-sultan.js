// FATMA SULTAN TÜRBESİ (Şehzade Camii haziresi, Fatih/İstanbul; 1586-1588): dört mermer sütunlu, sivri kemerli açık türbe; kurşun kaplı sekizgen kasnak ve kubbe, içi gül kurusu sıva, iki mermer lahit
// Dayanak: Commons'taki serbest fotoğraflar (Dosseman, CC BY-SA 4.0) ve türbedeki müze levhası. Ölçüler lahit boyu ve sütun oranından kestirildi; yer, fotoğraflarda Rüstem Paşa ile Şehzade Mehmed türbelerinin göründüğü açılardan bulundu.
// Yerel eksen: V(x,y,h) x kuzeydoğu (mermer kapı), y kuzeybatı (cami), h döşemeden metre.
import { cevre30 } from "./bulut-d-cevre30.js";
import { ccw } from "./yapi.js";
import { yum, kemerN, icKubbe, dortN } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { Yigin } from "./sehir.js";
import { sehzadeMehmed } from "./sehzade-mehmed.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { cz, leke, KUR, KURK, kar, ters, cokgen, boru, cubuk, yuz, sekilN, ag, ofset, renk, B, P2 } from "./barok-ortak.js";
import { doku } from "./dokular.js";
import { kirM } from "./bulut-d-ortak.js";
import { mezMalzeme, gulce, dalKab, lahitT, sahide, kucukMezar, baklava, akinti, akar, nemli, YES } from "./fatma-sultan-mezar.js";

const KAY = [-24, 40.3], M0 = [-2, -18.2]; // Şehzade Mehmed kaydının bu kayda göre yeri; türbenin o modeldeki (a,b) yeri
const s0 = 1.95, k0 = 0.21, d1 = s0 + k0, d0 = s0 - k0, HS = 2.75, HK = 1.7, HD = 5.05; // sütun ekseni, duvar yarı kalınlığı, dış ve iç yüz, başlık üstü, kemer yüksekliği, saçak altı
const MER = renk("#c3c5c7"), GRI = renk("#c4c1ba"), ESK = renk("#a59f95"), DMR = renk("#24352f"), KRS = renk("#b3adad"), KRK = renk("#8d898c");
const LX = -0.15, LH = [{ y: 1.06, bas: 3 }, { y: -0.36, bas: 1 }]; // iki lahit

let onb = null; unutulacak(() => (onb = null));
function fsMalzeme(cep) {
  if (onb) return onb; const { ortak: { Y }, M } = mezMalzeme(cep), dz = M.mzBitki, gol = M.blGolge, ah = Y({ color: "#5a2a1d", roughness: 0.5 });
  return (onb = { ...M, fsKir: kirM(cep, 1586, { ust: 0.34, ustB: 0.08, akinti: 0.24, leke: 0.1, dip: 0.24, dipB: 0.2, renk: [62, 58, 54], yosun: [58, 60, 40] }),
    fsSiva: isle(Y({ map: doku(cz(512, 512, "#c48a7b", (x, w, h, r) => { leke(x, w, h, 12, 0.22, "244,206,190", "120,62,50"); akinti(x, w, h, r, 26, 0.08); })), roughness: 0.96 }), "puruzlu", { uv: [2, 2], guc: 0.3, kabart: 0.4, doy: 0.05 }),
    fsZemin: isle(Y({ map: doku(cz(512, 512, "#6f695f", (x, w, h, r) => { // düzensiz sal taşı
      const n = 5; for (let j = 0; j < n; j++) { let X = -r() * 60; const y = (j * h) / n; while (X < w) { const l = 90 + r() * 130; x.fillStyle = ["#a39d92", "#979186", "#aea89c", "#8c867c"][(r() * 4) | 0]; x.beginPath(); x.moveTo(X + 3, y + 3 + r() * 5); x.lineTo(X + l - 3, y + 2 + r() * 6); x.lineTo(X + l - 4 + r() * 3, y + h / n - 3 - r() * 4); x.lineTo(X + 2 + r() * 4, y + h / n - 2 - r() * 5); x.fill(); X += l; } } leke(x, w, h, 9, 0.3); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(86,102,52,${r() * 0.35})`; x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 9, 1 + r() * 5, r() * 3, 0, 7); x.fill(); } })), roughness: 0.97 }), "puruzlu", { uv: [2, 2], guc: 0.4, kabart: 0.6, doy: 0.05 }),
    fsCam: Y({ color: "#cfd3cf", roughness: 0.1, metalness: 0.2 }),
    // Çevre modelinin (Şehzade Mehmed) kaplama adları bu sahnenin hafif dokularına bağlanır
    smTas: M.mzTas, smMermer: M.mzEski, smKir: dz, smUst: M.mzTas, smAlt: M.mzTas, smKit: M.mzEski, smSacak: M.mzTas, smPetek: M.blPetek, smCamD: Y({ color: "#5d7682", roughness: 0.2, metalness: 0.3 }), smGolge: gol, smVerde: Y({ color: "#5d7567", roughness: 0.35 }), smAhsap: ah, smSacakA: ah, smDograma: gol, smCam: gol, smKapiKit: M.mzMermer, smPano: Y({ color: "#5c86a8", roughness: 0.3 }), smPanoTac: Y({ color: "#5c86a8", roughness: 0.3 }), smDoseme: M.mzMermer, smYesil: ah, smBitki: dz, smAltin: M.blAltin });
}

// Şehzade Mehmed modelinin tamamı, bu kaydın düzlemine kaydırılarak alınır (dosyası değiştirilmez); içi atılır
function komsu(S) {
  const [KX, KY] = KAY, kay = (L) => L.map(([x, y]) => [x + KX, y + KY]), K = Object.create(S), kutu = {}; let bos = null;
  Object.assign(K, { duvarHat: [], lambaNok: [], ekAgac: null, h: (x, y) => S.h(x + KX, y + KY), ham: (x, y) => S.ham(x + KX, y + KY), b: (ad) => (/^ic/.test(ad) ? (bos ||= new Yigin()) : (kutu[ad] ||= new Yigin())) });
  const sm = sehzadeMehmed(K);
  return { sm, kay, serbest: (x, y) => { const [a, b] = sm.ab(x - KX, y - KY), q = sm.cok(a, b); return q < 7.4 || (a > 3 && a < 10 && Math.abs(b) < 3.4) ? false : undefined; }, kur(at) {
    sm.yap(); for (const [ad, y] of Object.entries(kutu)) { if (!y.i.length) continue; const Y = S.b(ad), yeni = new Int32Array(y.p.length / 3).fill(-1); let n = Y.p.length / 3; for (let k = 0; k < y.i.length; k += 3) { const t = [y.i[k], y.i[k + 1], y.i[k + 2]], or = (e) => (y.p[t[0] * 3 + e] + y.p[t[1] * 3 + e] + y.p[t[2] * 3 + e]) / 3; if (at(...sm.ab(or(0), -or(2)), or(1), ad)) continue; for (const j of t) { if (yeni[j] < 0) { yeni[j] = n++; Y.p.push(y.p[j * 3] + KX, y.p[j * 3 + 1], y.p[j * 3 + 2] - KY); Y.n.push(y.n[j * 3], y.n[j * 3 + 1], y.n[j * 3 + 2]); Y.u.push(y.u[j * 2], y.u[j * 2 + 1]); Y.c.push(y.c[j * 3], y.c[j * 3 + 1], y.c[j * 3 + 2]); } Y.i.push(yeni[j]); } } }
    for (const q of K.duvarHat) (S.duvarHat ||= []).push(kay(q)); for (const q of K.lambaNok) S.lambaNok?.push([q[0] + KX, q[1] + KY, ...q.slice(2)]);
  } };
}

export function fatmaSultan(S) {
  const K = komsu(S), { sm } = K, P0 = sm.P(...M0), C = [P0[0] + KAY[0], P0[1] + KAY[1]], W0 = 0.7714, u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (x, y) => [C[0] + u[0] * x + v[0] * y, C[1] + u[1] * x + v[1] * y], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = sm.G + sm.ZR + 0.08, V = (x, y, h) => [...P(x, y), Z + h], cok = (L) => ccw(L.map((q) => P(...q))), Fy = (p, q) => yuz(S, P(...p), P(...q), Z);
  const W = V, r = rasgele(1588), engel = [[-4.4, 1.02, 1.45], [-2.9, -1.75, 0.5], [-6.3, -1.2, 1.3]];
  const o = {
    merkez: C, yari: 3.2, on: [-u[0], -u[1]], P, T: P, ab, icKat: Z, icMerkez: C, tepe: 8.2, vakit: "ogle", insanOto: 0, eskiMezar: true, dolu: [cok([[-d1, -d1], [d1, -d1], [d1, d1], [-d1, d1]]), ...sm.dolu.filter((_, i) => i !== 7).map(K.kay)], alan: [...sm.alan.map(([t, p]) => [t, K.kay(p)]), ["cim", cok([[-11, -2.9], [6, -2.9], [6, 4.6], [-11, 5.6]])]],
    agac: sm.agac.map(([t, x, y, k]) => [t, x + KAY[0], y + KAY[1], k]).filter(([, x, y]) => { const [a, b] = ab(x, y); return Math.hypot(a, b) > 4.5 && !(a < 0 && a > -16 && b > -4 && b < 12); }), engeller: [], hedefKay: [0, 0],
    yer: (x, y, h) => { const k = sm.yer(x - KAY[0], y - KAY[1], h); return k + (Z - 0.08 - k) * (1 - yum(5, 11, Math.hypot(x - C[0], y - C[1]))); },
    sil: (b) => sm.sil({ ...b, m: [b.m[0] - KAY[0], b.m[1] - KAY[1]] }) || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 8,
    yayDar: [-10, 5], bakis: { u: [-u[0] * 0.93 + v[0] * 0.5, -u[1] * 0.93 + v[1] * 0.5], e: 0.04, d: 12.6 }, yuru: [...P(-7.6, 3.6), ...P(-3.0, 3.0)], icMalzeme: () => fsMalzeme(S.cep),
    serbest: (x, y) => { const [a, b] = ab(x, y); o.icKat = Z; if (a > 0.95 && a < 2.9 && Math.abs(b) < 0.26) return true; if (Math.abs(a) < d1 + 0.4 && Math.abs(b) < d1 + 0.4) { if (Math.max(Math.abs(a), Math.abs(b)) > 1.6) return false; return !LH.some((l) => Math.abs(b - l.y) < 0.75 && Math.abs(a - LX) < 1.35); } if (engel.some(([p, q, k]) => Math.hypot(a - p, b - q) < k)) return false; return K.serbest(x, y); }
  };
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 14 : 12.6; }; // dar telefon ekranında yapının tamamı sığsın
  o.ziyaret = () => [
    { yol: [W(-9.2, 4.8, 2.1), W(-7.4, 3.6, 1.7)], bak: W(0, 0, 3.2), ad: "Fatma Sultan Türbesi", yazi: "Şehzade Mehmed'in torunu Fatma Sultan, 1586'da vefat eden eşi Mehmed Bey için bu açık türbeyi yaptırdı. İki yıl sonra kendisi de yanına defnedildi." },
    { yol: [W(-6.2, 3.6, 1.65), W(-5.4, 2.9, 1.65)], bak: W(-2.1, 0, 3.7), ad: "Kemerler ve gülçeler", yazi: "Baklavalı başlıklı dört sütunu sivri kemerler bağlar. Her kemerin iki yanında yuvarlak bir çiçek kabartması, tepesinde küçük bir gülçe vardır." },
    { yol: [W(-1.2, 3.6, 1.65), W(3.6, 3.5, 1.65), W(5.0, 1.3, 1.6)], bak: W(1.9, 0, 1.9), ad: "Mermer kapı", yazi: "Müze levhasına göre kapının üstünde kelime-i şehâdet yazılıdır. Fotoğraflarda harfleri seçilemediği için burada yeri çiçek dallarıyla gösterildi." },
    { yol: [W(4.0, 0, 1.6), W(2.3, 0, 1.62), W(1.62, 0, 1.62)], bak: W(-1.3, -0.35, 0.95), ad: "İki lahit", yazi: "Mermer lahitlerin yüzlerinde gülçeler ve çiçek dalları işlidir. Güneydeki lahdin baş taşında dilimli bir kavuk durur; öbürünün baş taşı kırıktır." },
    { yol: [W(1.6, -0.04, 1.6), W(1.55, 0, 1.55)], bak: W(-0.6, 0.15, 5.2), ad: "Kubbe", yazi: "Kubbenin içi gül kurusu sıvalıdır; ortasından bir kandil sarkar. Dışı kurşun kaplı, sekizgen kasnaklıdır." },
    { yol: [W(1.6, 0.03, 1.62), W(1.6, 0, 1.62)], bak: W(-1.0, 9, 3.4), ad: "Dedesinin yanı başında", yazi: "Kuzeyde Şehzade Mehmed'in türbesi, kuzeybatıda Rüstem Paşa'nınki görünür. Ziyaret bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...P(3.7, 1.9), Z - 0.08, P(0, 0.4), "dua", "hanim"], [...P(-1.9, 4.3), Z - 0.08, P(0, 0), "bagli", "amca"]];
  o.yap = () => {
    if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - C[0], y - C[1]) > 14);
    K.kur((a, b, h) => { const x = a - M0[0], y = b - M0[1]; if (Math.abs(a + 3) < 2.75 && Math.abs(b + 16) < 2.75) return true; if (h > Z + 3.2 || y < -2.75) return false; return (Math.abs(x) < 6.2 && y < 4.6) || (x < 0 && x > -14.5 && y < 8.4); });
    taban(); sutunlar(); kemerler(); ortu(); ic(); demir(); kapi(); lahitler(); cevre();
  };

  function taban() {
    const D = cok([[-d1 - 0.12, -d1 - 0.12], [d1 + 0.12, -d1 - 0.12], [d1 + 0.12, d1 + 0.12], [-d1 - 0.12, d1 + 0.12]]); S.duvar("mzEski", D, Z - 0.7, Z, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mzEski", r: GRI }); S.b("fsZemin").duz(D, null, Z, B, 2.4);
    for (let i = 0; i < 46; i++) { const x = (r() - 0.5) * 3.8, y = (r() - 0.5) * 3.8; if (Math.abs(x) < 1.45 && LH.some((l) => Math.abs(y - l.y) < 0.78)) continue; ot(S.b("mzBitki"), W(x, y, 0), 0.05 + r() * 0.12, r, YES, 6); }
  }
  function sutunlar() {
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = P(i * s0, j * s0), T = (L, ad = "mzMermer", n = 24, k = MER) => S.torna(ad, c, L.map(([q, h]) => [q, Z + h]), n, k, 1, 0.25);
      S.kademe("mzMermer", c, [[0.27, Z - 0.05], [0.27, Z + 0.05]], 24, GRI); T([[0.27, 0.05], [0.255, 0.1], [0.21, 0.13], [0.2, 0.17]]); T([[0.195, 0.17], [0.192, 0.9], [0.172, 2.13]]); T([[0.172, 2.13], [0.19, 2.14], [0.195, 2.17], [0.18, 2.19]]); T([[0.183, 2.19], [0.197, 2.2], [0.197, 2.23], [0.183, 2.24]], "mzAltin"); T([[0.18, 2.24], [0.19, 2.27]]);
      baklava(S, "mzMermer", c, W0, Z + 2.27, Z + 2.66, 0.18, 0.235, MER); S.kutu("mzMermer", c, u, Z + 2.66, 0.54, 0.54, 0.09, MER); S.kutu("mzDemir", c, u, Z + HS - 0.015, 0.58, 0.58, 0.035, DMR); }
  }
  const kemerL = (w, h, ek = 0) => { const L = kemerN(w + ek, h + ek * 1.08, HS, 26); return L; };
  function kemerler() {
    const yon = [[[-d1, d1], [-d1, -d1]], [[d1, -d1], [d1, d1]], [[-d0, -d1], [d0, -d1]], [[d0, d1], [-d0, d1]]];
    yon.forEach(([a, b], i) => {
      const F = Fy(a, b), l = F.l / 2, K1 = kemerL(d0, HK), sh = sekilN([[-l, HS], ...(l > d0 + 0.01 ? [[-d0, HS]] : []), ...K1.slice(1, -1), ...(l > d0 + 0.01 ? [[d0, HS]] : []), [l, HS], [l, HD], [-l, HD]]); F.sek("mzMermer", sh, -2 * k0, 2 * k0, MER);
      const G = i < 2 ? F : Fy([a[0] * (d1 / d0), a[1]], [b[0] * (d1 / d0), b[1]]);
      // Kemer silmesi: iki ince çizgi, tepede küçük gülçe
      for (const [e, q] of [[0.19, 0.013], [0.25, 0.018], [0.285, 0.009]]) { const L = kemerN(d0 + e, HK + e * 1.05, HS, 26).filter(([x]) => Math.abs(x) < d1 - 0.02); boru(S, "mzMermer", G, L, 0.004, q, kar(MER, 0.97)); }
      gulce(S, G, 0, HS + HK + 0.24, 0.065, { ad: "mzMermer", c: MER, kat: [[7, 0.75]] }); gulce(S, G, -1.42, 4.52, 0.155, { ad: "mzMermer", c: MER, kat: [[6, 0.8], [6, 0.42]] }); gulce(S, G, 1.42, 4.52, 0.155, { ad: "mzMermer", c: MER, kat: [[14, 0.85], [10, 0.58], [6, 0.32]] });
      // Taş derzleri: dikey iki ek ve kemer üstü yatay ek
      for (const [p, q] of [[[-d1 + 0.05, 3.42], [-1.6, 3.42]], [[1.6, 3.42], [d1 - 0.05, 3.42]], [[-1.2, 4.72], [-1.2, HD]], [[1.05, 4.72], [1.05, HD]], [[-0.35, 4.75], [-0.35, HD]]]) F.kutu("mzKara", (p[0] + q[0]) / 2, Math.min(p[1], q[1]), 0.0015, Math.max(0.006, q[0] - p[0]), Math.max(0.006, Math.abs(q[1] - p[1])), 0.004, renk("#e4e1da"));
      akar(S, G, -d1, d1, HD, 0.42); for (const s of [-1, 1]) akar(S, G, s > 0 ? 1.62 : -d1, s > 0 ? d1 : -1.62, HD, 1.5);
      { const kirU = (x, h) => [x / 3.2 + i * 0.31, (h - HS) / (HD - HS)], Yk = S.b("fsKir"), nn = 28; for (let q = 0; q < nn; q++) { const x0 = -d1 + (2 * d1 * q) / nn, x1 = -d1 + (2 * d1 * (q + 1)) / nn, alt = (x) => { if (Math.abs(x) >= d0) return HS; let b = HS; for (let m = 1; m < K1.length; m++) { const [p, r2] = [K1[m - 1], K1[m]]; if ((p[0] - x) * (r2[0] - x) <= 0 && Math.abs(r2[0] - p[0]) > 1e-6) b = Math.max(b, p[1] + ((r2[1] - p[1]) * (x - p[0])) / (r2[0] - p[0])); } return b; }, a0 = alt(x0), a1 = alt(x1); Yk.dort(G.V(x0, a0, 0.006), G.V(x1, a1, 0.006), G.V(x1, HD, 0.006), G.V(x0, HD, 0.006), [...kirU(x0, a0), ...kirU(x1, a1), ...kirU(x1, HD), ...kirU(x0, HD)], B); } }
      // Gergi demiri
      const R0 = Fy([a[0] * (s0 / Math.abs(a[0])), a[1] * (s0 / Math.abs(a[1]))], [b[0] * (s0 / Math.abs(b[0])), b[1] * (s0 / Math.abs(b[1]))]); R0.kutu("mzDemir", 0, HS + 0.005, 0, 2 * s0, 0.055, 0.03, DMR);
    });
  }
  function ortu() {
    const D = cok([[-d1, -d1], [d1, -d1], [d1, d1], [-d1, d1]]); for (const [h, y, d] of [[0.05, 0, 0.02], [0.05, 0.05, 0.045], [0.06, 0.1, 0.075]]) S.silme("mzMermer", D, Z + HD + y, h, d, MER); S.silme("kursun", D, Z + HD + 0.155, 0.05, 0.19, KRK);
    // Kurşun etek: kareden sekizgene
    const dk = 1.98, O = cokgen(8, dk), yS = Z + HD + 0.205, yE = Z + HD + 0.36, e = d1 + 0.19, Y = S.b("kursun"), Q = (t) => { const c = Math.cos(t), s = Math.sin(t), k = e / Math.max(Math.abs(c), Math.abs(s)); return [...P(c * k, s * k), yS]; };
    for (let i = 0; i < 8; i++) { const a = O[i], b = O[(i + 1) % 8], ta = Math.atan2(a[1], a[0]), tb = ta + P2 / 8, tm = ta + P2 / 16, m = (i % 2 ? Q(tm) : null), A = [...P(...a), yE], C2 = [...P(...b), yE]; if (m) { Y.dort(Q(ta), m, A, A, [0, 0, 0.5, 0, 0, 0.4, 0, 0.4], KRS); Y.dort(m, C2, A, A, [0, 0, 0.5, 0.4, 0, 0.4, 0, 0.4], KRS); Y.dort(m, Q(tb), C2, C2, [0, 0, 0.5, 0, 0.5, 0.4, 0.5, 0.4], KRS); } else Y.dort(Q(ta), Q(tb), C2, A, [0, 0, 1, 0, 1, 0.3, 0, 0.3], KRS); }
    // Kurşun kaplı kasnak, dikey kenetler
    const OD = O.map((q) => P(...q)), y1 = Z + HD + 1.06; S.duvar("kursun", OD, yE - 0.05, y1, { genis: 9, aralik: 1, kat: 1, katYuk: 9, duzAd: "kursun", r: KRK }); O.forEach((a, i) => { const b = O[(i + 1) % 8], F = Fy(a, b); for (let k = 0; k <= 3; k++) { const x = (k / 3 - 0.5) * F.l; cubuk(S, "kursun", F.V(x, HD + 0.32, 0.008), F.V(x, HD + 1.05, 0.008), 0.022, KRS, 5); } });
    S.silme("mzMermer", OD, y1, 0.07, 0.05, MER); S.silme("kursun", OD, y1 + 0.07, 0.05, 0.1, KRK); 
    // Kubbe: on altı kaburgalı kurşun örtü
    const y2 = y1 + 0.12, R = 1.83, H = 1.56, KB = (i, k, ek = 0) => { const t = W0 + (i / 48) * P2, e2 = (k / 12) * 1.5708, q = R * Math.cos(e2) + ek * Math.cos(e2); return [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), y2 + H * Math.sin(e2) + ek * Math.sin(e2)]; };
    S.b("kursun").duz(ofset(OD, 0.1), null, y2, KRS); ag(S.b("kursun"), (i, j) => KB(i, j), 48, 12, renk("#b6b1b2"), (i, j) => [i / 9, j / 5]); for (let i = 0; i < 16; i++) for (let k = 0; k < 11; k++) cubuk(S, "kursun", KB(i * 3 + 1.5, k, 0.006), KB(i * 3 + 1.5, k + 1, 0.006), 0.026, renk("#a39ea0"), 5); for (const k of [4, 8]) for (let i = 0; i < 48; i++) cubuk(S, "kursun", KB(i, k, 0.001), KB(i + 1, k, 0.001), 0.008, KRS, 3);
    const T = y2 + H; S.torna("mzMermer", C, [[0.17, T - 0.03], [0.12, T + 0.03], [0.05, T + 0.08], [0.042, T + 0.16], [0.085, T + 0.2], [0.09, T + 0.25], [0.04, T + 0.3], [0.036, T + 0.4], [0.075, T + 0.45], [0.082, T + 0.52], [0.045, T + 0.58], [0.03, T + 0.64], [0.05, T + 0.7], [0.03, T + 0.8], [0.004, T + 0.95]], 14, GRI);
  }
  function ic() { // pandantif ve kubbe: gül kurusu sıva
    const Rk = d0 * Math.SQRT2, nk = (t, q) => { const c = Math.cos(t), s = Math.sin(t), kare = (d0 + 0.015) / Math.max(Math.abs(c), Math.abs(s)), rr = d0 + (kare - d0) * q, h = HS + Math.sqrt(Math.max(0, Rk * Rk - rr * rr)); return [...P(c * rr, s * rr), Z + h]; }; ag(S.b("fsSiva"), (i, j) => nk((i / 64) * P2, 1 - j / 8), 64, 8, B, (i, j) => [i / 12, j / 6]);
    icKubbe(S, "fsSiva", C, Z + HS + d0, d0, 1.42, B, 48, 10); { const L = Array.from({ length: 49 }, (_, i) => nk((i / 48) * P2, 0)); for (let i = 0; i < 48; i++) cubuk(S, "fsSiva", L[i], L[i + 1], 0.02, kar(B, 0.8), 4); }
    // Zincirli kandil
    const y = 3.35, T = Z + HS + d0 + 1.4; cubuk(S, "mzDemir", [...C, T], [...C, Z + y + 0.72], 0.007, B, 4); S.torna("mzDemir", C, [[0.005, Z + y + 0.78], [0.05, Z + y + 0.72], [0.02, Z + y + 0.66]], 8); for (let i = 0; i < 3; i++) { const t = (i / 3) * P2 + 0.4; cubuk(S, "mzDemir", [...C, Z + y + 0.68], [C[0] + 0.15 * Math.cos(t), C[1] + 0.15 * Math.sin(t), Z + y + 0.26], 0.006, B, 4); } S.torna("mzDemir", C, [[0.155, Z + y + 0.29], [0.17, Z + y + 0.27], [0.165, Z + y + 0.22], [0.15, Z + y + 0.21]], 18); S.torna("fsCam", C, [[0.15, Z + y + 0.25], [0.158, Z + y + 0.12], [0.13, Z + y], [0.07, Z + y - 0.08], [0.02, Z + y - 0.11], [0.025, Z + y - 0.14], [0.004, Z + y - 0.17]], 18);
  }
  function parmak(p, q, H = 1.62) { const F = Fy(p, q), l = F.l, n = Math.max(1, Math.round(l / 0.13)); F.kutu("mzEski", 0, -0.02, 0, l, 0.18, 0.2, GRI); for (const h of [0.24, H - 0.2]) F.kutu("mzDemir", 0, h, 0, l, 0.026, 0.012, B); for (let i = 0; i <= n; i++) { const x = (i / n - 0.5) * l; cubuk(S, "mzDemir", F.V(x, 0.16, 0), F.V(x, H - 0.06, 0), 0.0075, B, 5); const T = F.V(x, H - 0.07, 0); S.torna("mzDemir", T.slice(0, 2), [[0.007, T[2]], [0.016, T[2] + 0.03], [0.002, T[2] + 0.13]], 5); } }
  function demir() { const e = s0 - 0.19; parmak([-s0, e], [-s0, -e]); parmak([-e, -s0], [e, -s0]); parmak([e, s0], [-e, s0]); parmak([s0, -e], [s0, -0.52]); parmak([s0, 0.52], [s0, e]); }
  function kapi() { // mermer söveli kapı, dilimli taç
    const F = Fy([s0 + 0.12, -0.5], [s0 + 0.12, 0.5]), k = 0.24, H = 1.9, r1 = ESK; for (const s of [-1, 1]) { F.kutu("mzEski", s * 0.4, 0, -k / 2, 0.2, H, k, r1); F.kutu("mzEski", s * 0.4, 0, -k / 2, 0.24, 0.16, k + 0.05, r1); boru(S, "mzEski", F, [[s * 0.34, 0.18], [s * 0.34, H]], 0.004, 0.012, r1); }
    F.kutu("mzEski", 0, H, -k / 2, 1.02, 0.36, k, r1); for (const z of [1, -1]) { const G = z > 0 ? F : Fy([s0 + 0.12 - k, 0.5], [s0 + 0.12 - k, -0.5]); G.kutu("mzEski", 0, H + 0.04, 0.005, 0.9, 0.28, 0.012, kar(r1, 0.86)); for (let i = 0; i < 4; i++) { const x = -0.36 + i * 0.24; gulce(S, G, x, H + 0.18, 0.075, { c: r1, z: 0.03, kat: [[7, 0.8]], cerc: false }); if (i < 3) dalKab(S, G, x + 0.12, H + 0.08, 0.17, i % 2 ? 1 : -1, { c: r1, z: 0.028 }); } }
    F.kutu("mzEski", 0, H + 0.36, -k / 2, 1.1, 0.05, k + 0.1, r1); F.kutu("mzEski", 0, H + 0.41, -k / 2, 1.18, 0.05, k + 0.18, r1); const T = [[-0.59, H + 0.46]], n = 13; for (let i = 0; i <= n; i++) { const t = i / n, x = -0.59 + 1.18 * t, h = 0.1 + 0.17 * Math.sin(Math.PI * t) ** 1.4; T.push([x, H + 0.46 + h - 0.035]); if (i < n) T.push([x + 0.045, H + 0.46 + h + 0.02]); } T.push([0.59, H + 0.46]); F.sek("mzEski", sekilN(ters(T)), -k - 0.02, k + 0.06, r1); for (let i = 0; i < 9; i++) F.kutu("mzEski", -0.48 + i * 0.12, H + 0.47, 0.045, 0.035, 0.11 + 0.1 * Math.sin((Math.PI * (i + 1)) / 10), 0.03, kar(r1, 0.92));
    F.kutu("mzEski", 0, -0.12, -0.05, 0.9, 0.14, 0.5, r1);
    // Dışa açık demir kanat, parmaklığa yaslı
    const G = Fy([s0 + 0.2, 0.54], [s0 + 0.2, 1.16]); for (const h of [0.12, 1.8]) G.kutu("mzDemir", 0, h, 0, 0.62, 0.03, 0.02); for (let i = 0; i <= 5; i++) cubuk(S, "mzDemir", G.V(-0.3 + i * 0.12, 0.12, 0), G.V(-0.3 + i * 0.12, 1.82, 0), 0.009, B, 5);
  }
  function lahitler() {
    LH.forEach((l, i) => { const Vl = (x, y, h) => V(x + LX, l.y + y, h), t = i ? renk("#948c80") : renk("#a39c90"), k = lahitT(S, Vl, 0, { L: 2.02, W: 0.78, H: 0.62, bas: [[0.24, 0.12], [0.12, 0.15]], r: t, r0: r, otlu: 5 });
      if (i) { sahide(S, P(LX - 0.9, l.y), [-u[0], -u[1]], Z + k - 0.02, 0.72, { w: 0.22, k: 0.19, tip: 9, r: t }); const c = P(LX - 0.9, l.y); S.torna("mzEski", c, [[0.075, Z + k + 0.68], [0.08, Z + k + 0.78]], 12, t); dilim(c, Z + k + 0.74, t); }
      else { sahide(S, P(LX + 0.9, l.y), u, Z + k - 0.02, 0.62, { w: 0.34, k: 0.1, tip: 2, r: t, eg: 0.18 }); for (const [x, y, q] of [[0.45, 0.02, 0.17], [-0.42, 0.03, 0.2]]) { const m = Vl(x, y, k - 0.04); S.torna("mzKara", m.slice(0, 2), [[q, m[2]], [q * 1.02, m[2] + 0.04], [q * 0.8, m[2] + 0.06], [0.01, m[2] + 0.065]], 9, renk("#d8d4cc")); } }
    });
  }
  const dilim = (c, y, t) => { const n = 9; ag(S.b("mzEski"), (i, j) => { const a = (i / (n * 6)) * P2, e = (j / 10) * Math.PI, q = 0.225 * Math.max(0.02, Math.sin(e)) ** 0.75 * (0.72 + 0.28 * Math.abs(Math.sin((a * n) / 2)) ** 0.5); return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a), y + 0.17 * (1 - Math.cos(e))]; }, n * 6, 10, t, (i, j) => [i / 24, j / 12]); S.torna("mzEski", c, [[0.06, y + 0.31], [0.04, y + 0.38], [0.004, y + 0.42]], 8, t); };
  function cevre() { // türbenin batısındaki çiçekli lahit ve eski mezarlar
    const g = (a, b) => S.h(...P(a, b)) - Z, dd = u, Vo = (x, y, h) => V(-4.4 + x, 1.02 + y, h - 0.08), t = renk("#b4b5b6"), k = lahitT(S, Vo, 0, { L: 2.05, W: 0.92, H: 0.68, bas: [[0.1, 0.16]], r: t, r0: r, ot: 0, cicek: 0 }); { const m = S.cep ? 90 : 190; for (let q = 0; q < m; q++) ot(S.b("mzBitki"), Vo((r() - 0.5) * 1.75, (r() - 0.5) * 0.68, k - 0.06), 0.1 + r() * 0.12, r, YES, 6); S.b("mzBitki").dort(Vo(-0.9, -0.36, k - 0.03), Vo(0.9, -0.36, k - 0.03), Vo(0.9, 0.36, k - 0.03), Vo(-0.9, 0.36, k - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(YES[2], 0.8)); } for (let q = 0; q < 34; q++) { const m = Vo((r() - 0.5) * 1.1 + 0.1, (r() - 0.5) * 0.5, k + 0.05 + r() * 0.05), k2 = renk(["#d9a928", "#3c2350", "#c98d24", "#2f1d42"][(r() * 4) | 0]); for (let e = 0; e < 5; e++) { const a = (e / 5) * P2, b = a + 1.1; S.b("mzBitki").dort([m[0], m[1], m[2]], [m[0] + 0.028 * Math.cos(a), m[1] + 0.028 * Math.sin(a), m[2] + 0.008], [m[0] + 0.036 * Math.cos((a + b) / 2), m[1] + 0.036 * Math.sin((a + b) / 2), m[2] + 0.01], [m[0] + 0.028 * Math.cos(b), m[1] + 0.028 * Math.sin(b), m[2] + 0.008], [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], k2); } }; sahide(S, P(-5.3, 1.02), [-u[0], -u[1]], Z + k - 0.1, 0.98, { w: 0.27, k: 0.2, tip: 9, r: t }); { const c = P(-5.3, 1.02); S.torna("mzEski", c, [[0.09, Z + k + 0.86], [0.12, Z + k + 0.92], [0.16, Z + k + 1.1], [0.15, Z + k + 1.31], [0.004, Z + k + 1.32]], 10, t); ag(S.b("mzEski"), (i, j) => { const a = (i / 48) * P2, e = j / 8, q = (0.085 + 0.085 * Math.sin(Math.min(1, e * 1.25) * 1.5708) - 0.03 * Math.max(0, e - 0.75) * 4) * (0.82 + 0.26 * Math.abs(Math.sin((a * 9) / 2)) ** 0.6); return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a), Z + k + 0.9 + 0.42 * e]; }, 48, 8, t, (i, j) => [i / 24, j / 12]); } sahide(S, P(-3.5, 1.02), u, Z + k - 0.1, 0.98, { w: 0.46, tip: 3, r: t }); sahide(S, P(-2.9, -1.75), u, Z - 0.1, 1.75, { w: 0.4, k: 0.14, tip: 2, r: t });
    for (const [a, b, s, tip] of [[4.6, -1.4, 1, 0], [4.9, 2.9, 0.95, 2], [6.6, 0.9, 1, 1], [6.9, -1.7, 1.05, 3], [-7.4, -1.1, 1.05, 2], [-9.8, -0.2, 0.95, 0], [-10.4, 5.0, 1, 1], [-8.6, 7.2, 0.95, 5], [-3.6, 6.3, 1, 4], [-0.6, 5.7, 0.95, 0], [2.3, 5.9, 1.05, 2]]) kucukMezar(S, P, a, b, dd, Z + g(a, b), r, { s, tip }); 
    for (let i = 0; i < (S.cep ? 260 : 620); i++) { const a = -11 + r() * 17, b = -2.9 + r() * 7.8; if (Math.abs(a) < d1 + 0.2 && Math.abs(b) < d1 + 0.2) continue; ot(S.b("mzBitki"), W(a, b, g(a, b)), 0.12 + r() * 0.2, r, YES, 6); }
  }
  return cevre30(S, o, "fatma-sultan");
}
