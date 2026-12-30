// HACI İVAZ PAŞA (Pınarbaşı, Bursa): caddeye bakan pembe taş duvar; sivri kemerli yuvada uzun kitabe, yanında demir parmaklıklı sivri açıklık, ardında siyah mezar taşı.
// Dayanak: Commons'taki tek serbest fotoğraf; duvarın yalnız bu iki gözünü gösterir. Ölçüler karenin kamera çözümünden, ölçek kitabe eninden kestirildi.
// Yazılar fotoğraftan aynen; en alttaki iki tarih rakamı ve siyah taşın yazısı seçilemediği için konmadı, siyah taşta yerine dal bezemesi var.
// Tahmin: duvarın hangi yöne baktığı (haritadaki kabir alanının cadde yanı), boyu, üstü, görünmeyen gözleri, avlunun derinliği ve kapısı.
// Yerel eksen: a bakanın sağına, b caddeye, h kaldırımdan yukarı; kitabe a = 0'da.
import { yum, eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval, doku, rasgele } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, agacEkle, parke, mermerT, dalBezeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";

const R = { tas: renk("#c79d84"), acik: renk("#d0ac96"), koyu: renk("#a67f69"), siva: renk("#dca994"), demir: renk("#6f3a31"), kusak: renk("#bdb9ab"), beton: renk("#b0a899"), kara: renk("#2c2a28"), zemin: T_(["#bfa096", "#b0928a", "#cbaea4", "#a68d86"]), toprak: renk("#7a6348"), yaprak: T_(["#8a6238", "#a57a45", "#6f4f30", "#b48c54"]), ot: T_(["#6f8a3c", "#86a04a", "#587030"]), dal: renk("#7b5a48") };
const C0 = [1.8, 11], A0 = -4.2, A1 = 5.4, HU = 3.75, YU = 1.96, AX = 1.44, NW = 0.27, AW = 0.71, BK = -4.6; // duvar uçları, yüksekliği, üzengi, açıklık ortası, yarı enler, avlu arkası

// Sivri kemerli göz, soldan sağa. e: dışa pay
const goz = (x0, w, H, e, alt, n = 14) => { const q = (w * w + H * H) / (2 * w), s = w - q, t1 = Math.acos(-s / (q + e)), L = [[w + e, alt]]; for (let i = 0; i <= n; i++) { const t = (t1 * i) / n; L.push([s + Math.cos(t) * (q + e), YU + Math.sin(t) * (q + e)]); } return [...L.map(([x, y]) => [x0 - x, y]), ...L.slice(0, -1).reverse().map(([x, y]) => [x0 + x, y])]; };

// Pembe-gri taş: beyaz tuz çiçekleri, yosun lekesi, ince pürüz
const tasT = () => { const n = 1024, [c, x] = tuval(n), z = rasgele(1428), D = [-n, 0, n]; x.fillStyle = "#f2ece6"; x.fillRect(0, 0, n, n); eskit(c, x, 1429, 0.16); eskit(c, x, 1433, 0.14); for (let i = 0; i < 1500; i++) { const X = z() * n, Y = z() * n, a = 3 + z() ** 2 * 26, b = 3 + z() ** 2 * 34, k = z(); x.fillStyle = k < 0.45 ? `rgba(255,252,250,${z() * 0.16})` : k < 0.8 ? `rgba(150,96,70,${z() * 0.1})` : `rgba(86,86,74,${z() * 0.1})`; for (const dx of D) for (const dy of D) { x.beginPath(); x.ellipse(X + dx, Y + dy, a, b, 0, 0, 7); x.fill(); } } for (let i = 0; i < 26; i++) { const X = z() * n, Y = z() * n, q = 24 + z() * 60; for (let j = 0; j < 260; j++) { const f = z() * 7, e = z() ** 0.6 * q; x.fillStyle = `rgba(250,246,244,${z() * 0.5})`; x.fillRect((X + Math.cos(f) * e + n) % n, (Y + Math.sin(f) * e * 1.4 + n) % n, 1 + z() * 4, 1 + z() * 4); } } for (let i = 0; i < 16000; i++) { x.fillStyle = z() < 0.55 ? `rgba(84,60,54,${z() * 0.3})` : `rgba(255,250,246,${z() * 0.35})`; x.fillRect(z() * n, z() * n, 1 + z() * 3, 1 + z() * 3); } return c; };
const YZ = "\"Arial Black\", \"Liberation Sans\", Arial, sans-serif";
const satir = (x, m, X, Y, p, gen, renkY = "#33302c", kal = 800) => { x.font = `${kal} ${p}px ${YZ}`; x.textAlign = "left"; x.textBaseline = "alphabetic"; const g = x.measureText(m).width; x.save(); x.translate(X, Y); x.scale(gen / g, 1); x.fillStyle = renkY; x.fillText(m, 0, 0); x.strokeStyle = renkY; x.lineWidth = p * 0.035; x.strokeText(m, 0, 0); x.restore(); };
// Uzun kitabe: satırlar fotoğraftaki bölünüşüyle. En üst satır yay biçiminde
const uzunT = () => { const w = 560, h = 2310, [c, x] = tuval(w, h); x.drawImage(mermerT(1430, { sik: 40, koyu: 0.07 }), 0, 0, w, h); x.fillStyle = "rgba(196,182,148,.5)"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(90,84,72,.3)"; x.lineWidth = 3; x.beginPath(); x.moveTo(60, 520); x.quadraticCurveTo(90, 330, w / 2, 210); x.quadraticCurveTo(w - 90, 330, w - 60, 520); x.stroke();
  x.fillStyle = "#4a4640"; x.font = `800 74px ${YZ}`; x.textAlign = "center"; [..."TOKATLI"].forEach((q, i) => { const f = (i - 3) * 0.33; x.save(); x.translate(w / 2 + Math.sin(f) * 172, 505 - Math.cos(f) * 172); x.rotate(f * 0.9); x.fillText(q, 0, 0); x.strokeStyle = "#4a4640"; x.lineWidth = 4; x.strokeText(q, 0, 0); x.restore(); });
  satir(x, "HACI", 190, 510, 74, 180); satir(x, "İVAZ PAŞA", 76, 640, 104, 410);
  ["AHI BEYAZIDIN OĞLUDUR", "I.MURAT  YILDIRIM  VE", "ÇELEBİ MEHMET DEVİR", "LERİNDE   YAŞAMIŞTIR", "YILDIRIM   BEYAZIDIN", "VEFATINDAN  SONRA", "ŞEHZADELER ARASIN-", "DAKİ TAHT KAVGALA-", "RINDA,İMPARATORLU-", "ĞUN DAĞILMASINI ÖN-", "LEME YOLUNDA VE İS-", "YANLARIN BASTIRILMA", "SINDA EN BÜYÜK ROLÜ", "OYNAMIŞ VEZİR KU-", "MANDAN OLARAK MÜ", "CADELESİ ÇELEBİ", "SULTAN MEHMET TAH", "TA ÇIKMASINA DEVİR", "LERİNİN ÜNLÜ KAHRA", "MANI BURSA MUHAFIZI", "YEŞİL CAMİİ VE TÜR-", "BENİN MİMARI MÜHEN", "DİSİ ESERLER ÜSTADI", "HAK RAHMET EYLESİN"].forEach((m, i) => satir(x, m, 48, 738 + i * 56.5, 47, [15, 13].includes(i) ? 400 : 464));
  satir(x, "ÖLÜMÜ", 205, 2100, 44, 140); satir(x, "HİCRİ", 95, 2160, 40, 100); satir(x, "MİLADİ", 345, 2160, 40, 120); return c; };
// Siyah taş: seçilemeyen yazı yerine sıra sıra dal bezemesi
const karaT = () => { const w = 512, h = 1120, [c, x] = tuval(w, h); x.fillStyle = "#6f5c52"; x.fillRect(0, 0, w, h); eskit(c, x, 1434, 0.3); x.lineJoin = "round"; x.strokeStyle = "#26221f"; x.lineWidth = 26; x.beginPath(); x.moveTo(13, h); x.lineTo(13, 250); x.arc(w / 2, 250, w / 2 - 13, PI, 0); x.lineTo(w - 13, h); x.stroke(); dalBezeme(x, w / 2, 165, 150, 110, "#1b1816", "#2e2926"); for (let i = 0; i < 7; i++) { const y = 262 + i * 122; x.fillStyle = "#26221f"; x.fillRect(24, y, w - 48, 14); if (i < 6) dalBezeme(x, w / 2, y + 68, 205, 84, "#1b1816", "#2e2926"); } return c; };
const kucukT = () => { const w = 1024, h = 840, [c, x] = tuval(w, h); x.drawImage(mermerT(1431, { sik: 40, koyu: 0.07 }), 0, 0, w, h); x.strokeStyle = "rgba(120,116,104,.4)"; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); for (const [m, X, Y, p, g] of [["İVAZ PAŞA OĞLU", 95, 215, 104, 835], ["AHİ ÇELEBİ", 235, 345, 100, 560], ["Şair  Atai", 290, 465, 96, 450], ["RUHUNA FATİHA", 150, 600, 98, 740], ["ÖLÜMÜ.1437", 235, 725, 98, 590]]) satir(x, m, X, Y, p, g, "#3a3b3d", 600); for (const [X, Y] of [[270, 78], [740, 78], [265, 785], [745, 785]]) { x.fillStyle = "#4a4b4d"; x.beginPath(); x.arc(X, Y, 23, 0.6, 2 * PI - 0.6); x.arc(X + 11, Y, 17, 2 * PI - 0.85, 0.85, true); x.fill(); } return c; };

export function haciIvazPasa(S) {
  const X = eksen(S, C0, 81.5, [6, 4], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep;
  const bx = (a, b, p = 0) => a > A0 - 0.4 - p && a < A1 + 0.4 + p && b > BK - 0.4 - p && b < 1.7 + p;
  const o = sahneO(S, X, {
    yari: 2.2, tepe: 3.6, vakit: "sabah", icKat: g, hedefKay: P(0.85, 0).map((v, i) => v - C0[i]), bakisAyar: { u: -0.28, e: 0.05, d: 4.3, dik: { s: -0.2, e: 0.05, d: 5.2 } }, yayDar: [-5, 6], yama: { m: P(0.6, -1.4), y: 10 },
    icMalzeme: () => aMalzeme("hi", S.cep, 1428, () => ({ hiPem: Mt({ map: doku(tasT(), { tam: true }), roughness: 0.94, side: 2 }), hiUzun: levhaM(uzunT(), cep), hiKucuk: levhaM(kucukT(), cep), hiKara: levhaM(karaT(), cep), hiYap: Mt({ roughness: 0.8, side: 2 }) })),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, A0 - 0.3 - a, a - A1 - 0.3), Math.max(0, BK - 0.3 - b, b - 1.6)); return g - 0.05 + (h - g + 0.05) * yum(0, 5, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return bx(a, b) ? b > 0.5 : undefined; },
    dolu: [], alan: [["zemin", pol([[A0, 1.6], [A1, 1.6], [A1, BK], [A0, BK]])], ["cim", pol([[A0, 0], [A1, 0], [A1, BK], [A0, BK]])]], agac: [], yuru: [...P(-1, 2), ...P(1.4, 1.4)]
  });
  o.ziyaret = () => [
    { yol: [V(-1.5, 4.4, 1.7), V(-1.0, 3.3, 1.65)], bak: V(0.85, 0, 1.6), ad: "Hacı İvaz Paşa", yazi: "Çelebi Mehmed ve II. Murad devirlerinin veziri, Yeşil Cami ile Yeşil Türbe’nin mimarıdır. 1413’te Bursa’yı kuşatmaya karşı savundu, 1428’de vefat etti. Duvarın baktığı yön ve buradaki yeri yaklaşıktır." },
    { yol: [V(-0.5, 2.3, 1.62), V(-0.1, 1.65, 1.6)], bak: V(0, 0, 1.45), ad: "Uzun kitabe", yazi: "Sivri kemerli yuvadaki mermer levha, Tokatlı Hacı İvaz Paşa’yı anlatır: Ahî Bayezid’in oğlu, Bursa muhafızı, Yeşil Cami ve Türbe’nin mimarı. Fotoğrafta seçilemeyen iki tarih rakamı boş bırakıldı." },
    { yol: [V(0.7, 2.2, 1.62), V(1.1, 1.5, 1.65)], bak: V(1.42, 0, 2.0), ad: "Oğlu Ahî Çelebi", yazi: "Parmaklıktaki küçük levha, İvaz Paşa’nın oğlu Ahî Çelebi içindir. Şair Atâî diye tanınır; levhada ölümü 1437 yazılıdır. Baba ile oğul burada birlikte yatar." },
    { yol: [V(1.0, 1.5, 1.6), V(1.05, 0.72, 1.5)], bak: V(1.95, -1.3, 0.95), ad: "Siyah mezar taşı", yazi: "Parmaklığın ardında kabartma yazılı, siyah bir mezar taşı görünür. Yazısı fotoğrafta okunmadığı için yerine sade dal bezemesi kondu. Avlunun kalanı görünmediğinden yaklaşık çizildi. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "hi", o, [R.tas], R.koyu, 1428); const { r, T_: Tk } = o, { sec, pano, yanlar } = Tk, uv = (u, h) => [u / 2.2, h / 2.2], yD = S.b("hiDuz"), yY = S.b("hiYap");
  const M = (u, h, d = 0) => V(u, d, h); M.l = 1;
  const kutu = (a0, a1, b0, b1, h0, h1, c, ad = "hiPem") => { const K = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]], y = S.b(ad); for (let i = 0; i < 4; i++) { const p = K[i], q = K[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]); y.dort(V(...p, h0), V(...q, h0), V(...q, h1), V(...p, h1), [i * 0.3, h0 / 2.2, i * 0.3 + l / 2.2, h0 / 2.2, i * 0.3 + l / 2.2, h1 / 2.2, i * 0.3, h1 / 2.2], c); } y.dort(V(a0, b1, h1), V(a1, b1, h1), V(a1, b0, h1), V(a0, b0, h1), [a0 / 2.2, 0, a1 / 2.2, 0, a1 / 2.2, (b1 - b0) / 2.2, a0 / 2.2, (b1 - b0) / 2.2], c); };

  function duvar() {
    const T = 0.42, alt = -0.1, NH = 0.56, AH = 1.12, h0 = 0.1, dis = [[A0, alt], [A1, alt], [A1, HU], [A0, HU]];
    // Taşıyıcı yüz: iki göz çerçeve payıyla boş
    const N3 = goz(0, NW, NH, 0.12, 0.2), A3 = goz(AX, AW, AH, 0.12, h0); pano("hiPem", M, dis, 0, R.tas, uv, [[...N3].reverse(), [...A3].reverse()]);
    // Çerçeve kademeleri
    const kad = (x, w, H, taban, L) => { for (let i = 1; i < L.length; i++) { const D = goz(x, w, H, L[i - 1][0], taban), I = goz(x, w, H, L[i][0], taban); yanlar("hiPem", M, D, L[i - 1][1], L[i][1], R.koyu); pano("hiPem", M, [...D, ...[...I].reverse()], L[i][1], kar(R.acik, 1 - 0.05 * i), uv); } };
    kad(0, NW, NH, 0.2, [[0.12, 0], [0.12, 0.022], [0.075, 0.022], [0.065, -0.012], [0.03, -0.025], [0.018, -0.05]]); yanlar("hiPem", M, goz(0, NW, NH, 0.018, 0.2), -0.05, -0.13, kar(R.koyu, 0.8)); pano("hiPem", M, goz(0, NW, NH, 0.018, 0.2), -0.13, kar(R.koyu, 0.7), uv);
    kad(AX, AW, AH, h0, [[0.12, 0], [0.12, 0.022], [0.075, 0.022], [0.065, -0.012], [0.03, -0.025], [0, -0.05]]); yanlar("hiPem", M, goz(AX, AW, AH, 0, h0), -0.05, -T, kar(R.tas, 0.92)); pano("hiPem", M, [...dis].reverse(), -T, kar(R.tas, 0.9), uv, [goz(AX, AW, AH, 0, h0)]);
    // Üzengiden yukarı 3 cm öne çıkan taşlar; çerçevelerin çevresinde kesilir
    const ust = [[A0, YU + 0.03], [A1, YU + 0.03], [A1, HU], [A0, HU]], kes = (x, w, H) => goz(x, w, H, 0.14, YU + 0.03).filter(([, y]) => y >= YU + 0.03); { const N = kes(0, NW, NH), A = kes(AX, AW, AH), p = [[A0, YU + 0.03], ...N, ...A, [A1, YU + 0.03], [A1, HU], [A0, HU]]; pano("hiPem", M, p, 0.03, kar(R.tas, 1.03), uv); for (const [a, b] of [[A0, N[0][0]], [N.at(-1)[0], A[0][0]], [A.at(-1)[0], A1]]) S.b("hiPem").dort(M(a, YU + 0.005, 0.012), M(b, YU + 0.005, 0.012), M(b, YU + 0.03, 0.03), M(a, YU + 0.03, 0.03), [0, 0, 1, 0, 1, 0.02, 0, 0.02], R.koyu); yanlar("hiPem", M, N, 0.03, 0, R.koyu); yanlar("hiPem", M, A, 0.03, 0, R.koyu); }
    // Derzler: ince koyu çizgi
    const derz = (a, b, c, d, k) => { const w = 0.0035, y = a === c; yD.dort(M(a - (y ? w : 0), b - (y ? 0 : w), k), M(c + (y ? w : 0), (y ? b : d - w), k), M(c + (y ? w : 0), y ? d : d + w, k), M(a - (y ? w : 0), y ? d : b + w, k), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.koyu, 0.7)); }; const N1 = NW + 0.125, A_ = AX - AW - 0.125, A2 = AX + AW + 0.125, zl = r;
    for (const [p, q] of [[A0, -N1], [N1, A_], [A2, A1]]) { for (const h of [0.62, 1.1, 1.52]) derz(p, h, q, h, 0.004); if (q - p > 1) for (const [a, b] of [[0.0, 0.62], [0.62, 1.1], [1.1, 1.52], [1.52, YU]]) for (let u = p + 0.5 + zl() * 0.4; u < q - 0.3; u += 0.7 + zl() * 0.4) derz(u, a, u, b, 0.004); } for (const h of [2.62, 3.12]) for (const [p, q] of h < 2.7 ? [[A0, -0.12], [0.12, A_ + 0.28], [A2 - 0.28, A1]] : [[A0, A1]]) derz(p, h, q, h, 0.034); for (const [a, b] of [[YU + 0.03, 2.62], [2.62, 3.12], [3.12, HU]]) for (let u = A0 + 0.6; u < A1 - 0.3; u += 0.8 + zl() * 0.4) { if (a < 3 && ((u > -0.5 && u < 0.45) || (u > 0.5 && u < 2.4))) continue; derz(u, a, u, b, 0.034); }
    // Üst silme, taban taşları, ayak pabucu
    kutu(A0 - 0.03, A1 + 0.03, -T - 0.05, 0.07, HU, HU + 0.12, R.acik); kutu(A0 - 0.06, A1 + 0.06, -T - 0.08, 0.11, HU + 0.12, HU + 0.2, kar(R.acik, 0.93)); kutu(N1 - 0.14, A_ + 0.13, -0.02, 0.1, -0.1, 0.22, kar(R.koyu, 0.92)); S.b("hiPem").dort(M(N1 - 0.14, 0.22, 0.1), M(A_ + 0.13, 0.22, 0.1), M(A_ + 0.07, 0.29, 0.002), M(N1 - 0.1, 0.29, 0.002), [0, 0, 0.2, 0, 0.2, 0.05, 0, 0.05], R.tas); for (let a = A0; a < A1 - 0.1; a += 1.2) kutu(a + 0.005, Math.min(A1, a + 1.195), -0.02, a + 1.2 > 0.7 && a < 2.4 ? 0.3 : 0.2, -0.12, 0.06 - r() * 0.02, kar(R.beton, 0.9 + r() * 0.2));
    kutu(AX - AW, AX + AW, -T, 0, -0.1, h0 - 0.02, kar(R.beton, 0.95)); for (const a of [A0, A1]) { const Y = S.b("hiPem"); Y.dort(M(a, alt, -T), M(a, alt, 0), M(a, HU, 0), M(a, HU, -T), [0, 0, 0.2, 0, 0.2, 1.7, 0, 1.7], R.tas); }
    // Kitabe levhası: yuvanın içinde, altı kırık köşeli; dört demir kenet
    const L = goz(0, NW - 0.012, NH, 0, 0.3), W2 = NW - 0.012, H0 = 0.22, HT = YU + NH; pano("hiUzun", M, [[-W2, 0.27], [-W2 + 0.03, H0], [W2 - 0.03, H0], [W2, 0.27], ...[...L].reverse()], -0.085, [1, 1, 1], (u, h) => [(u + W2) / (2 * W2), (h - H0) / (HT - H0)]); yanlar("hiMermer", M, L, -0.085, -0.13, renk("#bdb8ab")); for (const [a, h] of [[-NW + 0.005, 1.66], [NW - 0.005, 1.66], [-NW + 0.005, 0.55], [NW - 0.005, 0.55]]) kutu(a - 0.028, a + 0.028, -0.12, -0.062, h - 0.022, h + 0.022, R.kara, "hiDuz");
  }
  // Kare demir çubuklar ve iç içe altıgen kuşaklar
  function parmaklik() {
    const d = -0.2, H = (a) => { const w = AW, q = (w * w + 1.12 ** 2) / (2 * w), s = w - q; return YU + Math.sqrt(Math.max(0, q * q - (Math.abs(a - AX) - s) ** 2)); }, n = 10, s = (2 * AW) / n; for (let i = 0; i < n; i++) { const a = AX - AW + (i + 0.5) * s; cubuk(S, "hiDuz", V(a, d, 0.08), V(a, d, H(a) + 0.02), 0.0125, kar(R.demir, 0.9 + r() * 0.2), 4); } cubuk(S, "hiDuz", V(AX - AW, d, 0.13), V(AX + AW, d, 0.13), 0.016, R.demir, 4);
    const serit = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * 0.0125, ny = ((q[0] - p[0]) / l) * 0.0125, e = d + 0.022; yY.dort(M(p[0] - nx, p[1] - ny, e), M(q[0] - nx, q[1] - ny, e), M(q[0] + nx, q[1] + ny, e), M(p[0] + nx, p[1] + ny, e), [0, 0, 1, 0, 1, 1, 0, 1], R.kusak); yY.dort(M(p[0] + nx, p[1] + ny, e), M(q[0] + nx, q[1] + ny, e), M(q[0] + nx, q[1] + ny, e - 0.006), M(p[0] + nx, p[1] + ny, e - 0.006), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kusak, 0.8)); };
    for (const hk of [0.38, 1.14, 1.95, 2.72]) { const w = 2 * s, b = 0.078, k = hk > 2.5 ? 0.42 : AW; for (const y of [-1, 1]) for (let i = 0; i < 5; i++) { const x0 = AX - AW + i * w, q = [[x0, y * 0], [x0 + w * 0.23, y * b], [x0 + w * 0.77, y * b], [x0 + w, 0]].map(([a, h]) => [a, hk + h]); for (let j = 0; j < 3; j++) if (Math.max(Math.abs(q[j][0] - AX), Math.abs(q[j + 1][0] - AX)) <= k + 0.02) serit(q[j], q[j + 1]); } }
    // Küçük levha
    const lw = 0.31, c = 1.42, h0 = 2.06, h1 = 2.57, D = [[c - lw, h0], [c + lw, h0], [c + lw, h1], [c - lw, h1]]; pano("hiKucuk", M, D, d + 0.06, [1, 1, 1], (u, h) => [(u - c + lw) / (2 * lw), (h - h0) / (h1 - h0)]); yanlar("hiMermer", M, [...D, D[0]].reverse(), d + 0.06, d + 0.025, renk("#d6d3ca")); pano("hiMermer", M, [...D].reverse(), d + 0.025, renk("#d6d3ca"));
    // Kuru sarmaşık dalları
    for (let i = 0; i < (cep ? 14 : 34); i++) { let p = [AX + 0.25 + r() * 0.5, d + 0.05 + r() * 0.12, 2.75 - r() * 0.35], u = r() * 7; for (let j = 0; j < 9; j++) { const q = [Math.min(AX + AW + 0.05, p[0] + Math.cos(u) * 0.045 + 0.008), p[1] + (r() - 0.5) * 0.03, p[2] - 0.045 - r() * 0.075 + Math.sin(u) * 0.02]; if (q[0] < AX + 0.18 && q[2] < 2.6) break; cubuk(S, "hiDuz", V(...p), V(...q), 0.0022, R.dal, 3); p = q; u += (r() - 0.5) * 2; } }
  }
  function avlu() {
    yD.duz(pol([[A0, 0], [A1, 0], [A1, BK], [A0, BK]]), null, g + 0.01, R.toprak, 1); kutu(0.7, 2.75, -2.6, -0.42, -0.1, 0.05, kar(R.beton, 0.95));
{ const N = (u, h, d = 0) => V(1.85 + u, -1.28 + d, 0.05 + h), w = 0.42, H = 1.9, D = [[-w, 0], [w, 0], ...Array.from({ length: 17 }, (_, i) => { const f = (i / 16) * PI; return [Math.cos(f) * w, H - w + Math.sin(f) * w]; })]; pano("hiKara", N, D, 0.05, [1, 1, 1], (u, h) => [(u + w) / (2 * w), h / H]); pano("hiDuz", N, [...D].reverse(), -0.05, R.kara); yanlar("hiDuz", N, [...D, D[0]].reverse(), 0.05, -0.05, R.kara); }
    kutu(1.35, 2.35, -1.45, -1.1, 0.05, 0.16, kar(R.beton, 0.85));
    const y = S.b("hiPem"), siva = (p, q, H) => { const N = hat(p, q), n = Math.max(1, Math.round(N.l)); for (let i = 0; i < n; i++) for (const [h0, h1, k0, k1] of [[0, 0.35, 0.72, 0.95], [0.35, H, 0.95, 1.04]]) { const a = (N.l * i) / n, b = (N.l * (i + 1)) / n; y.dort(N(a, h0), N(b, h0), N(b, h1), N(a, h1), [a / 6, h0 / 6, b / 6, h0 / 6, b / 6, h1 / 6, a / 6, h1 / 6], [kar(R.siva, k0), kar(R.siva, k0), kar(R.siva, k1), kar(R.siva, k1)].flat().slice(0, 3)); y.dort(N(b, h0, -0.2), N(a, h0, -0.2), N(a, h1, -0.2), N(b, h1, -0.2), [0, 0, 0.2, 0, 0.2, 0.4, 0, 0.4], R.siva); } const a0 = N(0, H, 0.05), a1 = N(N.l, H, 0.05), b1 = N(N.l, H + 0.1, -0.1), b0 = N(0, H + 0.1, -0.1), c0 = N(0, H, -0.25), c1 = N(N.l, H, -0.25); yD.dort(a0, a1, b1, b0, [0, 0, 1, 0, 1, 0.1, 0, 0.1], R.beton); yD.dort(b0, b1, c1, c0, [0, 0, 1, 0, 1, 0.1, 0, 0.1], R.beton); };
    siva([A0, BK], [A1, BK], 2.75); siva([A1, BK], [A1, -0.42], 2.75); siva([A0, -0.42], [A0, BK], 2.75);
    for (let i = 0; i < (cep ? 700 : 2600); i++) { const a = A0 + 0.1 + r() * (A1 - A0 - 0.2), b = BK + 0.1 + r() * 4, u = r() * 7, s = 0.02 + r() * 0.03, h = (a > 0.7 && a < 2.75 && b > -2.6 ? 0.055 : 0.015) + r() * 0.01, q = (x, z, k) => V(a + Math.cos(u) * x - Math.sin(u) * z, b + Math.sin(u) * x + Math.cos(u) * z, h + k); if (h > 0.05 && r() < 0.8) continue; yY.dort(q(-s, 0, 0), q(0, -s * 0.5, 0.006), q(s, 0, 0.01), q(0, s * 0.5, 0), [0, 0, 1, 0, 1, 1, 0, 1], sec(R.yaprak)); }
    cimen(S, "hiYap", V, 1500, (q) => { const a = A0 + 0.2 + q() * 9, b = BK + 0.2 + q() * 3.8; return a > 0.6 && a < 2.85 && b > -2.7 ? null : Math.sin(a * 2.3) + Math.cos(b * 2.9) > 0.5 ? [a, b] : null; }, r, R.ot, [0.04, 0.12]);
    agacEkle(S, [["cinar", ...P(-2.4, -3.2), 0.5, "ihlamur"], ["cinar", ...P(1.5, -8.5), 0.7, "ihlamur"], ["servi", ...P(-3.2, -7), 0.8, "servi"]]);
  }
  o.yap = () => { const ic = (x, y) => bx(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[A0 - 0.6, A1 + 0.6, BK - 0.6, 3.2]]); parke({ ...Tk, r }, "Duz", V, [A0 - 0.3, A1 + 0.3, 0.12, 1.62], 0.21, 0.105, R.zemin, { der: 0.0035, oyn: 0.004 }); yD.duz(pol([[A0 - 0.3, 1.62], [A1 + 0.3, 1.62], [A1 + 0.3, 0], [A0 - 0.3, 0]]), null, g - 0.006, renk("#5f5450"), 1); kutu(A0 - 0.3, A1 + 0.3, 1.62, 1.78, -0.2, 0.012, R.beton); duvar(); parmaklik(); avlu(); };
  return o;
}
