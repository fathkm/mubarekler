// Sultan I. Murad Türbesi'nin çevresi: karşısındaki Hüdâvendigâr Camii (altı zâviye, üstü medrese), avlu, eski mezarlar, ferforje çit, çınarlı tarh ve köşe çeşmesi.
// Caminin sınırı haritadan (OpenStreetMap), cephe düzeni Commons fotoğraflarından; yükseklikler fotoğraf oranından kestirildi. Kitabe yerleri bezemedir, mezarlara isim yazılmadı.
import { kemerN } from "./bursa-ortak.js";
import { kemerTas } from "./iii-murad.js";
import { temel, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { CM, HV } from "./i-murad-doku.js";
import { P2, UV, KUR, KURK, DEM, kar, ters, kemerY, cerceve, boru, izgara, petekli, kursunKubbe, minareYap, kasa, cubuk, yuz, sekilN, cepheYap, ofset, renk, B } from "./barok-ortak.js";

const MR = renk("#e6e2d8"), TAS = renk("#bfae9b"), TUG = renk("#9a6656"), GRI = renk("#b5aea2"), SIV = renk("#ece8dd"), AHS = renk("#5c3a26"), YES = [renk("#6f8a3e"), renk("#8aa04e"), renk("#567030")];
const KT = 0.95, K1 = 7.75, H = 13.7, XS = [-12.6, -6.3, 0, 6.3, 12.6]; // revak döşemesi, üst kat, saçak
const ALM = renk("#f2e0cb");
const kesit = (k) => (k % 2 ? TUG : TAS);

export function hvCevre(S, o) {
  const { P, W, Z, u, v, Fy, cep } = o, r = rasgele(1385), rect = (l, y0, y1) => [[-l, y0], [l, y0], [l, y1], [-l, y1]];
  cami(); avlu(); mezarlar(); cit(); tarh();

  function cami() {
    const yer = (F, x) => o.yer(...F.at(x), Z) - Z, F = yuz(S, CM[7], CM[0], Z), l = F.l / 2;
    temel(S, "hvPayanda", ofset(ccw(CM), 0.12), Z + 0.1, GRI); S.b("kursun").duz(ccw(CM), null, Z + H + 0.3, KUR);
    // İkiz kemerli göz: ortada tek sütun
    const ikiz = (x, w, y0, ys, d = 0.1) => { const m = (w / 2 - d) / 2, c = d + m; return [[x + w / 2, y0], ...ters(kemerN(m, m * 1.22, ys, 10, x + c)), ...ters(kemerN(m, m * 1.22, ys, 10, x - c)), [x - w / 2, y0]]; };
    const sutun = (F, x, y0, ys, z) => { const p = F.at(x, z); S.torna("blMermer", p, [[0.19, Z + y0], [0.19, Z + y0 + 0.14], [0.13, Z + y0 + 0.2], [0.12, Z + ys - 0.42], [0.14, Z + ys - 0.38], [0.24, Z + ys - 0.1]], cep ? 10 : 14, MR); F.kutu("blMermer", x, ys - 0.12, z, 0.52, 0.12, 0.5, MR); };
    const ikizTas = (F, x, w, ys, d = 0.1) => { const m = (w / 2 - d) / 2, c = d + m; for (const s of [-1, 1]) kemerTas(F, () => "blTas", x + s * c, m, m * 1.22, ys, 0.02, 0.2, 9, () => MR, 0.04); };
    const korkuluk = (F, x0, x1, y, z) => { for (const [h, e] of [[0.08, 0.1], [0.78, 0.12]]) F.kutu("blMermer", (x0 + x1) / 2, y + h, z, x1 - x0, e, 0.14, MR); const n = Math.round((x1 - x0) / 0.27); for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; F.kutu("blMermer", x, y, z, i % 4 ? 0.09 : 0.14, i % 4 ? 0.8 : 1.05, 0.1, MR); } };
    const kafes = (F, x0, x1, y, h, z) => { { const n = Math.round((x1 - x0) / h), g = (x1 - x0) / n; for (let i = 0; i < n; i++) F.dik("blPetek", x0 + i * g, x0 + (i + 1) * g, y, y + h, z, [0, 0, 1, 1], MR); } for (const e of [0, h - 0.1]) F.kutu("blMermer", (x0 + x1) / 2, y + e, z, x1 - x0, 0.1, 0.12, MR); for (const x of [x0 + 0.06, x1 - 0.06]) F.kutu("blMermer", x, y, z, 0.12, h, 0.12, MR); };
    const AW = 4.1, AS = 3.75, AH = 2.45, alt = (x) => [[x + AW / 2, KT], ...ters(kemerN(AW / 2, AH, AS, 16, x)), [x - AW / 2, KT]], UW = 3.9, US = 10.0, y2 = K1 + 0.2;

    /* Kuzey cephesi: altta beş büyük kemer, üstte beş ikiz kemer */
    F.sek("hvAlmasik", sekilN(rect(l, 0, K1), XS.map((x) => ters(alt(x)))), -0.8, 0.8, ALM); F.sek("hvAlmasik", sekilN(rect(l, K1, H), XS.map((x) => ters(ikiz(x, UW, y2, US)))), -0.7, 0.7, ALM);
    XS.forEach((x, i) => {
      kemerTas(F, () => "blTas", x, AW / 2, AH, AS, 0.02, 0.24, 15, () => TAS, 0.04); kemerTas(F, () => "blDuz", x, AW / 2 + 0.24, AH + 0.27, AS, 0.02, 0.5, 31, kesit, 0.02); cubuk(S, "blAhsap", F.V(x - AW / 2, AS, -0.4), F.V(x + AW / 2, AS, -0.4), 0.08, AHS, 6);
      if (x) kafes(F, x - AW / 2, x + AW / 2, KT, 0.95, -0.3); if (Math.abs(x) < 7) { const X = x; F.pano("blGolge", sekilN(kemerY(X, 0.34, 6.93, 0.52)), 0.045); F.sek("blTas", sekilN(kemerY(X, 0.58, 6.83, 0.76), [ters(kemerY(X, 0.34, 6.93, 0.52))]), 0, 0.06, TAS); }
      ikizTas(F, x, UW, US); sutun(F, x, y2, US, -0.35); korkuluk(F, x - UW / 2, x + UW / 2, y2, -0.18); kemerTas(F, () => "blDuz", x, 2.4, 1.95, US + 0.05, 0.03, 0.42, 27, kesit, 0.03);
      for (const s of [-1, 1]) F.kutu("hvTugla", x + s * (UW / 2 + 0.6), y2, 0.02, 1.2, US - y2 - 0.1, 0.05, B); if (i === 2) { // Orta gözün tuğla mozaik alınlığı ve yıldızlı çerçevesi
        const m = (UW / 2 - 0.1) / 2 + 0.2, c = 0.1 + (UW / 2 - 0.1) / 2, a = [[2.36, US + 0.05], ...ters(kemerN(2.36, 1.9, US + 0.06, 18, x)), [-2.36, US + 0.05], ...kemerN(m, m * 1.22, US, 10, -c), ...kemerN(m, m * 1.22, US, 10, c)]; F.yuzey("hvKakma", sekilN(a), 0.022, 0.9, kar(B, 0.95)); for (const s of [-1, 1]) F.dik("hvKakma", s * 3.12 - 0.3, s * 3.12 + 0.3, US + 0.1, 13.05, 0.03, [0, 0, 0.5, 2.5]); F.dik("hvKakma", -3.42, 3.42, 12.5, 13.05, 0.035, [0, 0, 5.6, 0.5]); }
    });
    // Payeler: ortadaki ikisi beyaz mermer, ötekiler pembemsi kesme taş; silmeli üzengi taşları
    [[-l, -12.6 - AW / 2], ...XS.slice(1).map((x, i) => [XS[i] + AW / 2, x - AW / 2]), [12.6 + AW / 2, l]].forEach(([a, b], i) => { const orta = i === 2 || i === 3; F.kutu(orta ? "blMermer" : "hvKesme", (a + b) / 2, 0, 0.03, b - a, AS - 0.05, 0.08, orta ? renk("#dfdcd4") : B); F.kutu("blTas", (a + b) / 2, AS - 0.08, 0.05, b - a + 0.14, 0.16, 0.18, TAS); F.kutu("blTas", (a + b) / 2, 0, 0.08, b - a + 0.1, 0.35, 0.2, GRI); });
    for (const x of [-l + 0.35, l - 0.35]) F.kutu("hvKesme", x, AS, 0.02, 0.7, H - AS - 0.7, 0.05, B);
    // Revakların içi
    const ic = (y0, y1, z, ad) => { const k = l - 0.4; for (let i = 0; i < 7; i++) { const a = y0 + ((y1 - y0) * i) / 7; F.dik(ad, -k, k, a, a + (y1 - y0) / 7, z, [0, i * 0.19, 8, i * 0.19 + 0.19], kar(SIV, 0.62 - i * 0.055)); } const q = (h) => [F.V(-k, h, z), F.V(k, h, z), F.V(k, h, 0), F.V(-k, h, 0)]; S.b("blMermer").dort(F.V(-k, y0, 0), F.V(k, y0, 0), F.V(k, y0, z), F.V(-k, y0, z), [0, 0, 8, 0, 8, 1, 0, 1], GRI); S.b("hvSiva").dort(...q(y1), [0, 0, 8, 0, 8, 1, 0, 1], kar(SIV, 0.36)); for (const s of [-1, 1]) S.b("hvSiva").dort(F.V(s * k, y0, 0), F.V(s * k, y0, z), F.V(s * k, y1, z), F.V(s * k, y1, 0), UV, kar(SIV, 0.5)); };
    ic(KT, K1 - 0.5, -4.4, "hvSiva"); ic(y2, H - 0.6, -3.4, "hvSiva");
    { const FK = F; const F_ = yuz(S, FK.at(-l, -4.38), FK.at(l, -4.38), Z), X = kemerY(0, 3.0, KT, 5.0), z = 0; { const F = F_; F.kutu("blMermer", 0, KT, z + 0.02, 2.5, 3.5, 0.12, MR); cerceve(F, -1.25, 1.25, KT - 0.3, KT + 3.5, [[0, 0.16, 0.16], [0.26, 0.1, 0.13]], "blMermer", MR); F.kutu("blAhsap", 0, KT, z + 0.1, 1.5, 2.75, 0.1, AHS); F.dik("blGolge", -0.7, 0.7, KT + 0.02, KT + 2.7, z + 0.16); boru(S, "blDuz", F, X, z + 0.03, 0.05, renk("#8a5a48")); F.kutu("blMermer", 0, KT + 3.6, z + 0.05, 1.5, 0.8, 0.08, renk("#d9c79c")); boru(S, "blMermer", F, kemerN(0.55, 0.45, KT + 4.4, 10), z + 0.08, 0.06, renk("#cbb98f"));
    for (const x of [-12.6, -6.3, 6.3, 12.6]) { F.dik("blGolge", x - 0.45, x + 0.45, 2.2, 3.5, 0.02); cerceve(F, x - 0.6, x + 0.6, 2.05, 3.65, [[0, 0.14, 0.05]], "blMermer", MR); } } } for (const x of XS) F.dik("blGolge", x - 0.5, x + 0.5, y2, y2 + 1.9, -3.37);
    // Ön seki ve orta merdiven
    for (const s of [-1, 1]) { const a = s * 1.9, b = s * l; F.kutu("hvPayanda", (a + b) / 2, -0.4, 0.75, l - 1.9, 0.95, 1.5, B); F.kutu("blTas", (a + b) / 2, 0.55, 0.75, l - 1.85, 0.1, 1.6, GRI); } for (let i = 0; i < 5; i++) F.kutu("blMermer", 0, -0.3, (0.3 + 0.32 * (i + 1)) / 2, 3.7, 0.3 + KT - i * 0.19, 0.3 + 0.32 * (i + 1), kar(MR, 0.96 - (i % 2) * 0.05));

    /* Batı yan duvarı ve doğu yan duvarı: başta revağın yan gözü, sonra küçük pencereli düz duvar */
    const yan = (F, ys, bati) => { // ys: kuzey ucunun yönü (−1: x'in eksi ucu)
      const L = F.l / 2, X = (s) => ys * (L - s), g = X(3.7), YS = 3.6, lo = ikiz(g, 3.5, KT, YS), up = ikiz(g, 3.6, y2, US); F.sek("hvAlmasik", sekilN(rect(L, -1, H), [ters(lo), ters(up)]), -0.7, 0.7, ALM);
      ikizTas(F, g, 3.5, YS); sutun(F, g, KT, YS, -0.35); kafes(F, g - 1.75, g + 1.75, KT, 0.95, -0.3); kemerTas(F, () => "blDuz", g, 2.55, 2.75, YS + 0.05, 0.03, 0.5, 29, kesit, 0.05); F.dik("blGolge", g - 0.18, g + 0.18, 5.0, 5.4, 0.012); ikizTas(F, g, 3.6, US); sutun(F, g, y2, US, -0.35); korkuluk(F, g - 1.8, g + 1.8, y2, -0.18); kemerTas(F, () => "blDuz", g, 2.3, 1.9, US + 0.05, 0.03, 0.42, 25, kesit, 0.05);
      const pen = (x, y, w, h) => { F.dik("blGolge", x - w / 2, x + w / 2, y, y + h, 0.012); cerceve(F, x - w / 2 - 0.14, x + w / 2 + 0.14, y - 0.14, y + h + 0.14, [[0, 0.14, 0.06]], "blTas", MR); if (!cep) izgara(S, F, x, w, y, h, 0.04, 3, 4, DEM); };
      for (let s = 9.4; s < F.l - 1.5; s += 4.1) pen(X(s), 9.3, 0.8, 1.05); if (bati) for (const s of [10.2, 15.0, 24.5, 30.5]) pen(X(s), 5.2, 0.85, 1.3); for (let i = 0, n = Math.floor((F.l - 7.4) / 4.1); i < n; i++) kemerTas(F, () => "blTas", X(9.4 + i * 4.1), 1.75, 0.95, H - 1.45, 0.02, 0.24, 11, () => kar(TAS, 0.95), 0.08);
      for (const s of [0.35, 7.0]) F.kutu("hvKesme", X(s), 0, 0.02, 0.7, H - 0.7, 0.05, B); if (!bati) return;
      { const s = 19.6, h = yer(F, X(s)) + 0.75, x = X(s); F.kutu("blAhsap", x, h, 0.02, 1.35, 2.35, 0.1, renk("#4a2f20")); cerceve(F, x - 0.9, x + 0.9, h - 0.2, h + 2.6, [[0, 0.2, 0.14]], "blMermer", MR); for (let i = 0; i < 4; i++) F.kutu("blMermer", x, h - 0.19 * (i + 1) - 0.4, 0.45 + i * 0.16, 1.9 + i * 0.1, 0.59, 0.9 + i * 0.32, kar(MR, 0.93)); const t = [F.V(x - 1.3, h + 2.75, 1.25), F.V(x + 1.3, h + 2.75, 1.25), F.V(x + 1.3, h + 3.25, 0), F.V(x - 1.3, h + 3.25, 0)]; S.b("blDuz").dort(...t, UV, renk("#26282a")); S.b("blDuz").dort(t[1], t[0], t[3], t[2], UV, renk("#1c1e20")); for (const e of [-1.25, 1.25]) cubuk(S, "demir", F.V(x + e, h + 2.3, 0), F.V(x + e, h + 2.75, 1.2), 0.02, DEM, 4); }
      { // Köşedeki sivri kemerli taş çeşme
        const x = X(3.4), C = (a, b, h) => F.V(x + a, h, b), w = 1.75, d = 1.25; kasa(S, "hvKesme", C, -w, w, -0.05, d, -0.6, 3.75, B); const f = yuz(S, F.at(x - w, d), F.at(x + w, d), Z); f.pano("hvAlmasik", sekilN(kemerY(0, 2.3, 0.55, 2.5)), 0.015, kar(B, 0.8), [0.6, 0.6]); kemerTas(f, () => "blDuz", 0, 1.15, 1.42, 1.63, 0.02, 0.32, 17, kesit, 0.06); f.kutu("blMermer", 0, 0.75, 0.04, 0.7, 0.9, 0.06, MR); f.kutu("blMermer", 0, -0.2, 0.45, 2.1, 0.7, 0.85, kar(MR, 0.9)); f.dik("blGolge", -0.85, 0.85, 0.505, 0.506, 0, UV); cubuk(S, "demir", f.V(0, 1.05, 0.07), f.V(0, 1.02, 0.25), 0.025, DEM, 6); for (const [y, e, c] of [[3.75, 0.06, TUG], [3.85, 0.13, TAS], [3.95, 0.2, TUG]]) kasa(S, "blDuz", C, -w - e, w + e, -0.05, d + e, y, y + 0.1, c); for (let i = 0; i < 24; i++) ot(S.b("hvOt"), C((r() - 0.5) * 3.4, r() * 1.2, 4.05), 0.18 + r() * 0.2, r, YES, 4); }
    };
    CM.forEach((a, i) => { const b = CM[(i + 1) % 8]; if (i === 7) return; const G = yuz(S, a, b, Z); if (i === 0) yan(G, -1, 1); else if (i === 6) yan(G, 1, 0); else G.sek("hvAlmasik", sekilN(rect(G.l / 2, -1, H)), -0.4, 0.4, ALM); });
    // Kat silmesi, saçak altı kemercikleri, kurşun saçak
    const D = ccw(CM); S.silme("blTas", D, Z + K1 - 0.1, 0.12, 0.09, TAS); S.silme("blTas", D, Z + K1 + 0.02, 0.1, 0.16, GRI); S.silme("blTas", D, Z + H - 0.12, 0.14, 0.2, TAS); S.silme("kursun", D, Z + H + 0.02, 0.28, 0.32, renk("#4b4d4e")); { const n = Math.round(F.l / 0.62), g = F.l / n; for (let i = 0; i < n; i++) { const x = -l + (i + 0.5) * g; F.pano("hvTugla", sekilN(kemerY(x, g - 0.2, H - 0.58, 0.42)), 0.055, renk("#c49a86")); F.kutu("blTas", x + g / 2, H - 0.6, 0.07, 0.18, 0.48, 0.16, MR); } }
    // Orta kubbe ve tuğla minare (kuzeydoğu köşesi)
    { const c = [(CM[0][0] + CM[7][0]) / 2 + 1.0, -17.5]; S.torna("hvAlmasik", c, [[5.9, Z + H], [5.9, Z + H + 1.5]], 8, B, 9, 0.25); S.torna("kursun", c, [[6.1, Z + H + 1.5], [5.6, Z + H + 1.62]], 40, KURK); kursunKubbe(S, c, Z + H + 1.55, 5.6, 3.6, { nk: cep ? 18 : 28, n: 40, al: 0.8 }); }
    minareYap(S, F.at(-l + 2.0, -2.0), Z, { u: F.d, kaide: 2.9, hk: H + 0.35, hp: H + 1.3, r: 1.32, hs: 25.5, hg: 30.6, ht: 37, ad: "hvTugla", ton: B, al: 0.7 });
  }

  function avlu() {
    const sr = (ad, L, h, m, c = B) => S.b(ad).duz(ccw(L.map((q) => P(...q))), null, Z + h, c, m), [a0, a1] = [HV.A + 0.1, 17.4]; sr("hvParke", [[17.4, -6.1], [51, -8.0], [51, 13.4], [17.4, 13.4]], 0.03, 2.2); sr("hvCim", [[-12, 13], [-12, 9], [-9, 9], [9, 9], [9, 9.2], [12, 13]], 0.04, 1.6); sr("hvPlak", [[a0, -2.9], [a1, -2.9], [a1, 13.1], [a0, 13.1]], 0.05, 1.8); for (const [a, b, e] of [[12.4, 8.6, 1.0], [15.4, 5.6, 0.7]]) sr("hvCim", [[a - e, b - e * 0.8], [a + e, b - e * 0.8], [a + e, b + e * 0.8], [a - e, b + e * 0.8]], 0.07, 1.6); sr("hvCim", [[a0, -8.6], [13.4, -8.6], [13.4, -3], [a0, -3]], 0.05, 1.6); for (const [p, q] of [[[a0, -2.95], [13.4, -2.95]]]) { const F = Fy(p, q); F.kutu("blTas", 0, -0.1, 0, F.l, 0.24, 0.14, GRI); }
    // Şimşir topları, dikili taş, bank
    for (const [a, b, q] of [[13.2, -3.6, 0.5], [10.0, -3.7, 0.42], [16.7, 4.9, 0.5], [9.6, 4.9, 0.42], [16.6, 12.2, 0.55], [12.9, -7.9, 0.5]]) o.cali(P(a, b), q, Z + q * 0.85, cep ? 26 : 40);
    { const c = P(11.4, -4.9); S.kutu("blMermer", c, u, Z - 0.2, 0.95, 0.95, 0.5, GRI, 1); S.kutu("blMermer", c, u, Z + 0.3, 0.7, 0.7, 0.35, MR, 1); S.torna("blMermer", c, [[0.27, Z + 0.65], [0.27, Z + 0.75], [0.2, Z + 0.82], [0.17, Z + 2.5], [0.21, Z + 2.56], [0.1, Z + 2.72], [0.01, Z + 2.75]], 18, MR); }
  }
  function mezarlar() { for (const [a, b, n, H1] of [[14.0, 7.2, 6, 1.75], [15.3, 11.6, 16, 2.0]]) { const q = P(a, b), c = renk("#d9d4c8"); S.kutu("blMermer", q, u, Z - 0.1, 0.75, 0.75, 0.26, GRI, 1); S.torna("blMermer", q, [[0.24, Z + 0.16], [0.22, Z + H1], [0.24, Z + H1 + 0.04], [0.01, Z + H1 + (n < 9 ? 0.16 : 0.07)]], n, c); } // taş kasalı eski kabirler ve sütun biçimli şahideler
    const T = [renk("#c9c3b5"), renk("#b3ad9f"), renk("#d5d0c4")]; for (const [a, b, L, w] of [[11.0, 5.2, 2.9, 1.15], [12.9, 10.9, 2.0, 0.9], [15.4, 9.0, 2.1, 0.95]]) {
      const c = T[(r() * 3) | 0], V = (x, y, h) => W(a + x, b + y, h), e = 0.12, h = 0.45 + r() * 0.15; kasa(S, "blMermer", V, -L / 2, L / 2, -w / 2, w / 2, -0.2, h, c); S.b("toprakK").dort(V(-L / 2 + e, -w / 2 + e, h + 0.006), V(L / 2 - e, -w / 2 + e, h + 0.006), V(L / 2 - e, w / 2 - e, h + 0.006), V(-L / 2 + e, w / 2 - e, h + 0.006), UV, renk("#7a6650")); for (let i = 0; i < 9; i++) ot(S.b("hvOt"), V((r() - 0.5) * (L - 0.4), (r() - 0.5) * (w - 0.4), h), 0.16 + r() * 0.14, r, YES, 4);
      for (const [s, H1] of [[-1, 1.15 + r() * 0.3], [1, 0.8 + r() * 0.2]]) { const q = P(a + s * (L / 2 - 0.16), b), g = Z + h - 0.02; S.torna("blMermer", q, [[0.11, g], [0.1, g + H1 * 0.86], [0.13, g + H1 * 0.88], [0.13, g + H1 * 0.92], [0.09, g + H1 * 0.95]], 14, c); if (s < 0) S.torna("blMermer", q, [[0.09, g + H1 * 0.93], [0.17, g + H1 * 0.97], [0.19, g + H1 * 1.05], [0.13, g + H1 * 1.13], [0.1, g + H1 * 1.2], [0.01, g + H1 * 1.23]], 14, c); } }
  }
  function cit() { // yaldız uçlu siyah ferforje çit, taş babalı kapı
    const D = renk("#1b1c1e"), hat = (p, q) => { const a = P(...p), b = P(...q); (S.duvarHat ||= []).push([a, b]); const F = yuz(S, a, b, Z), l = F.l / 2, n = Math.round(F.l / (cep ? 0.24 : 0.16)), m = Math.max(1, Math.round(F.l / 2.6)); F.kutu("blTas", 0, -0.3, 0, F.l, 0.62, 0.3, GRI); for (const h of [0.45, 1.3]) cubuk(S, "demir", F.V(-l, h, 0), F.V(l, h, 0), 0.02, D, 4); for (let i = 0; i <= n; i++) { const x = -l + (F.l * i) / n; cubuk(S, "demir", F.V(x, 0.32, 0), F.V(x, 1.5, 0), 0.011, D, 4); if (!(i % 2)) cubuk(S, "blAltin", F.V(x, 1.5, 0), F.V(x, 1.6, 0), 0.016, B, 4); } for (let i = 0; i <= m; i++) { const x = -l + (F.l * i) / m; F.kutu("demir", x, 0.3, 0, 0.09, 1.38, 0.09, D); S.torna("blAltin", F.at(x), [[0.05, Z + 1.68], [0.075, Z + 1.76], [0.02, Z + 1.86], [0.003, Z + 1.95]], 8); } };
    hat([17.4, 3.75], [17.4, 13.2]); hat([17.4, 13.2], [-12.4, 13.2]); hat([-12.4, 13.2], [-12.4, -9.5]); for (const x of [30.2, 34.4]) { const c = [x, 13.2 + (x - 32) * 0.08]; S.kutu("hvKesme", c, u, Z - 0.3, 0.62, 0.62, 2.3, B, 0.8); S.kutu("blTas", c, u, Z + 2.0, 0.8, 0.8, 0.14, GRI, 1); S.torna("blTas", c, [[0.3, Z + 2.14], [0.16, Z + 2.25], [0.24, Z + 2.45], [0.2, Z + 2.62], [0.02, Z + 2.8]], 14, GRI); } hat([17.4, -2.6], [17.4, -0.7]);
    // Güneybatıda tuğla babalı demir avlu kapısı
    for (const s of [-1, 1]) { const c = P(-10.7 + s * 1.35, -9.5), g = o.yer(...c, Z); S.kutu("hvTugla", c, u, g - 0.3, 0.5, 0.5, 2.4, B, 1); S.kutu("blTas", c, u, g + 2.1, 0.64, 0.64, 0.1, GRI, 1); } { const F = Fy([-11.8, -9.5], [-9.6, -9.5]); for (let i = 0; i <= 12; i++) cubuk(S, "demir", F.V(-1.05 + i * 0.175, 0.15, 0), F.V(-1.05 + i * 0.175, 1.7 + 0.2 * Math.sin((i / 12) * Math.PI), 0), 0.014, D, 4); for (const h of [0.2, 1.0, 1.65]) cubuk(S, "demir", F.V(-1.1, h, 0), F.V(1.1, h, 0), 0.02, D, 4); }
    for (const [x, y] of [[23.5, 13.0], [36, 13.6]]) { const c = [x, y]; S.torna("demir", c, [[0.16, Z], [0.16, Z + 0.3], [0.08, Z + 0.5], [0.055, Z + 3.6], [0.1, Z + 3.7]], 10, D); S.torna("fener", c, [[0.1, Z + 3.7], [0.2, Z + 4.1]], 6); S.torna("demir", c, [[0.24, Z + 4.1], [0.12, Z + 4.25], [0.01, Z + 4.4]], 8, D); }
  }
  function tarh() { // caminin batısında moloz çevreli çınar tarhı
    const c = [14.9, -14.4], N = 28, q = (i, e) => { const t = (i / N) * P2; return [c[0] + (2.0 + e) * Math.cos(t), c[1] + (3.9 + e) * Math.sin(t)]; }, g = (p) => o.yer(...p, Z), ust = g(c) + 0.75; for (let i = 0; i < N; i++) { const a = q(i, 0.35), b = q(i + 1, 0.35), a2 = q(i, 0), b2 = q(i + 1, 0), L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4, s = (i * 0.16) % 1; S.b("hvPayanda").dort([...a, g(a) - 0.4], [...b, g(b) - 0.4], [...b, ust], [...a, ust], [s, 0, s + L, 0, s + L, 0.35, s, 0.35], B); S.b("blTas").dort([...a, ust], [...b, ust], [...b2, ust + 0.02], [...a2, ust + 0.02], [0, 0, L, 0, L, 0.1, 0, 0.1], GRI); }
    S.b("hvCim").duz(Array.from({ length: N }, (_, i) => q(i, 0.02)), null, ust - 0.03, B, 1.6); (S.duvarHat ||= []).push(...Array.from({ length: 14 }, (_, i) => [q(i * 2, 0.35), q(i * 2 + 2, 0.35)]));
  }
  void petekli; void cepheYap; void v;
}
hvCevre.hazirla = (S, o) => {
  const P = o.P; o.alan.push(["kaldirimZ", ccw([[-13.4, 13.2], [-13.4, -10], [17.4, -10], [17.4, 13.2]].map((q) => P(...q)))], ["andezitZ", ccw([[10, -10], [16, -4], [20.4, -40], [13, -40]])]);
  o.agac.push(["cam", ...P(13.0, 11.9), 0.8], ["cinar", 14.9, -14.4, 1.0], ["cinar", 12.6, -29, 0.95], ["servi", ...P(-10.8, 10.9), 0.95], ["cam", ...P(-11.0, -6.2), 0.75], ["cinar", 29, 16.4, 0.8], ["cinar", 45, 17, 0.85], ["cinar", ...P(12.4, 8.6), 0.42]);
};
