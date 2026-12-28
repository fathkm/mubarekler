// Şehir simgelerinin ortak yapı takımı: üç yığın (taş, kurşun, düz renk), gerçek oyuklu pencereler, kubbe ve minare parçaları, gece aydınlatması.
// Taş ve kurşun, sehir.js'in "kesme" ve "kursun" kaplamalarını paylaşır: ek doku belleği yok. Uzakta titremesin diye üst üste binen yüzey kullanılmaz.
// Noktalar [x, y], yükseklik h; duvarlar a -> b çizilir, dış yüzü sağdadır (çokgenler saat yönünün tersine).
import { Yigin } from "./sehir.js";
import { cephe } from "./dokular.js";
import * as T3 from "three";

const PI2 = Math.PI * 2;
export const rk = (h) => { const c = new T3.Color(h); return [c.r, c.g, c.b]; }, kar = (r, k) => r.map((x) => x * k);
export const cok = (m, r, n = 8, f = 0) => Array.from({ length: n }, (_, i) => [m[0] + r * Math.cos(f + (i / n) * PI2), m[1] + r * Math.sin(f + (i / n) * PI2)]);
export const dk = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const ofset = (p, d) => p.map((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.hypot(c[0] - b[0], c[1] - b[1]), n = [(b[1] - a[1]) / l, (a[0] - b[0]) / l], q = [(c[1] - b[1]) / m, (b[0] - c[0]) / m], k = Math.max(0.35, 1 + n[0] * q[0] + n[1] * q[1]); return [b[0] + ((n[0] + q[0]) / k) * d, b[1] + ((n[1] + q[1]) / k) * d]; });

export function takim() {
  const S = new Yigin(), K = new Yigin(), D = new Yigin(); // S: kesme taş, K: kurşun, D: düz renk (uv.x: gece kendi ışığı)
  const yuz = (Y, a, b, c, d, r, isik = 0, koyu = 1) => {
    if (Y === D) return Y.dort(a, b, c, d, [isik, 0, isik, 0, isik, 0, isik, 0], r, koyu);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4, u = (a[0] + a[1]) / 4, H = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 4; Y.dort(a, b, c, d, [u, 0, u + L, 0, u + L, H, u, H], r, koyu);
  };
  const uc = (Y, a, b, c, r, isik = 0) => yuz(Y, a, b, c, c, r, isik);
  const yan = (Y, p, h0, h1, r, q = p, isik = 0, koyu = 1) => p.forEach((a, i) => { const j = (i + 1) % p.length; yuz(Y, [...a, h0], [...p[j], h0], [...q[j], h1], [...q[i], h1], r, isik, koyu); }); // q: üst halka
  const kapak = (Y, p, h, r, ic) => { const n = Y.u.length; Y.duz(p, ic, h, r, 4); if (Y === D) for (let i = n; i < Y.u.length; i++) Y.u[i] = 0; };
  const kutu = (Y, p, h0, h1, r, U = Y, ru = r) => { yan(Y, p, h0, h1, r); kapak(U, p, h1, ru); };
  const silme = (Y, p, h, H, d, r) => { const q = ofset(p, d); yan(Y, p, h - d * 0.9, h, kar(r, 0.8), q); yan(Y, q, h, h + H, r); };
  const sacak = (p, h, d = 0.35) => { const q = ofset(p, d); yan(K, q, h - 0.05, h + 0.16, [0.9, 0.9, 0.9]); kapak(K, q, h + 0.16, [1, 1, 1]); }; // kurşun örtü
  const at = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return [L, (x, h, o = 0) => [a[0] + d[0] * x + d[1] * o, a[1] + d[1] * x - d[0] * o, h], [d[1], -d[0]]]; }; // o: yüzden dışarı
  // Delik: [orta, alt, genişlik, yükseklik, biçim (0 düz, 1 yuvarlak kemer, 2 sivri kemer, 3 daire), dolgu rengi (null: boş), gece ışığı]
  const kenar = ([x, y, w, h, t = 0]) => { const g = w / 2; if (t === 3) return Array.from({ length: 10 }, (_, i) => [x - g * Math.cos((i / 10) * PI2), y + g + g * Math.sin((i / 10) * PI2)]); const u = t === 2 ? g * 1.12 : g, k = t ? y + h - u : y + h, E = t === 2 ? [[0.86, 0.45], [0.52, 0.82]] : [[0.87, 0.5], [0.5, 0.87]]; return [[x - g, y], [x - g, k], ...(t ? [...E.map(([a, b]) => [x - g * a, k + u * b]), [x, k + u], ...E.map(([a, b]) => [x + g * a, k + u * b]).reverse()] : []), [x + g, k], [x + g, y]]; };
  const delikli = (Y, a, b, H, L0, r, ic = 0.5, sove = kar(r, 0.86)) => { // H: [h0, h1] ya da çokgen [[x, h], ...]
    const [L, q, n] = at(a, b), dis = H.length === 2 ? [[0, H[0]], [L, H[0]], [L, H[1]], [0, H[1]]] : H, V = (l) => l.map((p) => new T3.Vector2(...p)), s = new T3.Shape(V(dis));
    for (const w of L0) { const p = kenar(w); s.holes.push(new T3.Path(V(p))); p.forEach((c, i) => { const e = p[(i + 1) % p.length]; if (w[4] !== 3 && i === p.length - 1 && w[7]) return; yuz(Y, q(...c), q(...c, -ic), q(...e, -ic), q(...e), sove); }); if (w[5]) { const m = [w[0], w[1] + (w[4] === 3 ? w[2] / 2 : 0.01)]; if (w[4] === 3) p.forEach((c, i) => uc(D, q(...m, -ic), q(...p[(i + 1) % p.length], -ic), q(...c, -ic), w[5], w[6])); else for (let i = 0; i < (p.length - 1) >> 1; i++) { const j = p.length - 1 - i; yuz(D, q(...p[i], -ic), q(...p[j], -ic), q(...p[j - 1], -ic), q(...p[i + 1], -ic), w[5], w[6]); } } }
    const g = new T3.ShapeGeometry(s), P = g.attributes.position, I = g.index.array, N = [n[0], 0, -n[1]], i0 = Y.p.length / 3, u = (a[0] + a[1]) / 4; for (let i = 0; i < P.count; i++) { const x = P.getX(i), h = P.getY(i); Y.v(...q(x, h), N, Y === D ? 0 : u + x / 4, Y === D ? 0 : h / 4, r); }
    for (let i = 0; i < I.length; i += 3) { const [A, B, C] = [I[i], I[i + 1], I[i + 2]]; (P.getX(B) - P.getX(A)) * (P.getY(C) - P.getY(A)) - (P.getX(C) - P.getX(A)) * (P.getY(B) - P.getY(A)) > 0 ? Y.i.push(i0 + A, i0 + B, i0 + C) : Y.i.push(i0 + A, i0 + C, i0 + B); }
  };
  // Kemerin çevresinde duvardan taşan taş kuşak (yalnız kavisli kısım)
  const kusak = (Y, a, b, w, en, cik, r) => { const q = at(a, b)[1], p = kenar(w).slice(1, -1), o = [w[0], p[0][1]], d = p.map(([x, y]) => { const l = Math.hypot(x - o[0], y - o[1]); return [o[0] + ((x - o[0]) * (l + en)) / l, o[1] + ((y - o[1]) * (l + en)) / l]; }); for (let i = 1; i < p.length; i++) { yuz(Y, q(...p[i - 1], cik), q(...p[i], cik), q(...d[i], cik), q(...d[i - 1], cik), r); yuz(Y, q(...d[i - 1], cik), q(...d[i], cik), q(...d[i]), q(...d[i - 1]), kar(r, 0.95)); yuz(Y, q(...p[i], cik), q(...p[i - 1], cik), q(...p[i - 1]), q(...p[i]), kar(r, 0.75)); } };
  // İki yüzü de görünen kemer dizisi
  const kemerli = (Y, a, b, H, L0, r, kal = 0.8) => { const [L, q] = at(a, b); delikli(Y, a, b, H, L0, r, kal); delikli(Y, q(L, 0, -kal).slice(0, 2), q(0, 0, -kal).slice(0, 2), H, L0.map(([x, ...k]) => [L - x, ...k]), r, 0.01); };
  // Yumuşak dönel yüzey; a0..a1 yay (tam tur için boş), uk: kaplama yinelemesi
  const torna = (Y, m, pr, n, r, { a0 = 0, a1 = PI2, uk = 1, isik = 0, sert = 0 } = {}) => {
    const V = pr.map(([q, h], k) => { const a = pr[Math.max(0, k - 1)], b = pr[Math.min(pr.length - 1, k + 1)], x = b[1] - a[1], y = a[0] - b[0], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }); let v = 0;
    const halka = ([q, h], [nr, ny], vv) => { const s = Y.p.length / 3; for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n, c = Math.cos(t), z = Math.sin(t); Y.v(m[0] + q * c, m[1] + q * z, h, [c * nr, ny, -z * nr], Y === D ? isik : (i / n) * uk, Y === D ? 0 : vv, r); } return s; };
    let once = sert ? 0 : halka(pr[0], V[0], 0); for (let k = 1; k < pr.length; k++) { const dx = pr[k][0] - pr[k - 1][0], dh = pr[k][1] - pr[k - 1][1], l = Math.hypot(dx, dh) || 1, N = [dh / l, -dx / l]; if (sert) once = halka(pr[k - 1], N, v); v += l * 0.22; const s = halka(pr[k], sert ? N : V[k], v); for (let i = 0; i < n; i++) { const e = once + i, f = s + i; Y.i.push(e, e + 1, f + 1, e, f + 1, f); } once = s; }
  };
  const kubbe = (m, h, r, H, n, k = 7, yay) => { torna(K, m, Array.from({ length: k + 1 }, (_, i) => { const a = (i / k) * (Math.PI / 2); return [Math.max(0.01, r * Math.cos(a)), h + H * Math.sin(a)]; }), n, [1, 1, 1], { uk: Math.max(2, Math.round(r * 1.3)) * (yay ? 0.5 : 1), ...(yay || {}) }); };
  const alem = (m, h, k, r, n = 6) => torna(D, m, [[0.05, 0], [0.22, 0.35], [0.06, 0.62], [0.16, 0.9], [0.05, 1.15], [0.1, 1.35], [0.01, 2.1]].map(([a, b]) => [a * k, h + b * k]), n, r, { isik: 0 });
  // Kasnaklı küçük kubbe
  const kubbeli = (m, h, r, H, kas, { kos = 8, n = 24, k = 5, aci = 0, renk = [1, 1, 1], ek = 0.4, al = 0, alR, pen } = {}) => { const p = cok(m, r + ek, kos, Math.PI / kos + aci); if (kas > 0.05) p.forEach((a, i) => { const b = p[(i + 1) % kos]; if (pen && !(i % 2)) delikli(S, a, b, [h, h + kas], [[Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, h + kas * 0.24, 0.8, kas * 0.58, 1, pen, 0.5]], renk, 0.35); else yuz(S, [...a, h], [...b, h], [...b, h + kas], [...a, h + kas], renk); }); const q = ofset(p, 0.22); yan(K, q, h + kas - 0.08, h + kas + 0.14, [0.85, 0.85, 0.85]); kapak(K, q, h + kas + 0.14, [1, 1, 1]); kubbe(m, h + kas + 0.14, r, H, n, k); if (al) alem(m, h + kas + H + 0.05, al, alR); };
  return { S, K, D, yuz, uc, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, kubbe, alem, kubbeli };
}

// Bellek için: yönler 8 bit, küçük ağda dizin 16 bit
const sik = (y) => { const g = y.kur(), n = y.n.length / 3, N = new Int8Array(n * 4); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) N[i * 4 + j] = Math.round(y.n[i * 3 + j] * 127); g.setAttribute("normal", new T3.BufferAttribute(N, 4, true)); if (n < 65535) g.setIndex(new T3.BufferAttribute(new Uint16Array(y.i), 1)); return g; };

/** Üç yığını ağa çevirir. gece: aydınlatmanın GLSL ifadesi (vG.y: modelin sıfırından yükseklik) */
export function simgeAg({ S, K, D }, sahne, ad, gece) {
  const g = new T3.Group(), M = ((sahne.smgMat ||= {})[ad] ||= (() => {
    const kur = (m, kok, tur, ek) => { m.onBeforeCompile = (h, r) => { kok?.onBeforeCompile.call(m, h, r); h.uniforms.uGece = sahne.u.uGece; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG=vec2(uv.x,position.y);"); h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vG; uniform float uGece;").replace("#include <emissivemap_fragment>", ek); }; m.customProgramCacheKey = () => `simge-${ad}-${tur}`; return m; };
    const kop = (a, o) => { const k = cephe(a), m = new T3.MeshStandardMaterial(); m.copy(k); Object.assign(m, o); return [m, k]; }, isik = `totalEmissiveRadiance+=diffuseColor.rgb*${gece}*uGece;`;
    return [kur(...kop("kesme", { side: T3.FrontSide }), "tas", isik), kur(...kop("kursun", { side: T3.FrontSide, color: new T3.Color(1.13, 1.04, 0.94) }), "kursun", `totalEmissiveRadiance+=diffuseColor.rgb*vec3(.5,.62,1.)*uGece*.05;`), kur(new T3.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }), null, "duz", isik + "totalEmissiveRadiance+=vec3(1.,.66,.3)*vG.x*uGece;")];
  })()); [S, K, D].forEach((y, i) => y.i.length && g.add(new T3.Mesh(sik(y), M[i]))); return g;
}
