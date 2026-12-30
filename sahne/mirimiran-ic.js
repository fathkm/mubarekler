// Mirimiran Mehmed Ağa Türbesi'nin içi. Dayanak: 2008 tarihli güney penceresi karesi ile Dosseman'ın 2015 tarihli iç ve kubbe fotoğrafları (Commons). Sandukaların yeri ve yönü iki karenin birlikte çözümünden; yer halısı ve örtüler 2015'teki gibidir.
// Tahminler: sağır yüzlerden üçünün nişi, sandukaların santim ölçüleri. Örtülerdeki yazıların yerine bezeme çizildi.
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { canliYap, kavuk } from "./barok-ortak.js";
import { sivN } from "./ahmed-gazi-becin-ortak.js";
import { PI, kar, yayN, kemerTas } from "./cimcime-ortak.js";
import { D4 } from "./pasa-ortak.js";
import { kapaF } from "./pasa-petek-ortak.js";
import { icPencere } from "./pasa-ic.js";
import { icYuz, besikSanduka, kutuV, yonV } from "./dort-turbe-ortak.js";
import { ccw } from "./yapi.js";
import { mrmMalzeme, R } from "./mirimiran-doku.js";

const AI = 3.55, DK = 0.86, HR = 6.7, RD = 3.42, HK = 2.15; // iç yüz uzaklığı, duvar kalınlığı, kubbe eteği, yarıçapı, yüksekliği
export function icKur(S, o, T) {
  const cep = !!S.cep, { pano, yanlar, kutu } = T, G = (a) => "icMrm" + a, Y = (a) => S.b(G(a)), z = (h) => o.g + o.F + h, W = (x, y, h) => [x, y, z(h)], HB = AI * Math.tan(PI / 12), Z = z(0), k12 = (q) => ccw(Array.from({ length: 12 }, (_, i) => { const n = yonV(272.8 + 15 + 30 * i), e = q / Math.cos(PI / 12); return [n[0] * e, n[1] * e]; }));
  Y("Doseme").duz(k12(AI + 0.5), null, z(0.004), [1, 1, 1], 0.9);
  const aw = 0.8, ay = 2.56, aH = 0.8, uw = 0.5, u0 = 3.76, uy = 5.29, uH = 0.55;
  for (let k = 0; k < 12; k++) {
    const az = 272.8 + 30 * k, M = icYuz([0, 0], az, AI, Z), pen = k % 2 === 0, kapi = k === 0, D = [], F0 = kapaF(yayN(uw + 0.05, uH + 0.05, uy, 0.12, 20), u0 - 0.05);
    if (kapi) { // kemerli kapı oyuğu ve içindeki geçmeli taş kemer
      const N = yayN(0.62, 0.55, 2.62, 0.1, 20), Fk = kapaF(N, 0.002); D.push(Fk); yanlar(G("Tas"), M, [...Fk.slice(1), Fk[0]], 0, -0.52, R.ic); const w = 0.52, N2 = yayN(w, 0.22, 1.98, 0, 16), P = kapaF(N2, 0.002); pano(G("Tas"), M, Fk, -0.5, R.ic, undefined, [P.map(([u, h]) => [u, Math.max(h, 0.006)])]); kemerTas(Y("Duz"), (u, h, d = 0) => M(-u, h, d), N2, yayN(w + 0.2, 0.42, 1.98, 0, 16), 9, -0.49, (i) => kar(i % 2 ? R.nis : [0.62, 0.5, 0.45], 0.9), { dd: 0.006, bos: 0.003 }); yanlar(G("Tas"), M, [...P.slice(1), P[0]], -0.5, -DK, kar(R.ic, 0.9));
    } else if (pen || k === 11) { // pencere; kapının sağındaki yüzde aynı çerçevede dolap
      const h0 = 0.24, h1 = 2.08, w = 0.52; D.push(D4(-w - 0.26, w + 0.26, h0 - 0.16, h1 + 0.24)); if (pen) icPencere(S, T, "Mrm", M, 0, w, h0, h1, { sv: 0.28, der: 0.48, c: R.icMer, ah: R.icAhsap, demir: R.demir, kanat: 1 }); else { pano(G("Mermer"), M, D4(-0.78, 0.78, h0 - 0.18, h1 + 0.28), 0.02, R.icMer, undefined, [D4(-w, w, h0, h1)]); yanlar(G("Mermer"), M, [[-0.78, h0 - 0.18], [-0.78, h1 + 0.28], [0.78, h1 + 0.28], [0.78, h0 - 0.18]], 0.02, 0, kar(R.icMer, 0.85)); for (const e of [-1, 1]) { kutu(G("Ahsap"), M, (e * w) / 2, h0, w - 0.01, h1 - h0, -0.12, -0.06, R.icAhsap); for (const [a, b] of [[0.1, 0.62], [0.82, 0.88]]) kutu(G("Ahsap"), M, (e * w) / 2, h0 + a, w - 0.16, b, -0.06, -0.045, kar(R.icAhsap, 1.2)); } yanlar(G("Mermer"), M, [...D4(-w, w, h0, h1), [-w, h0]], 0.02, -0.12, kar(R.icMer, 0.85)); }
      const Na = sivN(aw, aH, ay, 24), Fa = [...Na].reverse(); D.push(Fa); pano(G("Mermer"), M, Fa, -0.06, R.icAlin); yanlar(G("Tas"), M, [...Fa, Fa[0]], 0, -0.06, kar(R.ic, 0.8));
    } else { // yuvarlak kemerli derin niş
      const w = 0.55, Fk = kapaF(yayN(w, 0.6, 2.78, 0.12, 20), 0.002); D.push(Fk); pano(G("Tas"), M, Fk, -0.48, kar(R.ic, 0.93)); yanlar(G("Tas"), M, [...Fk.slice(1), Fk[0]], 0, -0.48, kar(R.ic, 0.96)); kutu(G("Tas"), M, 0, 1.62, 2 * w, 0.07, -0.48, -0.42, kar(R.ic, 0.95));
      if (k === 3) { kutu(G("Kumas"), M, 0, 0.1, 0.86, 0.62, -0.42, 0.02, R.sarik); kutu(G("Kumas"), M, 0, 0.72, 0.92, 0.02, -0.45, 0.05, kar(R.sarik, 1.02)); for (let i = 0; i < 7; i++) { const u = -0.16 + i * 0.055; cubuk(S, G("Kumas"), M(u, 0.98 + (i % 2) * 0.02, -0.25), M(u + 0.01, 0.76, -0.22), 0.012, [[0.35, 0.42, 0.2], [0.5, 0.4, 0.25], [0.3, 0.33, 0.3]][i % 3], 5); } cubuk(S, G("Ahsap"), M(-0.2, 1.0, -0.25), M(0.2, 1.0, -0.25), 0.012, R.icAhsap, 5); for (const u of [-0.2, 0.2]) cubuk(S, G("Ahsap"), M(u, 0.74, -0.25), M(u, 1.0, -0.25), 0.012, R.icAhsap, 5); }
      if (k === 5) { pano(G("Pano"), M, D4(-0.86, 0.86, 0.72, 1.82), 0.13, [1, 1, 1], (u, h) => [(u + 0.86) / 1.72, (h - 0.72) / 1.1]); kutu(G("Ahsap"), M, 0, 0.71, 1.74, 1.12, 0.09, 0.125, R.icAhsap); for (const e of [-1, 1]) kutu(G("Ahsap"), M, e * 0.6, 0, 0.05, 0.8, 0.05, 0.1, R.icAhsap); }
    }
    // Üst pencere: renkli cam, çevresinde sade kaval silme
    if (pen) { D.push(F0); yanlar(G("Tas"), M, [...F0, F0[0]], 0, -0.4, [1.05, 1.05, 1.05]); pano(G("Vitray"), M, F0, -0.36, [1, 1, 1], (u, h) => [(u + uw + 0.05) / (2 * uw + 0.1), (h - u0 + 0.05) / (uy + uH - u0 + 0.1)]); const Q = [[-uw - 0.05, u0 - 0.05], ...yayN(uw + 0.05, uH + 0.05, uy, 0.12, 16), [uw + 0.05, u0 - 0.05]]; for (let i = 1; i < Q.length; i++) cubuk(S, G("Siva"), M(...Q[i - 1], -0.02), M(...Q[i], -0.02), 0.035, R.siva, 5); }
    // Duvar yüzü: üstü sivri kemer çizgisiyle biter, üstünde yeşil zeminli dal bezemesi
    const kw = HB - 0.07, ky = 5.56, kH = 0.98, K = sivN(kw, kH, ky, 28); pano(G("Tas"), M, [[-HB, 0], [HB, 0], [HB, ky], ...[...K].reverse(), [-HB, ky]], 0, R.ic, undefined, D); pano(G("Kose"), M, [[-HB, ky], ...K, [HB, ky], [HB, HR], [-HB, HR]], 0.0, [1, 1, 1], (u, h) => [u / 1.1, h / 1.1]); for (let i = 1; i < K.length; i++) cubuk(S, G("Siva"), M(...K[i - 1], 0.005), M(...K[i], 0.005), 0.026, R.siva, 5);
  }
  // Kubbe: beyaz sıva, palmetli etek, on iki dilimli göbek
  const n = cep ? 48 : 96, hal = (q, h, f) => W(Math.sin(f) * q, Math.cos(f) * q, h), kb = (v) => [RD * Math.cos(v), HR + 0.06 + HK * Math.sin(v)]; { const m = 72; ag(Y("Kose"), (i, j) => { const f = (i / m) * 2 * PI, e = j ? RD + 0.05 : Math.min(...Array.from({ length: 12 }, (_, q) => { const c = Math.cos(f - ((272.8 + 30 * q) * PI) / 180); return c > 0.5 ? (AI + 0.02) / c : 99; })); return hal(e, HR, f); }, m, 1, () => [1, 1, 1], (i, j) => [i / 6, j * 0.2]); }
  S.torna(G("Siva"), [0, 0], [[RD + 0.08, z(HR - 0.03)], [RD - 0.02, z(HR - 0.04)], [RD - 0.05, z(HR + 0.01)], [RD - 0.01, z(HR + 0.07)]], cep ? 40 : 80, R.siva);
  const e1 = 0.36; ag(Y("Etek"), (i, j) => hal(...kb((j / 5) * e1), (i / n) * 2 * PI), n, 5, () => [1, 1, 1], (i, j) => [(i / n) * 6, j / 5]); ag(Y("Siva"), (i, j) => hal(...kb(e1 + (j / 12) * (PI / 2 - e1) * 0.999), (i / n) * 2 * PI), n, 12, () => [0.79, 0.77, 0.73], (i, j) => [i / 12, j * 0.08]);
  { const kt = (q) => HR + 0.06 + HK * Math.sqrt(1 - (q / RD) ** 2); ag(Y("Gobek"), (i, j) => { const f = (i / 48) * 2 * PI, q = Math.max(0.002, 1.62 * (j / 8)); return hal(q, kt(q) - 0.005, f); }, 48, 8, () => [1, 1, 1], (i, j) => { const f = (i / 48) * 2 * PI, q = j / 16; return [0.5 + q * Math.sin(f), 0.5 + q * Math.cos(f)]; }); }
  // İç içe geçen halkalardan demir avize
  { const c = R.avize, h = 2.48, N = cep ? 20 : 36, tp = z(HR + HK), B = 4.3; const halka = (X, Yy, a, b, d, zz) => { for (let i = 0; i < N; i++) { const q = (t) => { const f = (t / N) * 2 * PI, u = a * Math.cos(f), v = b * Math.sin(f); return W(X + u * Math.cos(d) - v * Math.sin(d), Yy + u * Math.sin(d) + v * Math.cos(d), zz); }, P = q(i), Q = q(i + 1); Y("Demir").dort([P[0], P[1], P[2] - 0.02], [Q[0], Q[1], Q[2] - 0.02], [Q[0], Q[1], Q[2] + 0.02], [P[0], P[1], P[2] + 0.02], [0, 0, 1, 0, 1, 1, 0, 1], c); cubuk(S, G("Demir"), P, Q, 0.009, c, 4); } };
    for (let i = 0; i < 6; i++) { const f = (i / 6) * 2 * PI + 0.2; halka(Math.cos(f) * 0.65, Math.sin(f) * 0.65, 0.65, 0.44, f, h + (i % 2) * 0.03); const p = W(Math.cos(f) * 1.3, Math.sin(f) * 1.3, h); S.torna(G("Demir"), [p[0], p[1]], [[0.004, p[2] - 0.05], [0.05, p[2]], [0.004, p[2] + 0.05]], 6, kar(c, 1.2)); } halka(0, 0, 0.32, 0.32, 0, h + 0.01);
    S.torna(G("Pirinc"), [0, 0], [[0.01, z(B - 0.12)], [0.07, z(B - 0.07)], [0.08, z(B)], [0.05, z(B + 0.07)], [0.012, z(B + 0.12)]], 14, R.altin); cubuk(S, G("Demir"), W(0, 0, B), [0, 0, tp], 0.01, kar(c, 0.7), 5);
    for (let i = 0; i < 12; i++) { const f = (i / 12) * 2 * PI + 0.2, q = i % 2 ? 0.78 : 1.24, p = W(Math.cos(f) * q, Math.sin(f) * q, h), a = [p[0], p[1]]; cubuk(S, G("Demir"), p, W(0, 0, B), 0.004, kar(c, 0.7), 3); const y = p[2] - 0.2; for (let j = 0; j < 3; j++) { const t = (j / 3) * 2 * PI; cubuk(S, G("Pirinc"), [a[0], a[1], p[2]], [a[0] + 0.05 * Math.cos(t), a[1] + 0.05 * Math.sin(t), y + 0.02], 0.003, R.altin, 3); } S.torna(G("Demir"), a, [[0.047, y - 0.01], [0.052, y + 0.005], [0.047, y + 0.02]], 12, kar(c, 0.8)); S.torna(G("Kandil"), a, [[0.004, y - 0.17], [0.014, y - 0.16], [0.022, y - 0.12], [0.04, y - 0.06], [0.045, y]], cep ? 8 : 14, R.kandil); } }
  { const n0 = yonV(272.8), t0 = [-n0[1], n0[0]], q = (a, v) => W(n0[0] * a + t0[0] * v, n0[1] * a + t0[1] * v, 0.012); Y("Seccade").dort(q(3.45, -0.42), q(3.45, 0.42), q(2.15, 0.42), q(2.15, -0.42), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); }
  // Ortak mermer taban üstünde iki sanduka; başları kıbleye göre batıda
  const e1v = yonV(185.7), e2v = yonV(275.7), V0 = (cs, ct, h0) => (s, t, h) => W(e1v[0] * (cs - s) + e2v[0] * (ct + t), e1v[1] * (cs - s) + e2v[1] * (ct + t), h0 + h), Vt = V0(1.44, 0, 0); for (const [a, b, c] of [[-1.3, -0.095, 0], [-0.09, 1.12, 1]]) { kutuV(S, G("Tas"), Vt, 0.03, 2.57, a + (c ? 0 : 0.03), b - (c ? 0.03 : 0), 0, 0.2, kar(R.ic, 0.95)); kutuV(S, G("Mermer"), Vt, 0, 2.6, a, b, 0.19, 0.265, kar(R.taban, c ? 1 : 0.96)); }
  const V1 = V0(1.297, 0.515, 0.265), V2 = V0(1.287, -0.7, 0.265); besikSanduka(S, G("Kumas"), V1, { L: 2.3, w: 0.475, h: 0.73, t: 1.13, renk: R.sanduka, serit: R.serit, uc: kar(R.sanduka, 0.95), ortu: { s0: 0.42, s1: 2.27, sark: 0.09, ad: G("Ortu2"), sacak: R.altin, dis: 0.03 } }); besikSanduka(S, G("Kumas"), V2, { L: 2.12, w: 0.465, h: 0.71, t: 1.08, renk: R.sanduka, serit: R.serit, uc: kar(R.sanduka, 0.95), ortu: { s0: 0.06, s1: 1.66, sark: 0.17, ad: G("Ortu1"), sacak: R.altin, dis: 0.03 } });
  { const p = V1(0.14, 0, 1.13); S.torna(G("Kumas"), [p[0], p[1]], [[0.07, p[2] - 0.08], [0.06, p[2] + 0.06], [0.07, p[2] + 0.1]], 12, R.sanduka); kavuk(S, [p[0], p[1]], p[2] + 0.14, 0.9, G("Kumas"), G("Kumas"), { tepe: R.fes }); const q = V2(0.1, 0, 1.08); S.torna(G("Kumas"), [q[0], q[1]], [[0.045, q[2] - 0.06], [0.045, q[2] + 0.06], [0.125, q[2] + 0.07], [0.11, q[2] + 0.21], [0.004, q[2] + 0.22]], 16, R.fes); }
}
export function mrmCanli(o, S, K, sahne) {
  const at = (a, b, h) => { const q = o.W(a, b, h + o.F); return [q[0], q[2], -q[1]]; };
  return canliYap(S, K, sahne, mrmMalzeme(S.cep), { at, spot: [1.3, 1.6, 5.4], hedef: [-0.2, -0.3, 0.4], guc: 11, isik: [["#fff4e4", [0, 0, 1.95], 3.9, 9], ["#f3f5ff", [0.4, 0.2, 5.0], 3.5, 9], ["#f6f4ee", [-2.1, -0.9, 2.0], 3.0, 7]], gun: ["icMrmGun"], vitray: ["icMrmVitray"], bas: [["icMrmKandil", 0.8]], kam: [-1.6, 1.8, 1.7], icerde(x, y, h) { return Math.hypot(x, y) < 4.1 && h > o.g + 0.6 && h < o.g + 10.2; } });
}
