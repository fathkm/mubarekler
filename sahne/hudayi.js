// AZİZ MAHMUD HÜDÂYÎ KÜLLİYESİ
// Dış: OpenStreetMap sınırları, Pervititch 1932 sigorta planı (1:500), Wikimedia Commons ve Kültür Envanteri fotoğrafları.
// İç ölçü: 7,40 x 8,80 m (Yüzyıllar Boyunca Üsküdar, s. 633). Dış 8,7 x 16,9 m sınırla, 65 cm duvar ve giriş sofasıyla örtüşür.
import { renk, B, uz, ccw, orta, dizi, kutuP, temel, feneri, cepheYap, govde, direkHat, bahce, lahit, metalCati } from "./yapi.js";
import * as THREE from "three";
import { icYap, icMalzeme, icCanli } from "./hudayi-ic.js";

const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const icinde = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const parcaya = (a, b, x, y) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return [Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t), t]; };
const cokgeneUzak = (p, x, y) => { if (icinde(p, x, y)) return 0; let d = 1e9; for (let i = 0; i < p.length; i++) d = Math.min(d, parcaya(p[i], p[(i + 1) % p.length], x, y)[0]); return d; };

export function hudayi(S) {
  // Türbe bloğu: A batı, D kuzey, C doğu, B güney köşe. s: içeri doğru (güneydoğu), n: bahçeye doğru (kuzeydoğu)
  const A = [-8.8, 3.7], s = [0.6455, -0.7637], n = [0.7637, 0.6455], EN = 8.7, BOY = 16.9, T = (p, q) => [A[0] + s[0] * p + n[0] * q, A[1] + s[1] * p + n[1] * q];
  const Bk = T(BOY, 0), C = T(BOY, EN), D = T(0, EN), pl = (X, Y) => [(X - 600) / 17 - 9.5, (635 - Y) / 17 - 11.5]; // Pervititch planı -> metre
  const cami = ccw([[-22.6, -7.9], [-7.6, -25.9], [6.4, -14], [2.1, -9.2], A, [-12.7, 0.2]]), kosk = [[-12.7, 0.2], [-19.8, 8.8], [-13.4, 14.1], [-6.2, 5.9], A];
  const ev = [pl(945, 220), pl(1005, 150), pl(1100, 320), pl(1025, 368)], kapi = pl(1004, 122), zG = S.ham(17.5, 18.5), P = Math.max(S.h0, zG + 4.6), ince = 0.12;
  // Cümle kapısından düzlüğe çıkan, batıda yeniden yükselen basamaklı yol
  const yol = [[...kapi, zG + 0.05], [6.6, 15.6, zG + (P - zG) * 0.45], [-1.4, 12.4, P - 0.7], [-5.6, 10.2, P - ince], [-15, 6.2, P - ince], [-24, -1.6, P - ince], [-26.4, -5.6, P - ince], [-32.5, -10.4, P + 2.6], [-39, -13, S.ham(-40, -13)]];
  const duzluk = [ccw([[-24.5, -7], [-29, 0], [-20, 12.5], [-13, 15], [-5.4, 11.6], [-1.6, 9.8], ...[[10.2, -2.4], [7, -14.4], [-7.4, -27], [-23.6, -9]]]), ccw([D, C, [15.4, 3.6], [10.6, 12.6], [2.6, 12.2]])];
  const camekan = { p0: -3.5, p1: 0, q0: 0, q1: 5.8 };
  const yer = (x, y, b) => {
    let d = 1e9; for (const p of duzluk) d = Math.min(d, cokgeneUzak(p, x, y)); let h = b + (P - ince - b) * (1 - yum(0, 7, d)), en = 1e9, z = 0;
    for (let i = 1; i < yol.length; i++) { const [u, t] = parcaya(yol[i - 1], yol[i], x, y); if (u < en) { en = u; z = yol[i - 1][2] + (yol[i][2] - yol[i - 1][2]) * t; } } return h + (z - h) * (1 - yum(2.5, 3.1, en));
  };
  // Yürüyüş: kapılardan geçilir, duvar, sütun, sanduka ve kuyudan geçilmez
  const engeller = [], pq = (x, y) => { const X = x - A[0], Y = y - A[1]; return [X * s[0] + Y * s[1], X * n[0] + Y * n[1]]; };
  const serbest = (x, y) => {
    const [p, q] = pq(x, y); if (p < -3.7 || p > BOY + 0.4 || q < -0.3 || q > EN + 0.35) return undefined; if (p < 0 && q > 5.95) return undefined;
    const ic = (a, b, c, d) => p > a && p < b && q > c && q < d; if (engeller.some(([a, b, c, d]) => ic(a - 0.19, b + 0.19, c - 0.19, d + 0.19))) return false;
    return ic(0.9, 6.5, 0.95, 7.7) || ic(7.75, 15.95, 0.95, 7.45) || ic(6.3, 7.95, 5.15, 6.05) || ic(-3.2, -0.3, 0.3, 5.6) || ic(-0.5, 1, 4.4, 5.25) || ic(-2.75, -0.85, 5.3, 6.4);
  };
  const L = (p, q) => T(p, q);
  const o = {
    merkez: [0, 0], yari: 8.4, on: n, sil: (b) => b.tur === "turbe" || b.ad === "Aziz Mahmut Hüdayi Camii" || (b.d < 15 && b.A < 100), tepe: P - S.h0 + 7, yer, serbest, icKat: P, yama: { m: [-5, 2], y: 36 },
    dolu: [ccw([A, Bk, C, D]), cami, ccw(ev), ccw([[21.1, 16.1], [25.5, 7.9], [28.7, 9.6], [24.3, 17.8]])],
    alan: [["mezarlik", ccw([D, C, [15.2, 3.8], [10.7, 12.4], [2.4, 11.4]])], ["mezarlik", ccw([[-3, 16], [6, 18.6], [12, 22.6], [10, 31], [-6, 28]])], ["mezarlik", ccw([[-30, -5.6], [-38, -9], [-41, -2], [-33, 1]])], ["andezitZ", ccw([[-24.6, -7.4], [-28.4, -0.6], [-20, 11.6], [-13, 14.6], [-4.8, 12.2], [-1.6, 9.8], D, A, [-12.7, 0.2], [-22.6, -7.9]])], ["mermerZ", ccw([L(-0.02, 5.8), L(-0.02, EN), L(-3.6, EN + 0.8), L(-3.6, 5.8)])]],
    agac: [["cinar", 13.2, 3.2, 0.62], ["servi", 3.2, 27, 1.2], ["servi", 9.4, 26, 1.1], ["cinar", -2.5, 21.5, 0.9], ["servi", 8.4, 21.4, 0.9], ["servi", -36, -6, 1.1], ["cinar", -33.5, -3, 0.8], ["servi", 11.6, 11, 0.42]],
    vakit: "sabah", yayDar: [-10, 6], bakis: { u: [0.8, 0.6], e: 0.36, d: 30 }, yuru: [11.4, 17.6, 4, 14.4], cicek: { p: ccw([L(3, 9.5), L(15.5, 9.4), L(14, 11.6), L(4, 11.8)]), n: 420, renk: ["#e06a2c", "#d8483a", "#f0c14a", "#e8b33a"] },
    engeller, T, P, s, n, EN, BOY, camekan, icMalzeme, icCanli: (K, sahne, birlestir) => icCanli(o, S, K, sahne, birlestir)
  };
  // Rehberli ziyaret: [kamera p,q,h] [bakış p,q,h] türbe ekseninde; "d" ile başlayanlar dünya koordinatı
  const W = (x, y, h, z = 0) => [x, y, z ? z + h : S.h(x, y) + h], I = (p, q, h) => [...T(p, q), P + h];
  o.ziyaret = () => [
    { yol: [W(24.5, 21.4, 3.2), W(21.4, 19.6, 1.9)], bak: W(12, 18, 2.4), ad: "Cümle kapısı", yazi: "Külliyeye Aziz Mahmud Efendi Sokağı'ndaki bu taş kapıdan girilir. Külliye 1850'de yandı, Sultan Abdülmecid 1855-56'da yeniden yaptırdı." },
    { yol: [W(15.6, 19.2, 1.8), W(8.6, 16.6, 1.8)], bak: W(-3, 12, 2.4), ad: "Basamaklı yol", yazi: "Yol taş duvarların arasından türbeye çıkar. Arsa eğimli olduğu için yapılar setlerin üzerine oturur." },
    { yol: [W(0.4, 13.2, 1.8), I(-2, 11.2, 1.8)], bak: I(-1.9, 4, 2.35), ad: "Vitraylı camekân", yazi: "1910'da minareye yıldırım düştü ve minare türbenin giriş sofasına yıkıldı. Hidiv İsmail Paşa'nın kızı Prenses Fatma Hanım sofayı onartıp bu camekânı yaptırdı." },
    { yol: [I(-1.8, 7, 1.72), I(-1.7, 5.3, 1.7), I(-0.7, 4.82, 1.68), I(0.9, 4.82, 1.68), I(3.2, 5.6, 1.7), I(4.7, 5.9, 1.72)], bak: I(2, 2.35, 1.35), ad: "Sofa ve kuyu", yazi: "Mermer bilezikli kuyunun suyu halk arasında kutlu sayılır, Zemzem'in bir kolu olduğunu söyleyenler de vardır. Eskiden gece merasiminden sonra bu kuyudan çekilen su dağıtılırdı." },
    { yol: [I(5.8, 5.65, 1.68), I(7.1, 5.6, 1.68), I(7.95, 5.9, 1.72), I(8.15, 6.3, 1.75)], bak: I(13.4, 2.4, 1.6), ad: "Huzura giriş", yazi: "Türbenin içi 7,40'a 8,80 metredir ve yedi pencereden ışık alır. Duvarların üstünde altın yaldızla Mülk sûresi yazılıdır." },
    { yol: [I(9.4, 5.45, 1.65), I(11.8, 5.35, 1.6), I(13, 4.55, 2.15)], bak: I(13.05, 3.25, 5.6), ad: "On üç dilimli kubbe", yazi: "Dört mermer sütuna oturan ahşap kubbe on üç dilimdir. Bu, Celvetî tacının on üç dilimini temsil eder." },
    { yol: [I(13, 5.2, 1.7), I(12.7, 5.65, 1.85)], bak: I(13.05, 2.3, 1.3), ad: "Aziz Mahmud Hüdâyî Hazretleri", yazi: "Altın yaldızlı şebekenin içindeki sanduka Hüdâyî Hazretleri'ne aittir. 1628'de vefat etti. Sandukasını koyu yeşil bir Celvetî tacı süsler." },
    { yol: [I(11.6, 5.45, 1.75), I(9, 5.45, 1.8)], bak: I(9.95, 2.3, 1.05), ad: "Evliya Mehmed ve yakınları", yazi: "Dökme demir şebekenin içinde, küçük yaşta vefat eden oğlu Evliya Mehmed yatar. Türbede Hüdâyî Hazretleri ile birlikte on bir sanduka vardır." },
    { yol: [I(8.6, 5.55, 1.7), I(7.1, 5.6, 1.7), I(4.6, 5.1, 1.7), I(1, 4.82, 1.7), I(-0.9, 4.82, 1.7), I(-1.9, 5.4, 1.75), I(-2, 8.6, 1.9), W(0.6, 13, 5.2), W(9.5, 13.6, 7.5)], bak: I(8, 6, 2.6), ad: "Hazire", yazi: "Türbenin bahçesinde dergâh mensuplarının kabirleri vardır. Yapıyı yukarıdan incelemek için sürükleyebilir ya da ziyareti bitirebilirsiniz." }
  ];
  // İçerideki ziyaretçiler: tur kamerasının yolunu kesmeyen köşeler
  o.insan = () => [[14.75, 5.3, 13.1, 2.3, "dua", "amca"], [14.2, 5.95, 13.05, 2.3, "bagli", "genc"], [5.5, 2.75, 10, 2.3, "dua", "hanim"]].map(([p, q, a, b, d, k]) => [...T(p, q), P, T(a, b), d, k, 1]);
  o.yap = () => { disMekan(); icYap(S, o); };

  function disMekan() {
    const g = P, pe = renk("#e6b9a3"), cr = renk("#efdcc6"), bz = "#f3eee4", kahve = "#6b3a24", kem = { t: "yuvarlak", c: bz, cm: "mermer", cg: 0.27, iz: "dokme", ir: "#1f3a2f", denizlik: true, cik: 0.06 };
    const H = 5.6, blok = [A, Bk, C, D], KAL = 0.63, dis = { r: pe, kalin: KAL, cam: false }; temel(S, "siva", blok, g, renk("#cbbfae"));
    // Bahçe yüzü: sofanın büyük penceresi, plaster, harimin dört penceresi
    cepheYap(S, "siva", C, D, g, H, [...[1.15, 3.3, 5.5, 7.65].map((p) => ({ x: BOY - 7.45 - p, w: 1.3, y: 0.9, h: 2.85, ...kem })), { x: BOY - 3.3, w: 1.9, y: 0.7, h: 3.35, ...kem }], dis);
    cepheYap(S, "siva", Bk, C, g, H, [4, 6.2].map((q) => ({ x: 0.65 + q, w: 1.2, y: 0.9, h: 2.85, ...kem })), dis); cepheYap(S, "siva", A, Bk, g, H, [], dis);
    // Yol yüzü: D'den A'ya büyük, küçük | camekân içinde kapı, küçük, büyük
    const yuz = [{ x: 0.98, w: 1.35, y: 0.55, h: 3, ...kem }, { x: 2.35, w: 0.78, y: 0.55, h: 2.65, ...kem }, { x: 3.9, w: 1.35, y: 0, h: 3.25, t: "yuvarlak", c: bz, cm: "mermer", cg: 0.25, iz: "yok" }, { x: 5.38, w: 0.78, y: 0.55, h: 2.65, ...kem }, { x: 6.95, w: 1.45, y: 0.55, h: 2.95, ...kem }];
    cepheYap(S, "siva", D, A, g, H, yuz, dis); S.asilYuz = yuz;
    const k = ccw(blok); S.silme("mermer", k, g + 3.16, 0.2, 0.045); S.silme("mermer", k, g + H - 0.85, 0.2, 0.07); S.silme("mermer", k, g + H - 0.42, 0.18, 0.12); S.silme("mermer", k, g + H - 0.24, 0.26, 0.24);
    { const c = T(6.9, EN + 0.02); S.kutu("siva", c, s, g, 0.85, 0.22, H - 0.85, pe); S.kutu("mermer", c, s, g + H - 0.9, 1.1, 0.42, 0.5); for (const p of [0.35, BOY - 0.35]) { const b = T(p, EN + 0.14); S.kademe("demir", b, [[0.055, g - 0.1], [0.055, g + H - 0.2]], 10, renk("#33363a")); for (const y of [0.4, 1.9, 3.4, 4.9]) S.kademe("demir", b, [[0.075, g + y], [0.075, g + y + 0.12]], 10, renk("#33363a")); } S.silme("demir", k, g + H + 0.02, 0.1, 0.36, renk("#2f3236")); }
    metalCati(S, { m: orta(blok), u: s, L: BOY, W: EN }, g + H + 0.12, { egim: 0.25, alt: false, r: renk("#5b6066") }); { const c = T(7.45 + 5.6, 0.65 + 2.45); S.kademe("kursun", c, [[2.75, g + H + 0.2], [2.7, g + H + 1]], 13, B, 6); S.kubbe(c, g + H + 0.98, 2.7, 1.5, 52); S.alem(c, g + H + 2.42, 0.75); }

    // Mermer eşik ve basamaklar, bahçe duvarı
    S.kutu("mermer", T(-1.8, 6.2), s, g - 0.6, 3.6, 0.9, 0.6); S.kutu("mermer", T(-1.8, 6.9), s, g - 0.7, 3.9, 0.6, 0.62);
    bahce(S, "siva", [T(0.3, EN + 0.35), [2.4, 11.8], [7.4, 13.4], ev[0]].slice(0, 4), 1.35, { r: pe, par: 0, kalin: 0.3 });

    // Cami: sade ampir cephe
    const HC = 9.4; temel(S, "siva", cami, g, renk("#cbbfae")); const ph = { t: "basik", c: bz, cg: 0.2, cik: 0.05 }; cami.forEach((a, i) => {
      const b = cami[(i + 1) % cami.length], l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [d[1], -d[0]], yolYuz = nn[1] > 0.6 && l > 8; let w = [];
      if (yolYuz) w = [{ x: 1.9, w: 1.15, y: 1.35, h: 2.5, ...ph, iz: "dokme", ir: "#241a16" }, { x: 5.3, w: 1.75, y: 0.95, h: 3.1, ...ph, c: "#d8d0c0", cm: "mermer", cg: 0.42, cik: 0.16, iz: "kapi", kr: kahve, kr2: "#7d472d" }, { x: 8.6, w: 1.15, y: 1.35, h: 2.5, ...ph, iz: "dokme", ir: "#241a16" }, { x: 11.7, w: 1.35, y: 0.95, h: 2.8, ...ph, c: "#d8d0c0", cm: "mermer", cg: 0.3, cik: 0.14, iz: "kapi", kr: kahve, kr2: "#7d472d" }, ...[1.9, 5.3, 8.6, 11.7].map((x) => ({ x, w: 1.1, y: 5.7, h: 1.9, ...ph, c: kahve, cg: 0.07, iz: "surme" }))].map((q) => ({ ...q, x: l - q.x }));
      else if (l > 8) w = [1.35, 5.7].flatMap((y) => dizi(l, Math.round(l / 3.3), { w: 1.15, y, h: y > 5 ? 1.9 : 2.5, ...ph, iz: y > 5 ? "surme" : "dokme", ir: "#241a16", c: y > 5 ? "#8a5236" : bz }, 0.8));
      cepheYap(S, "siva", a, b, g - ince, HC, w, { r: cr, kalin: 0.4 });
      for (const x of l > 8 ? [0.25, l - 0.25, ...(yolYuz ? [l - 10.1] : [])] : []) S.kutu("siva", [a[0] + d[0] * x + nn[0] * 0.03, a[1] + d[1] * x + nn[1] * 0.03], d, g - ince, 0.62, 0.16, HC, renk("#f4e8d8"), 1);
      if (yolYuz) for (const [x, en] of [[l - 5.3, 3.6], [l - 11.7, 2.7]]) { const c = (o2, y) => [a[0] + d[0] * x + nn[0] * o2, a[1] + d[1] * x + nn[1] * o2, y]; for (let e = 0; e < 5; e++) S.kutu("mermer", c(0.3 + (4 - e) * 0.17, 0).slice(0, 2), d, g - 0.8, en + (4 - e) * 0.62, 0.6 + (4 - e) * 0.34, 0.68 + (e + 1) * 0.185, renk("#b9b7b2"));
        const y0 = g + 4.42, q0 = c(0.05, 0), q1 = c(1.35, 0), h2 = en * 0.42; S.b("sacakCam").dort([q1[0] - d[0] * h2, q1[1] - d[1] * h2, y0], [q1[0] + d[0] * h2, q1[1] + d[1] * h2, y0], [q0[0] + d[0] * h2, q0[1] + d[1] * h2, y0 + 0.32], [q0[0] - d[0] * h2, q0[1] - d[1] * h2, y0 + 0.32], [0, 0, 1, 0, 1, 1, 0, 1]); S.kutu("demir", q1.slice(0, 2), d, y0 - 0.12, h2 * 2, 0.05, 0.16, renk("#23382f"), 1); for (const e of [-1, 0, 1]) S.kutu("demir", c(0.7, 0).slice(0, 2).map((v, z) => v + d[z] * h2 * e), nn, y0 + 0.08, 1.35, 0.04, 0.07, renk("#23382f"), 1); S.kutu("altinKusak", c(0.16, 0).slice(0, 2), d, y0 - 0.62, en * 0.72, 0.06, 0.42); }
    }); for (const [y, h2, c] of [[0.75, 0.14, 0.09], [4.55, 0.2, 0.1], [HC - 0.55, 0.16, 0.12], [HC - 0.3, 0.28, 0.32]]) S.silme("siva", cami, g - ince + y, h2, c, renk("#f4e8d8"));
    metalCati(S, { m: [-8, -11.2], u: [0.64, -0.768], L: 23.2, W: 18 }, g + HC + 0.05, { egim: 0.24, r: renk("#7e868d") });

    // Minare: kare kaide, yuvarlak gövde, kurşun külah
    { const c = [-10.7, 0.2], Tn = renk("#efe2cc"); S.kutu("siva", c, s, g + 4, 3.1, 3.1, HC - 2.2, cr); S.silme("siva", ccw(kutuP(c, s, 3.1, 3.1)), g + HC + 1.6, 0.25, 0.2, renk("#f4e8d8")); S.torna("kesme", c, [[1.45, g + HC + 1.8], [1.12, g + HC + 2.8]], 20, Tn, 2); S.torna("kesme", c, [[1.12, g + HC + 2.8], [1.02, g + 22]], 28, Tn, 2); S.kademe("mermer", c, [[1.02, g + 21.8], [1.16, g + 22], [1.16, g + 22.2], [1.32, g + 22.5], [1.5, g + 22.75], [1.72, g + 23.1], [1.78, g + 23.2], [1.78, g + 24.25], [1.86, g + 24.3], [1.86, g + 24.4], [1.66, g + 24.4], [1.66, g + 23.3], [0.8, g + 23.3]], 32, Tn); S.torna("kesme", c, [[0.92, g + 23.2], [0.86, g + 28.2]], 28, Tn, 2); S.kademe("mermer", c, [[0.86, g + 28], [1, g + 28.15], [1, g + 28.4], [1.1, g + 28.5]], 28, Tn); S.torna("kursun", c, [[1.12, g + 28.5], [0.55, g + 31.6], [0.03, g + 34.2]], 32, B, 4); S.alem(c, g + 34, 0.9); (S.serefe ||= []).push([...c, g + 24]); }

    // Hünkâr köşkü: yolun üstünden geçen beyaz ahşap kat, çift sütunlar
    { const y = g + 3.95, ah = { r: renk("#f6f3ec"), uv: 0.5, kalin: 0.2 }, pn = { t: "duz", c: "#fbf9f4", cg: 0.13, cik: 0.06, iz: "surme", denizlik: true }, q = ccw(kosk); q.forEach((a, i) => { const b = q[(i + 1) % q.length], l = uz(a, b); cepheYap(S, "lambri", a, b, y, 3.7, l > 6 ? dizi(l, Math.round(l / 1.75), { w: 0.95, y: 0.95, h: 1.8, ...pn }, 0.4) : [], ah); });
      for (const [e, h2, c] of [[-0.05, 0.3, 0.12], [3.45, 0.22, 0.16], [3.65, 0.16, 0.4]]) S.silme("duz", q, y + e, h2, c, renk("#fbf9f4")); { const Y = S.b("ahsapBeyaz"); Y.dort(...[kosk[0], kosk[1], kosk[2], kosk[3]].map((v) => [...v, y]), [0, 0, 5, 0, 5, 4, 0, 4]); } metalCati(S, { m: [-13, 7.1], u: [0.76, 0.65], L: 8.6, W: 11 }, y + 3.8, { egim: 0.2, r: renk("#7e868d") });
      const kol = (x, z) => { const h0 = S.h(x, z); S.kademe("mermer", [x, z], [[0.3, h0 - 0.2], [0.3, h0 + 0.22], [0.24, h0 + 0.3]], 18, renk("#f1ede4")); S.torna("siva", [x, z], [[0.19, h0 + 0.28], [0.165, y - 0.32]], 20, renk("#ffffff")); S.kademe("mermer", [x, z], [[0.17, y - 0.32], [0.25, y - 0.2], [0.27, y - 0.04]], 18, renk("#ffffff")); };
      const [a, b, c, d] = kosk, ara = (u2, v2, t) => [u2[0] + (v2[0] - u2[0]) * t, u2[1] + (v2[1] - u2[1]) * t]; for (const [u2, v2] of [[a, b], [d, c]]) for (const t of [0.3, 0.36, 0.72, 0.78]) { const m = ara(u2, v2, t), z = orta(kosk); kol(m[0] + (z[0] - m[0]) * 0.06, m[1] + (z[1] - m[1]) * 0.06); }
      const ar = ccw([ara(a, b, 0.8), b, c, ara(d, c, 0.8)]); temel(S, "siva", ar, g); govde(S, "siva", ar, g - ince, 4, (i, l) => (l > 6 ? [{ x: l / 2, w: 2.2, y: 0.02, h: 3.1, t: "yuvarlak", c: bz, cm: "mermer", iz: "yok" }] : []), { r: cr }); }

    // Lutfi Bey Kütüphanesi: sarı küfeki, yivli plasterler, pembe demir şebekeler, mermer su basmanı
    { const u = [0.79, 0.613], c = [-27.2, 5.4], q = ccw(kutuP(c, u, 9.4, 6.4)), y = g + 1.95, sr = renk("#f0d79c"), pm = "#c9758a", ko = (z) => S.kutu("kesme", z, u, y, 0.42, 0.42, 4.1, renk("#e9cd90")); S.kutup = q;
      const alt = ccw(kutuP(c, u, 9.9, 6.9)); temel(S, "mermer", alt, g, renk("#e4e2de")); S.duvar("mermer", alt, g - 0.2, y - 0.15, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mermer", r: renk("#e4e2de") }); S.silme("mermer", ccw(kutuP(c, u, 9.6, 6.6)), y - 0.2, 0.2, 0.22); S.b("mermer").duz(alt, null, y - 0.15);
      q.forEach((a, i) => { const b = q[(i + 1) % 4], l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [d[1], -d[0]], on = nn[1] < -0.5 && l > 8, wx = l > 8 ? [1.75, l / 2, l - 1.75] : [1.8, l - 1.8]; cepheYap(S, "kesme", a, b, y, 5, wx.map((x) => ({ x, w: 1.35, y: on && x === l / 2 ? 0.05 : 0.35, h: on && x === l / 2 ? 3.35 : 3.05, t: "yuvarlak", c: "#ead09a", cm: "kesme", cg: 0.2, cik: 0.1, iz: on && x === l / 2 ? "kapi" : "dokme", ir: pm, kr: "#c9758a", kr2: "#d98ba0" })), { r: sr, kalin: 0.4 });
        for (const x of l > 8 ? [0.22, 0.7, 2.9, 3.35, l - 3.35, l - 2.9, l - 0.7, l - 0.22] : [0.22, 0.7, l / 2 - 0.22, l / 2 + 0.22, l - 0.7, l - 0.22]) { const z = [a[0] + d[0] * x + nn[0] * 0.08, a[1] + d[1] * x + nn[1] * 0.08]; S.kutu("kesme", z, d, y, 0.34, 0.2, 3.85, renk("#ecd195")); for (const e of [-0.1, 0, 0.1]) S.kutu("kesme", [z[0] + d[0] * e + nn[0] * 0.1, z[1] + d[1] * e + nn[1] * 0.1], d, y + 0.3, 0.035, 0.03, 3.3, renk("#caa968"), 1); S.kutu("mermer", z, d, y + 3.85, 0.46, 0.3, 0.12, renk("#e8cd92")); for (const e of [-0.19, 0.19]) S.torna("mermer", [z[0] + d[0] * e + nn[0] * 0.12, z[1] + d[1] * e + nn[1] * 0.12], [[0.02, y + 3.72], [0.1, y + 3.74], [0.1, y + 3.88], [0.02, y + 3.9]], 14, renk("#e8cd92")); }
        if (on) { const m = [a[0] + d[0] * (l / 2) + nn[0] * 1.5, a[1] + d[1] * (l / 2) + nn[1] * 1.5]; for (let e = 0; e < 10; e++) S.kutu("mermer", [m[0] - d[0] * (0.4 + e * 0.3) - nn[0] * 0.5, m[1] - d[1] * (0.4 + e * 0.3) - nn[1] * 0.5], d, g - 0.4, 0.32, 1.7, 0.4 + 1.8 - e * 0.185, renk("#d9d6d0")); S.kutu("mermer", [m[0] + d[0] * 0.7 - nn[0] * 0.5, m[1] + d[1] * 0.7 - nn[1] * 0.5], d, g - 0.4, 2, 1.7, 2.2, renk("#d9d6d0")); } });
      for (const [e, h2, cc] of [[4, 0.25, 0.1], [4.35, 0.12, 0.14], [4.65, 0.14, 0.28], [4.82, 0.26, 0.45]]) S.silme("kesme", q, y + e, h2, cc, renk("#ecd195")); S.duvar("kesme", q, y + 5, y + 5.75, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme", r: sr }); S.silme("mermer", q, y + 5.7, 0.16, 0.12); metalCati(S, { m: c, u, L: 9.2, W: 6.2 }, y + 5.6, { egim: 0.3 }); for (const e of [-2.8, 0, 2.8]) S.alem([c[0] + u[0] * e, c[1] + u[1] * e], y + 6.35, 0.7); }

    // Fatma Hanım Sultan açık türbesi: yüksek kaide, sekiz sütun, tunç şebeke, tel kubbe
    { const u = [0.77, 0.638], c = [-23.8, -13.4], y = g + 2.75, q = ccw(kutuP(c, u, 6.1, 6.1)), mr = renk("#dcdedd"); temel(S, "kesme", q, g, renk("#cfd0cc")); S.duvar("kesme", q, g - 0.3, y, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kesme", r: renk("#cfd0cc") }); S.silme("mermer", q, y - 0.12, 0.2, 0.1, mr);
      q.forEach((a, i) => { const b = q[(i + 1) % 4], l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; cepheYap(S, "mermer", a, b, y, 4.7, [1.6, l - 1.6].flatMap((x) => [{ x, w: 1.35, y: 0.25, h: 2.15, t: "sivri", c: "#e4e5e3", cm: "mermer", cg: 0.1, iz: "lokma", ir: "#39433d", ara: 0.13 }, { x, w: 2.2, y: 2.62, h: 1.35, t: "sivri", c: "#e4e5e3", cm: "mermer", cg: 0.12, cik: 0.1, iz: "lokma", ir: "#39433d", ara: 0.13 }]), { r: mr, kalin: 0.4, cam: false, uv: 0.3 });
        for (const x of [0.12, l / 2]) { const z = [a[0] + d[0] * x + d[1] * 0.06, a[1] + d[1] * x - d[0] * 0.06]; S.torna("mermer", z, [[0.17, y], [0.15, y + 2.1]], 8, renk("#c6cbc6")); S.kademe("mermer", z, [[0.15, y + 2.1], [0.3, y + 2.5], [0.3, y + 2.62]], 8, renk("#e0d6b8")); } });
      S.silme("mermer", q, y + 4.62, 0.2, 0.16, mr); { const r = 2.75, y0 = y + 4.8, dm = renk("#aab0ae"); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832; let e = null; for (let j = 0; j <= 10; j++) { const t = (j / 10) * 1.5, z = [c[0] + Math.cos(a) * r * Math.cos(t), c[1] + Math.sin(a) * r * Math.cos(t), y0 + r * 0.92 * Math.sin(t)]; if (e) cubuk(S, "demir", e, z, 0.022, dm); e = z; } } for (const t of [0, 0.35, 0.75, 1.1]) for (let i = 0; i < 32; i++) { const f = (k2) => [c[0] + Math.cos((k2 / 32) * 6.2832) * r * Math.cos(t), c[1] + Math.sin((k2 / 32) * 6.2832) * r * Math.cos(t), y0 + r * 0.92 * Math.sin(t)]; cubuk(S, "demir", f(i), f(i + 1), t ? 0.018 : 0.045, dm); } S.torna("demir", c, [[0.1, y0 + 2.5], [0.17, y0 + 2.75], [0.06, y0 + 2.95], [0.02, y0 + 3.5]], 12, renk("#5fae97")); } lahit(S, c, n, y, { L: 2.4 }); }

    // Basamaklar: açık taş, koyu kenar şeridi
    const basamak = (i0, i1, en) => { for (let i = i0 + 1; i <= i1; i++) { const a = yol[i - 1], b = yol[i], l = uz(a, b), w = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], dz = b[2] - a[2], N = Math.max(1, Math.round(Math.abs(dz) / 0.165)), t = l / N; for (let e = 0; e < N; e++) { const z = a[2] + (dz * (e + (dz > 0 ? 1 : 0))) / N, m = (e + 0.5) * t, c = [a[0] + w[0] * m, a[1] + w[1] * m]; S.kutu("andezit", c, w, z - 0.7, t + 0.02, en, 0.72, renk("#c9c8c4")); const k2 = m + (dz > 0 ? -t / 2 + 0.16 : t / 2 - 0.16); S.kutu("andezit", [a[0] + w[0] * k2, a[1] + w[1] * k2], w, z - 0.2, 0.33, en + 0.02, 0.226, renk("#6f7174")); } } }; basamak(0, 3, 4.9); basamak(6, 8, 4.6);
    // Yolun iki yanı: moloz taş istinat duvarı, üstünde demir parmaklık; yanında krom küpeşte
    const yan = (pts, H2, par) => bahceUst(S, pts, H2, par); yan([[13.4, 22], [6, 18.6], [-2.2, 15.4], [-6, 14.2]], 2.5, 1.1); yan([[-24.6, 0.4], [-30.8, -5.6], [-40, -9.6]], 1.9, 1.2);
    for (const [i, e] of [[1, -1.9], [2, -1.9], [7, 1.8]]) { const a = yol[i - 1], b = yol[i], l = uz(a, b), w = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], f = (t, h2) => [a[0] + (b[0] - a[0]) * t - w[1] * e, a[1] + (b[1] - a[1]) * t + w[0] * e, a[2] + (b[2] - a[2]) * t + h2]; for (const h2 of [0.5, 0.95]) cubuk(S, "krom", f(0, h2), f(1, h2), 0.026); for (let t = 0; t <= 1.001; t += 1 / Math.max(1, Math.round(l / 1.6))) cubuk(S, "krom", f(t, -0.1), f(t, 0.95), 0.022); }

    // Cümle kapısı: küfeki ayaklar, mermer söve, kiremit harpuşta
    { const c = kapi, l = uz(yol[0], yol[1]), w = [(yol[1][0] - yol[0][0]) / l, (yol[1][1] - yol[0][1]) / l], u = [-w[1], w[0]], y = zG, kf = renk("#c4beb0"); for (const e of [-1, 1]) { S.kutu("kesme", [c[0] + u[0] * e * 2.75, c[1] + u[1] * e * 2.75], u, y - 1, 2.1, 0.95, 5.3, kf); S.kutu("mermer", [c[0] + u[0] * e * 1.82, c[1] + u[1] * e * 1.82], u, y - 0.1, 0.46, 1.2, 3.45, renk("#d3cfc6")); S.kutu("mermer", [c[0] + u[0] * e * 1.82, c[1] + u[1] * e * 1.82], u, y + 3.3, 0.62, 1.32, 0.16, renk("#d3cfc6")); }
      S.kutu("kesme", c, u, y + 3.45, 7.6, 0.95, 0.95, kf); S.kutu("mermer", c, u, y + 3.44, 4.1, 1.12, 0.34, renk("#d3cfc6")); S.silme("kesme", ccw(kutuP(c, u, 7.6, 0.95)), y + 4.25, 0.2, 0.16, kf); S.kirma({ m: c, u, L: 7.6, W: 1 }, y + 4.45, { tasma: 0.32, baca: false }); S.levha("AZİZ MAHMUT HÜDAİ HZ.", [c[0] - w[0] * 0.58, c[1] - w[1] * 0.58], [-w[0], -w[1]], y + 3.9, 3.6, 0.42, "#c4beb0", "#33322e"); S.lambaNok.push([c[0] - w[0] * 2, c[1] - w[1] * 2, y + 3.1]); }

    // Müştemilat: çeşmeli taş duvarın üstünde beyaz ahşap ev
    { const q = ccw(ev), y = zG - 0.3, us = y + 4.7; temel(S, "kesme", q, y);
      q.forEach((a, i) => { const b = q[(i + 1) % 4], l = uz(a, b), sokak = l > 8 && ((b[1] - a[1]) / l) * 0.87 + (-(b[0] - a[0]) / l) * 0.49 > 0.7; cepheYap(S, sokak ? "kesme" : "almasik", a, b, y, 4.7, sokak ? [{ x: l - 3.2, w: 1.75, y: 0.75, h: 2.35, t: "sivri", c: "#efe7d6", cm: "mermer", cg: 0.24, cik: 0.1, iz: "yok" }, { x: l - 6.4, w: 1.25, y: 0.75, h: 1.85, t: "sivri", c: "#efe7d6", cm: "mermer", cg: 0.2, cik: 0.1, iz: "yok" }, { x: 1.6, w: 0.32, y: 1.9, h: 1.1, t: "duz", c: "#efe7d6", cm: "mermer", cg: 0.08, iz: "yok" }, { x: 2.7, w: 0.32, y: 1.9, h: 1.1, t: "duz", c: "#efe7d6", cm: "mermer", cg: 0.08, iz: "yok" }] : [], { r: renk(sokak ? "#ebe0ca" : "#e2d6c4"), kalin: 0.6, camAd: "mermer", uv: sokak ? 0.25 : 0.5 });
        if (sokak) { const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [d[1], -d[0]], z = (x, o2) => [a[0] + d[0] * x + nn[0] * o2, a[1] + d[1] * x + nn[1] * o2]; for (const [x, w2] of [[l - 3.2, 3], [l - 6.4, 2.2]]) { S.kutu("mermer", z(x, 0.35), d, y - 0.3, w2, 0.75, 0.85, renk("#d8d0bf")); S.kutu("mermer", z(x, -0.35), d, y + 1.35, 0.55, 0.1, 0.75, renk("#f1ede4")); S.torna("altin", z(x, -0.22), [[0.035, y + 1.55], [0.05, y + 1.62], [0.02, y + 1.68]], 10); } S.kutu("altinKusak", z(l - 3.2, 0.06), d, y + 3.45, 1.5, 0.05, 0.46); S.silme("kesme", q, y + 4.35, 0.3, 0.16, renk("#ebe0ca")); } });
      govde(S, "lambri", q, us, 3.6, (i, l) => dizi(l, Math.round(l / 1.65), { w: 0.92, y: 0.85, h: 1.85, t: "duz", c: "#fbf9f4", cg: 0.14, cik: 0.06, iz: "surme", denizlik: true }, 0.35), { r: renk("#f4f0e8"), uv: 0.5, kalin: 0.2 }); for (const [e, h2, c] of [[0, 0.22, 0.12], [3.35, 0.2, 0.18], [3.55, 0.14, 0.5]]) S.silme("duz", q, us + e, h2, c, renk("#fbf9f4")); S.kirma({ m: orta(q), u: [(ev[2][0] - ev[1][0]) / uz(ev[1], ev[2]), (ev[2][1] - ev[1][1]) / uz(ev[1], ev[2])], L: 11.6, W: 5.4 }, us + 3.75, { tasma: 0.55, baca: false }); }
    // Kapının sağındaki dikdörtgen çerçeveli çeşme
    { const a = [13.8, 23.4], b = [10.6, 28.4], l = uz(b, a); cepheYap(S, "kesme", b, a, S.h(13, 25), 3.9, [{ x: l / 2, w: 1.7, y: 0.45, h: 2, t: "duz", c: "#ddd5c6", cm: "mermer", cg: 0.26, cik: 0.12, iz: "yok" }], { r: renk("#e2d8c6"), kalin: 0.6, camAd: "mermer" }); }

    // Cennet Efendi Türbesi: koyu ahşap kaplama, kemerli demir şebekeler
    { const q = ccw([[21.1, 16.1], [25.5, 7.9], [28.7, 9.6], [24.3, 17.8]]), y = S.h(24.5, 12.8), kr = "#5b2f1d"; temel(S, "kesme", q, y + 0.2); govde(S, "lambri", q, y + 0.2, 4, (i, l, a, b) => (l > 8 && a[0] + b[0] < 48 ? [{ x: 1.15, w: 1.5, y: 0.05, h: 2.3, t: "duz", c: kr, iz: "kapi", kr: "#6b2f1c" }, { x: 1.15, w: 1.5, y: 2.75, h: 0.85, t: "yuvarlak", c: kr, iz: "dokme" }, ...[3.1, 4.5, 6, 7.3, 8.5].map((x) => ({ x, w: 1, y: 0.75, h: 2.7, t: "yuvarlak", c: kr, cg: 0.1, iz: "dokme" }))] : []), { r: renk("#8a4a2e"), uv: 0.5, kalin: 0.2 }); metalCati(S, { m: orta(q), u: [-0.473, 0.881], L: 9.4, W: 3.7 }, y + 4.25, { egim: 0.25, r: renk("#56605c") }); }

    // Hazire: mermer pehleler, silindir şahideler
    for (const [p, q, e] of [[2.4, 9.9, 1], [4.6, 10.6, 0], [6.6, 9.8, 1], [8.8, 10.7, 1], [10.9, 9.9, 0], [13.2, 10.6, 1], [15.4, 9.9, 1], [5.6, 12.6, 0], [9.6, 12.9, 1], [12.4, 12.8, 0]]) { const c = T(p, q); lahit(S, c, n, S.h(...c), { L: 1.7, W: 0.7, H: 0.22, bas: 1.35 + ((p * 7) % 5) * 0.09, kavuk: !!e }); }
    for (const [p, q, r] of [[3.4, 9.6, 0.55], [7.7, 9.7, 0.42], [12, 9.6, 0.6], [14.4, 11.6, 0.8], [1.6, 11, 0.7]]) { const c = T(p, q); (S.caliL ||= []).push([...c, r]); }
    feneri(S, [16.6, 20.8]); feneri(S, [-24, 2.6]); S.lambaNok.push([...T(-1.8, 6.6), P + 2.8]);
    camekanYap(S, o);
  }
  return o;
}

/* İki nokta arasında ince çubuk */
export function cubuk(S, ad, a, b, r, c = B, kenar = 6) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); if (l < 1e-4) return; const w = d.map((x) => x / l), k = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], u = [w[1] * k[2] - w[2] * k[1], w[2] * k[0] - w[0] * k[2], w[0] * k[1] - w[1] * k[0]], lu = Math.hypot(...u); u.forEach((x, i) => (u[i] = x / lu)); const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]], Y = S.b(ad), i0 = Y.p.length / 3;
  for (let i = 0; i <= kenar; i++) { const t = (i / kenar) * 6.28319, n = [0, 1, 2].map((z) => u[z] * Math.cos(t) + v[z] * Math.sin(t)); for (const [q, e] of [[a, 0], [b, 1]]) Y.v(q[0] + n[0] * r, q[1] + n[1] * r, q[2] + n[2] * r, [n[0], n[2], -n[1]], i / kenar, e * l, c); }
  for (let i = 0; i < kenar; i++) { const e = i0 + i * 2; Y.i.push(e, e + 2, e + 3, e, e + 3, e + 1); }
}
function bahceUst(S, p, H, par) {
  for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = uz(a, b), N = Math.max(1, Math.round(L / 2)), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let k = 0; k < N; k++) { const c = [a[0] + u[0] * L * ((k + 0.5) / N), a[1] + u[1] * L * ((k + 0.5) / N)], y = Math.min(S.h(c[0] + u[1] * 1.2, c[1] - u[0] * 1.2), S.h(...c)), h = L / N / 2; S.kutu("molozTugla", c, u, y - 1.2, L / N + 0.04, 0.5, H + 1.2); S.kutu("mermer", c, u, y + H, L / N + 0.06, 0.68, 0.14, renk("#d6d2c8")); direkHat(S, [[c[0] - u[0] * h, c[1] - u[1] * h], [c[0] + u[0] * h, c[1] + u[1] * h]], y + H + 0.14, par, "#1c2321"); } }
}

/* ---- Vitraylı camekân: yeşil demir, camlı beşik çatı, yelpaze vitray alınlık ---- */
function camekanYap(S, o) {
  const { T, P, s, n, camekan: k } = o, yes = renk("#1f4a37"), g = P, H = 2.75, q1 = k.q1, p0 = k.p0, orta2 = p0 / 2, R = -p0 / 2, kemer = (t) => [orta2 - R * Math.cos(t), H + 0.35 + 0.95 * Math.sin(t)], N = 14, V = (p, q, h) => [...T(p, q), g + h], c = (a, b, r, ad = "yesilDemir", rr = yes) => cubuk(S, ad, a, b, r, rr);
  // Ön yüz: kapı açıklığı, camlı yan kanatlar
  for (const p of [p0, -2.8, -0.72, -0.04]) S.kutu("yesilDemir", T(p, q1), s, g, 0.09, 0.09, H + 0.35, yes, 1); for (const [a, b] of [[p0, -2.8], [-0.72, -0.04]]) { const m = T((a + b) / 2, q1), w = Math.abs(b - a); S.kutu("yesilDemir", m, s, g, w, 0.05, 1.05, yes, 1); S.kutu("yesilDemir", T((a + b) / 2, q1 + 0.03), s, g + 0.14, w - 0.2, 0.04, 0.74, renk("#285a44"), 1); S.kutu("camI", m, s, g + 1.08, w, 0.015, H - 1.1); for (const [x1, y1, x2, y2] of [[a, 1.1, b, 1.75], [b, 1.1, a, 1.75], [a, 1.8, b, 1.8], [a, 2.4, b, 2.4]]) c(V(x1, q1, y1), V(x2, q1, y2), 0.014); }
  S.kutu("duz", T(orta2, q1 + 0.07), s, g + H - 0.38, 3.45, 0.07, 0.72, renk("#1b2230"), 1); S.levha("AZİZ MAHMUD HÜDÂYÎ TÜRBESİ", T(orta2, q1 + 0.12), n, g + H - 0.34, 3, 0.5, "#1b2230", "#f3f1ec"); S.levha("Edeple gelen, lütufla gider", T(-0.38, q1 + 0.09), n, g + 1.4, 0.56, 0.5, "#f6f3ee", "#8c2f2a");
  // Yan camlar ve kapı söveleri
  for (let q = 0; q <= q1 + 0.01; q += q1 / 5) S.kutu("yesilDemir", T(p0, q), n, g, 0.07, 0.07, H + 0.35, yes, 1); S.kutu("yesilDemir", T(p0, q1 / 2), n, g, q1, 0.05, 0.95, yes, 1); S.kutu("camI", T(p0, q1 / 2), n, g + 0.95, q1, 0.015, H - 0.6); for (const h of [1.75, 2.4, H + 0.3]) S.kutu("yesilDemir", T(p0, q1 / 2), n, g + h, q1, 0.05, 0.05, yes, 1); for (const q of [0, q1]) S.kutu("yesilDemir", T(orta2, q), s, g + H + 0.3, -p0, 0.08, 0.09, yes, 1);
  // Camlı beşik çatı
  for (let i = 0; i < N; i++) { const [a, ha] = kemer((i / N) * Math.PI), [b, hb] = kemer(((i + 1) / N) * Math.PI); S.b("camI").dort(V(a, 0, ha), V(a, q1, ha), V(b, q1, hb), V(b, 0, hb), [0, 0, 1, 0, 1, 1, 0, 1]); for (const q of [0, q1 / 3, (2 * q1) / 3, q1]) c(V(a, q, ha), V(b, q, hb), q === q1 ? 0.045 : 0.026); if (i % 2 === 0) c(V(a, 0, ha), V(a, q1, ha), 0.02); }
  // Yelpaze vitray alınlık: mavi zemin, kırmızı ve yeşil üçgenler
  const M = V(orta2, q1, H + 0.36), D2 = ["vMavi", "vMavi2", "vKirmizi", "vMavi", "vYesil", "vMavi2"]; for (let i = 0; i < N; i++) { const f = (t, z) => { const [p, h] = kemer(t); return V(orta2 + (p - orta2) * z, q1, H + 0.36 + (h - H - 0.36) * z); }, a = (i / N) * Math.PI, b = ((i + 1) / N) * Math.PI, ad = D2[i % 6]; S.b(i % 2 ? "vMavi" : "vMavi2").dort(M, f(b, 0.62), f(a, 0.62), M, [0, 0, 1, 0, 1, 1, 0, 1]); const o1 = f((a + b) / 2, 0.98); S.b(ad).dort(f(a, 0.62), f(b, 0.62), o1, o1, [0, 0, 1, 0, 1, 1, 0, 1]); S.b("vMavi").dort(f(a, 0.62), o1, f(a, 0.98), f(a, 0.62), [0, 0, 1, 0, 1, 1, 0, 1]); S.b("vMavi2").dort(f(b, 0.62), f(b, 0.98), o1, f(b, 0.62), [0, 0, 1, 0, 1, 1, 0, 1]); c(M, f(a, 1), 0.012, "krom"); c(f(a, 0.62), f(b, 0.62), 0.014, "krom"); c(f(a, 0.62), o1, 0.012, "krom"); c(f(b, 0.62), o1, 0.012, "krom"); }
  // Ferforje saçak ve arkadaki türbedar odası duvarı
  for (let e = 0; e < 9; e++) { const p = p0 - 0.1 + ((e + 0.5) * (-p0 + 0.2)) / 9; S.b("yesilDemir").geo(new THREE.TorusGeometry(0.1, 0.013, 5, 16, 5), new THREE.Matrix4().makeRotationY(Math.atan2(n[0], -n[1])).setPosition(T(p, q1 + 0.35)[0], g + H + 0.2, -T(p, q1 + 0.35)[1]), yes); } S.kutu("yesilDemir", T(orta2, q1 + 0.3), s, g + H + 0.34, -p0 + 0.5, 0.75, 0.05, yes, 1);
  { const a = T(0, 0), b = T(p0 - 0.1, 0); cepheYap(S, "siva", b, a, g, 4.4, [{ x: 2.3, w: 0.95, y: 0.02, h: 2.25, t: "duz", c: "#d9d5cc", cm: "mermer", cg: 0.18, iz: "kapi", kr: "#6b3a24", kr2: "#7d472d" }], { r: renk("#ecd3bf"), kalin: 0.25 }); }
}
