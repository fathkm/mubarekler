// HZ. HIDIR MAKAMI (Toroslar, Mersin): sokak köşesinde yeşil badanalı, düz damlı, alçak kubbeli küçük yapı.
// Dayanak: Commons'taki tek fotoğraf (Seyfettin33, CC BY-SA 4.0). Kamera iki yüzün kenarlarından çözüldü; ölçek kapının boyundan (2,15 m sayıldı).
// Var olan: iki sokak yüzü, taşkın dam döşemesi, kubbe, demir kapı, küçük çıkma duvar, ad levhası, iki uyarı levhası, ahşap direk ve payandası, kaldırım, sarı karolar, briket duvar, portakal ağacı, bahçe kapısı.
// Tahmin: arka ve sağ yan yüz (düz), kubbenin görünmeyen kısmı. İçi fotoğrafta yok, çizilmedi. Harita yapısı (10 × 10 m) bahçeyi de kapsıyor; güney köşesi esas alındı.
// Yerel eksen: köşe (0,0); a sağ yüz boyunca sağa, b sağ yüzden sokağa; kapı a = 0 yüzünde, b < 0; h = 0 kaldırım.
import { agacEkle } from "./bulut-a-ortak.js";
import { cevreEkle, kablo } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kirSer, govde } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { qrMalzeme, R } from "./hz-hidir-doku.js";

const EN = 2.97, BO = 4.3, H = 2.84, DT = 0.23, TA = 0.24, KP = [2.72, 3.65, 2.15], uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
export function hzHidir(S) {
  const X = eksen(S, [-2.7, -7.5], 153, [6, 6], 0.15), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer, uz = (a, b) => Math.hypot(Math.max(-2.2 - a, a - 5, 0), Math.max(-6 - b, b - 2.4, 0));
  const kal = (a, b) => (a >= 0 && b <= 0 ? 0.02 : 0), Zd = (a, b) => { const q = yum(uz(a, b) / 4), d = a > -1.45 && b < 1.75 ? kal(a, b) : -0.13; return d * (1 - q) + (S.ham(...P(a, b)) - g + 0.06) * q; };
  const Za = (a, b) => { const q = yum(uz(a, b) / 4); return -0.13 * (1 - q) + (S.ham(...P(a, b)) - g + 0.06) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 5 ? ham(x, y, h) : g + Zd(a, b) - 0.25 * yum((5 - q) / 2); };
  const o = sahneO(S, X, {
    merkez: P(EN / 2, -BO / 2), yari: 5, tepe: 4.3, vakit: "ogle", icMalzeme: () => qrMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: -0.9, e: 0.02, d: 9.2, dik: { s: -0.9, e: 0.03, d: 12 } }, yayDar: [-6, 4], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.35 && a < 9 && b > -9 && b < 0.35) return false; return Math.hypot(a + 0.25, b - 0.9) < 0.4 ? false : uz(a, b) < 6 ? true : undefined; },
    dolu: [X.pol([[0, -BO], [EN, -BO], [EN, 0], [0, 0]])], sil: (q) => { const [a, b] = ab(...q.m); return a > -1 && a < 11 && b > -11 && b < 1; }, alan: [], yuru: [...P(-3.5, 3.5), ...P(-0.9, 0.2)],
    agac: []
  });
  o.ziyaret = () => [
    { yol: [W(-6.5, 3.4, 1.55), W(-5.2, 1.6, 1.5)], bak: W(0.4, -1.8, 1.5), ad: "Hz. Hıdır Makamı", yazi: "Mersin Toroslar’da, bir sokak köşesindeki küçük makam. Kaynağa göre burası kabir değil, hatıra olarak ziyaret edilen bir makamdır; peygamber ve sahabe makamlarının çoğu böyledir." },
    { yol: [W(-3.2, -1.9, 1.5), W(-2.3, -2.6, 1.5)], bak: W(0, -3.0, 1.5), ad: "Kapı", yazi: "Yeşil badanalı yapının koyu demir kapısı ara sokağa açılır; üstündeki beyaz levhada “Hz. HIDIR” yazar. İçini gösteren fotoğraf bulunmadığı için ziyaret kapıda biter." },
    { yol: [W(-2.2, 1.9, 1.5), W(0.9, 3.4, 1.5)], bak: W(1.5, 0, 1.6), ad: "Sokak yüzü", yazi: "Düz damın ortasında alçak bir kubbe yükselir. Sokağa bakan duvarda “Türbe duvarına yazı yazmayın” uyarısı asılıdır; levhanın üst satırları okunamadığı için boş bırakıldı. Arka yüzler fotoğrafta görünmez, sade çizildi." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -2.5 && a < 9 && b > -9 && b < 2.6; }); takimla(S, "qr", o, R.tas, R.koyu, 4830); const { r, T_: K } = o, { Y, pano, yanlar } = K, cub = (ad, p, q, k, c, n = 6) => cubuk(S, ad, p, q, k, c, n);

  function yapi() {
    const ko = [[0, 0], [EN, 0], [EN, -BO], [0, -BO]], ad = "qrSiva"; // 0: sokak yüzü, 1: sağ yan, 2: arka, 3: kapı yüzü
    for (let i = 0; i < 4; i++) { const p = ko[i], q = ko[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-t[1], t[0]], eg = (h) => 0.045 * Math.max(0, h) / H, N = (u, h, d = 0) => W(p[0] + t[0] * u + n[0] * (d + eg(h)) + t[0] * (u / l - 0.5) * 2 * eg(h), p[1] + t[1] * u + n[1] * (d + eg(h)) + t[1] * (u / l - 0.5) * 2 * eg(h), h);
      const kp = i === 3 ? D4(BO - KP[1], BO - KP[0], 0, KP[2]) : null, kk = kp && D4(BO - KP[1], BO - KP[0], 0.0, KP[2]), bos = kp ? [kk] : [], c = kar(R.bir, i === 3 ? 0.97 : 1), nx = 6, nz = 6; if (!kp) for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const u0 = (l * a) / nx, u1 = (l * (a + 1)) / nx, z = (k) => -0.4 + ((H + 0.4) * k) / nz, d = (k) => kar(c, 0.8 + 0.2 * yum(z(k) / 0.45)); Y("Siva").dort(N(u0, z(b)), N(u1, z(b)), N(u1, z(b + 1)), N(u0, z(b + 1)), [u0 / 3 + i * 0.3, z(b) / 3, u1 / 3 + i * 0.3, z(b) / 3, u1 / 3 + i * 0.3, z(b + 1) / 3, u0 / 3 + i * 0.3, z(b + 1) / 3], d(b + 0.5)); }
      else pano(ad, N, D4(0, l, -0.4, H), 0, c, (u, h) => [u / 3 + i * 0.3, h / 3], bos); kirSer(K, "qrKir", N, [0, l, -0.02, H], bos, i * 0.27, 0.006, 5);
      if (kp) { yanlar(ad, N, kapa(kk), 0, -0.13, kar(R.bir, 0.8)); const [u0, u1] = [BO - KP[1], BO - KP[0]], y = Y("DuzB"); pano("qrDuzB", N, kk, -0.13, R.koyu); const c = kar(R.koyu, 1.4); for (const [a, b, z0, z1] of [[u0, u0 + 0.05, 0, KP[2]], [u1 - 0.05, u1, 0, KP[2]], [u0, u1, KP[2] - 0.05, KP[2]]]) kut(y, N, a, b, z0, z1, -0.13, -0.07, c, 1); for (const [z0, z1] of [[0.12, 0.95], [1.08, 2.0]]) { kut(y, N, u0 + 0.12, u1 - 0.12, z0, z1, -0.13, -0.115, kar(R.koyu, 1.15), 1); } kut(y, N, u1 - 0.17, u1 - 0.11, 1.0, 1.12, -0.13, -0.09, R.gri, 1); cub("qrDuzB", N(u1 - 0.14, 1.06, -0.08), N(u1 - 0.26, 1.06, -0.08), 0.009, R.gri, 6); kut(Y("Tas"), N, u0, u1, -0.05, 0.03, -0.13, 0.05, kar(R.tas, 0.9), 1.4);
        // Levhalar
        kut(y, N, 0.71, 1.34, 2.22, 2.52, 0, 0.02, R.beyaz, 1); pano("qrAd", N, D4(0.72, 1.33, 2.23, 2.51), 0.022, R.ak, (u, h) => [(u - 0.72) / 0.61, (h - 2.23) / 0.28]); kut(y, N, 1.73, 2.27, 1.9, 2.37, 0, 0.015, R.koyu, 1); pano("qrUy", N, D4(1.73, 2.27, 1.9, 2.37), 0.017, kar(R.ak, 0.8), (u, h) => [(u - 1.73) / 0.54, (h - 1.9) / 0.47]); }
      if (i === 0) { kut(Y("DuzB"), N, 1.34, 1.89, 2.03, 2.47, 0, 0.018, R.beyaz, 1); pano("qrUy", N, D4(1.34, 1.89, 2.03, 2.47), 0.02, R.ak, (u, h) => [(u - 1.34) / 0.55, (h - 2.03) / 0.44]); } }
    // Kapının yanındaki alçak çıkma duvar
    { const N = (u, h, d) => W(-d, -u, h), y = Y("Siva"); kut(y, N, 3.8, 4.45, -0.3, 1.72, 0, 0.23, kar(R.bir, 0.96), 3); }
    // Taşkın dam: kenarı kırık döşeme
    { const e = TA, A = [-e, -BO - e], B = [EN + e, e], kn = [[A[0], B[1]], [B[0], B[1]], [B[0], A[1]], [A[0], A[1]]], y = Y("Siva"); for (let i = 0; i < 4; i++) { const p = kn[i], q = kn[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = 26, f = (k) => [p[0] + ((q[0] - p[0]) * k) / m, p[1] + ((q[1] - p[1]) * k) / m], tz = (k) => H + DT + (k % m ? 0.011 * Math.sin(k * 5.1 + i) * Math.sin(k * 1.7) : 0); for (let k = 0; k < m; k++) { const a = f(k), b = f(k + 1); y.dort(W(...a, H - 0.01), W(...b, H - 0.01), W(...b, tz(k + 1)), W(...a, tz(k)), [(l * k) / m / 3, 0, (l * (k + 1)) / m / 3, 0, (l * (k + 1)) / m / 3, 0.08, (l * k) / m / 3, 0.08], kar(R.bir, 1.03)); } const n2 = kn[(i + 1) % 4]; const ic = [[0, 0], [EN, 0], [EN, -BO], [0, -BO]]; y.dort(W(...ic[i], H - 0.01), W(...ic[(i + 1) % 4], H - 0.01), W(...n2, H - 0.01), W(...kn[i], H - 0.01), uv, kar(R.bir, 0.62)); }
      y.dort(W(A[0], B[1], H + DT - 0.012), W(B[0], B[1], H + DT - 0.012), W(B[0], A[1], H + DT - 0.012), W(A[0], A[1], H + DT - 0.012), [0, 0, 1.1, 0, 1.1, 1.6, 0, 1.6], kar(R.bir, 0.9)); }
    { const c = [EN / 2, -BO / 2], rr = 1.2, ns = cep ? 24 : 40, nh = 12; ag(Y("Siva"), (i, j) => { const f = -(i / ns) * 2 * PI, t = (j / nh) * PI / 2; return W(c[0] + Math.sin(f) * rr * Math.cos(t), c[1] + Math.cos(f) * rr * Math.cos(t), H + DT - 0.05 + rr * 0.97 * Math.sin(t)); }, ns, nh, () => R.kub, (i, j) => [(i / ns) * 2.5, (j / nh) * 0.63]); }
  }
  function cevre() {
    const y = Y("DuzB"), duz = (ad, L, z, c, k) => { const m = [L.reduce((s, p) => s + p[0], 0) / L.length, L.reduce((s, p) => s + p[1], 0) / L.length]; for (let i = 0; i < L.length; i++) { const p = L[i], q = L[(i + 1) % L.length]; Y(ad).dort(W(...q, z), W(...p, z), W(...m, z), W(...m, z), [q[0] / k, q[1] / k, p[0] / k, p[1] / k, m[0] / k, m[1] / k, m[0] / k, m[1] / k], c); } };
    // Kaldırım ve bordür; köşesi yuvarlak, yere alçalır
    const ar = Array.from({ length: 9 }, (_, i) => { const f = PI + (i / 8) * (PI / 2); return [-0.35 + Math.cos(f) * 1.1, 0.65 - Math.sin(f) * 1.1]; }), k = [[-1.45, -9], ...ar, [9, 1.75]]; for (let i = 1; i < k.length; i++) { const p = k[i - 1], q = k[i], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.8)); for (let j = 0; j < n; j++) { const a = p.map((v, t) => v + ((q[t] - v) * j) / n), b = p.map((v, t) => v + ((q[t] - v) * (j + 1)) / n), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], N = (u, h, d) => W(a[0] + t[0] * u - t[1] * d, a[1] + t[1] * u + t[0] * d, h); kut(Y("Tas"), N, 0.005, l - 0.005, -0.3, 0.004, -0.16, 0, kar(R.bordur, 0.92 + 0.14 * r()), 1.2); } }
    const Kd = (a0, a1, b0, b1) => { const n = Math.max(1, Math.round((a1 - a0) / 1)), m = Math.max(1, Math.round((b1 - b0) / 1)); ag(Y("Kal"), (i, j) => { const a = a1 - ((a1 - a0) * i) / n, b = b0 + ((b1 - b0) * j) / m; return W(a, b, 0); }, n, m, () => R.ak, (i, j) => [(a1 - ((a1 - a0) * i) / n) / 3.2, (b0 + ((b1 - b0) * j) / m) / 3.2]); }; Kd(-1.3, 0.05, -9, 0.65); Kd(0.05, 9, -0.05, 1.6); duz("Kal", [[-1.3, 0.65], ...ar.slice(1, -1).map(([a, b]) => [a + 0.1, b - 0.1]), [-0.35, 1.6], [0.05, 1.6], [0.05, 0.65]], 0, R.ak, 3.2);
    { const L = [[-1.14, 0.45], [-0.3, 0.06], [0.42, 1.3], [-0.55, 1.58], [-1.0, 1.2]]; duz("Sari", L, 0.006, R.ak, 0.8); }
    // Asfalt; yola doğru haritadaki sokağa karışır
    const As = (a0, a1, b0, b1) => { const n = Math.round((a1 - a0) / 0.5), m = Math.round((b1 - b0) / 0.5); ag(Y("Asf"), (i, j) => { const a = a1 - ((a1 - a0) * i) / n, b = b0 + ((b1 - b0) * j) / m; return W(a, b, Za(a, b)); }, n, m, () => R.asf, (i, j) => [(a1 - ((a1 - a0) * i) / n) / 3, (b0 + ((b1 - b0) * j) / m) / 3]); }; As(-6.6, -1.4, -9, 6.4); As(-1.4, 9, 1.7, 6.4);
    ag(Y("Cim"), (i, j) => W(9 - (9 * i) / 9, -9 + (9 * j) / 9, 0.02), 9, 9, () => R.ak, (i, j) => [i / 2, j / 2]);
    // Ahşap direk, payanda, sayaç kutusu
    cub("qrAh", W(-0.27, 0.9, -0.2), W(-0.24, 0.9, 7.6), 0.105, R.ahsap, 12); cub("qrAh", W(-0.54, -1.03, -0.1), W(-0.27, 0.78, 5.05), 0.095, kar(R.kizil, 1.25), 10); for (const z of [4.95, 5.03]) cub("qrDuzB", W(-0.4, 0.86, z), W(-0.12, 0.86, z + 0.01), 0.012, R.tel, 5); kut(y, (u, h, d) => W(-0.3 - d, 0.9 + u, h), -0.13, 0.13, 5.6, 6.0, 0.08, 0.24, R.beyaz, 1);
    // Beton direk (sokağın ilerisinde)
    { const c = [-1.5, -7.4], n = 9; for (const s of [-1, 1]) kut(Y("Tas"), (u, h, d) => W(c[0] + u, c[1] + d, h), s < 0 ? -0.13 : 0.07, s < 0 ? -0.07 : 0.13, -0.2, 7.2, -0.09, 0.09, R.direk, 1.5); for (let i = 0; i <= n; i++) kut(Y("Tas"), (u, h, d) => W(c[0] + u, c[1] + d, h), -0.08, 0.08, i * 0.72, i * 0.72 + 0.22, -0.06, 0.06, kar(R.direk, 0.92), 1.5); for (const z of [6.2, 6.6, 7.0]) cub("qrDuzB", W(c[0] - 0.8, c[1], z), W(c[0] + 0.3, c[1], z), 0.03, R.tel, 5); }
    // Bahçe: briket duvar, demir kapı, tel örgü
    const bri = (p, q, h) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; kut(Y("Bri"), (u, z, d) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, z), 0, l, -0.2, h, -0.09, 0.09, R.ak, 4); }; bri([3.22, -0.12], [3.42, -0.12], 1.5); bri([3.5, -0.12], [9, -0.12], 1.1); bri([0, -6.6], [0, -9], 1.25); kut(Y("Tas"), (u, h, d) => W(3.3 + u, -0.02 + d, h), 0, 0.2, -0.1, 0.72, 0, 0.16, kar(R.direk, 1.05), 1.4);
    for (let i = 0; i < 4; i++) { const a = 3.9 + i * 1.6; cub("qrDuzB", W(a, -0.12, 1.0), W(a, -0.12, 2.1), 0.022, R.pas, 5); cub("qrDuzB", W(a, -0.12, 2.1), W(a - 0.18, 0.1, 2.3), 0.018, R.pas, 5); } for (let j = 0; j < 8; j++) cub("qrDuzB", W(3.4, -0.12, 1.15 + j * 0.13), W(9, -0.12, 1.15 + j * 0.13), 0.0035, R.tel, 4); for (let i = 0; i < 44; i++) cub("qrDuzB", W(3.45 + i * 0.126, -0.12, 1.12), W(3.45 + i * 0.126, -0.12, 2.06), 0.0025, R.tel, 4);
    { const N = (u, h, d) => W(-d, -u, h), y = Y("DuzB"); for (const [u0, u1] of [[4.62, 5.58], [5.6, 6.56]]) { kut(y, N, u0, u1, 0.06, 1.22, -0.02, 0.02, R.kapi, 1); kut(y, N, u0, u1, 1.4, 1.44, -0.02, 0.02, kar(R.kapi, 0.8), 1); for (const u of [u0, (u0 + u1) / 2, u1 - 0.04]) kut(y, N, u, u + 0.04, 0.03, 1.44, -0.03, 0.03, kar(R.kapi, 0.8), 1); } cub("qrDuzB", W(0, -4.6, 0), W(0, -4.6, 1.5), 0.035, R.kapi, 8); }
    // Portakal ağacı: iki gövde, yuvarlak taç, meyveler
    const tac = (m, q, n, L, boy, dz = 1) => { ag(Y("DuzB"), (i, j) => { const f = -(i / 14) * 2 * PI, t = (j / 8) * PI, e = 0.86 * (1 + 0.1 * Math.sin(f * 3 + j)); return W(m[0] + Math.sin(f) * Math.sin(t) * q * e, m[1] + Math.cos(f) * Math.sin(t) * q * e, m[2] - Math.cos(t) * q * dz * e); }, 14, 8, () => kar(L[3], 0.55), (i, j) => [i, j]); const F = (r, k = 1) => { const f = r() * 6.283, t = Math.acos(1 - 2 * r()), e = q * (0.86 + 0.2 * r()) * k; const d = [Math.sin(f) * Math.sin(t), Math.cos(f) * Math.sin(t)], w = W(m[0] + d[0] * e, m[1] + d[1] * e, m[2] - Math.cos(t) * e * dz), c = P(m[0], m[1]), v = [w[0] - c[0], w[1] - c[1]], l = Math.hypot(...v) || 1; return [w, [v[0] / l, v[1] / l]]; }; yaprakla(S, "qrOt", F, n, r, L, boy, 1); return F; };
    for (const m of [[1.2, -6.4, 3.0], [0.7, -7.6, 2.5], [2.2, -7.5, 2.7]]) { govde(S, "qrAh", W(m[0], m[1], 0), 1.6, 0.1, r, R.ahsap); const F = tac(m, 1.3, 2300, R.yes, 0.05); for (let i = 0; i < 60; i++) { const [p] = F(r, 1.03), q = 0.036, c = R.por[(r() * 3) | 0]; const y = Y("DuzB"), n = 6; for (let u = 0; u < n; u++) for (const s of [-1, 1]) { const f0 = (u / n) * 6.283, f1 = ((u + 1) / n) * 6.283, a = [p[0] + Math.cos(f0) * q, p[1] + Math.sin(f0) * q, p[2]], b = [p[0] + Math.cos(f1) * q, p[1] + Math.sin(f1) * q, p[2]], t = [p[0], p[1], p[2] + s * q]; s > 0 ? y.dort(a, b, t, t, uv, c) : y.dort(b, a, t, t, uv, kar(c, 0.75)); } } }
    // Yapının arkasındaki zeytin öbeği
    for (const [a, b, z, q] of [[4.8, -2.4, 3.7, 1.5], [6.2, -3.2, 3.9, 1.6], [4.8, -4.8, 3.9, 1.7]]) { govde(S, "qrAh", W(a, b, 0), 2.4, 0.11, r, R.ahsap); tac([a, b, z], q, 2300, R.zey, 0.036, 1.05); }
    otlar(K, W, Zd, r, cep ? 260 : 700, (r) => { const k = r(); return k < 0.35 ? [-0.02 - r() * 0.16, -4.5 - r() * 1.2, 0.06 + r() * 0.2] : k < 0.6 ? [-1.45 - r() * 0.08, -7 + r() * 7.6, 0.03 + r() * 0.08] : k < 0.75 ? [0.02 - r() * 0.08, -2.6 + r() * 2, 0.03 + r() * 0.07] : [3.55 + r() * 1.2, r() * 0.12, 0.06 + r() * 0.28]; }, [...R.ot, ...R.yes], "Ot", 1);
  }
  o.yap = () => { yapi(); cevre(); };
  // Arsanın sağındaki koyu iğne yapraklı ağaç ve direkten geçen elektrik telleri
  cevreEkle(S, o, () => { agacEkle(S, [["cam", ...P(6.9, -2.9), 1.0, "karacam"]]); const T = [...P(-0.27, 0.9), g + 7.35]; for (const [a, b, h, s] of [[-6, -22, 7.6, 0.8], [-6.4, -22, 7.2, 0.9], [22, 3.6, 7.8, 0.9], [-14, 9, 7.6, 0.7]]) kablo(S, T, [...P(a, b), g + h], s, 0.011); });
  return o;
}
