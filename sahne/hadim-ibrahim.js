// HADIM İBRAHİM PAŞA TÜRBESİ (Silivrikapı, Fatih/İstanbul; 1563): Sinan'ın 1551 tarihli camisinin avlusunda mermer direkli, üstü açık türbe; demir ağlı mermer çerçevelerle çevrili
// Dayanak: Commons'taki serbest fotoğraflar (Özgür Arda Bayram, Dosseman, CC BY-SA 4.0) ve haritadaki bina sınırları (OpenStreetMap). Ölçüler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kuzeydoğu (cami yönü), b kuzeybatı (sokak yönü).
import { ccw } from "./yapi.js";
import { yum, dortN } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { hiMalzeme } from "./hadim-ibrahim-doku.js";
import { hiCami, hiCamiCokgen } from "./hadim-ibrahim-cami.js";
import { hiCevre } from "./hadim-ibrahim-cevre.js";
import { UV, kar, ters, yayY, boru, yuz, sekilN, renk, B } from "./barok-ortak.js";
import { gulce, lokma, lahitT, sahide, akar } from "./fatma-sultan-mezar.js";

const AX = 4, BX = 3.6, TB = 0.46, HP = 2.16, KR = 0.3; // çerçeve yarı boyları, döşeme, direk boyu, kiriş
const MER = renk("#efece6"), KIR = renk("#d3cbb8"), GRI = renk("#ddd9d1");

export function hadimIbrahim(S) {
  const W0 = Math.atan2(0.733, 0.68), u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], ab = (x, y) => [x * u[0] + y * u[1], x * v[0] + y * v[1]], Z = S.ham(...P(2, 5)) + 0.1, V = (a, b, h) => [...P(a, b), Z + h], cok = (L) => ccw(L.map((q) => P(...q))), Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), W = V, r = rasgele(1563), KP = 2.72; // KP: kapı ortası
  const o = {
    merkez: [0, 0], yari: 5.6, on: v, P, T: P, ab, V, Fy, Z, u, v, W0, cok, icKat: Z + TB, icMerkez: [0, 0], tepe: 4.2, vakit: "aksam", insanOto: 0, eskiMezar: true, dolu: [cok([[-AX - 0.4, -BX - 0.4], [AX + 0.4, -BX - 0.4], [AX + 0.4, BX + 0.9], [-AX - 0.4, BX + 0.9]]), cok(hiCamiCokgen)], alan: [], agac: [], engeller: [], hedefKay: [0, 0],
    yayDar: [-9, 4], bakis: { u: [u[0] * 0.62 + v[0] * 0.78, u[1] * 0.62 + v[1] * 0.78], e: 0.09, d: 11.6 }, yuru: [...P(7.4, 9.6), ...P(4.6, 6.4)], icMalzeme: () => hiMalzeme(S.cep),
    serbest: (x, y) => { const [a, b] = ab(x, y); o.icKat = Z; if (Math.abs(a - KP) < 0.42 && b > BX - 0.6 && b < BX + 1.6) { o.icKat = Z + TB * Math.min(1, Math.max(0, (BX + 1.2 - b) / 0.9)); return true; } if (Math.abs(a) < AX - 0.42 && Math.abs(b) < BX - 0.42) { o.icKat = Z + TB; return !(Math.abs(a) < 2.85 && Math.abs(b + 0.25) < 1.95); } if (Math.abs(a) < AX + 0.55 && Math.abs(b) < BX + 0.55) return false; return o.cevreSerbest(a, b); }
  };
  hiCevre.hazirla(S, o);
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 22.5 : 11.6; }; // dar telefon ekranında yapının tamamı sığsın
  o.ziyaret = () => [
    { yol: [W(9.6, 12.6, 2.3), W(7.0, 9.2, 1.75)], bak: W(0, 0, 1.9), ad: "Hadım İbrahim Paşa Türbesi", yazi: "Kânûnî devrinin veziri, yaptırdığı caminin avlusunda yatar. Türbe mermer direkli ve üstü açıktır; çevresini yeşil demir ağlı mermer çerçeveler sarar." },
    { yol: [W(4.2, 7.2, 1.7), W(KP, 6.3, 1.65)], bak: W(KP, 3.4, 1.7), ad: "Kemerli kapı", yazi: "Avluya bakan yüzün köşesindeki yuvarlak kemerli mermer kapıdan birkaç basamakla girilir. Paşa'nın adı köşe direğindeki levhada yazılıdır." },
    { yol: [W(KP, 4.2, 1.95), W(KP + 0.05, 2.6, TB + 1.62)], bak: W(0, -0.3, 1.8), ad: "Mermer çerçeve", yazi: "Yüksek kaidenin üzerinde altı kare direk ve onları bağlayan kirişler vardır. Örtüsü bugün yoktur; direklerin arasını silmeli mermer levhalar kapatır." },
    { yol: [W(1.6, 2.75, TB + 1.62), W(-1.05, 2.95, TB + 1.68)], bak: W(-0.62, -0.25, 1.86), ad: "Paşa'nın lahdi", yazi: "Gülçelerle bezeli lahdin iki ucunda yazısız, silindir biçimli iki taş durur. Vakte çok önem veren Paşa, içine kum saatleri konan bir ev vakfetmişti." },
    { yol: [W(1.6, 2.75, TB + 1.62), W(KP, 3.0, TB + 1.62), W(KP, 5.2, 1.65), W(9.5, 11, 1.8), W(16.5, 15.5, 1.9)], bak: W(21.2, -4, 7.6), ad: "Sinan'ın camisi", yazi: "Cami 1551'de Mimar Sinan'a yaptırıldı. Kiremit rengi sivri kemerli beş gözlü revakının ardında mavi çini alınlıklar görülür." },
    { yol: [W(10.5, 10.5, 1.75), W(6.2, 7.6, 1.7)], bak: W(0, 0, 1.9), ad: "Dua", yazi: "Paşa 1563'te doksan yaşlarındayken vefat etti. Dürüstlüğü ve mütevazı yaşayışıyla tanınırdı. Ziyaret bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...P(-3.1, 5.4), S.h(...P(-3.1, 5.4)), P(0, 0), "dua", "amca"], [...P(-3.2, 1.9), Z + TB, P(0, 0), "bagli", "ceketli", 1]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -6 && a < 41 && b > -24 && b < 37); }); taban(); cerceveler(); turbe(); hiCami(S, o); hiCevre(S, o); };

  function taban() {
    const D = cok([[-AX - 0.28, -BX - 0.28], [AX + 0.28, -BX - 0.28], [AX + 0.28, BX + 0.28], [-AX - 0.28, BX + 0.28]]); S.duvar("mzKara", D, Z - 0.6, Z + TB - 0.12, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mzKara", r: renk("#e4ded4") }); S.duvar("mzEski", cok([[-AX - 0.2, -BX - 0.2], [AX + 0.2, -BX - 0.2], [AX + 0.2, BX + 0.2], [-AX - 0.2, BX + 0.2]]), Z + TB - 0.14, Z + TB, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mzEski", r: MER }); S.b("mzKara").duz(D, null, Z + TB - 0.121, B); S.b("hiDoseme").duz(cok([[-AX - 0.2, -BX - 0.2], [AX + 0.2, -BX - 0.2], [AX + 0.2, BX + 0.2], [-AX - 0.2, BX + 0.2]]), null, Z + TB, B, 2.6);
    for (const [i, w] of [[0, 1.7], [1, 1.95]]) S.kutu("mzKara", P(KP, BX + 0.28 + 0.2 + i * 0.36), u, Z - 0.35, w, 0.4, 0.35 + TB * (i ? 0.33 : 0.67), renk("#e4ded4"));
  }
  // Mermer direk ve kirişler; her gözde silmeli çerçeve ile lokmalı yeşil ağ
  function cerceveler() {
    const dr = 0.34, goz = (p, q, n, kapi) => {
      const F = Fy(p, q), l = F.l, t = kapi ? 1.95 : 0, m = kapi ? n - 1 : n, s = (l - t) / m, sn = [-l / 2]; if (kapi) sn.push(-l / 2 + t); for (let i = 1; i <= m; i++) sn.push(-l / 2 + t + i * s); const y0 = TB, y1 = TB + HP;
      F.kutu("mzEski", 0, y1, 0, l + dr, KR, dr + 0.04, KIR); F.kutu("mzEski", 0, y1 + KR, 0, l + dr + 0.08, 0.05, dr + 0.12, KIR); akar(S, F, -l / 2, l / 2, y1 + KR, 0.3, dr / 2 + 0.028); F.kutu("mzEski", (kapi ? t : 0) / 2, y0, 0, l - t, 0.2, 0.28, MER);
      sn.forEach((x) => F.kutu("mzEski", x, y0, 0, dr - 0.04, HP, dr - 0.02, MER));
      for (let i = 0; i < sn.length - 1; i++) { const x = (sn[i] + sn[i + 1]) / 2, w = sn[i + 1] - sn[i] - dr + 0.04; if (kapi && !i) { kapiGoz(F, x, w, y0, y1); continue; } const h = HP - 0.2; for (const k of [-1, 1]) F.kutu("mzEski", x + k * (w / 2 - 0.05), y0 + 0.2, 0, 0.1, h, 0.2, MER); F.kutu("mzEski", x, y1 - 0.09, 0, w, 0.09, 0.2, MER); for (const G of [F]) boru(S, "mzEski", G, dortN(x - w / 2 + 0.1, x + w / 2 - 0.1, y0 + 0.22, y1 - 0.09), 0.1, 0.022, GRI, true, 4); lokma(S, F, x, w - 0.2, y0 + 0.2, h - 0.09, 0, 7, 9, { ad: "hiDemir", q: 0.013, top: 0.03 }); }
    };
    const kapiGoz = (F, x, w, y0, y1) => { const k = 0.98, L = yayY(x, k, y0, 1.98, 0.5, 18), h = sekilN(dortN(x - w / 2, x + w / 2, y0, y1), [ters(L)]); F.sek("mzEski", h, -0.13, 0.26, MER); for (const G of [F]) { for (const [e, q] of [[0.05, 0.02], [0.11, 0.013]]) boru(S, "mzEski", G, yayY(x, k + 2 * e, y0, 1.98 + e, 0.5, 18).slice(1, -1), 0.132, q, GRI, false, 4); boru(S, "mzEski", G, [[x - w / 2 + 0.06, y0], [x - w / 2 + 0.06, y1 - 0.06], [x + w / 2 - 0.06, y1 - 0.06], [x + w / 2 - 0.06, y0]], 0.134, 0.02, GRI, false, 4); } F.kutu("mzKara", x, y0 - 0.02, 0.05, k, 0.04, 0.5, GRI); };
    goz([AX, -BX], [AX, BX], 4); goz([AX, BX], [-AX, BX], 4, true); goz([-AX, BX], [-AX, -BX], 4); goz([-AX, -BX], [AX, -BX], 4);
    { const F = Fy([AX + dr / 2 + 0.012, BX - 0.14], [AX + dr / 2 + 0.012, BX + 0.14]); F.dik("hiLevha", -0.13, 0.13, TB + 1.35, TB + 1.87, 0, [0, 0, 1, 1]); const G = Fy([AX + 0.12, BX + dr / 2 + 0.006], [AX - 0.14, BX + dr / 2 + 0.006]); G.dik("hiLevha", -0.13, 0.13, TB + 1.35, TB + 1.87, 0.002, [0, 0, 1, 1]); }
  }
  function turbe() {
    const cb = -0.25, L = 3.9, G = 2.15, kd = 0.45, y0 = TB + kd, h = 2.42, d = 0.3, Q = (x, y) => [x, cb + y]; { const D = cok([[-2.5, cb - 1.62], [2.5, cb - 1.62], [2.5, cb + 1.62], [-2.5, cb + 1.62]]); S.duvar("hiMoloz", D, Z + TB, Z + y0 - 0.1, { genis: 2, aralik: 1, kat: 1, katYuk: 2, duzAd: "hiMoloz", r: renk("#e6dfd2") }); S.silme("mzKara", D, Z + y0 - 0.12, 0.12, 0.05, renk("#ece6dc")); S.b("mzKara").duz(D, null, Z + y0, renk("#ece6dc")); }
    const X = [-L / 2 + d / 2, 0, L / 2 - d / 2], Y2 = [-G / 2 + d / 2, G / 2 - d / 2]; for (const x of X) for (const y of Y2) { const c = P(...Q(x, y)); S.kutu("mzEski", c, u, Z + y0, d + 0.1, d + 0.1, 0.12, MER); S.kutu("mzEski", c, u, Z + y0 + 0.12, d, d, h - 0.12, MER); }
    for (const y of Y2) { S.kutu("mzEski", P(...Q(0, y)), u, Z + y0 + h, L, d, 0.27, KIR); S.kutu("mzEski", P(...Q(0, y)), u, Z + y0 + h + 0.27, L + 0.08, d + 0.08, 0.045, KIR); } for (const x of [X[0], X[2]]) S.kutu("mzEski", P(...Q(x, 0)), v, Z + y0 + h, G - 2 * d + 0.02, d, 0.27, KIR);
    // Silmeli korkuluk levhaları
    const lev = (p, q) => { for (const [e, f] of [[p, q], [q, p]]) { const F = Fy(Q(...e), Q(...f)), l = F.l / 2; if (e === p) { F.kutu("mzEski", 0, y0, 0, F.l, 0.6, 0.13, MER); F.kutu("mzEski", 0, y0 + 0.6, 0, F.l, 0.07, 0.19, MER); F.kutu("mzEski", 0, y0, 0, F.l, 0.07, 0.19, MER); } for (const [m, z] of [[0.09, 0.02], [0.14, 0.013], [0.2, 0.018]]) boru(S, "mzEski", F, dortN(-l + m, l - m, y0 + 0.02 + m, y0 + 0.64 - m), 0.066, z, GRI, true, 4); } };
    for (const y of [-1, 1]) { const b = y * (G / 2 - d / 2); lev(y > 0 ? [X[1] - d / 2, b] : [X[0] + d / 2, b], y > 0 ? [X[0] + d / 2, b] : [X[1] - d / 2, b]); lev(y > 0 ? [X[2] - d / 2, b] : [X[1] + d / 2, b], y > 0 ? [X[1] + d / 2, b] : [X[2] - d / 2, b]); } lev([X[2], Y2[0] + d / 2], [X[2], Y2[1] - d / 2]); lev([X[0], Y2[1] - d / 2], [X[0], Y2[0] + d / 2]);
    const t = renk("#d6d2c9"), k = lahitT(S, (x, y, z) => V(x, cb + y, y0 + z), 0, { L: 2.2, W: 0.92, H: 0.72, bas: [[0.2, 0.2], [0.09, 0.12]], r: t, r0: r, gul: 3, dal: false, ayna: 0, otlu: 4 }); for (const s of [-1, 1]) sahide(S, P(s * 0.86, cb), u, Z + y0 + k - 0.08, 1.08, { w: 0.46, tip: 3, r: renk("#f2f0ea") });
  }
  void UV; void kar; void gulce; return o;
}
