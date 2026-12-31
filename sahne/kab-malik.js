// KÂ'B BİN MÂLİK MAKAMI (Ayvansaray): 1835'te yapılan taş ve tuğla örgülü, kiremit çatılı tek odalı yapı.
// Dayanak: Commons'ta Sadrettin'in 1 Ocak 2023 ve Ali Osman Dilekoğlu'nun 28 Haziran 2026 tarihli fotoğrafları (CC BY-SA 4.0).
// Tahminler: yapının haritada sınırı yoktur; ölçüler pencere ve kapı oranından, yönü fotoğraftaki güneşten ve yanındaki mescidin duvar yönünden. Arka yüz, çatının eğimi ve pencerelerin içi fotoğraflarda görünmez.
// İçinin serbest lisanslı fotoğrafı yoktur: ziyaret kapının önünde biter.
import { cevre30 } from "./bulut-d-cevre30.js";
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar as tasDuvarDuz } from "./uc-kumbetler-orgu.js";
import { malzeme, yarim, levhaM, yayN, kar, PI } from "./cimcime-ortak.js";
import { Mt, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { molozT } from "./kab-malik-doku.js";
import { kirM } from "./bulut-d-ortak.js";
import { D4, B1, cev, eksen, sahneO, bosalt, takimla, kirmaCati, yaprakla, cimen, nem, yuzey } from "./sahabe-ortak.js";
import { kabaOrgu } from "./bulut-d-tas32.js";
const tasDuvar = kabaOrgu(tasDuvarDuz, 0.04, { T: 0.12 }); // taşlar tek tek taşar

const R = {
  tas: T_(["#b9ab92", "#a89a81", "#c4b69c", "#9c8e76", "#b1a289", "#968b79"]), tugla: T_(["#7c5345", "#6c473b", "#86604f", "#634237", "#755043"]), derz: renk("#8a6b5c"), sove: T_(["#b5b1a4", "#aaa698", "#bdb9ad"]), silme: T_(["#b4ab99", "#a89f8d", "#bdb5a4"]),
  kiremit: T_(["#7d4a3b", "#6d4135", "#8b5747", "#5f3b32", "#947060"]), yesil: renk("#1d8a5e"), kapi: renk("#1b8f56"), ahsap: renk("#74261a"), ahsapK: renk("#54190f"), dograma: renk("#4a221a"), hali: renk("#1aa392"), beton: renk("#b7b4a9"), yaprak: T_(["#3f5f2c", "#4c7034", "#5d7f3c", "#34502a"]), ot: T_(["#5f7d38", "#6f8c42", "#4f6c30"])
};
const YW = 0.66, YH = 0.6, YE = 0.22, YK = YH / Math.sqrt(YW * YW + 2 * YW * YE), yelY = (x) => YK * Math.sqrt(Math.max(0, (YW + YE) ** 2 - (Math.abs(x) + YE) ** 2)), yelP = (a, k = 1) => { const c = Math.abs(Math.cos(a)), q = k * (-YE * c + Math.sqrt(YE * YE * c * c + YW * YW + 2 * YW * YE)); return [q * Math.cos(a), YK * q * Math.sin(a)]; }; // pencere üstü yelpazesi: hafif sivri kemer
const A = 5.2, BB = 3.7, BA = 7.3, HD = 4.0, PEN = [1.7, 3.5, 5.3, 7.05], PW = 1.02, PY0 = 1.12, PY1 = 3.02, SV = 0.15, KU = 8.72, KW = 0.94, KY = 0.18, KS = 1.72; // HD duvar üstü; PEN pencere ortaları (sol köşeden); KU kapı

const tabela = () => { const [c, x] = tuval(1024, 300); x.fillStyle = "#f1efe8"; x.fillRect(0, 0, 1024, 300); x.strokeStyle = "#b3332b"; x.lineWidth = 12; x.strokeRect(10, 10, 1004, 280); x.fillStyle = "#1f7a48"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, y, w] of [["SAHABEDEN (Hz) KAB", 92, 930], ["RADYALLAHÜ ANHÜ TÜRBESİ", 206, 960]]) { x.font = "700 92px Arial, sans-serif"; const q = x.measureText(t).width; x.save(); x.translate(512, y); x.scale(Math.min(1, w / q), 1); x.fillText(t, 0, 0); x.restore(); } return c; };
const M_ = (cep) => malzeme("skb", cep, () => {
  const Y = yarim(cep), mo = molozT(1835);
  return {
    skbMoloz: isle(Mt({ map: doku(Y(mo[0])), bumpMap: doku(Y(mo[1]), { renk: false }), bumpScale: 4, roughness: 0.96 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.9, doy: 0.06 }),
    skbDos: isle(Mt({ map: doku(Y(blok(1836, ["#8a8272", "#7e7667", "#948b7a", "#746b5d"], { sira: 12, w0: 0.35, w1: 0.8, derz: "#5c574c", dg: 3, yas: 0.4 }))), roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.8, doy: 0.05 }),
    skbKir: kirM(cep, 1839, { ust: 0.4, ustB: 0.08, akinti: 0.24, leke: 0.24, dip: 0.85, dipB: 0.12, renk: [92, 76, 58], yosun: [58, 62, 36] }),
    skbSiva: isle(Mt({ map: doku(sivaD(1837)), roughness: 0.96 }), "puruzlu", { uv: [4, 4], guc: 0.6, kabart: 1, doy: 0.06 }), skbTugla: Mt({ roughness: 0.95 }), skbKiremit: isle(Mt({ map: doku(sivaD(1838)), roughness: 0.92 }), "puruzlu", { uv: [2, 2], guc: 0.5, kabart: 0.7, doy: 0.06 }),
    skbCam: Mt({ color: "#1c1f20", roughness: 0.16, metalness: 0.3 }), skbTabela: levhaM(tabela(), cep), skbBoya: Mt({ roughness: 0.45 })
  };
});

export function kabMalik(S) {
  const X = eksen(S, [0, 0], 240, [10, 9]), { P, ab, W, yuzler, Q } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 6.4, tepe: 5.4, yayDar: [-7, 6], bakisAyar: { u: -0.86, e: 0.17, d: 12.6, dik: { s: -0.75, e: 0.27, d: 18.5 } }, icMalzeme: () => M_(S.cep), yuru: [...P(1.5, 12), ...P(3.4, 6.2)],
    dolu: [Q(-A, A, -BA, BB)], alan: [["tasZ", Q(-8, 8.6, -8.9, 6.6)]], sil: (b) => { const [a, c] = ab(...b.m); return !!b.ek && Math.hypot(a, c) < 24; },
    agac: [["cam", ...P(-9.4, -7.4), 1.15], ["cam", ...P(-5.6, -11), 1.1], ["servi", ...P(-1.6, -11.4), 1.0], ["cam", ...P(2.5, -11.2), 1.1], ["servi", ...P(6.6, -11), 1.0], ["cam", ...P(10.6, -7), 1.0], ["cam", ...P(-12.5, -10.5), 1.2], ["cinar", ...P(13, -3), 0.8], ["cinar", ...P(15.5, 7), 0.7]],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.35 && b < BB + 0.35 && b > -BA - 0.35) return false; if (a > 0.6 && a < 6.6 && b > 6.0 && b < 7.6) return false; return undefined; }
  });
  const F = (u, b, h) => W(u - A, b, h); // u cephenin sol köşesinden
  o.ziyaret = () => [
    { yol: [F(-7.5, 11, 2.4), F(-5.2, 9.4, 2.0)], bak: F(1.2, BB, 2.1), ad: "Kâ‘b bin Mâlik Makamı", yazi: "Ayvansaray'da surlarla cadde arasında, ağaçlar içinde tek katlı bir yapıdır. II. Mahmud 1835'te yaptırdı. Kâ‘b bin Mâlik Medine'de vefat etmiştir; burası kabri değil, adına ziyaret edilen bir makamdır." },
    { yol: [F(-3.4, 7.6, 1.8), F(-0.6, 7.1, 1.72), F(1.6, 6.5, 1.7)], bak: F(3.1, BB, 2.35), ad: "Taş ve tuğla örgü", yazi: "Ön yüzde kesme taş sıralarının arasından ince tuğla hatıllar geçer. Pencerelerin üstünü yelpaze gibi açılan tuğlalar süsler. Yan duvar moloz taştandır." },
    { yol: [F(4.4, 6.0, 1.7), F(5.6, 5.45, 1.68)], bak: F(5.3, BB, 1.95), ad: "Pencereler", yazi: "Pencerelerin önünde düğümlü yeşil demir parmaklıklar vardır." },
    { yol: [F(6.9, 6.2, 1.68), F(7.7, 6.4, 1.66)], bak: F(KU, BB, 1.4), ad: "Kapının önünde dua", yazi: "Ahşap sundurmanın altındaki kemerli kapı, tek bir taş lahdin bulunduğu odaya açılır. İçerinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret burada, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...F(9.9, 5.2, 0).slice(0, 2), X.g, P(KU - A, BB), "dua", "amca", 1]];
  bosalt(S, o, [[-9, 9.5, -6, 13], [-16, 3, -2, 16]]);
  takimla(S, "skb", o, R.tas, R.derz, 1835); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, [On, Sag, Arka, Sol] = yuzler(-A, A, -BA, BB);
  // Yosun ve nem: dipte yeşile çalan koyuluk
  const dip = (c, u, h) => { const k = nem(h, HD, u), y = Math.max(0, 1 - h / (0.42 + 0.1 * Math.sin(u * 2.7))); return [c[0] * k * (1 - 0.3 * y), c[1] * k * (1 - 0.22 * y), c[2] * k * (1 - 0.4 * y)]; };

  function onYuz() {
    const L = 2 * A, yel = (c) => ({ u0: c - YW, u1: c + YW, alt: PY1 + SV - 0.01, ust: (u) => PY1 + SV + yelY(u - c) });
    const D = [...PEN.map((c) => ({ u0: c - PW / 2 - SV - 0.035, u1: c + PW / 2 + SV + 0.035, alt: PY0 - SV, ust: () => PY1 + SV })), ...PEN.map(yel), { u0: KU - KW / 2 - 0.2, u1: KU + KW / 2 + 0.2, alt: -1, ust: (u) => KS + (KW / 2 + 0.2) * Math.sqrt(Math.max(0, 1 - ((u - KU) / (KW / 2 + 0.2)) ** 2)) }];
    const tasS = (h0, h1, en) => tasDuvar(Y("Tas"), On, [h0, h1], () => [0, L], { r, en, g: 0.013, gu: 0.013, dd: 0.02, delik: D, derz: R.derz, kal: () => (r() - 0.5) * 0.014, renk: (j, z, u, h) => dip(kar(sec(R.tas, z), 0.88 + z() * 0.18), u, h) });
    const tug = (h0, h1) => { if (cep) return tasDuvar(Y("Tugla"), On, [h0, (h0 + h1) / 2, h1], () => [0, L], { r, en: [0.4, 0.7], g: 0.006, gu: 0.004, dd: 0.01, delik: D, derz: R.derz, renk: (j, z, u, h) => dip(kar(sec(R.tugla, z), 0.9 + z() * 0.2), u, h) }); tasDuvar(Y("Tugla"), On, [0, 1, 2, 3].map((i) => h0 + ((h1 - h0) * i) / 3), () => [0, L], { r, en: [0.16, 0.34], g: 0.016, gu: 0.011, dd: 0.02, delik: D, derz: R.derz, kal: () => (r() - 0.4) * 0.026, renk: (j, z, u, h) => dip(kar(sec(R.tugla, z), 0.8 + z() * 0.4), u, h) }); };
    tasS(-0.3, 0.3, [0.5, 1.1]); tasS(0.3, 0.6, [0.4, 0.95]); tasS(0.6, 0.97, [0.45, 1.0]); const n = 6, q = (HD - 0.3 - 0.97) / n; for (let i = 0; i <= n; i++) { const h = 0.97 + i * q; if (i < n) { tug(h, h + 0.185); tasS(h + 0.185, h + q, [0.22, 0.66]); } else tasS(h, HD, [0.3, 0.7]); }
    { const da = (c, w, a, b) => D4(c - w, c + w, a, b); pano("skbKir", On, D4(0, L, 0, HD), 0.032, B1, (u, h) => [u / 3.4, h / HD], [...PEN.map((c) => da(c, PW / 2 + SV, PY0 - SV, PY1 + SV)), D4(KU - KW / 2 - 0.2, KU + KW / 2 + 0.2, 0.001, KS + KW / 2)]); }
    // Pencere: taş çerçeve, doğrama, düğümlü yeşil parmaklık, üstünde yelpaze tuğla
    for (const c of PEN) { const x0 = c - PW / 2, x1 = c + PW / 2, p = D4(x0, x1, PY0, PY1), z = -0.09; yanlar("skbTas", On, cev(p), 0.02, -0.34, kar(R.sove[1], 0.8)); pano("skbCam", On, p, -0.32); for (const [u, h, b, k] of [[x0 - SV / 2, PY0 - SV, SV, PY1 - PY0 + 2 * SV], [x1 + SV / 2, PY0 - SV, SV, PY1 - PY0 + 2 * SV], [c, PY1, PW, SV], [c, PY0 - SV, PW, SV], [x0 - SV - 0.02, PY0 - SV, 0.046, PY1 - PY0 + 2 * SV, 1], [x1 + SV + 0.02, PY0 - SV, 0.046, PY1 - PY0 + 2 * SV, 1]].map((q) => (q[4] ? [kutu("skbDuz", On, ...q.slice(0, 4), -0.05, 0.01, R.derz)] && [0, 0, 0, 0] : q)).filter((q) => q[2])) kutu("skbTas", On, u, h, b - 0.004, k - 0.004, -0.05, 0.028, kar(sec(R.sove), 0.98));
      for (const [u, h, b, k] of [[x0 + 0.035, PY0, 0.07, PY1 - PY0], [x1 - 0.035, PY0, 0.07, PY1 - PY0], [c, PY0, PW, 0.07], [c, PY1 - 0.07, PW, 0.07], [c, PY0 + 0.62, PW, 0.05], [c, PY0 + 1.25, PW, 0.05]]) kutu("skbAhsap", On, u, h, b, k, -0.31, -0.26, R.dograma);
      const nx = 4, ny = 9, gx = (i) => x0 + (PW * (i + 0.5)) / nx, gy = (j) => PY0 + ((PY1 - PY0) * (j + 0.5)) / ny; for (let i = 0; i < nx; i++) cubuk(S, "skbBoya", On(gx(i), PY0, z), On(gx(i), PY1, z), 0.012, R.yesil, 6); for (let j = 0; j < ny; j++) cubuk(S, "skbBoya", On(x0, gy(j), z), On(x1, gy(j), z), 0.012, R.yesil, 6); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) cubuk(S, "skbBoya", On(gx(i), gy(j) - 0.026, z), On(gx(i), gy(j) + 0.026, z), 0.028, kar(R.yesil, 1.05), cep ? 5 : 8);
      { const y0 = PY1 + SV, e = (a, k, zz) => { const [x, y] = yelP(a, k); return On(c + x, y0 + y, zz); }, m = cep ? 15 : 23, uv = [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], dl = (ad, a, b, k0, k1, zz, k) => Y(ad).dort(e(a, k0, zz), e(a, k1, zz), e(b, k1, zz), e(b, k0, zz), uv, k);
        for (let i = 0; i < 24; i++) { const a = (i / 24) * PI, b = ((i + 1) / 24) * PI; dl("Duz", a, b, 0.02, 1, 0.004, R.derz); dl("Duz", a, b, 0.94, 1.03, 0.026, kar(R.derz, 0.96 + r() * 0.08)); }
        for (let i = 0; i < m; i++) { const a = ((i + 0.14) / m) * PI, b = ((i + 0.62) / m) * PI, k = kar(sec(R.tugla), 0.95 + r() * 0.25), z = 0.017 + r() * 0.012; dl("Tugla", a, b, 0.4, 0.9, z, k); Y("Tugla").dort(e(a, 0.4, z), e(a, 0.9, z), e(a, 0.9, 0.004), e(a, 0.4, 0.004), uv, kar(k, 0.7)); }
        for (const [k0, k1, n2] of [[0.06, 0.17, 3], [0.22, 0.35, 7]]) for (let i = 0; i < n2; i++) dl("Tugla", ((i + 0.1) / n2) * PI, ((i + 0.84) / n2) * PI, k0, k1, 0.019, kar(sec(R.tugla), 0.95 + r() * 0.25)); } }
    // Kemerli yeşil kapı; kanat dışa, pencereye doğru açık durur
    const kem = (w, y0) => [[KU - w, y0], [KU + w, y0], ...yayN(w, w, KS, 0, 20, KU).reverse()], ac = kem(KW / 2, KY); { const dis = kem(KW / 2 + 0.2, -0.3); pano("skbTas", On, dis, 0.012, kar(R.sove[0], 0.86), undefined, [ac]); const Pd = yayN(KW / 2 + 0.03, KW / 2 + 0.03, KS, 0, 14, KU), Qd = yayN(KW / 2 + 0.21, KW / 2 + 0.21, KS, 0, 14, KU); for (let i = 0; i < 14; i++) { const k = kar(sec(R.sove), 0.9 + r() * 0.12); if (i % 2 === 0) Y("Tas").dort(On(...Pd[i], 0.024), On(...Pd[i + 2 > 14 ? 14 : i + 2], 0.024), On(...Qd[i + 2 > 14 ? 14 : i + 2], 0.024), On(...Qd[i], 0.024), [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], k); } }
    yanlar("skbSiva", On, cev(ac), 0.02, -0.75, kar(R.kapi, 0.55)); pano("skbSiva", On, kem(KW / 2 + 0.9, KY - 0.01), -2.6, renk("#4d4a43")); { const A = kem(KW / 2, KY), G = kem(KW / 2 + 0.9, KY - 0.01), Q = A.concat([A[0]]), V = G.concat([G[0]]); for (let i = 0; i < Q.length - 1; i++) Y("Siva").dort(On(...V[i], -2.6), On(...Q[i], -0.75), On(...Q[i + 1], -0.75), On(...V[i + 1], -2.6), [0, 0, 1, 0, 1, 1, 0, 1], i ? renk("#5b574e") : renk("#4a4640")); } const cz = kem(KW / 2 - 0.07, KY + 0.02); pano("skbBoya", On, ac, 0.05, R.yesil, undefined, [cz]); yanlar("skbBoya", On, cev(cz), 0.05, -0.02, kar(R.yesil, 0.8)); yanlar("skbBoya", On, ac.concat([ac[0]]), 0.05, 0.0, kar(R.yesil, 0.85));
    { const w = KW - 0.12, f = 0.52, h0 = KU - KW / 2 + 0.05, K = (u, h, z = 0) => On(h0 - Math.cos(f) * u - Math.sin(f) * z, h, 0.07 + Math.sin(f) * u - Math.cos(f) * z), p = [[0, KY + 0.04], [w, KY + 0.04], ...yayN(w / 2, w / 2, KS, 0, 18, w / 2).reverse()]; for (const z of [0.022, -0.022]) pano("skbBoya", K, p, z, kar(R.kapi, z > 0 ? 1 : 1.12)); yanlar("skbBoya", K, [...p, p[0]], 0.022, -0.022, R.yesil); cubuk(S, "skbBoya", K(w - 0.08, 1.0, -0.05), K(w - 0.08, 1.2, -0.05), 0.014, R.yesil, 6); }
    kutu("skbDuz", On, KU + 0.05, -0.1, 1.75, 0.25, 0, 1.12, R.beton); kutu("skbSiva", On, KU + 0.05, 0.15, 1.72, 0.018, 0.02, 1.13, R.hali, 1);
  }
  function yanYuz(M, kose) {
    const L = M.l; yuzey(Y("Moloz"), M, 0, L, -0.4, HD, 0, (u, h) => dip([1.04, 1.04, 1.04], u, h), { ad: 0.45, kay: M === Sag ? 0.37 : 0 }); // dipte dökülmüş sıva kuşağı
    yuzey(Y("Siva"), M, 0.5, L - 0.5, -0.3, 0.3, 0.012, (u, h) => kar([0.27, 0.27, 0.17], 0.8 + 0.35 * Math.sin(u * 1.9) ** 2 + h * 0.6), { ad: 0.3 });
    if (M !== Arka) pano("skbKir", M, D4(0, L, 0, HD), 0.022, [1, 1, 1], (u, h) => [u / 3 + 0.4, h / HD]);
    if (kose) for (const s of [0, 1]) { let h = -0.3, i = 0; while (h < HD - 0.05) { const b = Math.min(HD - h, 0.27 + r() * 0.22), w = (i++ % 2 ? 0.36 : 0.78) + r() * 0.2, k = dip(kar(sec(R.tas), 0.9 + r() * 0.14), s * L, h + b / 2); kutu("skbTas", M, s ? L - w / 2 : w / 2, h + 0.008, w, b - 0.016, -0.03, 0.03, k, 1); h += b; } }
    // Fotoğrafta harçtan taşan iri bej taşlar: düzensiz, köşesi kırık, biri ötekinin altında değil
    { const n = cep ? 30 : 110, P = [], y = Y("Tas"); for (let i = 0; i < n * 6 && P.length < n; i++) { const w = 0.12 + r() ** 2 * 0.34, b = w * (0.42 + r() * 0.3), u = 1.1 + r() * (L - 2.2), h = 0.35 + r() * (HD - 0.6); if (P.some((q) => Math.abs(q[0] - u) < (q[2] + w) * 0.62 && Math.abs(q[1] - h) < (q[3] + b) * 0.7)) continue; P.push([u, h, w, b]); const m = 5 + ((r() * 2) | 0), f0 = r() * 0.9, K = Array.from({ length: m }, (_, k) => { const t = f0 + ((k + (r() - 0.5) * 0.5) / m) * 2 * PI, e = 0.42 + r() * 0.12; return [u + Math.cos(t) * w * e, h + Math.sin(t) * b * e]; }), c = kar(sec(R.tas), 0.94 + r() * 0.24), V = K.map(([a, z]) => M(a, z, 0.004)), T2 = K.map(([a, z]) => M(u + (a - u) * 0.82, h + (z - h) * 0.8, 0.03 + r() * 0.018)), O = M(u, h, 0.045), uv = [0, 0, 0.05, 0, 0.05, 0.04, 0, 0.04]; for (let k = 0; k < m; k++) { const j = (k + 1) % m; y.dort(V[k], V[j], T2[j], T2[k], uv, kar(c, 0.78)); y.dort(T2[k], T2[j], O, O, uv, c); } } }
  }
  function sacak() {
    // Taş saçak silmesi: dışa açılan üç kademe
    const kes = [[0, 0], [0.03, 0.02], [0.05, 0.09], [0.11, 0.19], [0.17, 0.25], [0.17, 0.33], [-0.1, 0.33]]; for (const M of [On, Sag, Arka, Sol]) { const n = Math.round(M.l / 1.1); for (let i = 0; i < n; i++) { const c = kar(sec(R.silme), 0.94 + r() * 0.14), f = r(); for (let j = 1; j < kes.length; j++) { const [z0, h0] = kes[j - 1], [z1, h1] = kes[j], u = (k, z) => (k === 0 ? -z : k === n ? M.l + z : (M.l * k) / n), e = 0.004; Y("Tas").dort(M(u(i, z0) + (i ? e : 0), HD + h0, z0), M(u(i + 1, z0) - (i + 1 < n ? e : 0), HD + h0, z0), M(u(i + 1, z1) - (i + 1 < n ? e : 0), HD + h1, z1), M(u(i, z1) + (i ? e : 0), HD + h1, z1), [f, j * 0.04, f + 0.27, j * 0.04, f + 0.27, j * 0.04 + 0.04, f, j * 0.04 + 0.04], kar(c, j === 1 ? 0.8 : j === 5 ? 1.05 : 0.94 + 0.02 * Math.sin(i * 3 + j))); } } }
    const e = 0.33; kirmaCati(S, o, "skb", [-A - e, A + e, -BA - e, BB + e], HD + 0.36, 1.9, [-0.5, 0.5], (BB - BA) / 2, R.kiremit); S.b("skbDuz").duz(Q(-A - 0.1, A + 0.1, -BA - 0.1, BB + 0.1).reverse(), null, X.g + HD + 0.32, kar(R.silme[1], 0.6), 4);
  }
  function sundurma() {
    const u0 = 6.15, u1 = 11.0, hw = 3.42, hd = 2.55, z1 = 2.75, hz = (z) => hw + ((hd - hw) * z) / z1, n = cep ? 18 : 34; for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n - 0.008, k = kar(R.ahsap, 0.85 + r() * 0.25), V = (u, z, d) => On(u, hz(z) + d, z); Y("Ahsap").dort(V(a, 0.02, 0), V(b, 0.02, 0), V(b, z1, 0), V(a, z1, 0), [i * 0.1, 0, i * 0.1 + 0.08, 0, i * 0.1 + 0.08, 1.3, i * 0.1, 1.3], k); }
    kutu("skbAhsap", On, (u0 + u1) / 2, hw - 0.14, u1 - u0, 0.14, 0.01, 0.09, R.ahsapK); { const V = (u, z, d) => On(u, hz(z) + d, z), m = 9; for (let i = 0; i <= m; i++) { const u = u0 + 0.08 + ((u1 - u0 - 0.16) * i) / m; cubuk(S, "skbAhsap", V(u, 0.03, -0.06), V(u, z1 - 0.02, -0.06), 0.055, kar(R.ahsap, 0.95), 4); } const K = Math.round((u1 - u0) / 0.2); for (let i = 0; i < K; i++) cubuk(S, "skbKiremit", V(u0 + 0.1 + i * 0.2, 0.02, 0.05), V(u0 + 0.1 + i * 0.2, z1 + 0.08, 0.05), 0.085, kar(R.ahsapK, 0.9 + r() * 0.3), 6); cubuk(S, "skbAhsap", V(u0 - 0.06, z1, -0.1), V(u1 + 0.06, z1, -0.1), 0.08, R.ahsap, 4); }
    for (const u of [6.4, 8.6, 10.75]) kutu("skbAhsap", On, u, -0.1, 0.13, hd - 0.05, z1 - 0.2, z1 - 0.07, kar(R.ahsap, 1.1));
  }
  function cevre() {
    S.b("skbDos").duz(Q(-8, 8.6, -8.9, 6.6).reverse(), null, X.g + 0.006, [0.86, 0.86, 0.86], 4);
    // Tabela ve yazısız bilgi levhası: yan duvarda, köşeye yakın
    { const L = Sol.l, u = L - 0.86, p = D4(u - 0.64, u + 0.64, 2.5, 2.87); pano("skbTabela", Sol, p, 0.045, B1, (x, h) => [(x - u + 0.64) / 1.28, (h - 2.5) / 0.37]); yanlar("skbBoya", Sol, [...p, p[0]], 0.045, 0.01, [0.6, 0.6, 0.58]); kutu("skbBoya", Sol, L - 0.42, 1.98, 0.3, 0.44, 0.01, 0.035, [0.78, 0.78, 0.76], 1); }
    // Karşıdaki alçak çit bitkisi (fotoğrafta daha yüksektir; yapı görünsün diye alçak tutuldu)
    const cx = 9.6, cz = 6.9; yaprakla(S, "skbOt", (z) => { const u = 5.9 + z() * (cx - 5.9) * 1.2, a = z() * PI, h = 0.05 + 0.75 * Math.sin(a) * (0.8 + 0.25 * Math.sin(u * 3)), b = cz + Math.cos(a) * 0.45; const p = F(u, b, h); return [p, Math.cos(a) > 0 ? X.n : X.n.map((v) => -v)]; }, 1700, r, R.yaprak, 0.075);
    cimen(S, "skbOt", (a, b) => W(a, b, 0), 700, (z) => { const a = -14 + z() * 28, b = -10 + z() * 24; return a > -8 && a < 8.6 && b > -8.9 && b < 6.6 ? null : [a, b]; }, r, R.ot, [0.06, 0.17]); cimen(S, "skbOt", (a, b) => W(a, b, 0), 60, (z) => (z() < 0.5 ? [-A - 0.08 - z() * 0.08, -BA + z() * 10.6] : [-A + z() * 6, BB + 0.05 + z() * 0.1]), r, R.ot, [0.05, 0.14]);
  }
  o.yap = () => { onYuz(); yanYuz(Sag, 1); yanYuz(Sol, 1); yanYuz(Arka, 0); sacak(); sundurma(); cevre(); };
  return cevre30(S, o, "kab-bin-malik");
}
