// HADIM İBRAHİM PAŞA TÜRBESİ (Silivrikapı, Fatih/İstanbul; 1563): Sinan'ın 1551 tarihli camisinin avlusunda mermer direkli, üstü açık türbe; demir ağlı mermer çerçevelerle çevrili
// Dayanak: Commons'taki serbest fotoğraflar (Özgür Arda Bayram, Dosseman, CC BY-SA 4.0) ve haritadaki bina sınırları (OpenStreetMap). Ölçüler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kuzeydoğu (cami yönü), b kuzeybatı (sokak yönü).
import { agacEkle } from "./bulut-a-ortak.js";
import { ccw } from "./yapi.js";
import { yum, dortN } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { hiMalzeme } from "./hadim-ibrahim-doku.js";
import { hiCami, hiCamiCokgen } from "./hadim-ibrahim-cami.js";
import { hiCevre } from "./hadim-ibrahim-cevre.js";
import { kar, ters, yayY, boru, cubuk, yuz, sekilN, renk, B } from "./barok-ortak.js";
import { gulce, akar } from "./fatma-sultan-mezar.js";

const AX = 4, BX = 3.6, TB = 0.46, HP = 1.86, KR = 0.26; // çerçeve yarı boyları, döşeme, direk boyu, kiriş
const MER = renk("#efece6"), KIR = renk("#d3cbb8"), GRI = renk("#ddd9d1");

export function hadimIbrahim(S) {
  const W0 = Math.atan2(0.733, 0.68), u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], ab = (x, y) => [x * u[0] + y * u[1], x * v[0] + y * v[1]], Z = S.ham(...P(2, 5)) + 0.1, V = (a, b, h) => [...P(a, b), Z + h], cok = (L) => ccw(L.map((q) => P(...q))), Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), W = V, r = rasgele(1563), KP = 2.72; // KP: kapı ortası
  const o = {
    merkez: [0, 0], yari: 5.6, on: v, P, T: P, ab, V, Fy, Z, u, v, W0, cok, icKat: Z + TB, icMerkez: [0, 0], tepe: 3.6, vakit: "ogle", insanOto: 0, eskiMezar: true, dolu: [cok([[-AX - 0.4, -BX - 0.4], [AX + 0.4, -BX - 0.4], [AX + 0.4, BX + 0.9], [-AX - 0.4, BX + 0.9]]), cok(hiCamiCokgen)], alan: [], agac: [], engeller: [], hedefKay: [0, 0],
    yayDar: [-9, 4], bakis: { u: [u[0] * 0.62 + v[0] * 0.78, u[1] * 0.62 + v[1] * 0.78], e: 0.07, d: 11.6 }, yuru: [...P(7.4, 9.6), ...P(4.6, 6.4)], icMalzeme: () => hiMalzeme(S.cep),
    serbest: (x, y) => { const [a, b] = ab(x, y); o.icKat = Z; if (Math.abs(a - KP) < 0.42 && b > BX - 0.6 && b < BX + 1.6) { o.icKat = Z + TB * Math.min(1, Math.max(0, (BX + 1.2 - b) / 0.9)); return true; } if (Math.abs(a) < AX - 0.42 && Math.abs(b) < BX - 0.42) { o.icKat = Z + TB; return !(Math.abs(a) < 2.85 && Math.abs(b + 0.25) < 1.95); } if (Math.abs(a) < AX + 0.55 && Math.abs(b) < BX + 0.55) return false; return o.cevreSerbest(a, b); }
  };
  hiCevre.hazirla(S, o);
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 22.5 : 11.6; }; // dar telefon ekranında yapının tamamı sığsın
  o.ziyaret = () => [
    { yol: [W(9.6, 12.6, 2.3), W(7.0, 9.2, 1.75)], bak: W(0, 0, 1.9), ad: "Hadım İbrahim Paşa Türbesi", yazi: "Kânûnî devrinin veziri, yaptırdığı caminin avlusunda yatar. Türbe mermer direkli ve üstü açıktır; çevresini yeşil demir ağlı mermer çerçeveler sarar." },
    { yol: [W(4.2, 7.2, 1.7), W(KP, 6.3, 1.65)], bak: W(KP, 3.4, 1.5), ad: "Kemerli kapı", yazi: "Avluya bakan yüzün köşesindeki yuvarlak kemerli mermer kapıdan birkaç basamakla girilir. Paşa'nın adı köşe direğindeki levhada yazılıdır." },
    { yol: [W(KP, 4.2, 1.95), W(KP + 0.05, 2.6, TB + 1.62)], bak: W(0.2, -0.4, 1.95), ad: "Mermer çerçeve", yazi: "Kaba taş setin üzerinde altı kare direk ve onları bağlayan kirişler vardır. Örtüsü bugün yoktur; direklerin arasını silmeli mermer levhalar kapatır." },
    { yol: [W(1.9, 2.75, TB + 1.62), W(1.5, 2.8, TB + 1.7)], bak: W(0.85, -0.2, 1.8), ad: "Paşa'nın lahdi", yazi: "Silmeli lahdin yüzünde küçük gülçeler, iki ucunda yazısız, silindir biçimli iki taş vardır. Vakte çok önem veren Paşa, içine kum saatleri konan bir ev vakfetmişti." },
    { yol: [W(1.6, 2.75, TB + 1.62), W(KP, 3.0, TB + 1.62), W(KP, 5.2, 1.65), W(9.5, 11, 1.8), W(16.5, 15.5, 1.9)], bak: W(21.2, -4, 7.6), ad: "Sinan'ın camisi", yazi: "Cami 1551'de Mimar Sinan'a yaptırıldı. Kiremit rengi sivri kemerli beş gözlü revakının ardında mavi çini alınlıklar görülür." },
    { yol: [W(10.5, 10.5, 1.75), W(6.2, 7.6, 1.7)], bak: W(0, 0, 1.9), ad: "Dua", yazi: "Paşa 1563'te doksan yaşlarındayken vefat etti. Dürüstlüğü ve mütevazı yaşayışıyla tanınırdı. Ziyaret bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...P(-3.1, 5.4), S.h(...P(-3.1, 5.4)), P(0, 0), "dua", "amca"], [...P(-3.2, 1.9), Z + TB, P(0, 0), "bagli", "ceketli", 1]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -6 && a < 41 && b > -24 && b < 37); }); taban(); cerceveler(); turbe(); hiCami(S, o); hiCevre(S, o); agacEkle(S, [["cinar", ...P(-7.6, -7.4), 1.25, "karacam"], ["cinar", ...P(1.6, -9.5), 1.25, "karacam"], ["cinar", ...P(-9.6, 1.4), 1.2, "karacam"], ["cinar", ...P(6.6, -9.2), 1.2, "karacam"]]); };

  function taban() {
    const D = cok([[-AX - 0.28, -BX - 0.28], [AX + 0.28, -BX - 0.28], [AX + 0.28, BX + 0.28], [-AX - 0.28, BX + 0.28]]); S.duvar("mzKara", D, Z - 0.6, Z + TB - 0.18, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mzKara", r: renk("#e4ded4") }); S.duvar("hiMer", cok([[-AX - 0.2, -BX - 0.2], [AX + 0.2, -BX - 0.2], [AX + 0.2, BX + 0.2], [-AX - 0.2, BX + 0.2]]), Z + TB - 0.2, Z + TB, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "hiMer", r: MER }); S.b("mzKara").duz(D, null, Z + TB - 0.181, B); S.b("hiDoseme").duz(cok([[-AX - 0.2, -BX - 0.2], [AX + 0.2, -BX - 0.2], [AX + 0.2, BX + 0.2], [-AX - 0.2, BX + 0.2]]), null, Z + TB, B, 2.6);
    for (const [i, w] of [[0, 1.7], [1, 1.95]]) S.kutu("hiKaba", P(KP, BX + 0.28 + 0.2 + i * 0.36), u, Z - 0.35, w, 0.4, 0.35 + TB * (i ? 0.33 : 0.67), renk("#e4ded4"));
  }
  // Mermer direk ve kirişler; her gözde silmeli çerçeve ile lokmalı yeşil ağ
  function cerceveler() {
    // Yeşil boyalı demir ağ, kesişmelerde beyaz boyalı lokmalar
    const ag = (F, x, w, y, h) => { const n = 6, m = 9, t = 0.016, uc = 0.035; for (let i = 1; i < n; i++) cubuk(S, "hiDemir", F.V(x - w / 2 + (i * w) / n, y, 0), F.V(x - w / 2 + (i * w) / n, y + h, 0), 0.012, B, 5); for (let j = 1; j < m; j++) { const Y = y + (j * h) / m; cubuk(S, "hiDemir", F.V(x - w / 2, Y, 0), F.V(x + w / 2, Y, 0), 0.012, B, 5); for (const s of [-1, 1]) F.kutu("hiDemir", x + s * (w / 2 - uc / 2), Y - 0.024, 0, uc, 0.048, 0.048, B); for (let i = 1; i < n; i++) F.kutu("hiLokma", x - w / 2 + (i * w) / n, Y - t, 0, 2 * t, 2 * t, 2 * t, B); } };
    const dr = 0.34, goz = (p, q, n, kapi) => {
      const F = Fy(p, q), l = F.l, t = kapi ? 1.95 : 0, m = kapi ? n - 1 : n, s = (l - t) / m, sn = [-l / 2]; if (kapi) sn.push(-l / 2 + t); for (let i = 1; i <= m; i++) sn.push(-l / 2 + t + i * s); const y0 = TB, y1 = TB + HP;
      F.kutu("hiKiris", 0, y1, 0, l + dr, KR, dr + 0.02, MER); F.kutu("hiKir", 0, y1 + KR, 0, l + dr + 0.05, 0.045, dr + 0.07, KIR); akar(S, F, -l / 2, l / 2, y1 + KR, 0.3, dr / 2 + 0.016); akar(S, F, -l / 2 + t, l / 2, y1 + KR, 0.55, dr / 2 + 0.018); if (kapi) akar(S, F, -l / 2, -l / 2 + t, y1 + KR, 0.26, dr / 2 + 0.018); F.kutu("hiMer", (kapi ? t : 0) / 2, y0, 0, l - t, 0.2, 0.28, MER);
      sn.forEach((x) => F.kutu("hiMer", x, y0, 0, dr - 0.04, HP, dr - 0.02, MER));
      for (let i = 0; i < sn.length - 1; i++) { const x = (sn[i] + sn[i + 1]) / 2, w = sn[i + 1] - sn[i] - dr + 0.04; if (kapi && !i) { kapiGoz(F, x, w, y0, y1); continue; } const h = HP - 0.2; for (const k of [-1, 1]) F.kutu("hiMer", x + k * (w / 2 - 0.05), y0 + 0.2, 0, 0.1, h, 0.2, MER); F.kutu("hiMer", x, y1 - 0.09, 0, w, 0.09, 0.2, MER); for (const G of [F]) { for (const [e, z, q] of [[0.1, 0.1, 0.018], [0.02, 0.105, 0.012]]) boru(S, "hiMer", G, dortN(x - w / 2 + e, x + w / 2 - e, y0 + 0.12 + e, y1 + 0.01 - e), z, q, GRI, true, 4); } ag(F, x, w - 0.2, y0 + 0.2, h - 0.09); }
    };
    const kapiGoz = (F, x, w, y0, y1) => { const k = 0.9, L = yayY(x, k, y0, 1.85, 0.45, 18), h = sekilN(dortN(x - w / 2, x + w / 2, y0, y1), [ters(L)]); F.sek("hiMer", h, -0.13, 0.26, MER); for (const G of [F]) { for (const [e, q] of [[0.05, 0.02], [0.11, 0.013]]) boru(S, "hiMer", G, yayY(x, k + 2 * e, y0, 1.85 + Math.min(e, 0.02), 0.45, 18).slice(1, -1), 0.132, q, GRI, false, 4); boru(S, "hiMer", G, [[x - w / 2 + 0.06, y0], [x - w / 2 + 0.06, y1 - 0.06], [x + w / 2 - 0.06, y1 - 0.06], [x + w / 2 - 0.06, y0]], 0.134, 0.02, GRI, false, 4); } F.kutu("mzKara", x, y0 - 0.02, 0.05, k, 0.04, 0.5, GRI); };
    goz([AX, -BX], [AX, BX], 4); goz([AX, BX], [-AX, BX], 4, true); goz([-AX, BX], [-AX, -BX], 4); goz([-AX, -BX], [AX, -BX], 4);
    // Köşe direğindeki ad levhası; altındaki karekodlu levha boş bırakıldı
    { const F = Fy([AX + dr / 2 + 0.004, BX - 0.14], [AX + dr / 2 + 0.004, BX + 0.14]); F.kutu("hiLokma", 0, TB + 1.29, 0, 0.31, 0.37, 0.012, renk("#d8cfae")); F.dik("hiLevha", -0.15, 0.15, TB + 1.295, TB + 1.655, 0.008, [0, 0, 1, 1]); F.kutu("hiLokma", 0, TB + 0.78, 0, 0.29, 0.47, 0.012, renk("#e4e4e0")); }
  }
  // Ölçüler dört fotoğrafın ortak kamera çözümünden
  function turbe() {
    const x1 = 1.935, yo = 0.69, yk = -1.585, y0 = TB + 0.395, yT = TB + 2.75, d = 0.27, bh = 0.22, sx0 = -1.98, sx1 = 2.33, sy0 = -1.95, sy1 = 1.23, c = [0, (yo + yk) / 2];
    // Kaba taş set: sıvalı yanlar, üstünde kenarı kırık koyu taşlar
    const D = cok([[sx0 + 0.03, sy0 + 0.03], [sx1 - 0.03, sy0 + 0.03], [sx1 - 0.03, sy1 - 0.03], [sx0 + 0.03, sy1 - 0.03]]); S.duvar("hiSiv", D, Z + TB, Z + y0 - 0.06, { genis: 2, aralik: 1, kat: 1, katYuk: 2, duzAd: "hiSiv", r: B });
    { const kn = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 0.55), F = Fy(p, q); for (let i = 0; i < n; i++) { const w = l / n, h = 0.1 + r() * 0.12, e = 0.35 + r() * 0.012; F.kutu("hiKaba", -l / 2 + (i + 0.5) * w, y0 - h, -0.17 + e / 2 - 0.175, w + 0.002, h - r() * 0.006, e, kar(B, 0.92 + r() * 0.14)); } }; kn([sx1, sy0], [sx1, sy1]); kn([sx1, sy1], [sx0, sy1]); kn([sx0, sy1], [sx0, sy0]); kn([sx0, sy0], [sx1, sy0]); S.b("hiKaba").duz(D, null, Z + y0 - 0.008, B, 1.6); }
    const X = [-x1 + d / 2, 0, x1 - d / 2], Y2 = [yk + d / 2, yo - d / 2]; for (const x of X) for (const y of Y2) S.kutu(x > 0 && y > 0 ? "mzMermer" : "hiMer", P(x, y), u, Z + y0 - 0.02, d, d, yT - bh - y0 + 0.02, kar(MER, 0.94 + r() * 0.08));
    for (const y of Y2) { S.kutu("hiKiris", P(-x1 / 2, y), u, Z + yT - bh, x1 - 0.003, d + 0.02, bh, MER); S.kutu("hiKiris", P(x1 / 2, y), u, Z + yT - bh, x1 - 0.003, d + 0.02, bh, kar(MER, 0.95)); S.kutu("hiKir", P(0, y), u, Z + yT, 2 * x1 + 0.02, d + 0.03, 0.012, KIR); } for (const x of [X[0], X[2]]) { S.kutu("hiKiris", P(x, c[1]), v, Z + yT - bh, yo - yk - 2 * d - 0.03, d + 0.02, bh, MER); S.kutu("hiKir", P(x, c[1]), v, Z + yT, yo - yk - 2 * d - 0.03, d + 0.03, 0.012, KIR); }
    // Korkuluk: altta beyaz mermer kuşak, üstünde kararmış silmeli levha
    const lev = (p, q) => { const F = Fy(p, q), l = F.l / 2, a0 = y0 - 0.01, a1 = TB + 0.575, a2 = TB + 1.085, z = -0.075; F.kutu("hiMer", 0, a0, z, F.l, a1 - a0, 0.15, MER); F.kutu("hiKir", 0, a1, z - 0.012, F.l, a2 - a1 - 0.05, 0.126, KIR); F.kutu("hiMer", 0, a2 - 0.05, z - 0.004, F.l, 0.05, 0.146, MER); for (const [m, g, h, r0] of [[0.022, 0.045, 0.012, MER], [0.075, 0.016, 0.009, GRI], [0.105, 0.012, 0.006, KIR]]) for (const [xa, xb, ya, yb] of [[-l + m, l - m, a1 + m * 0.7, a1 + m * 0.7 + g], [-l + m, l - m, a2 - 0.05 - m * 0.7 - g, a2 - 0.05 - m * 0.7], [-l + m, -l + m + g, a1 + m, a2 - 0.05 - m], [l - m - g, l - m, a1 + m, a2 - 0.05 - m]]) F.kutu("hiKir", (xa + xb) / 2, ya, -0.012 + h / 2, xb - xa, yb - ya, h, r0); };
    const e = d / 2, z0 = 0.03; for (const [a, b] of [[X[2] - e, X[1] + e], [X[1] - e, X[0] + e]]) { lev([a, yo - z0], [b, yo - z0]); lev([b, yk + z0], [a, yk + z0]); } lev([x1 - z0, yk + d], [x1 - z0, yo - d]); lev([-x1 + z0, yo - d], [-x1 + z0, yk + d]);
    S.b("hiKir").duz(cok([[-x1 + 0.1, yk + 0.1], [x1 - 0.1, yk + 0.1], [x1 - 0.1, yo - 0.1], [-x1 + 0.1, yo - 0.1]]), null, Z + TB + 0.985, KIR, 2);
    { const q = P(x1 - 0.12, -0.72), h = Z + TB + 1.085; for (const [da, db, w, k] of [[0, -0.12, 0.17, 0.02], [0, 0.12, 0.17, 0.02], [-0.075, 0, 0.02, 0.24], [0.075, 0, 0.02, 0.24]]) S.kutu("hiMer", [q[0] + u[0] * da + v[0] * db, q[1] + u[1] * da + v[1] * db], u, h, w, k, 0.07, B); S.kutu("hiMer", q, u, h, 0.15, 0.23, 0.02, kar(B, 0.7)); } // kuş suluğu: küçük mermer tekne
    // Lahit: altta ve üstte silme, uzun yüzde üç, kısa yüzde bir gülçe
    const la = 0.18, lb = -0.3, H0 = Z + TB + 0.985, pr = [[0.045, 0], [0.045, 0.045], [0.03, 0.055], [0.04, 0.08], [0.015, 0.1], [0, 0.13], [-0.012, 0.145], [-0.012, 0.5], [0, 0.512], [0.004, 0.535], [0.03, 0.57], [0.045, 0.6], [0.055, 0.61], [0.055, 0.665], [0.03, 0.672], [0.02, 0.672]], hx = 1.065, hy = 0.57, kos = (q) => cok([[la - hx - q, lb - hy - q], [la + hx + q, lb - hy - q], [la + hx + q, lb + hy + q], [la - hx - q, lb + hy + q]]);
    for (let i = 1; i < pr.length; i++) { const A = kos(pr[i - 1][0]), C = kos(pr[i][0]), h0 = H0 + pr[i - 1][1], h1 = H0 + pr[i][1], koyu = pr[i][1] - pr[i - 1][1] < 0.012 ? 0.7 : 1; for (let k = 0; k < 4; k++) { const m = (k + 1) % 4, l = Math.hypot(A[m][0] - A[k][0], A[m][1] - A[k][1]); S.b("hiLahit").dort([...A[k], h0], [...A[m], h0], [...C[m], h1], [...C[k], h1], [k * 0.37, pr[i - 1][1] / 1.3, k * 0.37 + l / 1.3, pr[i - 1][1] / 1.3, k * 0.37 + l / 1.3, pr[i][1] / 1.3, k * 0.37, pr[i][1] / 1.3], kar(B, koyu)); } }
    S.b("mzToprak").duz(kos(0.02), null, H0 + 0.655, renk("#9a9284"), 1.4);
    const gul = (F, x) => gulce(S, F, x, TB + 1.325, 0.095, { ad: "hiLahit", c: renk("#c9c4ba"), kat: [[14, 0.82], [8, 0.46]], cerc: false }), hz = hy - 0.012, hw = hx - 0.012;
    for (const [p, q, L] of [[[la + hx, lb + hz], [la - hx, lb + hz], [-0.58, 0, 0.58]], [[la - hx, lb - hz], [la + hx, lb - hz], [-0.58, 0, 0.58]], [[la + hw, lb - hy], [la + hw, lb + hy], [0]], [[la - hw, lb + hy], [la - hw, lb - hy], [0]]]) { const F = Fy(p, q); for (const x of L) gul(F, x); }
    for (const [a, h] of [[0.97, 1.09], [-0.72, 0.94]]) { const q = P(a, lb), R = 0.15, y = H0 + 0.63; S.torna("hiBeyazM", q, [[R, y], [R, y + h - 0.07], [R * 0.96, y + h - 0.035], [R * 0.84, y + h - 0.01], [R * 0.6, y + h], [0.002, y + h + 0.004]], S.cep ? 18 : 32, B); }
    // Set üstündeki saksılar ve sarısabırlar
    for (const [a, b, s, n] of [[2.12, -1.55, 1, 15], [2.05, 0.98, 0.72, 9]]) { const q = P(a, b), y = Z + y0; S.torna("hiSaksi", q, [[0.075 * s, y], [0.115 * s, y + 0.17 * s], [0.13 * s, y + 0.17 * s], [0.13 * s, y + 0.205 * s], [0.1 * s, y + 0.2 * s], [0.002, y + 0.18 * s]], 14, B); for (let i = 0; i < n; i++) { const t = i * 2.4, L = (0.3 + r() * 0.3) * s, eg = 0.25 + r() * 0.7, yn = [Math.cos(t), Math.sin(t)], tn = [-yn[1], yn[0]], N = 6, nk = (j) => { const f = j / N, w = 0.026 * s * (1 - f ** 2.2), o1 = L * eg * f ** 1.25, z = L * (f - 0.25 * eg * f * f); return [[q[0] + yn[0] * o1 + tn[0] * w, q[1] + yn[1] * o1 + tn[1] * w, y + 0.18 * s + z], [q[0] + yn[0] * o1 - tn[0] * w, q[1] + yn[1] * o1 - tn[1] * w, y + 0.18 * s + z]]; }; for (let j = 0; j < N; j++) { const A = nk(j), C = nk(j + 1), rk = kar(renk("#5f7a50"), 0.85 + r() * 0.3); S.b("mzBitki").dort(A[0], A[1], C[1], C[0], [0, 0, 1, 0, 1, 1, 0, 1], rk); S.b("mzBitki").dort(A[1], A[0], C[0], C[1], [0, 0, 1, 0, 1, 1, 0, 1], rk); } } }
    // Arka yüzün iki gözüne içeriden dayanan bej levha
    for (const i of [0, 1]) { const s = (2 * AX) / 4; S.kutu("hiSiv", P(AX - s * (i + 0.5), -BX - 0.12), u, Z + TB + 0.12, s - 0.42, 0.012, 1.2, renk("#fff6dc")); }
  }
  return o;
}
