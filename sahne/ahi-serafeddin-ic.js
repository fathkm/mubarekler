// AHİ ŞERAFEDDİN TÜRBESİ, İÇ MEKÂN: harcı belirgin koyu moloz taş duvarlar, köşe tromplar, on altı dilimli külah içi, yedi yüksek kaideli sanduka
// Sandukaların yeri, biçimi, çini kalıntısı ve batı penceresi Commons'taki 2023 iç mekân fotoğraflarındandır. Fotoğrafta görünmeyen güney sırası ile tavan yazılı tariflere göredir.
// Yazılı sandukaların kitabeleri fotoğraftan tam okunamadığı için o yüzler boş bırakıldı.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { ciz, lekele } from "./fatih.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { orgu, kemP, yuvP } from "./ahi-serafeddin.js";

const IH = 2.95, Y0 = 3.15, Y1 = 4.62, Y2 = 6.5, TEP = 11.05, YK = IH * Math.tan(Math.PI / 8); // iç yarı en, tromp altı ve üstü, külah başlangıcı ve tepesi, sekizgenin yarı kenarı

/* ================= Çizimler ================= */
const tasC = () => ciz(256, 256, "#f0eeea", (x, w, h, r) => { lekele(x, w, h, 231, 0.34); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "20,16,14" : "255,250,240"},${0.06 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * w, r() * h, 0.8 + r() * 3, 0.7 + r() * 2, r() * 3, 0, 7); x.fill(); } });
// Koyu petrol rengi, dikine uzun altıgen çiniler, ince beyaz derz. ust: örtünün sıvalı eğimi, yalnız birkaç çini parçası kalmış
const ciniC = (ust, t) => ciz(768, 288, "#bdb7ac", (x, w, h, r) => {
  lekele(x, w, h, 233 + t, 0.18); const K = ["#1a343a", "#203f46", "#162c32", "#25474f", "#1c363f"], y0 = ust ? h * 0.58 : 0, W = 38, H = ust ? 110 : 196, U = H * 0.24, n = Math.ceil(w / W) + 1, m = Math.ceil((h - y0) / (H - U)) + 1;
  const J = Array.from({ length: (m + 2) * 2 * (n + 3) }, () => [(r() - 0.5) * 9, (r() - 0.5) * 13]), kay = (i, j) => J[(((j + 2) * (n + 3) + i + 1) % J.length + J.length) % J.length];
  x.save(); x.beginPath(); x.rect(0, y0, w, h - y0); x.clip(); x.fillStyle = "#c9c5bc"; x.fillRect(0, y0, w, h - y0);
  for (let j = -1; j < m; j++) for (let i = -1; i < n; i++) { const X = (i + (j & 1) / 2) * W, Y = y0 + j * (H - U), L = [[0, U], [W / 2, 0], [W, U], [W, H - U], [W / 2, H], [0, H - U]], q = kay(i, j), z = 2; x.fillStyle = K[(r() * 5) | 0]; x.beginPath(); for (const [a, b] of L) x.lineTo(X + a + q[0] * 0.5 + (a < W / 2 ? z : a > W / 2 ? -z : 0), Y + b + q[1] * 0.5 + (b < H / 2 ? z : -z)); x.fill(); x.fillStyle = `rgba(190,225,230,${r() * 0.09})`; x.fill(); }
  x.restore(); if (!ust) return;
  for (let X = 0; X < w; ) { const l = 60 + r() * 50; if (r() < 0.8) { x.fillStyle = K[(r() * 5) | 0]; x.beginPath(); x.moveTo(X + 3, y0 - 4); x.lineTo(X + l - 3, y0 - 4); x.lineTo(X + l - 5 - r() * 6, y0 - 26 - r() * 8); x.lineTo(X + 6 + r() * 6, y0 - 24 - r() * 8); x.fill(); } X += l; }
  for (const [a, b, q] of [[0.12, 0.3, 30], [0.36, 0.24, 24], [0.55, 0.33, 22], [0.8, 0.2, 34]]) { x.fillStyle = K[(r() * 5) | 0]; x.beginPath(); for (let k = 0; k < 9; k++) { const f = (k / 9) * 6.2832, s = q * (0.6 + r() * 0.5); x.lineTo(a * w + s * 1.25 * Math.cos(f), b * h + s * 0.8 * Math.sin(f)); } x.fill(); }
});
// Kabartma yazılı sandukalar: yazılar fotoğrafta tam okunamadığı için yalnız silmeleri ve boş kuşakları var
const kabC = () => ciz(768, 384, "#a29b90", (x, w, h, r) => { for (const [y, H, k] of [[26, 14, "#c3bcb0"], [150, 10, "#8b8479"], [162, 12, "#c6bfb3"], [222, 12, "#c6bfb3"], [236, 8, "#8b8479"], [346, 14, "#b9b2a6"]]) { x.fillStyle = k; x.fillRect(0, y, w, H); } x.strokeStyle = "#b9b2a6"; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "52,46,40" : "236,230,218"},${r() * 0.2})`; x.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3); } lekele(x, w, h, 237, 0.24); });
const merC = () => ciz(512, 512, "#d9d5cc", (x, w, h, r) => { lekele(x, w, h, 239, 0.22); for (let i = 0; i < 30; i++) { x.strokeStyle = `rgba(110,108,108,${0.05 + r() * 0.14})`; x.lineWidth = 1 + r() * 7; const y = r() * h; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(160, y + 40, 340, y - 50, w, y + 20); x.stroke(); } });
const doseC = () => ciz(512, 512, "#3b3632", (x, _w, _h, r) => { const n = 1024; x.scale(0.5, 0.5); let y = 0; while (y < n) { const h = Math.min(n - y, 110 + r() * 80); let X = 0; while (X < n) { const w = Math.min(n - X, 130 + r() * 170); x.fillStyle = ["#6b645d", "#7a726a", "#5f5852", "#807870"][(r() * 4) | 0]; x.beginPath(); x.moveTo(X + 6 + r() * 8, y + 5 + r() * 6); x.lineTo(X + w - 6 - r() * 8, y + 5 + r() * 6); x.lineTo(X + w - 6 - r() * 8, y + h - 5 - r() * 6); x.lineTo(X + 6 + r() * 8, y + h - 5 - r() * 6); x.fill(); X += w; } y += h; } lekele(x, n, n, 241, 0.25); });
const tugC = () => ciz(512, 512, "#a8978a", (x, n, _, r) => { for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { x.fillStyle = ["#7f5a4a", "#8c6553", "#735143", "#94705e"][(r() * 4) | 0]; x.fillRect(i * 64 + (j % 2) * 32 + 2, j * 16 + 2, 60, 12); } lekele(x, n, n, 243, 0.3); });
const kafesC = () => ciz(256, 400, "#6d675f", (x, w, h) => { x.fillStyle = "#ffffff"; for (let j = -1; j < 9; j++) for (let i = -1; i < 5; i++) { x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(i * 74 + (j & 1) * 37 + 20 + 25 * Math.sin(k * 1.0472), j * 58 + 24 + 25 * Math.cos(k * 1.0472)); x.fill(); } });

let onb = null; unutulacak(() => (onb = null));
export function ahiIcMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, ...o }), tk = (c) => doku(c, { tekrar: false }), al = ciz(128, 128, "#ffffff", (x, w, h) => lekele(x, w, h, 245, 0.24)), kf = tk(kafesC());
  onb = {
    icAhTas: isle(D({ map: doku(tasC()) }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 1, doy: 0.2, dik: false }), icAhHarc: isle(D({ map: doku(al) }), "siva", { uv: [2, 2], guc: 0.4, kabart: 1, doy: 0.2, dik: false }), icAhSiva: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "60,52,44" : "255,255,255"},${0.03 + r() * 0.09})`; x.beginPath(); x.ellipse(r() * w, r() * h, 0.6 + r() * 3, 0.5 + r() * 2, r() * 3, 0, 7); x.fill(); } })) }), "siva", { uv: [2, 2], guc: 0.25, kabart: 0.5, doy: 0.1, dik: false }), icAhTug: D({ map: doku(tugC()) }), icAhMer: D({ map: doku(merC()), roughness: 0.6 }), icAhDose: D({ map: doku(doseC()), roughness: 0.8 }),
    icAhCini0: D({ map: tk(ciniC(0, 0)), roughness: 0.36 }), icAhCini1: D({ map: tk(ciniC(1, 1)), roughness: 0.35 }), icAhKab: D({ map: tk(kabC()), roughness: 0.85 }), icAhAhsap: D({ color: "#4a3022", roughness: 0.55 }), icAhDemir: D({ color: "#26221f", roughness: 0.5 }), icAhCam: D({ color: "#cfd6da", emissive: "#f2f6ff", emissiveIntensity: 1 }), icAhKafes: D({ map: kf, emissiveMap: kf, emissive: "#ffffff", emissiveIntensity: 0.8 })
  };
  for (const m of Object.values(onb)) { const e = m.onBeforeCompile, k = m.customProgramCacheKey?.(); m.onBeforeCompile = (h, g) => { e?.call(m, h, g); h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; m.customProgramCacheKey = () => "ahic" + k; }
  return onb;
}

/* ================= Kuruluş ================= */
export function ahiIc(S, o) {
  const { P, K, A, eng, kapiA, HY, DH } = o, w = (a, b, h) => [...K(a, b), P + h], ku = (ad, a, b, y, La, Lb, H, r = B) => S.kutu(ad, K(a, b), A, P + y, La, Lb, H, r), KO = ["#5f5752", "#4f4844", "#6d635c", "#463f3c", "#595049", "#74685f"].map(renk), HR = renk("#978b7f"), koyu = (r) => KO[(r() * 6) | 0], dg = P - o.g;
  S.b("icAhDose").dort(w(-IH, -IH, 0.004), w(IH, -IH, 0.004), w(IH, IH, 0.004), w(-IH, IH, 0.004), [0, 0, 2, 0, 2, 2, 0, 2]); S.b("icAhMer").dort(w(kapiA - 0.44, IH - 0.02, 0.008), w(kapiA + 0.44, IH - 0.02, 0.008), w(kapiA + 0.44, HY + 0.1, 0.008), w(kapiA - 0.44, HY + 0.1, 0.008), [0, 0, 1, 0, 1, 1, 0, 1], renk("#c9c3b8")); ku("icAhMer", kapiA, IH - 0.01, -0.08, 0.88, 0.04, 0.088);
  const q = [[-IH, -IH], [IH, -IH], [IH, IH], [-IH, IH]].map((p) => K(...p));
  for (let i = 0; i < 4; i++) { // duvarlar ve boşlukları
    const F = yuz(S, q[(i + 1) % 4], q[i], P), V = F.V, kz = i === 2, pn = o.pen[i], D = kz ? kemP(0.44, 0.01, 1.38 - dg, 0.62, 16, kapiA * 1) : dortN(-pn[0] - pn[1], -pn[0] + pn[1], pn[2] - dg, pn[3] - dg), xs = D.map((p) => p[0]), ys = D.map((p) => p[1]), bx = [Math.min(...xs) - 0.06, Math.max(...xs) + 0.06, kz ? -1 : Math.min(...ys) - 0.06, Math.max(...ys) + 0.08], X0 = bx[0] + 0.06, X1 = bx[1] - 0.06;
    F.pano(kz ? "icAhHarcKapi" : "icAhHarc", sekilN(dortN(-IH, IH, 0, Y1), [D]), 0, HR); orgu(S, F, "icAhTas", { x0: -IH, x1: IH, y0: 0, y1: Y1, sira: [0.2, 0.4], en: [0.24, 0.8], kab: 0.045, derz: 0.05, oyn: 0.055, z: 0.004, ren: koyu, tohum: 500 + i, dl: [bx, [-IH - 1, -YK + 0.02, Y0, 9], [YK - 0.02, IH + 1, Y0, 9]] });
    D.forEach((p, j) => { const s = D[(j + 1) % D.length], z = kz ? -0.86 : -0.48; if (kz && j === 0) return; const m = (X0 + X1) / 2, e = (v) => (kz ? [m + (v[0] - m) * 0.98, v[1] - 0.009] : v); S.b(kz ? "icAhHarcKapi" : "icAhHarc").dort(V(...e(p), 0), V(...e(s), 0), V(...e(s), z), V(...e(p), z), [0, 0, 0.5, 0, 0.5, 0.4, 0, 0.4], renk("#8d8278")); });
    if (kz) continue; const [y0, y1] = [D[0][1], D[2][1]], xm = (X0 + X1) / 2, W = X1 - X0; F.dik("icAhCam", X0, X1, y0, y1, -0.485); F.kutu("icAhAhsap", xm, y0, -0.46, 0.09, y1 - y0, 0.04); F.kutu("icAhAhsap", xm, y0 + (y1 - y0) * 0.36, -0.46, W, 0.08, 0.04); for (const x of [X0 + 0.04, X1 - 0.04]) F.kutu("icAhAhsap", x, y0, -0.46, 0.08, y1 - y0, 0.05); for (const y of [y0, y1 - 0.08]) F.kutu("icAhAhsap", xm, y, -0.46, W, 0.08, 0.05); for (let k = 1; k < 5; k++) cubuk(S, "icAhDemir", V(X0 + (k * W) / 5, y0, -0.475), V(X0 + (k * W) / 5, y1, -0.475), 0.008, B, 5); for (let k = 1; k < 7; k++) cubuk(S, "icAhDemir", V(X0, y0 + (k * (y1 - y0)) / 7, -0.475), V(X1, y0 + (k * (y1 - y0)) / 7, -0.475), 0.008, B, 5);
    F.serit("icAhAhsap", dortN(X0 - 0.05, X1 + 0.05, y0 - 0.05, y1 + 0.05), 0.05, 0.05, {});
  }
  // tromplar: köşede koni, önünde tuğla kemer
  for (let i = 0; i < 4; i++) {
    const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i], a = K(s[0] * IH, s[1] * YK), b = K(s[0] * YK, s[1] * IH), c0 = yuz(S, a, b, P), m = [c0.at(0, 0), K(0, 0)], F = (m[1][0] - m[0][0]) * c0.n[0] + (m[1][1] - m[0][1]) * c0.n[1] > 0 ? c0 : yuz(S, b, a, P), R = YK - 0.05, H = Y1 - Y0 - 0.22, n = 16, ar = Array.from({ length: n + 1 }, (_, k) => [R * Math.cos((k / n) * Math.PI), Y0 + H * Math.sin((k / n) * Math.PI)]), kose = [...K(s[0] * IH, s[1] * IH), P + Y0]; F.sek("icAhHarc", sekilN([[-YK, Y0], [-R, Y0], ...ar.slice().reverse().slice(1, -1), [R, Y0], [YK, Y0], [YK, Y1], [-YK, Y1]]), -0.06, 0.06, renk("#93887d"));
    for (let k = 0; k < n; k++) { const p = ar[k], z = ar[k + 1], or = (t, u) => t.map((v, j) => v + (kose[j] - v) * u); for (let u = 0; u < 5; u++) S.b("icAhTas").dort(or(F.V(...p, -0.03), u / 5), or(F.V(...z, -0.03), u / 5), or(F.V(...z, -0.03), (u + 0.94) / 5), or(F.V(...p, -0.03), (u + 0.94) / 5), [k / 4, u / 4, (k + 1) / 4, u / 4, (k + 1) / 4, (u + 1) / 4, k / 4, (u + 1) / 4], KO[(k * 5 + u * 3 + i) % 6]); const t = ((k + 0.5) / n) * Math.PI, e = (r, d) => [(R + r) * Math.cos(t + d), Y0 + (H + r) * Math.sin(t + d)]; F.sek("icAhSiva", sekilN([e(0, -0.075), e(0.17, -0.075), e(0.17, 0.075), e(0, 0.075)]), -0.05, 0.075, renk(["#8c6250", "#9b7060", "#7f5746"][k % 3])); }
  }
  // sekizgen kasnak
  const o8 = o.sek8(IH); for (let i = 0; i < 8; i++) { const F = yuz(S, o8[(i + 1) % 8], o8[i], P), h = F.l / 2, pn = yuvP(0.24, DH + 0.72 - dg, DH + 1.24 - dg, 12); F.pano("icAhHarc", sekilN(dortN(-h, h, Y1, Y2), [pn]), 0, HR); orgu(S, F, "icAhTas", { x0: -h, x1: h, y0: Y1 + 0.12, y1: Y2 - 0.1, sira: [0.14, 0.26], en: [0.22, 0.5], kab: 0.03, derz: 0.04, oyn: 0.04, z: 0.004, ren: koyu, tohum: 520 + i, dl: [[-0.3, 0.3, DH + 0.66 - dg, DH + 1.54 - dg]] }); pn.forEach((p, j) => { const s = pn[(j + 1) % pn.length]; S.b("icAhSiva").dort(F.V(...p, 0), F.V(...s, 0), F.V(...s, -0.4), F.V(...p, -0.4), [0, 0, 1, 0, 1, 1, 0, 1], renk("#b8afa4")); }); F.dik("icAhKafes", -0.24, 0.24, DH + 0.72 - dg, DH + 1.48 - dg, -0.39); for (const [y, z] of [[Y1, 0.05], [Y2 - 0.08, 0.07]]) F.kutu("icAhSiva", 0, y, z / 2, F.l + z, 0.09, z, renk("#9a8f84")); }
  { // külahın içi: on altı içbükey dilim
    const N = 96, M = 14, r = (t, k) => { const e = Math.PI / 8, f = ((((t - o.faz) % (2 * e)) + 2 * e) % (2 * e)) - e, d = ((((t - o.faz) % e) + e) % e) - e / 2, u = k / M, R0 = IH / Math.cos(f), D = 1 + 0.055 * Math.cos((d / e) * Math.PI) * Math.min(1, u * 5) * (1 - u); return R0 * (1 - u) * D * (1 + 0.16 * Math.sin(u * Math.PI)) + 0.02; }, p = (i, k) => { const t = o.faz + (i / N) * 6.283185, q = r(t, k); return [...K(0, 0).map((v, j) => v + q * [Math.cos(t), Math.sin(t)][j]), P + Y2 + ((TEP - Y2) * k) / M]; }; for (let k = 0; k < M; k++) for (let i = 0; i < N; i++) S.b("icAhTug").dort(p(i, k), p(i + 1, k), p(i + 1, k + 1), p(i, k + 1), [i / 8, k * 0.35, (i + 1) / 8, k * 0.35, (i + 1) / 8, (k + 1) * 0.35, i / 8, (k + 1) * 0.35], renk(((i / 6) | 0) % 2 ? "#ffffff" : "#ece2da")); }

  /* ---- Yedi sanduka: doğu-batı doğrultusunda, yüksek kaide üstünde beşik örtülü ---- */
  const SV = renk("#8f897f"), yuzA = (ad, a0, a1, b, y0, b2, y1, r, uv) => S.b(ad).dort(w(a0, b, y0), w(a1, b, y0), w(a1, b2, y1), w(a0, b2, y1), uv, r), U = [0, 0, 1, 0, 1, 1, 0, 1];
  function sanduka(a0, a1, b, { H = 0.62, W = 0.5, en = 0.33, ad = "icAhSiva", yan = null, kai = "icAhSiva", kyan = null, r = SV, dik = 0.24, tep = 0.33, ucu = null } = {}) {
    const m = (a0 + a1) / 2, L = a1 - a0; eng.push([a0 - 0.2, a1 + 0.2, b - W - 0.2, b + W + 0.2]); ku("icAhSiva", m, b, 0, L + 0.12, 2 * W + 0.24, 0.12, renk("#7a736a")); ku(kai, m, b, 0.12, L, 2 * W, H - 0.12, r); ku(kai, m, b, H, L + 0.05, 2 * W + 0.05, 0.05, r); if (kyan) for (const s of [-1, 1]) yuzA(kyan, a0 + 0.02, a1 - 0.02, b + s * (W + 0.006), 0.14, b + s * (W + 0.006), H - 0.01, B, U);
    const c0 = a0 + 0.12, c1 = a1 - 0.12, y = H + 0.05, y2 = y + dik, y3 = y2 + tep, by = [0, (c1 - c0) * 0.7, 0.4]; for (const s of [-1, 1]) { const g = b + s * en; yuzA(yan ?? ad, c0, c1, g, y, g, y2, yan ? B : r, yan ? [0, 0, 1, 0, 1, 0.42, 0, 0.42] : [0, 0, by[1], 0, by[1], 0.2, 0, 0.2]); yuzA(yan ?? ad, c0, c1, g, y2, b, y3, yan ? B : r, yan ? [0, 0.42, 1, 0.42, 1, 1, 0, 1] : [0, 0.2, by[1], 0.2, by[1], 0.5, 0, 0.5]); }
    for (const a of [c0, c1]) { const u = ucu ?? ad, k = ucu ? B : r; S.b(u).dort(w(a, b - en, y), w(a, b + en, y), w(a, b + en, y2), w(a, b - en, y2), ucu ? [0.3, 0.2, 0.7, 0.2, 0.7, 0.75, 0.3, 0.75] : [0, 0, 0.4, 0, 0.4, 0.2, 0, 0.2], k); S.b(u).dort(w(a, b - en, y2), w(a, b + en, y2), w(a, b, y3), w(a, b, y3), ucu ? [0.35, 0.75, 0.65, 0.75, 0.5, 1, 0.5, 1] : [0, 0.2, 0.4, 0.2, 0.2, 0.4, 0.2, 0.4], k); }
  }
  sanduka(0.2, 2.62, 1.02, { H: 0.5, dik: 0.34, tep: 0.26 }); sanduka(-2.62, -0.25, 1.02, { H: 0.55, en: 0.3, tep: 0.36, r: renk("#867f76") }); // kuzey sırası
  sanduka(0.15, 2.62, -0.72, { H: 0.68, kyan: "icAhCini0", yan: "icAhCini1", dik: 0.3, tep: 0.28 }); sanduka(-2.55, -0.55, -0.6, { H: 0.6, W: 0.42, en: 0.24, yan: "icAhKab", ucu: "icAhKab", dik: 0.24, tep: 0.36 }); // orta sıra: çinili ve kabartmalı
  sanduka(1.05, 2.72, -2.2, { H: 0.4, W: 0.4, en: 0.28, ad: "icAhMer", kai: "icAhMer", kyan: "icAhKab" }); sanduka(-0.8, 0.8, -2.2, { H: 0.42, W: 0.4, en: 0.28, ad: "icAhMer", kai: "icAhMer", yan: "icAhKab", ucu: "icAhKab" }); sanduka(-2.72, -1.05, -2.2, { H: 0.45, W: 0.4, en: 0.28 }); // güney sırası
}

/* ================= Işık ================= */
export function ahiCanli(o, S, Q, sahne) {
  const M = ahiIcMalzeme(), g = o.P, w = (a, b, h) => { const q = o.K(a, b); return [q[0], g + h, -q[1]]; }, isik = new THREE.SpotLight("#fff1dc", 0, 16, 1.2, 0.9, 1.2), dolgu = new THREE.PointLight("#e9eefc", 0, 14, 1.2), yan = new THREE.PointLight("#f4ead8", 0, 14, 1.2); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.3; isik.shadow.camera.far = 11; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.025; isik.shadow.radius = 5;
  isik.position.set(...w(-0.4, 1.5, 4.4)); isik.target.position.set(...w(0.2, -0.7, 0)); dolgu.position.set(...w(-2.1, 0.3, 2.2)); yan.position.set(...w(0, 0, 6.3)); Q.add(isik, isik.target, dolgu, yan); isik.target.updateMatrixWorld();
  return {
    isik, dolgu,
    icerde(x, y, h) { if (h < g - 0.5 || h > g + 11) return false; const [a, b] = o.ab(x, y); return (Math.abs(a) < 3.05 && Math.abs(b) < 3.05) || (Math.abs(a - o.kapiA) < 0.45 && b > 0 && b < 3.8); },
    zaman(z) { const n = z.gece > 0.7 ? 1.2 : z.gece > 0.1 ? 1.1 : 1, e = z.gece > 0.7 ? 0.05 : z.gece > 0.1 ? 0.5 : 1; isik.userData.g = 4.2 * n; dolgu.userData.g = 2.6 * n; yan.userData.g = 1.7 * n; M.icAhCam.emissiveIntensity = 1.3 * e; M.icAhKafes.emissiveIntensity = 0.9 * e; },
    yak(v) { for (const l of [isik, dolgu, yan]) l.intensity = v ? l.userData.g ?? 6 : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 40, rt)); kam.position.set(...w(-0.6, 2.1, 1.9)); sahne.s.add(kam); const L = Object.values(M); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of L) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
