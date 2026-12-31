// ŞEYHÜLİSLÂM SUN'ULLAH EFENDİ TÜRBESİ (Zeyrek, Tezgâhçılar Camii avlusu): sekizgen kesme taş gövde, kalın düz saçak, alt sırada kör kemerli dikdörtgen, üstte yuvarlak petekli pencereler; onarım bekleyen, çatlamış ve kararmış yüzler.
// Dayanak: Commons'taki tek fotoğraf (Özgür Arda Bayram). Yer: site kaydı; çevredeki yapılar: OpenStreetMap. Ölçüler fotoğrafın kamera konumu çözülerek hesaplandı, büyüklüğü pencere parmaklığının aralığı ve göz yüksekliği belirledi.
// Tahminler: ana yüzün yönü (güneybatı; sokağın ekseninden), etek duvarının alt bölümü (fotoğraf eteğin üstünde bitiyor), çatının eğimi (aşağıdan görünmüyor). Arka beş yüz görülen yüzün eşi olarak, yaklaşık çizildi; kapının yeri bilinmediğinden kapı çizilmedi. İçinin fotoğrafı yok: içi yapılmadı.
// Yerel eksen: a dışarıdan bakanın sağına, b dışarı; (0, 0) türbenin ortası, 0 kotu avlu.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, yayN, yayF, aralikAc, kemerTas } from "./cimcime-ortak.js";
import { duzM } from "./uc-kumbetler-orgu.js";
import { dik, kemB, eskime, silmeCok, lokma } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla, kirmaCati } from "./sahabe-ortak.js";
import { D4, kapa, orguYap, duvarSil } from "./vezir-ortak.js";
import { cokgen, derece, T8, otlar } from "./sekiz-ortak.js";
import { catlak, yuvarlakPetek, yuvarlakBos, asma, kirSer } from "./bulut-d-ortak.js";
import { suMalzeme, R } from "./sunullah-efendi-doku.js";

const AZ = 218, A = 4.0, D = 1.5, UST = D + 4.56; // ana yüzün yönü, yüz uzaklığı, etek silmesinin üstü, duvarın üstü
export function sunullahEfendi(S) {
  const X = eksen(S, [-2.6, -3.3], AZ, [15, 13], 0.05), { ab, W, P, g } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 5.6, tepe: 7.2, vakit: "ogle", icKat: g, icMalzeme: () => suMalzeme(S.cep), hedefKay: P(0.6, 1.0), bakisAyar: { u: 0.18, e: 0.035, d: 9.4, dik: { s: 0.16, e: 0.09, d: 20 } }, yayDar: [-4, 8],
    serbest: (x, y) => { const [a, b] = ab(x, y); return Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * 0.7071) < A + 0.5 ? false : undefined; }, dolu: [cokgen(8, A + 0.3, AZ, X.C), X.pol([[-20, -23], [-7, -23], [-7, -4.2], [-20, -4.2]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a, c) < 5 || (a > -20 && a < -7 && c < -4 && c > -23) || (Math.abs(b.A - 375) < 25 && a > 0 && a < 20 && c < -4); }, alan: [["tasZ", X.pol([[-14, -4], [16, -4], [16, 9], [8, 9.2], [-3, 9.6], [-14, 9.6]])], ["toprak", X.pol([[4.2, -4.4], [20, -4.4], [20, -24], [4.2, -24]])]],
    agac: [["cinar", ...P(-12.2, 6.8), 0.8]], yuru: [...P(-12, 9), ...P(9, 8.4)]
  });
  o.ziyaret = () => [
    { yol: [W(4.6, 12.0, 1.6), W(3.4, 10.4, 1.6)], bak: W(0, 1.0, 3.9), ad: "Sun‘ullah Efendi Türbesi", yazi: "Dört defa şeyhülislâm olan Sun‘ullah Efendi’nin türbesidir; 10 Nisan 1612’de vefat etmiş, cenaze namazını Aziz Mahmud Hüdâyî Hazretleri kıldırmıştır. Türbe Tezgâhçılar Camii’nin avlusunda, yol kenarındadır." },
    { yol: [W(2.4, 9.2, 1.6), W(1.4, 8.2, 1.6)], bak: W(0.1, 4.0, 4.6), ad: "Yuvarlak pencere", yazi: "Üst sırada, yuvarlak gözlü taş kafesi olan değirmi bir pencere vardır. Duvarlar kesme taştandır; türbe onarım beklediği için yüzünde çatlaklar, akıntı izleri ve dökülmüş taşlar görülür." },
    { yol: [W(0.9, 7.2, 1.62), W(0.3, 6.3, 1.65)], bak: W(0, 4.0, 2.7), ad: "Pencerenin önünde", yazi: "Alt pencereler dikdörtgendir, üstlerinde kör bir kemer bulunur. İçinin fotoğrafı bulunmadığı için ziyaret pencerede biter; arka yüzler görülen yüze göre yaklaşık çizilmiştir. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 19 && b > -8 && b < 11; }); takimla(S, "su", o, R.tas, R.harc, 1612); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T, or = orguYap(T, "su", R.tas, R.harc, { boy: cep ? [0.34, 0.46] : [0.24, 0.4], en: cep ? [0.9, 1.7] : [0.55, 1.5], ara: 0.16, g: 0.005, kose: 0.03, oyn: 0.009, pah: 0.018, kal: [-0.008, 0.034], dip: -0.026 }), dz = "suDuz", E = A * T8;
  const PW = 0.42, Pa = D + 0.32, Pb = D + 1.78, KW = 0.62, KH = 0.6, YK = D + 3.36;
  function yuz(k) {
    const M = duzM(X.C, AZ * derece + (k * PI) / 4, A, g), saga = k === 7, daire = !saga, bos = [dik(0, KW, D, Pb), kemB(0, KW, Pb, Pb, KH, (u) => KH * Math.sqrt(Math.max(0, 1 - (u / KW) ** 2)), KW), ...(daire ? [yuvarlakBos(0, YK, 0.335)] : [])], ton0 = eskime(r, { H: UST, ak: 0.3, nem: 0.3, nemH: D + 0.5, leke: 0.07, akH: 1.7 });
    // Saçağın altında koyu kir, köşelerde kararma
    const f = r() * 6, ton = (u, h) => ton0(u, h) * (1 - 0.42 * Math.max(0, 1 - (UST - h) / 0.62) ** 1.3 * (0.55 + 0.45 * Math.sin(u * 3.1 + f))) * (1 - 0.13 * Math.max(0, 1 - (E - Math.abs(u)) / 0.35));
    or(M, -E + 0.004, E - 0.004, D, UST, bos, { ton }); or(M, -E - 0.02, E + 0.02, -0.4, D - 0.2, [], { K: R.etek, ton: (u, h) => 0.72 + 0.28 * Math.min(1, Math.max(0, h) / 1.2) });
    // Kemer köşeleri: basamaklı boşluğu düz dolgu örter
    const N = yayN(KW, KH, Pb, 0, 26), kon = (w, H) => yayN(w, H, Pb, 0, 26); pano("suTas", M, [[-KW - 0.22, Pb - 0.02], [-KW, Pb - 0.02], ...N, [KW, Pb - 0.02], [KW + 0.22, Pb - 0.02], [KW + 0.22, Pb + KH + 0.2], [-KW - 0.22, Pb + KH + 0.2]], -0.003, kar(R.tas[0], 0.98)); if (daire) { const h = 0.42, C = Array.from({ length: 36 }, (_, i) => [0.335 * Math.cos((i / 18) * PI), YK + 0.335 * Math.sin((i / 18) * PI)]); pano("suTas", M, D4(-h, h, YK - h, YK + h), -0.003, kar(R.tas[1], 1.0), undefined, [C]); yuvarlakPetek(T, "su", M, 0, YK, 0.335, { der: 0.15, p: 0.205, q: 0.083, c: R.petek, faz: [0.05, 0.02], arkaR: [3, 3.2, 3.6] }); }
    // Söve: düz, pürüzsüz iki yan taş, altta eşik taşı
    const sv = kar(R.sove, 0.97); for (const e of [-1, 1]) kutu(dz, M, e * (PW + (KW - PW) / 2), D, KW - PW, Pb - D, -0.34, 0.004, kar(sv, 0.96 + r() * 0.07)); kutu(dz, M, 0, D, 2 * PW, 0.32, -0.34, 0.002, kar(sv, 0.94));
    if (saga) { // bu yüzde kör kemerin dolgusu dökülmüş: tuğla hafifletme kemeri ve taş kırıkları açıkta
      yanlar(dz, M, [[-KW, Pb], ...N, [KW, Pb]].reverse(), 0, -0.3, kar(R.sove, 0.72)); pano("suHarc", M, [[-KW, Pb - 0.02], [KW, Pb - 0.02], ...N.slice().reverse()], -0.24, kar(R.etek[2], 0.62)); kemerTas(Y("Tugla"), M, yayN(PW + 0.02, 0.24, Pb + 0.02, 0, 24), yayN(PW + 0.12, 0.42, Pb + 0.02, 0, 24), 15, -0.09, () => kar(sec(R.tugla), 0.8 + r() * 0.35), { dd: 0.05, bos: 0.006, derz: kar(R.harc, 0.7) }); yanlar("suHarc", M, yayN(PW + 0.02, 0.24, Pb + 0.02, 0, 20).reverse(), -0.09, -0.24, kar(R.tugla[2], 0.7));
      for (let i = 0; i < (cep ? 16 : 44); i++) { const h = D + 0.15 + r() * 2.1, u = KW - 0.06 + (r() - 0.5) * 0.14 - Math.max(0, h - Pb) * 0.32, q = 0.03 + r() * 0.07; kutu("suTas", M, u, h, q, q * (0.6 + r()), -0.2 + r() * 0.1, -0.05 + r() * 0.055, kar(sec(R.etek), 0.55 + r() * 0.5)); }
    } else { pano("suTas", M, [[-KW + 0.004, Pb], [KW - 0.004, Pb], ...kon(KW - 0.004, KH - 0.004).slice().reverse()], -0.006, kar(R.sove, 1.0)); yanlar("suHarc", M, [[-KW, Pb], ...N, [KW, Pb]], 0.0, -0.02, R.leke); for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i], q = kon(KW + 0.012, KH + 0.012); Y("Harc").dort(M(...a, 0.002), M(...q[i - 1], 0.002), M(...q[i], 0.002), M(...b, 0.002), [0, 0, 0.01, 0, 0.01, 0.01, 0, 0.01], R.leke); } }
    // Pencere: iki kanatlı beyaz doğrama, önünde beyaz demir parmaklık
    pano("suCam", M, D4(-PW, PW, Pa, Pb), -0.26); const c = R.dograma; for (const u of [-PW + 0.03, 0, PW - 0.03]) kutu("suBoya", M, u, Pa, u ? 0.06 : 0.09, Pb - Pa, -0.26, -0.21, c); for (const h of [Pa, Pa + 0.6, Pb - 0.06]) kutu("suBoya", M, 0, h, 2 * PW, 0.06, -0.26, -0.21, c); lokma(S, "suBoya", M, -PW, PW, Pa, Pb, -0.05, R.demir, { a: 0.142, q: 0.0085, k: 0.009 });
    kutu("suTas", M, 0, Pb - 0.02, 2 * PW + 0.1, 0.05, -0.3, 0.02, kar(R.leke, 0.95));
    // Çatlaklar
    const kr = kar(R.leke, 0.62); if (k === 0) { catlak(T, "Harc", M, [[E - 0.04, UST - 0.3], [E - 0.1, UST - 0.95], [E - 0.55, UST - 1.15], [0.62, YK - 0.05], [0.28, YK - 0.36]], 0.011, kr, r); catlak(T, "Harc", M, [[E - 0.09, D + 3.3], [E - 0.16, D + 2.2], [E - 0.1, D + 1.4], [E - 0.2, D + 0.7], [E - 0.12, D + 0.1]], 0.016, kr, r); catlak(T, "Harc", M, [[E - 0.25, D + 2.0], [E - 0.32, D + 1.2], [E - 0.22, D + 0.6]], 0.011, kr, r); for (const [u, h, l] of [[-1.35, 0.55, 0.7], [-1.2, 0.95, 0.35], [-0.8, 0.28, 0.6], [0.9, 0.5, 0.5], [0.8, 1.3, 0.45], [-1.0, 2.6, 0.5], [1.0, 2.2, 0.4]]) catlak(T, "Harc", M, [[u, D + h], [u + l, D + h + (r() - 0.5) * 0.1]], 0.007, kr, r); }
    else { const s = saga ? -1 : r() < 0.5 ? -1 : 1; catlak(T, "Harc", M, [[s * (E - 0.1), UST - 0.4], [s * (E - 0.2), D + 2.6], [s * (E - 0.1), D + 1.2], [s * (E - 0.22), D + 0.3]], saga ? 0.013 : 0.009, kr, r); for (let i = 0; i < 4; i++) { const u = (r() - 0.5) * 2.4, h = D + 0.2 + r() * 4; if (Math.abs(u) < 0.8 && h < YK + 0.5) continue; catlak(T, "Harc", M, [[u, h], [u + 0.3 + r() * 0.4, h + (r() - 0.5) * 0.12]], 0.007, kr, r); } }
    { const C = Array.from({ length: 24 }, (_, i) => [0.36 * Math.cos((i / 12) * PI), YK + 0.36 * Math.sin((i / 12) * PI)]); kirSer(T, "suKir", M, [-E, E, D, UST], [D4(-PW, PW, Pa, Pb), ...(saga ? [[[-KW, Pb + 0.02], [KW, Pb + 0.02], ...N.slice().reverse()]] : []), ...(daire ? [C] : [])], k * 0.29); }
    // Etek silmesinin üstünde yosun ve birikmiş toprak
    if (!cep) for (let i = 0; i < 70; i++) { const u = (r() * 2 - 1) * (E + 0.1), q = 0.02 + r() * 0.07; kutu("suHarc", M, u, D - 0.012, q * 2.4, 0.012 + r() * 0.03, 0.01 + r() * 0.05, 0.1 + r() * 0.12, kar(sec(R.yosun), 0.7 + r() * 0.5)); }
  }
  function govde() {
    const Pk = cokgen(8, A, AZ, X.C); for (let k = 0; k < 8; k++) yuz(k);
    silmeCok(Y("Duz"), Pk, g + D - 0.2, [[0.02, -0.04, 0.45], [0.16, 0, 0.5], [0.24, 0.03, 0.75], [0.26, 0.1, 0.62], [0.23, 0.16, 0.6], [0.15, 0.19, 0.55], [0, 0.205, 0.6]], R.etek[1]);
    // Kalın düz saçak: içbükey alt yüz, dik alın, üstünde ince kurşun kenar ve alçak kırma örtü
    silmeCok(Y("Duz"), Pk, g + UST, [[0, -0.04, 0.5], [0.05, -0.03, 0.66], [0.06, 0.02, 0.7], [0.14, 0.035, 0.5], [0.2, 0.07, 0.55], [0.3, 0.09, 0.5], [0.33, 0.09, 0.62], [0.36, 0.3, 1.04], [0.35, 0.31, 0.9]], R.silme); silmeCok(Y("Kursun"), Pk, g + UST, [[0.34, 0.29, 0.6], [0.4, 0.29, 0.7], [0.405, 0.335, 0.9], [0.36, 0.35, 1]], R.catiK); silmeCok(Y("Kursun"), Pk, g + UST, [[0.36, 0.35, 0.95], [-A + 0.05, 1.05, 1]], R.cati);
    for (const q of Pk) cubuk(S, "suKursun", [q[0] + (q[0] - X.C[0]) * 0.09, q[1] + (q[1] - X.C[1]) * 0.09, g + UST + 0.36], [...X.C, g + UST + 1.06], 0.03, kar(R.cati, 0.9), 6);
    // Sol köşede inen pembe boya lekeli boru
    { const M = duzM(X.C, AZ * derece, A, g); cubuk(S, "suBoya", M(-E + 0.02, D, 0.05), M(-E + 0.02, D + 2.1, 0.05), 0.028, R.boru, 7); }
  }
  function cevre() {
    // Cami: pembe sıvalı, altı bordo kaplı, kırma çatılı iki katlı yapı (sınırı OpenStreetMap, görünen köşesi fotoğraf; geri kalanı yaklaşık)
    { const q = [-20, -7.05, -23, -4.25], H = 8.0; X.yuzler(...q).forEach((M, i) => { const L = []; for (let u = 1.7; u < M.l - 1.2; u += 3.1) L.push(u); pano("suSiva", M, D4(0, M.l, -0.4, 2.7), 0.02, R.bordo); pano("suSiva", M, D4(0, M.l, 2.7, H), 0, i === 0 ? R.krem : R.pembe); if (i === 0) pano("suSiva", M, D4(M.l - 4.2, M.l, 2.7, H), 0.012, R.pembe); kirSer(T, "suKirD", M, [0, M.l, 0, H], undefined, i * 0.3, 0.03, 9); kutu("suDuz", M, M.l / 2, 2.66, M.l, 0.07, 0, 0.06, R.sacak); for (const u of L) { if (i === 1 && u < 4 || i === 0 && u > M.l - 4) { kutu("suBoya", M, u - 0.4, 4.3, 0.62, 0.62, -0.05, 0.03, R.beyaz); pano("suCam", M, D4(u - 0.64, u - 0.16, 4.36, 4.86), 0.034); continue; } kutu("suBoya", M, u, 3.5, 1.06, 1.5, -0.05, 0.03, R.beyaz); pano("suCam", M, D4(u - 0.46, u + 0.46, 3.57, 4.93), 0.034); if (i !== 0) { pano("suCam", M, D4(u - 0.5, u + 0.5, 1.0, 1.9), 0.03); lokma(S, "suBoya", M, u - 0.5, u + 0.5, 1.0, 1.9, 0.05, R.beyaz, { a: 0.18, q: 0.008, k: 0.008 }); } } if (i === 0) { kutu("suBoya", M, M.l - 3.4, 0, 1.1, 2.15, 0, 0.05, R.beyaz); pano("suCam", M, D4(M.l - 3.86, M.l - 2.94, 0.05, 2.06), 0.056); } }); const s = 0.5; for (const M of X.yuzler(q[0] - s, q[1] + s, q[2] - s, q[3] + s)) kutu("suDuz", M, M.l / 2, H - 0.02, M.l, 0.16, -s - 0.05, 0, R.sacak); kirmaCati(S, o, "su", [q[0] - s, q[1] + s, q[2] - s, q[3] + s], H + 0.14, 2.3, [-13.6, -13.4], -13.6, R.kiremit, { en: 0.34, boy: 0.6 }); }
    // Sağda sıvası dökük alçak duvar, üstünde kırmızı inşaat perdesi
    { const M = X.hat([4.9, -1.3], [19.5, -3.6]), L = M.l; pano("suSiva", M, D4(0, L, -0.3, 2.6), 0, R.siva); kirSer(T, "suKirD", M, [0, L, -0.3, 2.6], undefined, 0, 0.006, 5); kutu("suDuz", M, L / 2, 2.6, L, 0.09, -0.3, 0.05, R.beyaz); for (let u = 0; u < L - 0.1; u += 2.44) { const w = Math.min(2.43, L - u); pano("suBoya", M, D4(u, u + w, 2.72, 6.5), 0.02 + (u % 0.7) * 0.01, kar(R.perde, 0.96 + r() * 0.08)); } for (let u = 0.2; u < L; u += 2.44) cubuk(S, "suBoya", M(u, 0, -0.1), M(u, 6.5, -0.1), 0.05, R.direk, 6); pano("suSiva", X.hat([19.5, -3.6], [4.9, -1.3]), D4(0, L, -0.3, 6.5), 0.3, R.siva2); }
    // Asma çardağı: yalnız türbenin solunda (fotoğrafta sağa uzanan dal, görünüşü kapatmasın diye çizilmedi)
    { const h = 3.15, c = R.direk; for (const [a, b] of [[-10.4, 4.9], [-10.4, 8.2], [-3.2, 8.2], [-3.4, 5.4]]) cubuk(S, "suBoya", W(a, b, 0), W(a, b, h), 0.035, c, 7); for (let i = 0; i < 6; i++) cubuk(S, "suBoya", W(-10.8, 4.7 + i * 0.72, h), W(-2.9, 4.9 + i * 0.68, h + 0.05), 0.022, c, 5); for (let i = 0; i < 5; i++) cubuk(S, "suBoya", W(-10.4 + i * 1.8, 4.6, h - 0.05), W(-10.4 + i * 1.8, 8.4, h - 0.05), 0.025, c, 5);
      let p = W(-3.5, 5.3, 0); for (const [a, b, z] of [[-3.7, 5.2, 1.1], [-3.4, 5.4, 2.1], [-3.8, 5.3, 3.1], [-5.6, 5.9, 3.24], [-8, 6.4, 3.22]]) { const q = W(a, b, z); cubuk(S, "suBoya", p, q, 0.045 - z * 0.006, R.dal, 6); p = q; } asma(S, "suBoya", (z) => W(-10.6 + z() * 7.6, 4.8 + z() * 3.5, h + 0.03 + z() * 0.1), cep ? 90 : 330, r, R.dal, { boy: 0.17, k: 6 }); }
    otlar(S, o, "su", 260, (z) => { const f = z() * 6.28, d = A + 0.35 + z() * 0.4; return [Math.sin(f) * d * 1.02, Math.cos(f) * d * 1.02, 0]; }, R.ot, { boy: [0.05, 0.16] });
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 20 && b > -8 && b < 18; }; aralikAc(S, o, bos); bosalt(S, o, [[-14, 20, -8, 18]]); govde(); cevre(); void yayF; };
  return cevre30(S, o, "seyhulislam-sunullah-efendi");
}
