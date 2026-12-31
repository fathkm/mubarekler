// PÎR EMÎR SULTAN TÜRBESİ (Bursa, Piremir): sekizgen, almaşık duvarlı, kurşun kubbeli türbe; taş döşeli avlu, yola çıkan merdiven ve mezarlık. Yalnız dış.
// Dayanak: OpenStreetMap sınırı ve Mustafa DUMAN'ın Commons'taki fotoğrafları (CC BY 3.0). Renkler ve taş sıraları bu fotoğraflardan ölçüldü.
// Kapının yönü, avlunun sınırları, merdivenin yeri ve mezarların dizilişi fotoğraflardaki komşuluklardan çıkarılmış tahmindir.
import { B, renk, uz, ccw } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, yaz, dalliZemin } from "./bursa-ortak.js";
import { D2, PI2, T_, D, almasik, orguMat, benek, mermerCiz, kursunCiz, cokg, basik, boslukN, kemerTasli, kirpiSacak, kursunKubbe, altPencere, eskimeMat, akinti, nem, yuzS, ofset, yaprakAt, obek } from "./hamza-bey-orgu.js";

// Fotoğraftaki kemer: omuzları dolgun, tepesi az sivri
const siv = (W, H, y = 0, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n), s = Math.abs(Math.cos(f)); return [W * Math.cos(f), y + H * (0.84 * Math.sqrt(1 - s ** 2.2) + 0.16 * (1 - s))]; });
const MD = 3, UV = 1 / MD, N0 = -27.5 * D2, AP = 3.35, H = 5.89;
const R = { tugla: T_(["#ab7259", "#b57f66", "#9f674f", "#bd8d74"]), kemer: T_(["#c08468", "#b67a5e", "#cb9379", "#ae7257"]), dis: T_(["#96634a", "#84543e", "#a37156"]), derz: renk("#b9a890"), mer: renk("#f4f3ee"), demir: renk("#6b4630"), ahsap: renk("#b2592a"), kursun: renk("#f4f5f3"), oluk: renk("#5b6063"), etek: renk("#dcdad2"), tas: renk("#b7ad99"), yesil: renk("#3f9a7c"), siyah: renk("#26282a"), beton: renk("#c3bdae") };
const CIZ = {
  duvar: () => almasik({ tohum: 900, kat: 6, tasS: 2, tasP: 0.72, tug: 2, tas: ["#bfac8a", "#a99a7c", "#cdbf9f", "#8f8874", "#b8a783", "#dcd3bd", "#5f6665", "#ad9872", "#c8baa0", "#7d7f76", "#a08a66", "#b9b2a2"], tugla: ["#ad7257", "#a0644a", "#bb8268", "#965a42"], derz: "#ad9d83", kaba: 0.75, delik: 0.6, dikT: 0.34, w0: 130, w1: 260, tugK: 0.5, tugW: 120, kir: 0.2, yakin: 0.12, cesit: 0.28 }),
  kitabe() { // kapı üstündeki üç satır; fotoğraftan okunduğu gibi
    const w = 768, h = 512, [c, x] = tuval(w, h); x.clearRect(0, 0, w, h); for (const [t, y, en, b] of [["بناء هذه التربة لمحمد امين", 104, 620, 172], ["الشهير بپير امير سلطان", 300, 620, 172], ["سنه ٩٠٠ هجرى نبوى", 452, 400, 84]]) { x.fillStyle = "#cbbfa5"; x.fillRect((w - en) / 2, y - b / 2, en, b); x.strokeStyle = "rgba(90,78,56,.5)"; x.lineWidth = 2; x.strokeRect((w - en) / 2 + 5, y - b / 2 + 5, en - 10, b - 10); yaz(x, t, w / 2, y + 2, en - 30, b * 0.74, "#1e1c19"); } return c; },
  levha() { const w = 512, h = 360, [c, x] = tuval(w, h); x.fillStyle = "#f1f1ec"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8c8f8c"; x.lineWidth = 6; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#1c2226"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 62px Arial, sans-serif"; x.fillText("PİREMİR SULTAN", w / 2, 118, 450); x.font = "700 58px Arial, sans-serif"; x.fillText("TÜRBESİ 900 HİCRİ", w / 2, 244, 450); for (const [a, b] of [[26, 26], [486, 26], [26, 334], [486, 334]]) { x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); } return c; },
  bilgi() { const w = 256, h = 384, [c, x] = tuval(w, h), r = rasgele(4); x.fillStyle = "#eceae2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#777"; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8); for (let i = 0; i < 19; i++) { const e = 170 + r() * 40; x.fillStyle = "rgba(70,70,70,.55)"; x.fillRect((w - e) / 2, 26 + i * 18, e, 5); } return c; },
  kapi() { // piramit göbekli, iki kanatlı hardal sarısı ahşap kapı
    const w = 512, h = 1024, [c, x] = tuval(w, h), r = rasgele(8); x.fillStyle = "#a8691c"; x.fillRect(0, 0, w, h); for (let i = 0; i < 220; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "92,48,8" : "226,160,70"},${r() * 0.12})`; x.fillRect(r() * w, 0, 1 + r() * 3, h); }
    for (const X of [0, 262]) for (const [y, Hh] of [[92, 150], [300, 330], [708, 226]]) { const a = X + 44, W = 162, cer = (d, ust, alt) => { x.fillStyle = ust; x.fillRect(a - d, y - d, W + 2 * d, Hh + 2 * d); x.fillStyle = alt; x.fillRect(a - d + 5, y - d + 5, W + 2 * d - 5, Hh + 2 * d - 5); }; cer(12, "#6f410c", "#c9893a"); cer(5, "#7a490f", "#a96b1e"); for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(80,42,8,${r() * 0.1})`; x.fillRect(a + r() * W, y, 1 + r() * 2, Hh); } }
    x.fillStyle = "#4d2b08"; x.fillRect(247, 0, 5, h); x.fillStyle = "#c08033"; x.fillRect(253, 0, 6, h); x.fillStyle = "#5d5a52"; x.fillRect(240, 446, 44, 7); x.fillStyle = "#c9ccca"; x.fillRect(252, 456, 22, 26); x.fillStyle = "#7a5a26"; x.beginPath(); x.arc(282, 520, 9, 0, 7); x.fill(); return c; },
  petek() { // yuvarlak dipli şişe camlı tepe penceresi
    const w = 256, h = 384, [c, x] = tuval(w, h), r = rasgele(12), a = 44; x.fillStyle = "#8f8773"; x.fillRect(0, 0, w, h); for (let j = 0; j < 10; j++) for (let i = 0; i < 7; i++) { const X = i * a + (j % 2 ? 22 : 0) - 4, Y = 14 + j * 39, k = ["#a9b7a4", "#7f9488", "#c5cdb9", "#93a58c", "#b9b98f"][(r() * 5) | 0]; x.fillStyle = "#5c5646"; x.beginPath(); x.arc(X, Y, 20, 0, 7); x.fill(); x.fillStyle = k; x.beginPath(); x.arc(X, Y, 17, 0, 7); x.fill(); x.fillStyle = "rgba(40,54,46,.5)"; x.beginPath(); x.arc(X, Y, 7, 0, 7); x.fill(); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; x.beginPath(); x.arc(X, Y, 12, 3.4, 5); x.stroke(); } return c; },
  mezar() { const w = 256, h = 384, [c, x] = tuval(w, h); x.fillStyle = "#e6e5df"; x.fillRect(0, 0, w, h); x.save(); x.globalAlpha = 0.28; dalliZemin(x, w, h, 44, 19, { dal: "#77807a", yaprak: ["#8b938c", "#a5aca4"], cicek: ["#8b938c", "#a5aca4", "#77807a"], kalin: 3 }); x.restore(); x.strokeStyle = "rgba(110,116,112,.6)"; x.lineWidth = 5; x.strokeRect(20, 20, w - 40, h - 40); return c; }
};
let onbellek = null; unutulacak(() => (onbellek = null));
function malzeme() {
  if (onbellek) return onbellek; const t = (c) => doku(c), tk = (c) => doku(c, { tekrar: false });
  return (onbellek = { peDuvar: isle(orguMat(D, CIZ.duvar(), 1.9), "tas", { uv: [MD, MD], guc: 0.45, kabart: 0.35, doy: 0.2 }), peTas: D({ map: t(benek(901, 0.26)), roughness: 0.95 }), peMermer: isle(D({ map: t(mermerCiz(902, "#e9e9e6", "150,158,168")), roughness: 0.55 }), "mermer", { uv: [2, 2], guc: 0.4, kabart: 0.4, doy: 0.2 }), peKursun: D({ map: t(kursunCiz(903)), roughness: 0.6, metalness: 0.18 }), peDemir: D({ roughness: 0.55, metalness: 0.35 }), peCam: D({ color: "#1b2022", roughness: 0.14, metalness: 0.1 }), peAhsap: D({ map: t(benek(904, 0.14)), roughness: 0.5 }), peKapi: D({ map: tk(CIZ.kapi()), roughness: 0.35 }), pePetek: D({ map: tk(CIZ.petek()), roughness: 0.35 }), peKitabe: D({ map: tk(CIZ.kitabe()), roughness: 0.7, alphaTest: 0.5 }), peLevha: D({ map: tk(CIZ.levha()), roughness: 0.5 }), peBilgi: D({ map: tk(CIZ.bilgi()), roughness: 0.6 }), peMezar: D({ map: tk(CIZ.mezar()), roughness: 0.6 }), peEski: eskimeMat(905), peYap: D({ roughness: 0.95 }) });
}

export function pirEmir(S) {
  const C = [-2.8, 4.2], r = rasgele(1495), cep = S.cep, u = [Math.cos(N0), Math.sin(N0)], v = [-u[1], u[0]], K = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], g = S.ham(...C) - 0.55, P0 = cokg(C, AP, 8, N0); // a: kapı yönü, b: kapıya bakanın sağı
  const yerel = (x, y) => [(x - C[0]) * u[0] + (y - C[1]) * u[1], (x - C[0]) * v[0] + (y - C[1]) * v[1]];
  const B0 = -7.9, A0 = -5.4, A1 = 11, B1 = 7.4, MB = [-7.35, -5.45], MA = [0.4, -4], us = Math.max(1.6, S.ham(...K(-5.2, -6.4)) - g), N = Math.round(us / 0.168), bas = us / N, der = (MA[0] - MA[1]) / N; // avlu sınırı ve merdiven
  const yer = (x, y, h) => {
    const [a, b] = yerel(x, y); if (a < -30 || a > 30 || b < -30 || b > 30) return h;
    if (b > MB[0] - 0.02 && b < MB[1] + 0.02 && a < MA[0]) return a > MA[1] ? g - 0.2 : g + us - 0.04 + (h - g - us + 0.04) * yum(0.6, 6, MA[1] - a); // merdivenin altı ve başı
    const da = Math.max(A0 - a, 0), db = Math.max(B0 - b, 0), yat = yum(0, 6, Math.hypot(Math.max(a - A1, 0), Math.max(b - B1, 0))), kade = (q, k, L) => g + k * Math.min(1, q / 0.24) + (h - g - k) * yum(0.24, L, q); // duvar arkasında toprak önce duvar boyu, sonra yamaca doğru yükselir
    const z = Math.max(db ? kade(db, 0.5, 6.5) : g, da ? kade(da, 1.12, 4) : g); return z + (h - z) * yat;
  };
  const AV = ccw([K(A0 + 0.1, B0 + 0.1), K(A1 - 0.4, B0 + 0.1), K(A1 - 0.4, 5.2), K(5.5, B1 - 0.8), K(A0 + 0.1, B1 - 0.8)]), w = (a, b, h) => [...K(a, b), g + h];
  const o = {
    merkez: C, yari: 5, on: u, tepe: 9.1, vakit: "ogle", yer, hedefKay: [0, 0], sil: (b) => b.tur === "turbe" && uz(b.m, C) < 9, dolu: [P0, ccw([K(MA[0], MB[0]), K(MA[0], MB[1]), K(MA[1], MB[1]), K(MA[1], MB[0])])],
    alan: [["cim", ccw([K(-15, -16), K(18, -16), K(18, 15), K(-15, 15)])], ["andezitZ", AV]],
    agac: [["servi", ...K(-8.2, -4.2), 1.25], ["servi", ...K(-7, -9.6), 1.35], ["servi", ...K(-9.5, 2.5), 1.0], ["servi", ...K(-6.8, 9.4), 1.15], ["servi", ...K(1.5, 11.5), 1.45], ["servi", ...K(5.5, 12.5), 1.5], ["servi", ...K(8.6, 11.8), 1.35], ["cinar", ...K(9.6, 10.4), 0.62], ["servi", ...K(-12, -2), 1.1], ["servi", ...K(14, 9), 0.95], ["servi", ...K(-1, -13), 1.35], ["servi", ...K(3.5, -14), 1.2]],
    yama: { m: K(1, -1), y: 14 }, bakis: { u: [Math.cos(-52 * D2), Math.sin(-52 * D2)], e: 0.1, d: 15.5 }, yuru: [...K(9, -1.5), ...K(6, 0)], icMalzeme: malzeme
  };
  o.insanOto = 0; o.insan = () => [[...K(6.2, 4.6), S.h(...K(6.2, 4.6)), K(0, 0), "dua", cep ? "ceketli" : "amca"], [...K(-0.6, -4.7), S.h(...K(-0.6, -4.7)), K(0, 0), "dua", "hanim"], [...K(8, 5.8), S.h(...K(8, 5.8)), K(0, 0), "bagli", "genc"]];
  o.ziyaret = () => [
    { yol: [w(11, -7, 3), w(9, -4.6, 1.9)], bak: w(1, 0, 3), ad: "Pîr Emîr Sultan Türbesi", yazi: "Kapı kitabesindeki adı Muhammed Emin, tanınan adı Pîr Emîr Sultan'dır. Bursa'nın güneydoğu yamacında, bugün mezarlıkla çevrili sekizgen türbesinde yatar." },
    { yol: [w(7.4, -1.6, 1.75), w(6, 0.1, 1.72)], bak: w(AP, 0, 1.75), ad: "Kapı ve kitabe", yazi: "Mermer aynadaki kitabe şöyledir: \"Binâü hâzihi't-türbe li-Muhammed Emîn, eş-şehîr bi-Pîr Emîr Sultan, sene 900 hicrî-i nebevî.\" Hicrî 900 yılı, milâdî 1494-1495'e denk gelir. İçinin serbest fotoğrafı olmadığı için modelde kapı kapalıdır." },
    { yol: [w(6.4, 3, 1.75), w(4.6, 4.6, 1.7)], bak: w(2.3, 2.3, 1.7), ad: "Pencere ve örgü", yazi: "İki sıra taşı iki sıra tuğla izler. Mermer söveli pencerelerin üstünde, tuğlaları ışın gibi dizilmiş sivri kemerler vardır." },
    { yol: [w(6, 6, 2), w(2.6, 7, 2.1)], bak: w(0.6, 1.5, 5.2), ad: "Saçak ve kubbe", yazi: "Saçağın altını testere dişi tuğla sıraları dolanır. Kurşun kubbenin eteği, sekizgen saçağa doğru açılarak iner. Üst pencerelerde yuvarlak camlar bulunur." },
    { yol: [w(6.5, 1, 1.9), w(5, -5.6, 1.8)], bak: w(-3, -6.4, 1.8), ad: "Merdiven", yazi: "Avlu yoldan aşağıdadır, yola taş merdivenle çıkılır. Pîr Emîr'in 1495'te yaptırdığı söylenen cami yolun karşısındadır. Serbest fotoğrafı bulunmadığı için cami burada sade bir kütle olarak durur." },
    { yol: [w(12, -6, 3.5), w(15, -9, 4)], bak: w(0, 0, 2.5), ad: "Mezarlık", yazi: "Türbenin çevresi selvili bir mezarlıktır. Modeldeki mezar taşları temsilîdir, üzerlerinde isim yoktur. Burada sessizce Fâtiha okunur." }
  ];
  o.yap = () => { turbe(); avlu(); mezarlar(); };
  const F_ = (a, b, z = g) => yuzS(S, yuz(S, a, b, z)), dv = (F, sh, z, kal) => F.sek("peDuvar", sh, z, kal, B, UV), TK = [[0.06, R.kemer]];
  const halka = (F, W, h, y, en, z = 0) => { kemerTasli(F, "peTas", siv(W, h, y, 24), en, z, TK, r, { derz: R.derz, kal: 0.012, pay: 0.02 }); F.serit("peTas", siv(W + en + 0.03, h + en * 1.15, y, 24).reverse(), 0.035, 0.012, { kapali: false, r: R.tugla[1] }); };

  function turbe() {
    P0.forEach((a, i) => {
      const F = F_(a, P0[(i + 1) % 8]), h2 = F.l / 2; for (const [x, L] of i ? [[0, F.l + 0.07]] : [[-(0.64 + h2 + 0.035) / 2, h2 + 0.035 - 0.64], [(0.64 + h2 + 0.035) / 2, h2 + 0.035 - 0.64]]) { F.kutu("peTas", x, -1.4, 0.07, L, 1.76, 0.16, R.etek); F.kutu("peTas", x, 0.36, 0.02, L, 0.04, 0.06, R.tugla[3]); }
      const ust = i % 2 === 0, uk = siv(0.3, 0.5, 4.57, 14), del = ust ? [boslukN(uk, 4.02)] : [];
      if (ust) { halka(F, 0.33, 0.55, 4.57, 0.24); F.pano("pePetek", sekilN(boslukN(uk, 4.02)), -0.13); F.kutu("peTas", 0, 3.98, -0.04, 0.7, 0.05, 0.2, R.tas); }
      akinti(F, "peEski", -h2, h2, H, ust ? 0.25 : 1.6); if (ust) for (const s of [-1, 1]) akinti(F, "peEski", s < 0 ? -h2 : 0.68, s < 0 ? -0.68 : h2, H - 0.3, 1.1); for (const s of [-1, 1]) nem(F, "peEski", s < 0 ? -h2 : i ? 0.54 : 0.65, s < 0 ? (i ? -0.54 : -0.65) : h2, 0.4, 0.75);
      if (i === 0) { // Kapı
        const W = 0.63, KW = 0.39, k = siv(W, 0.9, 2.19, 24), ac = basik(KW, 0.19, 1.55); dv(F, sekilN(dortN(-h2, h2, 0, H), [boslukN(k, 0.02), ...del]), -0.3, 0.3); halka(F, W, 0.9, 2.19, 0.31);
        F.sek("peMermer", sekilN(boslukN(k, 0.05), [boslukN(basik(KW, 0.19, 1.55), 0.1)]), -0.22, 0.12, R.mer, 0.5); // ayna taşı; altında omuzları kırık kapı üstü taşı ve düz söveler
        F.sek("peMermer", sekilN([[-0.43, 1.52], [-KW, 1.56], ...ac.slice(1, -1), [KW, 1.56], [0.43, 1.52], [0.52, 1.64], [0.62, 1.68], [0.62, 2.13], [-0.62, 2.13], [-0.62, 1.68], [-0.52, 1.64]]), -0.1, 0.06, R.mer, 0.5); F.serit("peMermer", basik(0.6, 0.28, 1.74, 16).reverse(), 0.03, -0.035, { kapali: false, r: renk("#cfd0cd") });
        for (const s of [-1, 1]) { F.kutu("peMermer", s * 0.505, 0.05, -0.085, 0.23, 1.5, 0.05, R.mer); for (const [y, e] of [[1.42, 0.05], [1.46, 0.035], [1.34, 0.03]]) F.kutu("peMermer", s * (KW - e / 2 + 0.01), y, -0.12, e, 0.045, 0.08, R.mer); }
        F.kutu("peMermer", 0, 2.13, -0.075, 1.25, 0.035, 0.05, R.mer); F.dik("peKapi", -0.4, 0.4, 0.1, 1.76, -0.2); F.kutu("peMermer", 0, 0.02, 0.0, 1.28, 0.08, 0.3, R.mer);
        F.dik("peKitabe", -0.47, 0.47, 2.18, 2.86, -0.085); F.kutu("peDemir", -1.13, 2.09, 0.012, 0.43, 0.32, 0.02, R.mer); F.dik("peLevha", -1.34, -0.92, 2.095, 2.405, 0.026); F.dik("peBilgi", -1.275, -1.005, 1.34, 1.77, 0.02); return;
      }
      const W = 0.385, y0 = 0.52, y1 = 1.76, e = 0.54, ys = 1.94, k = siv(e, 0.6, ys, 24);
      dv(F, sekilN(dortN(-h2, h2, 0, H), [boslukN(k, y0 - 0.16), ...del]), -0.3, 0.3); F.yuzey("peDuvar", sekilN(boslukN(k, ys - 0.03)), -0.1, UV); F.kutu("peTas", 0, ys - 0.03, -0.09, 2 * e, 0.035, 0.04, R.tugla[2]); halka(F, e, 0.6, ys, 0.31);
      altPencere(F, { W, y0, y1, z: 0, sov: 0.155, cik: 0.012, der: 0.2, mer: "peMermer", merR: R.mer, demir: "peDemir", c: R.demir, topuz: 0.021, tc: renk("#7d5233"), ax: 0.17, ay: 0.2, cam: "peCam", ahs: "peAhsap", ahsR: R.ahsap, k: 0.0125 });
    });
    let y = g + H; S.silme("peTas", P0, y, 0.05, 0.02, R.tugla[0]); S.silme("peTas", P0, y + 0.065, 0.05, 0.035, R.tugla[2]); let d; [y, d] = kirpiSacak(S, "peTas", P0, y + 0.115, { sira: 4, dis: 0.17, h: 0.078, derz: renk("#8d6a50"), ara: 0.035, cik: 0.048, tas0: 0.02, renkler: R.dis, r, koyu: 0.3 });
    S.silme("peKursun", P0, y, 0.055, d + 0.06, R.oluk); y = kursunKubbe(S, "peKursun", C, y + 0.055, { p: cokg(C, AP + d + 0.06, 8, N0), r: 2.62, H: 1.78, n: 24, etek: 0.4, us: 1.4, ek: [0.45], c: R.kursun, cita: 0.03 }); S.kademe("peKursun", C, [[0.16, y - 0.03], [0.12, y + 0.06], [0.05, y + 0.12], [0.075, y + 0.2], [0.05, y + 0.27], [0.01, y + 0.3]], 10, R.kursun); o.tepe = y + 0.3 - g;
  }
  const direk = (a, b, h, q, c) => { const p = K(a, b), Y = S.h(...p); S.kutu("peTas", p, u, Y - 0.2, q, q, h + 0.2, c); S.kutu("peTas", p, u, Y + h, q * 0.8, q * 0.8, 0.03, c); };
  function kork(L, h, c, ara = 0.13) { // düz demir parmaklık: uçlar [x,y,z]
    for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = uz(a, b), n = Math.max(1, Math.round(l / (cep ? ara * 1.6 : ara))), f = (t, e) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + e]; for (const e of [0.1, h]) cubuk(S, "peDemir", f(0, e), f(1, e), 0.02, c, 6); for (let k = 0; k <= n; k++) { const m = k % 12 === 0 || k === n; cubuk(S, "peDemir", f(k / n, m ? -0.1 : 0.1), f(k / n, h + (m ? 0.04 : 0)), m ? 0.024 : 0.009, c, m ? 6 : 4); } } }
  function avlu() {
    // İstinat duvarları: arkada ve solda moloz taş, üstü beton harpuşta
    const duvar = (p, q, h, z = g) => { const F = F_(p, q, z); F.sek("peDuvar", sekilN(dortN(-F.l / 2, F.l / 2, -0.5, h)), -0.28, 0.28, renk("#d6cfc0"), UV); F.kutu("peTas", 0, h, -0.14, F.l + 0.06, 0.09, 0.4, R.beton); F.sek("peDuvar", sekilN(dortN(-F.l / 2, F.l / 2, -0.5, h)), -0.3, 0.01, renk("#d6cfc0"), UV); };
    const h1 = us + 0.35; duvar(K(A0 + 0.05, B1), K(A0 + 0.05, MB[1]), 1.25); duvar(K(MA[1] + 0.02, MB[1]), K(MA[0] - 0.5, MB[1]), 0.2, g); duvar(K(MA[0], MB[0]), K(A0, MB[0]), 0.1, g); duvar(K(A1, B0 + 0.05), K(MA[0] + 0.05, B0 + 0.05), 0.62); void h1;
    { const F = F_(K(MA[0] + 0.1, MB[1]), K(MA[1] - 0.25, MB[1])); void F; }
    // Merdiven
    for (let i = 0; i < N; i++) { const p = K(MA[0] - (i + 0.5) * der, (MB[0] + MB[1]) / 2); S.kutu("peTas", p, v, g - 0.3, MB[1] - MB[0], der + 0.03, (i + 1) * bas + 0.3, i % 2 ? R.beton : R.tas); S.kutu("peTas", K(MA[0] - i * der - 0.02, (MB[0] + MB[1]) / 2), v, g + (i + 1) * bas - 0.035, MB[1] - MB[0] + 0.02, 0.06, 0.04, renk("#d5d0c4")); }
    for (const b of [MB[0], MB[1]]) { const G = [K(MA[0] + 0.15, b), K(MA[1], b)], F = b === MB[1] ? F_(G[1], G[0]) : F_(G[0], G[1]), h = F.l / 2, s = b === MB[1] ? 1 : -1; F.sek("peTas", sekilN([[-h, -0.4], [h, -0.4], ...(s > 0 ? [[h, 0.3], [-h, us + 0.22]] : [[h, us + 0.22], [-h, 0.3]])]), -0.09, 0.18, R.beton, 0.5); kork([[...G[0], g + 0.28], [...G[1], g + us + 0.2]], 0.8, R.yesil, 0.17); }
    // Merdiven başındaki kemerli kapı
    { const p = K(MA[1] - 0.1, MB[0] + 0.12), q = K(MA[1] - 0.1, MB[1] - 0.12), z = g + us, L = uz(p, q), f = (t, h) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z + h]; for (const [e, k] of [[0, 0.03], [0.14, 0.018]]) { for (const t of [e / L, 1 - e / L]) cubuk(S, "peDemir", f(t, 0), f(t, 2.1), k, R.siyah, 6); for (let i = 0; i < 16; i++) { const c = (j) => { const a = Math.PI * (1 - j / 16); return f(0.5 + (0.5 - e / L) * Math.cos(a), 2.1 + (0.75 - e) * Math.sin(a)); }; cubuk(S, "peDemir", c(i), c(i + 1), k, R.siyah, 6); } } for (let i = 1; i < 8; i++) { const a = Math.PI * (i / 8), c = (q0) => f(0.5 + (0.5 - q0 / L) * Math.cos(a), 2.1 + (0.75 - q0) * Math.sin(a)); cubuk(S, "peDemir", c(0), c(0.14), 0.01, R.siyah, 4); } }
    // Avlu kenarı: yeşil parmaklık, kısa taş babalar, bank
    const us3 = (a, b) => { const p = K(a, b); return [...p, S.h(...p)]; }; kork([us3(A1 - 0.2, B0 + 0.4), us3(A1 - 0.2, -4.2)], 0.85, R.yesil); kork([us3(A1 - 0.2, -1.4), us3(A1 - 0.2, 5.3), us3(5.6, B1 - 0.6), us3(A0 + 0.4, B1 - 0.6)], 0.85, R.yesil);
    for (const [a, b] of [[5.6, 1.7], [4.2, 5.4], [7.8, 4.6], [0.2, 5.6]]) direk(a, b, 0.82, 0.17, renk("#a99c85"));
    for (const [a, b] of [[8.7, 2.4]]) { const p = K(a, b), Y = S.h(...p); for (const s of [-0.75, 0.75]) S.kutu("peTas", [p[0] + v[0] * s, p[1] + v[1] * s], v, Y - 0.1, 0.12, 0.42, 0.52, R.beton); for (let i = 0; i < 4; i++) S.kutu("peAhsap", [p[0] + u[0] * (i * 0.12 - 0.18), p[1] + u[1] * (i * 0.12 - 0.18)], v, Y + 0.42, 1.8, 0.1, 0.035, renk("#8a5c38")); }
    // Döşemede açık renkli derz bandı
    const q = K(4.6, 0); void q; S.b("peTas").geo; for (const [a, b, L, W, t] of [[AP + 1.9, 0, 0.14, 11, 0]]) { const p = K(a, b); S.kutu("peTas", p, v, S.h(...p) - 0.05, W, L, 0.062, renk("#cfcabd")); void t; }
  }
  function mezarlar() { // isimsiz, sade çağdaş mezarlar
    const yL = [renk("#4d7a36"), renk("#628f44"), renk("#3b642b"), renk("#76a04f")], at = yaprakAt(S, "peYap", r, yL), cL = [renk("#c23b52"), renk("#e6d9e2"), renk("#d9a93a")];
    const mz = (a, b, t, tip) => { const p = K(a, b), Y = S.h(...p), c = Math.cos(t), s = Math.sin(t), d = [u[0] * c + v[0] * s, u[1] * c + v[1] * s], n = [-d[1], d[0]], q = (e, f) => [p[0] + d[0] * e + n[0] * f, p[1] + d[1] * e + n[1] * f], k = tip % 3 === 0 ? renk("#cfcac0") : R.mer, h = 0.42 + (tip % 2) * 0.12; for (const f of [-0.42, 0.42]) S.kutu("peMermer", q(0, f), d, Y - 0.4, 2, 0.1, h + 0.4, k); for (const e of [-0.95, 0.95]) S.kutu("peMermer", q(e, 0), d, Y - 0.4, 0.1, 0.94, h + 0.4, k); S.kutu("toprakK", q(0, 0), d, Y - 0.2, 1.84, 0.78, h + 0.14, B);
      const F = F_(q(0.98, -0.32), q(0.98, 0.32), Y); void F; const G = F_(q(-0.93, 0.3), q(-0.93, -0.3), Y), hs = 1.25 + (tip % 4) * 0.12, sh = sekilN([[-0.3, h], [0.3, h], [0.3, hs - 0.14], ...(tip % 2 ? [[0.2, hs], [0, hs + 0.12], [-0.2, hs]] : [[0.17, hs], [-0.17, hs]]), [-0.3, hs - 0.14]]); G.sek("peMermer", sh, -0.05, 0.1, k, 0.5); { const H2 = F_(q(-0.93, -0.3), q(-0.93, 0.3), Y); H2.dik("peMezar", -0.25, 0.25, h + 0.06, hs - 0.15, 0.058); } G.dik("peMezar", -0.25, 0.25, h + 0.06, hs - 0.15, 0.058);
      for (let i = 0; i < 3; i++) { const e = q(-0.5 + i * 0.55, (r() - 0.5) * 0.3); obek(at, r, e, Y + h - 0.12, 0.3, 0.42, cep ? 22 : 60); for (let j = 0; j < 7; j++) at([e[0] + (r() - 0.5) * 0.4, e[1] + (r() - 0.5) * 0.4, Y + h + 0.18 + r() * 0.16], 0.04, cL[(i + tip) % 3]); } };
    let t = 0; for (const [a0, b, n] of [[2.6, -9.3, 4], [2, -11.6, 4]]) for (let i = 0; i < n; i++) mz(a0 + i * 2.6 + r() * 0.2, b + (r() - 0.5) * 0.3, 0, t++);
    for (const [a, b0, n] of [[-7.3, -1.2, 4], [-10, -3, 5]]) for (let i = 0; i < n; i++) mz(a, b0 + i * 1.6, 0.05 * (r() - 0.5), t++); for (const [a0, b, n] of [[-4, 8.6, 4], [6.8, 8.4, 3], [-3, 10.6, 3]]) for (let i = 0; i < n; i++) mz(a0 + i * 2.6, b, 0, t++); for (let i = 0; i < 4; i++) mz(12.8, -5.6 + i * 2.7 + (i > 0 ? 1.4 : 0), 1.57, t++);
    for (let i = 0; i < (cep ? 6 : 14); i++) { const p = K(MA[0] + 1 + r() * 8, B0 - 0.55 - r() * 0.25), y = S.h(...p); obek(at, r, p, y - 0.1, 0.4 + r() * 0.2, 0.6 + r() * 0.35, cep ? 40 : 90); }
  }
  void PI2; void ofset; return o;
}
