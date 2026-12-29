// Ebû Şeybe el-Hudrî Türbesi'nin çatısı, önündeki çelik çardak ile koruma ağı, iç sur, iki burç ve dış sur. Dayanak ve tahminler: ebu-seybe.js
import { cubuk } from "./hudayi.js";
import { duzM, ag } from "./uc-kumbetler-orgu.js";
import { egik, kiremit, mahya } from "./ahmed-gazi-becin-ortak.js";
import { PI, kar } from "./cimcime-ortak.js";
import { R } from "./ebu-seybe-doku.js";
import { D4, B1, FA, FB, FD, HA, HB, HS, SAC, SUR, K1, K2 } from "./ebu-seybe.js";

const SH = 9.2, DIS = [[-10.5, -36], [-19, -17.3], [-15.9, -13], [-29.4, 23], [-12.2, 30.5]]; // iç surun yüksekliği; dış surun çizgisi
export function ebCati(S, o) {
  const { P, W, g, r, hat, T_: { Y, sec, kutu } } = o, cep = !!S.cep, e = 0.85, y0 = SAC + 0.25, rk = (z) => kar(sec(R.kiremit, z), 0.82 + z() * 0.26), ince = cep ? { en: 0.34, boy: 0.6, k: 4 } : { k: 5 }, kaba = { en: 0.34, boy: 0.6, k: 4 };
  const ev = (a0, a1, b0, b1, h, yk, m0, m1, bm) => { const T0 = W(m0, bm, h + yk), T1 = W(m1, bm, h + yk), ot = W((m0 + m1) / 2, bm, h + yk), ky = (m1 - m0) / 2;
    const yuz = (p, q, tp, us, k) => { const M = egik(W(...p, h), W(...q, h), tp), l = M.l / 2; kiremit(Y("Kiremit"), M, M.L, (u) => l + (us - l) * Math.min(1, u / M.L), r, rk, k); };
    yuz([a0, b1], [a1, b1], ot, ky, ince); yuz([a1, b0], [a0, b0], ot, ky, kaba); yuz([a0, b0], [a0, b1], T0, 0.02, ince); yuz([a1, b1], [a1, b0], T1, 0.02, kaba);
    for (const [p, q] of [[[a0, b1], T0], [[a0, b0], T0], [[a1, b1], T1]]) mahya(S, "ebKiremit", W(...p, h + 0.05), q, r, rk); mahya(S, "ebKiremit", T0, T1, r, rk);
    // Ahşap saçak altı, alın tahtası ve oluk; z içeri doğru eksi
    const k = [[a0, b0], [a0, b1], [a1, b1]]; for (let i = 0; i < 2; i++) { const [l, M] = hat(k[i], k[i + 1]), m = Math.round(l / 0.14); for (let j = 0; j < m; j++) { const u0 = (l * j) / m, u1 = (l * (j + 1)) / m - 0.006; Y("Ahsap").dort(M(u0, h - 0.06, 0), M(u1, h - 0.06, 0), M(u1, h - 0.06, -e - 0.02), M(u0, h - 0.06, -e - 0.02), [u0, 0, u1, 0, u1, 0.5, u0, 0.5], kar(R.sacak, 0.85 + r() * 0.3)); } kutu("ebAhsap", M, l / 2, h - 0.12, l, 0.15, -0.02, 0.01, kar(R.sacak, 0.9)); cubuk(S, "ebDemir", M(0, h, 0.06), M(l, h - 0.02, 0.06), 0.06, R.oluk, 7); } };
  ev(FA - e, FD + 1.2, HS - 0.6, FB + e, y0, 1.35, -1.1, 2.4, 0.3); ev(HA - e, 3.0, HB - 0.5, HS + 0.1, y0 + 0.2, 1.3, -2.2, 0.6, -6.3);
  for (const [a, b] of [[HA - 0.07, HB + 0.1], [FA - 0.07, FB - 0.12]]) { const p = P(a, b); cubuk(S, "ebDemir", [...p, g], [...p, g + y0 + 0.05], 0.045, R.oluk, 8); }
}
// Paslı çelik çardak: direkler yolun kenarında, ağ cepheden direklere iner
export function ebCardak(S, o) {
  const { P, g, ab, t, Gy, Hm, T_: { Y } } = o, c = R.corten, yon = [P(1, 0)[0] - P(0, 0)[0], P(1, 0)[1] - P(0, 0)[1]]; void t;
  const sira = (M, L, u0, u1, z1) => { for (const u of L) { const w = M(u, 0, z1), [a, b] = ab(w[0], w[1]), p = P(a, b); S.kutu("ebDemir", p, yon, g, 0.3, 0.3, 0.02, [0.7, 0.7, 0.68]); S.kutu("ebDemir", p, yon, g, 0.15, 0.15, 3.15, c); cubuk(S, "ebDemir", M(u, 3.12, z1 + 0.25), M(u, 3.62, 0.02), 0.07, c, 4); cubuk(S, "ebDemir", M(u, 2.45, z1), M(u, 3.24, z1 - 0.75), 0.045, c, 4); } for (const [h, z] of [[3.12, z1 + 0.22], [3.56, 0.12]]) cubuk(S, "ebDemir", M(u0, h, z), M(u1, h, z), 0.055, c, 4); const N = Math.round((u1 - u0) / 0.5); ag(Y("Ag"), (i, j) => { const s = j / 5, v = i / N; return M(u0 + (u1 - u0) * v, 3.6 - 0.46 * s - 0.22 * Math.sin(PI * s) * (0.75 + 0.25 * Math.sin(v * 9)), 0.1 + (z1 + 0.12) * s); }, N, 5, () => B1, (i, j) => [((u1 - u0) * i) / N / 0.62, (j / 5) * 3.4]); };
  sira(Gy, [-4.6, -0.55, 4.6], FA - 1.0, FD + 0.6, 2.25); sira(Hm, [-9.3, -3.6], HB - 0.5, HS + 0.4, 1.9);
}
export function ebSurlar(S, o) {
  const { P, g, r, hat, cev, T_: { Y, sec, pano, yanlar, kutu, izgara } } = o, cep = !!S.cep, n = o.on;
  const mazgal = (ad, M, u0, u1, H, d0, d1) => { const m = Math.max(1, Math.round((u1 - u0) / 2.7)), w = (u1 - u0) / m; for (let i = 0; i < m; i++) { if (r() < 0.22) continue; kutu(ad, M, u0 + (i + 0.5) * w + (r() - 0.5) * 0.3, H, 1.35 + r() * 0.35, 0.7 + r() * 1.15, d1, d0, B1); } };
  // Büyük yüzeyler ızgarayla örülür: geniş koyu lekeler doku tekrarını gizler
  const lk = (u, h, s) => 0.86 + 0.1 * Math.sin(u * 0.61 + s) * Math.sin(h * 0.83 + s * 2) + 0.07 * Math.sin(u * 1.37 + h * 0.5 + s * 3), yuzey = (ad, M, u0, u1, h0, h1, z, s) => { const N = Math.max(1, Math.round((u1 - u0) / 1.1)), K = Math.max(1, Math.round((h1 - h0) / 1.1)), X = (i) => u0 + ((u1 - u0) * i) / N, H = (j) => h0 + ((h1 - h0) * j) / K; ag(Y(ad), (i, j) => M(X(i), H(j), z), N, K, (i, j) => { const k = lk(X(i), H(j), s) * (j === K ? 0.82 : 1); return [k, k * 0.985, k * 0.96]; }, (i, j) => [(X(i) + s * 1.3) / 4, H(j) / 4]); };
  // p'den q'ya giderken görünen yüz solda (z artı)
  const parca = (p, q, H, kal, { delik = [], mz = 1 } = {}) => { const [l, M] = hat(p, q), I = (u, h, z = 0) => M(l - u, h, -kal - z), N = Math.ceil(l / 1.5); if (delik.length) { const a = delik[0][0][0] - 1, b = delik[0][1][0] + 1; yuzey("Sur", M, 0, a, -1.2, H, 0, 0); yuzey("Sur", M, b, l, -1.2, H, 0, 0); yuzey("Sur", M, a, b, 3.6, H, 0, 0); pano("ebSur", M, D4(a, b, -1.2, 3.6), 0, [0.86, 0.85, 0.83], (u, h) => [u / 4, h / 4], delik); } else yuzey("Sur", M, 0, l, -1.2, H, 0, 0); yuzey("Sur", I, 0, l, -1.2, H, 0, 0.3); ag(Y("Sur"), (i, j) => M((l * i) / N, H + (j % 4 ? Math.sin(i * 2.1 + j) * 0.12 + 0.06 : 0), (-kal * j) / 4), N, 4, () => [0.9, 0.88, 0.8], (i, j) => [(l * i) / N / 4, (kal * j) / 16]); if (mz) mazgal("ebSurT", M, 0, l, H - 0.05, -0.05, -0.7); for (const u of [0, l]) pano("ebSur", (x, h, z = 0) => M(u + z, h, -x), D4(0, kal, -1.2, H), 0, B1, (x, h) => [x / 4, h / 4]); return [l, M]; };
  const kemer = (M, u, w, y0, z, gen, ek) => { const m = Math.round((PI * (w / 2 + gen / 2) * (1 + ek)) / 2 / 0.085); for (let i = 0; i < m; i++) { const a0 = PI - (i / m) * PI, a1 = PI - ((i + 0.74) / m) * PI, pt = (q, a) => M(u + Math.cos(a) * (w / 2 + q), y0 + Math.sin(a) * ((w / 2) * ek + q), z); Y("Tugla").dort(pt(0, a0), pt(0, a1), pt(gen, a1), pt(gen, a0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(sec(R.tugla), 0.85 + r() * 0.3)); } };
  const kule = ([a, b], ap, faz, H, HT) => { const m = P(a, b), e = ap * Math.tan(PI / 8), az = Math.atan2(n[0], n[1]); for (let k = 0; k < 8; k++) { const M = duzM(m, az + ((k + faz) * PI) / 4, ap, g), del = [k % 2 ? D4(-0.2, 0.2, HT + 2.6, HT + 4) : D4(-1.5, -1.1, HT + 1, HT + 2.2)]; yuzey("Kesme", M, -e, e, -1.5, HT, 0.05, k); { const [q] = del, x0 = q[0][0], x1 = q[1][0], y0 = q[0][1], y1 = q[2][1]; for (const [a, b, c, d] of [[-e, x0, HT, H], [x1, e, HT, H], [x0, x1, HT, y0], [x0, x1, y1, H]]) yuzey("SurT", M, a, b, c, d, 0, k); } for (const p of del) { yanlar("ebSurT", M, cev(p), 0, -0.6, [0.6, 0.58, 0.55]); pano("ebKara", M, p, -0.55, B1); } kutu("ebKesme", M, 0, HT - 0.02, 2 * e + 0.12, 0.2, -0.1, 0.14, [0.92, 0.9, 0.86]); mazgal("ebSurT", M, -e, e, H - 0.05, 0, -0.65); } S.b("ebSur").duz(Array.from({ length: 8 }, (_, k) => { const f = az + ((k + faz + 0.5) * PI) / 4, q = ap / Math.cos(PI / 8); return [m[0] + Math.sin(f) * q, m[1] + Math.cos(f) * q]; }).reverse(), null, g + H, [0.85, 0.83, 0.76], 4); };
  // Türbenin yanındaki iç sur ve demir kanatlı kapısı
  { const u = 11.6, gw = 1.9, gh = 2.55, cp = D4(u - gw / 2, u + gw / 2, 0, gh), [, M] = parca(SUR[0], SUR[1], SH, 6.4, { delik: [cp] }); yanlar("ebSur", M, cev(cp), 0, -1.1, [0.8, 0.77, 0.72]); pano("ebKara", M, cp, -1.1, B1); kutu("ebAhsap", M, u, gh, gw + 0.7, 0.2, -0.2, 0.05, kar(R.sacak, 0.8)); kemer(M, u, gw + 1.0, gh + 0.2, 0.03, 0.55, 0.6); for (const s of [-1, 1]) { const x = u + (s * gw) / 4; kutu("ebDemir", M, x, 0.05, gw / 2 - 0.03, 1.05, -0.42, -0.38, R.yesil); izgara(M, x - gw / 4 + 0.03, x + gw / 4 - 0.03, 1.1, gh - 0.04, -0.4, { a: 0.15, b: 0.17, q: 0.012, c: R.demir }); } }
  kule(K1, 6.3, 0.5, 14.5, 6.2); kule(K2, 7.6, 0.5, 14.2, 6.0);
  parca([22, -24], [14.6, -11.5], 9, 3); parca([33, -52], [22, -24], 9, 3, { mz: !cep }); parca([-9.8, 32.5], [-23, 60], 8.5, 2.6, { mz: !cep });
  // Hamdullah odasının kuzeyindeki kaba duvar ve dış sur
  parca([HA - 0.05, HB - 5.2], [HA - 0.05, HB], 3.7, 1.1, { mz: 0 }); parca([4.2, HB - 5.2], [HA - 0.05, HB - 5.2], 3.4, 1.1, { mz: 0 }); for (let i = 1; i < DIS.length; i++) parca(DIS[i], DIS[i - 1], i > 2 ? 4.6 : 4.2, 1.5);
}
