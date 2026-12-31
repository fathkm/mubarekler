// KÖPRÜLÜ MEHMED PAŞA TÜRBESİ (Çemberlitaş/İstanbul): sekiz mermer sütunlu, atnalı kemerli, üstü demir kafesle örtülü açık türbe
// İlk türbe Divanyolu genişletilirken 1288/1871'de sökülüp bugünkü yerine yeniden kuruldu. Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest fotoğraflar, KÜRE Ansiklopedi. Ölçüler harita ile fotoğraf oranından kestirildi.
// Serbest lisanslı iç fotoğraf yok: kabirler dışarıdan görüldüğü kadar, yazısız yapıldı; ziyaret şebekenin önünde biter.
import { cevre30 } from "./bulut-d-cevre30.js";
import { temel, icinde } from "./yapi.js";
import { dortN } from "./bursa-ortak.js";
import { kpMalzeme } from "./koprulu-doku.js";
import { kpCevre } from "./koprulu-cevre.js";
import { P2, kar, ters, cokgen, cerceve, boru, sove, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";

const AP = 2.5, F0 = (-61 * Math.PI) / 180, TAS = renk("#ebe7dc"), KOY = renk("#d3cdbf"), MER = renk("#ced3d5"), YOS = renk("#8f8a7c");
export const HAZ = 0.55, AVL = -0.6; // hazire ve avlu kotu (sokağa göre)

export function koprulu(S) {
  const C = [0, 0], Z = S.ham(0, 0) + 0.02, G = Z + HAZ, D = cokgen(8, AP + 0.2, F0), D3 = (x, y, h) => [x, y, Z + h], yon = (a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], uzak = (x, y) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, x * Math.cos(F0 + (k * P2) / 8) + y * Math.sin(F0 + (k * P2) / 8)); return m; };
  const o = {
    C, merkez: C, yari: 14, on: yon(-128), T: (a, b) => [a, b], Z, G, D3, uzak, tepe: 11, vakit: "ogle", insanOto: 0, engeller: [], dolu: [D], alan: [], agac: [], hedefKay: [0, 0], yama: { m: [-7, -3.5], y: 18 },
    yayDar: [-2, 3], bakis: { u: yon(-110), e: 0.06, d: 12.4 }, yuru: [-20, -8.6, -3.4, -6.2], icMalzeme: () => kpMalzeme(S.cep)
  };
  kpCevre.hazirla(S, o); o.serbest = (x, y) => (uzak(x, y) < AP + 0.7 ? false : o.serbest2(x, y));
  o.ziyaret = () => [
    { yol: [D3(9.5, 11.6, 2.1), D3(4.6, 10.6, 1.9), D3(2.6, 11.4, 1.75)], bak: D3(0.2, 1, 3.7), ad: "Divanyolu'ndaki açık türbe", yazi: "Osmanlı sadrazamı Köprülü Mehmed Paşa burada yatar. Türbenin kubbesi yoktur; üstü demir bir kafesle örtülür. Cadde genişletilirken eski türbe yıkılmış, 1871'de bugünkü yerine yeniden kurulmuştur." },
    { yol: [D3(1.7, 8.0, 2.0)], bak: D3(0.74, 2.6, 3.6), ad: "Caddeye bakan yazı", yazi: "Bu yüzdeki levha, paşanın oğlu Fâzıl Ahmed Paşa için Fâtiha ister. O da babasının ardından sadrazam olmuştur. Babasının adı yandaki yüzde yazılıdır." },
    { yol: [D3(-4.5, 9.6, 1.75), D3(-9.6, 13.4, 1.75)], bak: D3(-10.8, 6.9, 2.8), ad: "Dershane", yazi: "Köşedeki sekizgen yapı külliyenin dershanesidir; mescid olarak da kullanılır. Külliye 1661-62 yıllarında yapılmıştır." },
    { yol: [D3(-19.4, 11.6, 1.75), D3(-24.2, 5.4, 1.75), D3(-25.2, 1.4, 1.75)], bak: D3(-17.9, 0.7, 2.7), ad: "Köprülü çeşmesi", yazi: "Dershanenin batı yüzünde mermer bir çeşme vardır. Yaldızlı kitabesi, hayrın sahibinin Köprülü Mehmed Paşa olduğunu bildirir. Yandaki kemerli kapı medreseye açılır." },
    { yol: [D3(-25.0, -4.4, 1.75), D3(-22.3, -7.3, 1.75), D3(-20.9, -8.05, 1.6), D3(-19.6, -7.95, 1.3), D3(-15.6, -8.3, 1.2), D3(-9.2, -10.0, 1.2)], bak: D3(-2.6, -8.45, 1.4), ad: "Medrese avlusu", yazi: "Avluyu iki yandan kemerli revaklar ve arkalarındaki odalar çevirir. Ortada sekizgen bir seki üzerinde mermer su haznesi durur." },
    { yol: [D3(-7.0, -7.4, 1.2), D3(-4.2, -5.6, 1.2), D3(-1.7, -5.75, 1.2)], bak: D3(-0.75, -2.6, 3.0), ad: "Alınlıktaki âyet", yazi: "Yaldızlı âyet, Zümer sûresinden 53. âyetin bir bölümüdür: Allah bütün günahları bağışlar; O çok bağışlayan, çok merhamet edendir. Şebekenin önünde kırık bir kitabe durur." },
    { yol: [D3(-3.2, -5.7, 1.3), D3(-4.35, -5.1, 1.35)], bak: D3(-1.6, -0.9, 2.3), ad: "Şebekenin önünde dua", yazi: "İçeride Köprülü Mehmed Paşa, eşi Ayşe Hanım ve oğlu Fâzıl Ahmed Paşa yatar. İçerinin serbest lisanslı bir fotoğrafı bulunamadı; ziyaret şebekenin önünde, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...D3(-1.9, -4.4, AVL), [-1.4, -0.7], "dua", "amca"], [...D3(0.6, -4.6, AVL), [-0.4, 0], "dua", "hanim"]];
  o.yap = () => { cep = o.cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !(x > -28 && x < 23 && y > -28 && y < 9)); govde(); taslar(); kafes(); kpCevre(S, o); };
  let cep = !!S.cep;

  function govde() {
    const KOSE = cokgen(8, AP, F0); temel(S, "kpTas", ofset(D, 0.22), G + 0.02, KOY); S.b("blMermer").duz(ofset(D, 0.22), null, G + 0.05, MER);
    // Köşelerde yekpare mermer sütun, mukarnaslı başlık
    KOSE.forEach((p, i) => { const a = F0 + ((i - 0.5) * P2) / 8, u = [Math.cos(a), Math.sin(a)], g = G + 0.05; S.kutu("blMermer", p, u, g, 0.6, 0.6, 0.12, MER); S.torna("blMermer", p, [[0.29, g + 0.12], [0.29, g + 0.19], [0.235, g + 0.25]], 20, MER); S.torna("blMermer", p, [[0.225, g + 0.24], [0.225, g + 1.4], [0.198, G + 2.84]], 22, renk("#d9dee1"), 1, 0.3); S.torna("blMermer", p, [[0.2, G + 2.82], [0.235, G + 2.86], [0.235, G + 2.91], [0.2, G + 2.94]], 20, MER);
      ag(S.b("kpDuz"), (q, j) => { const t = (q / 32) * P2 + a, kr = 0.33 / Math.max(Math.abs(Math.cos(t - a)), Math.abs(Math.sin(t - a))), f = j / 4, R = 0.2 + (Math.min(kr, 0.4) - 0.2) * f ** 1.2 + ((q + j) % 2 ? 0.026 : -0.022) * (j % 4 ? 1 : 0.2); return [p[0] + R * Math.cos(t), p[1] + R * Math.sin(t), G + 2.94 + f * 0.36]; }, 32, 4, (q, j) => kar(MER, (q + j) % 2 ? 0.98 : 0.8)); S.kutu("kpDuz", p, u, G + 3.29, 0.7, 0.7, 0.17, MER); });
    D.forEach((p, i) => {
      const F = yuz(S, p, D[(i + 1) % 8], G), l = F.l / 2, kapi = i === 6, ad = i === 7 ? "kpAyet" : i === 3 ? "kpFazil" : i === 2 ? "kpMehmed" : "kpBos", ic = l - 0.27;
      // Lento ile yazı levhası
      F.kutu("kpDuz", 0, 2.9, -0.24, 2 * ic + 0.1, 0.56, 0.34, renk("#e2ddd0")); F.dik(ad, -ic + 0.06, ic - 0.06, 2.92, 3.44, -0.066);
      // Atnalı kemer
      const y0 = 3.97, R = 0.86, t0 = -0.62, N = Array.from({ length: 31 }, (_, k) => { const t = t0 + (k / 30) * (Math.PI - 2 * t0), q = Math.max(0, Math.sin(t)); return [R * Math.cos(t), y0 + R * Math.sin(t) * (1 - 0.02 * q ** 6)]; }), K = [[N[0][0], 3.46], ...N, [N[30][0], 3.46]]; F.sek("kpTas", sekilN([[-l, 3.46], [N[30][0], 3.46], ...ters(N), [N[0][0], 3.46], [l, 3.46], [l, 5.56], [-l, 5.56]]), -0.42, 0.42, TAS); boru(S, "kpDuz", F, N.map(([x, y]) => [x * 1.0, y]), -0.02, 0.02, KOY, false, 5);
      F.pano("kpRumi", sekilN(K), -0.24); boru(S, "kpDemir", F, K, -0.24, 0.028, B, true, 5); F.kutu("kpDemir", 0, 3.47, -0.24, 0.05, 1.33, 0.05); F.kutu("kpDemir", 0, 3.46, -0.24, 1.26, 0.06, 0.06);
      // Alt şebeke: çelik çerçeve içinde çift kanatlı geçme
      const e = ic + 0.02, z = -0.24; for (const s of [-1, 1]) F.kutu("kpDemir", s * (e - 0.035), 0.05, z, 0.09, 2.85, 0.09); F.kutu("kpDemir", 0, 2.77, z, 2 * e, 0.13, 0.09); F.kutu("kpDemir", 0, 0.05, z, 2 * e, 0.09, 0.09); F.kutu("kpDemir", 0, 0.1, z, 0.07, kapi ? 2.05 : 2.7, 0.07);
      if (kapi) { F.dik("kpKafes", -e + 0.08, e - 0.08, 0.14, 2.1, z, [0, 0, 1, 0.72]); F.dik("kpKafes", -e + 0.08, e - 0.08, 2.18, 2.78, z, [0, 0.76, 1, 1]); F.kutu("kpDemir", 0, 2.1, z, 2 * e, 0.09, 0.08); for (const s of [-1, 1]) { F.kutu("kpDemir", s * (e - 0.12), 0.1, z, 0.06, 2.03, 0.06); cubuk(S, "kpDemirK", F.V(s * 0.09, 1.2, z + 0.08), F.V(s * 0.09, 1.42, z + 0.08), 0.014, B, 6); } } else F.dik("kpKafes", -e + 0.08, e - 0.08, 0.14, 2.78, z);
      // Palmetli taç
      { const n = 6, w = (2 * (l - 0.13)) / n, yr = [[0, 0.09], [0.055, 0.105], [0.082, 0.16], [0.066, 0.21], [0.036, 0.232], [0.048, 0.268], [0.1, 0.29], [0.112, 0.345], [w / 2, 0.45]], L = [[-l + 0.13, 0]]; for (let k = 0; k < n; k++) { const X = -l + 0.13 + k * w; for (const [a, b] of yr) L.push([X + a, b]); for (const [a, b] of ters(yr).slice(1)) L.push([X + w - a, b]); } L.push([l - 0.13, 0]); F.sek("kpDuz", sekilN(ters(L).map(([a, b]) => [a, b + 5.72])), -0.2, 0.17, TAS); }
    });
    for (const [y, h, d] of [[5.18, 0.07, 0.05], [5.48, 0.06, 0.05], [5.54, 0.07, 0.12], [5.61, 0.12, 0.2]]) S.silme("kpDuz", D, G + y, h, d, y > 5.52 ? KOY : TAS);
    ofset(D, -0.02).forEach((p, i) => { const a = F0 + ((i - 0.5) * P2) / 8, u = [Math.cos(a), Math.sin(a)], q = [p[0] - u[0] * 0.08, p[1] - u[1] * 0.08]; S.kutu("kpDuz", q, u, G + 5.72, 0.26, 0.3, 0.42, TAS); S.torna("kpDuz", q, [[0.21, G + 6.12], [0.2, G + 6.16], [0.03, G + 6.38], [0.005, G + 6.42]], 4, TAS); });
    // Duvar üstü iç yüzü ve kapağı
    { const E = ofset(D, 0.02), I = ofset(D, -0.42), Y = S.b("kpDuz"); E.forEach((a, i) => { const j = (i + 1) % 8; Y.dort([...a, G + 5.72], [...E[j], G + 5.72], [...I[j], G + 5.72], [...I[i], G + 5.72], [0, 0, 1, 0, 1, 0.3, 0, 0.3], KOY); Y.dort([...I[j], G + 5.52], [...I[i], G + 5.52], [...I[i], G + 5.72], [...I[j], G + 5.72], [0, 0, 1, 0, 1, 0.1, 0, 0.1], KOY); }); }
  }
  function kafes() { // S kıvrımlı çift demir kaburgalar, üstte yaldızlı alem
    const P = [[2.2, 5.7], [2.2, 6.15], [2.04, 6.7], [1.74, 7.2], [1.36, 7.62], [0.98, 7.94], [0.64, 8.18], [0.38, 8.38], [0.2, 8.58], [0.1, 8.82]], at = (t, [q, h], e) => [q * Math.cos(t) - Math.sin(t) * e, q * Math.sin(t) + Math.cos(t) * e, G + h], n = 16;
    for (let i = 0; i < n; i++) { const t = F0 + (i / n) * P2; for (const s of [-1, 1]) for (let k = 1; k < P.length; k++) cubuk(S, "kpDemir", at(t, P[k - 1], s * 0.045), at(t, P[k], s * 0.045 * (k > 7 ? 0.5 : 1)), 0.016, B, 5); }
    for (const [q, h] of [[2.2, 5.74], [0.38, 8.38]]) for (let i = 0; i < 32; i++) cubuk(S, "kpDemir", at((i / 32) * P2, [q, h], 0), at(((i + 1) / 32) * P2, [q, h], 0), 0.018, B, 4);
    S.torna("blAltin", C, [[0.1, 7.5], [0.13, 7.56], [0.13, 7.62], [0.06, 7.66], [0.06, 7.72], [0.15, 7.82], [0.17, 7.9], [0.13, 8.0], [0.05, 8.07], [0.08, 8.12], [0.05, 8.17], [0.05, 8.22], [0.015, 8.42]].map(([a, b]) => [a, G + b + 1.2]), 18, B);
  }
  function taslar() { // kabirler: yazısız mermer lahit, baş ve ayak taşları
    const u = [0.875, 0.485], v = [-0.485, 0.875], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b]; for (const [b, e, k] of [[0, 0, 1.05], [-1.0, 0.15, 0.9], [1.0, 0.1, 1]]) { S.kutu("blMermer", P(e, b), u, G + 0.05, 1.95, 0.72, 0.14, MER); S.kutu("blMermer", P(e, b), u, G + 0.19, 1.75, 0.56, 0.36 * k, MER); S.kutu("blMermer", P(e, b), u, G + 0.19 + 0.36 * k, 1.82, 0.62, 0.05, MER); S.b("blDuz").duz([P(e - 0.75, b - 0.18), P(e + 0.75, b - 0.18), P(e + 0.75, b + 0.18), P(e - 0.75, b + 0.18)], null, G + 0.25 + 0.36 * k, renk("#5d4d3a")); const h = P(e - 0.86, b), f = P(e + 0.86, b); S.kutu("blMermer", h, v, G + 0.1, 0.34, 0.13, 1.5 * k, YOS); if (b !== -1) { S.torna("blMermer", h, [[0.08, G + 0.08 + 1.5 * k], [0.09, G + 0.16 + 1.5 * k], [0.2, G + 0.24 + 1.5 * k], [0.24, G + 0.36 + 1.5 * k], [0.2, G + 0.48 + 1.5 * k], [0.11, G + 0.58 + 1.5 * k], [0.02, G + 0.62 + 1.5 * k]], 14, YOS); } else S.torna("blMermer", h, [[0.17, G + 0.1 + 1.5 * k], [0.14, G + 0.24 + 1.5 * k], [0.02, G + 0.34 + 1.5 * k]], 12, YOS); S.kutu("blMermer", f, v, G + 0.1, 0.32, 0.12, 1.2 * k, YOS); S.torna("blMermer", f, [[0.16, G + 0.1 + 1.2 * k], [0.02, G + 0.3 + 1.2 * k]], 4, YOS); }
  }
  void icinde; void dortN; void cerceve; void sove; return cevre30(S, o, "koprulu-mehmed-pasa");
}
