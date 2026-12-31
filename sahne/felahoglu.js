// FELÂHOĞLU NUREDDİN TÜRBESİ (Tarsus, 1319/1903): su yeşili boyalı küçük kesme taş yapı; üç kemerli revak, tırtıklı kalkan duvarları ve tek kubbe, çevre zemininden beş basamak aşağıda.
// Dayanak: Dosseman'ın 2008 tarihli yedi fotoğrafı (Commons, CC BY-SA 4.0). Ölçüler iki fotoğrafın geniş açısı çözülerek bulundu; göz yüksekliği kemer başlangıcıyla çakışıyor.
// Yerleşim: OSM noktası ile fotoğrafların konum bilgisi. Cephe kuzeyde, mihrap güneyde, cami doğuda, sokak batıda (öğleden önceki ışık ve kıble yönünden).
import { icIsik } from "./bulut-k-isik.js";
import { izTakim } from "./bulut-k-iz.js";
import { B, renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, ag, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { feMalzeme, A, R } from "./felahoglu-doku.js";
import { feIc, feCanli } from "./felahoglu-ic.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), TH = (-10 * PI) / 180;
export const yarim = (w, h, y, x = 0, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const t = PI * (1 - i / n); return [x + w * Math.cos(t), y + h * Math.sin(t)]; });
export const yarimF = (w, h, y, x = 0) => (u) => y + h * Math.sqrt(Math.max(0, 1 - ((u - x) / w) ** 2));
export const dort4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];

export function felahoglu(S) {
  const C = [-1.2, -6.5], n0 = [Math.sin(TH), Math.cos(TH)], e0 = [Math.cos(TH), -Math.sin(TH)], Z = S.ham(...C), g = Z - A.YER, r = rasgele(1319), cep = !!S.cep;
  const P = (a, b) => [C[0] + e0[0] * a + n0[0] * b, C[1] + e0[1] * a + n0[1] * b], W = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e0[0] + Y * e0[1], X * n0[0] + Y * n0[1]]; }, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)];
  const DU = { w0: -4.4, e0: 2.9, k1: 7.15, g0: -4.5 }, YK = 0.8; // çukur: batı duvarı, doğu duvarı, merdiven başı, güney ucu
  const icinde = (a, b) => a > -1.95 && a < 1.95 && b > -3.25 && b < 1.0 && !(Math.abs(a) < 1.25 && b > -1.95 && b < -0.15);
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (icinde(a, b) || (Math.abs(a) < 0.35 && b > 0.9 && b < 1.8)) return true; if (b > 1.75 && b < 3.7 && Math.abs(a) < 2.35) return true; if (b >= 3.65 && b < 5.3 && Math.abs(a) < 0.7) return true; return a > -5.4 && a < 3.6 && b > -5.2 && b < 7.8 ? (Math.abs(a) < 0.7 && b > 5 ? undefined : false) : undefined; };
  const o = {
    C, g, P, W, ab, Q, serbest, r, cep, T: P, merkez: C, yari: 9, on: n0, tepe: 5.9, vakit: "ogle", duz: [12, 30], dolu: [Q(-A.W, A.W, A.AR, A.OD)], engeller: [], icKat: g, icMerkez: P(0, -1.2), hedefKay: [0, 0], yama: { m: P(-1, 1), y: 15 },
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6 || (b.ek && b.m[0] > 5 && b.m[0] < 40 && Math.abs(b.m[1] - 7) < 12),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -10 - a, a - 14), Math.max(0, -6 - b, b - 14)), k = yum(0, 14, d); if (a > DU.w0 - 0.25 && a < DU.e0 + 0.15 && b > DU.g0 - 0.2 && b < DU.k1 - 0.35) return g - 0.07; return Z + (h - Z) * k; },
    alan: [["kaldirimZ", Q(-4.9, 5.2, 7.0, 17)], ["cim", Q(-9.4, -4.9, -6, 9)], ["kaldirimZ", Q(-4.9, 5.2, -6.5, 7)]],
    agac: [["cinar", ...P(-7.6, -2.6), 0.42], ["cinar", ...P(-7.2, 1.1), 0.36], ["cinar", ...P(-8.2, -5.2), 0.5]], bakis: { u: [Math.sin(TH - 0.42), Math.cos(TH - 0.42)], e: 0.3, d: 13.5 }, yuru: [...P(0, 5.1), ...P(0, 1)],
    icMalzeme: () => feMalzeme(S.cep), icCanli: (K, s) => { const n = K.children.length, q = W(0, -1, 1.6); return icIsik(feCanli(o, S, K, s), K, n, feMalzeme(S.cep), { orta: [q[0], q[2], -q[1]], cam: ["icFeGun"], guc: 10, renk: "#f4f2ec", noktaRenk: "#fdf4e8", spot: 0.35, nokta: 0.45, ortam: 0.6, taban: 0.05, ton: { icFeSaten: [0.62, 0.72, 0.78], icFeKilimA: [0.8, 0.72, 0.72], icFeBayrak: [1.1, 0.8, 0.8] } }); }
  };
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 21 : 13.5; }; // dar telefon ekranında yapının tamamı sığsın
  o.ziyaret = () => [
    { yol: [W(-5.4, 9.5, 5.4), W(-3.6, 8.4, 4.2)], bak: W(-0.4, 1.2, 2.6), ad: "Felâhoğlu Nureddin Türbesi", yazi: "Türbe Tarsus'ta, Demirkapı Camii'nin bahçesindedir. Bugünkü yapıyı II. Abdülhamid 1903'te yaptırdı. Zemini çevresinden aşağıda kaldığı için revakına birkaç basamakla inilir." },
    { yol: [W(0.1, 7.3, 2.7), W(0, 5.9, 2.1)], bak: W(0, 1.6, 2.0), ad: "Üç kemerli revak", yazi: "Kare ayaklar üç yuvarlak kemer taşır. Ortadaki daha geniştir. Kemerlerin tepesinde küçük birer kilit taşı çıkıntısı vardır. Taş duvarlar su yeşiline boyanmıştır." },
    { yol: [W(0.35, 4.2, 1.7), W(0.15, 3.35, 1.55)], bak: W(0, 1.6, 2.05), ad: "Kapının üstündeki kitabe", yazi: "İlk satırda besmele ve Yûnus sûresinin 62. âyeti yazar: “Biliniz ki Allah'ın dostlarına korku yoktur, onlar üzülmeyeceklerdir.” İkinci satır yapıyı Sultan Abdülhamid devrine bağlar. Sonunda “Mevlâ devletinin günlerini uzatsın, âmin” duası, altta 1319 tarihi vardır. Yazının tamamı fotoğraftan iz sürülerek çizildi." },
    { yol: [W(0.05, 1.75, 1.65), W(0.0, 0.6, 1.75), W(-0.9, 0.5, 1.9), W(-1.6, 0.7, 1.95)], bak: W(0.45, -1.75, 0.9), ad: "Sanduka", yazi: "Tarsus'u alan ordunun kumandanlarından Felâhoğlu Nureddin burada yatar. Şehrin kapısını açtığı ve çarpışmada şehit düştüğü anlatılır. Sandukası yeşil atlasla örtülüdür. Burada sessizce Fâtiha okunur." },
    { yol: [W(0.6, 0.75, 1.8), W(1.65, 0.65, 1.75)], bak: W(-0.5, -3.3, 1.35), ad: "Mihrap ve kemerler", yazi: "Güney duvarında yuvarlak başlı, sade bir mihrap var. Dört duvarda birer geniş kemer görülür, üstlerini kubbe örter. Duvarların alt yarısı koyu yeşil, üstü beyazdır." },
    { yol: [W(0.5, 0.45, 1.75), W(0, 0.6, 1.75), W(0.05, 1.9, 1.7), W(-6.6, 3.6, 3.2), W(-6.4, 0.6, 3.7)], bak: W(-1.5, -1.2, 3.6), ad: "Tırtıklı kalkan duvarı", yazi: "Yan duvar yay biçiminde yükselir ve üstünü üçgen dişli bir silme dolanır. Arkasında ana kubbe durur. Taş sıralarının arasında örülmüş eski bir kemerin izi seçilir." }
  ];
  o.insan = () => [[...P(-1.15, 2.7), g, P(-0.2, 0.5), "dua", "hanim", 1]];
  o.yap = () => { for (const ad of ["cephe", "yanlar", "revak", "portal", "oda", "cati", "kubbeler", "cukur", "cevre", "cami"]) fn[ad](); feIc(S, o); };
  const T = takim(S, "fe", { r, L: R.boya, dz: R.alt }), { Y, sec, pano, yanlar: yan, kutu } = T; Object.assign(o, { T_: T });
  const F = duzM(C, TH, A.ON, g), BT = duzM(C, TH - PI / 2, A.W, g), DG = duzM(C, TH + PI / 2, A.W, g), GN = duzM(C, TH + PI, -A.AR, g), KP = duzM(C, TH, A.OD, g); // KP: odanın kapı yüzü
  const boya = (z) => kar(sec(R.boya, z), 0.985 + z() * 0.03), ton = (u, h) => 0.97 + 0.03 * Math.sin(u * 1.7 + 0.6) * Math.sin(h * 1.9) - 0.1 * yum(3.3, 3.62, h) * (0.5 + 0.5 * Math.sin(u * 5.1 + 2 * Math.sin(u * 1.7)));
  const orgu = (M, h0, h1, U, delik = []) => tasDuvar(Y("Boya"), M, sirala(h0, h1, 0.3), () => U, { r, en: [0.38, 0.62], g: 0.0025, dd: 0.004, delik, derz: kar(R.boya[0], 0.86), kal: () => (r() - 0.5) * 0.004, renk: (j, z, u, h) => kar(boya(z), ton(u, h)) });
  const siva = (M, u0, u1, h0, h1, k = 1, d = 0.004, ad = "Boya") => ag(Y(ad), (i, j) => M(u0 + ((u1 - u0) * i) / 8, h0 + ((h1 - h0) * j) / 6, d), 8, 6, (i, j) => { const h = h0 + ((h1 - h0) * j) / 6; return kar(R.alt, k * (0.86 + 0.14 * yum(0, 0.6, h))); }, (i, j) => [(u0 + ((u1 - u0) * i) / 8) / 4, (h0 + ((h1 - h0) * j) / 6) / 4]);
  const KEM = [[0, 0.8, 0.876], [-1.79, 0.62, 0.65], [1.79, 0.62, 0.65]], YH = [1.0, 1.0, 2.73]; // YH: yan kemer yarı en, yükseklik, ortası (b)
  const kilit = (M, x, h) => { ag(Y("Boya"), (i, j) => { const t = j / 6, w = 0.055 + 0.035 * t; return M(x - w + (2 * w * i) / 2, h - 0.04 + 0.3 * t, 0.05 + 0.07 * t * t + (j === 6 ? 0.01 : 0)); }, 2, 6, kar(R.boya[0], 1.02)); for (const s of [-1, 1]) Y("Boya").dort(M(x + s * 0.055, h - 0.04, 0), M(x + s * 0.09, h + 0.26, 0), M(x + s * 0.09, h + 0.26, 0.12), M(x + s * 0.055, h - 0.04, 0.05), [0, 0, 0, 0.07, 0.03, 0.07, 0.02, 0], kar(R.boya[0], 0.86)); kutu("feBoya", M, x, h + 0.26, 0.23, 0.045, 0, 0.14, kar(R.boya[2], 1.05)); };
  const kemerSer = (M, x, w, h, en = 0.17) => { const p = yarim(w, h, A.SP, x).reverse(); profil(Y("Boya"), M, p, [[0, 0, 0.9], [0.001, 0.012, 1.02], [-en, 0.012, 1.02], [-en - 0.008, 0, 0.7]], R.boya[2]); };
  const ayak = (a, b, wa = A.KL, wb = A.KL, bas = 1) => { const m = P(a, b), q = (h, H, e, c = R.boya[1], k = 0.94) => S.kutu("feBoya", m, e0, g + h, wa + e, wb + e, H, c, k); if (bas) { q(0, 0.2, 0.09, kar(R.alt, 0.95)); q(0.2, 0.05, 0.05); } q(0.2, 1.86, 0); q(2.04, 0.03, 0.04); q(2.07, 0.09, 0.02); q(2.16, 0.04, 0.07); q(2.2, 0.1, 0.12, R.boya[2]); };
  const fn = {
    cephe() {
      orgu(F, A.SP, A.KO, [-A.W, A.W], KEM.map(([x, w, h]) => ({ u0: x - w, u1: x + w, alt: 0, ust: yarimF(w, h, A.SP, x) })));
      const ic = [[-A.W + 0.02, A.SP], ...KEM.slice().sort((p, q) => p[0] - q[0]).flatMap(([x, w, h]) => yarim(w, h, A.SP, x)), [A.W - 0.02, A.SP], [A.W - 0.02, A.UST - 0.15], [-A.W + 0.02, A.UST - 0.15]]; pano("feGolgeB", F, ic, -A.KL, R.beyaz);
      for (const [x, w, h] of KEM) { yan("feBoya", F, yarim(w, h, A.SP, x), 0, -A.KL, kar(R.boya[0], 0.92)); kemerSer(F, x, w, h); kilit(F, x, A.SP + h + 0.02); }
      for (const a of [-A.W + 0.195, -0.985, 0.985, A.W - 0.195]) ayak(a, A.ON - A.KL / 2, Math.abs(a) > 2 ? 0.39 : A.KL);
      // Kat kat boyanmış taş: dökülen boya, derz çatlağı, saçak altı su izi; ayak başlığının altında oyuk gölge
      { const iz = izTakim({ pano, r, cep }), dis = (u, h, e) => h > A.SP + 0.03 && h < 3.55 && KEM.every(([x, w, y]) => Math.hypot((u - x) / (w + 0.2 + e), (h - A.SP) / (y + 0.2 + e)) > 1); for (const M of [F, BT, DG]) { const on = M === F, u0 = on ? -A.W + 0.08 : -0.1; for (let i = 0; i < (cep ? 24 : on ? 130 : 60); i++) { const u = on ? u0 + r() * 2 * (A.W - 0.08) : (M === BT ? -1 : 1) * (A.OD + 0.05 + r() * (A.ON - A.OD - 0.1)), h = A.SP + r() * 1.35, w = 0.008 + r() ** 3 * 0.075, b = w * (0.4 + r() * 0.8); if (on ? !dis(u, h, w) : h < A.SP + 1.25) continue; iz.leke("feBoya", M, u, h, w, b, 0.0075, kar(R.boya[2], 0.55)); iz.leke("feBoya", M, u, h - 0.003, w * 0.82, b * 0.78, 0.008, kar(r() < 0.45 ? R.beyaz : R.boya[0], 0.8 + r() * 0.15)); } }
        for (let i = 0; i < (cep ? 8 : 34); i++) { const u = (r() * 2 - 1) * (A.W - 0.1), b = 0.08 + r() * 0.4; if (dis(u, 3.55 - b, 0.03)) iz.akinti("feBoya", F, u, 3.57, 0.006 + r() * 0.014, b, 0.0085, kar(R.boya[1], 0.74 + r() * 0.12)); }
        for (const a of [-A.W + 0.195, -0.985, 0.985, A.W - 0.195]) for (const [h, H, e] of [[2.03, 0.014, 0.012], [2.152, 0.012, 0.03], [0.196, 0.01, 0.06]]) S.kutu("feBoya", P(a, A.ON - A.KL / 2), e0, g + h, (Math.abs(a) > 2 ? 0.39 : A.KL) + e, A.KL + e, H, kar(R.boya[0], 0.42), 1);
        // Kemer kuşağının dış silmesi ve kilit taşının altındaki kıvrım
        for (const [x, w, h] of KEM) { const p = yarim(w + 0.17, h + 0.17, A.SP, x, cep ? 14 : 28).reverse(); profil(Y("Boya"), F, p, [[0.012, 0.012, 0.5], [0.004, 0.03, 0.95], [-0.026, 0.034, 1.08], [-0.034, 0.012, 0.5]], R.boya[2]); } }
    },
    yanlar() {
      for (const [M, s] of [[BT, -1], [DG, 1]]) { // s: b yönünün u'daki işareti
        const x = s * YH[2]; orgu(M, A.SP, A.KO, s < 0 ? [-A.ON, -A.OD] : [A.OD, A.ON], [{ u0: x - YH[0], u1: x + YH[0], alt: 0, ust: yarimF(YH[0], YH[1], A.SP, x) }]);
        pano("feBeyaz", M, [...yarim(YH[0], YH[1], A.SP, x), [x + YH[0], A.UST - 0.15], [x - YH[0], A.UST - 0.15]], -A.KL, R.beyaz); yan("feBoya", M, yarim(YH[0], YH[1], A.SP, x), 0, -A.KL, kar(R.boya[0], 0.92)); kemerSer(M, x, YH[0], YH[1]); kilit(M, x, A.SP + YH[1] + 0.02);
        cubuk(S, "feDemir", M(x - 1, A.SP - 0.05, -0.2), M(x + 1, A.SP - 0.05, -0.2), 0.022, R.koyuYesil, 6);
        ayak(-s * -(A.W - 0.185), A.OD + 0.08, A.KL, 0.26);
      }
      // doğu kemerinin altı duvarla kapalı
      siva(DG, A.OD, A.ON, 0, A.SP - 0.02, 1, -0.06); pano("feGolge", DG, dort4(A.OD + 0.1, A.ON - 0.3, 0, A.SP - 0.02), -0.3, kar(R.alt, 0.98));
    },
    revak() {
      S.b("feZemin").duz(Q(-4.6, 2.95, A.OD - 0.05, 5.75), null, g, B, 1.6); S.b("feZemin").duz(Q(-4.6, -A.W + 0.02, DU.g0, A.OD), null, g, B, 1.6);
      const b0 = A.OD, b1 = A.ON - A.KL, m = (b0 + b1) / 2, l = (b1 - b0) / 2, N = cep ? 14 : 22; // yelken tonozlar
      for (const [x0, w, k] of [[0, 0.8, 1], [-1.79, 0.64, 0.96], [1.79, 0.64, 0.96]]) ag(Y("GolgeB"), (i, j) => { const u = (2 * i) / N - 1, v = (2 * j) / N - 1; return W(x0 + u * w, m + v * l, A.SP + k * Math.sqrt(Math.max(0, 2 - u * u - v * v))); }, N, N, (i, j) => kar(R.beyaz, 0.9 + 0.1 * Math.min(1, ((2 * i) / N - 1) ** 2 + ((2 * j) / N - 1) ** 2)), (i, j) => [(i * w) / N / 2, (j * l) / N / 2]);
      for (const x of [-0.985, 0.985]) for (const s of [-1, 1]) { const M = duzM(P(x, m), TH + (s * PI) / 2, 0.18, g); pano("feGolgeB", M, [...yarim(l, 0.92, A.SP), [l, A.UST - 0.15], [-l, A.UST - 0.15]], 0, kar(R.beyaz, 0.95)); if (s > 0) yan("feGolgeB", M, yarim(l, 0.92, A.SP), 0, -0.36, kar(R.beyaz, 0.9)); }
      for (const x of [-0.985, 0.985]) ayak(x, A.OD + 0.06, A.KL, 0.14);
      cubuk(S, "feDemir", W(-A.W + 0.1, b1 - 0.02, A.SP - 0.05), W(A.W - 0.1, b1 - 0.02, A.SP - 0.05), 0.02, R.koyuYesil, 6); for (const x of [-0.985, 0.985]) cubuk(S, "feDemir", W(x, b0, A.SP + 0.02), W(x, b1, A.SP + 0.02), 0.022, R.koyuYesil, 6);
      // bank ve tabureler
      { const G = R.koyuYesil, bk = (a, b, h, wa, wb, H, c = renk("#3c6b52")) => S.kutu("feDuz", P(a, b), e0, g + h, wa, wb, H, c, 0.9); for (let i = 0; i < 3; i++) { bk(-2.02 + i * 0.13, 3.0, 0.43, 0.11, 1.35, 0.035); } for (let i = 0; i < 2; i++) bk(-2.13, 3.0, 0.58 + i * 0.16, 0.03, 1.35, 0.11); for (const b of [2.45, 3.55]) { cubuk(S, "feDemir", W(-2.12, b, 0), W(-2.14, b, 0.82), 0.025, G, 6); cubuk(S, "feDemir", W(-1.7, b, 0), W(-1.85, b, 0.42), 0.025, G, 6); cubuk(S, "feDemir", W(-2.1, b, 0.4), W(-1.74, b, 0.42), 0.02, G, 6); } }
      for (const [a, b, c] of [[1.75, 2.0, "#e6e4de"], [2.1, 2.15, "#cfc3a6"]]) { S.kutu("fePlastik", P(a, b), e0, g + 0.36, 0.3, 0.3, 0.04, renk(c), 0.95); for (const x of [-1, 1]) for (const y of [-1, 1]) cubuk(S, "fePlastik", W(a + x * 0.15, b + y * 0.15, 0), W(a + x * 0.12, b + y * 0.12, 0.37), 0.02, renk(c), 5); }
    },
    portal() {
      const M = KP, w = 0.47, ust = 1.885, K = [[-w, -0.02], ...[[-w, ust], [w, ust], [w, -0.02]]], pn = [-0.47, 0.47, 2.46]; // duvar: üst yarısı beyaz
      siva(M, -A.W + 0.3, -1.3, 0, A.SP, 1, 0.004, "Golge"); siva(M, 1.3, A.W - 0.3, 0, A.SP, 1, 0.004, "Golge");
      const LN = yarim(0.46, 0.4, 2.52); pano("feGolgeB", M, [...dort4(-A.W + 0.05, A.W - 0.05, A.SP, A.UST - 0.16)], 0.002, R.beyaz, undefined, [LN]); pano("feGolge", M, [[-1.3, 0], [-w, 0], [-w, ust], [w, ust], [w, 0], [1.3, 0], [1.3, A.SP], [-1.3, A.SP]], 0.002, R.boya[1]); void pn, K;
      yan("feGolge", M, [[-w, 0], [-w, ust], [w, ust], [w, 0]], 0.1, -0.6, kar(R.yesil, 1)); S.b("feMermer").duz([M(-w, 0, 0.12), M(w, 0, 0.12), M(w, 0, -0.6), M(-w, 0, -0.6)].map((v) => v.slice(0, 2)), null, g + 0.05, renk("#b9b2aa"), 2); S.kutu("feMermer", P(0, A.OD + 0.09), e0, g - 0.05, 1.2, 0.18, 0.1, renk("#c9c1b8"));
      for (const s of [-1, 1]) {
        kutu("feGolge", M, s * 0.68, 0, 0.42, 1.52, 0, 0.12, R.yesil); // yeşil boyalı sövenin üstünde dişli başlık
        kutu("feGolge", M, s * 0.68, 1.52, 0.42, 0.09, 0, 0.12, R.boya[1]); for (let i = 0; i < 6; i++) kutu("feGolge", M, s * 0.68 + (i - 2.5) * 0.075, 1.61, 0.045, 0.055, 0, 0.155, R.boya[2]); kutu("feGolge", M, s * 0.68, 1.61, 0.44, 0.055, 0, 0.13, kar(R.boya[0], 0.82));
        for (const [h, b, d, e] of [[1.665, 0.03, 0.17, 0.48], [1.695, 0.05, 0.15, 0.45], [1.745, 0.06, 0.19, 0.52], [1.805, 0.05, 0.22, 0.56], [1.855, 0.035, 0.18, 0.5]]) kutu("feGolge", M, s * 0.67, h, e, b, 0, d, R.boya[(h * 99) & 3]);
        konsol(M, s * 0.775, 1.89, 0.4); // kıvrımlı konsol
        kutu("feGolge", M, s * 1.08, 0, 0.34, 1.82, 0, 0.09, R.boya[1]); kutu("feGolge", M, s * 1.08, 1.82, 0.38, 0.035, 0, 0.12, R.boya[2]); baslik(M, s * 1.08, 1.855, 0.44);
      }
      // Başlık ve sövede kat kat boyanın yuvarlattığı çubuk silmeler, konsol altında damla
      for (const s of [-1, 1]) { for (const [h, z, q] of [[1.668, 0.176, 0.011], [1.752, 0.196, 0.014], [1.86, 0.184, 0.012], [1.83, 0.226, 0.016]]) { cubuk(S, "feGolge", M(s * 0.43, h, z), M(s * 0.93, h, z), q, kar(R.boya[2], 1.06), 6); kutu("feGolge", M, s * 0.68, h - q - 0.007, 0.5, 0.008, 0, z + 0.003, kar(R.boya[0], 0.32)); } kutu("feGolge", M, s * 0.775, 1.872, 0.2, 0.05, 0.1, 0.14, kar(R.boya[2], 1.02)); for (const e of [-0.055, 0.055]) cubuk(S, "feGolge", M(s * 0.775 + e, 1.94, 0.135), M(s * 0.775 + e, 2.2, 0.2), 0.011, kar(R.boya[0], 0.4), 5); }
      // saçaklık: düz kuşak, dişler, kademeli silme
      kutu("feGolge", M, 0, 1.885, 1.3, 0.4, 0, 0.1, R.boya[1]); const cs = [[2.28, 0.025, 0.13], [2.305, 0.045, 0.12], [2.35, 0.03, 0.17], [2.38, 0.05, 0.2], [2.43, 0.03, 0.25], [2.46, 0.035, 0.28], [2.495, 0.02, 0.26]];
      for (const h of [2.281, 2.351, 2.381, 2.431, 2.461]) { kutu('feGolge', M, 0, h - 0.006, 1.24, 0.009, 0, 0.128 + (h - 2.28) * 0.6, kar(R.boya[0], 0.4)); for (const s of [-1, 1]) kutu('feGolge', M, s * 0.75, h - 0.006, 0.36, 0.009, 0, 0.2 + (h - 2.28) * 0.6, kar(R.boya[0], 0.4)); } for (const s of [-1, 1]) for (const [h, z] of [[1.61, 0.133], [1.695, 0.153], [1.745, 0.153], [1.805, 0.193]]) kutu('feGolge', M, s * 0.67, h - 0.004, 0.47, 0.008, 0, z, kar(R.boya[0], 0.4));
      for (const [h, b, d] of cs) { kutu("feGolge", M, 0, h, 1.24, b, 0, d, R.boya[((h * 77) | 0) & 3]); for (const s of [-1, 1]) kutu("feGolge", M, s * 0.75, h, 0.3 + d * 0.4, b, 0, d + 0.07, R.boya[((h * 53) | 0) & 3]); } for (let i = 0; i < 30; i++) { const u = -0.88 + (i * 1.76) / 29, cik = Math.abs(u) > 0.62, eksik = !cik && Math.abs(u) < 0.36; if (!eksik) kutu("feGolge", M, u, 2.307, 0.034, 0.042, 0, (cik ? 0.225 : 0.155), R.boya[2]); }
      { const uv = (x0, x1, y0, y1) => (u, h) => [(u - x0) / (x1 - x0), (h - y0) / (y1 - y0)]; pano("feKitabe", M, [[-0.44, 1.885], [0.44, 1.885], [0.44, 1.955], [0.63, 1.965], [0.65, 2.19], [-0.64, 2.19], [-0.64, 1.965], [-0.44, 1.955]], 0.125, B, uv(-0.64, 0.65, 1.885, 2.19)); kutu("feGolgeB", M, 0, 1.885, 0.88, 0.075, 0.09, 0.12, R.beyaz); kutu("feGolgeB", M, 0, 1.965, 1.27, 0.22, 0.09, 0.12, R.beyaz); }
      // kemerli tepe penceresi: demir kıvrımlar, tırtıklı çerçeve, yeşil konsol, ampul
      yan("feGolgeB", M, LN, 0.002, -0.4, R.beyaz); pano("feTuruncu", M, LN, -0.3, renk("#6b3a20")); for (let i = 0; i < 24; i++) { const t = (PI * (i + 0.5)) / 24; kutu("feGolgeB", M, 0.515 * Math.cos(t), 2.5 + 0.455 * Math.sin(t), 0.05, 0.045, 0, 0.03, R.beyaz); }
      { const D = R.koyuYesil, q = (p, s, e = 0.011) => cubuk(S, "feDemir", M(...p, -0.06), M(...s, -0.06), e, D, 5); q([0, 2.52], [0, 2.92], 0.016); q([-0.46, 2.525], [0.46, 2.525], 0.014); const yy = yarim(0.45, 0.39, 2.52, 0, 18); for (let i = 1; i < yy.length; i++) q(yy[i - 1], yy[i], 0.014); for (const s of [-1, 1]) for (const [x, y, e, f0] of [[0.12, 2.68, 0.085, 0], [0.31, 2.62, 0.075, 2.2], [0.1, 2.83, 0.05, 1]]) { let on = null; for (let i = 0; i <= 14; i++) { const t = f0 + i * 0.52, k = e * (1 - i / 17), p = [s * (x + k * Math.cos(t)), y + k * Math.sin(t)]; if (on) q(on, p); on = p; } } }
      ag(Y("Duz"), (i, j) => { const t = j / 8, w = 0.055 + 0.035 * t, z = 0.03 + 0.15 * t ** 1.6; return M(-w + (w * i) / 2, 2.9 + 0.26 * t, i === 0 || i === 4 ? 0 : z + 0.012 * Math.sin(j * 2.2 + i)); }, 4, 8, (i, j) => kar(R.koyuYesil, 1 + 0.3 * (j % 2))); kutu("feDuz", M, 0, 3.16, 0.21, 0.035, 0, 0.21, R.koyuYesil); cubuk(S, "feDemir", M(0, 3.6, 0.3), M(0, 3.34, 0.3), 0.005, R.demir, 4); { const p = M(0, 0, 0.3); S.torna("feAlev", p.slice(0, 2), [[0.004, g + 3.22], [0.032, g + 3.26], [0.028, g + 3.3], [0.014, g + 3.34]], 10, renk("#ffe9c4")); }
      // sac kapı: sol kanat kapalı, üstü parmaklıklı; sağ kanat içeri açık
      { const d = -0.12, c = R.kapi; kutu("feDuz", M, -0.235, 0.05, 0.45, 1.16, d, d + 0.03, c); for (const [u, h, w2, b] of [[-0.445, 0.05, 0.04, 1.83], [-0.02, 0.05, 0.04, 1.83], [-0.235, 1.2, 0.45, 0.04], [-0.235, 1.84, 0.45, 0.04], [-0.235, 0.66, 0.45, 0.03]]) kutu("feDuz", M, u, h, w2, b, d - 0.01, d + 0.045, kar(c, 0.9)); for (let i = 1; i < 6; i++) cubuk(S, "feDuz", M(-0.445 + i * 0.072, 1.22, d + 0.02), M(-0.445 + i * 0.072, 1.85, d + 0.02), 0.009, c, 6); const K2 = (u, h, z = 0) => M(0.45 + z, h, d - u); kutu("feDuz", K2, 0.225, 0.05, 0.43, 1.16, -0.02, 0.01, kar(c, 0.8)); for (let i = 0; i < 7; i++) cubuk(S, "feDuz", K2(0.01 + i * 0.072, 1.2), K2(0.01 + i * 0.072, 1.86), 0.009, c, 5); }
      for (const [a, z] of [[0.62, 0], [0.75, 0.3]]) ag(Y("Duz"), (i, j) => { const f = (i / 10) * 2 * PI, t = (j / 4) * PI * 0.5, k = 1 - 0.3 * Math.max(0, Math.sin(f)); return W(-a + 0.045 * k * Math.cos(f) * Math.cos(t * 0.8), 2.05 + z * 0.2 + 0.13 * Math.sin(f), 0.055 * Math.sin(t)); }, 10, 4, renk("#20191a"));
      // mermer ad levhası: revakın kuzeybatı ayağının iç yüzünde
      { const M2 = duzM(P(-A.W + 0.39, A.ON - 0.19), TH + PI / 2, 0.01, g); kutu("feMermer", M2, 0, 1.5, 0.33, 0.17, 0, 0.012, renk("#d9d2cb")); pano("feLevha", M2, dort4(-0.165, 0.165, 1.5, 1.67), 0.0135, B, (u, h) => [(u + 0.165) / 0.33, (h - 1.5) / 0.17]); }
    },
    oda() {
      // yan ve arka cepheler: altı pütürlü sıva, üstü derzli taş; batıda çerçeveli kör pencere ve örülü kemer izi
      const YZ = [[BT, -A.OD, -A.AR], [DG, A.AR, A.OD], [GN, -A.W, A.W]]; YZ.forEach(([M, u0, u1], k) => { const m = (u0 + u1) / 2, pw = 0.46, dl = k < 2 ? [{ u0: m - pw, u1: m + pw, alt: 0.95, ust: () => 2.2 }] : [{ u0: -0.24, u1: 0.24, alt: 2.62, ust: () => 3.05 }];
        const bol = k < 2 ? [[u0, m - pw], [m + pw, u1]] : [[u0, u1]]; for (const [p, q] of bol) siva(M, p, q, -0.4, 1.6); if (k < 2) siva(M, m - pw, m + pw, -0.4, 0.95); orgu(M, 1.6, A.KO, [u0, u1], dl);
        if (k < 2) { yan("feBoya", M, [[m - pw, 0.95], [m - pw, 2.2], [m + pw, 2.2], [m + pw, 0.95], [m - pw, 0.95]], 0.01, -0.25, kar(R.alt, 0.9)); pano("feDuz", M, dort4(m - pw, m + pw, 0.95, 2.2), -0.2, renk("#4f7a4a")); for (const u of [m - pw + 0.03, m, m + pw - 0.03]) kutu("feDuz", M, u, 0.95, 0.05, 1.25, -0.2, -0.16, renk("#5c8a56")); for (const h of [0.95, 1.55, 2.15]) kutu("feDuz", M, m, h, 2 * pw, 0.05, -0.2, -0.16, renk("#5c8a56")); T.izgara(M, m - pw, m + pw, 0.97, 2.18, -0.06, { a: 0.13, b: 0.24, q: 0.009, c: R.koyuYesil, ad: "feDemir" });
          for (const s of [-1, 1]) kutu("feBoya", M, m + s * (pw + 0.33), 0.62, 0.09, 1.85, 0, 0.045, R.boya[2]); kutu("feBoya", M, m, 2.42, 2 * pw + 0.75, 0.08, 0, 0.05, R.boya[2]); for (const s of [-1, 1]) kutu("feBoya", M, m + s * (pw + 0.31), 0.5, 0.17, 0.16, 0, 0.07, R.boya[1]); kutu("feBoya", M, m, 0.84, 2 * pw + 0.2, 0.08, 0, 0.07, R.boya[2]);
          // örülmüş kemerin ışınsal derzleri
          for (let i = 0; i <= 14; i++) { const t = PI * (0.06 + (0.88 * i) / 14), p = (q) => [m + q * 1.32 * Math.cos(t), 1.62 + q * 1.42 * Math.sin(t)]; const [a, b] = [p(1), p(1.26)], z = 0.007; cubuk(S, "feBoya", M(...a, z), M(...b, z), 0.006, kar(R.boya[0], 0.7), 3); if (i) for (const q of [1, 1.26]) { const t0 = PI * (0.06 + (0.88 * (i - 1)) / 14), p0 = [m + q * 1.32 * Math.cos(t0), 1.62 + q * 1.42 * Math.sin(t0)]; cubuk(S, "feBoya", M(...p0, z), M(...p(q), z), 0.006, kar(R.boya[0], 0.7), 3); } } }
        else { yan("feBoya", M, [[-0.24, 2.62], [-0.24, 3.05], [0.24, 3.05], [0.24, 2.62], [-0.24, 2.62]], 0.01, -0.25, R.alt); pano("feBeyaz", M, dort4(-0.24, 0.24, 2.62, 3.05), -0.15, R.beyaz); } });
      for (const s of [-1, 1]) { const m = P(s * (A.W - 0.17), A.AR + 0.17); S.kutu("feBoya", m, e0, g - 0.3, 0.4, 0.4, A.SP + 0.3, R.boya[1], 0.94); }
    },
    cati() {
      // bütün yapıyı dolanan silme ve üstü yıpranmış harpuşta
      const hal = [[A.W, A.ON], [-A.W, A.ON], [-A.W, A.AR], [A.W, A.AR]], KS = [[3.58, 0.0, 0.8], [3.6, 0.035, 1.05], [3.64, 0.04, 1], [3.66, 0.012, 0.7], [3.74, 0.02, 1], [3.79, 0.06, 0.95], [3.81, 0.1, 0.8], [3.88, 0.105, 0.92], [3.905, 0.08, 0.8], [3.905, -0.35, 0.75]];
      for (let i = 0; i < 4; i++) { const p = hal[i], q = hal[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [d[1], -d[0]], ds = [n[0], n[1]], yon = (p[0] * ds[0] + p[1] * ds[1]) > 0 ? 1 : -1, N = cep ? 8 : 26; const at = (t, z) => { const e = (t * 2 - 1) * (l / 2 + z), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return [m[0] + d[0] * e + ds[0] * yon * z, m[1] + d[1] * e + ds[1] * yon * z]; };
        for (let k = 1; k < KS.length; k++) for (let j = 0; j < N; j++) { const [h0, z0] = KS[k - 1], [h1, z1, t] = KS[k], cr = (x, z) => (k > 6 ? z - (r() < 0.25 ? r() * 0.02 : 0) : z), V = (x, z, h) => W(...at(x, z), h), a = j / N, b = (j + 1) / N, L = [V(b, z0, h0), V(a, z0, h0), V(a, cr(a, z1), h1), V(b, cr(b, z1), h1)]; Y("Boya").dort(...(yon > 0 ? [L[1], L[0], L[3], L[2]] : L), [(a * l) / 4, h0 / 4, (b * l) / 4, h0 / 4, (b * l) / 4, h1 / 4, (a * l) / 4, h1 / 4], kar(R.boya[k % 4], t * (k > 6 ? 0.82 + r() * 0.12 : 1))); } }
      S.b("feBoya").duz(Q(-A.W + 0.3, A.W - 0.3, A.AR + 0.3, A.ON - 0.3), null, g + A.UST - 0.03, kar(R.kub, 0.85));
    },
    kubbeler() {
      const ky = (c, a, b, y, H, N = 40, K = 14) => ag(Y("Boya"), (i, j) => { const f = (i / N) * 2 * PI, t = ((j / K) * PI) / 2, q = Math.cos(t); return W(c[0] + a * q * Math.cos(f), c[1] + b * q * Math.sin(f), y + H * Math.sin(t)); }, N, K, (i, j) => kar(R.kub, 0.86 + 0.14 * (j / K) + 0.05 * Math.sin(i * 0.9 + 2 * Math.sin(j)) * (1 - j / K)), (i, j) => [i / N * 3, j / K]);
      const m = (A.OD + A.ON) / 2 - 0.02; ky([0, m], 0.86, 1.13, A.UST - 0.02, 1.13); for (const s of [-1, 1]) ky([s * 1.86, m], 0.83, 1.13, A.UST - 0.02, 1.08);
      const cm = [0, (A.OD + A.AR) / 2]; S.torna("feBoya", P(...cm), [[2.52, g + A.UST - 0.1], [2.52, g + 4.32], [2.56, g + 4.35], [2.56, g + 4.42], [2.48, g + 4.44]], cep ? 36 : 56, R.kub, 4); ky(cm, 2.46, 2.46, 4.42, 2.3, cep ? 36 : 56, 18); S.alem?.(P(...cm), g + 6.7, 0.45);
      // yay biçimli kalkan duvarlar: üstünde üçgen dişler, yüzünde kör nişler
      const Rk = 3.62, hc = 1.59, yh = 2.68, t0 = Math.acos(yh / Rk); for (const [k, M] of [[0, duzM(P(...cm), TH, 2.85, g)], [1, duzM(P(...cm), TH + PI / 2, A.W, g)], [2, duzM(P(...cm), TH + PI, 2.85, g)], [3, duzM(P(...cm), TH - PI / 2, A.W, g)]]) {
        const yy = (q, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = PI - t0 - ((PI - 2 * t0) * i) / n; return [q * Math.cos(t), hc + q * Math.sin(t)]; }), d0 = -0.04, L = [[-yh, A.UST - 0.05], [yh, A.UST - 0.05], ...yy(Rk).reverse()], nis = [-1, 1].map((s) => [[s * 1.08 - 0.27, 3.98], [s * 1.08 + 0.27, 3.98], ...yarim(0.27, 0.24, 4.42, s * 1.08).reverse()]);
        pano("feBoya", M, L, d0, R.boya[1], undefined, nis); pano("feBoya", M, L, d0 - 0.32, kar(R.boya[1], 0.9)); for (const q of nis) { yan("feBoya", M, [...q, q[0]], d0, d0 - 0.07, kar(R.boya[0], 0.8)); pano("feBoya", M, q, d0 - 0.07, R.boya[3]); profil(Y("Boya"), M, [q[1], ...q.slice(2), q[0]], [[0, 0, 1], [0, d0 + 0.035, 1.03], [-0.07, d0 + 0.035, 1.03], [-0.08, d0, 0.75]], R.boya[2]); }
        yan("feBoya", M, yy(Rk), d0 + 0.05, d0 - 0.36, R.kub); profil(Y("Boya"), M, yy(Rk), [[-0.09, d0, 0.7], [-0.07, d0 + 0.05, 0.95], [-0.02, d0 + 0.055, 1.05], [0.012, d0 + 0.05, 1]], R.boya[2]);
        const nd = 18; for (let i = 0; i < nd; i++) { const f = (x) => PI - t0 - ((PI - 2 * t0) * (i + x)) / nd, p = (x, q, d) => M(q * Math.cos(f(x)), hc + q * Math.sin(f(x)), d), a = p(0.02, Rk, d0 + 0.12), b = p(0.98, Rk, d0 + 0.12), c = p(0.5, Rk + 0.17, d0 + 0.03), a1 = p(0.02, Rk, d0 - 0.2), b1 = p(0.98, Rk, d0 - 0.2), e = p(0.5, Rk + 0.17, d0 - 0.12), uv = [0, 0, 0.08, 0, 0.08, 0.05, 0, 0.05]; const cc = R.boya[(i + k) & 3]; Y("Boya").dort(a, b, c, c, uv, cc); Y("Boya").dort(b, b1, e, c, uv, kar(cc, 0.95)); Y("Boya").dort(a1, a, c, e, uv, kar(cc, 0.95)); Y("Boya").dort(b1, a1, e, e, uv, cc); Y("Boya").dort(p(0.02, Rk, d0), p(0.98, Rk, d0), b, a, uv, kar(cc, 0.55)); }
      }
    },
    cukur() {
      // çukuru tutan duvarlar: batıda mermer harpuştalı, doğuda yüksek; kuzeyde basamaklar, mum tekneleri
      const dv = (a0, a1, b0, b1, H, us = "feMermer", c = R.alt) => { const m = P((a0 + a1) / 2, (b0 + b1) / 2); S.kutu("feBoya", m, e0, g - 0.4, a1 - a0, b1 - b0, H + 0.4, c, 0.86); S.kutu(us, m, e0, g + H, a1 - a0 + 0.07, b1 - b0 + 0.07, 0.05, us === "feMermer" ? renk("#cfc8c0") : renk("#8f9a90"), 0.9); };
      dv(-5.0, DU.w0, DU.g0 - 0.4, 7.4, 1.1); dv(-4.4, -A.W, DU.g0 - 0.42, DU.g0, 1.1); dv(DU.e0 - 0.08, 3.4, 4.1, 5.6, 2.42, "feBeton"); dv(DU.e0 - 0.08, 3.4, 5.6, 8.4, 2.62, "feBeton");
      dv(0.82, 2.82, 4.95, 7.45, 0.95, "feBeton"); dv(-2.3, -0.82, 4.95, 7.45, 0.95); dv(-4.4, -2.3, 4.95, 5.7, 0.95); dv(-4.4, -2.3, 6.9, 7.45, 0.95); S.b("feToprak").duz(Q(-4.4, -2.3, 5.7, 6.9), null, g + 0.72, renk("#5d4a38"));
      const n = 6, dh = A.YER / n; for (let i = 0; i < n; i++) S.kutu("feMermer", P(0, 5.62 + i * 0.29 + 0.6), e0, g - 0.3, 1.64, 1.2 + 0.0, dh * (i + 1) + 0.3, renk(i % 2 ? "#c6c0ba" : "#cdc7c0"), 0.8);
      S.b("feZemin").duz(Q(-2.3, 2.9, 7.36, 8.6), null, g + A.YER + 0.012, B, 1.6);
      // saksı ve mum tekneleri
      S.torna("fePlastik", P(-1.35, 5.45), [[0.11, g + 1.0], [0.15, g + 1.24], [0.13, g + 1.25], [0.12, g + 1.2]], 14, renk("#2f5fae")); for (let i = 0; i < 12; i++) ot(Y("Duz"), [...P(-1.35 + (r() - 0.5) * 0.15, 5.45 + (r() - 0.5) * 0.15), g + 1.2], 0.2 + r() * 0.12, r, [renk("#4c7a34"), renk("#6a9445")], 4);
      for (const [a, b] of [[1.36, 5.75], [2.26, 5.75]]) { S.kutu("feDemir", P(a, b), e0, g + 1.0, 0.84, 1.1, 0.05, renk("#2e2620")); S.kutu("feToprak", P(a, b), e0, g + 1.0, 0.78, 1.04, 0.058, a > 2 ? renk("#7b6b58") : renk("#b4a596")); }
      for (let i = 0; i < 90; i++) { const p = P(1.36 + (r() - 0.5) * 0.7, 5.75 + (r() - 0.5) * 0.95); S.kutu("fePlastik", p, [Math.cos(i), Math.sin(i)], g + 1.055, 0.02 + r() * 0.05, 0.02 + r() * 0.03, 0.012, [renk("#e4ddd6"), renk("#c98f98"), renk("#d9cfc4")][i % 3]); }
      for (let i = 0; i < 9; i++) { const p = P(1.2 + r() * 0.42, 5.35 + r() * 0.8), h = 0.1 + r() * 0.13; S.torna("fePlastik", p, [[0.013, g + 1.05], [0.013, g + 1.05 + h], [0.002, g + 1.055 + h]], 8, renk("#2438b8")); S.torna("feAlev", p, [[0.002, g + 1.06 + h], [0.008, g + 1.075 + h], [0.001, g + 1.105 + h]], 6, renk("#ffd48a")); }
    },
    cevre() {
      // batıdaki yüksek bahçe, alçak iç duvar ve sokak parmaklığı
      const z = g + A.YER, kt = (a0, a1, b0, b1, h, H, ad, c) => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), e0, h, a1 - a0, b1 - b0, H, c, 0.88); kt(-6.3, -6.05, -4.6, 8, z - 0.3, 0.65, "feBoya", R.alt); kt(-6.36, -5.99, -4.6, 8, z + 0.35, 0.05, "feBeton", renk("#c9c6bd")); S.b("feToprak").duz(Q(-9.4, -6.3, -4.6, 8), null, z + 0.28, renk("#6d5842"));
      kt(-9.65, -9.4, -5, 9, z - 0.6, 1.2, "feBoya", R.boya[1]); for (let b = -5; b <= 9; b += 2.8) kt(-9.7, -9.35, b - 0.18, b + 0.18, z + 0.6, 1.25, "feBoya", R.boya[2]); for (let b = -5; b < 8.9; b += 0.16) cubuk(S, "feDemir", W(-9.52, b, A.YER + 0.6), W(-9.52, b, A.YER + 1.65), 0.009, renk("#d6d6d2"), 4); for (const h of [0.68, 1.6]) cubuk(S, "feDemir", W(-9.52, -5, A.YER + h), W(-9.52, 9, A.YER + h), 0.014, renk("#d6d6d2"), 5);
      const K = ["#4f7a34", "#6b9040", "#3f6a2e"].map((v) => renk(v)); for (let i = 0; i < (cep ? 40 : 110); i++) { const p = P(-9.2 + r() * 2.8, -4.4 + r() * 12); ot(Y("Duz"), [...p, z + 0.28], 0.14 + r() * 0.3, r, K, 5); }
      // revak kemerine giren asma dalları
      const dl = (L, q) => { for (let i = 1; i < L.length; i++) cubuk(S, "feToprak", W(...L[i - 1]), W(...L[i]), q, renk("#5f5142"), 6); }; dl([[-6.9, 2.6, 1.2], [-6.5, 2.7, 2.2], [-5.4, 2.6, 2.75], [-4.1, 2.75, 2.5], [-2.8, 2.7, 2.36], [-1.2, 2.85, 2.34]], 0.032); dl([[-6.6, 2.65, 2.0], [-5.2, 3.2, 2.5], [-3.4, 3.25, 2.42], [-1.7, 3.3, 2.32]], 0.024);
    },
    cami() {
      // Demirkapı Camii'nin yalnız türbeye bakan kanadı: mavi ve beyaz sıvalı duvar, baklava kafesli kemerli pencereler (fotoğrafta görülen kadarı), arkada yivli minare gövdesi
      const x0 = 5.1, H = 6.2, M = duzM(P(x0, 0), TH - PI / 2, 0, g), b0 = -3.4, b1 = 12, z = 0, mv = renk("#7f97b4"), by = renk("#d3d6da"), pw = 0.62; const L = [-11, -8.6, -6.2, -3.8, -1.4, 1].map((u) => [u, 1.75, 1.75]); // u = -b
      const kp = L.map(([u, h, b]) => [[u - pw, h], [u + pw, h], [u + pw, h + b - 0.42], [u + pw * 0.62, h + b], [u - pw * 0.62, h + b], [u - pw, h + b - 0.42]]); pano("feBeyaz", M, dort4(-b1, -b0, 0, H), z, mv, undefined, kp); for (const p of kp) { yan("feBeyaz", M, [...p, p[0]], 0, -0.3, by); pano("feCam", M, p, -0.28); pano("feKafes", M, p, -0.08, B, (u, h) => [u / 0.9, h / 0.9]); profil(Y("Beyaz"), M, [...p, p[0]].reverse(), [[0, 0, 0.8], [0, 0.03, 1], [0.09, 0.03, 1], [0.09, 0, 0.7]], renk("#4d463f")); }
      for (const u of [-12, -9.8, -7.4, -5, -2.6, -0.2, 2.2, 3.4]) kutu("feBeyaz", M, u, 0, 0.42, H, -0.02, 0.24, by); kutu("feBeyaz", M, -(b0 + b1) / 2, H, b1 - b0 + 0.6, 0.35, -9, 0.4, by); const K = Q(x0, x0 + 15, b0, b1); o.dolu.push(K); S.duvar("feBeyaz", [K[1], K[2], K[3]], g, g + H, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "feBeyaz", r: by }); S.duvar("feBeyaz", [K[0], K[1]], g, g + H, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "feBeyaz", r: by }); const mm = P(x0 + 7.5, (b0 + b1) / 2); S.b("feBeton").duz(K, null, g + H + 0.36, renk("#a9aaa8")); S.kademe("feBeyaz", mm, [[4.4, g + H + 0.3], [4.4, g + H + 1.5]], 24, by); S.kubbe(mm, g + H + 1.5, 4.3);
      const q = P(x0 + 2.2, -4.9), N = 16, gv = (y0, y1, q0, q1) => ag(Y("Beyaz"), (i, j) => { const f = (i / (N * 4)) * 2 * PI, k = [1, 0.93, 0.9, 0.93][i % 4], rr = (j ? q1 : q0) * k; return [q[0] + rr * Math.cos(f), q[1] + rr * Math.sin(f), g + (j ? y1 : y0)]; }, N * 4, 1, renk("#d9d6d3")); S.kutu("feBeyaz", q, e0, g, 2.6, 2.6, 7, by); S.torna("feBeyaz", q, [[1.5, g + 7], [1.05, g + 8.2]], 16, by); gv(8.2, 19, 1.05, 1.0); S.torna("feBeyaz", q, [[1.0, g + 18.8], [1.15, g + 19.2], [1.7, g + 20], [1.75, g + 20.1], [1.75, g + 21.1], [1.65, g + 21.1], [1.65, g + 20.15], [0.9, g + 20.15]], 24, by); gv(20.1, 23.6, 0.85, 0.85); S.torna("kursun", q, [[1.02, g + 23.6], [0.98, g + 23.75], [0.03, g + 27.6]], 20); S.alem?.(q, g + 27.5, 0.7);
    }
  };
  // Kıvrımlı taş konsol
  function konsol(M, x, h, b) { // iki kabarık yivli kıvrımlı konsol: altta üç boğumlu rulo, yanda sarmal
    const zt = (t) => 0.105 + 0.03 * t + 0.1 * yum(0.25, 0.86, t) - 0.07 * yum(0.9, 1, t) ** 2, w = (t) => 0.092 + 0.022 * t;
    ag(Y("Golge"), (i, j) => { const s = i / 12, t = 0.12 + (0.88 * j) / 16, l = Math.abs(Math.sin(s * 2 * PI)), kn = i === 0 || i === 12 ? 1 : 0; return M(x - w(t) + 2 * w(t) * s, h + b * t, zt(t) + 0.02 * l + (kn || i === 6 ? 0.004 : 0)); }, 12, 16, (i, j) => kar(R.boya[2], i === 0 || i === 6 || i === 12 ? 0.86 : 1.02), (i, j) => [i * 0.01, j * 0.02]);
    for (const s of [-1, 1]) { const L = [[0, 0], ...Array.from({ length: 13 }, (_, j) => [zt(0.12 + (0.88 * j) / 12), h + b * (0.12 + (0.88 * j) / 12)]), [0, h + b]]; for (let j = 1; j < 13; j++) { const p = L[j], q = L[j + 1], u0 = x + s * w((p[1] - h) / b), u1 = x + s * w((q[1] - h) / b), v = [M(u0, p[1], -0.01), M(u0, p[1], p[0]), M(u1, q[1], q[0]), M(u1, q[1], -0.01)]; Y("Golge").dort(...(s > 0 ? [v[1], v[0], v[3], v[2]] : v), [0.03, 0, 0, 0, 0, 0.02, 0.03, 0.02], kar(R.boya[0], 0.84)); }
      let on = null; for (let i = 0; i <= 16; i++) { const t = 1.2 + i * 0.5, e = 0.05 * (1 - i / 19), p = M(x + s * (w(0.85) + 0.004), h + b * 0.83 + e * Math.sin(t), 0.12 + e * Math.cos(t)); if (on) cubuk(S, "feGolge", on, p, 0.009, R.boya[2], 5); on = p; } }
    ag(Y("Golge"), (i, j) => { const s = i / 18, f = (j / 10) * 2 * PI, q = i === 0 || i === 18 ? 0.004 : 0.028 + 0.012 * Math.abs(Math.sin(s * 3 * PI)); return M(x - 0.118 + 0.236 * Math.min(1, Math.max(0, s)), h + 0.04 + q * Math.sin(f), 0.115 + q * Math.cos(f)); }, 18, 10, (i) => kar(R.boya[2], i % 6 ? 1 : 0.85)); }
  // Akantus başlıklı yassı ayak: uçları öne kıvrılan yivli yapraklar, üstünde kollu kıvrımlar
  function baslik(M, x, h, b) { ag(Y("Golge"), (i, j) => { const t = j / 6, w = 0.155 + 0.04 * t * t; return M(x - w + (w * i) / 2, h + b * t, i === 0 || i === 4 ? 0 : 0.09 + 0.04 * t * t); }, 4, 6, kar(R.boya[1], 0.9));
    const yp = (u, h0, w, H, zz) => ag(Y("Golge"), (i, j) => { const s = i / 10 - 0.5, t = j / 14, gv = Math.min(1, t / 0.72), k = Math.max(0, (t - 0.72) / 0.28), f = k * 3.3, e = w * (0.72 + 0.4 * Math.sin(gv * 2.4)) * (1 - 0.35 * k * k), rb = Math.abs(Math.cos(s * PI * 5)); return M(u + 2 * s * e, h0 + H * gv + 0.034 * Math.sin(f) - 0.006 * (1 - 4 * s * s) * k, zz + 0.012 * rb * (1 - 0.5 * k) + 0.02 * Math.cos(s * PI) + 0.026 * gv ** 3 + 0.036 * (1 - Math.cos(f)) * 0.8); }, 10, 14, (i, j) => kar(R.boya[2], (i % 2 ? 1.04 : 0.86) * (j > 10 ? 1.05 : 0.97)), (i, j) => [i * 0.008, j * 0.01]);
    for (const u of [-0.12, 0, 0.12]) yp(x + u, h, 0.055, b * 0.42, 0.095); for (const u of [-0.065, 0.065]) yp(x + u, h + b * 0.2, 0.055, b * 0.48, 0.085);
    for (const s of [-1, 1]) for (const [x0, y0, R0, ks] of [[0.135, 0.8, 0.052, 1], [0.052, 0.79, 0.036, -1]]) { let on = null; for (let i = 0; i <= 14; i++) { const t = i * 0.55 + (ks > 0 ? 0 : PI), q = R0 * (1 - i / 17), p = [x + s * (x0 + q * Math.cos(t)), h + b * y0 + q * Math.sin(t)], z = 0.15 + 0.03 * (i / 14); if (on) cubuk(S, "feGolge", M(on[0], on[1], on[2]), M(...p, z), 0.015 * (1 - i / 34), R.boya[2], 5); on = [...p, z]; } const a = [[0.02, 0.5], [0.05, 0.64], [x0, y0 + R0 / b]]; for (let i = 1; i < 3; i++) cubuk(S, "feGolge", M(x + s * a[i - 1][0], h + b * a[i - 1][1], 0.13), M(x + s * a[i][0], h + b * a[i][1], 0.155), 0.015, R.boya[1], 5); }
    kutu("feGolge", M, x, h + b * 0.93, 0.42, 0.03, 0, 0.15, R.boya[1]); kutu("feGolge", M, x, h + b * 0.93 + 0.03, 0.46, 0.035, 0, 0.18, R.boya[2]); }
  // Yan bahçedeki sararmaya yüz tutmuş ağaç ve yere düşen yapraklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 609); agacKoy(S, [["cinar", P(-7.4, 3.4), 0.42, "badem"]]); A2.yaprak(P, 150, (q) => [-4.6 + q() * 9.4, 7.4 + q() * 6], ["#b08a34", "#a08452"], { boy: 0.05 }); }; }
  return o;
}
