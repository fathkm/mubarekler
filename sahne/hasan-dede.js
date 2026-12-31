// HASAN DEDE TÜRBESİ (Eyüpsultan): düzgün kesme taştan, alaturka kiremitli küçük türbe; caddeye bakan yüzünde söveli iki küçük pencere, bitişiğinde ahşap kaplama ev.
// Dayanak: Commons'taki tek serbest fotoğraf (CC0). Türbenin sınırı haritadan (5,2 m kenarlı kare); görünen yüz batı yüzü sayıldı, çünkü fotoğraftaki solda bitişik ev yalnız bu yöne uyuyor. Yükseklik ve pencereler fotoğrafın kamera çözümünden.
// Tahminler: kuzey, doğu ve güney yüzler görünmüyor, sade çizildi. İçinin fotoğrafı yok, içi yapılmadı. Cephedeki eski kitabenin yeri fotoğraftan seçilemediği için çizilmedi.
// Yerel eksen: a cepheye bakanın sağına (güney), b cepheden dışarı (batı), h kaldırımdan yukarı; (0, 0) cephenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { eskime, silmeCok, orgu, lokma, dik } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla, kirmaCati } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { renk } from "./yapi.js";
import { aMalzeme, siraOrgu, iz, agacEkle, ahsapKapla, evPencere, parke, gurCali, surgunM, igneliAgac } from "./bulut-a-ortak.js";

const R = { tas: T_(["#ece8dc", "#e1dcd0", "#f3f0e6", "#d6d1c3", "#e7e3d7"]), harc: renk("#a7a294"), sove: T_(["#c3bcab", "#b7b09e"]), silme: renk("#ded1b3"), kiremit: T_(["#7a5042", "#684539", "#8a5c4a", "#59403a", "#93654f"]), demir: renk("#3d6152"), kara: renk("#1c1e20"), kapla: renk("#d7d7da"), beyaz: renk("#e2e1dd"), parke: T_(["#85868a", "#7a7b7f", "#919296"]), derz: renk("#5d5a55"), ot: T_(["#5d7f34", "#78994a", "#4a6a2a"]), yaprak: T_(["#3f5c2c", "#547539"]), kirmizi: renk("#a5262b"), igne: T_(["#3b5230", "#4a653a", "#2e4227"]), kabuk: renk("#5a473a"), beton: T_(["#a8a499", "#9b978d"]) };
const HL = 2.62, D = 5.2, H = 2.93; // yarı en, derinlik, saçak altı
const levhaT = () => { const [c, x] = tuval(768, 512); x.fillStyle = "#ecebe6"; x.fillRect(0, 0, 768, 512); eskit(c, x, 71, 0.1); x.strokeStyle = "#55565a"; x.lineWidth = 6; x.strokeRect(16, 16, 736, 480); x.fillStyle = "#26272b"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 104px Arial, sans-serif"; ["HASAN DEDE", "HAZRETLERİ", "TÜRBESİ"].forEach((s, i) => x.fillText(s, 384, 120 + i * 138, 660)); for (const [a, b] of [[44, 44], [724, 44], [44, 468], [724, 468]]) { x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); } return c; };

export function hasanDede(S) {
  const X = eksen(S, [-2.46, 0.85], 289, [8, 8], 0.06), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep;
  const EV = [[-HL, 0.02], [-HL, -7.4], [-HL - 9.5, -7.4], [-HL - 9.5, 0.02]];
  const o = sahneO(S, X, {
    yari: 3, tepe: 3.3, vakit: "ogle", icMalzeme: () => aMalzeme("hsnd", S.cep, 1772, () => ({ hsndLevha: levhaM(levhaT(), S.cep, { roughness: 0.5 }), hsndYaprak: Mt({ roughness: 0.75, side: 2 }), ...surgunM("hsnd") })), icKat: g, hedefKay: [X.n[0] * 1.6, X.n[1] * 1.6], bakisAyar: { u: 0.3, e: 0.05, d: 6.6, dik: { s: 0.25, e: 0.08, d: 9.5 } }, yayDar: [-5, 4], yama: { m: P(0, 3), y: 14 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a + 1) - 8), Math.max(0, -5 - b, b - 9)); return g - 0.05 + (h - g + 0.05) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b < 0.4 && b > -D - 0.3 && a < HL + 1.6 && a > -HL - 10) return false; if (Math.hypot(a - 1.0, b - 1.15) < 0.4) return false; return b > 0 && b < 9 && Math.abs(a) < 9 ? true : undefined; },
    dolu: [pol([[-HL, 0], [HL, 0], [HL, -D], [-HL, -D]]), pol(EV)], sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a, c + 2.6) < 1.6 || (a < -5 && a > -24 && c < 2 && c > -14); }, alan: [["tasZ", pol([[-13, 9], [9, 9], [9, 0], [-13, 0]])]], agac: [], yuru: [...P(1, 6), ...P(3, 3)]
  });
  o.ziyaret = () => [
    { yol: [V(3.4, 6.6, 1.65), V(2.7, 5.4, 1.62)], bak: V(-0.3, 0, 1.75), ad: "Hasan Dede Türbesi", yazi: "Eyüpsultan’ın en eski yapılarındandır; 16-17. yüzyıla tarihlenir. Düzgün kesme taştan yapılmış, kiremitle örtülmüştür. Caddeye bakan bu yüz fotoğrafa göre, görünmeyen öteki yüzler yaklaşık çizildi." },
    { yol: [V(1.6, 3.8, 1.6), V(1.3, 2.4, 1.55)], bak: V(0.95, 0, 1.95), ad: "Sağdaki pencere", yazi: "Taş söveli küçük pencerenin ardındaki bölmede Hasan Dede’nin olduğu rivayet edilen sanduka bulunur. Kitabe burayı nahlbend Hacı Hasan’ın türbesi diye anar; Çolak Hasan Dede ile aynı kişi olduğu kesin değildir." },
    { yol: [V(-0.4, 3.4, 1.6), V(-1.1, 2.4, 1.58)], bak: V(-1.45, 0, 2.2), ad: "Soldaki pencere", yazi: "Daha küçük olan bu pencere mihraplı çilehaneye açılır. İçinin fotoğrafı bulunamadığı için ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "hsnd", o, R.tas, R.harc, 1772); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, dz = "hsndDuz", bo = "hsndBoya";
  // Pencereler: [orta, yarı en, alt, üst, söve dış yarı en, lento üstü, denizlik altı]
  const PN = [[-1.445, 0.205, 1.51, 2.24, 0.44, 2.42, 1.34], [0.95, 0.195, 1.18, 1.85, 0.355, 2.03, 1.0]];
  function pencere(M, [x, w, a, b, q, c, e], kucuk) {
    const z = -0.32, dq = 0.045; for (const s of [-1, 1]) kutu(dz, M, x + s * (w + q) / 2, a, q - w, b - a, z, dq, sec(R.sove)); kutu(dz, M, x, b, 2 * q + 0.16, c - b, z, dq + 0.018, kar(R.sove[0], 1.04)); kutu(dz, M, x, e, 2 * q + 0.2, a - e, z, dq + 0.045, kar(R.sove[0], 1.02)); if (kucuk) kutu(dz, M, x + 0.03, c + 0.004, 0.42, 0.16, -0.05, 0.012, kar(R.sove[1], 0.9));
    pano("hsndCam", M, D4(x - w, x + w, a, b), -0.26); for (const u of [-w + 0.02, 0, w - 0.02]) kutu(bo, M, x + u, a, 0.035, b - a, -0.26, -0.22, kar(R.demir, 0.8)); lokma(S, bo, M, x - w, x + w, a, b, -0.05, R.demir, { a: 0.105, q: 0.0095, k: 0.018 });
  }
  function turbe() {
    const KY = [[-HL, 0], [HL, 0], [HL, -D], [-HL, -D]], sr = [0.0, 0.3, 0.6, 0.9, 1.2, 1.51, 1.82, 2.13, 2.42, 2.68, H]; KY.forEach((q, i) => { const M0 = hat(q, KY[(i + 1) % 4]), M = (u, h, d = 0) => M0(u + M0.l / 2, h, d), h2 = M0.l / 2, ton = eskime(r, { H, ak: 0.16, nem: 0.32, leke: 0.05, nemH: 0.7, akH: 0.5 }); if (i === 3) return;
      const DL = i ? [] : [...PN.map(([x, , , , p, c, e]) => dik(x, p, e, c))]; siraOrgu(T, M, -h2, h2, [-0.6, ...sr], { K: R.tas, harc: R.harc, ton, delik: DL, en: [0.55, 1.25], g: 0.0022, kose: 0.006, oyn: 0.002, pah: 0.004, kal: [-0.002, 0.004] }); if (!i) PN.forEach((p, k) => pencere(M, p, !k));
      iz(T, "hsnd", M, -h2, h2, 0, 1.1, { ad: "Nem", d: 0.012, w: 5, kay: i * 2, k: 0.7 }); iz(T, "hsnd", M, -h2, h2, 0, 0.42, { ad: "Yos", d: 0.014, w: 4, kay: i, k: 0.5 }); iz(T, "hsnd", M, -h2, h2, 2.45, H, { d: 0.012, w: 6, kay: i, k: 0.6 });
      if (!i) { kutu(dz, M, 0.99, 2.05, 0.44, 0.29, 0, 0.02, R.beyaz); pano("hsndLevha", M, D4(0.775, 1.205, 2.055, 2.335), 0.022, [1, 1, 1], (u, h) => [(u - 0.775) / 0.43, (h - 2.055) / 0.28]); } });
    const p = pol(KY); silmeCok(Y("Duz"), p, g, [[0, H - 0.02, 0.75], [0.02, H], [0.05, H + 0.05, 0.9], [0.09, H + 0.09, 0.95], [0.11, H + 0.11, 1.02], [0.11, H + 0.16], [0, H + 0.17]], R.silme); kirmaCati(S, o, "hsnd", [-HL - 0.02, HL + 0.15, -D - 0.15, 0.15], H + 0.18, 0.92, [-0.5, 0.9], -D / 2, R.kiremit, { en: 0.17, boy: 0.32 });
    // Sağda arsa duvarı, üstünde saksı ve ince demir korkuluk
    { const M = hat([HL + 0.02, -0.12], [HL + 5, -0.12]); orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: M.l, h0: -0.6, h1: 1.02, boy: [0.26, 0.4], en: [0.4, 0.8], K: R.beton, harc: R.harc, r, ton: eskime(r, { H: 1.2, ak: 0.3, nem: 0.4, leke: 0.2, nemH: 0.6, akH: 0.5 }) }); kutu("hsndBeton", M, M.l / 2, 1.02, M.l, 0.08, -0.35, 0.05, R.beton[0]); S.kutu("hsndTas", P(HL + 2.5, -0.32), t, g - 0.5, 4.96, 0.36, 1.52, R.beton[1], 0.8); iz(T, "hsnd", M, 0, M.l, 0, 1, { ad: "Nem", d: 0.012, w: 5 }); for (const h of [1.16, 1.75]) cubuk(S, bo, M(0.05, h, -0.05), M(M.l, h, -0.05), 0.012, R.kara, 5); for (let i = 0; i < 42; i++) cubuk(S, bo, M(0.06 + i * 0.118, 1.1, -0.05), M(0.06 + i * 0.118, 1.75, -0.05), 0.006, R.kara, 5); S.torna("hsndTugla", P(HL + 0.34, -0.36), [[0.09, g + 1.1], [0.13, g + 1.3], [0.145, g + 1.31], [0.145, g + 1.35], [0.11, g + 1.34]], 16, renk("#4a5a74")); for (const [a, h, q] of [[0.34, 1.45, 0.24], [1.3, 1.5, 0.34], [2.3, 1.6, 0.42], [3.6, 1.5, 0.4]]) gurCali(S, "hsndYaprak", P(HL + a, -0.45), g + h - 0.15, { R: q, H: 0.6, n: 420, L: R.yaprak, r, boy: 0.045 }); }
  }
  function ev() {
    const HE = 5.75, hat2 = (p, q) => { const M = hat(p, q), N = (u, h, d) => M(u, h - 0.42, d); return Object.assign(N, { l: M.l }); }, F = hat2(EV[3], EV[0]), G = hat2(EV[0], EV[1]), l = F.l, U = (a) => l + (a + HL), P2 = [[U(-HL - 1.3), 3.98, 0.72, 0.98], [U(-HL - 1.3), 1.52, 0.72, 1.28], [U(-HL - 4.2), 3.98, 0.72, 0.98], [U(-HL - 4.2), 1.52, 0.72, 1.28], [U(-HL - 7.1), 3.98, 0.72, 0.98]], dl = (L) => L.map(([x, h, w, b]) => [x - w / 2, x + w / 2, h, h + b]);
    pano("hsndSiva", F, D4(0, l, 0, 1.18), 0.01, R.kapla); kutu(dz, F, l / 2, 1.16, l, 0.09, 0, 0.05, R.beyaz); ahsapKapla(T, "hsnd", F, 0, l, 1.25, HE, { c: R.kapla, b: 0.105, delik: dl(P2) }); ahsapKapla(T, "hsnd", F, 0, l, 0.2, 1.16, { c: R.kapla, b: 0.105 }); ahsapKapla(T, "hsnd", G, 0, G.l, 2.4, HE, { c: R.kapla, b: 0.12, delik: [] }); const N = hat2(EV[1], EV[2]), W2 = hat2(EV[2], EV[3]); for (const M of [N, W2]) ahsapKapla(T, "hsnd", M, 0, M.l, -0.3, HE, { c: R.kapla, b: 0.24 });
    for (const [x, h, w, b] of P2) { evPencere(T, "hsnd", F, x, h, w, b, { c: R.beyaz, pv: 0.1 });
      // Ferforje: aşağı doğru karnı çıkan çubuklar, tepede ve altta kıvrımlar
      const n = 7, kr = (k) => 0.05 + 0.17 * Math.sin(Math.min(1, k * 1.15) * PI) ** 1.4 * (k < 0.6 ? 1 : 0.8), y0 = h + 0.02, hb = b * 0.72; for (let i = 0; i < n; i++) { const u = x - w / 2 + 0.03 + (i * (w - 0.06)) / (n - 1); let e = null; for (let j = 0; j <= 12; j++) { const k = j / 12, q = F(u, y0 + k * hb, kr(k)); if (e) cubuk(S, bo, e, q, 0.007, R.kara, 5); e = q; } } for (const k of [0, 0.36, 1]) cubuk(S, bo, F(x - w / 2 - 0.02, y0 + k * hb, kr(k) + 0.005), F(x + w / 2 + 0.02, y0 + k * hb, kr(k) + 0.005), 0.009, R.kara, 5);
      const spr = (cx, cy, q, s) => { let e = null; for (let j = 0; j <= 16; j++) { const f = j / 16, a = -PI / 2 + s * f * 4.6, R2 = q * (1 - f * 0.72), z = F(cx + Math.cos(a) * R2, cy + Math.sin(a) * R2 + q, 0.07); if (e) cubuk(S, bo, e, z, 0.007, R.kara, 5); e = z; } }; for (const s of [-1, 1]) { spr(x + s * w * 0.2, y0 + hb, 0.09, s); spr(x + s * w * 0.34, y0 + hb * 0.12, 0.075, -s); } }
    for (const [M, u] of [[F, l - 0.05], [G, 0.05], [G, G.l - 0.05], [F, 0.05]]) kutu(dz, M, u, 0.2, 0.13, HE - 0.2, -0.03, 0.035, R.beyaz);
    const p = pol(EV); silmeCok(Y("Duz"), p, g - 0.42, [[0, HE - 0.22, 0.8], [0.04, HE - 0.2], [0.04, HE - 0.05, 0.9], [0.6, HE - 0.03, 0.8], [0.62, HE + 0.03, 1], [0.66, HE + 0.12], [0, HE + 0.14]], R.beyaz); kirmaCati(S, o, "hsnd", [-HL - 10.15, -HL + 0.66, -8.06, 0.68], HE - 0.28, 1.7, [-HL - 6.4, -HL - 3.1], -3.7, R.kiremit, { en: 0.2, boy: 0.36 });
  }
  function sokak() {
    const B = [-13, 9, 0, 9]; Y("Beton").duz(pol([[B[0], B[3]], [B[1], B[3]], [B[1], 0], [B[0], 0]]), null, g - 0.012, R.derz, 4); parke(T, "Beton", V, [-13, 9, 0.75, 9], cep ? 0.5 : 0.21, cep ? 0.3 : 0.125, R.parke, {}); parke(T, "Beton", V, [-13, 9, 0.0, 0.62], 0.6, 0.31, R.beton, { z: () => 0.03 }); S.kutu("hsndBeton", P(-2, 0.68), t, g - 0.2, 22, 0.13, 0.24, R.beton[1], 0.8);
    // Kırmızı yangın musluğu
    { const c = P(1.0, 1.15), y = (h) => g + h; S.torna(bo, c, [[0.1, y(0)], [0.1, y(0.03)], [0.06, y(0.04)], [0.055, y(0.5)], [0.075, y(0.51)], [0.075, y(0.55)], [0.065, y(0.56)], [0.068, y(0.72)], [0.085, y(0.73)], [0.08, y(0.77)], [0.055, y(0.84)], [0.03, y(0.86)], [0.028, y(0.9)], [0.002, y(0.905)]], 18, R.kirmizi); for (const s of [-1, 1]) { cubuk(S, bo, V(1.0, 1.15, 0.66), V(1.0 + s * 0.12, 1.15, 0.66), 0.04, R.kirmizi, 12); cubuk(S, bo, V(1.0 + s * 0.105, 1.15, 0.66), V(1.0 + s * 0.15, 1.15, 0.66), 0.048, renk("#7f8a94"), 12); } cubuk(S, bo, V(1.0, 1.15, 0.66), V(1.0, 1.27, 0.66), 0.045, R.kirmizi, 12); }
    // Duvar dibinde yabani otlar
    for (const [a, q, H2, n] of [[-1.9, 0.18, 0.28, 220], [-1.2, 0.2, 0.3, 260], [-0.6, 0.22, 0.32, 280], [0.05, 0.2, 0.3, 240], [0.62, 0.19, 0.72, 300], [1.35, 0.22, 0.3, 260], [1.75, 0.2, 0.22, 200]]) gurCali(S, "hsndYaprak", P(a, 0.2), g, { R: q, H: H2, n, L: R.ot, r, boy: 0.042 }); for (let i = 0; i < (cep ? 40 : 260); i++) ot(Y("Ot"), V(-2.6 + r() * 5, 0.04 + r() * 0.34, 0.02), 0.06 + r() * 0.16, r, R.ot, 4);
  }
  o.yap = () => {
    aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 9 && b > -10 && b < 9; }); bosalt(S, o, [[-13, 9, -9, 9]]); agacEkle(S, [["cinar", ...P(6.6, -4.5), 0.95, "ihlamur"], ["cinar", ...P(9.5, -7), 1.1, "ihlamur"]]);
    turbe(); ev(); sokak(); igneliAgac(S, "hsnd", P(-0.2, -7.6), g, { H: 12, R: 4.4, alt: 0.24, n: 5200, boy: 1.05, r, L: R.igne, kabuk: R.kabuk }); igneliAgac(S, "hsnd", P(4.6, -6.6), g, { H: 10, R: 3.4, alt: 0.14, n: 4200, boy: 1.0, r, L: R.igne, kabuk: R.kabuk });
  };
  return o;
}
