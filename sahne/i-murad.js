// SULTAN I. MURAD (HÜDÂVENDİGÂR) TÜRBESİ (Çekirge, Bursa): kare planlı sıvalı yapı, dört yanda kurşun beşik tonozlar, ortada basık kubbe; kapıda sütunlu, ahşap camekânlı sundurma, kuzeyde eğik payandalar
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi (17,60 x 17,60 m; dehliz 3,50 m; sekiz sütun). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a, b) a kapının baktığı yön (doğu), b kuzey. h avlu döşemesinden metre.
import { ccw, temel, feneri } from "./yapi.js";
import { yum, cokTorna } from "./bursa-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { rasgele } from "./dokular.js";
import { hvMalzeme, LV, HV, CM } from "./i-murad-doku.js";
import { hvIc, hvCanli } from "./i-murad-ic.js";
import { hvCevre } from "./i-murad-cevre.js";
import { UV, KUR, KURK, kar, ters, yayY, cerceve, boru, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, cepheYap, ag, ofset, renk, B } from "./barok-ortak.js";

const { A, KO, H, KP, DP, GP, BP, NP, PW, PY, PH } = HV, SIV = renk("#ddd5b4"), SIVK = renk("#d5ccaa"), TAS = renk("#cfc4b4"), GRI = renk("#bdb7ab"), AHS = renk("#7a4c2a"), BEY = renk("#efece4");

export function iMurad(S) {
  const C = [0.1, -0.1], u = [0.99, 0.141], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...C), G = Z + KO, D = [[A, -A], [A, A], [-A, A], [-A, -A]].map((q) => P(...q)), cok = (L) => ccw(L.map((q) => P(...q))); let kat = Z;
  // Yapıların çevresi düz; güneye doğru sokak hafifçe yükselir, dışarıda haritanın yamacına karışır
  const yer = (x, y, h) => { const dx = Math.max(-13 - x, 0, x - 53), dy = Math.max(-51 - y, 0, y - 15), t = Z + 0.075 * Math.max(0, Math.min(38, -y - 9)); return t + (h - t) * yum(2, 30, Math.hypot(dx, dy)); };
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), m = Math.max(Math.abs(a), Math.abs(b)); kat = Z; if (a > 7 && a < 13.6 && Math.abs(b - KP) < (a < 9 ? 0.55 : a < 11.2 ? 1.2 : 1.0)) { kat = a < 11.9 ? G : Z + Math.max(0, KO - (a - 11.9) * 0.4); return true; }
    if (a > 8.4 && a < 12.6 && Math.abs(b - KP) < 2.5) return false; if (Math.hypot(a - 10.6, b + 2.75) < 1) return false; if (b > 8.4 && b < 13.2 && [-7.9, -0.4, 7.9].some((q) => Math.abs(a - q) < 1.2)) return false; if (m > A + 0.4) return undefined; if (m > HV.IW - 0.35) return false; kat = m < 4.5 ? G + HV.KM : G;
    return !o.engel.some(([x0, x1, y0, y1]) => a > x0 - 0.25 && a < x1 + 0.25 && b > y0 - 0.25 && b < y1 + 0.25) && ![-1, 0, 1].some((i) => [-1, 0, 1].some((j) => (i || j) && Math.hypot(a - i * HV.Q, b - j * HV.Q) < 0.85));
  };
  const o = {
    C, merkez: C, yari: 11.5, on: u, P, T: P, ab, G, Z, u, v, yer, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 13.6, vakit: "sabah", insanOto: 0, eskiMezar: true, engel: [], hedefKay: [2.4, 0.6],
    sil: (b) => /Murat|Murad|H[üu]davendig/i.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 9 || Math.hypot(b.m[0] - 34, b.m[1] + 24) < 16,
    dolu: [ccw(D), ccw(CM), cok([[A, KP - 2.2], [12.2, KP - 2.2], [12.2, KP + 2.2], [A, KP + 2.2]])], alan: [], agac: [], bakis: { u: [0.93, 0.36], e: 0.13, d: 27 }, yuru: [...P(24, 6), ...P(14, KP)], engeller: [], icMalzeme: () => hvMalzeme(S.cep), icCanli: (K, sahne) => hvCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); o.W = W; o.I = I; o.Fy = Fy; hvIc.hazirla(o); hvCevre.hazirla(S, o, cok);
  o.ziyaret = () => [
    { yol: [W(30, 17, 6.2), W(24, 12.5, 3.2), W(20.5, 9.6, 1.9)], bak: W(7, 0, 4.0), ad: "Sultan I. Murad Türbesi", yazi: "Hüdâvendigâr diye anılan Sultan I. Murad 1389'da Kosova'da şehit düştü. Türbesini oğlu Yıldırım Bayezid yaptırdı; bugünkü yapı 1855 depreminden sonradır." },
    { yol: [W(23.5, 11.4, 1.85), W(28.5, 12.2, 1.85)], bak: W(30.5, -7.6, 6.2), ad: "Hüdâvendigâr Camii", yazi: "Karşıdaki caminin altı ibadet ve misafir yeri, üstü medresedir. İki kat üst üste dizilen kemerleriyle benzeri az bulunan bir yapıdır." },
    { yol: [W(22, 6.6, 1.75), W(16.8, 1.6, 1.7), W(14.8, KP, 1.7)], bak: W(A, KP, 2.9), ad: "Sütunlu giriş", yazi: "Kapının önünde renkli iki mermer sütuna oturan, sivri kurşun örtülü küçük bir sundurma vardır. Yanlardaki pencereleri süslü dökme demir şebekeler kapatır." },
    { yol: [W(12.6, KP, 1.95), I(10.2, KP, 1.65), I(7.6, KP, 1.65), I(6.3, -0.7, 1.7), I(5.5, -1.9, 1.75)], bak: I(-0.4, 0.1, 1.5), ad: "Huzura giriş", yazi: "Ortadaki büyük sanduka Sultan I. Murad'ındır; çevresini pirinç parmaklık kuşatır. Burada selam verilir, Fâtiha okunur." },
    { yol: [I(5.7, -3.6, 1.7), I(5.4, -5.6, 1.7), I(-1.5, -5.8, 1.7), I(-5.6, -4.8, 1.7), I(-5.7, -2.1, 1.75)], bak: I(-0.6, 0.15, 1.75), ad: "Sekiz sütunun ortasında", yazi: "Kubbeyi sekiz sütun taşır. Sultanın iki yanında Emir Süleyman ve Orhan adları yazılı sandukalar bulunur." },
    { yol: [I(-5.8, 0.6, 1.7), I(-5.6, 4.9, 1.7), I(-1.6, 5.3, 1.65)], bak: I(3.4, 6.0, 0.95), ad: "Şehzade kabirleri", yazi: "Kuzey tarafta Sultan I. Murad'ın oğlu Şehzade Yakup yatar. Yanındaki dört sandukanın üzerinde isim yoktur." },
    { yol: [I(-5.0, 5.2, 1.7), I(-5.9, 1, 1.7), I(-5.6, -4.6, 1.7), I(-3.0, -5.0, 1.7)], bak: I(0.6, -6.6, 2.9), ad: "Mihrap ve kalem işleri", yazi: "Güney duvarındaki mihrabın içine altın zincirli bir kandil resmedilmiştir. Kemerlerde, kubbe eteğinde ve pencere üstlerinde kahve ile altın renkli bezemeler dolaşır." }
  ];
  o.insan = () => [[...P(14.2, 2.4), Z, P(A, KP), "dua", "amca"], [...P(15.0, 3.2), Z, P(A, KP), "bagli", "hanim"], [...P(5.7, 2.4), G, P(0, 0), "dua", "amca", 1]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !(x > -22 && x < 60 && y > -56 && y < 26)); govde(); cati(); sundurma(); anit(); payandalar(); hvIc(S, o); hvCevre(S, o); for (const q of [[13.6, -9.4], [20.4, 6.0]]) feneri(S, P(...q)); };
  const F4 = [Fy([A, -A], [A, A]), Fy([A, A], [-A, A]), Fy([-A, A], [-A, -A]), Fy([-A, -A], [A, -A])];

  function govde() {
    temel(S, "blTas", ofset(ccw(D), 0.1), Z + 0.05, GRI); const pen = [[...DP.map((x) => [x, 1])], NP.map((a) => [-a, 1]), BP.map((b) => [-b, 1]), GP.map((a) => [a, 1])];
    F4.forEach((F, i) => {
      const l = F.l / 2, L = pen[i].map(([x]) => ({ x: l + x, w: PW, y: PY, h: PH, t: "yuvarlak", c: null, iz: "yok" })); if (!i) L.push({ x: l + KP, w: HV.KW, y: KO, h: HV.KH + 0.35, t: "yuvarlak", c: null, iz: "yok" });
      cepheYap(S, "hvSiva", ...[[D[0], D[1]], [D[1], D[2]], [D[2], D[3]], [D[3], D[0]]][i], Z, H, L, { r: SIV, kalin: A - HV.IW - 0.08, cam: false });
      for (const [x] of pen[i]) { const U = yayY(x, PW, PY, PH), dis = yayY(x, PW + 0.5, PY - 0.02, PH + 0.27); // breş ve mermer söve, kilit taşı, dökme demir şebeke
        F.sek("hvBres", sekilN(dis, [ters(yayY(x, PW, PY + 0.001, PH - 0.001))]), -0.02, 0.09); for (const s of [-1, 1]) F.kutu("blMermer", x + s * (PW / 2 + 0.125), PY, 0.05, 0.26, 1.7, 0.1, TAS); F.kutu("blMermer", x, PY + PH - 0.02, 0.06, 0.24, 0.42, 0.16, TAS); F.kutu("blMermer", x, PY - 0.16, 0.07, PW + 0.72, 0.17, 0.26, TAS); F.pano("hvDemir", sekilN(U), -0.06); F.pano("blGolge", sekilN(U), -0.11); boru(S, "demir", F, U, -0.12, 0.028, renk("#17191a"), true, 5); }
    });
    // Çok kademeli kalın korniş
    for (const [y, h, d] of [[H - 1.5, 0.09, 0.05], [H - 1.41, 0.07, 0.1], [H - 1.34, 0.34, 0.06], [H - 1.0, 0.1, 0.12], [H - 0.9, 0.12, 0.2], [H - 0.78, 0.3, 0.17], [H - 0.48, 0.12, 0.28], [H - 0.36, 0.16, 0.38], [H - 0.2, 0.14, 0.46]]) S.silme("hvSiva", D, Z + y, h, d, y === H - 1.34 || y === H - 0.78 ? SIVK : SIV); S.silme("kursun", D, Z + H - 0.06, 0.09, 0.52, renk("#4a4a46"));
    // Duvardaki tanıtma levhası
    F4[0].kutu("blAhsap", -7.2, 2.35, 0.03, 1.02, 0.52, 0.05, renk("#4a3520")); F4[0].dik("hvLevha", -7.66, -6.74, 2.4, 2.82, 0.062, [0, 1 - (LV.turbe + 1) / 6, 1, 1 - LV.turbe / 6]);
    for (const [F, x] of [[F4[0], -2.35], [F4[0], 8.55], [F4[3], 8.5]]) cubuk(S, "kursun", F.V(x, 0.1, 0.09), F.V(x, H - 1.5, 0.09), 0.05, renk("#b9b39c"), 8);
  }
  function cati() { const KUR = kar(renk("#dddcd2"), 1.45), KURK = renk("#8d9394"); // çevre tonozları, alçak kasnak, basık kubbe
    const f0 = Math.atan2(u[1], u[0]) + Math.PI / 4, r2 = Math.SQRT2, L = [[A + 0.5, H], [A - 0.4, H + 0.16]]; for (let i = 0; i <= 12; i++) { const t = (i / 12) * Math.PI; L.push([5.95 + 2.35 * Math.cos(t), H + 0.2 + 1.35 * Math.sin(t)]); } cokTorna(S, "kursun", C, L.map(([q, h]) => [q * r2, Z + h]), 4, f0, KUR, 0.3);
    for (let k = 0; k < 4; k++) { const t = (k * Math.PI) / 2, R = (a, b, h) => W(a * Math.cos(t) - b * Math.sin(t), a * Math.sin(t) + b * Math.cos(t), h); for (let b = -7.5; b <= 7.51; b += 0.75) { const N = [[A + 0.45, H + 0.03], ...L.slice(1, 15)].filter(([q]) => q > Math.abs(b) - 0.01); for (let i = 1; i < N.length; i++) cubuk(S, "kursun", R(N[i - 1][0], b, N[i - 1][1] + 0.015), R(N[i][0], b, N[i][1] + 0.015), 0.022, KUR, 3); } }
    { const k = 3.62, d = Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * 2 * Math.PI, q = Math.min(3.92, 3.56 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))); return P(q * Math.cos(t), q * Math.sin(t)); }); S.b("kursun").duz(cok([[-k, -k], [k, -k], [k, k], [-k, k]]), [d], Z + H + 0.21, KUR); } // kubbe açıklığının çevresi
    const y = Z + H + 0.95, R = 4.5; S.torna("hvSiva", C, [[R + 0.12, y - 0.7], [R + 0.12, y + 0.02], [R, y + 0.06]], 56, SIVK, 6, 0.25); S.torna("hvSiva", C, [[R, y], [R, y + 0.95]], 56, SIV, 6, 0.25); for (const [h, d, e] of [[0.9, 0.1, 0.1], [1.0, 0.2, 0.12], [1.12, 0.3, 0.1]]) S.torna("hvSiva", C, [[R, y + h], [R + d, y + h], [R + d, y + h + e], [R, y + h + e]], 56, SIVK, 6, 0.25);
    for (let i = 0; i < 20; i++) { const t = (i / 20) * 6.2832, p = [C[0] + (R + 0.01) * Math.cos(t), C[1] + (R + 0.01) * Math.sin(t)], d = [-Math.sin(t), Math.cos(t)]; for (const [w, hh, k, c] of [[0.78, 0.4, 0.03, SIV], [0.6, 0.26, 0.05, kar(SIVK, 0.82)]]) S.kutu("hvSiva", p, d, y + 0.45 + (0.4 - hh) / 2, w, k * 2, hh, c, 0.8); }
    S.torna("kursun", C, [[R + 0.36, y + 1.22], [R + 0.36, y + 1.28], [R, y + 1.34]], 56, KURK); kursunKubbe(S, C, y + 1.28, R + 0.1, 2.75, { nk: S.cep ? 26 : 38, n: 56, al: 0.7 });
  }
  function sundurma() { // taş seki, iki renkli sütun, sivri kemerli ahşap camekân, içbükey kurşun çatı
    const a1 = 11.9, bw = 1.62, V = (a, b, h) => W(a, KP + b, h), MR = renk("#d8d4ca"); kasa(S, "blMermer", V, A - 0.1, a1, -bw, bw, -0.6, KO, GRI); for (const [e, h] of [[0.36, KO - 0.15], [0.72, KO - 0.3]]) kasa(S, "blMermer", V, a1 - 0.05, a1 + e, -0.95, 0.95, -0.5, h, MR); for (const s of [-1, 1]) { kasa(S, "blMermer", V, a1 - 0.05, a1 + 1.0, s > 0 ? 0.95 : -bw - 0.2, s > 0 ? bw + 0.2 : -0.95, -0.5, 0.42, GRI); const c = V(a1 + 0.5, s * 1.4, 0); S.torna("hvBres", c, [[0.16, Z + 0.42], [0.27, Z + 0.62], [0.3, Z + 0.8], [0.26, Z + 0.84], [0.2, Z + 0.8]], 16, renk("#c08a6c")); cali(c, 0.42, Z + 1.05, 22); for (let i = 0; i < 22; i++) { const t = i * 2.4, q = 0.2 + 0.2 * ((i * 0.37) % 1), h = Z + 1.38 - q * 0.9 + ((i * 0.61) % 1) * 0.1; S.torna("blDuz", [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)], [[0.001, h], [0.04, h + 0.025], [0.035, h + 0.05], [0.001, h + 0.065]], 7, renk(["#b8303a", "#c94a52", "#a82630"][i % 3])); } }
    for (const s of [-1, 1]) { const c = V(a1 - 0.3, s * (bw - 0.3), 0), ad = s < 0 ? "hvYesil" : "hvPembe"; S.torna("blMermer", c, [[0.29, Z + KO], [0.29, Z + KO + 0.12], [0.22, Z + KO + 0.2], [0.25, Z + KO + 0.28], [0.19, Z + KO + 0.34]], 20, MR); S.torna(ad, c, [[0.185, Z + KO + 0.34], [0.165, Z + 3.05]], 20, B, 3, 1.1); S.torna("blMermer", c, [[0.165, Z + 3.05], [0.2, Z + 3.09], [0.18, Z + 3.14], [0.24, Z + 3.34]], 20, MR); S.kutu("blMermer", c, u, Z + 3.34, 0.52, 0.52, 0.1, MR); }
    const camli = (p, q) => { const F = Fy(p, q), l = F.l / 2, y1 = 3.4, U = [[l * 0.78, KO + 0.05], [l * 0.78, 2.35], [l * 0.68, 2.72], [l * 0.42, 3.05], [0, 3.28], [-l * 0.42, 3.05], [-l * 0.68, 2.72], [-l * 0.78, 2.35], [-l * 0.78, KO + 0.05]]; F.sek("blAhsap", sekilN([[-l, KO], [l, KO], [l, y1], [-l, y1]], [ters(U)]), -0.05, 0.1, AHS); boru(S, "blAhsap", F, U, 0.06, 0.035, kar(AHS, 0.8), false, 5); return { F, l, U }; };
    const kanat = (Pt, w, c) => { // ışınsal kayıtlı camlı kanat; Pt(x, h, d)
      const K = (x0, y0, x1, y1, r) => cubuk(S, "blAhsap", Pt(x0, y0), Pt(x1, y1), r, c, 4), ust = (x) => 2.35 + 0.93 * Math.sqrt(Math.max(0, 1 - (x / w) ** 2)) ** 1.15; for (const x of [0.03, w * 0.5, w - 0.02]) K(x, KO + 0.05, x, Math.min(ust(x), 3.25), x === w * 0.5 ? 0.02 : 0.045); for (const y of [KO + 0.08, 1.35, 1.85, 2.35]) K(0.03, y, w - 0.02, y, y === 1.85 ? 0.02 : 0.045); for (const t of [0.4, 0.8, 1.2]) K(0.03, 2.35, Math.min(w, w * Math.sin(t)), 2.35 + 0.9 * Math.cos(t) * Math.cos(t * 0.3), 0.02); S.b("blAhsap").dort(Pt(0, KO + 0.05), Pt(w, KO + 0.05), Pt(w, 1.35), Pt(0, 1.35), UV, kar(c, 0.9)); S.b("hvCamek").dort(Pt(0, 1.35), Pt(w, 1.35), Pt(w, 2.35), Pt(0, 2.35), UV); S.b("hvCamek").dort(Pt(0, 2.35), Pt(w, 2.35), Pt(w * 0.6, 3.0), Pt(0, 3.25), UV); };
    const on = camli([a1 - 0.3, KP - bw + 0.5], [a1 - 0.3, KP + bw - 0.5]); for (const s of [-1, 1]) { const w = on.l * 0.78, t = 1.25; kanat((x, h) => { const e = w - x; return V(a1 - 0.36 - e * Math.sin(t), s * (w - e * Math.cos(t)), h); }, w, AHS); } // kanatlar içeri açık
    for (const s of [-1, 1]) { const p = [[a1 - 0.5, KP + s * (bw - 0.3)], [A + 0.02, KP + s * (bw - 0.3)]], { F, l } = s > 0 ? camli(p[0], p[1]) : camli(p[1], p[0]); for (const e of [-1, 1]) kanat((x, h) => F.V(e * x, h, 0), l * 0.78, AHS); }
    // Saçak: ak-kara kuşaklı silmeler
    const q = (d) => [[A - 0.05, KP - bw + 0.02 - d], [a1 - 0.02 + d, KP - bw + 0.02 - d], [a1 - 0.02 + d, KP + bw - 0.02 + d], [A - 0.05, KP + bw - 0.02 + d]]; for (const [y, h, d, c, ad] of [[3.42, 0.12, 0, AHS, "blAhsap"], [3.54, 0.34, 0.02, BEY, "blMermer"], [3.88, 0.09, 0.1, renk("#6a6d72"), "blDuz"], [3.97, 0.14, 0.2, BEY, "blMermer"], [4.11, 0.08, 0.27, renk("#6a6d72"), "blDuz"], [4.19, 0.1, 0.34, BEY, "blMermer"]]) { const k = q(d); kasa(S, ad, (a, b, h2) => W(a, b, h2), k[0][0], k[1][0], k[0][1], k[2][1], y, y + h, c); }
    Fy([a1, KP - 2], [a1, KP + 2]).dik("hvLevha", -0.3, 0.3, 3.6, 3.82, 0.03, [0, 1 - (LV.kapi + 1) / 6, 1, 1 - LV.kapi / 6]);
    { const E = q(0.42), T = W((A + a1) / 2 + 0.1, KP, 5.45), N = 8; for (let i = 0; i < 4; i++) { const p = E[i], r = E[(i + 1) % 4], f = (t, k) => { const b = [p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t], a = W(...b, 4.29), z = 1 - (1 - k) ** 1.0; return [a[0] + (T[0] - a[0]) * z, a[1] + (T[1] - a[1]) * z, a[2] + (T[2] - a[2]) * (0.42 * k + 0.58 * k ** 2.6)]; }; ag(S.b("kursun"), (m, n) => f(m / N, n / 8), N, 8, KUR, (m, n) => [(m / N) * 1.2, n / 8]); for (let m = 0; m <= N; m += 2) for (let n = 0; n < 8; n++) cubuk(S, "kursun", f(m / N, n / 8), f(m / N, (n + 1) / 8), m % N ? 0.018 : 0.035, KUR, 4); cubuk(S, "kursun", W(...p, 4.3), W(...r, 4.3), 0.05, KURK, 6); } S.alem(T, T[2] - 0.1, 0.5); S.torna("blAltin", T, [[0.14, T[2] - 0.12], [0.07, T[2] + 0.05], [0.02, T[2] + 0.1]], 12); }
    // Taş türbe kapısı ve içeri açık ahşap kanatlar
    { const F = F4[0], U = yayY(KP, HV.KW, KO, HV.KH + 0.35); F.sek("blMermer", sekilN(yayY(KP, HV.KW + 0.44, KO, HV.KH + 0.6), [ters(yayY(KP, HV.KW, KO + 0.001, HV.KH + 0.349))]), 0, 0.07, TAS); void U; }
  }
  function anit() { // pencere ile sundurma arasındaki kaideli eski şahide (2. fotoğraf); yazısı okunmadığından yüzü sade
    const c = [...P(10.6, -2.75)], K = (h, a, b, d, r) => S.kutu("blMermer", c, v, Z + h, a, b, d, renk(r), 1), g = "#cfc9ba", k = "#bdb6a6"; for (const q of [[0, 1.35, 1.2, 0.14, k], [0.14, 1.1, 0.95, 0.12, g], [0.26, 0.98, 0.84, 0.1, k], [1.42, 0.92, 0.78, 0.08, k], [1.5, 1.08, 0.92, 0.1, g], [1.6, 0.86, 0.6, 0.08, k], [1.68, 0.48, 0.24, 1.2, g], [2.8, 0.54, 0.28, 0.07, k]]) K(...q); S.torna("blMermer", c, [[0.66, Z + 0.36], [0.6, Z + 0.55], [0.54, Z + 1.42]], 4, renk(g), 2, 0.5, Math.PI / 4 + Math.atan2(v[1], v[0])); const F = Fy([10.73, -3.0], [10.73, -2.5]); F.sek("blMermer", sekilN([[-0.24, 2.87], [0.24, 2.87], [0.26, 3.05], [0.14, 3.12], [0, 3.24], [-0.14, 3.12], [-0.26, 3.05]]), -0.24, 0.22, renk(g)); for (const x of [-0.19, 0.19]) F.kutu("blMermer", x, 1.74, 0.01, 0.03, 1.02, 0.03, renk(k));
  }
  function cali(p, q, h, n = 30, r = rasgele(((p[0] * 97 + p[1] * 31) | 0) + 9)) { const Y = S.b("hvCali"); for (let i = 0; i < n; i++) { const t = r() * 6.2832, e = Math.acos(1 - 1.7 * r()), d = [Math.sin(e) * Math.cos(t), Math.sin(e) * Math.sin(t), Math.cos(e)], c = [p[0] + d[0] * q * 0.72, p[1] + d[1] * q * 0.72, h + d[2] * q * 0.72], U = [-Math.sin(t), Math.cos(t), 0], T = [-Math.cos(e) * Math.cos(t), -Math.cos(e) * Math.sin(t), Math.sin(e)], s = q * 0.5, z = Y.p.length / 3, k = kar(B, 0.72 + 0.3 * (d[2] + 1) / 2 + r() * 0.2); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Y.v(c[0] + (U[0] * a + T[0] * b) * s, c[1] + (U[1] * a + T[1] * b) * s, c[2] + T[2] * b * s, [d[0], d[2], -d[1]], (a + 1) / 2, (b + 1) / 2, k); Y.i.push(z, z + 1, z + 2, z, z + 2, z + 3); } }
  o.cali = cali;
  function payandalar() { // kuzey duvarına dayanan üç eğik kesme taş destek
    const r = rasgele(1855), w = 1.0; for (const a of [-7.9, -0.4, 7.9]) { const b0 = A - 0.05, b1 = A + 4.3, h = 6.7, Y = S.b("hvPayanda"), c = B; for (const s of [-1, 1]) Y.dort(W(a + s * w, b0, -0.8), W(a + s * w, b1, -0.8), W(a + s * w, b1, 0.35), W(a + s * w, b0, h), [0, -0.2, 1.08, -0.2, 1.08, 0.09, 0, h / 4], kar(c, 0.97)); Y.dort(W(a - w, b1, -0.8), W(a + w, b1, -0.8), W(a + w, b1, 0.35), W(a - w, b1, 0.35), [0, 0, 0.5, 0, 0.5, 0.29, 0, 0.29], c); const L = Math.hypot(b1 - b0, h) / 4; Y.dort(W(a - w - 0.05, b1 + 0.05, 0.33), W(a + w + 0.05, b1 + 0.05, 0.33), W(a + w + 0.05, b0, h + 0.05), W(a - w - 0.05, b0, h + 0.05), [0, 0, 0.52, 0, 0.52, L, 0, L], kar(c, 1.05)); for (let i = 0; i < 26; i++) { const t = r(); ot(S.b("hvOt"), W(a + (r() - 0.5) * 1.9, b1 + (b0 - b1) * t, 0.36 + (h - 0.33) * t), 0.16 + r() * 0.2, r, [renk("#6f8a3e"), renk("#8aa04e"), renk("#567030")], 4); } }
  }
  void cerceve; void sove;
  return o;
}
