// SEYYİD ALİ TÜRBESİ (Altındağ, Ankara): merdivenli sokağın üst başında, köşeli çıkmalı, açık pembemsi taş kaplı türbe; çift silmeli saçak, yuvarlak kemerli beyaz şebekeli pencere.
// Dayanak: Commons'taki tek serbest fotoğraf (sokağın altından, güneydoğudan). Kamera haritadaki yapı iziyle yarım pikselin altında hatayla çözüldü.
// Güneydoğudaki iki yüz fotoğraftan; öteki yüzler sade, çatı yaklaşık. Kapı ve içerisi fotoğrafta yok, çizilmedi. Pencerenin sağını örten ağaç konmadı.
// Yerel eksen: (0,0) iki görünen yüzün birleştiği köşe, u sokağı çıkarken sağa, d sokağın aşağısına, h türbe eşiğinden metre.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM, yolCubuk } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim, kemerP } from "./bulut-k-moloz.js";
import { kis, dg, UV, dikMi, yeriAc } from "./bulut-k-kur.js";
import { cali as cali30, ciplak as ciplak30 } from "./bulut-c-cevre.js";

const AZ = 123.5, HU = 5.03, HO = 4.13;
const IZ = [[-4.6, 3.6], [-2.42, -4.0], [0.1, -5.2], [2.8, -4.7], [4.3, -2.1], [4.0, -1.3], [2.6, 2.1], [1.2, 5.4]];
// Basamaklar: [türbeye uzaklık, kot]; aşağı doğru
const BAS = [[0.75, -0.12], [1.35, -0.29], [2.0, -0.46], [2.65, -0.63], [3.3, -0.8], [3.95, -0.97], [4.6, -1.14], [5.25, -1.31], [5.9, -1.48], [6.55, -1.65], [8.6, -1.83], [11.1, -2.02], [14.2, -2.22], [16.0, -2.4], [16.65, -2.58], [17.3, -2.76], [17.9, -2.94], [19.7, -3.12], [21.1, -3.44], [24.5, -3.62]];
const R = { tas: T_(["#b7a394", "#beab9c", "#af9b8c", "#c2b0a2", "#b5a093"]), harc: T_(["#a08b79"])[0], sil: T_(["#b7a392"])[0], silK: T_(["#8c7a6b"])[0], beyaz: T_(["#dcdcd2"])[0], cam: T_(["#20262a"])[0], bet: T_(["#a59c90", "#aea598", "#9a9185"]), betK: T_(["#7f776c"])[0], cati: T_(["#8f8f8b"])[0], siva: T_(["#7c6d5f", "#877768", "#716355", "#655a4e"]), kaya: T_(["#918575", "#9d9181", "#827667"]), mol: T_(["#7d6f62", "#6e6054", "#8a7c6e", "#625549"]), yap: T_(["#2c3d22", "#38492a", "#22301b", "#465632"]), dem: T_(["#5b5f62"])[0], top: T_(["#7d6f5b"])[0] };
const malz = (cep) => soMalzeme("sya", cep, 4101, (Y) => ({ syaTas: kufekiM(doku(Y(kufekiT(4103, 2)), { tam: true })), syaDemir: Mt({ roughness: 0.5, metalness: 0.4 }), syaYap: Mt({ roughness: 0.75, side: 2 }) }));

export function seyyidAli(S) {
  const cep = !!S.cep, r = rasgele(4105), O0 = [2.8, -4.7], g = S.ham(2.8, -4.7) + 0.35, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), K = IZ.map(([x, y]) => ters(x, y)), orta = [0, -0.3], om = ters(...orta);
  const bas = (d) => { if (d < BAS[0][0]) return 0; let h = 0; for (const [q, z] of BAS) if (d >= q) h = z; return h; }, egim = (d) => { if (d <= 0.4) return 0; for (let i = 1; i < BAS.length; i++) if (d < BAS[i][0]) { const [a, p] = i ? BAS[i - 1] : [0, 0], [b, q] = BAS[i]; return p + ((q - p) * Math.max(0, d - a)) / (b - a); } return BAS.at(-1)[1]; };
  const sagU = (d) => (d < 6 ? 2.6 - 0.24 * d : 1.15 - 0.045 * (d - 6)), solU = () => -3.35, icte = (u, d, e = 0) => { let ic = false; for (let i = 0, j = K.length - 1; i < K.length; j = i++) { const [a, b] = K[i], [p, q] = K[j]; if (b > d !== q > d && u < ((p - a) * (d - b)) / (q - b) + a) ic = !ic; } if (ic || !e) return ic; return K.some(([a, b], i) => { const [p, q] = K[(i + 1) % K.length], l = (p - a) ** 2 + (q - b) ** 2, t = Math.max(0, Math.min(1, ((u - a) * (p - a) + (d - b) * (q - b)) / l)); return Math.hypot(u - a - t * (p - a), d - b - t * (q - b)) < e; }); };
  const mer = (u, d, e = 0) => d > -0.6 - e && d < 25 + e && u > solU(d) - e && u < sagU(d) + e;
  const yerH = (x, y, h) => { const [u, d] = ters(x, y), du = Math.max(solU(d) - u, u - sagU(d) - 0.3, 0), dd = Math.max(d - 25, 0), a = Math.hypot(du, dd), z = g + egim(d) - 0.12; if (icte(u, d, 0.7)) return g - 0.05; if (d > -2.5) return z + (h - z) * kis(a / 3.2); let e = 9; for (let q = 0.7; q < 4; q += 0.4) if (icte(u, d, q)) { e = q - 0.7; break; } return g - 0.05 + (h - g + 0.05) * kis(e / 3); };
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(0.3, -1.5), yari: 5.5, on: yonV(AZ), tepe: 3, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: Q(-0.5, 6), y: 26 }, yayDar: [-3, 0], yer: yerH,
    serbest: (x, y) => { const [u, d] = ters(x, y); return icte(u, d, 0.35) || (d > 5.5 && d < 21.5 && u > sagU(d) - 0.25 && u < sagU(d) + 0.9) ? false : undefined; }, dolu: [IZ], alan: [["kaldirimZ", [Q(-3.4, 25), Q(1, 25), Q(1, 8), Q(2.6, 0), Q(-3.4, 0)]]], agac: [], sil: (b) => { const [u, d] = ters(b.m[0], b.m[1]); return Math.hypot(b.m[0], b.m[1]) < 3 || (u > 0 && u < 14 && d > 17 && d < 40); }, yuru: [...Q(-2.2, 9), ...Q(-2.2, 22)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 5 : 6)), e: 0.01, d: k ? 21 : 18.5 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-1.2, 12.4, -0.35), Wp(-1, 9.5, -0.2)], bak: M(0, 2.6, 0), ad: "Seyyid Ali Türbesi", yazi: "Türbe, Altındağ’da merdivenli bir sokağın üst başındadır. Açık renkli taşla kaplı köşeli bir yapıdır; saçağını iki sıra silme dolaşır. Fotoğrafta yalnız güneydoğuya bakan iki yüz görünür. Öteki yüzler ve çatı yaklaşık çizildi. Merdivenin kenarındaki duvar ve kayalar fotoğrafa göre yaklaşıktır." },
    { yol: [Wp(-1, 9.5, -0.2), Wp(0.3, 5.4, 0.5), Wp(1.6, 2.2, 1.35)], bak: M(1.05, 1.75, -0.4), ad: "Pencere", yazi: "Yuvarlak kemerli pencereyi halkalardan örülü beyaz bir şebeke kapatır. Kaynakta Seyyid Ali’nin hayatı hakkında bilgi bulunmuyor. Kapı ve içerisi fotoğrafta görünmediği için çizilmedi, ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "sya", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tas, harc: R.harc }), X = molozTakim(S, T, { on: "sya" }), Z = mezarTakim(S, "sya", M, T);
  o.yap = () => { yeriAc(S, o, { bos: (x, y) => { const [u, d] = ters(x, y); return icte(u, d, 0.3) || mer(u, d, 0.15); }, agacsiz: (x, y) => { const [u, d] = ters(x, y); return icte(u, d, 2.5) || (d > -1 && d < 27 && u > -7 && u < 6); }, kisa: (x, y) => { const [u, d] = ters(x, y); return Math.abs(u) < 9 && d > -9 && d < 26; }, boy: 0.5 }); govde(); cati(); merdiven(); kenar(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    for (const [u, d, h, b, k] of [[-4.5, 9.5, 0, 6.2, 0.13], [3.6, 7.6, 2.2, 5, 0.11], [-6.4, 3.5, 0, 6, 0.12]]) ciplak30(S, K30, "syaYap", u, d, h || egim(d) - 0.1, b, k, kahve[0], r);
    cali30(S, K30, "syaYap", sagU(14.6) - 0.12, 14.6, egim(14.6) - 0.1, [0.42, 2.6, 1.9], T_(["#2f3d24", "#3b4a2c", "#26321d"]), r, 5200);
  }
  function govde() {
    for (let i = 0; i < K.length; i++) { const N = yuzN(M, K[i], K[(i + 1) % K.length]), l = N.l, pan = i === 2 ? dg(0.89, 1.965, 0.27, 3.34) : null, W = kemerP(1.055, 0.4, 0.92, 2.13, 0.4, 16), pen = i === 3 ? W : null, D = pan || pen; X.kesme(N, { P: dg(0, l, -0.9, HO - 0.08), delik: D ? [D] : [], sira: [0.36, 0.33, 0.35], harc: R.harc, en: [0.7, 1.25], ara: 0.0015, renk: () => sec(R.tas) }); bx("Tas", N, -0.02, l + 0.02, -0.9, 0.05, 0, 0.05, R.sil);
      // İki silme arasında düz taş kuşak
      X.kesme((s, h, k = 0) => N(s, h, k + 0.02), { P: dg(0, l, HO, 4.8), sira: [0.67], harc: R.harc, en: [0.9, 1.4], ara: 0.0015, renk: () => sec(R.tas) });
      if (pan) { yanlar("syaTas", N, [...pan, pan[0]].reverse(), 0, -0.05, R.silK); X.kesme((s, h, k = 0) => N(s, h, k - 0.05), { P: pan, sira: [0.36, 0.33, 0.35], harc: R.harc, en: [0.7, 1.25], ara: 0.0015, renk: () => sec(R.tas) }); }
      if (pen) pencere(N, W);
    }
    const sm = (P) => { for (let j = 1; j < P.length; j++) for (let i = 0; i < K.length; i++) { const v = (q, [e, h]) => { const p = K[q], a = K[(q + K.length - 1) % K.length], b = K[(q + 1) % K.length], n = ([x0, y0], [x1, y1]) => { const L = Math.hypot(x1 - x0, y1 - y0); return [-(y1 - y0) / L, (x1 - x0) / L]; }, m = n(a, p), s = n(p, b), c = 1 + m[0] * s[0] + m[1] * s[1]; return M(p[0] + ((m[0] + s[0]) * e) / c, h, p[1] + ((m[1] + s[1]) * e) / c); }, k = (i + 1) % K.length; Y("Tas").dort(v(i, P[j - 1]), v(k, P[j - 1]), v(k, P[j]), v(i, P[j]), [0, 0, 3, 0, 3, 0.1, 0, 0.1], j === 1 ? R.silK : R.sil); } }; sm([[0, 4.04], [0.05, 4.06], [0.07, 4.13], [0.13, 4.16], [0.13, 4.22], [0.02, 4.24]]); sm([[0.02, 4.78], [0.08, 4.81], [0.1, 4.88], [0.2, 4.93], [0.2, HU], [-0.3, HU + 0.03]]);
  }
  function pencere(N, W) {
    const s0 = 0.61, s1 = 1.5, cx = 1.055, dis = kemerP(cx, 0.49, 0.83, 2.13, 0.49, 16); yanlar("syaTas", N, [...W, W[0]].reverse(), 0.03, -0.24, R.sil); pano("syaTas", N, dis, 0.03, R.sil, undefined, [W.map(([a, b], i) => (i < 2 ? [a, b] : [a, b]))]); yanlar("syaTas", N, [...dis, dis[0]], 0.03, 0, R.silK); bx("Tas", N, s0 - 0.03, s1 + 0.03, 0.78, 0.87, 0, 0.07, R.sil); pano("syaCam", N, W, -0.23, R.cam);
    // Halkalı beyaz şebeke
    const k = -0.12, ic = kemerP(cx, 0.37, 0.95, 2.13, 0.37, 16); yolCubuk(S, "syaBoya", N, [...ic, ic[0]], k, 0.028, R.beyaz, 6); const q = 0.118, L = []; for (let j = 0; j < 6; j++) for (const s of [-1, 1]) { const y = 1.12 + j * 0.245, w = 0.165; if (j === 5) L.push([cx + s * 0.13, y - 0.02, 0.1]); else L.push([cx + s * w, y, q]); } for (const [a, b, c] of L) yolCubuk(S, "syaBoya", N, Array.from({ length: cep ? 11 : 19 }, (_, i, { length: n } = { length: cep ? 11 : 19 }) => { const f = (i / (n - 1)) * 2 * PI; return [a + c * Math.cos(f), b + c * Math.sin(f)]; }), k, 0.021, R.beyaz, 5); for (let j = 0; j < 5; j++) { const y = 1.12 + j * 0.245; for (const [a, b] of [[cx - 0.37, cx - 0.283], [cx - 0.047, cx + 0.047], [cx + 0.283, cx + 0.37]]) cubuk(S, "syaBoya", N(a, y, k), N(b, y, k), 0.016, R.beyaz, 5); for (const s of [-1, 1]) cubuk(S, "syaBoya", N(cx + s * 0.165, y - 0.13 - (j ? 0 : 0.04), k), N(cx + s * 0.165, y - 0.115, k), 0.016, R.beyaz, 5); }
    for (const s of [-1, 1]) cubuk(S, "syaBoya", N(cx + s * 0.31, 0.93, k + 0.01), N(cx + s * 0.31, 2.1, k + 0.01), 0.012, R.beyaz, 5);
  }
  function cati() { const A = [om[0], 6.05, om[1]]; for (let i = 0; i < K.length; i++) { const a = K[i], b = K[(i + 1) % K.length], v = ([u, d]) => M(u, HU + 0.02, d); Y("Beton").dort(v(a), v(b), M(...A), M(...A), [0, 0, 1, 0, 0.5, 1.5, 0.5, 1.5], kar(R.cati, 0.94 + (i % 3) * 0.05)); } Z.sil("Demir", om[0], om[1], [[0.12, 6.0], [0.05, 6.12], [0.09, 6.22], [0.03, 6.32], [0.06, 6.4], [0.01, 6.6]], R.dem, 12); }
  function merdiven() {
    const F = Y("Beton"), uv = (a, b) => [0, 0, a / 2, 0, a / 2, b / 2, 0, b / 2]; let d0 = -0.9, h0 = -0.02; for (let i = 0; i <= BAS.length; i++) { const d1 = i < BAS.length ? BAS[i][0] : 26, h1 = i < BAS.length ? BAS[i][1] : -3.75, a = solU(d1) + 0.02, b = sagU(d1) + 0.1, b0 = sagU(d0) + 0.1, n = Math.max(1, Math.round((b - a) / 1.7)), z = r() * 3; for (let j = 0; j < n; j++) { const t = (q, w) => a + ((w - a) * q) / n, c = kar(sec(R.bet), 0.94 + r() * 0.1), x0 = t(j, b), x1 = t(j + 1, b), y0 = t(j, b0), y1 = t(j + 1, b0); F.dort(M(x0 + 0.003, h0, d1), M(x1 - 0.003, h0, d1), M(y1 - 0.003, h0, d0), M(y0 + 0.003, h0, d0), uv(x1 - x0, d1 - d0).map((v) => v + z), c); F.dort(M(x0, h1 - 0.02, d1 - 0.02), M(x1, h1 - 0.02, d1 - 0.02), M(x1, h0 - 0.05, d1 - 0.02), M(x0, h0 - 0.05, d1 - 0.02), uv(x1 - x0, h0 - h1), R.betK); F.dort(M(x0, h0 - 0.05, d1 + 0.012), M(x1, h0 - 0.05, d1 + 0.012), M(x1, h0, d1 + 0.012), M(x0, h0, d1 + 0.012), uv(x1 - x0, 0.05), kar(c, 1.06)); F.dort(M(x0, h0, d1 + 0.012), M(x1, h0, d1 + 0.012), M(x1, h0, d1 - 0.05), M(x0, h0, d1 - 0.05), UV, kar(c, 1.08)); } F.dort(M(a, h0 - 0.7, d1), M(a, h0, d1), M(a, h0, d0), M(a, h0 - 0.7, d0), UV, R.betK); d0 = d1; h0 = h1; }
  }
  const eng = (a, b) => 0.55 * Math.sin(a * 2.3 + 1.4 * Math.sin(b * 1.9)) + 0.4 * Math.sin(b * 4.9 + 1.5 * Math.sin(a * 3.3)) + 0.28 * Math.sin(a * 8.1 + 1.3 * Math.sin(b * 6.7)) + 0.16 * Math.sin(b * 14 + a * 11);
  function kenar() {
    // Sağdaki sıvası dökülmüş istinat duvarı
    const d0 = 6.4, d1 = 21.4, ht = (d) => 2.5 - 0.02 * (d - 6) + 0.1 * Math.sin(d * 2.1), na = cep ? 60 : 260, nb = cep ? 16 : 54, V = (i, j) => { const d = d0 + ((d1 - d0) * i) / na, z0 = egim(d) - 0.4, h = z0 + ((ht(d) - z0) * j) / nb, k = 0.05 * eng(d, h) + 0.1 * (j / nb); return [sagU(d) + 0.05 + k, h, d]; }; for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const P = [V(i + 1, j), V(i, j), V(i, j + 1), V(i + 1, j + 1)], e = eng(P[1][2] * 0.6 + 5, P[1][1] * 0.7), c = kar(R.siva[0], 0.97 + 0.025 * e); Y("Siva").dort(...P.map((p) => M(...p)), P.flatMap((p) => [p[2] / 2.5, p[1] / 2.5]), c); }
    { const N = (q, h, k = 0) => { const dd = -q, z0 = egim(dd) - 0.4; return M(sagU(dd) + 0.05 + 0.05 * eng(dd, h) + (0.1 * (h - z0)) / (ht(dd) - z0) - k, h, dd); }; for (let i = 0; i < (cep ? 160 : 620); i++) { const dd = d0 + 0.2 + r() * (d1 - d0 - 0.4), h = egim(dd) + r() * (ht(dd) - egim(dd) - 0.2); if (eng(dd * 0.6 + 5, h * 0.7) < 0.1 && r() < 0.75) continue; const a = 0.035 + r() * 0.085, b2 = a * (0.45 + r() * 0.35), n = 7, z = r() * 6; X.cokgen("Tas", N, Array.from({ length: n }, (_, j) => { const f = (j / n) * 2 * PI + z * 0.1, q = 0.85 + r() * 0.25; return [-dd + Math.cos(f) * a * q, h + Math.sin(f) * b2 * q]; }), 0.012 + r() * 0.02, 0, kar(sec(R.mol), 0.85 + r() * 0.3)); } }
    for (let i = 0; i < na; i++) { const a = V(i, nb), b = V(i + 1, nb); Y("Tas").dort(M(...b), M(...a), M(a[0] + 0.7, a[1] - 0.05, a[2]), M(b[0] + 0.7, b[1] - 0.05, b[2]), UV, kar(sec(R.mol), 0.95)); Y("Siva").dort(M(a[0] + 0.7, a[1] - 0.05, a[2]), M(a[0] + 0.7, -4, a[2]), M(b[0] + 0.7, -4, b[2]), M(b[0] + 0.7, b[1] - 0.05, b[2]), UV, R.siva[2]); } { const f = V(0, nb); Y("Siva").dort(M(f[0] + 0.7, -1.9, d0), M(f[0], -1.9, d0), M(...f), M(f[0] + 0.7, f[1], d0), UV, R.siva[1]); const e = V(na, nb); Y("Siva").dort(M(e[0], -4, d1), M(e[0] + 0.7, -4, d1), M(e[0] + 0.7, e[1], d1), M(...e), UV, R.siva[1]); }
    // Duvar dibindeki sarmaşık
    const F = Y("Yap"); for (let i = 0; i < (cep ? 2600 : 22000); i++) { const kol = r() < 0.16, y = kol ? r() : r() ** 1.25, d = kol ? 13.5 + 0.28 * Math.sin(y * 8) + 0.16 * Math.sin(y * 19) + (r() + r() - 1) * (0.55 * (1 - y) + 0.24) : 9.2 + r() * 12, b = egim(d), ust = kol ? 3.5 : Math.max(0, ((d > 12.2 ? 2.2 : 1.5) + 0.35 * Math.sin(d * 2.3) + 0.2 * Math.sin(d * 5.1)) * Math.min(1, (d - 9) / 3.4)); if (ust <= 0.1) continue; const h = b + y * ust, k = 0.06 + (1 - y) * 0.45 * r() * (d > 14 ? 1 : 0.4), u = sagU(d) - k, a = r() * 2 * PI, l = 0.05 + r() * 0.06, x = Math.cos(a) * l, z = Math.sin(a) * l; F.dort(M(u + 0.01, h - z, d - x), M(u - 0.03, h + x * 0.7, d - z * 0.7), M(u - 0.01, h + z, d + x), M(u - 0.03, h - x * 0.7, d + z * 0.7), UV, kar(sec(R.yap), 0.75 + r() * 0.6)); }
    // Soldaki iri kaya parçaları ve alçak kenar
    const kaya = (u, h, d, a, b, c) => { const m = cep ? 6 : 10, n = cep ? 9 : 16, z = r() * 9, V2 = (i, j) => { const f = ((i % n) / n) * 2 * PI, t = (j / m) * PI, s = [Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)].map((v) => Math.sign(v) * Math.abs(v) ** 0.55), q = 1 + 0.1 * eng(s[0] * 1.4 + z, s[1] * 1.6 + s[2]); return M(u + s[0] * a * q, h + s[1] * b * q, d + s[2] * c * q); }, co = sec(R.kaya); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) Y("Tas").dort(V2(i + 1, j + 1), V2(i, j + 1), V2(i, j), V2(i + 1, j), [i / 4, j / 4, (i + 1) / 4, j / 4, (i + 1) / 4, (j + 1) / 4, i / 4, (j + 1) / 4], kar(co, 0.9 + r() * 0.14)); }; kaya(-3.5, -1.85, 14.4, 0.62, 0.5, 0.55); kaya(-3.6, -2.3, 15.4, 0.55, 0.42, 0.5); kaya(-3.95, -2.6, 16.4, 0.42, 0.36, 0.45);
    for (let d = 1.2; d < 13.2; d += 0.8) { const h = bas(d); Z.blok("Beton", solU(d) - 0.2, solU(d) + 0.02, d, d + 0.79, h - 0.9, h + 0.18, kar(sec(R.bet), 0.95)); }
  }
  return o;
}
