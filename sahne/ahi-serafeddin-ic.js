// AHİ ŞERAFEDDİN TÜRBESİ, İÇ MEKÂN: harcı belirgin koyu moloz taş duvarlar, köşe tromplar, on altı dilimli külah içi, yedi yüksek kaideli sanduka
// Sandukaların yeri, biçimi, çini kalıntısı ve batı penceresi Commons'taki 2023 iç mekân fotoğraflarındandır. Fotoğrafta görünmeyen güney sırası ile tavan yazılı tariflere göredir.
// Yazılı sandukaların kitabeleri fotoğraftan tam okunamadığı için yerlerine kabartma bezeme konuldu.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { ciz, lekele } from "./fatih.js";
import { yuz, sekilN, dortN, sarma, gul } from "./bursa-ortak.js";
import { orgu, kemP, yuvP } from "./ahi-serafeddin.js";

const IH = 2.95, Y0 = 3.15, Y1 = 4.62, Y2 = 6.5, TEP = 11.05, YK = IH * Math.tan(Math.PI / 8); // iç yarı en, tromp altı ve üstü, külah başlangıcı ve tepesi, sekizgenin yarı kenarı

/* ================= Çizimler ================= */
const tasC = () => ciz(256, 256, "#f0eeea", (x, w, h, r) => { lekele(x, w, h, 231, 0.34); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "20,16,14" : "255,250,240"},${0.06 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * w, r() * h, 0.8 + r() * 3, 0.7 + r() * 2, r() * 3, 0, 7); x.fill(); } });
// Altıgen çini: firuze ve koyu mavi; dökülen yerlerde sıva
const ciniC = (dolu, t) => ciz(768, 288, "#cfc8bc", (x, _w, _h, r) => { const w = 1024, h = 384; x.scale(0.75, 0.75);
  lekele(x, w, h, 233 + t, 0.16); const R = 46, ku = Array.from({ length: 9 }, () => [r() * w, r() * h, 60 + r() * 150]); for (let j = -1; j < h / (R * 1.5) + 1; j++) for (let i = -1; i < w / (R * 1.732) + 1; i++) {
    const X = (i + (j & 1) / 2) * R * 1.732, Y = j * R * 1.5, bos = ku.some(([a, b, q]) => Math.hypot(a - X, b - Y) < q * (1 - dolu)) || r() > dolu + 0.32; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(X + (R - 3.5) * Math.sin(k * 1.0472), Y + (R - 3.5) * Math.cos(k * 1.0472)); x.closePath(); if (bos) { x.strokeStyle = "rgba(120,110,98,.35)"; x.lineWidth = 2; x.stroke(); continue; }
    x.fillStyle = ["#1b6f82", "#16596c", "#237f8f", "#12475a", "#1e6577"][(r() * 5) | 0]; x.fill(); x.fillStyle = `rgba(190,240,240,${0.04 + r() * 0.1})`; x.fillRect(X - R * 0.5, Y - R * 0.5, R * 0.7, R * 0.3); if (r() < 0.25) { x.strokeStyle = "rgba(230,225,214,.6)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X - R * 0.7, Y - 8); x.lineTo(X + 6, Y + r() * 20); x.lineTo(X + R * 0.7, Y - 4); x.stroke(); }
  }
});
const kabC = () => ciz(768, 384, "#a9a196", (x, w, h) => { const G = "#ddd6ca"; x.strokeStyle = G; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 6; for (const y of [92, 292]) { x.beginPath(); x.moveTo(8, y); x.lineTo(w - 8, y); x.stroke(); } for (let i = 0; i < 6; i++) { sarma(x, 72 + i * 125, 192, 74, i % 2 ? 1 : -1, { dal: G, yaprak: [G, "#cbc3b6"], cicek: ["#ece6da", "#bdb4a6", G], kalin: 10 }); for (const y of [50, 334]) { gul(x, 40 + i * 125, y, 22, [G, "#bdb4a6", "#ece6da"]); sarma(x, 102 + i * 125, y, 24, 1, { dal: G, yaprak: [G], cicek: [G, "#bdb4a6", G], kalin: 6 }); } } lekele(x, w, h, 237, 0.16); });
const merC = () => ciz(512, 512, "#d9d5cc", (x, w, h, r) => { lekele(x, w, h, 239, 0.22); for (let i = 0; i < 30; i++) { x.strokeStyle = `rgba(110,108,108,${0.05 + r() * 0.14})`; x.lineWidth = 1 + r() * 7; const y = r() * h; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(160, y + 40, 340, y - 50, w, y + 20); x.stroke(); } });
const doseC = () => ciz(512, 512, "#3b3632", (x, _w, _h, r) => { const n = 1024; x.scale(0.5, 0.5); let y = 0; while (y < n) { const h = Math.min(n - y, 110 + r() * 80); let X = 0; while (X < n) { const w = Math.min(n - X, 130 + r() * 170); x.fillStyle = ["#6b645d", "#7a726a", "#5f5852", "#807870"][(r() * 4) | 0]; x.beginPath(); x.moveTo(X + 6 + r() * 8, y + 5 + r() * 6); x.lineTo(X + w - 6 - r() * 8, y + 5 + r() * 6); x.lineTo(X + w - 6 - r() * 8, y + h - 5 - r() * 6); x.lineTo(X + 6 + r() * 8, y + h - 5 - r() * 6); x.fill(); X += w; } y += h; } lekele(x, n, n, 241, 0.25); });
const tugC = () => ciz(512, 512, "#a8978a", (x, n, _, r) => { for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { x.fillStyle = ["#7f5a4a", "#8c6553", "#735143", "#94705e"][(r() * 4) | 0]; x.fillRect(i * 64 + (j % 2) * 32 + 2, j * 16 + 2, 60, 12); } lekele(x, n, n, 243, 0.3); });
const kafesC = () => ciz(256, 400, "#6d675f", (x, w, h) => { x.fillStyle = "#ffffff"; for (let j = -1; j < 9; j++) for (let i = -1; i < 5; i++) { x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(i * 74 + (j & 1) * 37 + 20 + 25 * Math.sin(k * 1.0472), j * 58 + 24 + 25 * Math.cos(k * 1.0472)); x.fill(); } });

let onb = null; unutulacak(() => (onb = null));
export function ahiIcMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, ...o }), tk = (c) => doku(c, { tekrar: false }), al = ciz(128, 128, "#ffffff", (x, w, h) => lekele(x, w, h, 245, 0.24)), kf = tk(kafesC());
  onb = {
    icAhTas: isle(D({ map: doku(tasC()) }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 1, doy: 0.2, dik: false }), icAhHarc: isle(D({ map: doku(al) }), "siva", { uv: [2, 2], guc: 0.4, kabart: 1, doy: 0.2, dik: false }), icAhSiva: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "60,52,44" : "255,255,255"},${0.03 + r() * 0.09})`; x.beginPath(); x.ellipse(r() * w, r() * h, 0.6 + r() * 3, 0.5 + r() * 2, r() * 3, 0, 7); x.fill(); } })) }), "siva", { uv: [2, 2], guc: 0.25, kabart: 0.5, doy: 0.1, dik: false }), icAhTug: D({ map: doku(tugC()) }), icAhMer: D({ map: doku(merC()), roughness: 0.6 }), icAhDose: D({ map: doku(doseC()), roughness: 0.8 }),
    icAhCini0: D({ map: tk(ciniC(0.86, 0)), roughness: 0.3 }), icAhCini1: D({ map: tk(ciniC(0.42, 1)), roughness: 0.35 }), icAhKab: D({ map: tk(kabC()), roughness: 0.85 }), icAhAhsap: D({ color: "#4a3022", roughness: 0.55 }), icAhDemir: D({ color: "#26221f", roughness: 0.5 }), icAhCam: D({ color: "#cfd6da", emissive: "#f2f6ff", emissiveIntensity: 1 }), icAhKafes: D({ map: kf, emissiveMap: kf, emissive: "#ffffff", emissiveIntensity: 0.8 })
  };
  for (const m of Object.values(onb)) { const e = m.onBeforeCompile, k = m.customProgramCacheKey?.(); m.onBeforeCompile = (h, g) => { e?.call(m, h, g); h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; m.customProgramCacheKey = () => "ahic" + k; }
  return onb;
}

/* ================= Kuruluş ================= */
export function ahiIc(S, o) {
  const { P, K, A, eng, kapiA, HY, DH } = o, w = (a, b, h) => [...K(a, b), P + h], ku = (ad, a, b, y, La, Lb, H, r = B) => S.kutu(ad, K(a, b), A, P + y, La, Lb, H, r), KO = ["#5f5752", "#4f4844", "#6d635c", "#463f3c", "#595049", "#74685f"].map(renk), HR = renk("#978b7f"), koyu = (r) => KO[(r() * 6) | 0], dg = P - o.g;
  S.b("icAhDose").dort(w(-IH, -IH, 0.004), w(IH, -IH, 0.004), w(IH, IH, 0.004), w(-IH, IH, 0.004), [0, 0, 2, 0, 2, 2, 0, 2]); S.b("icAhMer").dort(w(kapiA - 0.44, IH - 0.02, 0.09), w(kapiA + 0.44, IH - 0.02, 0.09), w(kapiA + 0.44, HY + 0.1, 0.09), w(kapiA - 0.44, HY + 0.1, 0.09), [0, 0, 1, 0, 1, 1, 0, 1], renk("#c9c3b8")); ku("icAhMer", kapiA, IH - 0.01, 0, 0.88, 0.04, 0.09);
  const q = [[-IH, -IH], [IH, -IH], [IH, IH], [-IH, IH]].map((p) => K(...p));
  for (let i = 0; i < 4; i++) { // duvarlar ve boşlukları
    const F = yuz(S, q[(i + 1) % 4], q[i], P), V = F.V, kz = i === 2, pn = o.pen[i], D = kz ? kemP(0.44, 0.09, 1.38 - dg, 0.62, 16, kapiA * 1) : dortN(-pn[0] - pn[1], -pn[0] + pn[1], pn[2] - dg, pn[3] - dg), xs = D.map((p) => p[0]), ys = D.map((p) => p[1]), bx = [Math.min(...xs) - 0.06, Math.max(...xs) + 0.06, kz ? -1 : Math.min(...ys) - 0.06, Math.max(...ys) + 0.08], X0 = bx[0] + 0.06, X1 = bx[1] - 0.06;
    F.pano("icAhHarc", sekilN(dortN(-IH, IH, 0, Y1), [D]), 0, HR); orgu(S, F, "icAhTas", { x0: -IH, x1: IH, y0: 0, y1: Y1, sira: [0.2, 0.4], en: [0.24, 0.8], kab: 0.045, derz: 0.05, oyn: 0.055, z: 0.004, ren: koyu, tohum: 500 + i, dl: [bx, [-IH - 1, -YK + 0.02, Y0, 9], [YK - 0.02, IH + 1, Y0, 9]] });
    D.forEach((p, j) => { const s = D[(j + 1) % D.length], z = kz ? -0.86 : -0.48; if (kz && j === 0) return; S.b("icAhHarc").dort(V(...p, 0), V(...s, 0), V(...s, z), V(...p, z), [0, 0, 0.5, 0, 0.5, 0.4, 0, 0.4], renk("#8d8278")); });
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
    zaman(z) { const n = z.gece > 0.7 ? 1.2 : z.gece > 0.1 ? 1.1 : 1, e = z.gece > 0.7 ? 0.05 : z.gece > 0.1 ? 0.5 : 1; isik.userData.g = 9 * n; dolgu.userData.g = 3.4 * n; yan.userData.g = 3.6 * n; M.icAhCam.emissiveIntensity = 1.3 * e; M.icAhKafes.emissiveIntensity = 0.9 * e; },
    yak(v) { for (const l of [isik, dolgu, yan]) l.intensity = v ? l.userData.g ?? 6 : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 40, rt)); kam.position.set(...w(-0.6, 2.1, 1.9)); sahne.s.add(kam); const L = Object.values(M); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of L) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
