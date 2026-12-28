// Fatma Hanım, Beylerbeyi ve Velî Dede modellerinin ortak parçaları: mermer lahit, Osmanlı mezar taşları, taş kesit örgüsü, serpilen ağaç ve lambayı ayıklama
import { kavuk, kar } from "./barok-ortak.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { renk } from "./yapi.js";

const PI = Math.PI, UV = [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1];
export const T_ = (L) => L.map((c) => renk(c));
// uz(x, y): doğruysa serpilen ağaç, lamba, mezar kalır; modelin kendi ağaçları (o.agac) her zaman kalır
export function ayikla(S, o, uz) {
  const el = new Set((o.agac || []).map((q) => q[1] + "_" + q[2])), es = S.serpistir, f = (q) => uz(q[0], q[1]); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => uz(x, y));
  if (es) S.serpistir = function (b) { const d = es.call(this, b); for (const t in d.agac || {}) d.agac[t] = d.agac[t].filter((q) => el.has(q[0] + "_" + q[1]) || f(q)); for (const k of ["lamba", "yeni", "tas"]) if (d[k]) d[k] = d[k].filter(f); return d; };
}
// Kot kot verilen çokgen kesit: L = [[h, [[a, b]..], ton]..]; V(a, b, h)
export function katman(Y, V, L, c, { ust = true } = {}) {
  for (let j = 1; j < L.length; j++) { const [h0, P] = L[j - 1], [h1, Q, t = 1] = L[j], n = P.length, k = typeof c === "function" ? c(j, (h0 + h1) / 2) : c; let s = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], d = Q[i], e = Q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) + 1e-6; if (l < 0.002 && Math.hypot(e[0] - d[0], e[1] - d[1]) < 0.002) continue; Y.dort(V(...a, h0), V(...b, h0), V(...e, h1), V(...d, h1), [s / 4, h0 / 4, (s + l) / 4, h0 / 4, (s + l) / 4, h1 / 4, s / 4, h1 / 4], kar(k, t)); s += l; } }
  if (ust) { const [h, P, t = 1] = L.at(-1), n = P.length, k = kar(typeof c === "function" ? c(L.length, h) : c, t); for (let i = 1; i + 1 < n; i += 2) { const s = [0, i, i + 1, Math.min(i + 2, n - 1)]; Y.dort(...s.map((z) => V(...P[z], h)), s.flatMap((z) => [P[z][0] / 4, P[z][1] / 4]), k); } }
}
export const dortgen = (x, y = x, p = 0) => (p ? [[-x + p, -y], [x - p, -y], [x, -y + p], [x, y - p], [x - p, y], [-x + p, y], [-x, y - p], [-x, -y + p]] : [[-x, -y], [x, -y], [x, y], [-x, y]]);
// Taç biçimli baş/ayak taşı eğrisi: yarı en w, omuz h0, tepe h1
export const tacE = (w, h0, h1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n, s = Math.abs(t); return [t * w, h0 + (h1 - h0) * (0.62 * (1 - s) ** 1.25 + 0.38 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.045 * Math.sin(s * PI * 3))]; });
// Kapağı sırtlı mermer lahit. V(x, y, h): x boy (baş ucu +x), y en
export function lahit(ad, oy, S, V, { L = 2.1, w = 0.4, c, k = 1, alt = 0, uc = 1, r }) {
  const Y = S.b(ad), l = L / 2, kes = [[w * 0.96, 0], [w * 0.96, 0.05], [w * 0.8, 0.09], [w * 0.78, 0.27], [w * 0.9, 0.31], [w, 0.33], [w, 0.39], [w * 0.88, 0.42], [w * 0.5, 0.6], [0.03, 0.72]].map(([a, b]) => [a, b * k + alt]);
  // boy yönünde dalgalı ağ: yüzeyi aşınmış, tepe sırtı düz değil
  const N = 16, K2 = [...kes.map(([a, b]) => [-a, b]), ...kes.slice().reverse()], b = Array.from({ length: N + 1 }, () => r() - 0.5);
  for (let i = 0; i < N; i++) { const x0 = -l + (i * L) / N, x1 = x0 + L / N; for (let j = 1; j < K2.length; j++) { const p = K2[j - 1], q = K2[j], t = 0.86 + 0.18 * Math.sin(i * 1.9 + j * 2.3 + b[i] * 3) * 0.5 + (p[1] + q[1]) * 0.09 - (p[1] < alt + 0.1 ? 0.12 : 0), f = (u, m) => 0.008 * b[(m + u) % (N + 1)]; Y.dort(V(x1, p[0], p[1] + f(j - 1, i + 1)), V(x0, p[0], p[1] + f(j - 1, i)), V(x0, q[0], q[1] + f(j, i)), V(x1, q[0], q[1] + f(j, i + 1)), [x1 / 4, j * 0.05, x0 / 4, j * 0.05, x0 / 4, j * 0.05 + 0.05, x1 / 4, j * 0.05 + 0.05], kar(c, t)); } }
  // dilimli etek
  for (const s of [-1, 1]) { const n = Math.round(L / 0.13); for (let i = 0; i < n; i++) { const x = -l + ((i + 0.5) * L) / n, q = 0.055, y = s * (w * 0.8 + 0.012); for (let z = 0; z < 6; z++) { const a = (z / 6) * PI, d = ((z + 1) / 6) * PI, P = [[x, 0.27], [x - q * Math.cos(a), 0.27 - 0.085 * Math.sin(a)], [x - q * Math.cos(d), 0.27 - 0.085 * Math.sin(d)]].map(([u, h]) => V(u, y, alt + h * k)); Y.dort(...(s < 0 ? [P[0], P[1], P[2], P[2]] : [P[0], P[2], P[1], P[1]]), UV, kar(c, 1.06)); } } }
  // iki uçta oymalı levha; baş ucu yüksek
  for (const s of [-1, 1]) { const h1 = (s > 0 ? 0.92 : 0.76) * k * uc, E = [[-w * 1.02, 0], ...tacE(w * 1.02, 0.44 * k, h1), [w * 1.02, 0]].map(([a, h]) => [a, h + alt]), x0 = s * (l - 0.02), x1 = s * (l + 0.1), O = S.b(oy); for (const [x, dn] of [[x0, -s], [x1, s]]) { const m = E.length, C = [0, alt + 0.25 * k]; for (let i = 0; i < m; i++) { const a = E[i], d = E[(i + 1) % m], P = [C, a, d].map(([y, h]) => V(x, y, h)), u = (q) => [0.5 + q[0] / (w * 2.1), (q[1] - alt) / (h1 * 1.02)]; O.dort(...(dn < 0 ? [P[0], P[1], P[2], P[2]] : [P[0], P[2], P[1], P[1]]), dn < 0 ? [...u(C), ...u(a), ...u(d), ...u(d)] : [...u(C), ...u(d), ...u(a), ...u(a)], kar(c, 1.02)); } }
    for (let i = 1; i < E.length; i++) { const P = [V(x0, ...E[i - 1]), V(x1, ...E[i - 1]), V(x1, ...E[i]), V(x0, ...E[i])]; Y.dort(...(s < 0 ? P : P.reverse()), UV, kar(c, 0.95)); } }
}
// Dik mezar taşı. tip: "dort" dört köşe sivri uçlu, "sekiz" sekiz köşe, "silindir", "kavuk", "levha", "kirik"
export function dikTas(S, ad, p, y, u, { tip = "dort", H = 1.4, w = 0.14, c, r, cep, eg = (r() - 0.5) * 0.09, ey = (r() - 0.5) * 0.06 }) {
  const v = [-u[1], u[0]], V = (a, b, h) => [p[0] + u[0] * (a + h * eg) + v[0] * (b + h * ey), p[1] + u[1] * (a + h * eg) + v[1] * (b + h * ey), y + h], Y = S.b(ad), f = (j, h) => kar(c, 0.86 + 0.14 * Math.min(1, Math.max(0, h) / 0.5) + (r() - 0.5) * 0.05), kes = tip === "sekiz" ? (q) => dortgen(q, q, q * 0.58) : (q) => dortgen(q, q, 0.012);
  if (tip === "dort" || tip === "sekiz") { const L = [[-0.25, kes(w * 0.86)]]; for (let i = 0; i <= 4; i++) L.push([(H * i) / 4, kes(w * (0.88 + 0.12 * (i / 4)))]); L.push([H + 0.03, kes(w * 0.98)], [H + w * 0.75, kes(w * 0.12), 1.06]); return katman(Y, V, L, f); }
  if (tip === "kirik") return katman(Y, V, [[-0.25, kes(w)], [H * 0.5, kes(w)], [H * 0.55, kes(w * 0.92)], [H * 0.6, kes(w * 0.6)]], f);
  if (tip === "levha") { const n = cep ? 8 : 12, E = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [t * w * 1.5, H + w * 1.1 * Math.sqrt(Math.max(0, 1 - t * t)) * 0.8 + w * 0.35 * (1 - Math.abs(t))]; }); for (const s of [-1, 1]) ag(Y, (i, j) => V((s > 0 ? 1 : -1) * -E[i][0] * (j ? 1 : 0.88), s * 0.05, j === 0 ? -0.25 : j === 1 ? H * 0.5 : E[i][1]), n, 2, (i, j) => kar(c, j ? 1 : 0.84), (i, j) => [E[i][0] / 4, j * 0.2]); for (let i = 0; i < n; i++) Y.dort(V(E[i][0], -0.05, E[i][1]), V(E[i + 1][0], -0.05, E[i + 1][1]), V(E[i + 1][0], 0.05, E[i + 1][1]), V(E[i][0], 0.05, E[i][1]), UV, kar(c, 1.04)); for (const i of [0, n]) for (const q of [[0, 1], [1, 0]]) Y.dort(V(E[i][0] * 0.88, q[0] * 0.1 - 0.05, -0.25), V(E[i][0] * 0.88, q[1] * 0.1 - 0.05, -0.25), V(E[i][0], q[1] * 0.1 - 0.05, E[i][1]), V(E[i][0], q[0] * 0.1 - 0.05, E[i][1]), UV, kar(c, 0.9)); return; }
  const n = cep ? 10 : 16; S.torna(ad, p, [[w * 0.85, y - 0.25], [w * 0.95, y + H * 0.5], [w, y + H], [w * 0.7, y + H + 0.04]], n, c); if (tip === "kavuk") { if (cep) S.torna(ad, p, [[w * 0.7, y + H + 0.03], [w * 1.35, y + H + 0.13], [w * 1.2, y + H + 0.3], [w * 0.4, y + H + 0.42], [0.01, y + H + 0.45]], 10, c); else kavuk(S, p, y + H + 0.05, 0.72 * (w / 0.13), ad, ad, { n: 8, tepe: c }); } else S.torna(ad, p, [[w * 0.7, y + H + 0.03], [w * 1.05, y + H + 0.1], [w * 0.6, y + H + 0.24], [0.01, y + H + 0.3]], n, c);
}
export const OT = T_(["#6b7d42", "#7f8f4d", "#93955b", "#58692f", "#a39a63", "#8a8a55"]);
export function otlar(S, ad, V, n, nerede, r, { boy = [0.08, 0.28], L = OT, sap = 4 } = {}) { for (let i = 0; i < n; i++) { const q = nerede(r); if (q) ot(S.b(ad), V(...q), boy[0] + r() ** 2 * (boy[1] - boy[0]), r, L, sap); } }
// Taş rengini iki kaplamaya dağıtır: c.e doğruysa eski (gözenekli) taş
export const ikiTas = (N, E) => ({ dort: (a, b, c, d, uv, k) => (k.e ? E : N).dort(a, b, c, d, uv, k) });
