// SULTAN II. MAHMUD TÜRBESİ (Divanyolu, Çemberlitaş/İstanbul; 1840): ampir üslupta mermer sekizgen, giriş kolu, Divanyolu duvarı, sebil ve hazire
// Dayanak: türbedeki müze levhasının planı ve künye listesi, Commons'taki serbest fotoğraflar (Dosseman, Another Believer, Gryffindor, Vmenkov; CC BY-SA), haritadaki bina sınırları. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzey), b batı. Divanyolu a'nın eksi yanında.
import { renk, B, ofset, cokgenP, temel, cepheYap, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { imMalzeme } from "./ii-mahmud-doku.js";
import { imIc, imCanli, sandikta } from "./ii-mahmud-ic.js";
import { N, AP, IA, W0, KUR, ZR, ZS, PW, PY, PH, KOL, P, ab, cok, kose, halka, kemerli, baslik } from "./ii-mahmud-ortak.js";
import { igneliAgac } from "./bulut-a-ortak.js";
import { imCevre, SEBIL_DOLU } from "./ii-mahmud-cevre.js";
import { komsuYapi } from "./bulut-a-cevre.js";

const C = [0, 0], v = P(0, 1), BM = renk("#e0daca");

export function iiMahmud(S) {
  const D = cokgenP(C, AP / Math.cos(Math.PI / 8), N, W0 + Math.PI / N), G = S.ham(0, 0) + 0.45, kol = kose(KOL), T = renk("#cdcac1"), KU = renk("#a9aaa6");
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = cok(a, b); if (Math.abs(b) < 0.8 && a > IA - 0.4 && a < 10.4) return true; if (a >= 10.1 && a < 25.3 && b > -2.35 && b < 3.35) return true; if (a >= 25.2 && a < 26.6 && Math.abs(b - 0.5) < 0.6) return true;
    if (q < IA - 0.45) return !sandikta(a, b, 0.25); if (q < AP + 1.7) return a > 0 && q > AP + 0.5 ? undefined : false; if (a > 9 && a < 26.4 && b > -13.9 && b < 14.5 && (Math.abs(b - 0.5) < 4 || (a > 14.9 && a < 22.9))) return false; return undefined;
  };
  const o = {
    merkez: C, yari: 17, on: P(1, 0), serbest, icKat: G + KUR, tepe: 21.6, duz: [60, 80], icMerkez: C, dolu: [ofset(D, 0.6), kol, ...SEBIL_DOLU(P)], eskiMezar: true, P, ab, T: P, G, cok,
    // Avlu düz; Divanyolu avludan alçak, doğuya doğru biraz daha iner
    yer: (x, y, h) => { const [a, b] = ab(x, y), yum = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, cad = G + ZS - 0.45 * yum((-b - 8) / 30), tb = cok(a, b) < 11.6 ? 1 : 0, av = b > 10 && a < 12 ? 0 : 1, n = av && !tb ? yum((-3.55 - a) / 0.9) : 1, k = cad * n + (G + ZR) * (1 - n), d = Math.max(-a - 14, a - 32, b - 16, -b - 58, 0); return h + (k - h) * (1 - yum(d / 14)); },
    sil: (b) => { const [a, c] = ab(...b.m); return a > -9 && a < 31 && c > -58 && c < 15 || (a > -4 && a < 16 && c > 14 && c < 40); },
    alan: [["toprak", kose([[-3.6, -56.8], [-3.6, -9], [10, -9], [10, 14], [31, 14], [31, -56.8]])], ["tasZ", kose([[-3.6, -21.9], [-3.6, -19], [28, -20.2], [28, -22.2]])], ["tasZ", kose([[26.4, -22.2], [26.4, 6], [29.6, 6], [29.6, -22.2]])], ["tasZ", kose([[28, -20], [30, -20], [30, -56], [28, -56]])], ["kaldirimZ", kose([[-17.5, 18], [-3.6, 18], [-3.6, -58], [-17.5, -58]])], ["kaldirimZ", kose([[-10, 10], [12, 10], [12, 15.6], [-10, 15.6]])]],
    agac: [["servi", ...P(24.4, 8), 0.6], ["servi", ...P(20.6, -23.4), 0.28], ["servi", ...P(3, -23.6), 0.3], ["cinar", ...P(24.6, -15.4), 0.36], ["cinar", ...P(20.5, -51), 1.05], ["cinar", ...P(12, -52), 1], ["cinar", ...P(-1.5, -46.5), 0.75], ["servi", ...P(27.6, -39), 0.8], ["cinar", ...P(-6.6, -27.5), 0.42]],
    vakit: "sabah", yayDar: [-8, 3], bakis: { u: [P(-1, -0.6)[0], P(-1, -0.6)[1]], e: 0.12, d: 35 }, yuru: [...P(28.4, -6), ...P(27.6, 0.3)], engeller: [], icMalzeme: imMalzeme, icCanli: (K, sahne) => imCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), G + h];
  o.ziyaret = () => [
    { yol: [W(-24, -20, 2.4), W(-21, -14.5, 1.6)], bak: W(-3, -2.5, 6.6), ad: "Divanyolu’ndan", yazi: "Sultan Abdülmecid, 1839’da vefat eden babası II. Mahmud için yaptırdı. Ampir üsluplu, sekizgen mermer türbe 1840’ta tamamlandı." },
    { yol: [W(-13.5, -23.8, 1.3), W(-9.4, -21.3, 1.3)], bak: W(-3.9, -20.4, 2.9), ad: "Hazire kapısı", yazi: "Kemerli mermer duvar Divanyolu boyunca uzanır. Demir kapının iki kanadında dallı armalar, üstünde güneş ışınlı yelpaze vardır." },
    { yol: [W(-3.6, -20.4, 1.7), W(12, -20.7, 1.85), W(24.6, -21.6, 2.05)], bak: W(12, -31, 1.6), ad: "Hazire", yazi: "Türbenin avlusu 1861’de hazireye dönüştü. Sütunlu ve lahitli mermer kabirler taş yolun iki yanında sıralanır." },
    { yol: [W(28.6, -14.5, 1.8), W(30.2, -6.2, 1.75)], bak: W(24.5, 1.6, 3.1), ad: "Giriş", yazi: "Türbeye bir sofadan geçilir. Müze levhasına göre bir yanda Nevfidan Kadın Türbesi, öbür yanda ihtisas kütüphanesi bulunur." },
    { yol: [W(24, 0.5, 2.65), W(11.4, 0.1, 2.65)], bak: W(4, 0.1, 3.6), ad: "Huzura giriş", yazi: "Levhada on dokuz isim yazılıdır. Üç padişah burada yatar: II. Mahmud, oğlu Abdülaziz ve torunu II. Abdülhamid." },
    { yol: [W(7.9, -0.3, 2.65), W(6.7, -0.85, 2.65), W(-0.7, -1.9, 2.95), W(-6.3, -0.9, 2.75)], bak: W(-3.4, -1.7, 2.1), ad: "Üç padişah", yazi: "II. Mahmud’un sandukası basamaklı mermer kaide üstündedir. Yanında Abdülaziz, en doğuda II. Abdülhamid yatar." },
    { yol: [W(-5.6, 3.6, 2.8), W(-4.6, 4.6, 2.8)], bak: W(1, 4.4, 2.1), ad: "Yaldızlı parmaklıklar", yazi: "Bezmiâlem Vâlide Sultan, Atiyye Sultan ve Esmâ Sultan yaldızlı parmaklıklar içindedir. Bezmiâlem, Sultan Abdülmecid’in annesidir." },
    { yol: [W(-6.2, 0.8, 2.7), W(-6.4, 0.2, 2.6)], bak: W(0.4, 0, 11.6), ad: "Kubbe ve avize", yazi: "Kubbeyi alçı kasetler, güller ve ışınlı sepetler süsler. Billur avize İngiltere Kraliçesi Victoria’nın armağanıdır." }
  ];
  o.insan = () => [[...P(-6.3, -2.6), G + KUR, P(-3.4, -1.2), "dua", "amca", 1], [...P(28.2, -9), G + ZR, P(27, 0), "bagli", "genc"], [...P(18, -21), G + ZR, P(18, -25), "dua", "hanim"]];
  const incelt = () => { if (!S.cep) return; const t = Object.getPrototypeOf(S).torna; S.torna = (ad, m, k, n, ...q) => t.call(S, ad, m, k, n > 40 ? Math.round(n * 0.65) : n > 9 ? Math.max(8, Math.round(n * 0.6)) : n, ...q); }; // telefonda yuvarlak parçalar daha az dilimle kurulur
  o.yap = () => { incelt(); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -12 && a < 31 && b > -58 && b < 16); }); dis(); ust(); kanat(); for (const [a, b, H, R] of [[7.8, -16.4, 9.2, 2.3], [15.6, -16.2, 10.6, 1.9]]) igneliAgac(S, "im", P(a, b), G + ZR, { H, R, alt: 0.12, n: 2600, boy: 0.85, r: S.r.bind(S), L: ["#2c4a2a", "#365a30", "#24402a", "#40663a"].map(renk), kabuk: renk("#5b4a3d") });
    if (S.serpistir) { const es = S.serpistir; S.serpistir = function (x) { const d = es.call(this, x); if (d.lamba) d.lamba = d.lamba.filter((q) => { const [a, b] = ab(q[0], q[1]); return !(a < -9 && a > -42 && b < 14 && b > -34); }); return d; }; } // açılış bakışının önünde sokak lambası kalmaz
    imCevre(S, o); imIc(S, o); komsuYapi(S, (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return Object.assign((u, h, e = 0) => [...P(p[0] + d[0] * u + d[1] * e, p[1] + d[1] * u - d[0] * e), G + ZR + h], { l }); }, [[-1.5, 36], [-1.5, 18.5], [12, 18.5], [12, 36]], 13.2, { c: renk("#c9bd9b"), kat: [1.2, 5.4, 9.6], pen: [1.15, 1.9], ara: 2.9, kemer: 1, silme: [4.4, 8.6], cer: renk("#ddd4bb"), h0: -1.6 }); /* solda, caddenin köşesindeki okul binası: fotoğrafta kenarı görünür, gerisi yaklaşık */ for (const q of [[3, -22.6], [14, -18.6], [25.9, -23.4]]) feneri(S, P(...q)); delete S.torna; };

  const M = "imMermer", DZ = "imDuz";
  function dis() { const F0 = 2 * AP * Math.tan(Math.PI / 8);
    for (const [d, y] of [[1.75, -0.4], [1.35, -0.2], [0.95, 0]]) { const p = ofset(D, d); temel(S, M, p, G + y, T); S.b(M).duz(p, null, G + y + 0.02, T); }
    for (const [y, h, d] of [[0, 0.16, 0.55], [0.16, 0.8, 0.46], [0.96, 0.1, 0.54], [1.06, 0.1, 0.6]]) { const q = ofset(D, d); for (let i = 0; i < N - 1; i++) { const a = q[i], b = q[i + 1], e = D[i], f = D[i + 1], L = F0 / 4; S.b(M).dort([...a, G + y], [...b, G + y], [...b, G + y + h], [...a, G + y + h], [0, y / 4, L, y / 4, L, (y + h) / 4, 0, (y + h) / 4], T); for (const [z, s] of [[y + h, 1], [y, 0]]) S.b(M).dort(...(s ? [a, b, f, e] : [e, f, b, a]).map((p) => [...p, G + z]), [0, 0, L, 0, L, 0.12, 0, 0.12], T); } } // kapı yüzü sofanın içinde kalır
    const kapi = N - 1;
    D.forEach((a, i) => {
      const b = D[(i + 1) % N], F = yuz(S, a, b, G), l = F.l, hw = l / 2, k = i === kapi, sp = PY + PH - PW / 2;
      cepheYap(S, M, a, b, G, 11, [k ? { x: hw, w: 1.9, y: KUR, h: 2.9, t: "duz", c: null, iz: "yok" } : { x: hw, w: PW, y: PY, h: PH, t: "yuvarlak", c: null, iz: "yok" }], { r: BM, kalin: 0.6, cam: false });
      // Köşelerde çift plaster: kaide, gövde, orta kuşak, başlık
      for (const e of [-1, 1]) { const x = e * (hw - 0.62); F.kutu(M, x, 1.16, 0.2, 1.0, 0.18, 0.42, T); F.kutu(M, x, 1.34, 0.17, 0.92, 0.12, 0.36, T); F.kutu(M, x, 1.46, 0.12, 0.8, 6.5, 0.24, BM); baslik(S, F, DZ, x, 7.94, 0.8, 0.96, 0.22, T); F.kutu(M, x, 4.78, 0.15, 0.9, 0.08, 0.3, T); F.kutu(M, x, 5.14, 0.15, 0.9, 0.08, 0.3, T); F.dik("imArma", x - 0.38, x + 0.38, 4.88, 5.14, 0.255, [0.18, 0, 0.82, 1]); F.dik("imArma2", x - 0.46, x + 0.46, 9.24, 10.16, 0.33); }
      if (k) return;
      // Pencere: iç söve, kemer silmesi, kilit taşı, özengi kuşağı
      for (const [r0, r1, z] of [[PW / 2, PW / 2 + 0.16, 0.05], [PW / 2 + 0.16, PW / 2 + 0.36, 0.1], [PW / 2 + 0.36, PW / 2 + 0.46, 0.16]]) { F.sek(DZ, sekilN(halka(0, sp, r0, r1)), 0, z, T); for (const e of [-1, 1]) { const m = e * (r0 + r1) / 2; if (r1 < PW / 2 + 0.4) F.kutu(DZ, m, PY, z / 2, r1 - r0, sp - PY, z, T); } }
      const w1 = PW / 2 + 0.4, w2 = hw - 1.02; for (const e of [-1, 1]) for (const [y, h, z] of [[sp - 0.3, 0.07, 0.12], [sp - 0.06, 0.1, 0.16]]) F.kutu(DZ, (e * (w1 + w2 - 0.24)) / 2, y, z / 2, w2 - w1 + 0.28, h, z, T);
      F.sek(DZ, sekilN([[-0.15, sp + PW / 2 - 0.02], [0.15, sp + PW / 2 - 0.02], [0.24, sp + PW / 2 + 0.72], [-0.24, sp + PW / 2 + 0.72]]), 0.02, 0.26, T); F.kutu(DZ, 0, sp + PW / 2 + 0.72, 0.18, 0.62, 0.1, 0.38, T); F.kutu(DZ, 0, PY - 0.14, 0.1, PW + 0.9, 0.14, 0.34, T);
      const sh = sekilN(kemerli(0, PW, PY, PH)); F.pano("imIzgara", sh, -0.16); F.pano("imKoyu", sh, -0.55);
      // Üstteki gömme pano
      for (const [q, e, z] of [[0, 0.07, 0.07], [0.07, 0.05, 0.035]]) { const X = w2 - 0.36 - q, y0 = 7.42 + q, y1 = 8.7 - q; for (const x of [-X + e / 2, X - e / 2]) F.kutu(DZ, x, y0, z / 2, e, y1 - y0, z, T); for (const y of [y0, y1 - e]) F.kutu(DZ, 0, y, z / 2, 2 * X - 2 * e, e, z, T); }
      F.dik("imFriz", -1.85, 1.85, 9.25, 10.15, 0.33);
    });
    // Baştaban, friz, dişli konsollar, saçak
    for (const [y, h, d] of [[8.9, 0.14, 0.24], [9.04, 0.13, 0.28], [9.17, 0.05, 0.34], [9.22, 0.96, 0.31], [10.18, 0.07, 0.38], [10.7, 0.15, 0.72], [10.85, 0.12, 0.77], [10.97, 0.17, 0.84]]) S.silme(M, D, G + y, h, d, T);
    D.forEach((a, i) => { const Q = ofset(D, 0.33), F = yuz(S, Q[i], Q[(i + 1) % N], G), n = 17; for (let k = 0; k < n; k++) { const x = -F.l / 2 + ((k + 0.5) * F.l) / n; F.kutu(DZ, x, 10.42, 0.17, 0.24, 0.27, 0.34, T); F.kutu(DZ, x, 10.33, 0.09, 0.2, 0.1, 0.18, T); } F.kutu(DZ, 0, 10.25, 0.02, F.l, 0.45, 0.05, renk("#d6d3cb")); });
    S.b("kursun").duz(ofset(D, 0.86), [ofset(D, -1.6)], G + 11.15, KU);
  }
  function ust() {
    const Q = ofset(D, -0.24); Q.forEach((a, i) => { const b = Q[(i + 1) % N]; cepheYap(S, M, a, b, G + 11.1, 1.0, [], { r: BM, kalin: 0.6, cam: false }); }); S.silme(M, Q, G + 12.03, 0.12, 0.08, T); S.silme(M, Q, G + 12.15, 0.08, 0.14, T);
    S.b("kursun").duz(ofset(Q, 0.12), [cokgenP(C, 7.62, 48, 0)], G + 12.24, KU);
    // Kurşun kubbe: düşey kenetli levhalar ve yatay ekler
    const R = 7.75, HK = 5.85, yb = G + 12.12, K = 14, n = 48, nk = (i, k, e = 0) => { const t = (i / n) * 6.283185, f = (k / K) * 1.5707; return [(R + e) * Math.cos(f) * Math.cos(t), (R + e) * Math.cos(f) * Math.sin(t), yb + (HK + e) * Math.sin(f)]; }; S.torna("kursun", C, [[R + 0.22, yb + 0.1], [R + 0.22, yb + 0.26], [R + 0.02, yb + 0.34]], 64, KU);
    S.kubbe(C, yb, R, HK, 64); for (let i = 0; i < n; i++) for (let k = 0; k < K - 1; k++) cubuk(S, "kursun", nk(i, k, 0.015), nk(i, k + 1, 0.015), 0.026, KU, 4); for (let k = 1; k < K - 1; k++) for (let i = 0; i < n; i++) { const m = k + (i % 2 ? 0.5 : 0); cubuk(S, "kursun", nk(i, m, 0.008), nk(i + 1, m, 0.008), 0.014, KU, 4); }
    // Işınlı altın alem: kaide, demet, ortası boş oval güneş
    const y = yb + HK, A = "imAltin"; S.torna(A, C, [[0.5, y - 0.12], [0.5, y + 0.06], [0.34, y + 0.14], [0.3, y + 0.22]], 20); for (let i = 0; i < 12; i++) { const t = (i / 12) * 6.283; cubuk(S, A, [0.26 * Math.cos(t), 0.26 * Math.sin(t), y + 0.2], [0.19 * Math.cos(t), 0.19 * Math.sin(t), y + 1.15], 0.035, B, 6); } for (const h of [0.62, 1.12]) S.torna(A, C, [[0.24, y + h], [0.27, y + h + 0.05], [0.24, y + h + 0.1]], 18); S.torna(A, C, [[0.2, y + 1.2], [0.36, y + 1.34], [0.3, y + 1.42], [0.08, y + 1.5]], 18);
    const F = yuz(S, P(0, 1), P(0, -1), y), c = 2.32, e = (r, i, m) => { const t = (i / m) * 6.283185; return [r * 0.82 * Math.cos(t), c + r * Math.sin(t)]; }; F.sek(A, sekilN(Array.from({ length: 28 }, (_, i) => e(0.56, i, 28)), [Array.from({ length: 28 }, (_, i) => e(0.34, 28 - i, 28))]), -0.07, 0.14); for (let i = 0; i < 36; i++) { const r = i % 2 ? 0.76 : 0.88; F.sek(A, sekilN([e(0.54, i - 0.4, 36), e(r, i - 0.12, 36), e(r, i + 0.12, 36), e(0.54, i + 0.4, 36)]), -0.03, 0.06); }
  }
  // Dikdörtgen pencereli kesme taş kanatlar
  function kanat() {
    const H = 5.3, z0 = G + ZR, TS = "imTas", K0 = renk("#efe6da"); temel(S, TS, kol, z0, K0); const pen = (l, n) => Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) * l) / n, w: 1.25, y: 1.75, h: 2.35, t: "duz", c: null, iz: "yok" }));
    KOL.forEach((p, i) => { const q = KOL[(i + 1) % KOL.length], a = P(...p), b = P(...q); if (i === KOL.length - 1) return; const yer = yuz(S, a, b, z0), F = yer.at(0, 1), m = yer.at(0, 0), ic = ab(...F), dista = (() => { let c = false; const K = KOL; for (let s = 0, t = K.length - 1; s < K.length; t = s++) if (K[s][1] > ic[1] !== K[t][1] > ic[1] && ic[0] < ((K[t][0] - K[s][0]) * (ic[1] - K[s][1])) / (K[t][1] - K[s][1]) + K[s][0]) c = !c; return !c; })(); const [A, E] = dista ? [a, b] : [b, a], Y = yuz(S, A, E, z0), l = Y.l, kapi = i === 5, n = l > 9 ? 4 : l > 7 ? 3 : l > 5 ? 1 : 1, L = kapi ? [{ x: l / 2, w: 1.7, y: KUR - ZR, h: 2.75, t: "duz", c: null, iz: "yok" }] : pen(l, n);
      cepheYap(S, TS, A, E, z0, H, L, { r: BM, kalin: 0.55, cam: false }); for (const w of L) { const x = w.x - l / 2, g = 0.16; for (const [e, z, r] of [[g, 0.06, K0], [g + 0.09, 0.03, K0]]) { for (const s of [-1, 1]) Y.kutu(TS, x + s * (w.w / 2 + e / 2), w.y, z / 2, e, w.h, z, r); Y.kutu(TS, x, w.y + w.h, z / 2, w.w + 2 * e, e, z, r); } if (kapi) { for (const s of [-1, 1]) { const m2 = Y.at(x + s * (w.w / 2 - 0.04), -1.0); S.kutu("imKepenk", m2, Y.n, z0 + w.y, 0.85, 0.06, w.h, B); S.kutu("demir", Y.at(x + s * 1.75, 0.2), Y.n, z0 + 3.35, 0.4, 0.05, 0.05, renk("#1b2222")); S.torna("fener", Y.at(x + s * 1.75, 0.4), [[0.07, z0 + 2.85], [0.13, z0 + 3.2], [0.11, z0 + 3.23]], 6); S.torna("demir", Y.at(x + s * 1.75, 0.4), [[0.15, z0 + 3.22], [0.02, z0 + 3.4]], 6, renk("#1b2222")); } Y.kutu("imPirinc", x + 1.75, 2.0, 0.02, 0.62, 0.42, 0.03); continue; }
        Y.kutu(TS, x, w.y - 0.16, 0.08, w.w + 0.55, 0.16, 0.2, K0); Y.dik("imIzgara2", x - w.w / 2, x + w.w / 2, w.y, w.y + w.h, -0.08, [0, 0, 1, 0.8]); Y.dik("imKepenk", x - w.w / 2, x + w.w / 2, w.y, w.y + w.h, -0.4); Y.kutu("imDuz", x, w.y, -0.36, 0.07, w.h, 0.05, renk("#8a7a68")); }
      for (const s of [-1, 1]) Y.kutu(TS, s * (l / 2 - 0.28), 0.9, 0.05, 0.56, H - 1.2, 0.1, K0); });
    for (const [y, h, d] of [[0, 0.75, 0.16], [0.75, 0.1, 0.22], [4.45, 0.1, 0.07], [4.62, 0.16, 0.13], [4.78, 0.16, 0.24], [4.94, 0.18, 0.4], [5.12, 0.12, 0.52]]) S.silme(TS, kol, z0 + y, h, d, K0); S.silme("kursun", kol, z0 + 5.24, 0.08, 0.56, KU);
    // Alçak kurşun örtü
    const y = z0 + 5.32, kur = (L, s) => { const p = L.map((q) => P(...q)); S.b("kursun").dort([...p[0], y + s[0]], [...p[1], y + s[1]], [...p[2], y + s[2]], [...p[3], y + s[3]], [0, 0, 3, 0, 3, 2, 0, 2], KU); }; for (const [a0, a1, b0, b1] of [[9.4, 26.56, -3.76, 4.76]]) { kur([[a0, b0], [a1, b0], [a1 - 1, 0.5], [a0, 0.5]], [0, 0, 0.85, 0.85]); kur([[a1, b1], [a0, b1], [a0, 0.5], [a1 - 1, 0.5]], [0, 0, 0.85, 0.85]); kur([[a1, b0], [a1, b1], [a1 - 1, 0.5], [a1 - 1, 0.5]], [0, 0, 0.85, 0.85]); } for (const [b0, b1] of [[-14.16, 0], [14.76, 0]]) { const s = Math.sign(b0); kur([[14.64, b0], [14.64, b1], [18.9, b1], [18.9, b0 - s * 2.5]], [0, 0, 0.7, 0.7]); kur([[23.16, b0], [23.16, b1], [18.9, b1], [18.9, b0 - s * 2.5]], [0, 0, 0.7, 0.7]); kur([[14.64, b0], [23.16, b0], [18.9, b0 - s * 2.5], [18.9, b0 - s * 2.5]], [0, 0, 0.7, 0.7]); }
    // Kapı basamakları
    for (let k = 0; k < 6; k++) S.kutu(M, P(26.2 + (5 - k) * 0.32 + 0.4, 0.5), v, z0 - 0.3, 3.2, 0.9, 0.3 + (KUR - ZR) * ((k + 1) / 6) - (k === 5 ? 0.01 : 0), T);
  }
  return o;
}
