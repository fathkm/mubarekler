// HACI BAYRÂM-I VELÎ AİLESİ (Ankara, Hacı Bayram): aile kabirleri Hacı Bayram Türbesi'nin içindedir.
// Dayanak: Commons'taki iki genel görünüş (2022; türbenin batı yüzü ve kubbesi, cami, minare, tapınak). İçi bu iki fotoğrafta görünmez: iç, sitedeki haci-bayram.js modelidir.
// Çevre osman-fazil.js sahnesidir (kazı alanı, küçük türbe, cam korkuluk). Yerel eksen: türbenin ortası (0, 0); a güneye, b batıya (kapıya bakana).
import { eksen, sahneO } from "./sahabe-ortak.js";
import { hbIcCanli, HP, HQ } from "./haci-bayram-ic.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { osmanFazil } from "./osman-fazil.js";
import { ciplak } from "./bulut-c-cevre.js";

// İki fotoğrafın baktığı açıklık (ham düzlem): burada yapı yoktur, meydan ağaçları fotoğraftaki yerlerindedir
const ACIK = [[-2.9, -71.1, 0.0, 1, 0.55, 56], [-71, -20.75, 0.797, 0.605, 0.44, 62]], acik = (x, y) => ACIK.some(([a, b, u, v, t, L]) => { const X = x - a, Y = y - b, d = X * u + Y * v, e = Math.abs(X * v - Y * u); return d > -6 && d < L && e < 3 + Math.max(0, d) * t; });
const CINAR = [[-44.5, -3.4, 0.5], [-39.5, 20, 0.45], [-44.8, -12.5, 0.6], [-36.1, -3, 0.45], [-22, -31, 0.6], [-31, -22, 0.6]];

export function haciBayramAilesi(S) {
  const kay = S.t?.kay || [-16.3, 2.8], [kx, ky] = kay, of = osmanFazil(S, { ic: 1 }), hb = of.hb, T = (p, q) => { const c = hb.T(p, q); return [c[0] - kx, c[1] - ky]; }, C = T(5.15, 5), X = eksen(S, C, 274.44, [0, 2], hb.P - S.ham(...C)), { W: V, g } = X;
  const I = (p, q, h) => [...T(HP + p, HQ + q), hb.P + h], D = (p, q, h) => [...T(p, q), hb.P + h], KAPI = 2.8;
  const o = sahneO(S, X, {
    yari: 8, tepe: 10.8, vakit: "ogle", icMalzeme: of.icMalzeme, icKat: hb.P, merkez: X.C, hedefKay: [0, 0], bakisAyar: { u: 0.45, e: 0.03, d: 20, dik: { s: 0.45, e: 0.03, d: 24 } }, yayDar: [-3, 4], yama: { m: T(8, -4), y: 40 },
    yer: of.yer, serbest: (x, y) => hb.serbest(x + kx, y + ky) ?? of.serbest(x, y), dolu: of.dolu, sil: (z) => of.sil(z) || (z.tur !== "cami" && acik((z.m || [0, 0])[0] + kx, (z.m || [0, 0])[1] + ky)), alan: of.alan, agac: [...of.agac.filter(([, x, y]) => !acik(x + kx, y + ky))], yuru: [...T(-9, 4), ...T(-1.5, KAPI)]
  });
  const oI = { ...hb, T, pq: (x, y) => hb.pq(x + kx, y + ky) }; o.icMerkez = T(5.15, 5); o.icCanli = (K, sahne) => hbIcCanli(oI, S, K, sahne); o.alttan = 1; o.dolu = of.dolu;
  o.ziyaret = () => [
    { yol: [V(9, 17, 2.4), V(5, 13, 2)], bak: V(0, 4, 3.6), ad: "Hacı Bayram Türbesi", yazi: "Kaynağa göre Hacı Bayrâm-ı Velî'nin torunları, caminin mihrap duvarına bitişik bu kare planlı ve kubbeli türbede yatar. Yapı 1429-1430 tarihlidir." },
    { yol: [D(-2.6, 2.4, 1.7), D(0.4, KAPI, 1.65), I(0.55, 1.6, 1.66), I(1.05, 1.25, 1.7)], bak: I(4.4, 4.9, 1.2), ad: "Türbenin içi", yazi: "Kaynağa göre içeride Hacı Bayrâm-ı Velî'nin sandukasından başka dokuz sanduka vardır. Kaydın fotoğrafları yalnız dışarıyı gösterir; iç mekân sitedeki Hacı Bayram modelinden alındı ve burada altı sanduka çizilidir." },
    { yol: [I(0.95, 3, 1.7), I(1.35, 1.3, 1.7), I(5.6, 1.35, 1.75)], bak: I(5.4, 5, 0.9), ad: "Aile kabirleri", yazi: "Kaynağa göre oğulları Ethem Baba ile Şeyh Ahmed Baba'nın sandukaları da buradadır. Hangi sandukanın kime ait olduğu kaynakta yazmadığı için ayrıca belirtilmedi. Burada bir Fâtiha okunur." },
    { yol: [I(1.3, 1.5, 1.68), I(0.45, 1.72, 1.66), D(-1.3, KAPI, 1.7), D(-3.2, -1.2, 1.8), V(20, 6, 1.2), V(17.3, -9.3, -0.4)], bak: V(4, -6, 9), ad: "Cami, minare ve tapınak", yazi: "Türbenin arkasında iki şerefeli tuğla minare ve Augustus Tapınağı'nın duvarları yükselir. Öndeki küçük sekizgen yapı Osman Fazıl Paşa Türbesi'dir." }
  ];
  o.insan = () => []; o.yap = () => { ayikla(S, o, (x, y) => !acik(x + kx, y + ky)); of.yap(); // Fotoğrafta meydandaki çınarlar yapraksızdır
    { let q = 833; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; for (const [x, y, b] of CINAR) { const p = [x - kx, y - ky]; ciplak(S, { P: (a, c) => [p[0] + a, p[1] + c], g: S.ham(...p) }, "ofAhsap", 0, 0, 0, 14 * b, 0.3 * b, [0.3, 0.27, 0.23], r, { dal: 3, kat: 4, ilk: 0.32 }); } } };
  return o;
}
