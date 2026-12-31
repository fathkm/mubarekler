// MAHMUD PAŞA TÜRBESİ (Mahmutpaşa, İstanbul; h. 878 / 1473-74): sekizgen, kasnaksız kurşun kubbeli; duvarının üst bölümü firuze ve lacivert çini kakmalı
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzey, camiye doğru), b batı. h avlu döşemesinden metre. İçinin serbest fotoğrafı bulunmadığı için kapı kapalıdır.
import { ccw, temel, feneri } from "./yapi.js";
import { kemerN, dortN } from "./bursa-ortak.js";
import { mpMalzeme, MP } from "./mahmud-pasa-doku.js";
import { mpCevre } from "./mahmud-pasa-cevre.js";
import { UV, KUR, KURK, kar, ters, kemerY, yayY, cokgen, cerceve, boru, izgara, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const AP = 4.86, H = 10.05, KO = 0.44, W0 = 1.7209, TAS = renk("#e6dfd3"), GRI = renk("#cfc7ba"), KOY = renk("#9b9284"), MER = renk("#dfe2e6"), DEMR = renk("#1e3a3c"), KRS = [1.02, 0.95, 0.86]; // KRS: güneşte ağarmış kurşun
const { X0, X1, Y0, Y1, XP, YP, PW, PY, PH } = MP, uzak = (a, b) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return m; };

export function mahmudPasa(S) {
  const C = [-0.05, -0.05], u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...C), DV = cokgen(8, AP), D = DV.map((q) => P(...q)), cok = (L) => ccw(L.map((q) => P(...q)));
  const o = {
    C, merkez: C, yari: 9, on: u, P, T: P, ab, uzak, Z, G: Z, u, v, cok, get cep() { return !!S.cep; }, tepe: 17, vakit: "ogle", insanOto: 0, eskiMezar: true, dolu: [D], alan: [], agac: [], engeller: [],
    yayDar: [-10, 2], bakis: { u: [-0.95, 0.31], e: 0.08, d: 17 }, hedefKay: [-0.6, 0.6], yuru: [-13.2, 1.6, ...P(AP + 1.6, 0.4)], icMalzeme: () => mpMalzeme(S.cep)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], D3 = (x, y, h) => [x + C[0], y + C[1], Z + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); Object.assign(o, { W, D3, Fy }); mpCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [D3(-21, 13.5, 5.2), D3(-17.4, 9.6, 3.4), D3(-14.6, 6.4, 2.2)], bak: D3(0, 0, 6), ad: "Mahmud Paşa Türbesi", yazi: "Fatih Sultan Mehmed'in sadrazamı Mahmud Paşa 1474'te vefat etti. Sekizgen türbesi, yaptırdığı caminin kıble tarafındadır. Kasnaksız kubbesi kurşunla kaplıdır." },
    { yol: [D3(-13.4, 5.2, 1.75), D3(-11.2, 5.4, 1.7), D3(-9.4, 5.6, 1.7)], bak: D3(-3.4, 3.4, 6.9), ad: "Çini kakmalı yüzler", yazi: "Taş yüz oyulmuş, içine firuze ve lacivert çiniler yerleştirilmiştir. Geniş kuşakta beş kollu yıldızlar, alttaki panoda altı kollu yıldızlar dizilir." },
    { yol: [D3(-8.6, 4.0, 1.7), D3(-7.6, 2.5, 1.7)], bak: D3(-4.4, 0.3, 5.8), ad: "Yer değiştiren renkler", yazi: "Komşu yüzlerde renkler yer değiştirir. Birinde yıldızlar firuzedir, ötekinde lacivert. Alt bölüm sade küfeki taşıdır." },
    { yol: [D3(-10.6, 4.2, 1.8), D3(-13.6, 4.6, 2.0)], bak: D3(-3.6, 12.6, 3.4), ad: "Mahmud Paşa Camii ve hazire", yazi: "Cami 1463'te tamamlandı; mihrap ekseninde iki büyük kubbesi vardır. Cami ile türbe arasındaki hazirede saray mensupları ve devlet adamları yatar." },
    { yol: [D3(-7.6, 5.0, 1.7), D3(-4.6, 6.2, 1.8), W(AP + 2.9, 0.2, 1.95)], bak: W(AP, 0, 3.0), ad: "Kapı ve kitabe", yazi: "Kapı kemerinde beyaz mermerle yeşil taş birbirine dişlenir. Üstündeki üç satırlık Arapça kitabe h. 878 tarihini taşır; ilk beyti paşayı “hayırlar sahibi, huyları övülmüş” diye anar, ikincisi “mazlum olarak Naîm yurduna gitti” der. Okunamayan bölümler bezemeyle gösterildi." },
    { yol: [W(AP + 1.8, 0.1, 1.95), W(AP + 1.45, 0, 1.95)], bak: W(AP, 0, 1.95), ad: "Kapı önünde dua", yazi: "İçeride Mahmud Paşa ile oğlunun sandukaları vardır. İçinin serbest lisanslı fotoğrafı bulunmadığı için ziyaret burada, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...W(AP + 1.9, 0.9, KO), P(AP, 0), "dua", "amca"], [...D3(-9.6, 4.2, 0), P(0, 0), "bagli", "hanim"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !(x > -42 && x < 27 && y > -14 && y < 60)); govde(); cati(); mpCevre(S, o); for (const q of [[-13.2, 9.2], [-24, 20]]) feneri(S, [q[0] + C[0], q[1] + C[1]]); };
  o.serbest = (x, y) => { const [a, b] = ab(x, y); if (uzak(a, b) < AP + 0.45) return false; return o.serbest2?.(x, y); };

  function govde() {
    temel(S, "mpTas", ofset(D, 0.55), Z - 0.02, KOY); for (const [d, y, h] of [[0.72, 0, 0.22], [0.4, 0.22, 0.22]]) { S.silme("mpTas", D, Z + y, h, d, kar(KOY, 1.12)); S.b("mpTas").duz(ofset(D, d), null, Z + y + h, kar(KOY, 1.2)); }
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l / 2, kapi = !i, U = kemerY(0, PW, PY, PH, 0.72), A = kemerY(0, 1.36, 0, 3.72, 0.55, 20), OY = 0.98, OH = 1.36, OW = 0.76, L = [ters(U)]; if (!kapi) L.push(ters(dortN(-OW / 2, OW / 2, OY, OY + OH)));
      const dis = kapi ? [[-l, -0.3], [-0.68, -0.3], ...ters(A).slice(1, -1), [0.68, -0.3], [l, -0.3], [l, H - 0.55], [-l, H - 0.55]] : dortN(-l, l, -0.3, H - 0.55); if (kapi) dis.splice(2, 0, [-0.68, 1]);
      F.sek("mpTas", sekilN(dis, L), -0.42, 0.42, kar(TAS, 0.97 + 0.05 * Math.sin(i * 4.3)));
      // Çini kakmalı bölge
      const cn = kemerY(0, 1.62, 0, 3.93, 0.55, 20), nn = cn.slice(1, -1), z0 = 0.008, alt = kapi ? [[-X0, Y0], [-0.81, Y0], ...ters(nn).filter(([x, y]) => y > Y0 + 0.01), [0.81, Y0], [X0, Y0]] : [[-X0, Y0], [X0, Y0]];
      F.pano(i % 2 ? "mpCiniB" : "mpCiniA", sekilN([...alt, [X0, Y1], [-X0, Y1]], [ters(U)]), z0);
      sove(S, "mpDuzTas", F, U, 0.05, -0.34, GRI); F.pano("blGolge", sekilN(U), -0.36); F.pano("mpPetek", sekilN(U), -0.2, B); { const d = kemerY(0, PW + 0.34, PY - 0.13, PH + 0.32, 0.62); F.sek("mpDuzTas", sekilN(d, [ters(kemerY(0, PW, PY + 0.001, PH, 0.72))]), 0.0, 0.07, TAS); for (const [q, e, z] of [[0.06, 0.02, 0.1], [0.2, 0.05, 0.12], [0.31, 0.11, 0.085]]) boru(S, "mpDuzTas", F, kemerY(0, PW + q, PY - 0.02, PH + q * 0.94, 0.68), z, 0.026, TAS, false, 6); F.kutu("mpDuzTas", 0, YP + 0.05, 0.06, 1.62, 0.07, 0.16, TAS); F.kutu("mpDuzTas", 0, YP + 0.12, 0.04, 1.5, 0.05, 0.1, TAS); for (const s of [-1, 1]) F.kutu("mpDuzTas", s * 0.77, YP - 0.02, 0.07, 0.11, 0.26, 0.17, GRI); F.sek("mpDuzTas", sekilN(dortN(-0.545, 0.545, 6.17, PY + 0.02)), 0, 0.035, TAS); for (const s of [-1, 1]) F.sek("mpDuzTas", sekilN(dortN(...(s > 0 ? [0.47, 0.545] : [-0.545, -0.47]), PY, 7.52)), 0, 0.035, TAS); F.kutu("mpDuzTas", 0, PY + PH - 0.06, 0.05, 0.13, 0.3, 0.09, GRI); }
      // Kademeli ince silmeler: kuşak ile pano arasında, tepeden tabana iner
      const yb = kapi ? 0.2 : 0.62, yt = Y1 - 0.055 - MP.PE - 0.055 - 0.004, g = X1 - XP - 0.004; for (const [d, e, z] of [[0.0, 0.07, 0.075], [0.07, 0.035, 0.02], [0.185, 0.03, 0.045], [0.275, g - 0.275, 0.06]]) cerceve(F, -X1 + d, X1 - d, yb + d * 0.4, yt - d, [[0, e, z]], "mpDuzTas", TAS);
      for (const [d, r, z] of [[0.1, 0.034, 0.03], [0.15, 0.046, 0.05], [0.215, 0.034, 0.04], [0.255, 0.026, 0.055]]) { const x = X1 - d, y0 = yb + 0.05, y = yt - d; cubuk(S, "mpDuzTas", F.V(-x, y0, z), F.V(-x, y, z), r, TAS, 7); cubuk(S, "mpDuzTas", F.V(x, y0, z), F.V(x, y, z), r, TAS, 7); cubuk(S, "mpDuzTas", F.V(-x, y, z), F.V(x, y, z), r, TAS, 7); }
      for (const [y, z, h] of [[yt - 0.055, 0.075, 0.055], [yt - 0.1, 0.05, 0.045]]) F.kutu("mpDuzTas", 0, y, z / 2, 2 * X1 - 0.02, h, z, TAS);
      for (const s of [-1, 1]) { F.kutu("mpDuzTas", s * (XP + 0.05), 4.42, 0.07, 0.15, 0.07, 0.16, KOY); for (const [d, r] of [[0.045, 0.045], [0.115, 0.03]]) cubuk(S, "mpDuzTas", F.V(s * (l - d), 0.5, 0.005), F.V(s * (l - d), H - 0.6, 0.005), r, TAS, 8); }
      if (kapi) return kapiYap(F, A);
      // Alt pencere: dikdörtgen çerçeve, mermer söve, lokma parmaklık, mermer aynalı sivri alınlık
      cerceve(F, -0.76, 0.76, 0.6, 3.36, [[0, 0.05, 0.05], [0.05, 0.035, 0.025]], "mpDuzTas", GRI); for (const [y, h, z] of [[0.6, 0.07, 0.11], [0.7, 0.05, 0.07], [3.29, 0.07, 0.08]]) F.kutu("mpDuzTas", 0, y, z / 2, 1.56, h, z, GRI);
      F.sek("mpMermer", sekilN(dortN(-0.57, 0.57, 0.79, 2.55), [ters(dortN(-OW / 2, OW / 2, OY, OY + OH))]), -0.2, 0.225, MER); F.kutu("mpMermer", 0, OY + OH, 0.02, 1.14, 0.2, 0.05, MER); F.dik("blGolge", -OW / 2, OW / 2, OY, OY + OH, -0.4); for (const x of [-0.34, 0, 0.34]) F.kutu("blAhsap", x, OY, -0.33, x ? 0.08 : 0.11, OH, 0.06, renk("#6b3c1c")); for (const y of [0, 0.62, 1.28]) F.kutu("blAhsap", 0, OY + y, -0.33, OW, 0.08, 0.06, renk("#6b3c1c")); izgara(S, F, 0, OW, OY, OH, -0.1, 6, 10, DEMR, "demir", 0.013);
      { const n = 9, r0 = kemerN(0.47, 0.55, 2.56, 18), r1 = kemerN(0.63, 0.73, 2.56, 18), k = r0.length - 1; for (let j = 0; j < n; j++) { const a = Math.round((j * k) / n), b = Math.round(((j + 1) * k) / n); F.sek("mpDuzTas", sekilN([...r0.slice(a, b + 1), ...ters(r1.slice(a, b + 1))].reverse()), 0, 0.022, j % 2 ? renk("#a89c8c") : renk("#8f8375")); } const T = [[0.46, 2.56], [0.45, 2.72], [0.36, 2.87], [0.2, 2.99], [0.07, 3.07], [0, 3.15]], a = [...T, ...ters(T.slice(0, -1)).map(([x, y]) => [-x, y])]; F.pano("mpMermer", sekilN(a), 0.028, MER); boru(S, "mpMermer", F, a, 0.03, 0.024, MER, false, 6); }
    });
    // Saçak kornişi ve kurşun kenar
    S.duvar("mpTas", D, Z + H - 0.56, Z + H - 0.1, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mpTas", r: GRI }); for (const [y, h, d] of [[H - 0.62, 0.07, 0.05], [H - 0.48, 0.08, 0.09], [H - 0.4, 0.1, 0.15], [H - 0.3, 0.07, 0.2], [H - 0.23, 0.14, 0.27]]) S.silme("mpDuzTas", D, Z + y, h, d, GRI); S.silme("kursun", D, Z + H - 0.09, 0.085, 0.34, renk("#30353a"));
  }
  function kapiYap(F, A) { // derin sivri kemerli niş, dişli yeşil-beyaz kemer, kitabe, çift kanat
    const d = -0.36, cw = 0.53, h1 = KO + 1.98, ic = yayY(0, 2 * cw, KO + 0.001, h1 - KO, 0.17), R = sekilN; sove(S, "mpDuzTas", F, A.map(([x, y]) => [x, Math.max(y, KO)]), 0.05, d, GRI, A.length - 1); { const b = kemerY(0, 1.6, 0, 3.91, 0.55, 20).slice(1, -1).filter(([, y]) => y > 2.7), a = A.slice(1, -1).filter(([, y]) => y > 2.7); F.sek("mpDuzTas", R([...b, ...ters(a)]), 0, 0.05, TAS); const c = b.filter(([, y]) => y > Y0 - 0.02); for (let i = 1; i < c.length; i++) { const p = c[i - 1], q = c[i], e = (z) => [z[0] * 1.035, z[1] + 0.045]; S.b("mpLaci").dort(F.V(...q, 0.016), F.V(...p, 0.016), F.V(...e(p), 0.016), F.V(...e(q), 0.016), UV); } }
    F.sek("mpMermer", R(A.map(([x, y]) => [x, Math.max(y, KO - 0.1)]), [ters(ic)]), d - 0.12, 0.12, MER); const kem = (t, s) => { const x = -1 + 2 * t, k0 = [x * cw, h1 - 0.17 * 2 * cw + 0.17 * 2 * cw * Math.sqrt(Math.max(0, 1 - x * x * 0.985))], k1 = [x * 0.68, KO + 2.24 + 0.28 * (1 - x * x)]; return [k0[0] + (k1[0] - k0[0]) * s, k0[1] + (k1[1] - k0[1]) * s]; };
    for (let j = 0; j < 9; j++) { const y = j % 2 === 0, w = (s) => (y ? 1 : -1) * 0.013 * Math.sin(s * Math.PI * 7), m = 18, sol = [], sag = []; for (let i = 0; i <= m; i++) { const s = i / m; sol.push(kem(Math.max(0, j / 9 - (j ? w(s) : 0)), s)); sag.push(kem(Math.min(1, (j + 1) / 9 + (j < 8 ? w(s) : 0)), s)); } F.sek(y ? "mpBres" : "mpMermer", R([...sag, ...ters(sol)]), d, y ? 0.014 : 0.01, y ? B : MER); }
    boru(S, "mpMermer", F, Array.from({ length: 15 }, (_, i) => kem(i / 14, 1)), d + 0.02, 0.018, MER, false, 5); F.kutu("mpMermer", 0, KO + 2.56, d + 0.03, 1.36, 0.045, 0.06, MER); F.kutu("blAhsap", 0, 3.06, d + 0.02, 1.0, 0.545, 0.05, renk("#1b2a36")); F.dik("mpKitabe", -0.49, 0.49, 3.07, 3.6, d + 0.05);
    sove(S, "mpMermer", F, ic, d + 0.012, d - 0.16, MER, ic.length - 1); F.pano("mpKapi", R(ic), d - 0.13); for (const s of [-1, 1]) { F.kutu("blAltin", s * 0.07, KO + 0.95, d - 0.1, 0.045, 0.2, 0.02); S.torna("blAltin", F.at(s * 0.07, d - 0.07), [[0.001, Z + KO + 1.02], [0.028, Z + KO + 1.05], [0.001, Z + KO + 1.08]], 10); }
    // Kapı önü sahanlığı
    const V = (a, b, h) => W(a, b, h); kasa(S, "mpMermer", V, AP - 0.4, AP + 2.5, -1.75, 1.75, -0.6, KO, GRI); kasa(S, "mpMermer", V, AP + 2.4, AP + 2.8, -1.75, 1.75, -0.6, KO / 2, GRI); kasa(S, "mpMermer", V, AP, AP + 2.5, 1.7, 2.05, -0.6, KO / 2, GRI);
  }
  function cati() {
    const y = Z + H + 0.01, R = 4.4, n = 64; ag(S.b("kursun"), (i, j) => { const t = (i / n) * 6.283185 + W0, c = Math.cos(t), s = Math.sin(t); let m = 1e9; for (let k = 0; k < 8; k++) { const e = c * Math.cos(W0 + (k * Math.PI) / 4) + s * Math.sin(W0 + (k * Math.PI) / 4); if (e > 0.1) m = Math.min(m, (AP + 0.36) / e); } const q = m + (R - m) * j; return [C[0] + c * q, C[1] + s * q, y + 0.24 * j]; }, n, 1, KRS, (i, j) => [i / 6, j / 3]);
    for (let i = 0; i < 32; i++) { const t = W0 + ((i + 0.5) / 32) * 6.283185, c = Math.cos(t), s = Math.sin(t); let m = 1e9; for (let k = 0; k < 8; k++) { const e = c * Math.cos(W0 + (k * Math.PI) / 4) + s * Math.sin(W0 + (k * Math.PI) / 4); if (e > 0.1) m = Math.min(m, (AP + 0.34) / e); } cubuk(S, "kursun", [C[0] + c * m, C[1] + s * m, y + 0.02], [C[0] + c * R, C[1] + s * R, y + 0.25], 0.022, KURK, 4); }
    kursunKubbe(S, C, y + 0.22, R, 3.7, { nk: 32, n: 64, al: 0, kal: 0.026, r: KRS }); S.torna("kursun", C, [[0.16, y + 3.9], [0.1, y + 3.95], [0.04, y + 3.99], [0.06, y + 4.05], [0.03, y + 4.11], [0.012, y + 4.21], [0.003, y + 4.35]], 10, KURK);
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { mpTas: [0.92, 1.02, 1.18], mpDuzTas: [0.9, 1.03, 1.2] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Hazireyi dolduran gür yeşillik ve türbenin sağ yüzüne yaslanan koyu servi
    const T = (x, y) => [x + C[0], y + C[1]]; for (const [x0, y0, x1, y1, w] of [[-10.2, -0.4, -12.2, -6.2, 2.0], [-13.6, 0.6, -15.4, -5.4, 2.0], [-6.9, 9.6, -0.4, 11.6, 1.3], [-6.4, 11.6, -1.2, 13.4, 1.1]]) A.tarh(T(x0, y0), T(x1, y1), w, { h: 0.62, sik: 75, by: 0.09, K: YES.acik, z: o.Z });
    A.top(T(-5.0, -7.6), { R: 1.0, H: 6.4, n: 2200, b: 0.12, K: YES.koyu, govde: 0.3, z: o.Z });
  });
}
