// Türbe çevresinin küçük sokak parçaları: baba, direk, yazısız levha, bank, saksı, dış ünite, çöp kutusu, bordür, dökülmüş yaprak.
// Hepsi sahnenin hazır "duz" ve "demir" malzemesini köşe rengiyle kullanır; yeni kaplama açmaz. p: [x, y] dünya noktası, u: birim yön.
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { renk } from "./barok-ortak.js";
import { kar } from "./cimcime-ortak.js";

const PI2 = Math.PI * 2, dik = (u) => [-u[1], u[0]], git = (p, u, a, b = 0) => [p[0] + u[0] * a - u[1] * b, p[1] + u[1] * a + u[0] * b], K = (c) => (typeof c === "string" ? renk(c) : c), bir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
// L: [[küme, x, y, ölçek, tür]..]; tür adı agac.js'teki TUR anahtarıdır
export const agacKoy = (S, L) => { const eski = S.serpistir; if (eski) S.serpistir = function (b) { const d = eski.call(this, b); for (const [k, p, q, cins] of L) d.agac[k] = [...(d.agac[k] || []), [p[0], p[1], q, cins]]; return d; }; };
export const caliKoy = (S, L) => { for (const [p, q] of L) (S.caliL ||= []).push([p[0], p[1], q]); };
/** Sokak parçaları; z verilmezse yere (S.h) oturur */
export function sokakK(S, tohum = 5) {
  const cep = !!S.cep, r = rasgele(tohum), yer = (p, z) => z ?? S.h(p[0], p[1]), blok = (ad, p, u, y, L, W, H, c) => S.kutu(ad, p, u, y, L, W, H, K(c), 0.85);
  const A = {
    r, yer, blok, git,
    // Açılış bakışına göre nokta: s sağa, t bakana doğru (metre)
    goz: (o, m = o.merkez) => { const [a, b] = o.bakis.u, l = Math.hypot(a, b); return (s, t) => [m[0] + (-b * s + a * t) / l, m[1] + (a * s + b * t) / l]; },
    // Dökme demir ya da beton baba; "serit": siyah sarı bantlı, "top": yere oturan yarım küre
    baba(p, { H = 0.8, R = 0.06, c = "#22272a", tip = "duz", c2 = "#e0b21c", z } = {}) {
      const y = yer(p, z), n = cep ? 7 : 12, q = K(c); if (tip === "top") { S.torna("duz", p, [[R, y - 0.05], [R * 1.02, y + R * 0.35], [R * 0.86, y + R * 0.75], [R * 0.5, y + R * 1.02], [0.004, y + R * 1.12]], n, q); return; }
      if (tip === "serit") { const m = 6; for (let i = 0; i < m; i++) S.torna("duz", p, [[R, y + (H * i) / m], [R, y + (H * (i + 1)) / m]], n, K(i % 2 ? c2 : c)); S.torna("duz", p, [[R, y + H], [R * 0.7, y + H + R * 0.6], [0.004, y + H + R * 0.8]], n, q); return; }
      S.torna("duz", p, [[R * 1.5, y - 0.05], [R * 1.5, y + 0.06], [R, y + 0.12], [R * 0.9, y + H * 0.84], [R * 1.25, y + H * 0.87], [R * 1.1, y + H * 0.95], [0.004, y + H]], n, q);
    },
    // Sokak direği: kol yönü u, kol boyu k; kol 0 ise yalnız direk
    direk(p, H, { u = [1, 0], k = 1.2, c = "#8d9294", R = 0.07, z, tek = true } = {}) {
      const y = yer(p, z), q = K(c); S.torna("duz", p, [[R * 1.9, y - 0.1], [R * 1.9, y + 0.25], [R, y + 0.4], [R * 0.6, y + H]], cep ? 7 : 10, q); if (!k) return;
      for (const s of tek ? [1] : [1, -1]) { const a = git(p, u, k * s); cubuk(S, "duz", [...p, y + H - 0.08], [...a, y + H + 0.18], R * 0.42, q, 5); blok("duz", git(p, u, (k + 0.22) * s), u, y + H + 0.13, 0.55, 0.2, 0.1, kar(q, 0.8)); }
    },
    // Ayaklı yazısız levha: u levhanın eni boyunca; okunmayan yazının yeri boş kalır
    levha(p, u, { w = 0.6, h = 0.8, h0 = 0.9, c = "#e8e6df", ck = "#3a3f3d", ayak = 2, z, egik = 0 } = {}) {
      const y = yer(p, z), n = dik(u), P = (a, t, d) => { const s = (t - h / 2) * egik, q = git(p, u, a); return [q[0] + n[0] * (d + s), q[1] + n[1] * (d + s), y + h0 + t]; }, X = S.b("duz"), uv = [0, 0, w / 4, 0, w / 4, h / 4, 0, h / 4];
      for (const s of ayak === 1 ? [0] : [-1, 1]) { const q = git(p, u, s * w * 0.42); cubuk(S, "duz", [...q, y - 0.1], [q[0], q[1], y + h0 + h * 0.5], 0.022, K(ck), 5); }
      const a = w / 2 + 0.025, D = [[-a, -0.025], [a, -0.025], [a, h + 0.025], [-a, h + 0.025]]; for (const [d, s] of [[0.03, 1], [-0.03, -1]]) { const L = D.map(([b, t]) => P(b, t, -d * 0.6)); X.dort(...(s > 0 ? L : [L[1], L[0], L[3], L[2]]), uv, K(ck)); const G = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([b, t]) => P(b, t, -d)); X.dort(...(s > 0 ? G : [G[1], G[0], G[3], G[2]]), uv, K(c)); }
    },
    bank(p, u, { L = 1.7, c = "#7a4a2c", ck = "#24282a", arka = 1, z } = {}) { // arkalık u'nun solunda
      const y = yer(p, z), n = cep ? 3 : 5; for (let i = 0; i < n; i++) blok("duz", git(p, u, 0, -0.2 + (i * 0.4) / (n - 1)), u, y + 0.42, L, 0.34 / (n - 1), 0.035, kar(K(c), 0.92 + r() * 0.14)); if (arka) for (let i = 0; i < 3; i++) blok("duz", git(p, u, 0, 0.24 + i * 0.03), u, y + 0.52 + i * 0.12, L, 0.03, 0.09, kar(K(c), 0.92 + r() * 0.14));
      for (const s of [-1, 1]) { const q = git(p, u, s * (L / 2 - 0.2)); blok("duz", q, u, y - 0.05, 0.05, 0.42, 0.47, ck); if (arka) cubuk(S, "duz", [...git(q, u, 0, 0.2), y + 0.4], [...git(q, u, 0, 0.33), y + 0.88], 0.025, K(ck), 4); }
    },
    saksi(p, u, { L = 1, W = 0.45, H = 0.45, c = "#6b4630", z, cali = 0.7 } = {}) { const y = yer(p, z); blok("duz", p, u, y - 0.03, L, W, H, c); blok("duz", p, u, y + H - 0.03, L + 0.05, W + 0.05, 0.05, kar(K(c), 1.08)); blok("toprakK", p, u, y + H - 0.02, L - 0.07, W - 0.07, 0.045, [1, 1, 1]); void cali; return y + H; },
    klima(p, u, z, { L = 0.85, H = 0.6, W = 0.32 } = {}) { // dış ünite: ızgaralı pervane yüzü n yönünde
      const c = K("#d9d8d2"), n = [u[1], -u[0]], m = cep ? 12 : 24, y = z, F = (a, h, d) => { const q = git(p, u, a); return [q[0] + n[0] * d, q[1] + n[1] * d, y + h]; }; blok("duz", p, u, y, L, W, H, c); const X = S.b("duz"), cx = -L * 0.12, R = H * 0.4, hal = (R0, R1, d, k) => { for (let i = 0; i < m; i++) { const a = (i / m) * PI2, b = ((i + 1) / m) * PI2, f = (R, t) => F(cx + R * Math.cos(t), H / 2 + R * Math.sin(t), d); X.dort(f(R0, a), f(R1, a), f(R1, b), f(R0, b), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], k); } };
      hal(0.004, R, W / 2 + 0.004, K("#33373a")); for (let i = 1; i < (cep ? 3 : 6); i++) hal(R * (i / 6) - 0.004, R * (i / 6) + 0.004, W / 2 + 0.01, kar(c, 0.85)); hal(R, R + 0.018, W / 2 + 0.01, kar(c, 0.92)); for (const s of [-1, 1]) blok("duz", git(p, u, s * L * 0.36), u, y - 0.1, 0.06, W, 0.1, "#4a4d4e");
    },
    cop(p, { H = 0.95, R = 0.24, c = "#2f6b45", z } = {}) { const y = yer(p, z); S.torna("duz", p, [[R * 0.82, y], [R, y + H * 0.86], [R * 1.08, y + H * 0.88], [R * 1.08, y + H * 0.93], [R * 0.6, y + H], [0.004, y + H * 1.02]], cep ? 8 : 14, K(c)); },
    // Bordür: L noktaları; taş boyu 0,8 m, üst kotu yerden h; c dizi ise sırayla boyalı
    bordur(L, { w = 0.15, h = 0.13, boy = 0.8, c = "#a9a69e", z } = {}) { for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], [x, y, l] = bir(a, b), n = Math.max(1, Math.round(l / (cep ? boy * 2 : boy))); for (let k = 0; k < n; k++) { const q = git(a, [x, y], ((k + 0.5) * l) / n), e = Array.isArray(c) && typeof c[0] === "string" ? K(c[k % c.length]) : kar(K(c), 0.92 + r() * 0.14); S.kutu("duz", q, [x, y], yer(q, z) - 0.3, l / n - 0.012, w, 0.3 + h, e, 0.85); } } },
    // Yere döşeme: a0..a1, b0..b1 aralığında P(a, b) düzleminde n x m taş; atkı kaydırmalı
    dose(P, [a0, a1, b0, b1], [w, d], renkler, { h = 0.02, derz = 0.008, kay = 0.5, alt = "#6f6a62", disi, z } = {}) {
      const e = cep ? 2 : 1, dw = w * e, dd = d * e, X = S.b("duz"), N = Math.ceil((b1 - b0) / dd), M = Math.ceil((a1 - a0) / dw) + 1, Z = (a, b, k) => { const p = P(a, b); return [p[0], p[1], yer(p, z) + k]; }, RK = renkler.map(K), at = K(alt);
      for (let j = 0; j < N; j++) for (let i = 0; i < M; i++) { const s = a0 + (i - (j % 2 ? kay : 0)) * dw, A0 = Math.max(a0, s), A1 = Math.min(a1, s + dw), B0 = b0 + j * dd, B1 = Math.min(b1, B0 + dd); if (A1 - A0 < 0.03 || disi?.((A0 + A1) / 2, (B0 + B1) / 2)) continue; const q = derz / 2, D = (k, g, c) => { const L = [Z(A0 + k, B0 + k, g), Z(A1 - k, B0 + k, g), Z(A1 - k, B1 - k, g), Z(A0 + k, B1 - k, g)], sag = (L[1][0] - L[0][0]) * (L[3][1] - L[0][1]) - (L[1][1] - L[0][1]) * (L[3][0] - L[0][0]) > 0; X.dort(...(sag ? L : [L[1], L[0], L[3], L[2]]), [A0 / 4, B0 / 4, A1 / 4, B0 / 4, A1 / 4, B1 / 4, A0 / 4, B1 / 4], c, 1); }; if (!cep) D(0, h - 0.006, at); D(q, h, kar(RK[(r() * RK.length) | 0], 0.93 + r() * 0.13)); }
    },
    // Dökülmüş yaprak: P(a, b) alanında n küçük kart, yerden 1-2 cm
    yaprak(P, n, alan, renkler, { boy = 0.07, disi, z } = {}) { const X = S.b("duz"), RK = renkler.map(K); for (let i = 0; i < (cep ? n / 4 : n); i++) { const [a, b] = alan(r); if (disi?.(a, b)) continue; const p = P(a, b), y = yer(p, z) + 0.012 + r() * 0.014, t = r() * PI2, q = boy * (0.6 + r() * 0.8), c = Math.cos(t) * q, s = Math.sin(t) * q, e = 0.55, f = (x, w, k) => [p[0] + c * x - s * w, p[1] + s * x + c * w, y + k * q]; X.dort(f(-0.5, 0, 0), f(0, -e / 2, 0.1 * r()), f(0.5, 0, 0.12 * r()), f(0, e / 2, 0.1 * r()), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(RK[(r() * RK.length) | 0], 0.8 + r() * 0.35), 1); } },
    // Kurumuş ya da taze ot öbekleri: alan(r) -> [a, b]
    otK(P, n, alan, renkler, { boy = [0.12, 0.34], disi, z, tel = 3 } = {}) { const X = S.b("duz"), RK = renkler.map(K); for (let i = 0; i < (cep ? n / 4 : n); i++) { const [a, b] = alan(r); if (disi?.(a, b)) continue; const p = P(a, b), y = yer(p, z) - 0.02, H = boy[0] + r() * (boy[1] - boy[0]); for (let k = 0; k < tel; k++) { const t = r() * PI2, e = 0.03 + r() * 0.07, q = [p[0] + Math.cos(t) * e, p[1] + Math.sin(t) * e], w = 0.008 + H * 0.02, C = -Math.sin(t) * w, D = Math.cos(t) * w, u = H * (0.7 + r() * 0.4), g = u * (0.12 + r() * 0.3), c = kar(RK[(r() * RK.length) | 0], 0.8 + r() * 0.35), m = [q[0] + Math.cos(t) * g, q[1] + Math.sin(t) * g, y + u]; X.dort([q[0] - C, q[1] - D, y], [q[0] + C, q[1] + D, y], m, m, [0, 0, 0.01, 0, 0.01, 0.05, 0.01, 0.05], c, 1); X.dort([q[0] + C, q[1] + D, y], [q[0] - C, q[1] - D, y], m, m, [0, 0, 0.01, 0, 0.01, 0.05, 0.01, 0.05], c, 1); } } },
    // Budanmış ya da çiçekli çalı: yaprak kartlarından dolgun öbek; çicek verilirse uçlarda renkli kartlar, govde > 0 ise saplı
    cali(p, R, H, { n = 420, c = ["#2f4a22", "#3f5f2c", "#263d1c", "#4f7034"], cicek, pay = 0.3, govde = 0, z, boy = 0.075 } = {}) {
      const y = yer(p, z) + govde, X = S.b("duz"), RK = c.map(K), CK = cicek?.map(K), N = cep ? n / 3 : n, by = boy * (cep ? 1.6 : 1); if (govde) for (let i = 0; i < 3; i++) { const t = i * 2.1; cubuk(S, "duz", [p[0] + Math.cos(t) * 0.07, p[1] + Math.sin(t) * 0.07, y - govde - 0.05], [p[0] + Math.cos(t) * R * 0.35, p[1] + Math.sin(t) * R * 0.35, y + H * 0.35], 0.035, [0.1, 0.075, 0.055], 5); }
      S.torna("duz", p, [[0.004, y], [R * 0.6, y + H * 0.1], [R * 0.78, y + H * 0.42], [R * 0.62, y + H * 0.76], [0.004, y + H * 0.9]], cep ? 7 : 11, kar(RK[2 % RK.length], 0.45));
      for (let i = 0; i < N; i++) { const t = r() * PI2, v = r(), f = Math.sin(Math.PI * (0.12 + 0.8 * v)) ** 0.6, q = R * f * (0.86 + r() * 0.2), a = [p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q, y + H * v], g = r() * PI2, s = by * (0.7 + r() * 0.6), C = Math.cos(g) * s, D = Math.sin(g) * s, e = (r() - 0.3) * s, k = CK && v > 0.35 && r() < pay ? CK[(r() * CK.length) | 0] : kar(RK[(r() * RK.length) | 0], 0.65 + 0.45 * v + r() * 0.15), L = [[a[0] - C, a[1] - D, a[2] - e], [a[0] + D * 0.6, a[1] - C * 0.6, a[2] - s * 0.4], [a[0] + C, a[1] + D, a[2] + e], [a[0] - D * 0.6, a[1] + C * 0.6, a[2] + s * 0.5]]; X.dort(...L, [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], k, 1); X.dort(L[1], L[0], L[3], L[2], [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], k, 1); }
    },
    // Yapraksız kış ağacı: gövde ve ana dallar çubuk, çatallar ve sürgünler iki yüzlü ince şerit (yaklaşık 330 üçgen)
    kuruAgac(p, H, { R = H * 0.018, c = "#5a4f46", yay = 0.42, dal = 5, sap = 3, z, gov = 0.32 } = {}) {
      const y = yer(p, z), q = K(c), X = S.b("duz"), uv = [0, 0, 0.02, 0, 0.02, 0.3, 0, 0.3], serit = (a, b, w) => { const t = r() * PI2, u = [Math.cos(t) * w, Math.sin(t) * w], L = [[a[0] - u[0], a[1] - u[1], a[2]], [a[0] + u[0], a[1] + u[1], a[2]], [b[0] + u[0] * 0.4, b[1] + u[1] * 0.4, b[2]], [b[0] - u[0] * 0.4, b[1] - u[1] * 0.4, b[2]]]; X.dort(...L, uv, q, 1); X.dort(L[1], L[0], L[3], L[2], uv, q, 1); };
      const ek = (P, D, L, r0, der) => {
        const n = der === 0 ? 3 : der === 1 ? 2 : 1, uc = []; for (let i = 0; i < n; i++) { const e = [D[0] + (r() - 0.5) * 0.28, D[1] + (r() - 0.5) * 0.28, D[2] + 0.06], l = Math.hypot(...e), N = P.map((v, k) => v + (e[k] / l) * (L / n)); if (der < 2) cubuk(S, "duz", P, N, r0 * (1 - (0.42 * (i + 0.5)) / n), q, der ? 3 : 5); else serit(P, N, Math.max(0.012, r0)); P = N; D = e.map((v) => v / l); uc.push([P, D]); }
        if (der >= (cep ? 2 : 3)) return; const m = der ? sap : dal; for (let k = 0; k < m; k++) { const [B, E] = uc[Math.max(0, k ? n - 1 - ((r() * 2) | 0) : n - 1)], t = (k / m) * PI2 + r() * 1.2, s = yay + r() * 0.35, w = [E[0] + Math.cos(t) * s, E[1] + Math.sin(t) * s, E[2] * 0.95 + r() * 0.15], l = Math.hypot(...w); ek(B, w.map((v) => v / l), L * (der ? 0.62 : 0.95) * (0.8 + r() * 0.35), r0 * 0.52, der + 1); }
      }; ek([p[0], p[1], y - 0.1], [0, 0, 1], H * gov, R, 0);
    },
    // İki nokta arasında kare kesitli kaba kiriş (dünya noktaları)
    kiris(a, b, k, c) { cubuk(S, "duz", a, b, k * 0.7, K(c), 4); },
    // Beton ya da demir elektrik direği: üstte kısa kol ve fincanlar; teller komşu direğe sarkarak gider
    tel(a, b, H, { n = 3, sark = 0.7, z, c = "#1c1d1e" } = {}) { const A0 = [...a, yer(a, z) + H], B0 = [...b, yer(b, z) + H], u = [-(b[1] - a[1]), b[0] - a[0]], l = Math.hypot(...u) || 1; for (let k = 0; k < n; k++) { const s = ((k - (n - 1) / 2) * 0.35) / l, q = (t) => [A0[0] + (B0[0] - A0[0]) * t + u[0] * s, A0[1] + (B0[1] - A0[1]) * t + u[1] * s, A0[2] + (B0[2] - A0[2]) * t - sark * 4 * t * (1 - t)], m = cep ? 4 : 8; for (let i = 0; i < m; i++) cubuk(S, "duz", q(i / m), q((i + 1) / m), 0.012, K(c), 3); } }
  };
  return A;
}
