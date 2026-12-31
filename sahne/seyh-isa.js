// ŞEYH ÎSÂ VE ŞEYH İLYAS ÇELEBİ TÜRBELERİ (Akhisar): kiremit sundurmalı alçak beyaz türbe, metal kubbe, bitişiğinde eski mescit (Kur'an kursu), önünde kırık mermer döşeli avlu.



// Dayanak: OpenStreetMap'teki türbe binası, Koray'ın Commons'taki iki dış ve bir iç fotoğrafı (CC BY-SA 4.0). Ölçüler kapı boylarından.



// Cephenin batıya baktığı, fotoğraftaki gölgelerden (güneş sağdan ve yüksekten) ve sandukanın başının girişe dönük oluşundan çıkarıldı. Arka cepheler ve plan derinliği kestirmedir.



// Yerel eksen P(a, b): a cephe boyunca soldan sağa (kuzeyden güneye), b içeriye doğru (doğu); (0, 0) cephenin sol köşesi.



import { icIsik } from "./bulut-k-isik.js";
import { rasgele } from "./dokular.js";
import { izTakim, yelpaze } from "./bulut-k-iz.js";
import { ccw } from "./yapi.js";



import { siMalzeme } from "./seyh-isa-doku.js";



import { siIc, siCanli } from "./seyh-isa-ic.js";



import { cevre, duz, oval } from "./mihrisah-ortak.js";



import { P2, UV, kar, kasa, cubuk, ag, kursunKubbe, renk, B } from "./barok-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";







export const EN = 12.9, SG = 7.7, SB = -1.65, DB = 8.4, OD = { a0: 4.98, a1: 7.55, b0: 0.28, b1: 5.98, h: 2.55 }, IKP = { a0: 6.07, a1: 6.97, h: 2.28 }, F0 = 0.1;



const TUM = [0, 0, 1, 1];



const SV = renk("#f1efec"), AH = renk("#8d4825"), AHK = renk("#5b2814"), OL = renk("#5d1f1f"), TS = renk("#cfc8bb");







export function seyhIsa(S, odak) {



  const kay = S.t?.kay || [-0.5, 8.7], C = [20.3 - 0.5 - kay[0], -12.6 + 8.7 - kay[1]], e = [0.083, -0.99655], f = [0.99655, 0.083];



  const P = (a, b) => [C[0] + a * e[0] + b * f[0], C[1] + a * e[1] + b * f[1]], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * f[0] + Y * f[1]]; }, Z = S.ham(...P(6, -3)), Q = (a, b, h) => [...P(a, b), Z + h]; let kat = Z;



  const dk = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]);



  const o = {



    P, ab, Q, Z, e, f, T: P, merkez: P(5, 1), yari: 5, on: [-f[0], -f[1]], tepe: 6.4, vakit: "ogle", insanOto: 0, duz: [16, 30], get cep() { return !!S.cep; }, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: P(6.26, 2.2),



    bakis: { u: [-f[0] + 0.12 * e[0], -f[1] + 0.12 * e[1]], e: 0.07, d: 16.5 }, yuru: [...P(5.4, -8.5), ...P(5.4, -3.2)], dolu: [dk(0, SG, 0, DB), dk(SG, EN, SB, DB)], alan: [["kaldirimZ", dk(-1.5, 14.5, -13, 0)], ["mezarlik", dk(-4.6, -0.6, -0.5, 7.5)]], agac: [["servi", ...P(-1.9, 3.4), 1.45], ["servi", ...P(-3.6, 6.2), 1.1]], engeller: [], icMalzeme: () => siMalzeme(S.cep), icCanli: (K, sahne) => { const n = K.children.length, q = o.P ? o.P(6.26, 2) : P(6.26, 2); return icIsik(siCanli(o, S, K, sahne), K, n, siMalzeme(S.cep), { orta: [q[0], 0, -q[1]], guc: 1, taban: 0.1, noktaRenk: "#fdeee2", spot: 0.75, nokta: 0.5, ortam: 0.6, ton: { icSiLambri: [0.5, 0.42, 0.42], icSiHali: [0.8, 0.74, 0.78], icSiBayrak: [1.1, 0.75, 0.75], icSiSaten: [0.8, 0.85, 0.8], icSiSiva: [0.88, 0.86, 0.86] } }); }



  };



  o.sil = (b) => { const [x, y] = ab(...b.m); return /türbe/i.test(b.ad || "") || (x > -1.6 && x < EN + 1 && y > -10 && y < DB + 2); };



  o.yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -5 - a, a - 14), Math.max(0, -13 - b, b - 10)), t = Math.min(1, d / 14); return Z + (h - Z) * t * t * (3 - 2 * t); };



  o.serbest = (x, y) => {



    const [a, b] = ab(x, y); kat = Z; if (a > OD.a0 + 0.25 && a < OD.a1 - 0.25 && b > 0 && b < OD.b1 - 0.2) { kat = Z + F0; if (b < 0.35) return a > IKP.a0 + 0.2 && a < IKP.a1 - 0.2; return !(a > 5.4 && a < 7.15 && b > 2.5); }



    if (a > -0.3 && a < EN + 0.3 && b > SB - 0.1 && b < DB + 0.3) { if (a > SG - 0.25 || b > -0.25) return false; kat = Z + F0; return ![0, 2.35, 4.95, 7.5].some((q) => Math.hypot(a - q, b + 1.6) < 0.32) && !(a > 2.2 && a < 6.1 && b > -0.75); } if (a > EN && a < 14.8 && b > SB - 0.6 && b < SB + 0.3) return false; if (a < 0 && a > -5 && b > -0.8 && b < 0.2) return false; return undefined;



  };



  const son = [{ yol: [Q(6.4, -4.6, 1.72), Q(6.52, -1.7, 1.75), Q(6.52, 0.2, 1.72), Q(6.5, 0.9, 1.72)], bak: Q(6.2, 3.6, 0.95), ad: "Şeyh İlyas Çelebi’nin kabri", yazi: "Babasının halefi olan İlyas Çelebi, İbn Îsâ diye de bilinir. Yeşil örtülü sandukanın başında yeşil kadife üstüne sarılmış beyaz sarık durur. Burada ayakta, sessizce Fâtiha okunur." }, { yol: [Q(6.95, 1.75, 1.7)], bak: Q(6.3, 3.4, 0.75), ad: "Demir korkuluk", yazi: "Yeşil boyalı korkuluğun arasını altın renkli kıvrımlar doldurur. Öndeki alçak silindir taşın üstüne Yâsîn cüzleri bırakılmıştır." }];



  const bas = { yol: [Q(4.4, -14.5, 1.75), Q(5.6, -11, 1.75)], bak: Q(5.6, 0, 2.5), ad: "Türbelerin avlusu", yazi: "Akhisar’ın Şeyh Îsâ mahallesinde, caminin yanındaki avludayız. Kiremit sundurmanın altında baba ile oğulun türbeleri yan yanadır; sağdaki iki katlı bölüm eski mescittir." };



  const isa = [{ yol: [Q(2.6, -7, 1.72), Q(1.4, -4.4, 1.72)], bak: Q(1.8, 0, 1.6), ad: "Şeyh Îsâ Türbesi", yazi: "Kemerli küçük kapı Şeyh Mecdüddin Îsâ’nın türbesine açılır. Bayramiyye yolunun şeyhlerindendi; ömrünün çoğunu Akhisar’da geçirdi ve 1530-31’de vefat etti." }, { yol: [Q(1.6, -2.9, 1.7), Q(1.8, -2.4, 1.7)], bak: Q(1.45, 0, 1.4), ad: "Kapıda", yazi: "Türbenin içini gösteren güvenilir bir fotoğraf bulunmadığından ziyaret kapıda tamamlanır. Talebelerine ilimle birlikte bir zanaat öğrenmelerini öğütlerdi. Burada Fâtiha okunur." }];



  const mes = { yol: [Q(6.6, -5.4, 1.72), Q(9.2, -7.2, 1.75)], bak: Q(10.2, SB, 2.3), ad: "Eski mescit", yazi: "Kapının sağındaki küçük levhada “Eski Mescid” ve 1432 tarihi yazılıdır. Yapı bugün Şeyh Îsâ Camii Kur’an kursu olarak kullanılır." };



  o.ziyaret = () => [bas, ...isa, mes, ...son]; o.ziyaretler = { bas, isa, son, mes };



  o.insan = () => [[...P(0.5, -1.0), Z + F0, P(1.27, 0.4), "dua", "amca"], [...P(13.7, -3.4), Z, P(6.5, 0), "bagli", "ceketli", 1], [...P(13.2, -5.6), Z, P(8, 0), "bagli", "hanim", 1]];



  o.yap = () => { duvarlar(); cephe(); sundurma(); catilar(); kubbe(); avlu(); if (o.oda !== "yok") siIc(S, o); }; if (odak) Object.assign(o, odak(o)); 
  // Avlunun soluna sarkan koyu yapraklı ağaç ve gölgesi
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 601); agacKoy(S, [["cinar", P(-3.4, -4.2), 0.95, "ihlamur"]]); A2.yaprak(P, 200, (q) => [-1 + q() * 14, -11 + q() * 9], ["#8a8a58", "#a59a6c"], { boy: 0.05 }); }; }
  return o;







  /* ================= Duvarlar ================= */



  function duvarlar() {



    const W = "siSiva", yz = (p, q) => duz(S, P(...p), P(...q), Z); { const F = yz([0, 0], [SG, 0]), k = -SG / 2, ky = { x: k + 1.27, w: 0.82, y: F0, h: 2.02, dik: 0.41, p: 2 }, pn = { x: k + 3.26, w: 0.76, y: 0.62, h: 1.24, dik: 0.001, p: 40 }, gs = { x: k + 5.5, w: 1.06, y: 0.56, h: 1.8, dik: 0.001, p: 40 }, kp = { x: k + 6.52, w: 0.9, y: F0, h: 2.26, dik: 0.001, p: 40 }; F.duvar(W, -0.4, 3.5, [ky, pn, gs, kp], SV); F.duvar(W, 3.5, 4.05, [], SV, { x1: k + 5 }); F.duvar(W, 3.5, 4.95, [{ x: k + 6.06, w: 1.6, y: 3.5001, h: 0.94, dik: 0.001, p: 40 }], SV, { x0: k + 5 }); for (const q of [ky, pn, gs, kp]) F.icYan(W, q, 0, -0.26, kar(SV, 0.92)); o.F0 = F; o.kap = { ky, pn, gs, kp }; }



    yz([0, DB], [0, 0]).duvar(W, -0.4, 4.05, [], SV); yz([EN, DB], [0, DB]).duvar(W, -0.4, 4.05, [], SV); yz([EN, DB], [5, DB]).duvar(W, 4.05, 4.95, [], SV); yz([5, DB], [5, 0]).duvar(W, 4.0, 4.95, [], SV); yz([SG, 0], [SG, SB]).duvar(W, -0.4, 4.95, [], SV); { const F = yz([SG, SB], [EN, SB]), k = -F.l / 2, kp = { x: k + 1.22, w: 1.5, y: 0.14, h: 2.22, dik: 0.001, p: 40 }, pn = { x: k + 3.86, w: 0.94, y: 1.62, h: 1.82, dik: 0.001, p: 40 }; F.duvar(W, -0.4, 4.95, [kp, pn], SV); for (const q of [kp, pn]) F.icYan(W, q, 0, -0.2, kar(SV, 0.92)); F.kut("blTas", k, F.l / 2, -0.3, 0.1, 0, 0.05, TS); o.F1 = F; o.kap1 = { kp, pn }; } { const F = yz([EN, SB], [EN, DB]), q = { x: 0, w: 1, y: 1.6, h: 1.6, dik: 0.001, p: 40 }; F.duvar(W, -0.4, 4.95, [q], SV); F.icYan(W, q, 0, -0.2, SV); F.dolgu("blCam", q, -0.2); lokma(F, q, 0.02); }



  }



  // Lokmalı pencere demiri: düğümlü kare ağ



  function lokma(F, q, z, nx = 5, renkL = renk("#17191a")) { const d = q.w / nx, ny = Math.round(q.h / d); for (let i = 0; i <= nx; i++) F.boru("siDemir", [[q.x - q.w / 2 + i * d, q.y], [q.x - q.w / 2 + i * d, q.y + q.h]], z, 0.011, renkL, false, 5); for (let j = 0; j <= ny; j++) F.boru("siDemir", [[q.x - q.w / 2, q.y + (j * q.h) / ny], [q.x + q.w / 2, q.y + (j * q.h) / ny]], z, 0.011, renkL, false, 5); for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) { const x = q.x - q.w / 2 + i * d, y = q.y + (j * q.h) / ny; F.kut("siDemir", x - 0.021, x + 0.021, y - 0.021, y + 0.021, z - 0.02, z + 0.024, renk("#cdc08c")); } }



  function kanat(F0_, q, z, r, gx, gy) { const w = q.w, A = "siAhsap", F = { kut: (ad, x0, x1, y0, y1, z0, z1, c) => { F0_.kut(ad, x0, x1, y0, y1, z0, z1, c); F0_.ser(ad, [x0, x1], () => y0, () => y1, z0, c); } }; for (const x of [q.x - w / 2 + 0.035, q.x + w / 2 - 0.035]) F.kut(A, x - 0.035, x + 0.035, q.y, q.y + q.h, z - 0.03, z + 0.04, r); for (const y of [q.y + 0.035, q.y + q.h - 0.035]) F.kut(A, q.x - w / 2, q.x + w / 2, y - 0.035, y + 0.035, z - 0.03, z + 0.04, r); for (const x of gx) F.kut(A, q.x + x - 0.03, q.x + x + 0.03, q.y, q.y + q.h, z - 0.02, z + 0.035, r); for (const y of gy) F.kut(A, q.x - w / 2, q.x + w / 2, q.y + y - 0.025, q.y + y + 0.025, z - 0.02, z + 0.035, r); }







  function cephe() {
    // Sıva: dipte yağmur sıçraması, kılcal çatlak, saçak altında su izi; mermer süpürgelik ve gölge çizgisi
    { const z = rasgele(6011), cp = !!S.cep, iz = izTakim({ pano: yelpaze(S), r: z, cep: cp }), kr = (k) => kar(SV, k); for (const [F, l, H, atla, sag] of [[o.F0, SG, 2.55, [[0.8, 1.75], [2.8, 3.72], [4.9, 7.05]], 0], [o.F1, o.F1.l, 4.75, [[0.4, 2.05], [3.3, 4.4]], 1]]) { const k = -l / 2, N = (u, h, q) => F.V(u, h, q), bos = (u) => atla.some(([a, b]) => u > a && u < b); for (let i = 0; i < (cp ? 16 : 60); i++) { const u = 0.08 + z() * (l - 0.16), w = 0.012 + z() ** 2 * 0.1; if (bos(u - w) || bos(u + w) || bos(u)) continue; iz.leke("siSiva", N, k + u, 0.14 + z() ** 2 * 0.36, w, w * (0.3 + z() * 0.5), 0.003, kar([1, 0.95, 0.88], 0.6 + z() * 0.26)); }
        for (let i = 0; i < (cp ? 4 : 12); i++) { const u = 0.1 + z() * (l - 0.2); if (!sag && bos(u)) continue; iz.akinti("siSiva", N, k + u, H, 0.006 + z() * 0.014, 0.15 + z() * 0.6, 0.0032, kr(0.76 + z() * 0.1)); } for (let i = 0; i < (cp ? 2 : 7); i++) { let u = 0.3 + z() * (l - 0.6), h = 0.7 + z() * (H - 1.1); if (bos(u)) continue; const L = [[k + u, h]]; for (let j = 0; j < 5; j++) L.push([k + (u += (z() - 0.5) * 0.09), (h -= 0.05 + z() * 0.09)]); F.boru("siSiva", L, 0.001, 0.0022, kr(0.62), false, 3); } let p = 0; for (const [a, b] of [...atla.filter(([a]) => !(a > 2.5 && a < 3.5)), [l, l]]) { if (a - p > 0.1) { F.kut("blTas", k + p, k + a, -0.05, 0.13, 0, 0.022, TS); F.kut("siSiva", k + p, k + a, 0.13, 0.137, 0, 0.0245, kr(0.45)); } p = b; } }
      // Kapı ve pencerelerin ahşap pervazı, denizlik altı gölgesi
      const E = o.F1, k1 = -E.l / 2, D = o.kap1, pv = (q, w, c, alt) => { for (const s of [-1, 1]) { E.kut("siAhsap", q.x + s * (q.w / 2 + w / 2) - w / 2, q.x + s * (q.w / 2 + w / 2) + w / 2, q.y, q.y + q.h + w, 0, 0.028, c); E.kut("siAhsap", q.x + s * (q.w / 2 + w) - 0.005, q.x + s * (q.w / 2 + w) + 0.005, q.y, q.y + q.h + w, 0, 0.004, kr(0.45)); } E.kut("siAhsap", q.x - q.w / 2, q.x + q.w / 2, q.y + q.h, q.y + q.h + w, 0, 0.028, c); if (alt) E.kut("siSiva", q.x - 0.56, q.x + 0.56, q.y - 0.112, q.y - 0.1, 0, 0.03, kr(0.4)); }; pv(D.kp, 0.075, renk("#6f3118")); pv(D.pn, 0.06, AH, 1); void k1; }



    const F = o.F0, k = -SG / 2, { ky, pn, gs, kp } = o.kap, G = "siDemir", YS = renk("#17322c");



    // Şeyh Îsâ kapısı: dışa açık yeşil demir kanat, camlı ahşap iç kapı, karanlık içerisi



    F.dolgu("blGolge", ky, -1.15, renk("#3a3430")); F.icYan("siSiva", ky, -0.26, -1.15, renk("#6d655c")); F.cerc(G, cevre(ky, 16), [[-0.05, -0.05], [-0.05, 0.01], [0, 0.01]], YS); F.kut(G, ky.x - 0.41, ky.x + 0.41, 1.68, 1.73, -0.05, 0.01, YS); for (let i = 1; i < 5; i++) { const t = (i / 5) * Math.PI; F.boru(G, [[ky.x, 1.72], [ky.x + 0.4 * Math.cos(t), 1.72 + 0.4 * Math.sin(t)]], -0.03, 0.01, YS, false, 4); } { const x = ky.x - 0.42, V = (d, h, t) => F.V(x - 0.12 * d - t, h, 0.03 + d * 0.62); for (const t of [0, 0.04]) S.b(G).dort(V(0, 0.13, t), V(1, 0.13, t), V(1, 1.68, t), V(0, 1.68, t), UV, YS); S.b(G).dort(V(1, 0.13, 0), V(1, 0.13, 0.04), V(1, 1.68, 0.04), V(1, 1.68, 0), UV, YS); for (const h of [0.45, 1.25]) for (const t of [-0.012, 0.052]) { const p = V(0.5, h, t); for (let i = 0; i < 12; i++) { const a = (i / 12) * P2, b = ((i + 1) / 12) * P2, w = (u) => V(0.5 + 0.14 * Math.cos(u), h + 0.09 * Math.sin(u), t); S.b("icSiYaldiz").dort(p, w(a), w(b), p, UV, B); } } }



    { const z = -0.24; for (const [a, b] of [[-0.41, -0.31], [-0.06, 0.02]]) F.kut("siAhsap", ky.x + a, ky.x + b, 0.12, 1.68, z - 0.04, z, AH); for (const h of [0.12, 0.55, 1.05, 1.6]) F.kut("siAhsap", ky.x - 0.41, ky.x + 0.02, h, h + 0.08, z - 0.04, z, AH); F.ser("camSi", [ky.x - 0.38, ky.x], () => 0.15, () => 1.66, z - 0.02, renk("#b99a5b")); F.kut("blTas", ky.x - 0.48, ky.x + 0.48, -0.1, F0 + 0.03, -0.26, 0.12, TS); }



    // Levhalar



    for (const [x, m, n] of [[2.26, 1, 1], [4.46, 2, 1]]) { const X = k + x; F.kut("siAhsap", X - 0.4, X + 0.4, 0.75, 2.12, 0, 0.04, renk("#1b1e20")); F.kut("siAhsap", X - 0.28, X + 0.28, 2.12, 2.5, 0, 0.04, renk("#1b1e20")); F.levha(`siMetin${m}`, X - 0.35, X + 0.35, 0.8, 2.07, 0.046, TUM); F.levha(`siAd${m}`, X - 0.25, X + 0.25, 2.15, 2.47, 0.046, TUM); void n; }



    F.dolgu("blGolge", pn, -0.24, renk("#50483f")); kanat(F, pn, -0.14, AHK, [0], [0.42, 0.84]); lokma(F, pn, -0.02, 6);



    // İlyas Çelebi: camlı doğrama ile açık kapı



    { const z = -0.08, r = AH, A = "siAhsap"; F.ser("camSi", [gs.x - 0.5, gs.x + 0.5], () => gs.y, () => gs.y + gs.h, z, B); F.ser("camSi", [kp.x - 0.42, kp.x + 0.42], () => 2.02, () => 2.34, z, B); kanat(F, gs, z, r, [0], [1.42]); for (const s of [-1, 1]) { const q = { x: gs.x + s * 0.256, w: 0.45, y: gs.y + 0.07, h: 1.32 }; kanat(F, q, z + 0.02, kar(r, 1.1), [], [0.68]); } F.kut("blTas", gs.x - 0.55, gs.x + 0.55, gs.y - 0.05, gs.y + 0.01, -0.2, 0.05, TS); for (const x of [kp.x - 0.42, kp.x + 0.42]) F.kut(A, x - 0.035, x + 0.035, F0, 2.36, z - 0.04, z + 0.05, r); for (const y of [2.0, 2.33]) F.kut(A, kp.x - 0.45, kp.x + 0.45, y - 0.035, y + 0.035, z - 0.04, z + 0.05, r); F.kut("blTas", kp.x - 0.45, kp.x + 0.45, -0.1, F0 + 0.02, -0.26, 0.08, TS); }



    // Üst kat penceresi, perdeli



    { const q = { x: k + 6.06, w: 1.6, y: 3.5, h: 0.94, dik: 0.001, p: 40 }; F.icYan("siSiva", q, 0, -0.14, SV); ag(S.b("icSiKadife"), (i, j) => F.V(q.x - 0.78 + (i / 60) * 1.56, 3.52 + j * 0.9, -0.13 + 0.018 * Math.sin(i * 1.3)), 60, 1, (i) => kar(renk("#8c8579"), 0.8 + 0.25 * Math.sin(i * 1.3 + 1))); F.ser("camSi", [q.x - 0.78, q.x + 0.78], () => 3.52, () => 4.42, -0.07, B); kanat(F, q, -0.06, AH, [-0.29, 0.29], []); }



    // Banklar: üç çıta oturma, iki çıta arkalık, yeşil demir ayak



    for (const x of [2.9, 4.95]) { const X = k + x, W = 1.8, c = renk("#7d5a3e"), YD = renk("#1d7a3c"); for (const [z, y] of [[0.2, 0.36], [0.33, 0.36], [0.46, 0.36]]) F.kut("siAhsap", X - W / 2, X + W / 2, F0 + y, F0 + y + 0.04, z, z + 0.11, c); for (const y of [0.46, 0.61]) F.kut("siAhsap", X - W / 2, X + W / 2, F0 + y, F0 + y + 0.12, 0.1, 0.14, c); for (const s of [-1, 1]) { const q = X + s * (W / 2 - 0.12); cubuk(S, G, F.V(q, F0, 0.12), F.V(q, F0 + 0.73, 0.08), 0.025, YD, 6); cubuk(S, G, F.V(q, F0, 0.52), F.V(q, F0 + 0.36, 0.5), 0.025, YD, 6); cubuk(S, G, F.V(q, F0 + 0.34, 0.1), F.V(q, F0 + 0.34, 0.56), 0.025, YD, 6); cubuk(S, G, F.V(q, F0 + 0.36, 0.52), F.V(q, F0 + 0.56, 0.5), 0.02, YD, 6); cubuk(S, G, F.V(q, F0 + 0.56, 0.5), F.V(q, F0 + 0.56, 0.1), 0.022, YD, 6); } }



    /* Mescit cephesi: tablalı çift kanat, tabela, mermer levha, lokmalı pencere */



    const E = o.F1, k1 = -E.l / 2, D = o.kap1, zz = -0.13; { const q = D.kp, r = renk("#873c1d"); E.dolgu("siAhsap", q, zz, r); { for (let j = 0; j < 4; j++) for (const [x, u] of [[q.x, -0.51], [q.x, -0.06], [q.x, 0.47]]) { const y = q.y + 0.12 + j * 0.52, h = j === 3 ? 0.4 : 0.42; E.kut("siAhsap", x + u - 0.19, x + u + 0.19, y, y + h, zz, zz + 0.028, kar(r, 1.12)); E.kut("siAhsap", x + u - 0.14, x + u + 0.14, y + 0.05, y + h - 0.05, zz + 0.02, zz + 0.042, kar(r, 1.2)); } } E.kut("siAhsap", q.x + 0.18, q.x + 0.235, q.y, q.y + q.h, zz, zz + 0.05, AHK); for (const s of [-1, 1]) E.kut("siAhsap", q.x + s * 0.8 - 0.06, q.x + s * 0.8 + 0.06, 0.12, 2.42, -0.14, 0.03, kar(r, 0.9)); E.kut("siAhsap", q.x - 0.86, q.x + 0.86, 2.33, 2.44, -0.14, 0.03, kar(r, 0.9)); E.kut("blAltin", q.x + 0.12, q.x + 0.165, 1.02, 1.34, zz + 0.04, zz + 0.06, B); cubuk(S, "blAltin", E.V(q.x + 0.14, 1.2, zz + 0.1), E.V(q.x + 0.03, 1.2, zz + 0.1), 0.012, B, 6); E.kut("blTas", q.x - 0.9, q.x + 0.9, -0.2, 0.14, -0.2, 0.28, renk("#dcdad3")); }



    { const q = D.pn; E.dolgu("blCam", q, -0.19, renk("#7b868a")); kanat(E, q, -0.12, AH, [0], [0.62, 1.2]); lokma(E, q, 0.0, 6); E.kut("blTas", q.x - 0.56, q.x + 0.56, q.y - 0.1, q.y, -0.18, 0.1, renk("#e4e1da")); }



    E.kut("siAhsap", k1 + 2.2, k1 + 3.05, 1.88, 2.3, 0, 0.018, SV); E.levha("siKurs", k1 + 2.2, k1 + 3.05, 1.88, 2.3, 0.022, TUM); E.kut("blTas", k1 + 2.5, k1 + 2.94, 2.36, 2.56, 0, 0.022, SV); E.levha("siMescid", k1 + 2.5, k1 + 2.94, 2.36, 2.56, 0.026, TUM);



  }







  /* ================= Alaturka kiremit =================



     V(x, v): saçak boyunca x, yamaç yukarı v metre → nokta; son(x): o sütunda yamacın boyu */



  function kiremit(V, x0, x1, son, kal = 1) {



    const cep = !!S.cep, ad = 0.2, n = Math.round((x1 - x0) / ad), w = (x1 - x0) / n, ks = cep ? 4 : 8, sr = 0.34, Y = S.b("siKiremit"), RK = ["#bd6b47", "#c87a53", "#ad5f44", "#cf8c68", "#b77354", "#9c5a43", "#c08669", "#86604f"].map(renk), kp = (i, j, s) => { const t = Math.sin(i * 127.1 + j * 311.7 + s * 74.7 + x0 * 13) * 43758.5453; return t - Math.floor(t); };



    for (let i = 0; i < n; i++) for (const s of [0, 1]) { const xm = x0 + (i + (s ? 0 : 0.5)) * w; if (s && i === 0) continue; const L = Math.max(0, son(xm)); if (L < 0.06) continue; const m = Math.max(1, Math.ceil(L / sr)); for (let j = 0; j < m; j++) { const v0 = j * sr - (j ? 0.05 : 0.04), v1 = Math.min(L, (j + 1) * sr), c = kar(RK[(kp(i, j, s) * RK.length) | 0], (0.85 + 0.3 * kp(j, i, s)) * (s ? 1 : 0.62)), k = cep && !s ? 2 : ks; if (v1 - v0 < 0.03) continue;



      ag(Y, (a, b) => { const t = (a / k) * Math.PI, r = w * (s ? 0.43 - 0.06 * b : 0.45), z = (s ? 0.045 + 0.075 * Math.sin(t) - 0.012 * b : 0.05 - 0.05 * Math.sin(t) - 0.01 * b) + (b ? 0 : 0.024) * kal; const p = V(xm - r * Math.cos(t), b ? v1 : v0); return [p[0], p[1], p[2] + z]; }, k, 1, (a) => kar(c, s ? 0.8 + 0.25 * Math.sin((a / k) * Math.PI) : 0.8), (a, b) => [a / k, b]);



      if (!cep && s && j < 1) ag(Y, (a, b) => { const t = (a / k) * Math.PI, r = w * 0.43 * (1 - 0.18 * b), p = V(xm - r * Math.cos(t), v0); return [p[0], p[1], p[2] + 0.069 + 0.075 * (1 - 0.2 * b) * Math.sin(t) - 0.0 * b - (b ? 0.015 : 0)]; }, k, 1, kar(c, 0.7)); } }



    // Alttaki kaplama tahtası (gölge geçirmez)



    const X = Array.from({ length: 25 }, (_, i) => x0 + ((x1 - x0) * i) / 24); ag(S.b("siAhsap"), (i, j) => { const p = V(X[i], j ? Math.max(0, son(X[i])) : 0.02); return [p[0], p[1], p[2] - 0.02]; }, 24, 1, AHK);



  }



  function mahya(p, q, r = 0.095) { const L = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]), n = Math.max(1, Math.round(L / 0.36)); for (let i = 0; i < n; i++) { const w = (t) => p.map((a, k) => a + (q[k] - a) * t); const a = w(i / n), b = w((i + 1.08) / n); a[2] += 0.02; cubuk(S, "siKiremit", a, b, r, kar(renk(i % 3 ? "#bd6d49" : "#a9573a"), 0.9 + 0.2 * ((i * 0.37) % 1)), 8); } cubuk(S, "siSiva", [p[0], p[1], p[2] - 0.05], [q[0], q[1], q[2] - 0.05], r * 1.35, renk("#b9ada0"), 6); }



  // Dört yana kırma çatı: saçak dikdörtgeni, eğim; gizli kenarlar atlanır



  function kirma(a0, a1, b0, b1, h, eg, { atla = [], sac = 0.62, merGiz = [] } = {}) {



    const W = Math.min(a1 - a0, b1 - b0) / 2, K = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]], c = Math.hypot(1, eg); K.forEach((p, i) => { if (atla.includes(i)) return; const q = K[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-d[1], d[0]], V = (x, v) => Q(p[0] + d[0] * x + (n[0] * v) / c, p[1] + d[1] * x + (n[1] * v) / c, h + (v * eg) / c), sn = (x) => Math.min(W, x, l - x) * c; kiremit(V, 0, l, sn);



      // Saçak altı mertekler ve bordo oluk



      const F = duz(S, P(...p), P(...q), Z); if (!merGiz.includes(i)) { const m = Math.round(l / 0.62); for (let j = 0; j <= m; j++) { const x = -l / 2 + 0.06 + ((l - 0.12) * j) / m; S.b("siAhsap"); const A = F.V(x, h - 0.09, -0.04), G = F.V(x, h - 0.09 + sac * eg, -sac - 0.02); cubuk(S, "siAhsap", A, G, 0.045, AHK, 4); } } F.kut("siMetal", -l / 2 - 0.05, l / 2 + 0.05, h - 0.09, h + 0.035, -0.02, 0.1, OL); }); const R0 = [a0 + W, b0 + W], R1 = a1 - a0 > b1 - b0 ? [a1 - W, b0 + W] : [a0 + W, b1 - W], T = h + W * eg + 0.08; mahya(Q(...R0, T), Q(...R1, T)); const uz = a1 - a0 > b1 - b0; K.forEach((p, i) => { if (atla.includes(i) && atla.includes((i + 3) % 4)) return; const r = uz ? (i === 0 || i === 3 ? R0 : R1) : i < 2 ? R0 : R1; mahya(Q(...p, h + 0.09), Q(...r, T)); });



  }







  function sundurma() {



    const A = "siAhsap", r = renk("#a0532b"), b0 = -1.68, sb = b0 - 0.42, h0 = 2.62, h1 = 3.42, a0 = -0.62, a1 = SG + 0.28; for (const a of [0, 2.35, 4.95, 7.5]) { const c = P(a, b0 + 0.06); S.kutu(A, c, e, Z + 0.3, 0.13, 0.13, 2.25, r); S.torna("blMermer", c, [[0.15, Z], [0.15, Z + 0.1], [0.12, Z + 0.26], [0.1, Z + 0.34], [0.01, Z + 0.34]], 4, SV, 1); }



    const kas = (x0, x1, y0, y1, c0, c1, c) => kasa(S, A, Q, x0, x1, y0, y1, c0, c1, c); kas(a0 + 0.1, a1, b0 - 0.02, b0 + 0.14, h0 - 0.12, h0 + 0.08, r); kas(a0, a1, sb, sb + 0.04, h0 - 0.1, h0 + 0.03, r); { const F = duz(S, P(a0, sb), P(a1, sb), Z), n = Math.round(F.l / 0.42), al = renk("#cfa32c"); for (let i = 0; i < n; i++) { const x = -F.l / 2 + ((i + 0.5) / n) * F.l; ag(S.b(A), (u, j) => { const t = (u / 10) * Math.PI; return F.V(x + 0.17 * j * Math.cos(t), h0 - 0.1 + 0.075 * j * Math.sin(t), 0.006); }, 10, 1, al); } } const eg = (h1 - h0) / (0 - sb), c = Math.hypot(1, eg), son = -sb * c; for (let a = a0 + 0.25; a < a1; a += 0.62) cubuk(S, A, Q(a, sb + 0.05, h0 + 0.0), Q(a, 0, h1 - 0.07), 0.042, AHK, 4); kiremit((x, v) => Q(a0 + x, sb + v / c, h0 + 0.05 + (v * eg) / c), 0, a1 - a0, (x) => (x > SG - a0 ? Math.min(son, (SB - sb) * c + 0.0) : son)); mahya(Q(a0 + 0.05, sb, h0 + 0.12), Q(a0 + 0.05, 0, h1 + 0.1), 0.08); { const F = o.F0; F.kut("siSiva", -SG / 2, SG / 2, h1 + 0.02, h1 + 0.13, 0, 0.09, renk("#b7aea3")); }



    kasa(S, "blMermer", Q, -0.3, SG, b0 - 0.16, b0 - 0.02, -0.2, F0, renk("#e8e4dc")); kasa(S, "blMermer", Q, -0.3, -0.16, b0, 0, -0.2, F0, renk("#e8e4dc")); S.b("siMozaik").dort(Q(-0.2, b0 - 0.05, F0 - 0.01), Q(SG, b0 - 0.05, F0 - 0.01), Q(SG, 0, F0 - 0.01), Q(-0.2, 0, F0 - 0.01), [0, 0, 2.6, 0, 2.6, 0.55, 0, 0.55], B);



    // Mescit kapısının saçağı



    { const x0 = SG + 0.12, x1 = SG + 2.62, s1 = SB - 0.95, q0 = 2.6, q1 = 3.0, g = (q1 - q0) / (SB - s1), k = Math.hypot(1, g); kas(x0, x1, s1, s1 + 0.05, q0 - 0.1, q0 + 0.03, r); kiremit((x, v) => Q(x0 + x, s1 + v / k, q0 + 0.05 + (v * g) / k), 0, x1 - x0, () => 0.95 * k); for (const a of [SG + 0.36, SG + 2.1]) { cubuk(S, A, Q(a, SB - 0.02, 1.95), Q(a, s1 + 0.12, q0 - 0.05), 0.05, r, 4); cubuk(S, A, Q(a, SB, q0 - 0.05), Q(a, s1 + 0.05, q0 - 0.05), 0.045, r, 4); cubuk(S, A, Q(a, SB - 0.03, 1.85), Q(a, SB - 0.03, q0), 0.05, r, 4); } { const F = o.F1; F.kut("siSiva", -F.l / 2 + 0.1, -F.l / 2 + 2.64, q1 + 0.04, q1 + 0.15, 0, 0.08, renk("#c9c1b6")); } }



  }



  function catilar() {



    kirma(5 - 0.62, SG + 1.2, -0.62, DB - 1.2, 4.95, 0.42, { atla: [1], merGiz: [1, 2] }); kirma(SG - 0.62, EN + 0.62, SB - 0.62, DB + 0.6, 5.02, 0.42); for (const [p, q] of [[[SG - 0.13, SB + 0.95, 4.92], [SG - 0.13, SB + 1.15, 4.6]], [[SG - 0.13, SB + 1.15, 4.6], [SG - 0.12, -0.14, 4.42]], [[SG - 0.12, -0.14, 4.42], [SG - 0.12, -0.14, 3.45]]]) cubuk(S, "siMetal", Q(...p), Q(...q), 0.05, OL, 8); kasa(S, "siSiva", Q, 9.6, 10.1, 4.2, 4.6, 5.5, 7.6, renk("#8d8780"));



    // Tuğla kirpi saçak: iki sıra köşeli diş, altta üstte düz sıra



    const T = "siTugla", tr = renk("#d8a08a"); for (const [p, q] of [[[0, 0], [5, 0]], [[0, DB], [0, 0]]]) { const F = duz(S, P(...p), P(...q), Z), l = F.l / 2; F.kut("siSiva", -l - 0.08, l, 3.92, 4.06, -0.2, 0.08, SV); F.kut(T, -l - 0.1, l, 4.06, 4.11, -0.2, 0.12, tr); F.kut(T, -l - 0.2, l, 4.38, 4.44, -0.3, 0.24, tr); F.kut(T, -l, l, 4.1, 4.4, -0.2, 0.03, kar(tr, 0.45)); const n = Math.round(F.l / 0.17); for (const [y, s] of [[4.12, 0], [4.215, 0.5], [4.31, 0]]) for (let i = 0; i < n; i++) { const x = -l + ((i + 0.5 + s) / n) * F.l; if (x > l - 0.05) continue; F.kut(T, x - 0.058, x + 0.058, y, y + 0.068, 0, 0.13 + (y - 4.12) * 0.35, kar(tr, 0.8 + 0.35 * ((i * 0.618) % 1))); } } S.b("blTas").duz(dk(0, 5, 0, DB), null, Z + 4.42, renk("#a9a299"));



  }



  function kubbe() { const c = P(2.9, 3.2), g = renk("#eef0ee"); S.torna("siMetal", c, [[1.95, Z + 4.4], [1.95, Z + 4.55], [1.8, Z + 4.62]], S.cep ? 24 : 48, kar(g, 0.9)); kursunKubbe(S, c, Z + 4.58, 1.86, 1.42, { nk: 16, n: S.cep ? 32 : 64, r: g, kal: 0.022, al: 0 }); S.torna("altin", c, [[0.13, Z + 5.96], [0.07, Z + 6.04], [0.05, Z + 6.12], [0.12, Z + 6.2], [0.12, Z + 6.26], [0.045, Z + 6.36], [0.09, Z + 6.44], [0.035, Z + 6.54], [0.06, Z + 6.6], [0.012, Z + 6.72], [0.006, Z + 6.95]], 14); }







  function avlu() {



    const r = S.r.bind(S), cep = !!S.cep, a0 = -1.4, a1 = 14.6, b0 = -13, M = (x0, x1, y0, y1) => { const u = (a, b) => [a / 3, b / 3]; const n = 6; ag(S.b("siMozaik"), (i, j) => { const a = x0 + ((x1 - x0) * i) / n, b = y0 + ((y1 - y0) * j) / n; return Q(a, b, 0.025); }, n, n, B, (i, j) => u(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * j) / n)); }; M(a0, a1, b0, SB); M(a0, -0.3, SB, 0); for (const b of [-2.9, -6.2, -9.6]) S.b("blMermer").dort(Q(a0, b - 0.07, 0.032), Q(a1, b - 0.07, 0.032), Q(a1, b + 0.07, 0.032), Q(a0, b + 0.07, 0.032), [0, 0, 4, 0, 4, 0.03, 0, 0.03], renk("#efebe3")); for (const a of [2.2, 6.6, 11]) S.b("blMermer").dort(Q(a - 0.07, b0, 0.031), Q(a + 0.07, b0, 0.031), Q(a + 0.07, -2.9, 0.031), Q(a - 0.07, -2.9, 0.031), [0, 0, 0.03, 0, 0.03, 3, 0, 3], renk("#efebe3"));



    const hat = (...p) => (S.duvarHat ||= []).push(p.map((q) => P(...q))), tug = (p, q, H, dem) => { const F = duz(S, P(...p), P(...q), Z), l = F.l / 2; F.kut("siTugla", -l, l, -0.3, H, -0.24, 0, B); F.kut("siTugla", -l - 0.03, l + 0.03, H, H + 0.07, -0.28, 0.04, renk("#d5b3a2")); for (let i = 0; i <= Math.round(F.l / 2.4); i++) { const x = -l + (i / Math.round(F.l / 2.4)) * F.l; F.kut("siTugla", x - 0.17, x + 0.17, -0.3, H + (dem ? 0.9 : 0.25), -0.29, 0.05, B); } if (dem) { const n = Math.round(F.l / 0.14); for (let i = 0; i <= n; i++) F.boru("siDemir", [[-l + (i / n) * F.l, H], [-l + (i / n) * F.l, H + 0.85]], -0.12, 0.01, renk("#1d2021"), false, 4); for (const h of [0.12, 0.72]) F.boru("siDemir", [[-l, H + h], [l, H + h]], -0.12, 0.016, renk("#1d2021"), false, 4); } hat(p, q); }; tug([-4.8, -0.4], [-0.25, -0.4], 0.95, 1); tug([EN + 0.1, SB + 0.1], [14.7, SB + 0.1], 1.35, 1); tug([14.7, SB + 0.1], [14.7, -11], 1.35, 0);



    // Solda küçük hazire: eski taşlar (yazıları işlenmedi)



    for (const [a, b, H, w, t] of [[-0.75, 0.35, 1.5, 0.2, 0], [-1.6, 1.0, 1.25, 0.17, 1], [-2.6, 0.8, 1.35, 0.19, 0], [-3.5, 1.7, 1.1, 0.17, 2], [-2.9, 2.9, 1.2, 0.18, 1], [-0.9, 2.6, 1.05, 0.17, 2]]) { const c = P(a, b), y = Z + 0.02, col = kar(renk("#c9c3b6"), 0.85 + r() * 0.2), T = "blMermer"; if (t === 2) S.torna(T, c, [[w * 0.7, y - 0.2], [w * 0.85, y + H], [w * 0.5, y + H + 0.06], [w * 0.95, y + H + 0.16], [w * 0.8, y + H + 0.34], [0.02, y + H + 0.4]], 14, col); else { const F = duz(S, P(a - 0.5, b), P(a + 0.5, b), Z), X = Array.from({ length: 13 }, (_, i) => -w + (2 * w * i) / 12), u = (x) => H + (t ? 0.12 * Math.cos((x / w) * 1.5) : 0.22 * (1 - Math.abs(x / w)) + 0.03 * Math.cos((x / w) * 9)); for (const z of [0.05, -0.05]) F.ser(T, X, () => -0.2, u, z, col); ag(S.b(T), (i, j) => F.V(X[i], u(X[i]), j ? -0.05 : 0.05), 12, 1, col); for (const s of [-w, w]) S.b(T).dort(F.V(s, -0.2, -0.05), F.V(s, -0.2, 0.05), F.V(s, u(s), 0.05), F.V(s, u(s), -0.05), UV, col); if (!cep) F.kabuk(T, 0, H - 0.3, 0.16, 0.05, col, { n: 7, a: 1.3 }); } }



    zeytin(-2.0, -1.3, 3.9, 1.5); zeytin(13.7, -3.3, 3.7, 1.35); void oval;



  }



  // Zeytin: iki üç gövdeli, gümüşi ince yapraklı



  function zeytin(a, b, H, R) {



    const r = S.r.bind(S), cep = !!S.cep, c = P(a, b), y = Z, G = renk("#6f6759"), UC = []; for (let i = 0; i < 3; i++) { let p = [c[0], c[1], y - 0.1], t = i * 2.1 + r(), q = 0.13; for (let j = 0; j < 5; j++) { const n = [p[0] + Math.cos(t) * 0.17 + (r() - 0.5) * 0.12, p[1] + Math.sin(t) * 0.17 + (r() - 0.5) * 0.12, p[2] + H * 0.13]; cubuk(S, "siYaprak", p, n, q, kar(G, 0.8 + r() * 0.3), 7); p = n; q *= 0.82; } for (let k = 0; k < 5; k++) { const u = r() * P2, n = [p[0] + Math.cos(u) * R * 0.55, p[1] + Math.sin(u) * R * 0.55, p[2] + 0.2 + r() * H * 0.25]; cubuk(S, "siYaprak", p, n, 0.03, G, 4); UC.push(n); } }



    const n = cep ? 2200 : 8000, m = [c[0], c[1], y + H * 0.68]; for (let i = 0; i < n; i++) { const u = r() * P2, v = Math.acos(2 * r() - 1), k = 0.45 + 0.6 * r() ** 0.5, bm = 1 + 0.22 * Math.sin(u * 3 + a) + 0.15 * Math.sin(v * 5), p = [m[0] + R * k * bm * Math.sin(v) * Math.cos(u), m[1] + R * k * bm * Math.sin(v) * Math.sin(u), m[2] + H * 0.31 * k * bm * Math.cos(v)], L = (cep ? 0.19 : 0.12) + r() * 0.06, w = L * 0.21, t = r() * P2, e1 = [Math.cos(t), Math.sin(t), (r() - 0.6) * 1.1], g = [-Math.sin(t) * w, Math.cos(t) * w, w * (r() - 0.5)], cl = kar(renk(["#8f9c74", "#a3ae8c", "#74834f", "#b7bfa4", "#82905f"][(r() * 5) | 0]), 0.6 + 0.5 * k); S.b("siYaprak").dort(p, [p[0] + e1[0] * L * 0.5 + g[0], p[1] + e1[1] * L * 0.5 + g[1], p[2] + e1[2] * L * 0.5 + g[2]], [p[0] + e1[0] * L, p[1] + e1[1] * L, p[2] + e1[2] * L], [p[0] + e1[0] * L * 0.5 - g[0], p[1] + e1[1] * L * 0.5 - g[1], p[2] + e1[2] * L * 0.5 - g[2]], UV, cl); }



  }



}



export const SI_ODAK = {



  "seyh-isa": () => ({}),



  "seyh-ilyas-celebi": (o) => ({ merkez: o.P(6.3, 1), yuru: [...o.P(6.6, -7), ...o.P(6.6, -2.8)], ziyaret: () => [{ ...o.ziyaretler.bas, bak: o.Q(6.2, 0, 2.2) }, { yol: [o.Q(6.3, -5.2, 1.72), o.Q(5.9, -3.0, 1.72)], bak: o.Q(5.5, 0, 1.6), ad: "Şeyh İlyas Çelebi Türbesi", yazi: "İlyas Çelebi’nin odası, babası Şeyh Îsâ’nın türbesine bitişiktir. Babasının hayatını ve menkıbelerini Menâkıb-ı Şeyh Mecdüddin adıyla o yazdı; Rumûzü’l-künûz en tanınmış eserlerindendir." }, ...o.ziyaretler.son, { ...o.ziyaretler.isa[0], yol: [o.Q(6.52, 0.2, 1.72), o.Q(6.45, -2.6, 1.75), o.Q(1.4, -4.4, 1.72)] }, o.ziyaretler.mes] })



};



