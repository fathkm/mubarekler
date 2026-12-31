// YEŞİL TÜRBE (Sinop, Sakarya Caddesi): kare planlı, tek kubbeli taş türbe; duvarları kalın kabartma derzli moloz taş, saçağı dişli tuğla sırası, kubbesi sıvalı ve dikişli.
// Dayanak: Commons'taki tek serbest fotoğraf (Dosseman, 2005; güneydoğudan). Kamera 0,5 pikselden küçük hatayla çözüldü: türbe 8,65 m kenarlı, arkadaki cami avlusunun haritadaki köşesine göre yerleştirilince kayıt noktasına 2 m uzakta çıktı.
// Güney ve doğu yüzleri fotoğraftan; batı ve kuzey yüzleri, kubbenin tepesi ve pencerelerin alt sınırları yaklaşık. Kapı ve içerisi fotoğrafta yok, çizilmedi.
// Yerel eksen: (0,0) güneydoğu köşesi, u doğuya, d güneye (caddeye), h kaldırımdan metre; yapı eksi u ve eksi d yönünde.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim, dikis } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { cevre as cevre30, komsu as komsu30 } from "./bulut-c-cevre.js";

const AZ = 170, O0 = [4.93, -1.26], L = 8.65, HD = 3.74, HS = 4.04, HT = 4.18, RK = 3.8, DK = 3.75, U0 = -15, U1 = 15, DY = 8.8;
const R = { tas: T_(["#6b6760", "#76716a", "#5f5b55", "#7d786f", "#6e6960", "#67635d"]), derz: T_(["#7e7b73", "#76736b", "#86827a"]), sove: T_(["#79756d", "#706c64", "#817c73"]), kara: T_(["#35322d"])[0], dis: T_(["#a39c8c"])[0], sac: T_(["#5f5c52"])[0], kub: T_(["#5b5b56"])[0], yesil: T_(["#24574b"])[0], dem: T_(["#39483f"])[0], cam: T_(["#15181a"])[0], bet: T_(["#a3a4a2", "#9b9c9a", "#abacaa"]), kork: T_(["#a9adb0"])[0], tug: T_(["#8d6a62", "#95736a", "#84625a", "#9b7a71"]), yol: T_(["#6f5a58", "#7a6462", "#665250", "#746062"]), har: T_(["#6d5d57"])[0], bor: T_(["#8f5648", "#9b6152", "#84503f"]), top: T_(["#6a5c48"])[0], ot: T_(["#4f6a34", "#5f7a3e", "#435b2c", "#6c8446"]) };
const malz = (cep) => soMalzeme("yts", cep, 3501, (Y) => ({ ytsTas: kufekiM(doku(Y(kufekiT(3503, 3)), { tam: true })), ytsKub: kufekiM(doku(Y(kufekiT(3504, 1)), { tam: true })), ytsDemir: Mt({ roughness: 0.55, metalness: 0.3 }), ytsOt: Mt({ roughness: 0.95, side: 2 }) }));

export function yesilTurbeSinop(S) {
  const cep = !!S.cep, r = rasgele(3505), g = S.ham(2, -8) + 0.06, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(-L / 2, -L / 2), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1];
  const yapi = (u, d, e = 0) => u > -L - e && u < e && d < e && d > -L - e, doseme = (u, d) => u > U0 && u < U1 && d > -0.1 && d < DY, bahce = (u, d) => u >= 0 && u < 7.4 && d <= 0.1 && d > -L - 1;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 7, on: yonV(AZ - 40), tepe: 8.5, alttan: 1, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: Q(0, 0), y: 32 }, yayDar: [-3, 2],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(-L - 4 - u, u - U1, d - DY, -L - 1 - d, 0); return g - 0.16 + (h - g + 0.16) * kis(e / 6); },
    serbest: (x, y) => (yapi(...ters(x, y), 0.35) ? false : undefined),
    dolu: [[Q(0, 0), Q(0, -L), Q(-L, -L), Q(-L, 0)]], alan: [],
    // Haritadaki komşu binanın köşesi fotoğrafın çekildiği yeri ve doğu yüzünün önünü kapatıyor; bu yüzden çizilmez
    agac: [["cinar", ...Q(5.4, -8.2), 0.55]], sil: (b) => (([u, d]) => u > -25 && u < -9 && d > -13 && d < 4)(ters(b.m[0], b.m[1])) || Math.hypot(b.m[0] - orta[0], b.m[1] - orta[1]) < 4 || Math.hypot(b.m[0] - 15.1, b.m[1] - 2) < 2.5, yuru: [...Q(-14, 7.5), ...Q(-9, 7.5)]
  };
  o.bakisSec = () => { const k = dikMi(); o.yayDar = k ? [0, 2] : [-3, 2]; o.bakis = { u: yonV(AZ - (k ? 56 : 40)), e: 0.03, d: k ? 24.5 : 14 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(6, 6.6, 1.55), Wp(3.4, 5.2, 1.65)], bak: M(-3, 3.2, -1.2), ad: "Yeşil Türbe", yazi: "Yeşil Türbe, Sinop’ta Alâeddin Camii’nin avlusuna komşu, kare planlı ve tek kubbeli bir türbedir. Moloz taş duvarların derzleri kalın kabartma harçla çekilmiştir. Fotoğrafta yalnız caddeye ve doğuya bakan yüzler görünür; öteki yüzler ve kubbenin tepesi yaklaşık çizildi." },
    { yol: [Wp(3.4, 5.2, 1.65), Wp(-2.2, 4.4, 1.65), Wp(-4.7, 3, 1.65)], bak: M(-4.7, 1.5, 0), ad: "Pencere", yazi: "Burada yatan zatın adı ve hayatı hakkında güvenilir bilgi bulunamadı. Kapısı ve içi fotoğrafta görünmediğinden ziyaret pencerenin önünde biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "yts", { r, L: R.tas, dz: R.kara }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.sove, tugla: R.tug, harc: R.kara });
  o.yap = () => { const bos = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 0.15) || doseme(u, d); }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 3) || (d > -5 && d < 30 && u > -10 && u < 24); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y) && !bahce(...ters(x, y))); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !bos(x, y) && !bahce(...ters(x, y))); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); duvarlar(); kubbe(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    komsu30(S, K30, [-22.5, -11.2, -8.8, -0.2], -0.1, 3.9, { yuz: "tas", renk: T_(["#8f887c"])[0], sacak: 0.15 });
    for (const [u, q] of [[-14, 2.3], [-19.6, 2.3]]) S.torna("ytsKub", Q(u, -4.4), [[q + 0.25, g + 3.8], [q + 0.25, g + 4.5], ...Array.from({ length: 9 }, (_, i) => [q * Math.cos(i * 0.196), g + 4.5 + q * 0.92 * Math.sin(i * 0.196)]), [0.001, g + 4.5 + q * 0.93]], cep ? 16 : 32, T_(["#a3a19b"])[0]);
    cevre30(S, K30, { araba: [[-9.6, 5.4, [1, 0]]], sil: (a, b) => a > -26 && a < -8 && b > -12 && b < 9 });
  }
  const K = [[-L, 0], [0, 0], [0, -L], [-L, -L]], yuzler = [0, 1, 2, 3].map((i) => yuzN(M, K[i], K[(i + 1) % 4]));
  // Kabartma derzli moloz duvar: düzensiz altıgen ağın gözleri taş, kenarları kalın harç şerit. X: boş bırakılacak dikdörtgenler [s0,s1,h0,h1]
  function kabartma(N, s0, s1, h0, h1, X, ce = 1) {
    const cw = 0.46 * ce, rh = 0.27 * ce, nu = Math.max(2, Math.round(((s1 - s0) / cw) * 2)), nh = Math.max(2, Math.round((h1 - h0) / rh)), V = [];
    const it = (p) => { for (const [a, b, c, d] of X) if (p[0] > a && p[0] < b && p[1] > c && p[1] < d) { const q = [[p[0] - a, 0, a], [b - p[0], 0, b], [p[1] - c, 1, c], [d - p[1], 1, d]].filter((t) => t[2] > h0 + 0.05 || t[1] === 0).sort((m, n) => m[0] - n[0])[0]; p[q[1]] = q[2]; } return p; };
    for (let j = 0; j <= nh; j++) { V.push([]); for (let i = 0; i <= nu; i++) V[j].push(it([i === 0 ? s0 : i === nu ? s1 : s0 + ((i + (r() - 0.5) * 1.25) * (s1 - s0)) / nu, j === 0 ? h0 : j === nh ? h1 : h0 + ((j + ((i + j) % 2 ? -0.17 : 0.17) + (r() - 0.5) * 0.5) * (h1 - h0)) / nh])); }
    const ici = (p) => X.some(([a, b, c, d]) => p[0] > a - 0.001 && p[0] < b + 0.001 && p[1] > c - 0.001 && p[1] < d + 0.001);
    const goz = (p) => { const m = p.reduce((a, b) => [a[0] + b[0] / p.length, a[1] + b[1] / p.length], [0, 0]); if (X.some(([a, b, c, d]) => m[0] > a && m[0] < b && m[1] > c && m[1] < d)) return; const c = kar(sec(R.tas), 0.88 + r() * 0.26), o1 = r() * 5, o2 = r() * 5, kk = 0.002 + r() * 0.014; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; const uv = (q) => [q[0] * 0.8 + o1, q[1] * 0.8 + o2]; Y("Tas").dort(N(...a, -0.012), N(...b, -0.012), N(...m, kk), N(...m, kk), [...uv(a), ...uv(b), ...uv(m), ...uv(m)], c); } };
    const serit = (a, b) => { if (ici(a) && ici(b)) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) return; const c = sec(R.derz), bel = [(a[0] + b[0]) / 2 + (r() - 0.5) * l * 0.2, (a[1] + b[1]) / 2 + (r() - 0.5) * l * 0.2], P = cep ? [a, b] : [a, bel, b]; for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], m = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / m, (q[0] - p[0]) / m], w = 0.03, t = 0.015, k = 0.042, e = [(q[0] - p[0]) / m * 0.012, (q[1] - p[1]) / m * 0.012], X4 = (z, s, y, f) => N(z[0] + n[0] * s + e[0] * f, z[1] + n[1] * s + e[1] * f, y), uv = [p[0], p[1], q[0], q[1], q[0], q[1] + 0.05, p[0], p[1] + 0.05]; Y("Tas").dort(X4(p, -w, -0.014, -1), X4(q, -w, -0.014, 1), X4(q, -t, k, 1), X4(p, -t, k, -1), uv, kar(c, 0.9)); Y("Tas").dort(X4(p, -t, k, -1), X4(q, -t, k, 1), X4(q, t, k, 1), X4(p, t, k, -1), uv, c); Y("Tas").dort(X4(p, t, k, -1), X4(q, t, k, 1), X4(q, w, -0.014, 1), X4(p, w, -0.014, -1), uv, kar(c, 1.04)); } };
    for (let j = 0; j < nh; j++) { const i0 = j % 2; if (i0) { goz([V[j][0], V[j][1], V[j + 1][1], V[j + 1][0]]); } for (let i = i0; i + 2 <= nu; i += 2) goz([V[j][i], V[j][i + 1], V[j][i + 2], V[j + 1][i + 2], V[j + 1][i + 1], V[j + 1][i]]); if ((nu - i0) % 2) goz([V[j][nu - 1], V[j][nu], V[j + 1][nu], V[j + 1][nu - 1]]); for (let i = i0; i <= nu; i += 2) if (i > 0 && i < nu) serit(V[j][i], V[j + 1][i]); if (j) for (let i = 0; i < nu; i++) if (r() > 0.07) serit(V[j][i], V[j][i + 1]); }
  }
  function duvarlar() {
    const pen = [[L - 5.24, L - 4.19, 0.77, 2.23], [4.33, 5.4, 0.77, 2.24]];
    yuzler.forEach((N, i) => {
      const w = pen[i], X = w ? [[w[0] - 0.29, w[1] + 0.31, 0.5, w[3] + 0.33]] : [], q0 = 0.02, KG = 0.34;
      kabartma(N, KG, L - KG, -0.25, HD, X, i > 1 ? 1.25 : 1); pano("ytsTas", N, dg(KG, L - KG, -0.25, HD), -0.012, R.tas[3], undefined, X.map(([a, b, c, e]) => dg(a, b, c, e)));
      // Köşe taşları
      for (const a of [0, L - KG]) { let h = -0.25, j = 0; while (h < HD - 0.01) { const q = Math.min(0.5 + (j % 3) * 0.13, HD - h), e = q > HD - h - 0.12 ? HD - h : q, u = r() * 4; Y("Tas").dort(N(a - (a ? 0 : q0), h, q0), N(a + KG + (a ? q0 : 0), h, q0), N(a + KG + (a ? q0 : 0), h + e - 0.008, q0), N(a - (a ? 0 : q0), h + e - 0.008, q0), [u, h, u + 0.34, h, u + 0.34, h + e, u, h + e], kar(sec(R.sove), 0.8 + r() * 0.16)); h += e; j++; } bx("Duz", N, a, a + KG, -0.25, HD, -0.02, 0.012, R.kara); }
      if (w) { const [a, b, c, d] = w, [A, B, C, D] = X[0], P = dg(a, b, c, d); for (const [x0, x1, y0, y1] of [[A, a, C + 0.17, (c + d) / 2 + 0.1], [A, a, (c + d) / 2 + 0.108, d], [b, B, C + 0.17, (c + d) / 2 - 0.15], [b, B, (c + d) / 2 - 0.142, d], [A, B, d, D], [A, B, C, C + 0.27]]) bx("Tas", N, x0, x1, y0, y1, -0.03, 0.028, kar(sec(R.sove), 0.95 + r() * 0.1)); 
        yanlar("ytsTas", N, [...P, P[0]].reverse(), 0.028, -0.42, R.sove[1]); pano("ytsCam", N, P, -0.42, R.cam); const y = i ? 0 : 1; if (y) for (const [x0, x1, y0, y1] of [[a, a + 0.06, c, d], [b - 0.06, b, c, d], [a, b, c, c + 0.06], [a, b, d - 0.06, d]]) bx("Demir", N, x0, x1, y0, y1, -0.4, -0.02, R.yesil); const nx = y ? 5 : 5, ny = 7; for (let j = 1; j < nx; j++) cubuk(S, "ytsDemir", N(a + ((b - a) * j) / nx, c, -0.1), N(a + ((b - a) * j) / nx, d, -0.1), 0.01, y ? R.yesil : R.dem, 5); for (let j = 1; j < ny; j++) cubuk(S, "ytsDemir", N(a, c + ((d - c) * j) / ny, -0.1), N(b, c + ((d - c) * j) / ny, -0.1), 0.01, y ? R.yesil : R.dem, 5); }
      // Saçak: koyu kuşak, dişli sıra ve sıvalı tabla
      bx("Tas", N, -0.03, L + 0.03, HD, HD + 0.13, -0.05, 0.05, kar(R.kara, 1.25)); bx("Tas", N, -0.02, L + 0.02, HD + 0.13, HS, -0.05, 0.035, R.kara); const m = cep ? 34 : 68, q = L / m; for (let j = 0; j < m; j++) { const a = j * q + 0.015, b = (j + 1) * q - 0.015, c = (a + b) / 2, h0 = HD + 0.17, h1 = HD + 0.25, k = 0.13; Y("Tas").dort(N(a, h0, 0.03), N(c, h0, k), N(c, h1, k), N(a, h1, 0.03), UV, kar(R.dis, 0.6)); Y("Tas").dort(N(c, h0, k), N(b, h0, 0.03), N(b, h1, 0.03), N(c, h1, k), UV, kar(R.dis, 0.72)); Y("Tas").dort(N(b, h0, 0.03), N(c, h0, k), N(a, h0, 0.03), N(a, h0, 0.03), UV, R.dis); }
      bx("Tas", N, -0.1, L + 0.1, HD + 0.25, HS, -0.05, 0.11, kar(R.kara, 1.1)); bx("Kub", N, -0.22, L + 0.22, HS, HT, -0.5, 0.22, R.sac);
    });
    Y("Kub").dort(M(-L, HT, 0), M(0, HT, 0), M(0, HT + 0.02, -L), M(-L, HT + 0.02, -L), [0, 0, 6, 0, 6, 6, 0, 6], R.sac);
  }
  function kubbe() { const P = []; for (let i = 0; i <= 18; i++) { const f = (i / 18) * (PI / 2); P.push([Math.max(0.02, RK * Math.cos(f)), g + HT - 0.05 + DK * Math.sin(f)]); } S.torna("ytsKub", orta, P, cep ? 36 : 72, R.kub, 9, 0.4); dikis(S, "ytsKub", orta, P, 24, kar(R.kub, 0.93), { q: 0.032 }); }
  function cevre() {
    // Tuğla döşeli kaldırım ve cadde
    const yer4 = (ad, u0, u1, d0, d1, h, c) => Y(ad).dort(M(u0, h, d1), M(u1, h, d1), M(u1, h, d0), M(u0, h, d0), [u0, d0, u1, d0, u1, d1, u0, d1], c); yer4("Harc", U0, U1, -0.05, 3.42, -0.008, R.har); yer4("Harc", U0, U1, 3.4, DY, -0.118, R.har);
    const dose = (u0, u1, d0, d1, a, b, h, K) => { let j = 0; for (let d = d0; d < d1 - 0.02; d += b, j++) for (let u = u0 - (j % 2) * a * 0.5; u < u1; u += a) { const x0 = Math.max(u, u0), x1 = Math.min(u + a, u1); if (x1 - x0 < 0.03) continue; yer4("Beton", x0 + 0.006, x1 - 0.006, d + 0.006, Math.min(d + b, d1) - 0.006, h, kar(sec(K), 0.88 + r() * 0.2)); } }, ol = cep ? 0.4 : 0.22; dose(U0, U1, -0.05, 3.42, ol, ol / 2, 0, R.tug); dose(U0, U1, 3.62, DY, ol, ol / 2, -0.11, R.yol);
    for (let u = U0; u < U1; u += 0.11) { const e = Math.min(u + 0.1, U1), c = kar(sec(R.bor), 0.9 + r() * 0.2); Y("Beton").dort(M(u, 0.004, 3.62), M(e, 0.004, 3.62), M(e, 0.004, 3.4), M(u, 0.004, 3.4), UV, c); Y("Beton").dort(M(u, -0.13, 3.62), M(e, -0.13, 3.62), M(e, 0.004, 3.62), M(u, 0.004, 3.62), UV, kar(c, 0.85)); }
    // Bahçe önündeki alçak duvar ve korkuluk
    const N = yuzN(M, [0.03, 0.16], [7.4, 0.16]), l = N.l, HW = 0.72; for (let s = 0; s < l - 0.1; s += 0.95) bx("Beton", N, s + 0.004, Math.min(s + 0.946, l), -0.12, HW, -0.24, 0, kar(sec(R.bet), 0.94 + r() * 0.1)); bx("Duz", N, 0, l, -0.12, HW - 0.01, -0.23, -0.006, R.sove[0]);
    for (const [h, q] of [[HW + 0.05, 0.016], [1.53, 0.026]]) cubuk(S, "ytsDemir", N(0.02, h, -0.12), N(l, h, -0.12), q, R.kork, 7); const nb = Math.round(l / 0.155); for (let j = 0; j <= nb; j++) { const s = 0.02 + ((l - 0.02) * j) / nb; cubuk(S, "ytsDemir", N(s, HW, -0.12), N(s, 1.52, -0.12), 0.0085, R.kork, 5); if (j < nb && j % 2 === 0) for (const h of [(j >> 1) % 2 ? 0.95 : 1.02, (j >> 1) % 2 ? 1.23 : 1.3]) cubuk(S, "ytsDemir", N(s, h, -0.12), N(s + (l - 0.02) / nb, h, -0.12), 0.007, R.kork, 4); }
    yer4("Harc", 0, 7.4, -L - 1, -0.08, -0.03, R.top); for (let i = 0; i < (cep ? 500 : 2200); i++) { const u = 0.25 + r() * 7, d = -L - 0.6 + r() * (L + 0.2), cal = u > 2.2 && r() < 0.75; ot(Y("Ot"), M(u, -0.03 + (cal ? r() * 0.55 : 0), d), cal ? 0.25 + r() * 0.4 : 0.08 + r() * 0.14, r, R.ot, 5); }
  }
  return o;
}
