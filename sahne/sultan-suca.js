// SULTAN ŞÜCÂ TÜRBESİ (Diyarbakır, Sur): bir sıra kara, bir sıra açık renkli kesme taştan küp gövde, alçak parmaklıklı açıklık, taş kaplı piramit çatı.
// Dayanak: Commons'taki tek serbest fotoğraf (kamera yaklaşık 1 piksel hatayla çözüldü) ve haritadaki türbe izi (genişlik 6,2 m). Derinlik haritada 5,5 m, fotoğraftan 6,2 m çıktı; fotoğraf esas alındı.
// Yön: sağdaki yol ve taş duvar haritadaki Deliller Hanı'na uyduğundan görünen yüz güneydir. Doğu ve kuzey yüzleri ile içerisi fotoğrafta yok; yüzler sade, içi çizilmedi.
// Yerel eksen: (0,0) ön yüzün sol köşesi, u sağa, d dışarı, h ön yüzün taş sırasının altından metre; yapı eksi d yönünde.
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim } from "./bulut-k-moloz.js";
import { cevre as cevre30, otsuz as otsuz30 } from "./bulut-c-cevre.js";

const AZ = 186.4, O0 = [-3.4, -2.4], W = 6.24, D = 6.2, H = 5.95, HA = 9.21, YK = -0.19, YY = -0.42;
const SIRA = [0, 0.29, 0.54, 0.82, 1.1, 1.36, 1.62, 1.9, 2.16, 2.44, 2.71, 2.98, 3.23, 3.51, 3.75, 4.02, 4.27, 4.56, 4.82, 5.1, 5.32, 5.64, H];
const R = { kara: T_(["#3d3a3d", "#353235", "#454144", "#302e31"]), pembe: T_(["#86776c", "#7d6f64", "#928377", "#766860"]), acik: T_(["#918980", "#a29b92", "#7e766e", "#b0aba2", "#736b63", "#877c72"]), beyaz: T_(["#b0a89c", "#9c9083", "#c0b9af", "#8b8073"]), dk: T_(["#6e675f"])[0], da: T_(["#8c8378"])[0], cati: T_(["#55504b", "#5f5954", "#4b4743", "#67605a"]), dc: T_(["#a59d92"])[0], dip: T_(["#9a938a", "#857f77", "#aaa39a"]), yes: T_(["#3f9d92"])[0], yesK: T_(["#2f7f77"])[0], ic: T_(["#0f1615"])[0], bor: T_(["#d2cfc8", "#d0a61c"]), kld: T_(["#8f8c88", "#9a9793", "#84817d", "#a19d98"]), ot: T_(["#5f7a35", "#6d8a3c", "#4f692c"]) };
// Alttaki iki satır okunuyor; üstteki eski yazılı satır seçilemediği için boş bırakıldı
const levT = () => { const [c, x] = tuval(1024, 376); x.fillStyle = "#c9cedb"; x.fillRect(0, 0, 1024, 376); x.strokeStyle = "#a3a8b5"; x.lineWidth = 6; x.strokeRect(3, 3, 1018, 370); x.fillStyle = "#1b1f2c"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 82px 'Arial Narrow', Arial, 'DejaVu Sans', sans-serif"; const yaz = (s, w, y) => { x.save(); x.translate(512, y); x.scale(w / x.measureText(s).width, 1); x.fillText(s, 0, 0); x.restore(); }; yaz("SULTAN ŞÜCA TÜRBESİ", 770, 196); yaz("EL FATİHA", 350, 304); for (const [a, b] of [[96, 90], [930, 90], [96, 296], [930, 296]]) { x.beginPath(); x.arc(a, b, 11, 0, 7); x.fill(); } return c; };
const malz = (cep) => soMalzeme("ssu", cep, 3201, (Y) => ({ ssuTas: kufekiM(doku(Y(kufekiT(3203, 2)), { tam: true })), ssuLevha: levhaM(levT(), cep, { roughness: 0.7 }), ssuDemir: Mt({ roughness: 0.55, metalness: 0.15 }), ssuOt: Mt({ roughness: 0.95, side: 2 }) }));

export function sultanSuca(S) {
  const cep = !!S.cep, r = rasgele(3205), g = S.ham(-1, -8) + 0.42, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(W / 2, -D / 2), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1];
  const yapi = (u, d, e = 0) => u > -e && u < W + e && d < e && d > -D - e, KS = [-1.38, 8, -8.4, 1.85], ada = (u, d, e = 0) => u > KS[0] - e && u < KS[1] + e && d > KS[2] - e && d < KS[3] + e;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 5, on: yonV(AZ + 3), tepe: 9.2, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 22 }, yayDar: [-1, 4],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(KS[0] - u, u - KS[1], KS[2] - d, d - KS[3], 0), z = g + (e > 0 ? YY : YK), q = kis((e - 1.5) / 7); return z + (h - z) * q; },
    serbest: (x, y) => (yapi(...ters(x, y), 0.35) ? false : undefined),
    dolu: [[Q(0, 0), Q(W, 0), Q(W, -D), Q(0, -D)]], alan: [["asfalt", [Q(-9, 15), Q(16, 15), Q(16, 1.8), Q(-9, 1.8)]], ["kaldirimZ", [Q(KS[0], KS[3]), Q(KS[1], KS[3]), Q(KS[1], KS[2]), Q(KS[0], KS[2])]]],
    agac: [], sil: (b) => Math.hypot(b.m[0] - orta[0], b.m[1] - orta[1]) < 4, yuru: [...Q(7.2, -8), ...Q(7.2, 1.2)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 10 : 20)), e: 0.04, d: k ? 22 : 16.5 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-3.4, 8.5, 1.45), Wp(-1.6, 6.6, 1.45)], bak: M(2.9, 3.2, 0), ad: "Sultan Şücâ Türbesi", yazi: "Mardin Kapı’nın hemen içindeki bu türbe, bir sıra kara, bir sıra açık renkli kesme taşla örülmüştür. Kaynağa göre Artuklu devrinden kalmadır; 1208-09 tarihi, yapıyla ilişkili çeşmenin kitabesinden çıkarılır. Doğu ve kuzey yüzleri fotoğrafta görünmediğinden benzer örgüyle yaklaşık çizildi." },
    { yol: [Wp(-1.6, 6.6, 1.45), Wp(1.6, 4.2, 1.4), Wp(2.95, 1.55, 1.35)], bak: M(2.97, 0.95, -0.3), ad: "Parmaklıklı açıklık", yazi: "Halk arasında Şeyh Çoban adıyla da anılır; kimliği ve vefat tarihi kesin değildir. Kaynağa göre içi taş kubbeyle örtülüdür, kubbeye mukarnaslı köşelerle geçilir ve içeride sanduka bulunmaz. İçerinin fotoğrafı olmadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ssu", { r, L: R.acik, dz: R.da }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.acik, tugla: R.pembe, harc: R.da }), X = molozTakim(S, T, { on: "ssu" }), Z = mezarTakim(S, "ssu", M, T, r);
  o.yap = () => { const bos = (x, y) => ada(...ters(x, y), 0.1), agacsiz = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 2.5) || (d > -4 && d < 24 && u > -9 && u < 15); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !bos(x, y)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); govde(); aciklik(); cati(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    otsuz30(S, K30, (u, d) => u > -9 && u < 16 && d > -8 && d < 16);
    cevre30(S, K30, { agac: [["ihlamur", -4.6, -9.6, 1.05], ["ihlamur", -7.6, -13, 1.15], ["ihlamur", -9.5, -8, 1.0]] });
  }
  const F = (s, h, k = 0) => M(s, h, k), WN = [2.625, 3.314, 0, 1.36], LN = [2.36, 3.57, 1.36, 1.63];
  function govde() {
    const K = [[0, 0], [W, 0], [W, -D], [0, -D]]; for (let i = 0; i < 4; i++) { const N = i ? yuzN(M, K[i], K[(i + 1) % 4]) : F, l = i ? N.l : W;
      for (let j = 0; j < 22; j++) { const kr = j % 2 === 0, L = kr ? R.kara : j < 11 ? R.pembe : j < 17 ? R.beyaz : R.acik; X.kesme(N, { P: dg(0, l, SIRA[j], SIRA[j + 1]), delik: i ? [] : [dg(...WN), dg(...LN)], sira: [1], harc: kr ? R.dk : R.da, en: kr ? [0.3, 0.75] : [0.26, 0.7], ara: 0.003, k: r() * 0.004, renk: () => (!kr && r() < 0.1 ? sec(R.acik) : sec(L)) }); }
      // Kara taşlardaki açık benekler ve harç lekeleri
      for (let n = 0; n < (cep ? 150 : 900); n++) { const j = 2 * ((r() * 11) | 0), s = 0.03 + r() * (l - 0.06), h = SIRA[j] + 0.03 + r() * (SIRA[j + 1] - SIRA[j] - 0.06), w = 0.002 + r() * r() * 0.008; if (!i && s > 2.55 && s < 3.4 && h < 1.7) continue; pano("ssuTas", N, [[s - w, h], [s, h - w * 0.8], [s + w * 1.2, h], [s, h + w]], 0.009, r() < 0.6 ? R.da : R.dc); }
      // Alt dizi: aşınmış açık taş
      X.kesme((s, h, k = 0) => N(s, h, k + 0.025), { P: dg(-0.025, l + 0.025, -0.6, 0), sira: [0.42, 0.18], harc: R.dk, en: [0.4, 0.9], renk: () => sec(R.dip) }); { const a = N(-0.025, 0, 0.025), b = N(l + 0.025, 0, 0.025); Y("Tas").dort(a, b, N(l, 0, 0), N(0, 0, 0), UV, R.dip[0]); } }
  }
  function aciklik() {
    X.kesme(F, { P: dg(...LN), sira: [1], harc: R.dk, en: [3, 3.1], k: 0.006, renk: () => R.kara[0] }); bx("Kara", F, 2.62, 3.27, 1.628, 1.64, 0.004, 0.009, R.ic); const E = dg(...WN); yanlar("ssuTas", F, [...E, E[0]].reverse(), 0, -0.55, kar(R.kara[2], 0.8)); pano("ssuKara", F, E, -0.55, R.ic);
    const y = R.yes, k = -0.07; for (const s of [2.95 - 0.172, 2.95, 2.95 + 0.172]) cubuk(S, "ssuDemir", F(s + 0.018, 0, k), F(s + 0.018, 1.36, k), 0.009, y, 6); for (const h of [0.2, 0.395, 0.59, 0.785, 0.975, 1.16]) { cubuk(S, "ssuDemir", F(WN[0], h, k), F(WN[1], h, k), 0.009, y, 6); for (const s of [2.796, 2.968, 3.14]) cubuk(S, "ssuDemir", F(s - 0.014, h, k), F(s + 0.014, h, k), 0.019, R.yesK, 6); } for (const [a, b, c, d] of [[WN[0], WN[0] + 0.02, 0, 1.36], [WN[1] - 0.02, WN[1], 0, 1.36], [WN[0], WN[1], 0, 0.02], [WN[0], WN[1], 1.34, 1.36]]) bx("Demir", F, a, b, c, d, k - 0.015, k + 0.015, y);
    bx("Duz", F, 2.564, 3.415, 2.46, 2.775, 0.006, 0.022, R.beyaz[2]); Y("Levha").dort(F(2.564, 2.46, 0.024), F(3.415, 2.46, 0.024), F(3.415, 2.775, 0.024), F(2.564, 2.775, 0.024), UV, [1, 1, 1]);
  }
  function cati() {
    const kt = (e, h0, h1, c) => { const K = [[-e, e], [W + e, e], [W + e, -D - e], [-e, -D - e]]; for (let i = 0; i < 4; i++) { const N = yuzN(M, K[i], K[(i + 1) % 4]); X.kesme(N, { P: dg(0, N.l, h0, h1), sira: [1], harc: R.dk, en: [0.6, 1.3], ara: 0.003, renk: () => kar(sec(R.kara), c) }); } for (const h of [h0, h1]) Y("Tas").dort(M(...[K[0][0], h, K[0][1]]), M(K[1][0], h, K[1][1]), M(K[2][0], h, K[2][1]), M(K[3][0], h, K[3][1]), [0, 0, 3, 0, 3, 3, 0, 3], R.kara[2]); };
    kt(0.092, H, H + 0.115, 1.05); kt(0.035, H + 0.115, H + 0.25, 1);
    // Piramit: enine sıralı ince taş kaplama
    const e = 0.03, K = [[-e, e], [W + e, e], [W + e, -D - e], [-e, -D - e]], c = [W / 2, -D / 2], h0 = H + 0.25, n = 15; for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], nk = (s, t, y = 0) => { const p = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; return M(p[0] + (c[0] - p[0]) * t, h0 + (HA - h0) * t + y, p[1] + (c[1] - p[1]) * t); }, l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y("Harc").dort(nk(0, 0), nk(1, 0), nk(1, 1), nk(0, 1), UV, R.dc);
      for (let j = 0; j < n; j++) { const t0 = j / n, t1 = (j + 1) / n, w = l * (1 - t0); let s = -r() * 0.4; while (s < w) { const q = 0.32 + r() * 0.42, p0 = Math.max(0, s + 0.007) / w, p1 = Math.min(w, s + q - 0.007) / w; s += q; if (p1 - p0 < 0.005) continue; const y = 0.012 + r() * 0.012, z = r() * 4; Y("Tas").dort(nk(p0, t0 + 0.004, y + 0.012), nk(p1, t0 + 0.004, y + 0.012), nk(p1, t1 - 0.004, y), nk(p0, t1 - 0.004, y), [z, 0, z + q, 0, z + q, 0.3, z, 0.3], kar(sec(R.cati), 0.88 + r() * 0.24)); Y("Tas").dort(nk(p0, t0 + 0.004, 0), nk(p1, t0 + 0.004, 0), nk(p1, t0 + 0.004, y + 0.012), nk(p0, t0 + 0.004, y + 0.012), UV, R.kara[1]); } } }
  }
  function cevre() {
    // Kaldırım taşları ve boyalı bordür
    const [u0, u1, d0, d1] = KS, a = 0.21, b = 0.105; for (let i = 0, d = d0; d < d1; i++, d += b) for (let u = u0 - (i % 2) * a * 0.5; u < u1; u += a) { const m = [u + a / 2, d + b / 2]; if (m[0] < u0 || m[0] > u1 || yapi(m[0], m[1], -0.1) || (cep && d < -D - 0.5)) continue; Y("Beton").dort(M(u + 0.004, YK, d + b - 0.004), M(u + a - 0.004, YK, d + b - 0.004), M(u + a - 0.004, YK, d + 0.004), M(u + 0.004, YK, d + 0.004), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], kar(sec(R.kld), 0.85 + r() * 0.2)); } Y("Harc").dort(M(u0, YK - 0.006, d1), M(u1, YK - 0.006, d1), M(u1, YK - 0.006, d0), M(u0, YK - 0.006, d0), UV, R.dk);
    const ck = 0.75, yol = [[u0, d0]], p = 0.16; yol.push([u0, d1 - ck]); for (let i = 1; i < 6; i++) { const f = (i / 6) * Math.PI / 2; yol.push([u0 + ck - ck * Math.cos(f), d1 - ck + ck * Math.sin(f)]); } yol.push([u0 + ck, d1], [u1, d1], [u1, d0]); let sy = 0; for (let i = 1; i < yol.length; i++) { const [p0, p1] = [yol[i - 1], yol[i]], l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), n = Math.max(1, Math.round(l / 0.72)), t = [(p1[0] - p0[0]) / l, (p1[1] - p0[1]) / l], N = [-t[1], t[0]]; for (let j = 0; j < n; j++) { const s0 = (j * l) / n + 0.006, s1 = ((j + 1) * l) / n - 0.006, k = kar(R.bor[((sy++ / 2) | 0) % 2], 0.88 + r() * 0.14), at = (s, e, h) => M(p0[0] + t[0] * s + N[0] * e, h, p0[1] + t[1] * s + N[1] * e), h = YK + 0.02; Y("Beton").dort(at(s0, p, YY - 0.2), at(s1, p, YY - 0.2), at(s1, p - 0.02, h), at(s0, p - 0.02, h), UV, k); Y("Beton").dort(at(s0, p - 0.02, h), at(s1, p - 0.02, h), at(s1, 0, h), at(s0, 0, h), UV, k); Y("Beton").dort(at(s0, 0, h - 0.1), at(s0, p, h - 0.1), at(s0, p - 0.02, h), at(s0, 0, h), UV, kar(k, 0.7)); } }
    for (let i = 0; i < (cep ? 80 : 420); i++) { const f = r(), [u, d] = f < 0.55 ? [-0.05 - r() * r() * 0.5, -r() * D] : f < 0.85 ? [r() * r() * 2.6, 0.04 + r() * 0.12] : [r() * W, 0.04 + r() * 0.06]; ot(Y("Ot"), M(u, YK, d), 0.05 + r() * 0.13, r, R.ot, 4); } void Z;
  }
  return o;
}
