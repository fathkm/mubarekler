// EBÛ ŞEYBE EL-HUDRÎ HAZRETLERİ TÜRBESİ (Toklu Dede Haziresi, Ayvansaray): sırtını iç sura ve ortadaki burca vermiş tek odalı yapı; kuzeyine Hamdullah el-Ensârî'nin odası bitişiktir.
// Dayanak: Commons'ta Sadrettin (28 Ekim 2023), Dosseman (9 Aralık 2015) ve Canercangul (2023) fotoğrafları; OpenStreetMap yapı ve sur sınırları. Bugünkü (2023) pembe sıvalı hâli çizildi.
// Tahminler: çatının kaplaması ve biçimi (fotoğraflarda yalnız geniş ahşap saçak görünür), sur ve burç yükseklikleri; fotoğraflarda sur kapının hemen yanında durduğu için sur yüzü haritadaki yerinden yapıya doğru yaklaştırıldı; mezar taşlarının tek tek yeri.
// Okunamayan ya da doğrulanmayan yazılar (kitabeler, levhalar) yerine dal bezemesi kondu ya da boş bırakıldı. Hamdullah el-Ensârî odasının içi çizilmedi.
// Yerel eksen: b güneye (kapılı yüz), a oradan bakanın sağına (doğuya, sura); (0, 0) odanın ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { kar } from "./cimcime-ortak.js";
import { ayikla, dikTas } from "./fatma-hanim-ortak.js";
import { R } from "./ebu-seybe-doku.js";
import { ebIc } from "./ebu-seybe-ic.js";
import { esIc, esCanli, esMalzeme } from "./ebu-seybe-oda.js";
import { ebCati, ebCardak, ebSurlar } from "./ebu-seybe-cevre.js";
import { cevre30, YES } from "./cevre30.js";

export const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], FL = 0.32, FB = 3.2, FA = -3.8, FD = 4.7, KAPI = 3.0, KW = 1.1, KH = 2.2, PEN = [0.85, -1.05, -2.75], PW = 1.0, PY0 = 0.95, PY1 = 2.85, BP = [1.35, -1.25], B1 = [1, 1, 1]; // FB güney yüz, FA batı yüz, FD doğu uç, BP batı pencereleri
export const HA = -4.4, HB = -9.2, HS = -3.2, SAC = 3.95, SUR = [[5.95, -3.3], [3.75, 23.2]], K1 = [9.35, -7.85], K2 = [-2.9, 30.2]; // Hamdullah odası: batı yüzü, kuzey ucu, güney ucu; SAC saçak altı; K1, K2 burçlar
const icte = (p, x, y) => { let v = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) v = !v; return v; };

export function ebuSeybe(S) {
  const kay = S.t?.kay || [0, 0], n = [0.096, -0.9954], t = [-n[1], n[0]], C = [-kay[0], -0.1 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...C) + 0.25, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1453), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], pol = (p) => p.map((q) => P(...q));
  const surA = (b) => SUR[0][0] + ((b - SUR[0][1]) * (SUR[1][0] - SUR[0][0])) / (SUR[1][1] - SUR[0][1]), HAZ = [[-6.7, -15], [-6.7, 5.9], [2.9, 5.9], [2.4, 12], [2.2, 21.5], [-14, 23], [-27, 21], [-15, -12.6], [-17, -16]];
  const oda = (a, b) => a > -2.9 && a < 3.9 && b > -2.35 && b < 2.45 && !(a > -2.75 && a < 2.75 && b > -1.35 && b < 0.75);
  const o = {
    C, g, P, W, ab, r, T: P, merkez: C, yari: 7, on: n, tepe: 6.2, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMerkez: C, icMalzeme: () => { const q = esMalzeme(S.cep); q.ebMermerKapi ||= q.ebMermer; q.icEbSivaKapi ||= q.icEbSiva; return q; }, icCanli: (K, sahne) => esCanli(o, S, K, sahne), get icKat() { return g + FL; }, yama: { m: P(-5, 4), y: 30 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -16 - a, a - 7), Math.max(0, -14 - b, b - 16)); return g - 0.03 + (h - g + 0.03) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (oda(a, b) || (Math.abs(a - KAPI) < 0.4 && b > 2.3 && b < 3.9)) return true; if (a > FA - 0.4 && a < 8 && b > HS - 0.1 && b < FB + 0.35) return false; if (a > HA - 0.4 && a < 9 && b > HB - 5 && b <= HS) return false; if (a > surA(b) - 0.5 && a < 16 && b > -4 && b < 24) return false; if (icte(HAZ, a, b)) return false; return undefined; },
    dolu: [Q(HA, FD, HB, HS), Q(FA, FD, HS, FB), pol([SUR[0], [12.4, -3.3], [10.2, 23.2], SUR[1]]), Q(K1[0] - 6.3, K1[0] + 6.3, K1[1] - 6.3, K1[1] + 6.3), Q(K2[0] - 7.6, K2[0] + 7.6, K2[1] - 7.6, K2[1] + 7.6)],
    sil: (b) => { const [a, c] = ab(...b.m); if (Math.hypot(a, c + 2) < 9) return true; return !!b.p?.some((q) => { const [x, y] = ab(...q); return Math.hypot(x - 2.4, y + 8.3) < 3; }); }, // iç sur haritada tek parça bina; yakındaki bölümü aşağıda yeniden çizilir
    alan: [["mezarlik", pol(HAZ)], ["tasZ", pol([[-6.7, -15], [-3.8, -15], [-3.8, 3.2], [6, 3.2], [4.8, 14], [2.4, 14], [2.9, 5.9], [-6.7, 5.9]])]],
    agac: [["servi", ...P(-9.4, -7.5), 0.72], ["servi", ...P(-12.6, -3.5), 0.8], ["servi", ...P(0.2, 19), 0.8], ["servi", ...P(-16.5, 4.5), 0.75], ["cam", ...P(-13.2, -9), 0.75], ["cam", ...P(-20.5, 14), 0.8]],
    yayDar: [-9, 12], bakis: { u: n, e: 0.22, d: 15 }, yuru: [...P(3.9, 11), ...P(3.4, 4)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = dik ? -0.22 : -0.55, l = Math.hypot(1, s); Object.assign(o.bakis, { u: [(n[0] + t[0] * s) / l, (n[1] + t[1] * s) / l], e: dik ? 0.42 : 0.24, d: dik ? 20.5 : 14.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-2.6, 12.6, 1.95), W(-1.6, 10.8, 1.8)], bak: W(0.4, 1, 2.3), ad: "Ebû Şeybe el-Hudrî Türbesi", yazi: "Türbe, Ayvansaray'da iki surun arasındaki Toklu Dede Haziresi'nde, sur duvarına yaslanmış küçük bir yapıdır. Kaynaklar Ebû Şeybe el-Hudrî'yi ensardan bir sahâbî olarak anar." },
    { yol: [W(-6.6, 7.4, 1.9), W(-8.2, 1.5, 1.95), W(-8.5, -2.9, 1.85)], bak: W(-4.4, -7.5, 1.75), ad: "Bitişikteki oda", yazi: "Kuzeydeki kapı, yanındaki Hamdullah el-Ensârî türbesine açılır. Kapıların üstündeki kitabeler fotoğraflarda okunamadığı için yerlerine dal bezemesi çizildi." },
    { yol: [W(-8.0, 3.2, 1.95), W(-4.6, 7.2, 1.95), W(0.6, 7.0, 1.8)], bak: W(3.1, 3.2, 1.75), ad: "Kapı", yazi: "Ebû Şeybe türbesinin mermer söveli kapısı doğu uçta, surun hemen yanındadır." },
    { yol: [W(2.9, 4.7, 1.7), W(KAPI, 3.2, FL + 1.6), W(KAPI, 2.2, FL + 1.6), W(0.2, 1.9, FL + 1.6), W(-2.5, 2.1, FL + 1.6), W(-2.9, 0.2, FL + 1.65), W(-3.05, -2.4, FL + 1.68)], bak: W(-0.6, -0.55, FL + 1.12), ad: "Türbenin içi", yazi: "Uzun sandukanın üstünde yeşil kadife örtü vardır. Arkadaki iki duvar surun ve burcun taşlarıdır. Üstünde enine şeritler hâlinde “Allah’tan başka ilâh yoktur, O apaçık gerçek hükümdardır” ve “Muhammed, sözünde duran, güvenilir Allah elçisidir” anlamındaki Arapça ibareler işlidir. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(3.7, 7.6), g, P(3.1, 3.2), "dua", cep ? "ceketli" : "amca", 1]];
  // Haritanın bu yöredeki bahçe duvarı çizgileri, aşağıda çizilen surların üstüne düşmesin (yalnız bu sahnenin kopyasında)
  if (S.v?.duvar) S.v = { ...S.v, duvar: S.v.duvar.flatMap(([c, H, q]) => { const L = [[]]; for (let i = 0; i + 1 < q.length; i += 2) { const [a, b] = ab(q[i], q[i + 1]); if (Math.hypot(a, b) < 62) { if (L[L.length - 1].length) L.push([]); } else L[L.length - 1].push(q[i], q[i + 1]); } return L.filter((p) => p.length > 3).map((p) => [c, H, p]); }) };
  ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return !(a > -30 && a < 18 && b > -26 && b < 40); });
  const T = takim(S, "eb", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu, izgara } = T; o.T_ = T;
  const Gy = (u, h, z = 0) => W(u, FB + z, h), Bt = (u, h, z = 0) => W(FA - z, u, h), Hm = (u, h, z = 0) => W(HA - z, u, h);
  const cev = (p) => [...p, p[0]].reverse(), hat = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return [l, (u, h, z = 0) => W(p[0] + d[0] * u - d[1] * z, p[1] + d[1] * u + d[0] * z, h)]; }; Object.assign(o, { cev, hat, Gy, Bt, Hm });

  /* ---------- Yapı ---------- */
  function pencere(M, u, y0, y1, w, gm = 0.15) { const p = D4(u - w / 2, u + w / 2, y0, y1), m = R.mermer; yanlar("ebMermer", M, cev(p), 0.04, -gm, kar(m[1], 0.8)); pano("ebCam", M, p, -gm); for (const [x, h, b, q] of [[u, y1, w + 0.44, 0.24], [u, y0 - 0.2, w + 0.44, 0.2], [u - w / 2 - 0.1, y0, 0.2, y1 - y0], [u + w / 2 + 0.1, y0, 0.2, y1 - y0]]) kutu("ebMermer", M, x, h, b, q, -0.05, 0.075, kar(sec(m), 0.98)); kutu("ebMermer", M, u, y1 + 0.2, w + 0.56, 0.07, -0.05, 0.13, m[1]); kutu("ebMermer", M, u, y0 - 0.06, w + 0.52, 0.06, -0.05, 0.13, m[1]); for (const [x, h, b, q] of [[u, y0, 0.07, y1 - y0], [u, y0 + (y1 - y0) * 0.62, w, 0.07], [u - w / 2 + 0.04, y0, 0.08, y1 - y0], [u + w / 2 - 0.04, y0, 0.08, y1 - y0], [u, y1 - 0.08, w, 0.08], [u, y0, w, 0.08]]) kutu("ebAhsap", M, x, h, b, q, -gm + 0.004, -gm + 0.045, R.dograma); izgara(M, u - w / 2, u + w / 2, y0, y1, -0.05, { a: 0.145, b: 0.16, q: 0.012, c: R.demir }); if (!cep) for (let i = 1; i < 7; i++) for (let j = 1; j < 12; j++) { const x = u - w / 2 + (w * i) / 7, h = y0 + ((y1 - y0) * j) / 12; cubuk(S, "ebDemir", M(x, h - 0.022, -0.045), M(x, h + 0.022, -0.045), 0.023, R.demir, 5); } }
  function kapiCer(M, u, y0, acik) { const w = KW, H = KH, m = R.mermer, p = D4(u - w / 2, u + w / 2, y0, y0 + H), kt = D4(u - 0.86, u + 0.86, y0 + H + 0.38, y0 + H + 1.02); yanlar(acik ? "ebMermerKapi" : "ebMermer", M, [...p, p[0]], 0.05, -0.35, kar(m[0], 0.82)); for (const s of [-1, 1]) kutu("ebMermer", M, u + s * (w / 2 + 0.13), y0 - 0.32, 0.26, H + 0.32, -0.06, 0.085, m[s > 0 ? 0 : 2]); kutu("ebMermer", M, u, y0 + H, w + 0.62, 0.36, -0.06, 0.1, m[1]); kutu("ebMermer", M, u, y0 + H + 0.3, w + 0.76, 0.07, -0.06, 0.17, m[1]); kutu("ebMermer", M, u, y0 + H + 0.02, w + 0.66, 0.035, -0.06, 0.125, kar(m[1], 0.9)); pano("ebKitabe", M, kt, 0.05, B1, (x, h) => [(x - u + 0.86) / 1.72, (h - y0 - H - 0.38) / 0.64]); yanlar("ebMermer", M, cev(kt), 0.05, 0, R.kitabe);
    const kanat = (F) => { pano("ebAhsap", F, D4(0, w / 2, 0, H), 0.02, R.kapi); pano("ebAhsap", (x, h, z = 0) => F(w / 2 - x, h, -z), D4(0, w / 2, 0, H), 0.02, R.kapi); for (const [h, b] of [[0.18, 0.5], [0.8, 0.28], [1.2, 0.82]]) { kutu("ebAhsap", F, w / 4, h, w / 2 - 0.16, b, 0.02, 0.034, kar(R.kapi, 0.72)); kutu("ebAhsap", F, w / 4, h + 0.05, w / 2 - 0.26, b - 0.1, 0.03, 0.046, kar(R.kapi, 1.12)); } };
    if (!acik) { for (const s of [0, 1]) kanat((x, h, z = 0) => M(u - w / 2 + s * (w / 2) + x, y0 + h, z - 0.24)); kutu("ebMermer", M, u + 0.07, y0 + 1.02, 0.04, 0.16, -0.22, -0.18, [0.75, 0.58, 0.26]); } else { kanat((x, h, z = 0) => M(u - w / 2 + 0.03 + z, y0 + h, -0.36 - x)); kanat((x, h, z = 0) => M(u + w / 2 - 0.03 - z, y0 + h, -0.36 - w / 2 + x)); }
    for (const [x, h, b, q] of [[u - w / 2 + 0.03, y0, 0.06, H], [u + w / 2 - 0.03, y0, 0.06, H], [u, y0 + H - 0.06, w, 0.06]]) kutu("ebAhsap", M, x, h, b, q, -0.3, -0.2, R.dograma); }
  const etek = (M, u0, u1) => pano("ebSiva", M, D4(u0, u1, 0, 0.16), 0.006, kar(R.siva, 0.72));
  function yapi() {
    const ust = SAC + 0.25, dl = (L, w, y0, y1) => L.map((u) => D4(u - w / 2, u + w / 2, y0, y1)), kb = HB + 1.15, pb = -5.75;
    pano("ebSiva", Gy, D4(FA, FD + 1.25, -0.3, ust), 0, R.siva, undefined, [...dl(PEN, PW, PY0, PY1), ...dl([KAPI], KW, FL, FL + KH)]); for (const u of PEN) pencere(Gy, u, PY0, PY1, PW); kapiCer(Gy, KAPI, FL, true); etek(Gy, FA, KAPI - 0.7);
    pano("ebSiva", Bt, D4(HS, FB, -0.3, ust), 0, R.siva, undefined, dl(BP, 0.95, PY0, PY1)); for (const u of BP) pencere(Bt, u, PY0, PY1, 0.95); etek(Bt, HS, FB); kutu("ebDemir", Bt, 0.05, 1.55, 0.5, 0.62, 0, 0.03, [0.1, 0.1, 0.1]); kutu("ebMermer", Bt, 0.05, 2.4, 0.55, 0.26, 0, 0.03, kar(R.mermer[1], 0.9));
    pano("ebSiva", Hm, D4(HB, HS, -0.3, ust + 0.1), 0, R.siva, undefined, [...dl([kb], KW, 0.2, 0.2 + KH), ...dl([pb], 1.1, PY0, PY1)]); pencere(Hm, pb, PY0, PY1, 1.1); kapiCer(Hm, kb, 0.2, false); etek(Hm, HB + 1.9, HS); pano("ebSiva", (u, h, z = 0) => W(u, HS + z, h), D4(HA, FA, -0.3, ust + 0.1), 0, kar(R.siva, 0.96)); pano("ebSiva", (u, h, z = 0) => W(-u, HB - z, h), D4(-3, -HA, -0.3, ust + 0.1), 0, kar(R.siva, 0.96));
    kutu("ebMermer", Hm, kb, -0.1, 1.75, 0.22, 0, 0.42, R.mermer[1]); kutu("ebMermer", Hm, kb, 0.1, KW, 0.1, -0.3, 0.1, R.mermer[2]);
    // Kapı önündeki mermer basamak ve iki yanındaki sekiler
    kutu("ebMermer", Gy, KAPI, -0.1, 1.25, 0.26, 0, 1.0, R.mermer[1]); kutu("ebMermer", Gy, KAPI, 0.16, KW + 0.1, 0.17, -0.36, 0.24, R.mermer[2]); for (const s of [-1, 1]) kutu("ebMermer", Gy, KAPI + s * 0.92, -0.1, 0.56, 0.5, 0, s < 0 ? 1.05 : 0.7, R.mermer[0]);
    // Bilgi levhaları (yazısız) ve dolap
    const lv = (M, u, z) => { pano("ebLevha", M, D4(u - 0.25, u + 0.25, 0.62, 1.95), z, B1, (x, h) => [(x - u + 0.25) / 0.5, (h - 0.62) / 1.33]); kutu("ebDemir", M, u, 0.62, 0.5, 1.33, z - 0.05, z - 0.004, [0.85, 0.85, 0.83]); for (const s of [-1, 1]) kutu("ebDemir", M, u + s * 0.2, 0, 0.04, 0.64, z - 0.045, z - 0.01, [0.85, 0.85, 0.83]); }; lv(Gy, 4.05, 0.32); lv(Hm, HB - 0.05, 0.6); kutu("ebDemir", Gy, 4.75, 0.25, 0.4, 0.75, 0.15, 0.4, [0.78, 0.74, 0.6]);
  }

  /* ---------- Hazire ---------- */
  function hazire() {
    S.b("ebDos").duz(pol([[-6.55, -14.8], [HA, -14.8], [HA, HS], [FA, HS], [FA, FB], [5.6, FB], [4.7, 14], [2.4, 14], [2.9, 5.6], [-6.55, 5.6]]).reverse(), null, g + 0.004, B1, 4);
    // Yolu hazireden ayıran geniş harpuştalı alçak duvar; z hazire yönünde
    const set = (p, q) => { const [l, M] = hat(p, q); for (const F of [M, (u, h, z = 0) => M(l - u, h, -0.42 - z)]) pano("ebKesme", F, D4(0, l, -0.3, 0.62), 0, [0.96, 0.93, 0.86], (u, h) => [u / 4, h / 4]); const m = Math.max(1, Math.round(l / 1.25)); for (let i = 0; i < m; i++) kutu("ebKesme", M, ((i + 0.5) * l) / m, 0.62, l / m - 0.012, 0.11, -0.5, 0.08, kar(sec(R.harpusta), 1.12 + r() * 0.1)); }; set([-6.6, -14.8], [-6.6, 5.66]); set([-6.6, 5.66], [2.9, 5.66]); set([2.9, 5.66], [2.35, 14]);
    const tip = ["levha", "kavuk", "silindir", "sekiz", "levha", "silindir"], on = (a, b) => a > -12 && a < 2.4 && b > 6.4 && b < 16; let k = 0; for (let i = 0; i < (cep ? 90 : 170); i++) { const a = -24 + r() * 26, b = -14 + r() * 35; if (!icte(HAZ, a, b) || (a > -7.6 && b < 6.8) || (on(a, b) && (b > 9.5 || r() < 0.5)) || (Math.hypot(a + 8.4, b + 1) < 3.4)) continue; const H = on(a, b) ? 0.5 + r() * 0.4 : 0.8 + r() * 0.95; dikTas(S, "ebDuz", P(a, b), g, [Math.cos(0.1 + r() * 0.3), Math.sin(0.2)], { tip: tip[k++ % 6], H, w: 0.11 + r() * 0.05, c: sec(R.mezar), r, cep });
      if (k % 3 === 0) { const L = 1.7 + r() * 0.4, q = 0.42, V = (x, h, z = 0) => W(a + x, b + z, h); for (const [x, w, z0, z1] of [[L / 2, L, -q, -q + 0.14], [L / 2, L, q - 0.14, q], [0.07, 0.14, -q, q], [L - 0.07, 0.14, -q, q]]) kutu("ebDuz", V, x, -0.05, w, 0.22, z0, z1, kar(sec(R.mezar), 0.92)); for (let j = 0; j < (cep ? 5 : 14); j++) ot(Y("Ot"), W(a + 0.2 + r() * (L - 0.4), b + (r() - 0.5) * 0.5, 0.02), 0.1 + r() * 0.18, r, r() < 0.25 ? R.cic : R.yaprak, 4); } }
    for (let i = 0; i < (cep ? 260 : 1300); i++) { const a = -22 + r() * 24.5, b = -13 + r() * 33; if (icte(HAZ, a, b)) ot(Y("Ot"), W(a, b, -0.02), 0.06 + r() * 0.2, r, R.ot, 4); } for (const [a, b] of [[-7.3, 1.2], [-7.4, -3.8], [-4.2, 6.5], [0.6, 6.5], [-7.4, -8.8]]) for (let j = 0; j < (cep ? 22 : 60); j++) ot(Y("Ot"), W(a + (r() - 0.5) * 0.8, b + (r() - 0.5) * 0.9, 0.1), 0.18 + r() * 0.26, r, r() < 0.4 ? R.cic : R.yaprak, 4); }
  o.yap = () => { yapi(); ebCati(S, o); ebCardak(S, o); ebSurlar(S, o); hazire(); (o.merkez === C ? esIc : ebIc)(S, o); }; // komşu odanın sahnesinde (hamdullah.js) bu odanın eski, hafif çizimi kalır
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Türbelere inen yolun kıyısındaki sokak feneri, genç serviler ve çiçekli yeşillik
    A.fener(P(-7.3, -11.4), { H: 3.4 });
    for (const [a, b] of [[-8.6, -5.4], [-8.8, -2.6], [-8.5, 0.4], [-8.9, 2.6]]) A.cali(P(a, b), { R: 0.55, H: 0.75, n: 480, b: 0.06, cicek: ["#c8325a", "#e07a94"].map(A.renk), co: 0.12 });
  });
}
