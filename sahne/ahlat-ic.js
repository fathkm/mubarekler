// Ahlat kümbetlerinin yuvarlak ziyaret katı: taş örgülü duvar, taş kubbe, döşeme. Hüseyin Timur ve Emîr Bayındır modelleri kullanır.
import { yum } from "./bursa-ortak.js";
import { tasDuvar, ag, yon } from "./uc-kumbetler-orgu.js";
import { sirala } from "./tahir-zuhre-orgu.js";
import { kar, PI } from "./ahlat-ortak.js";

/** o: { on malzeme öneki, RI, FI döşeme kotu, KH kubbe kotu, DH, bolme: [{ az, yw (radyan), h0, h1, delik }], renkler, derz, kubbe } ; IM(az) içeriden bakana göre u sağa, d odaya */
export function yuvarlakOda(K, S, { on, RI, FI, KH, DH, bolme, renkler, derz, kubbe = renkler, dos = "Dos", silme = true }) {
  const { C, f0, g, r, sec, cep } = K, Y = (ad) => S.b(on + ad), IM = (az) => (u, h, d = 0) => { const n = yon(f0 + az + u / RI); return [C[0] + n[0] * (RI - d), C[1] + n[1] * (RI - d), g + h]; };
  for (const { az, yw, h0 = FI, h1 = KH, delik = [] } of bolme) tasDuvar(Y("Tas"), IM(az), sirala(h0, h1, 0.42), () => [-yw * RI, yw * RI], { r, en: [0.4, 0.85], g: 0.006, dd: 0.01, delik, derz, renk: (j, z, u, h) => kar(sec(renkler, z), (0.84 + z() * 0.28) * (1 - 0.14 * Math.exp((FI - h) / 0.4))) });
  const E = (t, q, h) => [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), g + h], hal = (q0, h0, q1, h1, c, n = 64) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, v = (i * 0.35) % 1; Y("Tas").dort(E(b, q0, h0), E(a, q0, h0), E(a, q1, h1), E(b, q1, h1), [v, 0, v + 0.09, 0, v + 0.09, 0.05, v, 0.05], c); } };
  if (silme) { hal(RI, KH - 0.16, RI - 0.09, KH - 0.1, renkler[2]); hal(RI - 0.09, KH - 0.1, RI - 0.1, KH, kar(renkler[2], 1.1)); hal(RI - 0.1, KH, RI, KH + 0.01, kar(renkler[2], 0.6)); }
  const KB = 11, on2 = (t) => [RI * Math.cos((t * PI) / 2), KH + DH * Math.sin((t * PI) / 2)]; for (let j = 0; j < KB; j++) { const [q0, h0] = on2(j / KB), [q1, h1] = on2((j + 1) / KB), n = Math.max(8, Math.round((2 * PI * q0) / 0.46)), kd = r(); for (let i = 0; i < n; i++) { const e = 0.012 * (4 / Math.max(1, q0)), a = ((i + kd + e) / n) * 2 * PI, b = ((i + 1 + kd - e) / n) * 2 * PI, c = kar(sec(kubbe), 0.84 + r() * 0.3), u = r(), v = r(); Y("Tas").dort(E(b, q0, h0 + 0.006), E(a, q0, h0 + 0.006), E(a, Math.max(0.01, q1), h1 - 0.006), E(b, Math.max(0.01, q1), h1 - 0.006), [u, v, u + 0.1, v, u + 0.1, v + 0.1, u, v + 0.1], c); } }
  { const N = 40; ag(Y("Duz"), (i, j) => { const [q, h] = on2(j / 12), t = (-i / N) * 2 * PI; return E(t, q + 0.03, h + 0.03); }, N, 12, derz); }
  if (dos) { const N = 48; Y(dos).duz(Array.from({ length: N }, (_, i) => E((i / N) * 2 * PI, RI + 0.02, 0).slice(0, 2)), null, g + FI, [1, 1, 1]); }
  else { const m = Math.round((2 * RI) / 0.42); for (let j = 0; j < m; j++) { const b0 = -RI + (2 * RI * j) / m, b1 = b0 + (2 * RI) / m, w = Math.sqrt(Math.max(0, RI * RI - Math.min(Math.abs(b0), Math.abs(b1)) ** 2)); let a = -w; while (a < w - 0.02) { const e = Math.min(w, a + 0.45 + r() * 0.4), c = kar(sec(renkler), 1.0 + r() * 0.25), z = K.G(a, b0, FI)[2]; Y("Tas").dort([...K.P(a + 0.005, b0 + 0.005), z], [...K.P(e - 0.005, b0 + 0.005), z], [...K.P(e - 0.005, b1 - 0.005), z], [...K.P(a + 0.005, b1 - 0.005), z], [a / 4, b0 / 4, e / 4, b0 / 4, e / 4, b1 / 4, a / 4, b1 / 4], c); a = e; } } Y("Duz").duz(Array.from({ length: 40 }, (_, i) => E((i / 40) * 2 * PI, RI + 0.02, 0).slice(0, 2)), null, g + FI - 0.006, derz); }
  void yum; void cep; return { IM, Y };
}
