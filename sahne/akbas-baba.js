// AKBAŞ BABA TÜRBESİ (Sivas): iri moloz taşlı kare gövde, kiremit saçak, sekiz kenarlı alçak kasnak ve kiremit külah; önünde taş bahçe duvarı.
// Dayanak: Commons'taki iki serbest fotoğraf; ikisinin kamerası birlikte çözüldü. Ölçek haritadaki izle (5,4 × 6,6 m) kapı boyunun arası alındı. Kapının baktığı yön (batı-güneybatı) güneşten, arkadaki yapılardan ve saha direğinden çıkarıldı.
// Kapı ve penceresiz kuzey yüzü ile güney yüzü fotoğraftan; arka (doğu) yüzü tahmindir. İçinin fotoğrafı yoktur: ziyaret kapıda biter.
// Yerel eksen: (0,0) yapının ortası, u kapıya bakana göre sağa, d kapı yüzünden dışa, h kapı önündeki sekiden metre.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme, testere } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiT, kufekiM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM, kiremitYuz } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim } from "./bulut-k-moloz.js";
import { cevre as cevre30, direk as direk30, turler as turler30 } from "./bulut-c-cevre.js";

const AZ = 246, A = 3.11, B = 3.24, HT = 4.28, KAP = [-1.93, -1.27, 0.32, 1.86], PEN = [-0.2, 0.42, 0.78, 1.69], PW = [3.13, 3.75, 0.75, 1.69], AP = 2.78, DD = B + 1.6; // PW: güney yüzünde soldan
const R = { tas: T_(["#a59a89", "#8d8273", "#b5a994", "#7b7266", "#a89d89", "#9a8b74", "#b9ac92"]), harc: T_(["#ab9a86"])[0], kes: T_(["#bcab95", "#b0a08c", "#c6b8a4"]), kir: T_(["#70463a", "#80543f", "#613a30", "#8c6452", "#573c34"]), sac: T_(["#583a30", "#664336"]), sari: T_(["#96846e", "#887460", "#a4937e", "#7f6e60", "#a19687", "#7c746b"]), derz: T_(["#8e8c88"])[0], kap: T_(["#b4b2ac"])[0], yol: T_(["#a89c90", "#9c9086", "#b2a79b", "#a3968c"]), demir: T_(["#23211f"])[0], ahs: T_(["#5f3d22", "#6e4828", "#4e311b"]), ot: T_(["#4c6b30", "#5d7d3a", "#3d5828", "#7a8a4a"]), koyu: T_(["#15110e"])[0] };
const malz = (cep) => soMalzeme("akb", cep, 1983, (Y) => ({ akbTas: kufekiM(doku(Y(kufekiT(1984, 2)), { tam: true })), akbDemir: Mt({ roughness: 0.6, metalness: 0.35 }), akbAhsap: Mt({ roughness: 0.75 }), akbOt: Mt({ roughness: 0.95 }) }));

export function akbasBaba(S) {
  const cep = !!S.cep, r = rasgele(1750), g = S.ham(0, 0) + 0.18, M = cepheM([0, 0], AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
  const yer = (x, y, h) => { const [u, d] = ters(x, y), t = Math.max(0, Math.min(1, (u - 2.6) / 1.2)), z = g - 0.02 - 0.24 * t + (d > DD ? 0.12 * (1 - t) : 0), q = Math.min(1, Math.max(0, Math.hypot(x, y) - 10) / 8); return z + (h - z) * q * q * (3 - 2 * q); };
  const o = {
    C: [0, 0], g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(0, 0), yari: 4.6, on: yonV(AZ + 20), tepe: 7, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: [0, 0], y: 18 }, yayDar: [-8, 6], yer,
    serbest: (x, y) => { const [u, d] = ters(x, y); if (Math.abs(u) < A + 0.35 && Math.abs(d) < B + 0.35) return false; if (d > DD - 0.7 && d < DD + 0.3 + Math.max(0, u - 0.7) * 0.14 && !(u > -3.2 && u < -2.35) && u > -7 && u < 8.8) return false; return undefined; },
    dolu: [[Q(-A, -B), Q(A, -B), Q(A, B), Q(-A, B)]], alan: [["cim", [Q(-14, -14), Q(14, -14), Q(14, -3.6), Q(-14, -3.6)]], ["zemin", [Q(-12, -3.6), Q(12, -3.6), Q(12, 12), Q(-12, 12)]]], agac: [["cam", ...Q(11.5, -3), 1.2, "karacam"], ["cam", ...Q(-9, -10), 1.0, "karacam"]], sil: (b) => Math.hypot(...b.m) < 3.5, yuru: [...Q(-6, 7), ...Q(6, 7)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 18 : 20)), e: 0.1, d: k ? 17 : 11.5 }; }; o.bakisSec();
  const kx = (KAP[0] + KAP[1]) / 2;
  o.ziyaret = () => [
    { yol: [Wp(-7.5, 10, 1.6), Wp(-5.6, 9, 1.6)], bak: M(-0.4, 2.7, B - 1), ad: "Akbaş Baba Türbesi", yazi: "Akbaş Baba’nın kare gövdeli türbesi, Sivas’ta onun adını taşıyan parkın içindedir. Kaynağa göre yapı 18. yüzyıldandır ve 1996’da onarılmıştır. Kaba taş duvarların üstünde sekiz kenarlı alçak bir kasnak ve kiremit çatı vardır." },
    { yol: [Wp(-3.0, 7.4, 1.6), Wp(-2.85, B + 2.0, 1.55)], bak: M(kx, 1.25, B), ad: "Kapı", yazi: "Yuvarlak kemerli küçük kapı kesme taşla çevrilidir. Türbenin içinin fotoğrafı bulunamadığı için içi çizilmedi. Burada bir Fâtiha okunur." },
    { yol: [Wp(-2.85, B + 2.0, 1.55), Wp(5.5, 7.2, 1.6), Wp(7.6, 3.4, 1.5)], bak: M(A, 2.2, -0.4), ad: "Güney yüzü", yazi: "Taşlar sıra sıra, aralarında geniş harçla örülmüştür; bu yüzde demir parmaklıklı tek bir pencere vardır. Arka yüz fotoğraflarda görünmediği için sade çizildi." }
  ];
  o.insan = () => [];
  const T = takim(S, "akb", { r, L: R.tas, dz: R.harc }), { Y, pano, yanlar, izgara } = T, X = molozTakim(S, T, { on: "akb" }), Z = mezarTakim(S, "akb", M, { r }), { bx } = almasik(S, T, { tas: R.kes, tugla: R.kir, harc: R.harc }), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], sec = X.sec;
  const kem = (a, b, h0, h1, e = 0) => { const m = (a + b) / 2, w = (b - a) / 2 + e, y = h1 - (b - a) / 2, n = 12; return [[m - w, h0], [m + w, h0], ...Array.from({ length: n + 1 }, (_, i) => [m + w * Math.cos((i / n) * PI), y + w * Math.sin((i / n) * PI)])]; };
  // Kırık yüzlü küçük moloz: her taşın tepesi başka yerde, köşesi sivri; sıralar dalgalı, araları açık harç
  function kaba(N, h0, h1, D, boy, en) {
    pano("akbHarc", N, dg(0, N.l, h0, h1), -0.008, R.harc, undefined, D); const F = Y("Tas"), q0 = cep ? 1.5 : 1; let h = h0;
    while (h < h1 - 0.04) { const q = Math.min((boy[0] + r() * (boy[1] - boy[0])) * q0, h1 - h); let u = -r() * 0.1; while (u < N.l) { const w = (en[0] + r() * r() * (en[1] - en[0]) * 1.4) * q0, cx = u + w / 2, dal = 0.03 * Math.sin(cx * 1.9 + h * 3) + (r() - 0.5) * q * 0.3, cy = h + q / 2 + dal, a = w / 2 + 0.008, b = q * (0.47 + r() * 0.13); u += w; if (cx - a < 0 || cx + a > N.l || cy + b > h1 || D.some((d) => { const x = d.map((p) => p[0]), y = d.map((p) => p[1]); return cx + a > Math.min(...x) && cx - a < Math.max(...x) && cy + b > Math.min(...y) && cy - b < Math.max(...y); })) continue; const n = cep ? 5 : 6, f0 = r() * 2, V = Array.from({ length: n }, (_, i) => { const t = ((i + f0 + (r() - 0.5) * 0.6) / n) * 2 * PI, cs = Math.cos(t), sn = Math.sin(t), e = 0.8 + r() * 0.28; return [cx + Math.sign(cs) * Math.abs(cs) ** 0.7 * a * e, cy + Math.sign(sn) * Math.abs(sn) ** 0.7 * b * e]; }), kx = cx + (r() - 0.5) * a * 0.7, ky = cy + (r() - 0.3) * b * 0.6, kd = 0.016 + r() * 0.036, I = V.map(([x, y]) => [kx + (x - kx) * 0.62, ky + (y - ky) * 0.62, kd * (0.65 + r() * 0.5)]), c = kar(sec(R.tas), 1.0 + r() * 0.36), z = [r() * 3, r() * 3], uv = (p) => [z[0] + p[0] * 0.8, z[1] + p[1] * 0.8];
        for (let i = 0; i < n; i++) { const j = (i + 1) % n, alt = (V[i][1] + V[j][1]) / 2 < cy; F.dort(N(...V[i], -0.012), N(...V[j], -0.012), N(...I[j]), N(...I[i]), [...uv(V[i]), ...uv(V[j]), ...uv(I[j]), ...uv(I[i])], kar(c, alt ? 0.8 : 1.0)); } for (let i = 1; i + 1 < n; i += 2) { const j = [0, i, i + 1, Math.min(i + 2, n - 1)]; F.dort(...j.map((v) => N(...I[v])), j.flatMap((v) => uv(I[v])), c); } } h += q; }
  }
  function govde() {
    const ND = yuzN(M, [-A, B], [A, B]), NW = yuzN(M, [A, B], [A, -B]), NA = yuzN(M, [A, -B], [-A, -B]), NB = yuzN(M, [-A, -B], [-A, B]), dv = (N, D = []) => kaba(N, -0.6, HT, D, [0.125, 0.185], [0.11, 0.3]);
    const k0 = [KAP[0] + A, KAP[1] + A], p = [PEN[0] + A, PEN[1] + A], cr = (a, b, h0, h1, sa, sb, al, us) => dg(a - sa, b + sb, h0 - al, h1 + us), KC = cr(...k0, 0, KAP[3], 0.4, 0.42, 0.3, 0.42), PC = cr(...p, PEN[2], PEN[3], 0.16, 0.24, 0.1, 0.24), WC = cr(PW[0], PW[1], PW[2], PW[3], 0.2, 0.2, 0.2, 0.24);
    dv(ND, [KC, PC]); dv(NW, [WC]); dv(NA); dv(NB);
    // Köşelerdeki iri taşlar
    for (const [N, s] of [[ND, 0], [ND, 1], [NW, 0], [NW, 1], [NB, 0], [NB, 1], [NA, 0], [NA, 1]]) { let h = -0.3, i = s; while (h < HT - 0.15) { const q = Math.min(0.2 + r() * 0.22, HT - h), w = (i++ + (N === ND || N === NA ? 1 : 0)) % 2 ? 0.34 + r() * 0.12 : 0.18 + r() * 0.08, a = s ? N.l - w : 0.0, e = 0.012, b = a + w; X.cokgen("Tas", N, [[a + (s ? e : -0.02), h + e], [b - (s ? -0.02 : e), h + e], [b - (s ? -0.02 : e), h + q - e], [a + (s ? e : -0.02), h + q - e]], 0.03 + r() * 0.02, 0, kar(sec(R.tas), 0.95 + r() * 0.2)); h += q; } }
    // Kapı: kesme taş çerçeve, yuvarlak kemer, ahşap kanat
    { const [a, b] = k0, D = kem(a, b, KAP[2], KAP[3]), P = [KC[0], KC[1], KC[2], KC[3]], ic = [[a, KAP[2] - 0.32], [b, KAP[2] - 0.32], ...D.slice(2)]; pano("akbHarc", ND, [[P[0][0], P[0][1]], [ic[0][0], P[0][1]], ...ic.slice(2).reverse().map((q) => q), [b, P[0][1]], P[1], P[2], P[3]], 0.004, R.harc); const bl = (x0, x1, y0, y1) => bx("Tas", ND, x0 + 0.006, x1 - 0.006, y0 + 0.006, y1 - 0.006, -0.05, 0.02 + r() * 0.008, kar(sec(R.kes), 0.94 + r() * 0.12)); for (const [x0, x1] of [[P[0][0], a], [b, P[1][0]]]) { let h = P[0][1]; for (const q of [0.6, 0.55, 0.7]) { bl(x0, x1, h, Math.min(h + q, KAP[3] - 0.33)); h += q; } } const m = (a + b) / 2, w = (b - a) / 2, y = KAP[3] - w, st = P[2][1]; for (const s of [-1, 1]) { const q = Array.from({ length: 9 }, (_, i) => { const f = (i / 8) * PI / 2; return [m + s * w * Math.cos(f), y + w * Math.sin(f)]; }), dis = s < 0 ? P[0][0] : P[1][0], V = [[dis, y], ...q, [m, st], [dis, st]]; pano("akbTas", ND, s < 0 ? V : V.slice().reverse(), 0.026, kar(R.kes[s < 0 ? 0 : 2], 1)); }
      yanlar("akbTas", ND, [...D, D[0]].reverse(), 0.025, -0.3, R.kes[1]); pano("akbAhsap", ND, D, -0.17, R.ahs[0]); for (let i = 1; i < 5; i++) bx("Ahsap", ND, a + ((b - a) * i) / 5 - 0.005, a + ((b - a) * i) / 5 + 0.005, KAP[2], y, -0.17, -0.164, R.ahs[2]); for (const h of [KAP[2] + 0.05, KAP[2] + 0.62, y - 0.02]) bx("Ahsap", ND, a, b, h, h + 0.09, -0.17, -0.145, R.ahs[1]); Z.sil("Demir", M.ters(...ND(b - 0.09, 0, -0.13).slice(0, 2))[0], M.ters(...ND(b - 0.09, 0, -0.13).slice(0, 2))[1], [[0.02, KAP[2] + 0.72], [0.024, KAP[2] + 0.75], [0.004, KAP[2] + 0.78]], R.demir, 8); bx("Tas", ND, a - 0.12, b + 0.12, KAP[2] - 0.32, KAP[2], -0.28, 0.16, R.kes[1]); bx("Tas", ND, a - 0.25, b + 0.25, -0.3, 0.14, 0, 0.42, R.kes[0]); }
    // Pencereler
    for (const [N, a, b, h0, h1, C] of [[ND, p[0], p[1], PEN[2], PEN[3], PC], [NW, ...PW, WC]]) { const D = dg(a, b, h0, h1); for (const [x0, x1, y0, y1] of [[C[0][0], a, C[0][1], C[2][1] - 0.22], [b, C[1][0], C[0][1], C[2][1] - 0.22], [a, b, C[0][1], h0], [C[0][0], C[1][0], C[2][1] - 0.22, C[2][1]]]) bx("Tas", N, x0 + 0.004, x1 - 0.004, y0 + 0.004, y1 - 0.004, -0.06, 0.03, kar(sec(R.kes), 0.95)); yanlar("akbTas", N, [...D, D[0]].reverse(), 0.02, -0.3, R.kes[1]); pano("akbDuz", N, D, -0.3, R.koyu); izgara(N, a, b, h0, h1, -0.1, { a: 0.12, b: 0.14, q: 0.009, c: R.demir }); }
    // Sayaç kutusu ve direk borusu
    bx("Duz", ND, 0.48, 0.74, 1.6, 1.94, 0.02, 0.16, T_(["#c9c7c0"])[0]); cubuk(S, "akbDemir", ND(0.6, 1.6, 0.08), ND(0.6, 0, 0.08), 0.02, T_(["#5d5f62"])[0], 6);
    // Alt saçak: testere dişi, kiremit etek
    const sacak = (P, h, e) => { const n = P.length; for (let i = 0; i < n; i++) { const N = yuzN(M, P[i], P[(i + 1) % n]); testere({ ...T, sec, r, cep, Y }, (u, hh, d) => N(u, hh, d), -0.06, N.l + 0.06, h, { d0: 0, d1: 0.13, b: 0.075, a: 0.17, K: R.sac }); bx("Tugla", N, -0.12, N.l + 0.12, h + 0.075, h + 0.115, -0.05, 0.15, R.sac[0]); } }, G4 = (q) => [[-A - q, B + q], [A + q, B + q], [A + q, -B - q], [-A - q, -B - q]], sek = (q, k = (AP + q) / AP) => { const t = AP * Math.tan(PI / 8), a = AP; return [[-t, a], [t, a], [a, t], [a, -t], [t, -a], [-t, -a], [-a, -t], [-a, t]].map(([x, y]) => [x * k, y * k]); };
    sacak(G4(0), HT, 0); const e = 0.24, dis = G4(e), ic = G4(-0.55), z0 = HT + 0.15, z1 = HT + 0.5, op = { en: 0.17, q: 0.058 }; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; kiremitYuz(S, "akbKiremit", M(dis[i][0], z0, dis[i][1]), M(dis[j][0], z0, dis[j][1]), M(ic[j][0], z1, ic[j][1]), M(ic[i][0], z1, ic[i][1]), R.kir, r, op); cubuk(S, "akbKiremit", M(dis[i][0], z0 + 0.05, dis[i][1]), M(ic[i][0], z1 + 0.06, ic[i][1]), 0.085, R.kir[1], 7); }
    Y("Kiremit").dort(M(ic[0][0], z1 - 0.01, ic[0][1]), M(ic[1][0], z1 - 0.01, ic[1][1]), M(ic[2][0], z1 - 0.01, ic[2][1]), M(ic[3][0], z1 - 0.01, ic[3][1]), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kir[0], 0.8));
    // Sekiz kenarlı kasnak ve külah
    const K = sek(0), HK = 5.3; for (let i = 0; i < 8; i++) X.duvar(yuzN(M, K[i], K[(i + 1) % 8]), { P: dg(0, 2 * AP * Math.tan(PI / 8), HT + 0.1, HK), tas: R.tas, tugla: R.tas, harc: R.harc, boy: [0.16, 0.27], en: [0.18, 0.5], duz: 0.05, ek: 0.028 }); sacak(K, HK, 0); { const D = sek(0.28), h0 = HK + 0.15, t = M(0, 6.98, 0); for (let i = 0; i < 8; i++) { const a = D[i], b = D[(i + 1) % 8]; kiremitYuz(S, "akbKiremit", M(a[0], h0, a[1]), M(b[0], h0, b[1]), t, t, R.kir, r, op); cubuk(S, "akbKiremit", M(a[0], h0 + 0.05, a[1]), M(0, 7.02, 0), 0.08, R.kir[1], 7); } Z.sil("Kiremit", 0, 0, [[0.2, 6.9], [0.16, 7.06], [0.06, 7.12], [0.001, 7.13]], R.kir[0], 12); }
  }
  function bahce() {
    const yo = (u0, u1, d0, d1, h, si = [0.5], en = [0.5, 0.95]) => X.kesme((s, t, k = 0) => M(s, h + k, -t), { P: dg(u0, u1, -d1, -d0), sira: si, harc: T_(["#7d766d"])[0], en, renk: () => sec(R.yol) });
    // Kapı önündeki seki ve güneydeki alçak taş döşeme
    yo(-6.5, 3.0, B, DD - 0.45, 0.0); Z.kesit("Tas", 2.96, 3.0, B, DD - 0.45, [[0, -0.3], [0, 0]], R.yol[0]); yo(3.0, 9.0, -7.5, 9.5, -0.24, [0.55, 0.48]); X.kesme((s, t, k = 0) => M(s, 0.12 + k, -t), { P: dg(-9, 3.0, -9.5, -(DD + 0.02)), sira: [0.12], harc: T_(["#6c6560"])[0], en: [0.2, 0.24], renk: () => kar(T_(["#85766f"])[0], 0.9 + r() * 0.2) }); Z.kesit("Tas", 2.96, 3.0, DD, 9.5, [[0, -0.3], [0, 0.12]], R.yol[1]);
    // Bahçe duvarı: sarı iri taş, kabarık gri derz, beton kapak
    const duv = (u0, u1, d0, d1, h0, h1, h2 = h1, sk = 0) => { const P4 = [[u0, d1], [u1, d1 + sk], [u1, d0 + sk], [u0, d0]], kay = (u) => (u > (u0 + u1) / 2 ? sk : 0); for (let i = 0; i < 4; i++) { const a = P4[i], b = P4[(i + 1) % 4], N = yuzN(M, a, b), y = (q) => h1 + ((h2 - h1) * (q - u0)) / (u1 - u0); X.duvar(N, { P: [[0, h0], [N.l, h0], [N.l, y(b[0])], [0, y(a[0])]], tas: R.sari, tugla: R.sari, harc: R.derz, boy: [0.26, 0.42], en: [0.26, 0.55], duz: 0.1, ek: 0.012 }); } const q = 0.06, c = R.kap, p = (u, h, d) => M(u, h + (u < (u0 + u1) / 2 ? h1 : h2), d + kay(u)), F = Y("Beton"), a = u0 - q, b = u1 + q, e = d1 + q, f = d0 - q, uv = [0, 0, u1 - u0, 0, u1 - u0, 0.4, 0, 0.4]; F.dort(p(a, 0.09, e), p(b, 0.09, e), p(b, 0.09, f), p(a, 0.09, f), uv, c); for (const [s, t] of [[[a, e], [b, e]], [[b, e], [b, f]], [[b, f], [a, f]], [[a, f], [a, e]]]) F.dort(p(s[0], 0, s[1]), p(t[0], 0, t[1]), p(t[0], 0.09, t[1]), p(s[0], 0.09, s[1]), uv, kar(c, 0.85)); };
    duv(-6.4, -3.45, DD - 0.42, DD, -0.4, 1.36); duv(-2.1, 0.75, DD - 0.42, DD, -0.4, 1.36); duv(0.75, 8.4, DD - 0.4, DD - 0.02, -0.5, 1.02, 0.72, 1.05); duv(-6.4, -5.98, -4, DD - 0.42, -0.4, 1.3); duv(-5.98, -A - 0.05, B - 0.42, B - 0.02, -0.3, 1.24);
    duv(3.9, 9.0, -7.3, -6.9, -0.5, 0.72); duv(3.3, 3.72, -7.3, -6.9, -0.5, 0.9); Z.blok("Tas", 3.0, 3.9, -7.2, -6.4, -0.4, -0.06, R.yol[1]);
    // Duvar diplerindeki otlar
    const n = cep ? 0.4 : 1; for (const [u0, u1, d0, d1, k, z, b] of [[A + 0.05, A + 0.55, -B, B + 0.3, 210, -0.24, 0.17], [-0.6, A, B + 0.05, B + 0.4, 110, 0, 0.17], [-6, 0, DD + 0.02, DD + 0.25, 60, 0.12, 0.16], [0.7, 7.0, DD + 0.0, DD + 0.25, 90, -0.1, 0.2], [3.2, 8.5, -6.5, 8, 60, -0.24, 0.07]]) for (let i = 0; i < k * n; i++) { const q = M(u0 + r() * (u1 - u0), z, d0 + r() * (d1 - d0)); ot(Y("Ot"), q, b * (0.6 + r() * 0.8), r, R.ot, 6); }
  }
  o.yap = () => { turler30(S, o); const bos = (x, y) => { const [u, d] = ters(x, y); return u > -8 && u < 9.5 && d > -8 && d < 9.5; }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => { const [u, v] = ters(x, y); return !(v > -B - 0.1 && v < 9.6 && u > -9 && u < 9) && !(Math.abs(u) < A + 0.1 && Math.abs(v) < B + 0.1); }); return d; }; } ayikla(S, o, (x, y) => !bos(x, y)); govde(); bahce(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    cevre30(S, K30, { agac: [["karacam", 11, -1.2, 1.15], ["karacam", 13.4, -4.6, 1.3], ["karacam", 9.6, -7.8, 1.2], ["karacam", 3, -12, 1.15], ["ihlamur", -6.4, -7.4, 1.1]], sil: (a, b) => a > -10 && a < 13 && b > -14 && b < 9 });
    { const c = T_(["#4a4d50"])[0], a = 5.2, b = -17, H = 12.5; direk30(S, K30, "akbDemir", a, b, 0, H, 0.12, c); S.torna("akbDemir", Q(a, b), [[0.75, g + H - 0.75], [0.8, g + H - 0.7], [0.8, g + H - 0.62], [0.05, g + H - 0.6]], 12, c); for (let i = 0; i < 6; i++) { const f = i * PI / 3, u = a + 0.72 * Math.cos(f), d = b + 0.72 * Math.sin(f); Z.blok("Demir", u - 0.17, u + 0.17, d - 0.14, d + 0.14, H - 0.6, H - 0.2, T_(["#c9ccce"])[0]); } }
  }
  return o;
}
