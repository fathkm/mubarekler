// NÛREDDİN CERRÂHÎ TÜRBESİ (Karagümrük, Cerrâhî Âsitânesi): sokak yüzündeki mermer çerçeveli, yeşil tel kafesli niyaz penceresi ve kitâbesi.
// Dayanak: Commons'taki tek serbest fotoğraf (Jerrahi.jpg, Onerazan, CC BY-SA 3.0). Pencerenin oranları o fotoğrafın kamera çözümünden, yapının sınırı ve yönü haritadan.
// Tahminler: pencerenin yüz üzerindeki yeri, yapının yüksekliği, saçağı ve damı. Fotoğrafta görünmeyen yüzler sade bırakıldı; içi görülemediği için yapılmadı.
// Yerel eksen: a cepheye bakanın sağına (doğu), b sokağa (güney), h yukarı; (0, 0) pencerenin dibi.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, aralikAc } from "./cimcime-ortak.js";
import { silmeCok } from "./surici-orgu.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { iz } from "./bulut-c-ortak.js";
import { ters, doseme } from "./bulut-e-ortak.js";
import { renk } from "./yapi.js";
import { ncMalzeme, LEVHA } from "./nureddin-cerrahi-doku.js";

const AZ = 167.1, SOL = -6.05, SAG = 6.05, HD = 1.58, HS = 5.0, KY = 0.09; // yüzün uçları, kırmızı eteğin üstü, saçak altı, kaldırım payı
const R = { sari: renk("#bd9c62"), kirmizi: renk("#814344"), bant: renk("#163637"), mermer: T_(["#f0eeec", "#e9e7e6", "#f5f3f1"]), yesil: renk("#11393b"), sutun: renk("#c9c7c7"), bas: renk("#aaa6a3"), kiremit: T_(["#a8583f", "#9a4e39", "#b56a4d", "#8b4a38"]), kaldirim: T_(["#b3afa8", "#a7a39c", "#bdb9b1"]), harc: renk("#c9c4ba") };
const W = 0.693, H0 = 0.9, HY = 2.33; // pencere yarı eni, eşiği, omuz yüksekliği

export function nureddinCerrahi(S) {
  const X = eksen(S, [0.4, -4.85], AZ, [9, 7], KY), { P, ab, W: V, g, hat, pol, Q, n: n0, t: t0 } = X, cep = !!S.cep;
  const EV = [[SOL, 0], [SAG, 0], ab(6.1, 6.5), ab(-6.9, 3.0)]; // haritadaki sınır
  const o = sahneO(S, X, {
    yari: 5, tepe: 6, icMalzeme: () => ncMalzeme(S.cep), icKat: g, merkez: P(0, -3), hedefKay: [n0[0] * 3, n0[1] * 3], bakisAyar: { u: -0.2, e: 0.03, d: 5.4, dik: { s: -0.12, e: 0.05, d: 7.8 } }, yayDar: [-10, 10],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b > -9 && b < 0.35 && a > -7 && a < 7) return false; if (b >= 0.35 && b < 7 && a > -9 && a < 9) return true; return undefined; },
    dolu: [pol(EV)], sil: (b) => Math.hypot(b.m[0], b.m[1]) < 2.6, alan: [["tasZ", Q(SOL, SAG, 0, 1.6)]], yuru: [...P(1.5, 4.6), ...P(0, 1.2)]
  });
  o.ziyaret = () => [
    { yol: [V(3.4, 5.4, 1.7), V(2.2, 4.4, 1.65)], bak: V(0, 0, 1.9), ad: "Nûreddin Cerrâhî Türbesi", yazi: "Karagümrük’teki tekkenin sokağa bakan yüzüdür. Türbe ile zikir salonu aynı çatı altındadır. Elde yalnız bu pencerenin fotoğrafı bulunduğundan, yüzün geri kalanı sade bırakıldı; pencerenin duvardaki yeri yaklaşıktır." },
    { yol: [V(1.3, 3.2, 1.65), V(0.35, 2.35, 1.65)], bak: V(0, 0, 2.5), ad: "Kitâbe", yazi: "Yeşil levhada “Kutbü’l-ârifîn Hazret-i Şeyh Nûreddin el-Cerrâhî, kuddise sırruh” yazılıdır. Altındaki 1211 tarihi 1796-97 yıllarına denk gelir. Yazı, fotoğraftaki hattın izinden çizildi." },
    { yol: [V(0.15, 1.8, 1.65), V(0, 1.3, 1.62)], bak: V(0, 0, 1.6), ad: "Niyaz penceresi", yazi: "Yeşil tel kafesin ardı türbedir. Kaynağa göre Nûreddin Cerrâhî’nin sandukası yaldızlı bir şebekeyle çevrilidir; yanında yolun büyüklerine ait otuza yakın sanduka daha vardır. İçini gösteren serbest bir fotoğraf bulunamadığı için ziyaret pencerenin önünde biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "nc", o, R.mermer, R.harc, 1721); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, M0 = hat([0, 0], [1, 0]), mer = (k = 1) => kar(sec(R.mermer), k * (0.98 + r() * 0.04));

  /* ---------- Kafesin biçimi: düz yanlar, içbükey omuz, küçük diş, basık kemer ---------- */
  const yay = (() => { const L = []; for (let i = 0; i <= 5; i++) { const f = (i / 5) * PI / 2; L.push([-W + 0.128 * Math.sin(f), HY + 0.117 * (1 - Math.cos(f))]); } L.push([-0.505, 2.447]); const w = 0.505, h = 0.243, q = (w * w + h * h) / (2 * h); for (let i = 1; i < 24; i++) { const u = -w + (i / 24) * 2 * w; L.push([u, 2.447 + Math.sqrt(q * q - u * u) - q + h]); } return [...L, ...L.slice(0, 7).map(([u, y]) => [-u, y]).reverse()]; })();
  const ALT = (() => { const L = [[-0.315, 0], [-0.262, 0.03], [-0.215, 0.085], [-0.185, 0.14], [-0.15, 0.17], [-0.115, 0.19], [-0.09, 0.235], [-0.07, 0.3], [-0.04, 0.35], [0, 0.368]]; return [...L, ...L.slice(0, -1).map(([u, h]) => [-u, h]).reverse()].map(([u, h]) => [u - 0.012, H0 + h]); })();
  const DIS = [[-W, H0], ...yay, [W, H0]], KAFES = [[-W, H0], ...ALT, [W, H0], ...yay.slice().reverse()];

  function pencere() {
    const M = M0, F = 1.035, HT = 3.06, m = "ncMermer", uv = (k) => (u, h) => [u / 2.6 + k, h / 2.6 + k * 0.7], dl = [...DIS, DIS[0]].reverse();
    // Çerçeve: üstte tek levha, altında iki söve; derz omuz hizasında
    pano(m, M, [[-F, HY], ...yay, [F, HY], [F, HT], [-F, HT]], 0.03, R.mermer[0], uv(0.13)); for (const s of [-1, 1]) { pano(m, M, s < 0 ? D4(-F, -W, H0, HY - 0.004) : D4(W, F, H0, HY - 0.004), 0.028, R.mermer[1], uv(0.4 + s * 0.2)); kutu("ncDuz", M, s * (F + W) / 2, HY - 0.005, F - W, 0.01, 0, 0.018, kar(R.mermer[1], 0.55)); }
    yanlar(m, M, dl, 0.03, -0.03, kar(R.mermer[1], 0.72)); yanlar("ncDuz", M, dl, -0.03, -0.24, renk("#3a3c40")); for (const [a, b, c, d] of [[-F, -F, H0, HT], [F, F, HT, H0]]) S.b(m).dort(M(a, c, 0), M(b, d, 0), M(b, d, 0.03), M(a, c, 0.03), [0, 0, 0.6, 0, 0.6, 0.02, 0, 0.02], kar(R.mermer[1], 0.9)); S.b(m).dort(M(-F, HT, 0.03), M(F, HT, 0.03), M(F, HT, 0), M(-F, HT, 0), [0, 0, 0.6, 0, 0.6, 0.02, 0, 0.02], R.mermer[1]);
    // Dış silme ve levhanın içindeki ince çizgi
    profil(Y("Mermer"), M, [[-F + 0.03, H0], [-F + 0.03, HT - 0.03], [F - 0.03, HT - 0.03], [F - 0.03, H0]], [[-0.03, 0.03, 0.8], [-0.022, 0.05, 1], [0.008, 0.052, 1.03], [0.018, 0.034, 0.7]], R.mermer[2]); for (const w of [0.93]) for (const L of [[[-w, HY + 0.02], [-w, 3.0], [w, 3.0], [w, HY + 0.02]]]) profil(Y("Mermer"), M, L, [[-0.008, 0.03, 0.72], [0, 0.038, 1.02], [0.008, 0.03, 0.72]], R.mermer[0]);
    // Köşebentler ve levhanın iki ucundaki yaprak
    for (const s of [-1, 1]) { pano("ncDal", M, D4(s < 0 ? -0.885 : 0.755, s < 0 ? -0.755 : 0.885, 2.862, 2.992), 0.034, [1, 1, 1], (u, h) => [(s < 0 ? u + 0.885 : 0.885 - u) / 0.13, 1 - (2.992 - h) / 0.13]); pano("ncUc", M, D4(s < 0 ? -0.755 : 0.675, s < 0 ? -0.675 : 0.755, 2.825, 2.905), 0.034, [1, 1, 1], (u, h) => [(s < 0 ? -0.675 - u : u - 0.675) / 0.08, (h - 2.825) / 0.08]); }
    // Kitâbe levhası
    { const w = 0.683, h0 = 2.742, h1 = 2.982, p = LEVHA.map(([x, y]) => [(x / 1000 - 1) * w, h1 - (y / 330) * (h1 - h0)]).reverse(); pano("ncLevha", M, p, 0.062, [1, 1, 1], (u, h) => [(u + w) / (2 * w), (h - h0) / (h1 - h0)]); yanlar("ncBoya", M, [...p, p[0]].reverse(), 0.062, 0.03, kar(R.yesil, 0.8)); }
    // İki yanda yeşil halkalı boş mermer daireler
    for (const s of [-1, 1]) { const D = (q) => Array.from({ length: 41 }, (_, i) => [s * 0.578 + q * Math.cos((i / 40) * 2 * PI), 2.609 + q * Math.sin((i / 40) * 2 * PI)]); profil(Y("Boya"), M, D(0.11), [[-0.016, 0.03, 0.7], [-0.014, 0.052, 0.95], [0.01, 0.054, 1.05], [0.017, 0.032, 0.7]], R.yesil, { kapali: true }); pano(m, M, D(0.098).slice(0, 40), 0.036, kar(R.mermer[0], 0.9), uv(0.8)); }
    kafes(M); esik(M); for (const s of [-1, 1]) sutunce(M, s * 1.09);
  }
  function kafes(M) {
    const z = -0.02, c = R.yesil; pano("ncTel", M, KAFES, z, [1, 1, 1], (u, h) => [u / 0.136, h / 0.136]);
    const iç = (L, k) => L.map(([u, h]) => [u, h]).map(([u, h], i, A) => { const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [u + (dy / l) * k, h - (dx / l) * k]; });
    profil(Y("Boya"), M, iç([[-W, H0], [-W, HY], ...yay.slice(1, -1), [W, HY], [W, H0]], 0.015), [[-0.015, z - 0.03, 0.6], [-0.013, z + 0.036, 0.95], [0.009, z + 0.04, 1.08], [0.015, z, 0.65]], c); // dış lama
    profil(Y("Boya"), M, ALT, [[-0.014, z, 0.7], [-0.012, z + 0.035, 1], [0.012, z + 0.035, 1.05], [0.014, z, 0.7]], c); for (const s of [-1, 1]) kutu("ncBoya", M, s * (W + 0.32) / 2, H0, W - 0.3, 0.032, z - 0.02, z + 0.04, c);
    for (const h of [H0 + 0.5, H0 + 0.985]) kutu("ncBoya", M, 0, h - 0.014, 2 * W - 0.03, 0.028, z - 0.01, z + 0.03, kar(c, 0.95));
    // Aralıktan görünen iç parmaklık; ardı loş
    for (let u = -0.28; u <= 0.281; u += 0.07) cubuk(S, "ncBoya", M(u, H0, -0.17), M(u, H0 + 0.4, -0.17), 0.009, kar(c, 0.5), 5); kutu("ncBoya", M, 0, H0 + 0.07, 0.6, 0.02, -0.18, -0.16, kar(c, 0.6)); for (let u = -0.245; u < 0.25; u += 0.07) kutu("ncDuz", M, u, H0 + 0.06, 0.036, 0.04, -0.17, -0.145, renk("#6b6a68"));
    pano("ncIcI", M, D4(-W, W, H0, 2.7), -0.5, [1, 1, 1], (u, h) => [(u + W) / (2 * W), (h - H0) / 1.8]); yanlar("ncKara", M, [...DIS, DIS[0]].reverse(), -0.2, -0.5, [1, 1, 1]);
  }
  function esik(M) {
    const F = 1.035; kutu("ncMermer", M, 0, 0.725, 2 * F, 0.175, -0.24, 0.05, R.mermer[2]); kutu("ncDuz", M, 0, 0.712, 2 * F, 0.014, 0, 0.02, kar(R.mermer[0], 0.55));
    for (const [a, b] of [[-F, -0.605], [-0.6, 0.035], [0.04, 0.66], [0.665, F]]) pano("ncMermer", M, D4(a + 0.002, b - 0.002, -0.02, 0.712), 0.026, kar(mer(0.94), 1), (u, h) => [u / 2.6 + a, h / 2.6]); kutu("ncDuz", M, 0, -0.1, 2 * F, 0.82, 0, 0.02, kar(R.mermer[0], 0.55));
    iz(T, "ncIz", M, D4(-F, F, -0.02, 0.88), -0.02, 0.9, 0.052, { en: 3, c: [0.8, 0.8, 0.8] });
  }
  // Duvara yaslanan ince sütunce: topuzlu başlık, sarkık kaide; yere inmez
  function sutunce(M, u) {
    const p = M(u, 0, 0.085).slice(0, 2), n = cep ? 12 : 22, z = (L) => L.map(([q, h]) => [q, g + h]), kat = (K) => K.forEach((L, i) => { S.torna("ncDuz", p, z(L), n, kar(R.bas, 0.94 + 0.08 * (i % 2))); const e = K[i + 1]; if (e) S.torna("ncDuz", p, z([L.at(-1), e[0]]), n, kar(R.bas, 0.8)); }); S.torna("ncMermer", p, z([[0.042, 0.93], [0.041, 1.6], [0.039, 2.37]]), n, R.sutun);
    S.torna("ncBoya", p, z([[0.046, 2.355], [0.05, 2.365], [0.046, 2.378]]), n, kar(R.bant, 1.2));
    kat([[[0.045, 2.375], [0.047, 2.4]], [[0.05, 2.4], [0.052, 2.43], [0.06, 2.45]], [[0.066, 2.45], [0.066, 2.462]], [[0.074, 2.462], [0.09, 2.482], [0.09, 2.505]], [[0.1, 2.505], [0.1, 2.522]], [[0.078, 2.522], [0.07, 2.54]], [[0.056, 2.54], [0.06, 2.56], [0.066, 2.59], [0.06, 2.615]], [[0.05, 2.615], [0.05, 2.63]], [[0.058, 2.63], [0.062, 2.66], [0.056, 2.69], [0.04, 2.7]], [[0.03, 2.7], [0.022, 2.715]], [[0.018, 2.715], [0.028, 2.735], [0.024, 2.755], [0.012, 2.765]], [[0.012, 2.765], [0.012, 2.785], [0.001, 2.79]]]);
    kat([[[0.001, 0.69], [0.02, 0.694], [0.024, 0.71]], [[0.032, 0.71], [0.032, 0.735]], [[0.026, 0.735], [0.03, 0.76]], [[0.042, 0.76], [0.046, 0.785]], [[0.056, 0.785], [0.066, 0.805], [0.066, 0.835]], [[0.074, 0.835], [0.074, 0.848]], [[0.054, 0.848], [0.054, 0.87]], [[0.062, 0.87], [0.066, 0.89], [0.06, 0.905]], [[0.05, 0.905], [0.05, 0.93]]]); kutu("ncDuz", M, u, 0.79, 0.07, 0.07, 0, 0.06, R.bas); kutu("ncDuz", M, u, 2.49, 0.07, 0.07, 0, 0.06, R.bas);
  }
  /* ---------- Yapı: haritadaki sınır, sade sıva, kiremit dam ---------- */
  function govde() {
    const F = 1.03, uv = (u, h) => [u / 4, h / 4], boy = (M, a, b, dl) => { pano("ncSiva", M, D4(a, b, HD + 0.03, HS), 0, R.sari, uv, dl); pano("ncSiva", M, D4(a, b, -0.3, HD), 0.006, R.kirmizi, uv); kutu("ncBoya", M, (a + b) / 2, HD - 0.002, b - a, 0.034, 0, 0.01, R.bant); };
    EV.forEach((q, i) => { const M = hat(q, EV[(i + 1) % 4]); if (i) return boy(M, 0, M.l); const c = -SOL; for (const [a, b] of [[0, c - F], [c + F, M.l]]) boy(M, a, b); pano("ncSiva", M, D4(c - F, c + F, 3.05, HS), 0, R.sari, uv); pano("ncSiva", M, D4(c - F, c + F, -0.3, 0), 0, R.kirmizi, uv); iz(T, "ncIz", M, D4(0, M.l, 3.6, HS), 3.4, HS, 0.008, { en: 6, c: [0.7, 0.6, 0.45] }); iz(T, "ncNem", M, D4(0, c - F, 0, 0.8), 0, 1, 0.012, { en: 5, c: [0.6, 0.5, 0.45] }); iz(T, "ncNem", M, D4(c + F, M.l, 0, 0.8), 0, 1, 0.012, { en: 5, c: [0.6, 0.5, 0.45] }); });
    const p = ters(pol(EV)); silmeCok(Y("Siva"), p, g, [[0, HS - 0.1, 0.85], [0.1, HS - 0.02, 0.95], [0.32, HS + 0.02, 0.8], [0.34, HS + 0.12, 1]], renk("#e9dfc8"));
    // Dört yana kırma dam: orta noktaya toplanan eğimler
    const u = [-0.36, -4.6], q = 0.36, E = [[SOL - q, q], [SAG + q, q], [EV[2][0] + q, EV[2][1] - q], [EV[3][0] - q, EV[3][1] - q]], tp = [[-1.6, -5], [1.6, -5]]; void u; const H = HS + 0.12, T1 = V(...tp[0], H + 1.9), T2 = V(...tp[1], H + 1.9), rk = (z) => kar(sec(R.kiremit, z), 0.86 + z() * 0.26), ince = { en: cep ? 0.34 : 0.24, boy: cep ? 0.6 : 0.4, q: 0.07, k: cep ? 4 : 6 };
    const yuz = (a, b, t, ust, k = ince) => { const M = egik(V(...a, H), V(...b, H), t), l = M.l / 2; kiremit(Y("Kiremit"), M, M.L, (h) => l + (ust - l) * Math.min(1, h / M.L), r, rk, k); }; const T0 = V(0, -5, H + 1.9); yuz(E[0], E[1], T0, 1.6); yuz(E[2], E[3], T0, 1.6, { ...ince, en: 0.36, boy: 0.62 }); yuz(E[1], E[2], T2, 0.03); yuz(E[3], E[0], T1, 0.03);
    for (const [a, b] of [[V(...E[0], H + 0.05), T1], [V(...E[3], H + 0.05), T1], [V(...E[1], H + 0.05), T2], [V(...E[2], H + 0.05), T2], [T1, T2]]) cubuk(S, "ncKiremit", a, b, 0.11, R.kiremit[0], 7);
  }
  function sokak() {
    doseme(Y("Duz"), V, SOL - 1.4, SAG + 1.6, 0, 1.45, 0.02, 4, kar(R.kaldirim[0], 1)); const n = 13; for (let i = 0; i < n; i++) S.kutu("ncDuz", P(SOL - 0.9 + i * 1.08, 1.53), t0, g - 0.18, 1.06, 0.16, 0.21, kar(sec(R.kaldirim), 0.95 + r() * 0.1)); for (let i = 0; i < 24; i++) kutu("ncDuz", M0, SOL - 1.3 + i * 0.63, 0.014, 0.012, 0.009, 0, 1.45, kar(R.kaldirim[1], 0.7)); kutu("ncDuz", M0, 0, 0.014, 14, 0.009, 0.72, 0.732, kar(R.kaldirim[1], 0.7));
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 8 && b > -9 && b < 7; }; aralikAc(S, o, bos); bosalt(S, o, [[-8, 8, -9, 7]]); govde(); pencere(); sokak(); };
  void yum; return o;
}
