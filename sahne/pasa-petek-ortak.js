// Rum Mehmed Paşa, Halil Paşa ve Bayram Paşa modellerinin ortak araçları: şaşırtmalı yuvarlak ya da mekik gözlü petek pencere, taş örgülü moloz duvar, kemer içi dolgusu.
import { kar, PI } from "./cimcime-ortak.js";

/* ---------- Petek: F çevre çokgeni, f üst sınır, x orta, w yarım en ---------- */
// p, q: göz aralığı (yatay, düşey); a, b: göz yarıçapları; us: köşe yumuşaklığı (1 elips, büyüdükçe mekik)
export function yuvarPetek(T, on, M, F, f, x, w, h0, h1, d, c, { p = 0.2, q = 0.3, a = 0.075, b = 0.075, us = 1, kal = 0.07, kay = 0, cam = [2.4, 2.5, 2.6], ad = "Duz" } = {}) {
  const { pano, yanlar, cep } = T, D = [], n = cep ? 8 : 14, K = Math.ceil(w / p) + 1; let j = 0;
  for (let h = h0 + b + 0.035 + kay; h < h1; h += q / 2, j++) for (let i = -K; i <= K; i++) { const u = x + (i + (j % 2) / 2) * p; if (Math.abs(u - x) > w - a - 0.018 || h + b * 0.8 > f(u) - 0.018 || h + b * 0.4 > Math.min(f(u - a), f(u + a)) - 0.01) continue; D.push(Array.from({ length: n }, (_, k) => { const t = (k / n) * 2 * PI, s = Math.sin(t), o = Math.cos(t); return [u + a * Math.sign(o) * Math.abs(o) ** us, h + b * Math.sign(s) * Math.abs(s) ** us]; })); }
  pano(on + "Cam", M, F, d - 0.1, cam); pano(on + ad, M, F, d, c, undefined, D); if (!cep) for (const L of D) yanlar(on + ad, M, [...L, L[0]], d, d - kal, kar(c, 0.62));
}
export const kapaF = (N, h0) => [[N[0][0], h0], [N.at(-1)[0], h0], ...[...N].reverse()]; // kemer eğrisi + dik ayak → kapalı çokgen
