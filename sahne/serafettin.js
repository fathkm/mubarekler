// ŞEYH ŞERAFEDDİN TÜRBESİ (Konya, Şerafeddin Camii'nin güneyi): kare taş alt gövde, köşe üçgenleriyle sekizgene geçen tuğla üst gövde, sivri kemerli sağır nişler, tuğla örgülü konik külah.
// Dayanak: Commons'taki tek serbest fotoğraf (güneydoğudan). Kamera caminin haritadaki köşeleriyle birlikte çözüldü (yaklaşık 1,8 piksel); türbe 7,7 m kenarlı ve kayıt noktasına 0,4 m uzakta çıktı.
// Güney ve doğu yüzleri fotoğraftan; batı ve kuzey yüzleri doğu yüzü gibi yaklaşık. İçerisi fotoğrafta yok, çizilmedi. Kapının üstündeki levha okunmuyor, boş.
// Yerel eksen: (0,0) güneydoğu köşesi, u doğuya, d güneye (dışarı), h zeminden metre; yapı eksi u ve eksi d yönünde.
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN, sivri } from "./bulut-k-almasik.js";
import { molozTakim, kemerP } from "./bulut-k-moloz.js";
import { serafettinCami, camiMalzeme } from "./serafettin-cami.js";
import { ciplak as ciplak30, direk as direk30, doseme as doseme30, otsuz as otsuz30 } from "./bulut-c-cevre.js";

const AZ = 172, O0 = [3.98, -3.14], L = 7.69, HS = 3.95, HB = 4.98, HO = 8.4, HK = 9.5, HA = 14.42, CC = 2.33, RT = 2.56;
const R = { tas: T_(["#b8a28b", "#c4af99", "#a8937d", "#cbb8a3", "#b19d88", "#9d8871"]), harc: T_(["#7d6b58"])[0], bey: T_(["#d5cdbd", "#cdc4b3", "#ddd6c8", "#d0c8ba"]), beyD: T_(["#c0b7a6"])[0], sil: T_(["#d8b9a6"])[0], yan: T_(["#8f6b59"])[0], dem: T_(["#26282a"])[0], kap: T_(["#55341f", "#4a2c1a"]), cam: T_(["#1c2022"])[0], lev: T_(["#33302c"])[0], alt: T_(["#a08a54"])[0], bet: T_(["#8d8a84", "#9a968f", "#827f79"]), yer: T_(["#a49b8d", "#afa698", "#988f82", "#bab1a3"]), ot: T_(["#5b7336", "#6b843e", "#4b612c"]) };
// Tuğla örgü dokusu: 1,6 x 1,28 m'de bir yinelenir, on altı sıra
const tugT = () => { const w = 1024, h = 819, [c, x] = tuval(w, h), r = rasgele(3407), K = ["#8f6450", "#9c705b", "#7f5644", "#a67b66", "#744c3c", "#956a55", "#ad8672"]; x.fillStyle = "#d2bfae"; x.fillRect(0, 0, w, h); const q = h / 16, b = w / 7; for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const a = i * b + (j % 2) * b * 0.5, l = r(), k = K[(((i + 7) % 7) * 5 + j * 3 + ((j * j) % 7)) % K.length]; void l; x.fillStyle = k; x.fillRect(a + 4, j * q + 8, b - 8, q - 17); x.fillStyle = "rgba(60,35,25,.35)"; x.fillRect(a + 4, j * q + q - 13, b - 8, 5); x.fillStyle = "rgba(255,235,220,.22)"; x.fillRect(a + 4, j * q + 8, b - 8, 4); } for (let i = 0; i < 15000; i++) { x.fillStyle = r() < 0.5 ? "rgba(255,240,230,.13)" : "rgba(60,35,25,.12)"; x.fillRect(r() * w, r() * h, 2 + r() * 3, 2); } return c; };
const malz = (cep) => soMalzeme("ser", cep, 3401, (Y) => ({ ...camiMalzeme(Y), serSil: Mt({ roughness: 0.9 }), serKur: Mt({ roughness: 0.55, metalness: 0.25 }), serTas: kufekiM(doku(Y(kufekiT(3403, 2)), { tam: true })), serOrgu: kufekiM(doku(Y(tugT()), { tam: true })), serDemir: Mt({ roughness: 0.55, metalness: 0.3 }), serAhsap: Mt({ roughness: 0.7 }), serOt: Mt({ roughness: 0.95, side: 2 }), serAltin: Mt({ roughness: 0.4, metalness: 0.7 }) }));

export function serafettin(S) {
  const cep = !!S.cep, r = rasgele(3405), g = S.ham(7, -9) + 0.05, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(-L / 2, -L / 2), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1], BY = [1, 1, 1];
  const yapi = (u, d, e = 0) => u > -L - e && u < e && d < e && d > -L - e, CA = [6.9, -2.6], CB = [2.3, 6.2], yol = (u, d) => u > -3.4 && u < -1 && d >= 0 && d < 16;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 6, on: yonV(AZ - 30), tepe: 15, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 30 }, yayDar: [-5, 3],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(-L - 3 - u, u - 9, d - 12, -L - 1 - d, 0); return g - 0.04 + (h - g + 0.04) * kis(e / 8); },
    serbest: (x, y) => (yapi(...ters(x, y), 0.35) ? false : undefined),
    dolu: [[Q(0, 0), Q(0, -L), Q(-L, -L), Q(-L, 0)], [Q(-18.7, -8.4), Q(5.9, -8.4), Q(9.2, -21.1), Q(9.2, -44.2), Q(-22.4, -44.2), Q(-22.4, -28)]], alan: [["kaldirimZ", [Q(-3.4, 16), Q(-1, 16), Q(-1, 0), Q(-3.4, 0)]]],
    agac: [["cam", ...Q(-11.5, 1.5), 1.1, "karacam"]], sil: (b) => { const [u, d] = ters(...b.m); return Math.hypot(b.m[0] - orta[0], b.m[1] - orta[1]) < 4 || (u > -20 && u < 8 && d > -45 && d < -9); }, yuru: [...Q(-2, 15), ...Q(9, 15)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ - (k ? 28 : 30)), e: 0.04, d: k ? 34 : 26 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(6, 15, 1.65), Wp(3, 13, 1.65)], bak: M(-3, 5.2, -2), ad: "Şerafettin Türbesi", yazi: "Türbe, Şerafeddin Camii’nin güney duvarına bitişiktir. Kaynağa göre Selçuklu devrinden kalan özgün yapı 1924-1925’te yol açılırken yıkılmış, sonradan Konya Büyükşehir Belediyesi yeniden yaptırmıştır. Kare gövde köşelerdeki üçgenlerle sekizgene döner, üstünü konik külah örter. Batı ve kuzey yüzleri fotoğrafta görünmediğinden yaklaşık çizildi." },
    { yol: [Wp(3, 13, 1.65), Wp(-1.6, 9, 1.65), Wp(-2.3, 3.4, 1.65)], bak: M(-2.4, 1.6, 0), ad: "Kapı", yazi: "Türbe, 13. yüzyılda yaşadığı kabul edilen Şeyh Şerefeddin’e nispet edilir; yanındaki cami de onun adını taşır. Hayatı hakkında ayrıntılı bilgi yoktur. İçerinin fotoğrafı bulunmadığından ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ser", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.harc }), X = molozTakim(S, T, { on: "ser" }), Z = mezarTakim(S, "ser", M, T, r);
  o.yap = () => { const bos = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 0.15) || yol(u, d); }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 2.5) || (d > -6 && d < 34 && u > -10 && u < 30); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !bos(x, y)).map((q) => { const [u, e] = ters(q[0], q[1]); return u > -14 && u < 18 && e > -10 && e < 26 ? [q[0], q[1], q[2] * 0.4, ...q.slice(3)] : q; }); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); alt(); ust(); kulah(); cevre(); serafettinCami(S, T, M, { cep, Q, g }); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    const ic = (u, d) => u > -0.9 && (u - 2.3) * 8.8 + (d - 6.2) * 4.6 < 0 && d > -3;
    otsuz30(S, K30, (u, d) => u > -13 && u < 20 && d > -0.5 && d < 27 && !ic(u, d));
    doseme30(S, K30, "serTas", [-13, 20, 0.05, 27], 1.0, 0.75, (u, d) => 0.045 + (o.yer(...Q(u, d), S.ham(...Q(u, d))) - g + 0.04), () => kar(T_(["#9c9892"])[0], 0.84 + r() * 0.18), { kay: 0.5, test: (u, d) => !yapi(u, d, 0.05) && !yol(u, d) && !ic(u, d) });
    ciplak30(S, K30, "serAhsap", 9.2, 2.4, -0.05, 9.5, 0.24, T_(["#6f604c"])[0], r, { dal: 4 });
    direk30(S, K30, "serDemir", 12.6, 5.4, 0, 5.4, 0.075, R.dem); for (const s of [-1, 1]) { cubuk(S, "serDemir", M(12.6, 4.6, 5.4), M(12.6 + s * 0.55, 4.9, 5.4), 0.03, R.dem, 6); S.torna("serTas", Q(12.6 + s * 0.55, 5.4), [[0.05, g + 4.45], [0.17, g + 4.55], [0.17, g + 4.8], [0.02, g + 4.95]], 8, T_(["#d9d6cc"])[0]); }
  }
  const tu = (s, h) => [s / 1.6, h / 1.28], K = [[-L, 0], [0, 0], [0, -L], [-L, -L]], yuzler = [0, 1, 2, 3].map((i) => yuzN(M, K[i], K[(i + 1) % 4]));
  const NM = L / 2, NW = 0.96, nis = (e) => kemerP(NM, NW + e, HB + 0.02, 6.05 + e * 0.1, 1.12 + e * 0.9, 18);
  function alt() {
    yuzler.forEach((N, i) => {
      if (!i) { const a = L - 2.63, b = L - 1.73, p0 = L - 4.95, p1 = L - 4.2, D = [dg(a, b, 0, 2.05), dg(p0, p1, 0.55, 2)]; X.kesme(N, { P: dg(0, L, -0.3, HS - 0.08), delik: D, sira: [0.42, 0.38, 0.45, 0.4], harc: R.beyD, en: [0.55, 1.15], ara: 0.002, renk: () => sec(R.bey) }); bx("Tas", N, -0.02, L + 0.02, HS - 0.1, HS, -0.05, 0.02, R.bey[2]);
        yanlar("serTas", N, [...D[0], D[0][0]].reverse(), 0, -0.3, R.beyD); pano("serAhsap", N, dg(a, b, 0, 2.05), -0.16, R.kap[1]); for (const [x0, x1, y0, y1] of [[a, a + 0.1, 0, 2.05], [b - 0.1, b, 0, 2.05], [a, b, 0, 0.16], [a, b, 0.92, 1.04], [a, b, 1.93, 2.05]]) bx("Ahsap", N, x0, x1, y0, y1, -0.16, -0.125, R.kap[0]); bx("Ahsap", N, a + 0.17, b - 0.17, 0.22, 0.86, -0.16, -0.14, R.kap[0]); bx("Ahsap", N, a + 0.17, b - 0.17, 1.1, 1.87, -0.16, -0.14, R.kap[0]); bx("Demir", N, a + 0.13, a + 0.16, 0.95, 1.1, -0.125, -0.08, R.alt); bx("Tas", N, a - 0.1, b + 0.1, -0.1, 0.03, -0.2, 0.25, R.bey[1]);
        yanlar("serTas", N, [...D[1], D[1][0]].reverse(), 0, -0.25, R.beyD); pano("serCam", N, D[1], -0.25, R.cam); for (let j = 1; j < 5; j++) cubuk(S, "serDemir", N(p0 + 0.15 * j, 0.55, -0.08), N(p0 + 0.15 * j, 2, -0.08), 0.011, R.dem, 5); for (let j = 1; j < 6; j++) cubuk(S, "serDemir", N(p0, 0.55 + j * 0.242, -0.08), N(p1, 0.55 + j * 0.242, -0.08), 0.011, R.dem, 5);
        bx("Duz", N, L - 2.7, L - 1.62, 2.63, 2.96, 0, 0.025, R.lev); bx("Duz", N, L - 2.66, L - 1.66, 2.67, 2.92, 0.025, 0.028, kar(R.lev, 1.35)); bx("Demir", N, L - 2.24, L - 2.16, 3.36, 3.5, 0, 0.1, R.dem); { const p = N(L - 2.2, 0, 0.14); S.torna("serBoya", [p[0], p[1]], [[0.01, g + 3.28], [0.07, g + 3.31], [0.095, g + 3.38], [0.07, g + 3.45], [0.01, g + 3.48]], 14, R.bey[2]); }
      } else { const kose = i === 1 ? [[0, 0.52]] : i === 3 ? [[L - 0.52, L]] : [], ic = i === 1 ? [0.5, L] : i === 3 ? [0, L - 0.5] : [0, L], ust = (s) => HS + 0.28 * Math.min(1, Math.min(s - ic[0], 2.2) / 2.2); void ust; X.duvar(N, { P: dg(ic[0], ic[1], -0.3, 4.22), tas: R.tas, tugla: R.tas, harc: R.harc, boy: [0.12, 0.2], en: [0.18, 0.5], ek: 0.034, duz: 0.05 }); for (const [a, b] of kose) { let h = -0.3, j = 0; while (h < HS) { const q = Math.min(0.4, HS - h), w = j % 2 ? 0.1 : -0.06, P = i === 1 ? dg(a, b + w, h, h + q) : dg(a - w, b, h, h + q); X.kesme((s, y, k = 0) => N(s, y, k + 0.02), { P, sira: [q], harc: R.beyD, en: [2, 2.1], ara: 0.002, renk: () => sec(R.bey) }); h += q; j++; } } }
      // Tuğla kuşak
      pano("serOrgu", N, dg(0, L, i ? 4.2 : HS, HB), 0.024, BY, tu); if (i) Y("Orgu").dort(N(0, 4.2, 0), N(L, 4.2, 0), N(L, 4.2, 0.024), N(0, 4.2, 0.024), UV, R.yan); if (i === 1) pano("serOrgu", N, dg(0, 0.7, HS, 4.2), 0.024, BY, tu); if (i === 3) pano("serOrgu", N, dg(L - 0.7, L, HS, 4.2), 0.024, BY, tu);
    });
  }
  function ust() {
    // Köşe üçgenleri: kareden sekizgene geçiş
    const a = CC, S8 = [[-L, -L, 1, 1], [0, -L, -1, 1], [0, 0, -1, -1], [-L, 0, 1, -1]]; for (const [cu, cd, su, sd] of S8) { const A = [cu, cd], B = [cu + su * a, cd], C = [cu, cd + sd * a], D = [cu + (su * a) / 2, cd + (sd * a) / 2], v = (p, h) => M(p[0], h, p[1]), HP = 6.9, l1 = Math.hypot(HP - HB, a / 2, a / 2); for (const E of [B, C]) Y("Orgu").dort(v(A, HB), v(E, HB), v(D, HP), v(D, HP), [0, 0, a / 1.6, 0, a / 3.2, l1 / 1.28, a / 3.2, l1 / 1.28], BY); }
    for (const [i, N] of yuzler.entries()) { const s0 = CC, s1 = L - CC, P = dg(s0, s1, HB, HO), D1 = nis(0.34), D2 = nis(0.17), D3 = nis(0), KY = 0.02; void i;
      const A = [NM - RT / 2 + 0.02, NM + RT / 2 - 0.02], fr = [[A[0], HB + 0.02], [A[1], HB + 0.02], [A[1], 7.68], [A[0], 7.68]]; pano("serOrgu", N, P, KY, BY, tu, [fr]); yanlar("serOrgu", N, [...fr, fr[0]].reverse(), KY, -0.05, R.yan); pano("serOrgu", N, fr, -0.05, BY, tu, [D2]); yanlar("serOrgu", N, [...D2, D2[0]].reverse(), -0.05, -0.12, R.yan); pano("serOrgu", N, D2, -0.12, BY, tu, [D3]); yanlar("serOrgu", N, [...D3, D3[0]].reverse(), -0.12, -0.42, R.yan); pano("serOrgu", N, D3, -0.42, kar(BY, 0.96), tu); void D1;
      // Kemer çevresindeki ince tuğla silmeler
      for (const [e, k, q] of [[0.17, -0.05, 0.028], [0, -0.12, 0.028]]) { const L2 = nis(e), Pt = [...L2.slice(2), L2[0]], yl = [L2[1], ...Pt]; for (let j = 1; j < yl.length; j++) cubuk(S, "serTas", N(...yl[j - 1], k), N(...yl[j], k), q, R.sil, 6); } }
    // Köşe yüzleri ve küçük mazgallar
    const O = [[-CC, 0], [0, -CC], [0, -L + CC], [-CC, -L], [-L + CC, -L], [-L, -L + CC], [-L, -CC], [-L + CC, 0]]; for (const i of [0, 2, 4, 6]) { const N = yuzN(M, O[i], O[i + 1]), l = N.l, m = l / 2, E = dg(m - 0.2, m + 0.2, 7.03, 7.69); pano("serOrgu", N, dg(0, l, HB, HO), 0.014, BY, tu, [E]); yanlar("serOrgu", N, [...E, E[0]].reverse(), 0.014, -0.25, R.yan); pano("serCam", N, E, -0.25, R.cam); }
    o.O8 = O;
  }
  function kulah() {
    // Sekizgenden daireye yumuşak geçiş ve konik külah
    const m = [-L / 2, -L / 2], n = cep ? 24 : 48, ap = L / 2 + 0.02, okt = (f) => { const p = (((f % (PI / 4)) + PI / 4) % (PI / 4)) - PI / 8; return ap / Math.cos(PI / 8 - Math.abs(p)) ; }, sek = (f) => { const q = ((((f + PI / 8) % (PI / 4)) + PI / 4) % (PI / 4)) - PI / 8; return ap / Math.cos(q); }, r1 = 3.55, RR = (f, h) => { if (h >= HK) return Math.max(0.02, (r1 * (HA - h)) / (HA - HK)); const t = (h - HO) / (HK - HO), e = t * t * (3 - 2 * t); return sek(f) * (1 - e) + (r1 + (HK - h) * 0.62) * e - 0.34 * t * (1 - t) * 0; }; void okt;
    const nk = (f, h) => M(m[0] + Math.sin(f) * RR(f, h), h, m[1] + Math.cos(f) * RR(f, h)), hs = [HO, HO + 0.28, HO + 0.55, HO + 0.82, HK]; for (let i = 1; i <= 8; i++) hs.push(HK + ((HA - HK) * i) / 8); let vv = HO / 1.28; for (let j = 1; j < hs.length; j++) { const h0 = hs[j - 1], h1 = hs[j], rm = (RR(0.2, h0) + RR(0.2, h1)) / 2, uk = Math.max(1, Math.round((2 * PI * rm) / 1.6)), dv = Math.hypot(h1 - h0, RR(0.2, h0) - RR(0.2, h1)) / 1.28; for (let i = 0; i < n; i++) { const f0 = (i / n) * 2 * PI, f1 = ((i + 1) / n) * 2 * PI; Y("Orgu").dort(nk(f0, h0), nk(f1, h0), nk(f1, h1), nk(f0, h1), [(i / n) * uk, vv, ((i + 1) / n) * uk, vv, ((i + 1) / n) * uk, vv + dv, (i / n) * uk, vv + dv], kar(BY, 1.02)); } vv += dv; }
    Z.sil("Altin", m[0], m[1], [[0.09, HA - 0.1], [0.05, HA + 0.02], [0.1, HA + 0.12], [0.05, HA + 0.2], [0.08, HA + 0.3], [0.035, HA + 0.38], [0.05, HA + 0.46], [0.008, HA + 0.66]], R.alt, 12);
  }
  function cevre() {
    // Alçak beton üstünde demir çit; fotoğrafın sol dışında kalan bölümü çizilmedi
    const N = yuzN(M, CB, CA), l = N.l; bx("Beton", N, 0, l, -0.2, 0.3, -0.13, 0.13, R.bet[1]); for (const h of [0.42, 1.0, 1.55]) cubuk(S, "serDemir", N(0, h, 0), N(l, h, 0), 0.016, R.dem, 5); for (let s = 0.06; s < l; s += cep ? 0.28 : 0.14) cubuk(S, "serDemir", N(s, 0.3, 0), N(s, 1.68, 0), 0.008, R.dem, 4); for (let s = 0.02; s < l + 0.1; s += (l - 0.04) / 5) cubuk(S, "serDemir", N(s, 0.3, 0), N(s, 1.72, 0), 0.026, R.dem, 6);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 40; j++) { const u = -3.4 + i * 0.4, d = 0.02 + j * 0.4; Y("Beton").dort(M(u + 0.005, 0, d + 0.395), M(u + 0.395, 0, d + 0.395), M(u + 0.395, 0, d + 0.005), M(u + 0.005, 0, d + 0.005), [u, d, u + 0.4, d, u + 0.4, d + 0.4, u, d + 0.4].map((v) => v * 0.5), kar(sec(R.yer), 0.88 + r() * 0.16)); } Y("Harc").dort(M(-3.4, -0.006, 16), M(-1, -0.006, 16), M(-1, -0.006, 0), M(-3.4, -0.006, 0), UV, R.harc);
    for (let i = 0; i < (cep ? 250 : 1200); i++) { const u = -11 + r() * 18, d = -7 + r() * 13; if (yapi(u, d, 0.1) || yol(u, d)) continue; ot(Y("Ot"), M(u, -0.03, d), 0.05 + r() * 0.1, r, R.ot, 4); }
  }
  return o;
}
