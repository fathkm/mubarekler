// MUHAMMED EL-ENSÂRÎ MAKAMI (Ayvansaray Caddesi): sahil yolu üzerinde kesme küfeki cepheli, kiremit çatılı tek katlı yapı.
// Dayanak: Commons'ta Sadrettin'in 16 Mayıs 2022 tarihli tek fotoğrafı (CC BY-SA 4.0) ve OpenStreetMap sınırı.
// Tahminler: yalnız cadde cephesi görülür; öteki yüzler ve çatının arkası sade bırakıldı. Cephe boyu kapı oranından, haritadakinden biraz uzun çıktı. Fotoğraftaki geçici onarım afişi çizilmedi, altındaki iki pencere öteki ikisi gibi yapıldı.
// Kitabe yazısı ve tuğra birebir doğrulanmadığı için yerlerine bezeme kondu. İçinin serbest lisanslı fotoğrafı yoktur: ziyaret kapının önünde biter.
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar } from "./uc-kumbetler-orgu.js";
import { malzeme, yarim, levhaM, kanat, kar, PI } from "./cimcime-ortak.js";
import { Mt, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { D4, B1, cev, eksen, sahneO, bosalt, takimla, kirmaCati, kitabeT, madalyonT, mekik, yaprakla, nem, yuzey, gulce } from "./sahabe-ortak.js";

const R = {
  tas: T_(["#cbc8bd", "#c4c1b5", "#d1cec3", "#bfbcb0", "#c9c3b5"]), derz: renk("#a19e93"), mermer: T_(["#d3d6d4", "#c9cdcb", "#dcdedb"]), kiremit: T_(["#a65a43", "#97503b", "#b3664d", "#8a4a38", "#ad6a55"]), alin: renk("#8a4029"), oluk: renk("#8b9698"), kapi: renk("#8a4527"), demir: renk("#214f62"), altin: renk("#d0a63c"),
  tasY: T_(["#a9a496", "#9b9688", "#b5b0a2", "#8f8a7d"]), tugla: T_(["#91705f", "#7f5f51", "#9d7c69"]), siva: renk("#b7b1a3"), ahsap: renk("#5a4a42"), yaprak: T_(["#4d7d2b", "#5f9434", "#78aa3f", "#3a6524", "#8fb84c"])
};
const L = 12.8, A = L / 2, BB = 5.1, HD = 3.9, PEN = [1.6, 3.93, 8.97, 11.21], PW = 1.32, PH = 2.02, KU = 6.47, KW = 1.33, KH = 2.05, KY = 0.06; // u: cephenin sol ucundan

const levhaT = () => { const [c, x] = tuval(256, 768); x.fillStyle = "#ecebe7"; x.fillRect(0, 0, 256, 768); x.fillStyle = "#14382d"; x.beginPath(); x.moveTo(256, 380); x.bezierCurveTo(230, 500, 40, 490, 0, 630); x.lineTo(0, 768); x.lineTo(256, 768); x.fill(); x.fillStyle = x.strokeStyle = "#14382d"; gulce(x, 54, 62, 26); return c; };
const sokakT = () => { const [c, x] = tuval(512, 224); x.fillStyle = "#b3262c"; x.fillRect(0, 0, 512, 224); x.fillStyle = "#24418f"; x.fillRect(0, 170, 512, 54); x.strokeStyle = x.fillStyle = "#f4f2ee"; x.lineWidth = 8; x.strokeRect(6, 6, 500, 212); x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 78px Arial, sans-serif"; x.fillText("AYVANSARAY", 256, 72, 460); x.font = "600 40px Arial, sans-serif"; x.fillText("CADDESİ", 256, 136, 300); return c; };
const M_ = (cep) => malzeme("sme", cep, () => { const Y = yarim(cep); return {
  smeKit: levhaM(kitabeT(1024, 360, 5, "#123a2b", "#d4aa42"), cep), smeMad: levhaM(madalyonT(256, "#123a2b", "#d4aa42"), cep), smeLevha: levhaM(levhaT(), cep), smeSiva: isle(Mt({ map: doku(sivaD(1711)), roughness: 0.95 }), "siva", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.05 }), smeMermer: Mt({ map: doku(Y(blok(1712, ["#e6e8e6", "#dfe2e0", "#ebecea"], { sira: 1, w0: 3.8, w1: 4, derz: "#e2e4e2", dg: 0, yas: 0.25, damar: 16 }))), roughness: 0.6 }),
  smeKiremit: isle(Mt({ map: doku(sivaD(1713)), roughness: 0.9 }), "puruzlu", { uv: [2, 2], guc: 0.4, kabart: 0.6, doy: 0.05 }), smeCam: Mt({ color: "#26312f", roughness: 0.14, metalness: 0.45 }), smeSokak: levhaM(sokakT(), cep), smeCamT: Mt({ color: "#8d9698", roughness: 0.18, metalness: 0.3 }), smeAltin: Mt({ roughness: 0.35, metalness: 0.7 }), smeYer: isle(Mt({ map: doku(Y(blok(1714, ["#a3a29d", "#999893", "#abaaa5"], { sira: 10, w0: 0.4, w1: 0.42, derz: "#7b7a75", dg: 2, yas: 0.3 }))), roughness: 0.92 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.7, doy: 0.04 }), smeTugla: Mt({ roughness: 0.95 })
}; });

export function muhammedEnsari(S) {
  const X = eksen(S, [-0.03, 0], 36.5, [12, 9]), { P, ab, W, hat, yuzler, Q } = X, cep = !!S.cep, F = (u, b, h) => W(u - A, b, h);
  const o = sahneO(S, X, {
    yari: 7.6, vakit: "sabah", tepe: 7.4, yayDar: [-9, 8], hedefKay: X.n.map((v) => v * 3.4), bakisAyar: { u: 0.1, e: 0.08, d: 13.2, dik: { s: 0.1, e: 0.2, d: 25 } }, icMalzeme: () => M_(S.cep), yuru: [...P(1.8, 11), ...P(0.4, 6.6)],
    dolu: [Q(-A, A, -BB, BB), Q(-A - 3.6, -A - 0.1, 1.2, BB - 0.3)], alan: [["kaldirimZ", Q(-A - 5, A + 6, BB, BB + 1.7)]], sil: (b) => /Muhammed El-Ensari/.test(b.ad || "") || (!!b.ek && Math.hypot(...ab(...b.m)) < 16), agac: [],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.35 && Math.abs(b) < BB + 0.35) return false; if (a < -A && a > -A - 4.4 && b < BB + 0.1 && b > 0) return false; if (a > A && a < A + 6 && Math.abs(b - 4.4) < 0.7) return false; return undefined; }
  });
  o.ziyaret = () => [
    { yol: [F(9.6, 14.5, 2.2), F(8.4, 12.8, 1.9)], bak: F(6.2, BB, 2.5), ad: "Muhammed el-Ensârî Makamı", yazi: "Ayvansaray'da, kara surlarının Haliç'e ulaştığı yerde, sahil yolu üzerindedir. Halk arasında “Ensar Dede” diye bilinir. İstanbul kuşatmasına Medine'den gelip burada vefat ettiğine inanılır." },
    { yol: [F(10.4, 9.6, 1.8), F(9.9, 8.1, 1.72)], bak: F(8.97, BB, 1.35), ad: "Pencereler", yazi: "Kesme küfeki cephede, mermer söveli dört geniş pencere kapının iki yanına dizilir. Lacivert demir parmaklıkların düğümleri yaldızlıdır." },
    { yol: [F(8.0, 8.1, 1.75), F(6.7, 7.9, 1.75)], bak: F(KU, BB, 2.95), ad: "Kitâbe", yazi: "Türbeyi 1711'de IV. Mehmed'in kızı Hatice Sultan yaptırmıştır. Kapının üzerinde II. Mahmud'un tuğrasıyla onarım kitâbesi vardır; yazıları burada bezemeyle gösterildi." },
    { yol: [F(6.3, 8.2, 1.7)], bak: F(KU, BB, 1.3), ad: "Kapının önünde dua", yazi: "Kapı tek bir odaya açılır; içeride bir kuyu bulunduğu yazılır. İçerinin serbest lisanslı fotoğrafı bulunamadığı için ziyaret burada, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...F(5.2, 6.5, 0).slice(0, 2), X.g + 0.1, P(KU - A, BB), "dua", "ceketli", 1]];
  bosalt(S, o, [[-13, 13.5, -6, 24]]);
  takimla(S, "sme", o, R.tas, R.derz, 1711); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, [On, Sag, Arka, Sol] = yuzler(-A, A, -BB, BB), SV = 0.27, LN = 0.27;

  function cephe() {
    const ac = [...PEN.map((c) => [c, PW, KY - 0.02, PH]), [KU, KW, KY, KH]], delik = ac.map(([c, w, , h]) => ({ u0: c - w / 2 - SV, u1: c + w / 2 + SV, alt: -1, ust: () => h + LN })), HS = [-0.3, 0.32, 0.74, 1.16, 1.6, 2.02, 2.42, 2.84, 3.2, 3.56, HD];
    tasDuvar(Y("Tas"), On, HS, () => [0, L], { r, en: [0.7, 1.55], g: 0.0035, gu: 0.0035, dd: 0.008, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.005, renk: (j, z, u, h) => kar(sec(R.tas, z), (0.95 + z() * 0.09) * nem(h, HD, u)) });
    for (const [c, w, y0, h] of ac) { const kp = c === KU; for (const s of [-1, 1]) kutu("smeMermer", On, c + s * (w / 2 + SV / 2), -0.1, SV - 0.006, h + 0.1 - 0.004, -0.06, 0.022, kar(sec(R.mermer), nem(0.5, HD, c))); kutu("smeMermer", On, c, h, w + 2 * SV + 0.06, LN, -0.06, 0.028, sec(R.mermer)); const p = D4(c - w / 2, c + w / 2, y0, h); yanlar("smeMermer", On, cev(p), 0.0, -0.34, kar(R.mermer[1], 0.82));
      if (kp) { for (const s of [0, 1]) kanat(T, "smeAhsap", (u, h, z = 0) => On(c - w / 2 + (s ? w / 2 + 0.004 : 0) + u, h, z), 0, w / 2 - 0.004, y0, h, -0.17, R.kapi, [[w / 4, y0 + 0.16, w / 2 - 0.2, 0.5], [w / 4, y0 + 0.8, w / 2 - 0.2, h - y0 - 0.95]]); kutu("smeAltin", On, c + 0.06, 0.84, 0.045, 0.24, -0.17, -0.145, R.altin); cubuk(S, "smeAltin", On(c + 0.06, 0.99, -0.15), On(c + 0.06, 0.99, -0.08), 0.026, R.altin, 8); pano("smeKara", On, p, -0.22, B1); kutu("smeMermer", On, c, -0.05, w, 0.11, -0.34, 0.05, R.mermer[1]); continue; }
      pano("smeCam", On, p, -0.3); const x0 = c - w / 2 + 0.035, x1 = c + w / 2 - 0.035; mekik(S, "smeDemir", On, x0, x1, y0 + 0.04, h - 0.03, -0.1, { n: 5, p: 0.36, q: 0.0145, c: R.demir, topuz: R.altin, topuzAd: "smeAltin", kose: 0.1, tb: 0.028 }); kutu("smeDemir", On, c, y0, 0.05, h - y0, -0.12, -0.085, R.demir); for (const h1 of [y0 + 0.02, y0 + 0.5, h - 0.5]) kutu("smeDemir", On, c, h1, w - 0.05, 0.03, -0.125, -0.095, R.demir); }
    // Kitabe, altındaki küçük rozet, üstünde yuvarlak madalyon
    { const u = KU + 0.02, k = D4(u - 1.03, u + 1.03, 2.48, 3.2); pano("smeKit", On, k, 0.05, B1, (x, h) => [(x - u + 1.03) / 2.06, (h - 2.48) / 0.72]); yanlar("smeAltin", On, cev(k), 0.05, 0, R.altin); const da = (R0, cy) => Array.from({ length: 32 }, (_, i) => [u + R0 * Math.cos((i / 32) * 2 * PI), cy + R0 * Math.sin((i / 32) * 2 * PI)]); pano("smeAltin", On, da(0.055, 2.42), 0.045, R.altin); kutu("smeMermer", On, u, 3.24, 0.74, 0.56, -0.01, 0.018, R.mermer[1]); pano("smeDemir", On, da(0.25, 3.52), 0.034, renk("#5d6b66")); yanlar("smeDemir", On, cev(da(0.25, 3.52)), 0.034, 0, renk("#5d6b66")); pano("smeMad", On, da(0.21, 3.52), 0.042, B1, (x, h) => [0.5 + (x - u) / 0.44, 0.5 + (h - 3.52) / 0.44]); }
    kutu("smeDemir", On, KU, 2.13, 0.17, 0.1, 0.02, 0.04, renk("#a32a22"));
    for (const c of [0.24, L - 0.24]) for (const [h, q, z] of [[3.6, 0.07, 0.05], [3.67, 0.07, 0.09], [3.74, 0.16, 0.13]]) kutu("smeTas", On, c, h, 0.48 + z, q, -0.02, z, kar(R.tas[2], 0.96)); for (const c of [0.24, L - 0.24]) kutu("smeTas", On, c, -0.1, 0.46, 3.7, -0.02, 0.03, kar(R.tas[1], 0.98));
    { const p = D4(11.4, 11.97, 2.74, 3.0); pano("smeSokak", On, p, 0.03, B1, (x, h) => [(x - 11.4) / 0.57, (h - 2.74) / 0.26]); yanlar("smeDemir", On, cev(p), 0.03, 0, R.oluk); }
    // Ayaklı bilgi levhası (yazısız)
    { const u = 7.72, M = (x, h, z = 0) => On(x, h, z + 0.4), p = D4(u - 0.21, u + 0.21, 0.62, 2.1); pano("smeLevha", M, p, 0.02, B1, (x, h) => [(x - u + 0.21) / 0.42, (h - 0.62) / 1.48]); kutu("smeDemir", M, u, 0.62, 0.42, 1.48, -0.03, 0.014, [0.8, 0.8, 0.78]); for (const s of [-1, 1]) kutu("smeDemir", M, u + s * 0.17, 0, 0.035, 0.64, -0.03, 0, [0.8, 0.8, 0.78]); kutu("smeMermer", M, u, 0, 0.5, 0.06, -0.12, 0.1, R.mermer[1]); }
  }
  function oteki() {
    for (const [M, k] of [[Sag, 0.95], [Sol, 0.95], [Arka, 1]]) yuzey(Y("Siva"), M, 0, M.l, -0.4, HD + 0.6, 0, (u, h) => kar(R.siva, k * nem(h, HD + 0.6, u)), { ad: 0.8 }); for (const a of [-A, A]) pano("smeSiva", (u, h, z = 0) => W(a + z, a > 0 ? -u : u, h), [[-BB, HD + 0.5], [BB, HD + 0.5], [0, HD + 3.4]], 0, kar(R.siva, 0.95));
  }
  function cati() {
    const e = 0.55, h = 4.5, yk = 3.05, b1 = BB + e, a0 = -A - 0.45, a1 = A + 0.45, m = 10, w = (a1 - a0) / m; kirmaCati(S, o, "sme", [a0, a1, -b1, b1], h, yk, [a0, a1], 0, R.kiremit, { en: 0.225, boy: 0.38 });
    // Saçak altı: boydan boya yatay tahtalar
    for (const [y, q, z] of [[0, 0.155, 0.085], [0.165, 0.155, 0.095], [0.33, 0.24, 0.14]]) for (let i = 0; i < 4; i++) { const w4 = (L + 0.6) / 4; kutu("smeDuz", On, -0.3 + (i + 0.5) * w4, HD + y, w4 - 0.004, q, 0, z, kar(R.alin, 0.92 + r() * 0.14)); } for (let i = 0; i < m; i++) { const p = a0 + i * w; Y("Duz").dort(W(p, BB, h - 0.06), W(p + w - 0.01, BB, h - 0.06), W(p + w - 0.01, b1 - 0.02, h - 0.06), W(p, b1 - 0.02, h - 0.06), [0, 0, 0.6, 0, 0.6, 0.3, 0, 0.3], kar(R.alin, 0.8)); }
    kutu("smeDuz", On, L / 2, h - 0.1, a1 - a0, 0.12, e - 0.05, e - 0.01, kar(R.alin, 0.9)); cubuk(S, "smeDemir", W(a0 - 0.05, b1 + 0.05, h - 0.02), W(a1 + 0.05, b1 + 0.05, h - 0.02), 0.07, R.oluk, 8);
    for (const u of [0.12, L - 0.16]) { cubuk(S, "smeDemir", F(u, b1 + 0.05, h - 0.04), F(u, b1 + 0.03, h - 0.4), 0.05, R.oluk, 8); cubuk(S, "smeDemir", F(u, b1 + 0.03, h - 0.4), F(u, BB + 0.11, HD - 0.35), 0.05, R.oluk, 8); cubuk(S, "smeDemir", F(u, BB + 0.11, HD - 0.3), F(u, BB + 0.11, 0.3), 0.05, R.oluk, 8); for (const y of [0.9, 2.2, 3.3]) kutu("smeDemir", On, u, y, 0.14, 0.04, 0.02, 0.165, kar(R.oluk, 0.8)); }
    // Mahyaya yakın altı gözlü çatı penceresi
    const E = (u, s, z) => W(u - A, b1 * (1 - s) + z * 0.47, h + yk * s + z * 0.88), s0 = 0.74, s1 = 0.93; for (let i = 0; i < 6; i++) { const u0 = 5.25 + i * 0.8, u1 = u0 + 0.74; Y("CamT").dort(E(u0, s0, 0.16), E(u1, s0, 0.16), E(u1, s1, 0.16), E(u0, s1, 0.16), [0, 0, 1, 0, 1, 1, 0, 1], B1); for (const u of [u0 - 0.03, u1 + 0.03]) cubuk(S, "smeDemir", E(u, s0, 0.15), E(u, s1, 0.15), 0.035, R.oluk, 4); } for (const s of [s0, s1]) cubuk(S, "smeDemir", E(5.2, s, 0.15), E(10.05, s, 0.15), 0.045, R.oluk, 4); Y("Demir").dort(E(5.2, s0, 0.0), E(10.05, s0, 0.0), E(10.05, s0, 0.16), E(5.2, s0, 0.16), [0, 0, 1, 0, 1, 1, 0, 1], R.oluk);
  }
  function cevre() {
    S.b("smeYer").duz(Q(-A - 5, A + 6, BB - 0.1, BB + 1.55).reverse(), null, X.g + 0.03, B1, 4); { const M = hat([-A - 5, BB + 1.55], [A + 6, BB + 1.55]), n = 22; for (let i = 0; i < n; i++) kutu("smeTas", M, ((i + 0.5) * M.l) / n, -0.2, M.l / n - 0.012, 0.25, 0, 0.16, kar(R.tas[1], 0.72 + r() * 0.12)); }
    // Sağdaki eski taş ve tuğla sıralı duvar
    { const M = hat([A + 0.02, 4.45], [A + 5.8, 4.1]), tn = (h, z) => (0.82 + z() * 0.22) * nem(h, 3.7, h); let h = -0.3, i = 0; while (h < 3.6) { const tu = i++ % 2, q = tu ? 0.17 : 0.2 + r() * 0.1; tasDuvar(Y(tu ? "Tugla" : "Tas"), M, tu ? [h, h + q / 3, h + (2 * q) / 3, h + q] : [h, h + q], () => [0, M.l], { r, en: tu ? [0.26, 0.4] : [0.22, 0.6], g: 0.007, gu: 0.007, dd: 0.02, derz: renk("#8d7a6b"), kal: () => (r() - 0.4) * 0.03, renk: (j, z) => kar(sec(tu ? R.tugla : R.tasY, z), tn(h, z)) }); h += q; } kutu("smeTas", M, M.l / 2, h, M.l, 0.1, -0.6, 0.04, kar(R.tasY[1], 0.9)); }
    // Soldaki sarmaşık kaplı köşe
    { const a0 = -A - 3.5, a1 = -A - 0.12, b0 = 1.4, b1 = BB - 0.25, H = 6.6, G = [hat([a0, b1], [a1, b1]), hat([a1, b1], [a1, b0]), hat([a0, b0], [a0, b1])]; for (const M of G) yuzey(Y("Siva"), M, 0, M.l, -0.3, H - 0.3, 0, () => renk("#46692c"), { ad: 1.2 }); S.b("smeSiva").duz(Q(a0, a1, b0, b1).reverse(), null, X.g + H - 0.3, renk("#3a5a28"), 4); const N = [X.n, X.t, X.t.map((v) => -v)], ku = (M, u, h) => 0.18 * Math.sin(u * 2.1 + h * 1.3) + 0.14 * Math.sin(h * 2.7 + u) + 0.12; for (const [k, n] of [[0, 5200], [1, 3800], [2, 1200]]) yaprakla(S, "smeOt", (z) => { const u = z() * (G[k].l + 0.6) - 0.3, h = z() * H; return [G[k](u, h, Math.max(0.02, ku(k, u, h))), N[k]]; }, n, r, R.yaprak, 0.1); yaprakla(S, "smeOt", (z) => { const t = z() * 6.283; return [W(a0 + z() * (a1 - a0), b0 + z() * (b1 - b0), H - 0.3 + z() * 0.35), [Math.cos(t), Math.sin(t)]]; }, 1800, r, R.yaprak, 0.1); yaprakla(S, "smeOt", (z) => { const q = z() ** 1.6, h = 4.35 + z() * 0.8 + q * 0.1; return [W(-A - 0.3 + q * 1.5, BB + 0.3 - (h - 4.4) * 1.5 + z() * 0.3, h + 0.15), X.n]; }, 700, r, R.yaprak, 0.09); }
  }
  o.yap = () => { cephe(); oteki(); cati(); cevre(); };
  return o;
}
