// Erzurum Çifte Minareli Medrese (13. yüzyıl sonu) ve Yakutiye Medresesi (1310), şehir simgeleri: yakından 2,6 km'ye kadar dış görünüş.
// Dayanak: yer, yön, Çifte Minareli'nin oturumu ve avlusu OpenStreetMap; cephe düzeni Wikimedia Commons fotoğraflarından ("Çifte Minareli Medrese" ve "Yakutiye Medresesi" kategorileri; adlar raporda).
// Yükseklikler fotoğraf oranından tahmindir (Çifte Minareli: saçak 12,2 m, minare 28,5 m; Yakutiye: saçak 7,6 m, minare 24 m). OpenStreetMap'te Yakutiye'nin çizimi kabadır; gövde ölçüsü (26 x 26,5 m) fotoğraf oranıyla bulundu.
// Kaide panolarındaki yazı çizilmez, yerine düz çini daire konur; taçkapı yanındaki kartal ve ejder kabartmaları çizilmez. Çifte Minareli'nin arkasındaki kümbeti sahnenin kendisi çizer.
// Eksenler: (0,0) yapının ortası, y taçkapının baktığı yön.
import { simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";
import { medreseTakim, TURK, LACI, KOYU } from "./simge-medrese.js";

const TAS = [0.565, 0.55, 0.515], TAS2 = [0.48, 0.465, 0.435], AK = [0.63, 0.61, 0.57], TUG = [0.66, 0.44, 0.36], KAI = [0.5, 0.43, 0.38], KAID = [0.2, 0.155, 0.125], CATI = [0.5, 0.46, 0.43], DIP = -7;

export function cifteMinareliErzurum({ yakin, sade, sahne, zemin }) {
  const t = medreseTakim(yakin, sade), { S, K, D, yuz, uc, yan, kapak, kutu, silme, at, kusak, torna, orgu, serit, bordur, kavsara, yivli, pano, avlu, kule, hipcati } = t;
  const W = 17.4, B = 22.2, H = 12.2, PW = 7.2, PH = 14.3, Y1 = B + 1.9, G = dk(-W, W, -B, B), AV = dk(-7.35, 7.35, -16.4, 9.3), kp = [0.62, 1.1];
  yan(S, G, DIP, 0, TAS2);
  // Yan ve arka cepheler: küçük pencereler, düz kesme taş
  const yp = [5, 12, 19.5, 27, 34, 40].map((x) => [x, 7.7, ...kp, 0, KOYU, 0.45]); orgu([-W, -B], [W, -B], 0, H, [], TAS); orgu([W, -B], [W, B], 0, H, yp, TAS); orgu([-W, B], [-W, -B], 0, H, yp, TAS);
  /* --- Kuzey cephe: iki kanat, silindir payandalar, nişler --- */
  for (const e of [1, -1]) { const a = e > 0 ? [W, B] : [-PW, B], b = e > 0 ? [PW, B] : [-W, B], L = W - PW, q = at(a, b)[1], u = (d) => (e > 0 ? L - d : d); // d: taçkapıdan uzaklık
    orgu(a, b, 0, H, [[u(2.7), 8.9, 0.75, 1, 0, KOYU, 0.45], [u(2.6), 1.2, 1.5, 3.7, 2, e > 0 ? [0.27, 0.262, 0.24] : KOYU, e > 0 ? 0 : 0.35]], TAS);
    for (const [x0, x1, y0, y1] of [[1.1, 1.4, 0.8, 6.1], [3.9, 4.2, 0.8, 6.1], [1.1, 4.2, 6.1, 6.4]]) serit(q, Math.min(u(x0), u(x1)), Math.max(u(x0), u(x1)), y0, y1, 0.14, AK); kule([e * 14, B + 0.55], 1.02, 0, 9.1, AK, { kai: 1.9, kon: 1.75, n: yakin ? 20 : 12 }); }
  silme(S, G, H - 0.3, 0.3, 0.2, AK);
  hipcati(G, AV, H + 0.02, H + 0.35, CATI, 0.55);
  /* --- Taçkapı kütlesi --- */
  { const T = dk(-PW, PW, B - 4.2, Y1); yan(S, ofset(dk(-PW, PW, B, Y1), 0.12), DIP, 1.1, TAS2); orgu([PW, B - 4.2], [PW, Y1], 0, PH, [], TAS); orgu([-PW, Y1], [-PW, B - 4.2], 0, PH, [], TAS); orgu([-PW, B - 4.2], [PW, B - 4.2], H - 1, PH, [], TAS); kapak(S, T, PH, TAS2);
    const a = [PW, Y1], b = [-PW, Y1], q = at(a, b)[1], c = PW; kavsara([4.05, Y1], [-4.05, Y1], 0, PH, 4.05, 4.5, 6.2, 11.3, AK, { ic: 2.6, kapi: [2.7, 4.8], n: 11 });
    for (const e of [1, -1]) { const x0 = e > 0 ? 0 : c + 4.05, L = PW - 4.05; orgu(q(x0, 0).slice(0, 2), q(x0 + L, 0).slice(0, 2), 0, PH, [], AK, { boy: 1.6 }); // minare kaidelerinin altındaki kabartma nişler (yalnız kemerli çerçeve)
      const m = x0 + L / 2; serit(q, m - 1.05, m - 0.82, 1.3, 4.3, 0.16, AK); serit(q, m + 0.82, m + 1.05, 1.3, 4.3, 0.16, AK); kusak(S, a, b, [m, 1.3, 1.64, 3.9, 1], 0.23, 0.16, AK); serit(q, x0 + 0.1, x0 + L - 0.1, 5.7, 5.95, 0.14, AK); }
    for (const s of [-1, 1]) { bordur(q, c + s * 3.72 - 0.33, 0.8, PH - 0.7, 0.66, AK); bordur(q, c + s * 3 - 0.24, 0.8, PH - 1.5, 0.48, AK); } bordur(q, PH - 1.35, c - 3.4, c + 3.4, 0.62, AK, 1); serit(q, c - 2.7, c + 2.7, PH - 2.1, PH - 1.8, 0.14, AK); kusak(S, a, b, [c, 5.2, 4.9, 6.6, 2], 0.3, 0.12, AK);
    const cat = ofset(dk(-3.9, 3.9, B - 4.2, Y1), 0.4); yan(K, cat, PH + 0.02, PH + 0.24, kar(CATI, 0.6)); kapak(K, cat, PH + 0.24, CATI);
    const bas = Math.max(0, Math.min(1.8, -zemin(0, Y1 + 4))), n = 7; for (let i = 0; i < n; i++) { const p = dk(-5.4, 5.4, Y1, Y1 + 0.7 + (n - i) * 0.42); kutu(S, p, DIP, 0.12 - bas + ((i + 1) * (bas + 0.25)) / n - 0.25, kar(AK, 1.05)); } }
  /* --- Çifte minare: kare kaide, pahlı geçiş, on altı dilimli gövde, mukarnaslı şerefe altı --- */
  for (const e of [1, -1]) { const m = [e * 5.35, Y1 - 1.95], g = 1.78, k = dk(m[0] - g, m[0] + g, m[1] - g, m[1] + g), h0 = PH - 1.5, h1 = PH + 1.75; silme(S, k, h0 - 0.3, 0.3, 0.16, AK); yan(S, k, h0, h1, KAI); if (yakin || !sade) k.forEach((a, i) => pano(a, k[(i + 1) % 4], (h0 + h1) / 2, 1.4, { kare: KAID, orta: rk("#3f8a94"), cer: [0.3, 0.235, 0.195] }));
    const r = 1.72, n = yakin ? 24 : 12, sekiz = cok(m, r * 1.02, 8, Math.PI / 8); { const a = k, y2 = h1 + 1.5; for (let i = 0; i < 4; i++) { const A = a[i], C = a[(i + 1) % 4]; const s0 = sekiz[(i * 2 + 5) % 8], s1 = sekiz[(i * 2 + 6) % 8], s2 = sekiz[(i * 2 + 7) % 8]; yuz(S, [...A, h1], [...C, h1], [...s1, y2], [...s0, y2], kar(KAI, 1.02)); uc(S, [...C, h1], [...s2, y2], [...s1, y2], kar(KAI, 0.92)); }
      torna(S, m, [[r * 1.0, y2 - 0.05], [r * 1.07, y2 + 0.15], [r * 1.07, y2 + 0.5], [r, y2 + 0.65]], n, kar(TUG, 0.92), { sert: 1, uk: 3 }); if (!sade) torna(D, m, [[r * 1.075, y2 + 0.24], [r * 1.075, y2 + 0.38]], n, TURK);
      const y3 = y2 + 0.6, yt = 28; yivli(m, 1.62, 1.55, y3, yt - 2.6, 16, TUG, { cini: rk("#467c82"), bant: 20 }); torna(S, m, [[1.5, yt - 2.65], [1.56, yt - 2.6], [1.56, yt - 1.7], [1.62, yt - 1.6], [1.78, yt - 1.25], [1.78, yt - 1.05], [1.98, yt - 0.7], [1.98, yt - 0.5], [2.12, yt - 0.15], [2.12, yt]], n, TUG, { sert: 1, uk: 3 }); if (!sade) { torna(D, m, [[1.575, yt - 2.5], [1.575, yt - 1.78]], n, kar(LACI, 1.1)); for (const [R, y] of [[1.79, yt - 1.24], [1.99, yt - 0.69], [2.13, yt - 0.13]]) torna(D, m, [[R, y], [R, y + 0.12]], n, TURK); }
      torna(K, m, [[2.2, yt - 0.02], [2.2, yt + 0.14], [0.03, yt + 0.6]], n, kar(CATI, 0.8), { uk: 3 }); } }
  /* --- Açık avlu --- */
  avlu(-7.35, 7.35, -16.4, 9.3, 0.15, H + 0.35, AK, { eyvan: [5.4, 8.4], alt: 4, ust: 3 });
  return simgeAg(t, sahne, ...CAMI);
}

export function yakutiyeSimge({ yakin, sade, sahne }) {
  const t = medreseTakim(yakin, sade), { S, K, D, yuz, uc, yan, kapak, silme, at, kusak, delikli, torna, alem, orgu, serit, bordur, kavsara, agli, kule } = t;
  const YT = [0.62, 0.575, 0.52], YK = [0.44, 0.415, 0.38], YP = [0.36, 0.325, 0.285], YA = [0.66, 0.62, 0.56], KON = [0.54, 0.43, 0.37], SAC = [0.5, 0.5, 0.5], W = 12.2, B = 13.2, H = 7.6, PW = 3.95, PH = 10.3, Y1 = B + 1.7, G = dk(-W, W, -B, B);
  yan(S, ofset(G, 0.15), DIP, 0.7, YK); kapak(S, ofset(G, 0.15), 0.7, YK);
  const yp = [4, 8.6, 13.2, 17.8, 22.4].map((x) => [x, 4.1, 0.55, 0.95, 1, KOYU, 0.45]); orgu([W, -B], [W, B], 0.7, H, yp, YT); orgu([-W, B], [-W, -B], 0.7, H, yp, YT); orgu([-W, -B], [W, -B], 0.7, H, [[4, 4.3, 0.8, 1.1, 0, KOYU, 0.45], [20.6, 3, 0.75, 1.4, 0, KOYU, 0.45]], YT);
  for (const [a, b] of [[[W, B], [PW, B]], [[-PW, B], [-W, B]]]) orgu(a, b, 0.7, H, [], kar(YT, 1.08)); silme(S, G, H - 0.2, 0.2, 0.12, YA);
  /* --- Çatı: sac kırma çatı, ortada sivri fener, çevresinde küçük havalandırma kuleleri --- */
  { const q = ofset(G, 0.6), i = dk(-W + 6, W - 6, -B + 6, B - 6); yan(K, q, H + 0.02, H + 0.22, kar(SAC, 0.6)); yan(K, q, H + 0.22, H + 1.55, SAC, i); kapak(K, i, H + 1.55, SAC); const m = [0, -0.8], o = cok(m, 5.2, 8, Math.PI / 8); yan(K, o, H + 1.2, H + 1.75, kar(YK, 1.1)); yan(K, ofset(o, 0.3), H + 1.75, H + 3.9, KON, cok(m, 1.6, 8, Math.PI / 8)); const f = cok(m, 1.7, 8, Math.PI / 8); yan(D, f, H + 3.85, H + 4.5, rk("#6f7f86"), f, 0.25); yan(K, ofset(f, 0.15), H + 4.5, H + 5.5, SAC, cok(m, 0.05, 8, Math.PI / 8)); alem(m, H + 5.45, 0.4, rk("#50504e"));
    if (!sade) for (const [x, y] of [[-9, -9], [-9, -3], [-9, 3], [-9, 9], [9, -9], [9, -3], [9, 3], [9, 9], [-3.4, 9.6], [3.4, 9.6], [-3.6, -9.6], [3.6, -9.6]]) { const p = dk(x - 0.55, x + 0.55, y - 0.55, y + 0.55), y0 = H + 0.5; yan(S, p, y0, y0 + 1.25, YK); yan(K, ofset(p, 0.2), y0 + 1.25, y0 + 2.05, kar(SAC, 0.62), cok([x, y], 0.03, 4, -Math.PI * 0.75)); } }
  /* --- Taçkapı: bezeme bordürleri, mukarnaslı niş, geniş saçaklı çatı --- */
  { orgu([PW, B - 2.5], [PW, Y1], 0, PH, [], YP, { boy: 1.5 }); orgu([-PW, Y1], [-PW, B - 2.5], 0, PH, [], YP, { boy: 1.5 }); orgu([-PW, B - 2.5], [PW, B - 2.5], H, PH, [], YP); yan(S, dk(-PW, PW, B, Y1), DIP, 0, YP); const a = [PW, Y1], b = [-PW, Y1], q = at(a, b)[1], R = kar(YP, 1.02); kavsara(a, b, 0, PH, PW, 2.3, 3.6, 6.7, R, { ic: 1.7, kapi: [1.5, 2.5], n: 8 });
    for (const s of [-1, 1]) { bordur(q, PW + s * 3.45 - 0.36, 0.7, PH - 0.4, 0.72, R); bordur(q, PW + s * 2.6 - 0.24, 0.7, PH - 1.35, 0.48, R); bordur(q, PW + s * 1.85 - 0.16, 0.7, 7.6, 0.32, R); } bordur(q, PH - 1.1, PW - 3, PW + 3, 0.62, R, 1); bordur(q, PH - 1.95, PW - 2.3, PW + 2.3, 0.4, R, 1); kusak(S, a, b, [PW, 3.2, 2.5, 4.05, 2], 0.24, 0.12, R);
    const c = ofset(dk(-PW, PW, B - 2.5, Y1), 0.95), k = dk(-1.5, 1.5, B - 0.6, B - 0.2); yan(K, c, PH + 0.02, PH + 0.3, kar(SAC, 0.45)); yan(K, c, PH + 0.3, PH + 1, SAC, k); kapak(K, k, PH + 1, SAC); kapak(D, c.slice().reverse(), PH + 0.02, [0.2, 0.17, 0.15]); }
  /* --- Köşe kuleleri: kuzeyde kısa ve taş külahlı, güneyde çini ağlı minare --- */
  kule([W + 0.4, B + 0.3], 1.95, 0, 8.7, YT, { kai: 1.7, kon: 3.7, n: yakin ? 28 : 14 }); delikli(D, [W + 0.4 + 0.45, B + 0.3 + 1.99], [W + 0.4 - 0.05, B + 0.3 + 1.99], [6.2, 7.1], [], KOYU);
  { const m = [-W - 0.4, B + 0.3], r = 1.95, n = yakin ? 28 : 14, y0 = 7.7, y1 = 21.5; kule(m, r, 0, y0, YT, { kai: 1.7, n }); agli(m, r * 0.94, y0, y1, yakin ? 10 : 8, [0.5, 0.33, 0.285], [0.095, 0.185, 0.23], yakin ? 0.22 : 0.23); torna(S, m, [[r * 0.94, y1 - 0.02], [r * 0.99, y1 + 0.1], [r * 0.99, y1 + 0.4]], n, [0.48, 0.34, 0.3], { sert: 1, uk: 3 }); torna(K, m, [[r * 1.1, y1 + 0.38], [r * 1.1, y1 + 0.52], [r * 0.55, y1 + 1.75], [0.05, y1 + 3]], n, [0.85, 0.87, 0.9], { uk: 6 }); alem(m, y1 + 2.9, 0.42, rk("#50504e")); }
  /* --- Doğudaki kümbet: sekizgen kaide, on iki sağır kemer, taş külah --- */
  { const m = [0, -B - 1.1], r = 4, k = cok(m, r * 1.2, 8, Math.PI / 8), k2 = cok(m, r * 1.04, 8, Math.PI / 8), n = 12, p = cok(m, r, n, Math.PI / 12 + Math.PI / 12), h0 = 1.9, h1 = 8.9; yan(S, k, DIP, 0.25, YT); yan(S, k, 0.25, 1.6, YT, k2); silme(S, k2, 1.6, 0.25, 0.14, YA); kapak(S, ofset(k2, 0.14), 1.85, YA);
    p.forEach((a, i) => { const b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = [L / 2, h0 + 0.12, L - 0.34, 5.7, 2, null, 0]; delikli(S, a, b, [h0 - 0.1, h1], [w], YA, 0.16); const q = at(a, b)[1], pen = i % 3 === 0; delikli(S, q(0.17, 0, -0.16).slice(0, 2), q(L - 0.17, 0, -0.16).slice(0, 2), [h0, h1 - 0.5], pen ? [[(L - 0.34) / 2, h0 + 0.35, 0.62, 1.5, 0, KOYU, 0.5]] : [], YT, 0.3); if (pen && yakin) { const c = (x, y, o) => q(L / 2 + x, h0 + y, o - 0.16); uc(S, c(-0.42, 2, 0.1), c(0.42, 2, 0.1), c(0, 3.3, 0.02), YK); serit((x, y, o = 0) => q(x, y, o - 0.16), L / 2 - 0.62, L / 2 - 0.48, h0 + 0.2, h0 + 3.5, 0.08, YA); serit((x, y, o = 0) => q(x, y, o - 0.16), L / 2 + 0.48, L / 2 + 0.62, h0 + 0.2, h0 + 3.5, 0.08, YA); } if (!sade) torna(S, a, [[0.11, h0], [0.11, h0 + 4.2], [0.17, h0 + 4.4]], 6, YA); });
    torna(S, m, [[r * 0.97, h1 - 0.05], [r * 1.06, h1 + 0.25], [r * 1.06, h1 + 0.6], [r * 1.12, h1 + 0.75]], 24, YK, { sert: 1, uk: 6 }); const N = 24, kat = yakin ? 7 : 3, hk = 6.1, hb = h1 + 0.72; for (let j = 0; j < kat; j++) { const f0 = j / kat, f1 = (j + 1) / kat, A = cok(m, r * 1.14 * (1 - f0) + 0.05, N), C = cok(m, r * 1.14 * (1 - f1) + 0.05, N); A.forEach((a, i) => { const l = (i + 1) % N, u = (i * 7 + j * 5) % 9, z = u < 3 ? [0.52, 0.36, 0.3] : u < 6 ? [0.55, 0.45, 0.38] : [0.5, 0.455, 0.41]; yuz(S, [...a, hb + hk * f0], [...A[l], hb + hk * f0], [...C[l], hb + hk * f1], [...C[i], hb + hk * f1], yakin ? z : KON); }); } alem(m, hb + hk - 0.1, 0.4, YA); }
  return simgeAg(t, sahne, ...CAMI);
}
