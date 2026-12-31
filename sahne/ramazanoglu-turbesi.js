// RAMAZANOĞLU TÜRBESİ (Adana, Seyhan): Ulu Cami'nin güneydoğu köşesindeki türbe ile hemen güneyindeki altıgen küçük türbe.
// Cami, çinili türbe ve içi sitede bulunan ramazanoglu.js modelinden alınır (o dosyaya dokunulmaz); haritadaki duvar çizgisine oturması için bütünüyle kaydırılır. Altıgen türbe bu kaydın birinci fotoğrafına göre baştan çizildi.
// Altıgen türbenin yalnız iki yüzü fotoğrafta görünür; öteki dört yüz parmaklıklı yüz gibi sade çizildi. Onun içinin fotoğrafı yoktur, içi çizilmedi.
// Yerel eksen (altıgen): (0,0) ortası, u kapıya bakana göre sağa (kuzey), d dışa (doğu), h taş setin üstünden metre.
import { haliMavi } from "./ramazanoglu-doku.js";
import { icIsik } from "./bulut-k-isik.js";
import { rasgele, doku } from "./dokular.js";
import { ramazanoglu } from "./ramazanoglu.js";
import { rhCanli } from "./ramazanoglu-ic.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { kufekiT, kufekiM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN, sivri } from "./bulut-k-almasik.js";
import { molozTakim } from "./bulut-k-moloz.js";
import { budanmis } from "./bulut-a-cevre.js";

const DX = -6.2, DY = 8, AP = 2.7, HK = 4.95, HU = 6.38, PR = 5.25, PH = 0.52;
const R = { tas: T_(["#e3d3b4", "#d9c8a6", "#ebdcc0", "#cfbd9b", "#dfceae", "#e7d7b9"]), harc: T_(["#a8967a"])[0], ust: T_(["#ead9b6", "#e2d0ab", "#f0e1c2"]), mer: T_(["#e2d6c4", "#d5c7b3", "#e9dece", "#cdbfab"]), set: T_(["#cdbda2", "#c0af94", "#d6c7ad", "#b5a488"]), dem: T_(["#2a2c2e"])[0], kap: T_(["#1f2123", "#292b2d"]), koyu: T_(["#121314"])[0], ak: T_(["#dedcd6"])[0], kur: T_(["#6f7577", "#777d7f"]), yer: T_(["#9a8f86", "#8d827a", "#a69b91"]) };
// Fotoğrafta sandukaların çevresi mavi halı kaplı
const mavi = () => soMalzeme("icRhm", false, 1543, () => ({ icRhHali: Mt({ map: doku(haliMavi(), { tam: true }), roughness: 1 }) }));
const malz = (cep) => soMalzeme("rzt", cep, 1541, (Y) => ({ rztTas: kufekiM(doku(Y(kufekiT(1542, 3)), { tam: true })), rztDemir: Mt({ roughness: 0.55, metalness: 0.4 }) }));

export function ramazanogluTurbesi(S) {
  const p = ramazanoglu(S), cep = !!S.cep, r = rasgele(1543), k2 = ([x, y]) => [x + DX, y + DY], k3 = ([x, y, h]) => [x + DX, y + DY, h], g = S.ham(0, 0) + PH + 0.04, M = cepheM([0, 0], 90, g), ters = M.ters, Q = M.q, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, PP = (a, b, h) => k3(p.P(a, b, h));
  const kose = (k, q) => { const f = (PI * (-30 - 60 * k)) / 180; return [q * Math.sin(f), q * Math.cos(f)]; }, RK = AP / Math.cos(PI / 6);
  const o = {
    ...p, W: (...a) => k3(p.W ? p.W(...a) : p.P(...a)), T: (...a) => k2(p.T(...a)), C: k2(p.C), icMerkez: k2(p.icMerkez), merkez: [0.3, 5], hedefKay: [0, -2.2], yari: 9, on: yonV(128), tepe: 9, alttan: 1, vakit: "sabah", insanOto: 0, yama: { m: k2(p.yama.m), y: p.yama.y },
    dolu: [...p.dolu.map((d) => d.map(k2)), Array.from({ length: 6 }, (_, k) => Q(...kose(k, PR)))], alan: p.alan.map(([a, d]) => [a, d.map(k2)]).concat([["kaldirimZ", [[-9, -9], [12, -9], [12, 5], [-9, 5]]]]), agac: p.agac.map(([a, x, y, b]) => [a, ...k2([x, y]), b]).filter((a) => !(a[1] > -6 && a[2] < 5 && a[2] > -10)), yuru: [13, 13, 9.5, 24], yayDar: [-5, 4],
    serbest: (x, y) => { if (Math.hypot(x, y) < 4.9) return false; if (Math.hypot(x, y) < 9 && y < 5) return undefined; return p.serbest(x - DX, y - DY); }, sil: (b) => Math.hypot(...b.m) < 4 || p.sil({ ...b, m: [b.m[0] - DX, b.m[1] - DY] }),
    icMalzeme: () => ({ ...p.icMalzeme(), ...mavi(), ...malz(cep) }), icCanli: (K, sahne) => { const n = K.children.length, m = PP(0, 0); return icIsik(rhCanli({ g: p.g, P: PP, ab: (x, y) => p.ab(x - DX, y - DY) }, S, K, sahne), K, n, { ...p.icMalzeme(), ...mavi() }, { cam: ["icRhGun"], orta: [m[0], p.g + 2, -m[1]], guc: 11, renk: "#e9ecee", noktaRenk: "#ece6de", spot: 0.25, nokta: 0.3, ortam: 0.6, ton: { icRhYazi: [1.8, 1.8, 1.8], icRhUc: [1.6, 1.6, 1.6], icRhAltigen: [0.66, 0.74, 0.76], icRhHatayi: [0.86, 0.88, 0.95], icRhSu: [0.75, 0.8, 0.85], icRhTas: [0.92, 0.9, 0.95] } }); }
  };
  Object.defineProperty(o, "icKat", { get: () => p.icKat, configurable: true, enumerable: true });
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(k ? 132 : 126), e: 0.07, d: k ? 18.5 : 15.5 }; }; o.bakisSec();
  o.ziyaret = () => { const Z = p.ziyaret().map((d) => ({ ...d, yol: d.yol.map(k3), bak: k3(d.bak) })); return [
    { yol: [Wp(-8, 13, 2.4), Wp(-4.5, 12, 2.0)], bak: M(4.5, 3.2, 0), ad: "Ramazanoğlu Türbesi", yazi: "Sağdaki kubbeli türbe, Adana Ulu Camii’nin güneydoğu köşesine bitişiktir. Kaynağa göre türbeyi Ramazanoğlu Pîrî Paşa yaptırmıştır; içinde Halil Bey ile torunları Mehmed Bey ve Mustafa Bey yatar. Öndeki altıgen yapı ayrı, küçük bir türbedir." },
    { yol: [Wp(-4.5, 12, 1.6), Wp(-4.2, 8.6, 1.25)], bak: M(-0.2, 2.9, 1.2), ad: "Altıgen türbe", yazi: "Taş setin üstündeki altıgen türbenin geniş kemerleri demir parmaklıkla kapatılmıştır; kapı doğu yüzündedir. Burada kimin yattığı kaynaklarımızda yazmıyor. İçinin fotoğrafı bulunamadı; görünmeyen yüzleri de öbür yüzlere bakılarak yaklaşık çizildi." },
    Z[1], Z[3], Z[4],
    { ...Z[5], yazi: "Soldan sağa Mustafa Bey, Mehmed Bey ve Halil Bey yatar. Halil Bey caminin yapımını başlatan kişidir; öteki ikisi oğlu Pîrî Paşa’nın çocuklarıdır. Üç sanduka da çinilerle kaplıdır. Burada bir Fâtiha okunur." },
    { ...Z[6], yazi: "Duvarları beyaz zemin üstünde küçük mavi çiçekli çiniler kaplar. Kaynağa göre bu çiniler 18. yüzyılda İstanbul’da, Tekfur Sarayı atölyesinde yapılmıştır." }
  ]; };
  o.insan = () => p.insan().map(([x, y, h, q, ...e]) => [x + DX, y + DY, h, Array.isArray(q) ? k2(q) : q, ...e]);
  const T = takim(S, "rzt", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar, izgara } = T, X = molozTakim(S, T, { on: "rzt" }), Z = mezarTakim(S, "rzt", M, { r }), { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.harc }), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], sec = X.sec;
  const leke = (N) => (s, h) => kar(sec(R.tas), (0.93 + 0.07 * Math.min(1, h / 0.8)) * (h > 4.4 ? 0.86 : 1) * (0.97 + r() * 0.06));
  const kapak = (ad, P, h, c) => pano(ad, (s, t, k = 0) => M(s, h + k, -t), P.map(([u, d]) => [u, -d]).reverse(), 0, c);
  function altigen() {
    const w = 1.04, hs = 3.36, q = 0.88, K = Array.from({ length: 6 }, (_, k) => kose(k, RK));
    for (let k = 0; k < 6; k++) { // k=5: kapılı doğu yüzü (dışarıdan bakana göre soldan sağa)
      const N = yuzN(M, K[(k + 1) % 6], K[k]), m = N.l / 2, kapi = k === 5 || Math.abs(N(m, 0)[1] - M(0, 0, AP)[1]) + Math.abs(N(m, 0)[0] - M(0, 0, AP)[0]) < 0.1, E = (e) => sivri(m, hs, w, q, e), P = (e, h0 = 0.12) => [[m - w - e, h0], [m + w + e, h0], ...Array.from({ length: 23 }, (_, i) => E(e).nok(1 - i / 22))], D = P(0);
      X.kesme(N, { P: dg(0, N.l, 0, HK), delik: [D], sira: [0.36, 0.33, 0.38], harc: R.harc, en: [0.5, 1.0], renk: leke(N), ara: 0.003 }); yanlar("rztTas", N, [...D, D[0]].reverse(), 0, -0.5, R.tas[3]);
      // Kemer halkası: iki silme
      const a = E(0.0), b = E(0.17), c = E(0.22), n = 26; for (let i = 0; i < n; i++) { const f = i / n, f1 = (i + 1) / n; for (const [A, B, z] of [[a, b, 0.045], [b, c, 0.07]]) Y("Tas").dort(N(...A.nok(f1), z), N(...A.nok(f), z), N(...B.nok(f), z), N(...B.nok(f1), z), [0, f * 3, 0.2, f * 3, 0.2, f1 * 3, 0, f1 * 3], kar(R.tas[(i >> 1) % 6], z > 0.05 ? 0.78 : 1.04)); } yanlar("rztTas", N, Array.from({ length: n + 1 }, (_, i) => c.nok(i / n)), 0, 0.07, kar(R.tas[3], 0.85)); yanlar("rztTas", N, Array.from({ length: n + 1 }, (_, i) => a.nok(1 - i / n)), 0.045, 0, R.tas[3]); { const [x, y] = E(0.13).nok(0.5); void x; Z.sil; for (const [z, e] of [[0.09, 0.075], [0.12, 0.045]]) pano("rztTas", N, Array.from({ length: 14 }, (_, i) => [m + e * Math.cos((i / 14) * 2 * PI), y + e * Math.sin((i / 14) * 2 * PI)]), z, R.tas[2]); }
      // Üzengi taşları, köşe ayakları ve kaideler
      for (const s of [-1, 1]) { const x0 = m + s * w, x1 = m + s * (w + 0.2), i0 = Math.min(x0 - s * 0.06, x1), i1 = Math.max(x0 - s * 0.06, x1); bx("Tas", N, i0, i1, hs - 0.24, hs, -0.3, 0.08, R.tas[1]); bx("Tas", N, i0 + 0.02, i1 - 0.02, hs - 0.32, hs - 0.24, -0.25, 0.05, R.tas[3]); const e0 = s < 0 ? 0 : N.l - 0.24, e1 = s < 0 ? 0.24 : N.l; bx("Tas", N, e0, e1, 0.45, HK - 0.05, -0.05, 0.05, kar(R.tas[0], 1.02)); bx("Tas", N, s < 0 ? -0.06 : m + w - 0.02, s < 0 ? m - w + 0.02 : N.l + 0.06, 0, 0.14, -0.4, 0.12, R.tas[1]); bx("Tas", N, s < 0 ? -0.02 : m + w - 0.02, s < 0 ? m - w + 0.02 : N.l + 0.02, 0.14, 0.45, -0.3, 0.07, R.tas[0]); }
      bx("Tas", N, m - w, m + w, -0.05, 0.13, -0.5, kapi ? 0.12 : 0.05, R.tas[3]);
      // Saçak silmesi ve üstteki düz kuşak
      for (const [h0, h1, z] of [[HK - 0.1, HK, 0.07], [HK, HK + 0.07, 0.13], [HK + 0.07, HK + 0.14, 0.18]]) bx("Tas", N, -z * 0.58, N.l + z * 0.58, h0, h1, -0.1, z, kar(R.tas[3], 0.86)); X.kesme((s, h, z = 0) => N(s, h, z + 0.05), { P: dg(-0.03, N.l + 0.03, HK + 0.14, HU), sira: [0.42], harc: kar(R.harc, 1.15), en: [0.7, 1.4], renk: (s, h) => kar(sec(R.ust), h < HK + 0.45 ? 0.9 : 1), ara: 0.002 }); bx("Tas", N, -0.07, N.l + 0.07, HU - 0.13, HU, -0.1, 0.12, R.ust[0]); bx("Kursun", N, -0.12, N.l + 0.12, HU, HU + 0.05, -0.3, 0.2, kar(R.kur[0], 0.6));
      if (!kapi) { // Demir kafes
        pano("rztDuz", N, P(0.0), -0.46, R.koyu); const t = cep ? 0.16 : 0.062; izgara(N, m - w, m + w, 0.14, hs + q, -0.36, { a: t, b: t, q: 0.008, c: R.dem, ust: undefined }); for (const x of [-0.94, -0.47, 0, 0.47, 0.94]) bx("Demir", N, m + x * w - 0.02, m + x * w + 0.02, 0.13, hs + 0.1, -0.36, -0.31, R.kap[1]); for (const h of [0.14, 1.2, 2.25, hs - 0.02, hs + 0.1]) bx("Demir", N, m - w, m + w, h, h + 0.04, -0.36, -0.31, R.kap[1]); }
      else { // Mermer kapı duvarı, taçlı alınlık, demir kapı
        const z = -0.24, kw = 0.5, h0 = 0.2, dy = 2.36, KD = [[m - 0.08 - kw, h0], [m - 0.08 + kw, h0], ...Array.from({ length: 11 }, (_, i) => { const x = 1 - i / 5; return [m - 0.08 + kw * x, dy - 0.0 + 0.16 * Math.sqrt(1 - x * x * 0.98) - 0.02]; })], tac = [[m + 0.66, 3.1], [m + 0.62, 3.2], [m + 0.54, 3.22], [m + 0.5, 3.15], [m + 0.42, 3.14], [m + 0.38, 3.3], [m + 0.24, 3.46], [m + 0.1, 3.52], [m - 0.04, 3.62], [m - 0.18, 3.52], [m - 0.32, 3.46], [m - 0.46, 3.3], [m - 0.5, 3.14], [m - 0.58, 3.15], [m - 0.62, 3.22], [m - 0.7, 3.2], [m - 0.74, 3.1]], PD = [[m - w, 0.13], [m + w, 0.13], [m + w, 3.1], ...tac, [m - w, 3.1]]; pano("rztTas", N, PD, z, R.mer[0], (s, h) => [s * 0.3, h * 0.12], [KD]); yanlar("rztTas", N, [[m + w, 3.1], ...tac, [m - w, 3.1]], z - 0.12, z, R.mer[1]); yanlar("rztTas", N, [...KD, KD[0]].reverse(), z, z - 0.18, R.mer[3]);
        for (const [a, b, y0, y1, c] of [[-w, -0.72, 0.14, 2.1, 1], [0.56, w, 0.14, 2.2, 2], [-w, -0.62, 2.12, 3.08, 3], [0.5, w, 2.22, 3.08, 0]]) pano("rztTas", N, dg(m + a + 0.01, m + b - 0.01, y0, y1), z + 0.006, R.mer[c], (s, h) => [s * 0.45 + c, h * 0.1]); // damarlı levhalar
        for (const s of [-1, 1]) bx("Tas", N, m - 0.08 + s * (kw + 0.07) - 0.07, m - 0.08 + s * (kw + 0.07) + 0.07, 0.14, dy, z, z + 0.05, R.mer[2]); for (let i = 0; i < 12; i++) { const f = (t) => { const x = -1 + (2 * t) / 12; return [m - 0.08 + (kw + 0.16) * x, dy + 0.02 + 0.2 * Math.sqrt(Math.max(0, 1 - x * x))]; }, A = f(i), B = f(i + 1); for (const [e, z1] of [[0, 0.05], [0.09, 0.08]]) Y("Tas").dort(N(A[0], A[1] + e, z + z1), N(B[0], B[1] + e, z + z1), N(B[0], B[1] + e + 0.08, z + z1), N(A[0], A[1] + e + 0.08, z + z1), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], R.mer[e ? 2 : 1]); }
        for (const [a, b] of [[-0.62, -0.34], [0.28, 0.5]]) { bx("Tas", N, m + a, m + b, 2.68, 3.04, z, z + 0.012, kar(R.mer[1], 0.82)); pano("rztTas", N, dg(m + a + 0.025, m + b - 0.025, 2.705, 3.015), z + 0.014, R.mer[0]); } bx("Tas", N, m - 0.3, m + 0.24, 2.7, 3.04, z, z + 0.03, R.ak); // boş levha
        pano("rztDuz", N, KD, z - 0.16, R.kap[0]); for (const s of [-1, 1]) { const x = m - 0.08 + s * kw * 0.5; for (const [a, b] of [[0.25, 0.95], [1.0, 1.62], [1.67, 2.34]]) bx("Demir", N, x - 0.225, x + 0.225, a, b, z - 0.16, z - 0.145, R.kap[1]); } bx("Demir", N, m - 0.09, m - 0.07, h0, dy + 0.12, z - 0.16, z - 0.13, R.kap[0]);
        pano("rztDuz", N, P(0), -0.48, R.koyu); const t = cep ? 0.16 : 0.062, G = E(0); for (let x = -w + t; x < w; x += t) { let i = 0; while (i < 60 && G.nok(i / 60)[0] < m + x) i++; cubuk(S, "rztDemir", N(m + x, 3.38, -0.42), N(m + x, Math.max(3.4, G.nok(i / 60)[1]), -0.42), 0.007, R.dem, 3); } izgara(N, m - w, m + w, hs, hs + 0.02, -0.42, { a: 9, b: 0.02, q: 0.012, c: R.dem }); for (let h = hs + t; h < hs + q; h += t) { let i = 0; while (i < 30 && G.nok(i / 60)[1] < h) i++; const e = Math.abs(G.nok(i / 60)[0] - m); cubuk(S, "rztDemir", N(m - e, h, -0.42), N(m + e, h, -0.42), 0.007, R.dem, 3); } }
      // Aydınlatma projektörü
      if (k === 5 || k === 0) bx("Demir", N, m - 0.5, m - 0.22, HK + 0.02, HK + 0.24, 0.2, 0.26, R.kap[1]);
    }
    // Kurşun örtü ve alem
    const V = Array.from({ length: 6 }, (_, k) => kose(k, RK + 0.2)); for (let k = 0; k < 6; k++) { const a = V[(k + 1) % 6], b = V[k], t = M(0, 7.35, 0); Y("Kursun").dort(M(a[0], HU + 0.05, a[1]), M(b[0], HU + 0.05, b[1]), t, t, [0, 0, 1, 0, 0.5, 1, 0.5, 1], R.kur[k % 2]); cubuk(S, "rztKursun", M(b[0], HU + 0.06, b[1]), t, 0.03, R.kur[1], 4); } S.alem([0, 0], g + 7.25, 0.55);
  }
  function set() {
    // Silmeli taş set
    const L = [[PR, 0, -0.14, 0.0], [PR - 0.05, -0.14, -0.22, 0], [PR - 0.13, -0.22, -0.36, 0], [PR - 0.02, -0.36, -0.44, 0], [PR + 0.06, -0.44, -0.75, 0]]; kapak("rztTas", Array.from({ length: 6 }, (_, k) => kose(5 - k, PR - 0.3)), -0.004, R.set[1]); for (let k = 0; k < 6; k++) { const a = (q) => yuzN(M, kose(k + 1, q), kose(k, q)); L.forEach(([q, h1, h0], j) => { const N = a(q); let s = 0; while (s < N.l - 0.01) { let e = 0.8 + r() * 0.7; if (N.l - s - e < 0.4) e = N.l - s; bx("Tas", N, s + 0.003, s + e - 0.003, h0, h1, -0.3, 0, kar(sec(R.set), (j === 2 ? 0.72 : j === 4 ? 0.8 : 0.98) * (0.94 + r() * 0.1))); s += e; } }); // üst döşeme
      const N = a(PR), ic = (AP - PR * Math.cos(PI / 6)), n = 3; for (let i = 0; i < n; i++) { const z0 = (ic * i) / n, z1 = (ic * (i + 1)) / n, f = (z) => -z / Math.sqrt(3); let s = f(z0); const S1 = N.l - f(z0); while (s < S1 - 0.01) { let e = 0.7 + r() * 0.8; if (S1 - s - e < 0.4) e = S1 - s; const c0 = (x, z) => Math.max(f(z), Math.min(N.l - f(z), x)); Y("Tas").dort(N(c0(s + 0.004, z0), 0.001, z0), N(c0(s + e - 0.004, z0), 0.001, z0), N(c0(s + e - 0.004, z1), 0.001, z1 + 0.006), N(c0(s + 0.004, z1), 0.001, z1 + 0.006), [s, 0, s + e, 0, s + e, 0.7, s, 0.7].map((v) => v * 0.6 + i), kar(sec(R.set), 0.92 + r() * 0.14)); s += e; } } }
  }
  o.yap = () => {
    // Komşu modelin parçaları ayrı yığınlara çizilir, haritadaki yerine kaydırılıp eklenir; onun sade altıgeni atılır
    const asıl = S.y; S.y = {}; let E; try { p.yap(); } finally { E = S.y; S.y = asıl; }
    for (const [ad, z] of Object.entries(E)) { const h = S.b(ad), b = h.p.length / 3, n = z.p.length / 3, ic = new Uint8Array(n); for (let i = 0; i < n; i++) { const x = z.p[i * 3] + DX, y = z.p[i * 3 + 2] - DY; ic[i] = Math.hypot(x, y) < 4.35; h.p.push(x, z.p[i * 3 + 1], y); } for (const k of ["n", "u", "c"]) for (const v of z[k]) h[k].push(v); for (let i = 0; i < z.i.length; i += 3) if (!(ic[z.i[i]] && ic[z.i[i + 1]] && ic[z.i[i + 2]])) h.i.push(b + z.i[i], b + z.i[i + 1], b + z.i[i + 2]); }
    altigen(); set();
    // Fotoğrafta setin iki yanında görülen yapraksız budanmış ağaçlar
    for (const [f, q, H] of [[62, 10.5, 6.5], [188, 11, 6.8]]) { const c = yonV(f).map((v) => v * q); budanmis(S, (x, y, h) => [x, y, h], [...c, S.h(...c)], { H, q: 0.2, k: 4, ince: 0.58, r, c: T_(["#6b5746"])[0] }); }
  };
  return o;
}
