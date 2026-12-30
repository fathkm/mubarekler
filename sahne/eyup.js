// EYÜP SULTAN (Ebû Eyyûb el-Ensârî hazretleri) TÜRBESİ, camisi ve iç avlusu
// Dayanak: M. Kuvvet'in tezindeki rölöve planı (Selçuk Üni. 2019; yalnız ölçü ve yerleşim), OpenStreetMap sınırları, Wikimedia Commons'taki serbest fotoğraflar. Yükseklikler fotoğraf oranından kestirildi.
// P(a,b): cami eksenli avlu düzlemi (b: camiden türbeye doğru). Q(a,b): sekizgen türbenin kendi ekseni.
import * as THREE from "three";
import { renk, B, uz, ccw, ofset, cokgenP, temel, cepheYap, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, kemerN, icKubbe, yum } from "./bursa-ortak.js";
import { eyMalzeme, eyIc, eyCanli } from "./eyup-ic.js";

export const DUV = { w0: -12.4, w1: 5.9, x: (a) => a + 3.25, pen: [-7.2, -5.4, -3.65, -1.9, -0.15, 1.6, 3.3], hacet: -1.85, kapi: 1.6, kafes: -10.4, kadem: -6.9 };
export const kasPen = (w, y, h, x = 0) => { const r = w / 2, k = [[-1, 0], [1, 0], [1, 0.72], [0.94, 0.78], [0.8, 0.82], [0.72, 0.88], [0.5, 0.93], [0.24, 0.965], [0, 1], [-0.24, 0.965], [-0.5, 0.93], [-0.72, 0.88], [-0.8, 0.82], [-0.94, 0.78], [-1, 0.72]]; return k.map(([a, b]) => [x + a * r, y + b * h]); };
export const basik = (w, y, h, x = 0, n = 12, s = 0.24) => { const r = w / 2, L = [[x - r, y], [x + r, y]]; for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI; L.push([x + r * Math.cos(t), y + h - w * s + w * s * Math.sin(t)]); } return L; };
const ters = (p) => p.slice().reverse();

export function eyup(S) {
  const O = [13.8, -16.65], f = [-0.559, 0.829], s = [0.829, 0.559], P = (a, b) => [O[0] + s[0] * a + f[0] * b, O[1] + s[1] * a + f[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), pab = (x, y) => [(x - O[0]) * s[0] + (y - O[1]) * s[1], (x - O[0]) * f[0] + (y - O[1]) * f[1]];
  const C = [-1.41, 4.06], e = [Math.cos(Math.PI / 6), 0.5], n = [-0.5, e[0]], Q = (a, b) => [C[0] + e[0] * a + n[0] * b, C[1] + e[1] * a + n[1] * b], qab = (x, y) => [(x - C[0]) * e[0] + (y - C[1]) * e[1], (x - C[0]) * n[0] + (y - C[1]) * n[1]];
  const AP = 4.5, IA = 3.385, A0 = Math.PI / 6 + Math.PI / 8, D = cokgenP(C, AP / Math.cos(Math.PI / 8), 8, A0), cok = (a, b) => { let q = -99; for (let k = 0; k < 8; k++) q = Math.max(q, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return q; };
  const g = S.h(...P(0, 8)), y0 = g + 0.06, y1 = g + 0.42, HW = 6.75, HO = 9.25; let kat = y0;
  // Duvarın iç çizgisinde, Q ekseninde a'sı verilen nokta
  const icHat = (a) => { let t = -10; for (let i = 0; i < 30; i++) t += a - qab(...P(t, 16.8))[0]; return P(t, 16.8); };
  const HOL = [icHat(-6.75), icHat(6.4), Q(6.4, -6.2), Q(4.85, -6.2), Q(4.85, -1.6), Q(4.6, -1.6), Q(4.6, -1.905), Q(1.905, -4.6), Q(-1.905, -4.6), Q(-4.6, -1.905), Q(-4.6, -1.6), Q(-6.75, -1.6)];
  const DIS = [P(-9.05, 16), P(9, 16), Q(10.05, -0.8), Q(AP, -0.8), Q(AP, 1.86), Q(1.86, AP), Q(-1.86, AP), Q(-AP, 1.86), Q(-AP, -0.7), Q(-7.35, -0.7)];
  const serbest = (x, y) => {
    const [a, b] = pab(x, y), [p, q] = qab(x, y), c = cok(p, q);
    if (b > 15.9 && b < 16.95 && Math.abs(a - DUV.kapi) < 0.42) { kat = y0; return true; }
    if (Math.abs(p) < 0.62 && q > -4.9 && q < -2.9) { kat = q > -4.05 ? y1 : q > -4.4 ? y0 + 0.2 : y0; return true; }
    if (c < IA - 0.32) { kat = y1; const kx = p - 2.55, ky = q - 1.75; return !(Math.abs(p) < 1.95 && Math.abs(q) < 1.22) && Math.hypot(kx, ky) > 0.75; }
    if (c < AP + 0.45 && b > 16) return false;
    if (b > 16.8 && p > -6.75 && p < 6.4 && q < -1.6 && (p < 4.85 || q < -6.2)) { kat = y0; return b > 17.15 && p > -6.4 && p < 4.5 && q < -1.95; }
    if (b > 15.65 && b < 17 && a > -20.9 && a < 9) return false;
    if (a > -4.6 && a < 6.2 && b > 6.3 && b < 11.9) return false;
    return undefined;
  };
  const W = (q, h) => [...q, g + h], T1 = B, T2 = renk("#ded8ca"), KU = renk("#8d9195"), KZ = renk("#4c1f19"), SF = { a0: -4, a1: 5.6, b0: 6.7, b1: 11.5 };
  const cinar = [[...P(-1.1, 9.4), 1.75], [...P(3.6, 9), 1.05]];
  const o = {
    merkez: C, yari: 7, on: [-f[0], -f[1]], duz: [60, 90], tepe: 13, serbest, get icKat() { return kat; }, icMerkez: C, T: Q, P, Q, pab, qab, g, y0, y1, HOL, IA, A0, HW, eskiMezar: true,
    sil: (b) => b.ad === "Eyüp Sultan Camii" || b.parca || (b.A < 32 && b.h > 10 && b.d < 50) || b.tur === "roof" || uz(b.m || [999, 999], C) < 7,
    dolu: [dk(-21, 21, -30.5, 0), dk(-21, -20, 0, 6.3), dk(-21, -20, 9.7, 16), dk(20, 21, 0, 6.3), dk(20, 21, 9.7, 16), dk(-21, DUV.w0, 15.8, 16.6), dk(9, 21, 15.8, 16.6), ccw(DIS), dk(SF.a0, SF.a1, SF.b0, SF.b1)],
    vakit: "ogle", alan: [["mezarlik", ccw([P(-21, 16.6), P(-26, 24), P(-22, 46), P(2, 52), P(20, 40), P(22, 16.6)])], ["mermerZ", dk(-21, 21, 0, 16)], ["mermerZ", ccw([P(-21, 16), P(-21, -31), P(-58, -31), P(-64, 0), P(-48, 20)])]],
    bakis: { u: [-0.08, -0.997], e: 0.348, d: 18.8 }, hedefKay: [1.13, -6.09], yuru: [...P(-8.4, 7.4), ...P(-1.5, 16)],
    agac: [...cinar.map((q) => ["cinar", ...q]), ["cinar", ...P(-31, -8), 1.5], ["cinar", ...P(-40, 4), 1.4], ["cinar", ...P(-33, 11), 1.3], ["servi", ...Q(9, 7), 1.3], ["servi", ...Q(-9.5, 6), 1.35], ["servi", ...Q(-3, 10), 1.2], ["servi", ...Q(5, 12), 1.4], ["servi", ...Q(14, 1), 1.1], ["servi", ...Q(-14, 1), 1.2]],
    icMalzeme: eyMalzeme, icCanli: (K, sahne) => { const c = eyCanli(o, S, K, sahne), yak = c.yak; c.yak = function (...q) { yak.apply(this, q); salin(sahne); }; return c; }, engeller: []
  };
  // Dik telefon ekranında caminin revak çatısı görüşü kapatmasın: daha yüksekten ve uzaktan bakılır
  o.bakisSec = () => { if (globalThis.innerWidth < globalThis.innerHeight * 0.8) { Object.assign(o.bakis, { u: [-0.166, -0.986], e: 0.6, d: 30 }); o.hedefKay = [1.8, -4.4]; } }; o.bakisSec();
  // Yatay ekranda avlunun batı ucundan, revak sütunlarının, sebilin ve büyük çınarın önünden bakılır: çinili duvar ve kubbe bütün görünür.
  // "Etrafında dön" bu yüzden dar bir salınımdır: iki yanda revak çatısı ve büyük çınar görüşü kapatır, çinili duvar hep önde kalır. Dik ekranda yukarıdan bakılır, salınım daha geniştir.
  let A1D = 0.08; const sal = { t: 0, y: 1, a: null }, A0D = -0.02, tur = Math.PI * 2;
  function salin(sahne) {
    const T = sahne.u.uT.value, dt = Math.max(0, Math.min(0.05, T - sal.t)), k = sahne.k.position, h = sahne.o.target; sal.t = T;
    if (sahne.kip !== "kus" || sahne.gir || !sahne.o.autoRotate) { sal.a = null; return; }
    A1D = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 0.16 : 0.045;
    const x = k.x - h.x, z = k.z - h.z, m = Math.atan2(o.bakis.u[0], -o.bakis.u[1]), R0 = Math.hypot(x, z);
    if (sal.a === null) { let a = (((m - Math.atan2(x, z)) % tur) + tur) % tur; if (a > tur - 0.03) a = 0; if (a > A1D) return; sal.a = a; sal.y = 1; sal.R = R0; sal.h = k.y; sal.yat = 0; } // çınarın önündeyse kendi dönüşü çıkarır
    const u = sal.y > 0 ? A1D - sal.a : sal.a - A0D, v = 0.044 * Math.min(1, 0.06 + u / 0.25); sal.a += sal.y * v * dt; if (sal.a >= A1D - 0.004) sal.y = -1; else if (sal.a <= 0) sal.y = 1;
    const q = Math.max(0, Math.min(1, sal.a / 0.4)), ac = sal.yat * q * q * (3 - 2 * q), R1 = sal.R * (1 + 0.42 * ac); // yatayda alçak açılıştan uzaklaşıp yükselir: çatılar ve serviler önü kapatmaz
    k.x = h.x + R1 * Math.sin(m - sal.a); k.z = h.z + R1 * Math.cos(m - sal.a); k.y = sal.h + 10 * ac; sahne.k.lookAt(h);
  }
  o.ziyaret = () => [
    { yol: [W(P(-9.4, 6.6), 2.9), W(P(-6.6, 8.6), 1.7)], bak: W(P(-2.2, 16), 3.3), ad: "Çinili avlu duvarı", yazi: "Türbenin avluya bakan duvarı baştan başa çiniyle kaplıdır. Panoların her biri ayrı desendedir. Çiniler farklı yüzyıllara aittir." },
    { yol: [W(P(-5.6, 12.6), 1.65), W(P(-3.2, 13.4), 1.65)], bak: W(P(DUV.hacet, 16), 2.1), ad: "Hacet penceresi", yazi: "Sultan I. Ahmed devrinde 1613-14'te açıldı. Gelenler yüzyıllardır bu pencerenin önünde dua eder." },
    { yol: [W(P(-0.6, 13.6), 1.65), W(P(DUV.kapi, 14.4), 1.66), W(P(DUV.kapi, 17.3), 1.72), W(Q(1.6, -7.2), 1.74)], bak: W(Q(-3.4, -6.4), 2.4), ad: "Ziyaretçi holü", yazi: "Türbeyi önden ve yanlardan saran holü de 1607-08'de I. Ahmed yaptırdı. Duvarlarında dört yüzyılın çinileri yan yanadır." },
    { yol: [W(Q(-3.2, -7.6), 1.74)], bak: W(P(DUV.kadem, 16.8), 1.75), ad: "Kadem-i Şerif", yazi: "Peygamber Efendimiz'in ayak izi olarak hürmet edilen taş, 1731'de Sultan I. Mahmud tarafından buraya konuldu." },
    { yol: [W(Q(0, -7.3), 1.75)], bak: W(Q(0, -3.9), 2.7), ad: "Türbenin kapısı", yazi: "Kapının üstünde kelime-i tevhid ve Lafza-i Celâl ile Peygamber Efendimiz'in adı yazılıdır. Sekizgen türbeyi Fatih Sultan Mehmed yaptırdı." },
    { yol: [W(Q(0, -5), 1.78), W(Q(0, -3.6), 2.1), W(Q(0.9, -2.2), 2.12)], bak: W(Q(-0.2, 0.2), 1.75), ad: "Huzurda", yazi: "Ebû Eyyûb el-Ensârî hazretleri, hicrette Peygamber Efendimiz'i Medine'de evinde misafir eden sahâbîdir. Gümüş şebekeyi 1792-93'te Sultan III. Selim yaptırdı." },
    { yol: [W(Q(2.3, -1.6), 2.1), W(Q(2.35, 0.2), 2.08)], bak: W(Q(3.1, 2.1), 1.5), ad: "Kuyu", yazi: "Köşedeki kuyunun bileziğini ve çevresini 1607-08'de Sultan I. Ahmed düzenletti." },
    { yol: [W(Q(1.6, 2.2), 2.1), W(Q(-1.9, 2.3), 2)], bak: W(Q(0.4, -3.2), 4.7), ad: "Âyet kuşağı", yazi: "Lacivert çini kuşakta Tevbe Sûresi'nin 117-120. âyetleri yazılıdır. Âyetler, Allah Resûlü'nden geri kalmayan Medinelileri anlatır." }
  ];
  o.insan = () => [[...Q(-0.9, -2.35), y1, Q(0, 0), "dua", "amca", 1], [...Q(-1.6, -7.4), y0, Q(0, -3), "dua", "hanim", 1], [...P(-2.9, 13.9), S.h(...P(-2.9, 13.9)), P(DUV.hacet, 16), "dua", "genc"], [...P(-1.1, 13.4), S.h(...P(-1.1, 13.4)), P(DUV.hacet, 16), "dua", "hanim"], [...P(-9.6, 9.5), S.h(...P(-9.6, 9.5)), P(-3, 16), "bagli", "amca"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = pab(x, y), [p, q] = qab(x, y); return !(a > -21 && a < 21 && b > -31 && b < 16.8) && !(p > -8.5 && p < 11.5 && q > -10 && q < 6.5); }); turbe(); duvar(); sacak(); sebil(); sofa(); avlu(); cami(); meydan(); eyIc(S, o); };

  /* ---------- Sekizgen türbe ve etrafındaki alçak kütle ---------- */
  function turbe() {
    temel(S, "eyTas", ofset(D, 0.25), g); 
    D.forEach((a, i) => {
      const b = D[(i + 1) % 8], F = yuz(S, a, b, g), l = F.l, hw = l / 2, acik = [0, 1, 2, 3, 7].includes(i), L = []; if (!acik) { cepheYap(S, "eyTas", a, b, g + 6.9, HO - 6.9, [], { r: T1, kalin: 0.4, cam: false }); return; } F.kutu("eyTas", 0, 0, 0.11, l + 0.18, 0.55, 0.22, T2);
      if (acik) L.push({ x: hw, w: 1.2, y: 1.15, h: 2.05, t: "duz", c: "#ece7dc", cm: "eyMermer", cg: 0.2, cik: 0.05, iz: "yok" }); L.push({ x: hw, w: 0.95, y: 5.25, h: 1.85, t: "sivri", c: null, iz: "yok" }); cepheYap(S, "eyTas", a, b, g, HO, L, { r: T1, kalin: 0.4, cam: false });
      if (acik) { F.dik("eyGolge", -0.6, 0.6, 1.15, 3.2, -0.2); for (let k = 0; k <= 6; k++) cubuk(S, "demir", F.V(-0.54 + k * 0.18, 1.15, -0.06), F.V(-0.54 + k * 0.18, 3.2, -0.06), 0.016, renk("#24302b")); for (let k = 1; k < 11; k++) cubuk(S, "demir", F.V(-0.6, 1.15 + k * 0.186, -0.06), F.V(0.6, 1.15 + k * 0.186, -0.06), 0.016, renk("#24302b")); }
      F.dik("eyGolge", -0.48, 0.48, 5.25, 7.1, -0.24); F.dik("eyPetek", -0.48, 0.48, 5.25, 7.1, -0.12, [0, 0, 0.95 * 2, 1.85 * 2]);
      for (const [k, z, w] of [[0.22, 0.05, 0.1], [0.42, 0.03, 0.07]]) { const x = hw - k; for (const q of [-1, 1]) F.kutu("eyTas", q * x, 0.6, z / 2, w, HO - 1.3 - k, z, T2); F.kutu("eyTas", 0, HO - 0.75 - k, z / 2, 2 * x, w, z, T2); }
      F.kutu("eyTas", 0, 4.45, 0.03, l - 0.9, 0.12, 0.07, T2);
    });
    for (const [y, h, c, ad] of [[HO - 0.5, 0.14, 0.09, "eyTas"], [HO - 0.36, 0.16, 0.18, "eyTas"], [HO - 0.2, 0.16, 0.3, "eyTas"], [HO - 0.04, 0.08, 0.4, "kursun"]]) S.silme(ad, D, g + y, h, c, ad === "kursun" ? KU : T2);
    { const o2 = ofset(D, 0.4), nk = 64, r1 = 4.42; for (let i = 0; i < nk; i++) { const c = (t) => { const w = (((t - Math.PI / 6) % (Math.PI / 4)) + Math.PI / 4 + Math.PI / 8) % (Math.PI / 4) - Math.PI / 8, r = (AP + 0.4) / Math.cos(w); return [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)]; }, t0 = (i / nk) * 6.28319, t1 = ((i + 1) / nk) * 6.28319, q = (t) => [C[0] + r1 * Math.cos(t), C[1] + r1 * Math.sin(t)]; S.b("kursun").dort([...c(t0), g + HO + 0.04], [...c(t1), g + HO + 0.04], [...q(t1), g + HO + 0.34], [...q(t0), g + HO + 0.34], [i / 4, 0, (i + 1) / 4, 0, (i + 1) / 4, 0.3, i / 4, 0.3]); } }
    // Dikiş dikiş kurşun kaplı basık kubbe
    { const y = g + HO + 0.32, r = 4.42, H = 3.35; S.kubbe(C, y, r, H, 64); for (let i = 0; i < 32; i++) { const t = (i / 32) * 6.28319; let p = null; for (let k = 0; k <= 11; k++) { const w = (k / 12) * 1.5708, q = r * Math.cos(w) + 0.012, z = [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), y + H * Math.sin(w) + 0.012]; if (p) cubuk(S, "kursun", p, z, 0.028, KU, 5); p = z; } } for (const k of [0.33, 0.66]) { const w = k * 1.35; S.torna("kursun", C, [[r * Math.cos(w) + 0.03, y + H * Math.sin(w) - 0.02], [r * Math.cos(w) + 0.03, y + H * Math.sin(w) + 0.03]], 64, KU); } S.alem(C, y + H - 0.05, 0.95); }
    // Holü ve sebili örten alçak kütlenin duvarları
    const dv = [[P(9, 16), Q(10.05, -0.8), [2.2, 5.2]], [Q(10.05, -0.8), Q(AP, -0.8), [1.6, 4]], [Q(-AP, -0.7), Q(-7.35, -0.7), [1.4]], [Q(-7.35, -0.7), P(-9.05, 16), [2.5, 4.95, 7.4]]];
    temel(S, "eyTas", ccw(DIS), g); dv.forEach(([a, b, xs], k) => { const F = yuz(S, a, b, g); cepheYap(S, "eyTas", a, b, g, HW, xs.flatMap((x) => [{ x, w: 1.25, y: 0.95, h: 1.9, t: "duz", c: "#ece7dc", cm: "eyMermer", cg: 0.18, iz: "lokma", ir: "#24302b", ara: 0.18 }, { x, w: 0.8, y: 4.4, h: 1.35, t: "yuvarlak", c: "#ece7dc", cm: "eyMermer", cg: 0.12, iz: "yok" }]), { kalin: 0.4, cam: false }); if (k < 3) F.dik("eyGolge", -F.l / 2 + 0.1, F.l / 2 - 0.1, 0.3, HW - 0.2, -0.39); F.kutu("eyTas", 0, HW - 0.18, 0.12, F.l + 0.3, 0.2, 0.3, T2); F.kutu("kursun", 0, HW + 0.02, 0.2, F.l + 0.5, 0.07, 0.5, KU); });
    { const k = DIS, iz = (p) => { const [a, b] = qab(...p), c = cok(a, b); return Q((a / c) * AP, (b / c) * AP); }, yk = (i) => (i < 2 ? HW + 0.75 : HW + 0.08); for (const [i, j] of [[0, 1], [1, 2], [2, 3], [8, 9], [9, 0]]) { const m = 12, L = uz(k[i], k[j]); for (let t = 0; t < m; t++) { const u0 = t / m, u1 = (t + 1) / m, nk = (u) => [k[i][0] + (k[j][0] - k[i][0]) * u, k[i][1] + (k[j][1] - k[i][1]) * u], yy = (u) => g + yk(i) + (yk(j) - yk(i)) * u; const a = nk(u0), b = nk(u1), c = iz(b), d = iz(a); S.b("kursun").dort([...a, yy(u0)], [...b, yy(u1)], [...c, g + 8], [...d, g + 8], [(u0 * L) / 2.4, 0, (u1 * L) / 2.4, 0, (u1 * L) / 2.4, 1.2, (u0 * L) / 2.4, 1.2]); } }
      // Çatı, avlu duvarının üstünden arkaya doğru alçalır: iki yanda duvarın üstüyle çatı arasında kalan üçgeni kurşun kaplı alınlık kapatır
      for (const [a, b, ya, yb] of [[k[1], k[2], HW + 0.76, HW + 0.09], [k[9], k[0], HW + 0.09, HW + 0.76]]) { const L = uz(a, b); S.b("kursun").dort([...a, g + HW - 0.05], [...b, g + HW - 0.05], [...b, g + yb], [...a, g + ya], [0, 0, L / 1.8, 0, L / 1.8, (yb - HW + 0.05) / 1.8, 0, (ya - HW + 0.05) / 1.8], KU); } }
  }

  /* ---------- Avluya bakan çinili duvar ---------- */
  const ust = (a) => 5.35 + (HW - 5.35) * yum(-11.7, -9, a);
  function duvar() {
    const { w0, w1, x: X, pen } = DUV, F = yuz(S, P(w0, 16), P(w1, 16), g), l = F.l, hw = l / 2, hat = Array.from({ length: 41 }, (_, i) => { const a = w1 + ((w0 - w1) * i) / 40; return [X(a), ust(a)]; }); temel(S, "eyTas", dk(w0, 9, 16, 16.8), g);
    const PN = pen.map((a) => kasPen(0.86, 4.5, 1.65, X(a))), HC = basik(1.3, 0.95, 2.15, X(DUV.hacet)), KP = dortN(X(DUV.kapi) - 0.54, X(DUV.kapi) + 0.54, 0.02, 2.36), KF = dortN(X(DUV.kafes) - 0.66, X(DUV.kafes) + 0.66, 0.6, 2.95), dl = [...PN, HC, KP, KF].map(ters);
    { const ts = [[-hw, 0], [hw, 0], ...hat], KD = [[-0.95, 0.95], [0.95, 0.95], [0.95, 1.55], ...Array.from({ length: 13 }, (_, i) => { const w = (i / 12) * Math.PI; return [0.95 * Math.cos(w), 1.75 + 1.2 * Math.sin(w)]; }), [-0.95, 1.55]].map(([a, b]) => [a + X(DUV.kadem), b]); F.sek("eyTas", sekilN(ts, dl), -0.4, 0.4, T1); F.sek("eyTas", sekilN(ts, [...dl, ters(KD)]), -0.785, 0.385, T1); } F.yuzey("eyUst", sekilN([[-hw, 4.02], [hw, 4.02], ...hat], PN.map(ters)), 0.012, 1); F.yuzey("eyDama", sekilN(dortN(-hw, hw, 0.62, 3.84), [HC, dortN(X(DUV.kapi) - 0.54, X(DUV.kapi) + 0.54, 0.63, 2.36), KF].map(ters)), 0.012, 1);
    { const A = P(w0, 16), Z = P(w1, 16); const sr = (y, h, ad, k = 1) => F.dik(ad, -hw, hw, y, y + h, 0.02, [0, 0, (l / h / 4) * k, 1]); sr(3.84, 0.2, "eyBord"); for (const q of [-hw + 0.08, hw - 0.08]) S.b("eyBord").dort(F.V(q + 0.08, 0.62, 0.022), F.V(q + 0.08, 5.3, 0.022), F.V(q - 0.08, 5.3, 0.022), F.V(q - 0.08, 0.62, 0.022), [0, 0, 7, 0, 7, 1, 0, 1]); F.kutu("eyMermer", 0, 0, 0.06, l, 0.6, 0.14, T1); F.kutu("eyMermer", 0, 0.58, 0.08, l, 0.07, 0.2, T2); void A; void Z; }
    // Üst pencereler: beyaz alçı kafes
    for (const p of PN) { F.pano("eyPen", sekilN(p), -0.04); F.pano("eyCam", sekilN(p), -0.12); F.serit("eyBeyaz", p, -0.075, 0.03); const b = p.map(([x, y]) => [x, y]); F.serit("eyBord", b, -0.16, 0.024); }
    // Avlunun batı ucundaki petek kafesli açıklık
    { const x = X(DUV.kafes); F.serit("eyMermer", KF, -0.22, 0.09); F.pano("eyAltigen", sekilN(KF), -0.1, B, [3, 5.2]); F.kutu("eyMermer", x, 3.12, 0.04, 1.86, 0.62, 0.12, T1); F.dik("eyKitabeK", x - 0.82, x + 0.82, 3.18, 3.68, 0.11); }
    // Hacet penceresi
    { const x = X(DUV.hacet), bx = dortN(x - 1.02, x + 1.02, 0.66, 3.86); F.sek("eyKoyuMermer", sekilN(bx, [ters(HC)]), 0, 0.07, T1); F.serit("eyAltin", bx, 0.07, 0.085); F.serit("eyMermer", dortN(x - 0.94, x + 0.94, 0.74, 3.78), 0.07, 0.08); F.serit("eyAltin", dortN(x - 0.85, x + 0.85, 0.82, 3.69), 0.025, 0.082); F.serit("eyAltin", HC, -0.045, 0.085); F.dik("eyKitabeA", x - 0.78, x + 0.78, 3.27, 3.62, 0.078);
      for (let k = -4; k <= 4; k++) { const q = k * 0.14; cubuk(S, "eyAltin", F.V(x + q, 1.9, -0.12), F.V(x + q, 0.95 + 2.15 - 0.31 + 0.31 * Math.sqrt(1 - (q / 0.65) ** 2), -0.12), 0.013); } for (let k = 0; k < 8; k++) { const y = 1.97 + k * 0.145, w = y < 2.79 ? 0.65 : 0.65 * Math.sqrt(Math.max(0, 1 - ((y - 2.79) / 0.31) ** 2)); cubuk(S, "eyAltin", F.V(x - w, y, -0.12), F.V(x + w, y, -0.12), 0.013); for (let q = -4; q <= 4; q++) if (Math.abs(q * 0.14) < w) S.b("eyAltin").geo(new THREE.SphereGeometry(0.026, 7, 5), F.mat(x + q * 0.14, y, -0.12)); }
      F.dik("eyPirinc", x - 0.65, x + 0.65, 0.95, 1.95, -0.06); F.kutu("eyAltin", x, 1.94, -0.06, 1.3, 0.045, 0.05); { const c = kemerN(0.32, 0.22, 1.98, 14, x); F.pano("eyPirinc", sekilN([[x - 0.32, 1.95], [x + 0.32, 1.95], ...ters(c)]), -0.055, B, [0.6, 0.35]); F.serit("eyAltin", [[x - 0.32, 1.95], ...c, [x + 0.32, 1.95]], 0.03, -0.045, { kapali: false }); } }
    // Giriş kapısı ve üstündeki büyük kitabe
    { const x = X(DUV.kapi); F.serit("eyMermer", KP, -0.2, 0.08); F.serit("eyMermer", dortN(x - 0.74, x + 0.74, 0.02, 2.56), -0.06, 0.12); F.kutu("eyMermer", x, 2.72, 0.05, 3.44, 1.3, 0.1, T1); F.dik("eyKitabeB", x - 1.62, x + 1.62, 2.8, 3.94, 0.105); F.serit("eyMermer", dortN(x - 1.72, x + 1.72, 2.72, 4.02), 0.08, 0.13); F.kutu("eyMermer", x, 0, 0.3, 1.7, 0.07, 0.7, T2); for (const q of [-1, 1]) S.kutu("eyAhsap", F.at(x + q * 0.53, -1.05), F.n, g + 0.08, 0.5, 0.05, 2.25); }
    // Mavi camlı fenerler
    for (const a of [-8.1, -6.3, -4.5, -3.05, -0.7, 2.7]) { const x = X(a); let p = F.V(x, 4.3, 0.02); for (let k = 1; k <= 8; k++) { const t = k / 8, q = F.V(x, 4.3 + 0.2 * Math.sin(t * 3.1) - 0.1 * t, 0.02 + 0.62 * t); cubuk(S, "demir", p, q, 0.012, renk("#1a1c1c")); p = q; } const c = F.at(x, 0.64), y = p[2]; cubuk(S, "demir", p, [...c, y - 0.2], 0.006, renk("#1a1c1c")); S.torna("demir", c, [[0.02, y - 0.16], [0.17, y - 0.24], [0.175, y - 0.255]], 18, renk("#1a1c1c")); S.torna("eyFener", c, [[0.1, y - 0.26], [0.125, y - 0.34], [0.115, y - 0.44], [0.06, y - 0.54], [0.02, y - 0.58], [0.005, y - 0.6]], 18, B, 1, 2.9); S.lambaNok.push([...c, y - 0.4]); }
    // Batıdaki alçak duvar: taş örgü, ortasında çini pano
    { const G = yuz(S, P(-20.4, 16), P(w0, 16), g), L = G.l / 2; G.kutu("eyTas", 0, -0.6, -0.4, 2 * L, 5.95, 0.8, T1); G.dik("eyDama", -0.1, 2.3, 0.7, 3.9, 0.02, [0, 0, 0.62, 1]); G.serit("eyBord", dortN(-0.24, 2.44, 0.56, 4.04), 0.14, 0.025); G.dik("eyUst", -L, L, 4.15, 5.35, 0.012, [0, 0, 8, 1.2]); G.kutu("eyMermer", 0, 0, 0.05, 2 * L, 0.45, 0.12, T1); }
    { const G = yuz(S, P(w1, 16), P(20.4, 16), g); G.kutu("eyTas", 4.6, -0.6, -0.4, 5.4 + 0.2, 6.6, 0.8, T1); }
  }

  /* ---------- Dalgalı kurşun saçak ve mermer sütunlu sundurma ---------- */
  function sacak() {
    const N = 110, L = [], bE = (a) => 14.95 - 3.35 * yum(-1.9, 0.3, a), a0 = -20.4, a1 = 9.7; for (let i = 0; i <= N; i++) { const a = a0 + ((a1 - a0) * i) / N; L.push([a, ust(a), bE(a)]); }
    for (let i = 0; i < N; i++) { const [a, h, b] = L[i], [c, k, d] = L[i + 1], D3 = (p, q, y) => [...P(p, q), g + y], v = (q) => (16 - q) / 1; S.b("eySacak").dort(D3(c, 16, k), D3(a, 16, h), D3(a, b, h + 0.16), D3(c, d, k + 0.16), [c, 0, a, 0, a, v(b), c, v(d)]); S.b("kursun").dort(D3(a, b, h + 0.36), D3(c, d, k + 0.36), D3(c, 16.05, k + 0.8), D3(a, 16.05, h + 0.8), [a / 1.8, 0, c / 1.8, 0, c / 1.8, v(d) / 2, a / 1.8, v(b) / 2]); S.b("eyKoyu").dort(D3(a, b, h + 0.14), D3(c, d, k + 0.14), D3(c, d - 0.03, k + 0.37), D3(a, b - 0.03, h + 0.37), [0, 0, 1, 0, 1, 1, 0, 1]); cubuk(S, "kursun", D3(a, b - 0.03, h + 0.37), D3(c, d - 0.03, k + 0.37), 0.045, KU, 6); }
    { const [a, h, b] = L[N], q = [[16, h], [b, h + 0.16], [b, h + 0.36], [16.05, h + 0.8]].map(([x, y]) => [...P(a, x), g + y]); S.b("eyKoyu").dort(...q, [0, 0, 1, 0, 1, 1, 0, 1]); }
    { const d = dk(-20.4, w0u, 16, 16.8); S.b("kursun").duz(d, null, g + 6.12, KU); } S.b("kursun").duz(dk(w0u, -9, 16, 16.8), null, g + 7.4, KU);
    const ks = [0.75, 3.45, 6.15, 8.85], bk = 12.2, hs = 4.2, hk = 6.7;
    for (const a of ks) { sutun(P(a, bk), g, hs, 0.17); }
    const kol = (A, Z, n0) => { const F = yuz(S, A, Z, g + hs), l = F.l, w = l / n0, K = [[-l / 2, hk - hs + 0.1], [-l / 2, 0]]; for (let i = 0; i < n0; i++) { const x = -l / 2 + (i + 0.5) * w; K.push(...kemerN(w / 2 - 0.12, 1.45, 0.02, 18, x)); } K.push([l / 2, 0], [l / 2, hk - hs + 0.1]); F.sek("eyBoya", sekilN(K), -0.07, 0.14, KZ); for (let i = 0; i < n0; i++) { const x = -l / 2 + (i + 0.5) * w; for (const z of [0.075, -0.075]) F.serit("eyAltin", kemerN(w / 2 - 0.12, 1.45, 0.02, 18, x), 0.035, z, { kapali: false }); } F.kutu("eyBoya", 0, hk - hs - 0.25, 0.08, l, 0.05, 0.05, renk("#b98f45")); };
    kol(P(ks[0], bk), P(ks[3], bk), 3); kol(P(ks[0], 15.98), P(ks[0], bk), 1); kol(P(ks[3], bk), P(ks[3], 15.98), 1);
    for (const a of [2.1, 4.8, 7.5]) { const c = P(a, 13.9); cubuk(S, "demir", [...c, g + HW], [...c, g + 4.6], 0.008); S.torna("eyAltin", c, [[0.02, g + 4.62], [0.14, g + 4.5], [0.15, g + 4.46]], 16); S.torna("eyFener", c, [[0.13, g + 4.46], [0.17, g + 4.3], [0.14, g + 4.12], [0.05, g + 4], [0.01, g + 3.97]], 18, B, 1, 1.8); S.lambaNok.push([...c, g + 4.2]); }
  }
  const w0u = DUV.w0;
  function sutun(m, y, h, r, ion = true) { S.kutu("eyMermer", m, s, y, r * 3.4, r * 3.4, 0.14, T2); S.torna("eyMermer", m, [[r * 1.6, y + 0.14], [r * 1.66, y + 0.2], [r * 1.35, y + 0.27], [r * 1.42, y + 0.36], [r * 1.12, y + 0.44], [r * 1.02, y + 0.6], [r * 0.9, y + h - 0.5]], 22, T1, 1); S.torna("eyKoyu", m, [[r * 1.1, y + 0.56], [r * 1.13, y + 0.6], [r * 1.08, y + 0.64]], 22); S.torna("eyKoyu", m, [[r * 0.95, y + h - 0.56], [r * 1, y + h - 0.52], [r * 0.95, y + h - 0.48]], 22); S.torna("eyMermer", m, [[r * 0.92, y + h - 0.48], [r * 1.05, y + h - 0.36], [r * 1.5, y + h - 0.14], [r * 1.6, y + h - 0.1]], ion ? 16 : 8, T1); S.kutu("eyMermer", m, s, y + h - 0.1, r * 3.5, r * 3.5, 0.1, T2); if (ion) for (const p of [-1, 1]) for (const q of [-1, 1]) { const c = [m[0] + (s[0] * p + f[0] * q) * r * 1.45, m[1] + (s[1] * p + f[1] * q) * r * 1.45]; S.b("eyMermer").geo(new THREE.TorusGeometry(r * 0.36, r * 0.17, 6, 14), new THREE.Matrix4().makeTranslation(c[0], y + h - 0.2, -c[1]).multiply(new THREE.Matrix4().makeRotationY(Math.atan2(s[1], s[0]) + (p * q > 0 ? -1 : 1) * 0.785 + 1.571)), T1); } }

  /* ---------- I. Ahmed sebili ---------- */
  function sebil() {
    const c = [P(5.9, 16), P(6.3, 15.98), P(6.9, 15.2), P(8.1, 15.2), P(8.7, 15.98), P(9, 16)]; for (let i = 0; i < 5; i++) { const F = yuz(S, c[i], c[i + 1], g), l = F.l; if (l < 0.6) { F.kutu("eyMermer", 0, 0, -0.1, l + 0.05, 5.2, 0.22, T1); continue; } const w = l - 0.28, ac = basik(w, 1.15, 2.45, 0, 12, 0.45); F.sek("eyMermer", sekilN(dortN(-l / 2, l / 2, 0, 5.2), [ters(ac)]), -0.22, 0.22, T1); F.serit("eyAltin", ac, -0.05, 0.02); F.pano("eySebil", sekilN(ac), -0.1, B, [w / 0.5, 5]); F.pano("eyGolge", sekilN(ac), -0.21); F.dik("eyKitabeA", -w / 2, w / 2, 3.85, 4.2, 0.02); F.serit("eyAltin", dortN(-l / 2 + 0.05, l / 2 - 0.05, 0.2, 1), 0.03, 0.015); for (const e2 of [-1, 1]) S.torna("eyMermer", F.at((e2 * l) / 2, 0.02), [[0.09, g + 0.95], [0.075, g + 1.1], [0.07, g + 3.4], [0.12, g + 3.65], [0.13, g + 3.7]], 14, T2); }
    const k = ccw([...c]); for (const [y, h, d] of [[0.98, 0.1, 0.12], [3.72, 0.1, 0.07], [4.6, 0.12, 0.1], [5.1, 0.14, 0.18]]) S.silme("eyMermer", k, g + y, h, d, T2); { const F = yuz(S, P(5.9, 16), P(9, 16), g); F.dik("eyUst", -1.55, 1.55, 5.2, HW + 0.1, 0.01, [0, 0, 3.1, 1.6]); F.sek("eyTas", sekilN(dortN(-1.55, 1.55, 5, HW + 0.1)), -0.4, 0.4, T1); } S.b("kursun").duz(k, null, g + 5.24, KU);
  }

  /* ---------- Çınarlı sofa: dökme demir parmaklık ve köşe çeşmeleri ---------- */
  function sofa() {
    const { a0, a1, b0, b1 } = SF, kh = 0.78, k = 0.62, sk = ccw([P(a0 + k, b0), P(a1 - k, b0), P(a1, b0 + k), P(a1, b1 - k), P(a1 - k, b1), P(a0 + k, b1), P(a0, b1 - k), P(a0, b0 + k)]), ich = ofset(sk, -0.34); temel(S, "eyMermer", sk, g); S.duvar("eyMermer", sk, g, g + kh, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "eyMermer", r: T1 }); S.silme("eyMermer", sk, g + kh - 0.1, 0.12, 0.07, T2); S.b("eyMermer").duz(sk, [ofset(sk, -0.5)], g + kh, T1); S.b("cimen").duz(ofset(sk, -0.45), null, g + kh - 0.06);
    ich.forEach((a, i) => { const b = ich[(i + 1) % 8], l = uz(a, b), F = yuz(S, a, b, g + kh); if (l > 1.6) { const m = Math.round(l / 1.45), w = l / m; for (let j = 0; j < m; j++) { const x = -l / 2 + (j + 0.5) * w; F.dik("eyParmak", x - w / 2, x + w / 2, 0.05, 1.62, 0, [0, 0, 1, 1]); } for (const y of [0.06, 0.62, 1.2]) F.kutu("eyDemir", 0, y, 0, l, 0.045, 0.05); for (let j = 0; j <= m; j++) { const c = F.at(-l / 2 + j * w); S.torna("eyDemir", c, [[0.05, g + kh], [0.05, g + kh + 0.1], [0.032, g + kh + 0.16], [0.032, g + kh + 1.28], [0.055, g + kh + 1.34], [0.03, g + kh + 1.42], [0.085, g + kh + 1.47], [0.08, g + kh + 1.66], [0.06, g + kh + 1.7], [0.004, g + kh + 1.71]], 12); } } });
    for (const [i, u] of [[0, 1], [2, 3], [4, 5], [6, 7]].map(([i]) => [i + 1, 0])) { void u; const a = sk[i], b = sk[(i + 1) % 8], F = yuz(S, a, b, g), hf = [[-0.44, 0.1], [0.44, 0.1], [0.44, 0.3], [0.37, 0.42], [0.37, 1.85], [0.47, 1.98], [0.44, 2.2], [0.3, 2.3], [0.24, 2.5], [0.1, 2.62], [0, 2.7], [-0.1, 2.62], [-0.24, 2.5], [-0.3, 2.3], [-0.44, 2.2], [-0.47, 1.98], [-0.37, 1.85], [-0.37, 0.42], [-0.44, 0.3]]; F.sek("eyMermer", sekilN(hf), -0.16, 0.24, T1); F.serit("eyMermer", hf, 0.05, 0.11, { r: T2 }); F.dik("eyTugra", -0.29, 0.29, 1.95, 2.42, 0.095); F.serit("eyMermer", dortN(-0.29, 0.29, 0.55, 1.5), 0.035, 0.1, { r: T2 }); for (let q = 0; q < 7; q++) { const t = Math.PI * (0.12 + (q / 6) * 0.76); cubuk(S, "eyMermer", F.V(0, 1.52, 0.1), F.V(0.2 * Math.cos(t), 1.52 + 0.24 * Math.sin(t), 0.12), 0.024, T2, 6); } S.torna("eyMermer", F.at(0, 0.3), [[0.12, g], [0.14, g + 0.2], [0.34, g + 0.42], [0.38, g + 0.5], [0.34, g + 0.5], [0.24, g + 0.4], [0.01, g + 0.38]], 26, T1); cubuk(S, "eyAltin", F.V(0, 0.88, 0.08), F.V(0, 0.86, 0.2), 0.018); cubuk(S, "eyAltin", F.V(0, 0.86, 0.2), F.V(0, 0.8, 0.21), 0.014); }
  }

  /* ---------- Revaklar ---------- */
  function revak(A, Z, nn, H, der, ar) { // A→Z: ön çizgi (avlu sağda); der: arka duvara uzaklık
    const F = yuz(S, A, Z, g), l = F.l, w = l / nn, ba = H * 0.56, kh = Math.min(H * 0.3, H - ba - 0.75), K = [[-l / 2 - 0.25, H], [-l / 2 - 0.25, ba]]; for (let i = 0; i < nn; i++) K.push(...kemerN(w / 2 - 0.24, kh, ba, 20, -l / 2 + (i + 0.5) * w)); K.push([l / 2 + 0.25, ba], [l / 2 + 0.25, H]); F.sek("eyMermer", sekilN(K), -0.24, 0.48, T1);
    for (let i = 0; i < nn; i++) { const x = -l / 2 + (i + 0.5) * w; F.serit("eyMermer", kemerN(w / 2 - 0.24, kh, ba, 20, x), -0.3, 0.265, { kapali: false, r: T2 }); F.serit("eyMermer", kemerN(w / 2 + 0.06, kh + 0.3, ba, 20, x), -0.05, 0.3, { kapali: false, r: T2 }); const c = F.at(x, -der / 2), q = Math.min(w, der) * 0.42; S.b("eyRevak").duz(ters([F.at(x - w / 2, 0.1), F.at(x + w / 2, 0.1), F.at(x + w / 2, -der), F.at(x - w / 2, -der)]), [cokgenP(c, q, 32)], g + H - 0.35, B, 5); icKubbe(S, "eyKalemR", c, g + H - 0.35, q, q * 0.62, B, 32, 7); S.torna("eyTas", c, [[q * 1.12, g + H], [q * 1.12, g + H + 0.35]], 28, T1, 3); S.kubbe(c, g + H + 0.33, q * 1.08, q * 0.72, 28); S.alem(c, g + H + 0.3 + q * 0.72, 0.36); if (ar) { cubuk(S, "demir", [...c, g + H + q * 0.5 - 0.35], [...c, g + 4.6], 0.01); S.b("demir").geo(new THREE.TorusGeometry(0.8, 0.022, 6, 30), new THREE.Matrix4().makeTranslation(c[0], g + 4.6, -c[1]).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)), renk("#1d1a16")); for (let j = 0; j < 8; j++) { const t = j * 0.7854, z = [c[0] + 0.8 * Math.cos(t), c[1] + 0.8 * Math.sin(t)]; cubuk(S, "demir", [...z, g + 4.6], [...c, g + 5.6], 0.006); S.torna("eyFener", z, [[0.075, g + 4.62], [0.085, g + 4.5], [0.03, g + 4.36], [0.004, g + 4.34]], 12); } S.lambaNok.push([...c, g + 4.5]); } }
    for (let i = 0; i <= nn; i++) { const x = -l / 2 + i * w, m = F.at(x), z = F.at(x, -der); sutun(m, g, ba, H > 8 ? 0.29 : 0.23, i % 2); const G = yuz(S, m, z, g), d = der, q = [[-d / 2, H - 0.36], [-d / 2, ba], ...kemerN(d / 2 - 0.24, kh, ba, 18, 0), [d / 2, ba], [d / 2, H - 0.36]]; G.sek("eyRevak", sekilN(q), -0.18, 0.36, B); for (const zz of [0.19, -0.19]) G.serit("eyAlma", kemerN(d / 2 - 0.24, kh, ba, 18, 0), -0.42, zz, { kapali: false, oran: 2 }); if (i && i < nn) cubuk(S, "demir", [...m, g + ba + 0.12], [...z, g + ba + 0.12], 0.028); if (i < nn) cubuk(S, "demir", [...m, g + ba + 0.12], [...F.at(x + w), g + ba + 0.12], 0.028); }
    F.kutu("eyMermer", 0, H, -der / 2 + 0.25, l + 0.7, 0.16, der + 0.9, T2); F.kutu("kursun", 0, H + 0.16, -der / 2 + 0.25, l + 0.9, 0.08, der + 1.1, KU);
  }
  const camS = { t: "duz", c: "#e9e4d8", cm: "eyMermer", cg: 0.17, iz: "lokma", ir: "#23302b", ara: 0.2 };
  function avlu() {
    S.b("eyDoseme").duz(dk(-20.4, 20.4, 0, 16), [ters(dk(SF.a0 + 0.3, SF.a1 - 0.3, SF.b0 + 0.3, SF.b1 - 0.3))], g + 0.02, B, 1);
    revak(P(12.6, 5.2), P(-12.6, 5.2), 5, 8.6, 5.2, true); // son cemaat yeri; ön yüz avluya
    for (const e2 of [-1, 1]) {
      revak(e2 > 0 ? P(15.4, 15.8) : P(-15.4, 0.4), e2 > 0 ? P(15.4, 0.4) : P(-15.4, 15.8), 4, 7, 5, false);
      const A1 = e2 > 0 ? P(20.9, 16) : P(-20.9, 0), B1 = e2 > 0 ? P(20.9, 0) : P(-20.9, 16), kp = { x: 8, w: 2.3, y: 0.05, h: 3.5, t: "yuvarlak", c: "#efe9dd", cm: "eyMermer", cg: 0.42, cik: 0.2, iz: "yok" }; temel(S, "eyTas", dk(e2 > 0 ? 20.3 : -20.9, e2 > 0 ? 20.9 : -20.3, 0, 16), g);
      const pn = [2, 5, 11, 14].flatMap((x) => [{ x, w: 1.1, y: 0.95, h: 1.75, ...camS }, { x, w: 0.85, y: 4.35, h: 1.35, t: "yuvarlak", c: "#e9e4d8", cm: "eyMermer", cg: 0.13, iz: "yok" }]); cepheYap(S, "eyTas", B1.map((v, i) => v + s[i] * e2 * -0.5), A1.map((v, i) => v + s[i] * e2 * -0.5), g, 7, [...pn, { ...kp, cg: 0.35 }], { kalin: 0.02, cam: false }); cepheYap(S, "eyTas", A1, B1, g, 7, [kp, ...pn], { kalin: 0.5, cam: false }); { const F = yuz(S, A1, B1, g); for (const [x0, x1] of [[-7.9, -1.5], [1.5, 7.9]]) F.dik("eyGolge", x0, x1, 0.4, 6.8, -0.27); }
    }
  }

  /* ---------- Cami ---------- */
  function cami() {
    const T = "eyTas", hr = dk(-12.85, 12.85, -29.5, 0), H = 13.5; temel(S, T, hr, g); S.duvar("cami", hr, g, g + H, { kat: 2, katYuk: 7, genis: 3.6, kv: 1, duzAd: T, koyu: 0.85 }); S.silme(T, hr, g + H - 0.1, 0.35, 0.45); S.b("kursun").duz(dk(-13.3, 13.3, -29.9, 0.4), null, g + H + 0.25);
    // Revak içindeki cephe: iki sıra pencere, ortada mermer taçkapı
    { const A = P(20.4, 0.06), Z = P(-20.4, 0.06), F = yuz(S, A, Z, g), xs = [2.4, 5.2, 8.9, 11.4, 14, 16.6, 24.2, 26.8, 29.4, 31.9, 35.6, 38.4]; cepheYap(S, T, A, Z, g, 8.2, [{ x: 20.4, w: 2.1, y: 0.05, h: 3.6, t: "duz", c: null, iz: "yok" }, ...xs.flatMap((x) => [{ x, w: 1.15, y: 0.85, h: 2, ...camS }, { x, w: 1.05, y: 4.25, h: 1.25, ...camS }])], { kalin: 0.04, cam: false }); F.dik("eyGolge", -20, -1.2, 0.5, 6, -0.05); F.dik("eyGolge", 1.2, 20, 0.5, 6, -0.05);
      const y = 7; F.sek("eyMermer", sekilN(dortN(-2.05, 2.05, 0, y), [ters(basik(2, 0.02, 3.5))]), 0, 0.3, T1); for (const q of [-1.75, 1.75]) { S.torna("eyMermer", F.at(q, 0.42), [[0.2, g], [0.2, g + 0.9], [0.13, g + 1], [0.12, g + 3.9], [0.2, g + 4.15]], 16, T2); F.kutu("eyMermer", q, 4.15, 0.36, 0.5, 0.3, 0.44, T2); } F.kutu("eyMermer", 0, 4.45, 0.36, 4.1, 0.14, 0.5, T2); F.dik("eyKitabeA", -1.2, 1.2, 3.72, 4.25, 0.31); F.dik("eyKitabeA", -1.2, 1.2, 4.75, 5.3, 0.31); F.kutu("eyMermer", 0, 5.55, 0.34, 3.2, 0.12, 0.42, T2); for (let i = 0; i < 9; i++) { const t = Math.PI * (0.08 + (i / 8) * 0.84); cubuk(S, "eyAltin", F.V(0, 5.72, 0.36), F.V(0.55 * Math.cos(t), 5.72 + 0.6 * Math.sin(t), 0.4), 0.05, B, 6); } F.serit("eyAltin", basik(2, 0.02, 3.5).slice(1), -0.06, 0.32, { kapali: false }); F.dik("eyPerde", -1, 1, 0.05, 3.5, 0.02); }
    for (const e2 of [-1, 1]) { const k = dk(e2 > 0 ? 12.9 : -20.9, e2 > 0 ? 20.9 : -12.9, -27.5, 0); temel(S, T, k, g); S.duvar("cami", k, g, g + 8.4, { kat: 2, katYuk: 7, genis: 3.8, kv: 1, duzAd: T, koyu: 0.8 }); S.silme(T, k, g + 8.3, 0.3, 0.35); S.b("kursun").duz(k, null, g + 8.62); for (let i = 0; i < 5; i++) { const c = P(e2 * 16.9, -2.9 - i * 5.4); S.torna(T, c, [[2.2, g + 8.55], [2.2, g + 9]], 24, B, 4); S.kubbe(c, g + 8.98, 2.1, 1.5, 28); S.alem(c, g + 10.4, 0.4); } }
    // Kubbe: sekiz eksedra, dört köşe kubbesi
    const m = P(0, -14.6), y = g + H + 0.2, q = 8, W0 = Math.atan2(f[1], f[0]); S.torna(T, m, [[q * 1.16, y], [q * 1.16, y + 3.4]], 8, B, 8);
    for (let i = 0; i < 8; i++) { const w = W0 + (i * Math.PI) / 4, c = [m[0] + Math.cos(w) * q * 0.98, m[1] + Math.sin(w) * q * 0.98]; S.kubbe(c, y, q * 0.4, q * 0.4, 28); const w2 = w + Math.PI / 8, k = [m[0] + Math.cos(w2) * q * 1.2, m[1] + Math.sin(w2) * q * 1.2]; S.kademe(T, k, [[0.85, y], [0.85, y + 5.4], [1, y + 5.55]], 8, B); S.kubbe(k, y + 5.5, 0.95, 1.15, 14); }
    for (const a of [-1, 1]) for (const h of [-1, 1]) { const c = P(a * 10.1, -14.6 + h * 11.6); S.kasnak(c, y, 2.5, 1.2, 8); S.kubbe(c, y + 1.3, 2.4, 2, 24); S.alem(c, y + 3.2, 0.6); }
    S.kasnak(m, y + 3.4, q * 1.05, 2.9, 24); S.kubbe(m, y + 6.45, q, q * 0.84, 64); S.alem(m, y + 6.4 + q * 0.84, 1.9); S.camiAci = Math.atan2(s[1], s[0]); S.minare([34.4, -21.1], g, 58, 2); S.minare([10, -37.1], g, 58, 2);
  }
  function meydan() { // meydandaki geniş saçaklı şadırvan
    const c = [-12.4, -37.3], h = S.h(...c), oc = (r) => cokgenP(c, r, 8), ah = "ahsapTavan"; S.b("mermer").duz(oc(3.7), null, h + 0.16); S.silme("mermer", oc(3.6), h - 0.4, 0.56, 0.1); S.kademe("mermer", c, [[1.35, h], [1.35, h + 0.3], [1.15, h + 0.35], [1.15, h + 2.1], [1.3, h + 2.25], [1.3, h + 2.4]], 8, B); for (const q of oc(3)) S.kademe("mermer", q, [[0.25, h + 0.1], [0.25, h + 0.35], [0.17, h + 0.45], [0.16, h + 3], [0.27, h + 3.25]], 14, B); S.silme("duz", oc(3.05), h + 3.25, 0.28, 0.1, renk("#5d3a22")); S.torna("kursun", c, [[4.6, h + 3.42], [2.3, h + 4.05]], 8, B, 6); S.torna(ah, c, [[2.2, h + 3.75], [4.58, h + 3.38]], 8, B, 8); S.silme("altin", oc(4.5), h + 3.28, 0.14, 0.06); S.kubbe(c, h + 4, 2.3, 1.7, 40); S.alem(c, h + 5.65, 0.8); for (const q of [P(-26, 4), P(-30, -18), P(-44, -6)]) feneri(S, q);
  }
  return o;
}
