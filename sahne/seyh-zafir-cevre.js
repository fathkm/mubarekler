// Şeyh Zâfir külliyesi: kütüphane, çeşme, bahçe parmaklıkları, arkada Ertuğrul Tekkesi ve minaresi, taş set ve merdiven.
// Taban çizgileri OpenStreetMap'ten, biçimler Commons fotoğraflarından. Tekkenin arka cephesi, çatıları ve kütüphanenin bahçe yüzü kestirmedir.
import { ccw, icinde } from "./yapi.js";
import { TS, TSK, MR, MRK, MR as MR0, MRK as MRK0, KRE, KUR, KURK, YES } from "./seyh-zafir.js";
import { duz, oval, sarmal, cevre } from "./mihrisah-ortak.js";
import { P2, UV, kar, kasa, cubuk, ag, cokgen, renk, B } from "./barok-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const TEK = [[-7.5, -4.5], [-12.5, -4.5], [-12.4, -10], [-15.7, -10.1], [-15.7, -17.2], [-12.5, -17.2], [-12.5, -22.7], [-6.9, -22.7], [-6.8, -19.1], [13.7, -19.1], [13.6, -22.3], [19.5, -22.4], [19.5, -4.5], [14.6, -4.5], [14.6, -7.4], [-7.5, -7.4]];
const KT = [10.07, 0.1], KH = 2.55, CS = [-11.8, 4.2], SET = 2.72, MI = [-14.1, -8.4], ADA = renk("#c3c6a9"), YE = renk("#6b7a68"), YEK = renk("#536152"), KR = renk("#d3cba8"), KAH = renk("#5a2d1d");
const say = { x: 0, w: 1, y: 0, h: 1, dik: 0.001, p: 40 };

szCevre.hazirla = (S, o) => {
  const { P } = o, dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), T = ccw(TEK.map((q) => P(...q))); o.tek = T;
  o.sil = (b) => { const [r, n] = o.ab(...b.m); return Math.hypot(...b.m) < 14 || /Ertuğrul Tekke|Zafir/.test(b.ad || "") || (r > -21 && r < 20 && n > -24 && n < 6); };
  o.dolu.push(T, dk(KT[0] - 3.4, KT[0] + 3.4, KT[1] - 3.4, KT[1] + 3.4), dk(W4, 7.6, 0.9, 4)); o.duz = [22, 40];
  o.alan.push(["cim", dk(-13.8, 20, -7.4, 4.2)], ["andezitZ", dk(-13.9, -4.1, -0.8, 0.8)], ["mermerZ", dk(-6, -4.1, -4.4, -0.8)], ["andezitZ", dk(-20, -14, -7.4, 7.2)], ["tuglaZ", dk(-14, 34, 4.2, 7.3)], ["kaldirim", dk(-14, 34, 7.3, 7.6)], ["cim", dk(-34, -20, -4, 6)]);
  o.agac.push(["cinar", ...P(21, 6.7), 0.85], ["cinar", ...P(-24, 1), 0.8], ["cinar", ...P(-27, -12), 0.8], ["cinar", ...P(24, -8), 0.8], ["servi", ...P(16.5, 0.5), 0.6]);
  o.cevreSerbest = (r, n, x, y) => {
    if (icinde(T, x, y) || (Math.abs(r - KT[0]) < 3.6 && Math.abs(n - KT[1]) < 3.6) || (r > 4 && r < 8 && n > 0.6 && n < 4.4)) return false; if (Math.hypot(r - CS[0], n - CS[1]) < 1.2) return false;
    if (n > 4.7 && n < 30) return true; if (r < -14.3 && r > -19.3) return n > -3; if (Math.abs(n) < 0.7 && r <= -4.7 && r > -14.4) return true; if (r > -6.2 && r < -4.7 && n < 0.7 && n > -4) return true; return r > -13.6 && r < 20 && n > -4.2 && n < 3.9 ? !(Math.abs(n) < 1.2) || true : false;
  };
};
const W4 = 4.2;

export function szCevre(S, o) {
  const { P, Q, Z, u, v, cep } = o, hat = (...p) => (S.duvarHat ||= []).push(p); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [r, n] = o.ab(x, y); return !(r > -22 && r < 24 && n > -26 && n < 13); });
  kutuphane(); cesme(); citler(); bahce(); tekke(); minare(); set(); yakinCevre();
  // Bahçenin arkasında ve yanında yüksek çınarlar; çimde dökülmüş yapraklar, duvar dibinde toprak dolu kovalar
  function yakinCevre() {
    const A2 = sokakK(S, 301); agacKoy(S, [["cinar", P(-9.4, -6.2), 0.95, "cinar"], ["cinar", P(6.6, 6.6), 1.25, "cinar"], ["cinar", P(9.4, -10.6), 1.3, "cinar"]]);
    A2.yaprak(P, 360, (q) => [-13.6 + q() * 9, -6.4 + q() * 10.2], ["#8a5f33", "#a4763f", "#6e4d2b"], { boy: 0.11, disi: (a, b) => Math.abs(b) < 1 });
    for (const [a, c] of [[-9.7, "#23272a"], [-9.3, "#d8b32a"]]) S.torna("duz", P(a, 3.7), [[0.12, Z], [0.15, Z + 0.24], [0.14, Z + 0.25], [0.004, Z + 0.22]], 12, renk(c));
  }

  /* ================= Kütüphane ================= */
  function kutuphane() {
    const T = "szTas", c = (a, b, h) => Q(KT[0] + a, KT[1] + b, h), k = KH, Fs = [duz(S, P(KT[0] - k, KT[1] + k), P(KT[0] + k, KT[1] + k), Z), duz(S, P(KT[0] - k, KT[1] - k), P(KT[0] - k, KT[1] + k), Z), duz(S, P(KT[0] + k, KT[1] + k), P(KT[0] + k, KT[1] - k), Z), duz(S, P(KT[0] + k, KT[1] - k), P(KT[0] - k, KT[1] - k), Z)];
    const BX = [[-1.62, 0], [-1.12, 0.72], [1.12, 0.72], [1.62, 0]], EX = [[-2.35, 0.32], [-1.72, 1.45], [1.72, 1.45], [2.35, 0.32]], y0 = 2.72, y1 = 4.4, dis = [];
    Fs.forEach((F, i) => {
      F.ds = i * 1.7; F.duvar(T, -0.4, 5.25, [{ ...say, x: 0, w: 3.2, y: 2.5, h: 1.95 }], TS); F.silme(T, 0, [[0.08, -0.3], [0.08, 0.3], [0, 0.36]], TSK); if (!cep || i < 3) F.kut("blGolge", -1.6, 1.6, 2.5, 4.45, -1.3, -1.25, renk("#5b6468"));
      // Çıkmanın taş tabanı: konsollarla duvara iner
      for (let j = 0; j < 3; j++) { const a = BX[j], b = BX[j + 1], q = (p, h, e) => F.V(p[0] * e, h, p[1] * (e < 1 ? 0.0 : 1)), Y = S.b(T); Y.dort(q(a, 2.05, 0.9), q(b, 2.05, 0.9), q(b, 2.5, 1.02), q(a, 2.5, 1.02), [a[0] / 4, 0.5, b[0] / 4 + 0.1, 0.5, b[0] / 4 + 0.1, 0.63, a[0] / 4, 0.63], kar(TS, 0.85)); Y.dort(q(a, 2.5, 1.06), q(b, 2.5, 1.06), q(b, y0, 1.06), q(a, y0, 1.06), [a[0] / 4, 0.63, b[0] / 4 + 0.1, 0.63, b[0] / 4 + 0.1, 0.68, a[0] / 4, 0.68], TS);
        // Doğramalı camlar; ortadakinde baklava göz
        const G = duz(S, F.at(...a), F.at(...b), Z), L = G.l / 2, ny = 6, nx = j === 1 ? (cep ? 6 : 8) : 2, W = renk("#e8ebe6"); G.ser("blCam", [-L, L], () => y0, () => y1, -0.03, renk("#9fb0b2")); for (let e = 0; e <= nx; e++) { const x = -L + (e / nx) * 2 * L, r = e % nx ? 0.018 : 0.05; if (j === 1 && Math.abs(x) < 0.3) { G.kut("szAhsap", x - r, x + r, y0, y0 + 0.42, -0.03, 0.02, W); G.kut("szAhsap", x - r, x + r, y1 - 0.42, y1, -0.03, 0.02, W); } else G.kut("szAhsap", x - r, x + r, y0, y1, -0.03, 0.02, W); } for (let e = 0; e <= ny; e++) G.kut("szAhsap", -L, L, y0 + (e / ny) * (y1 - y0) - 0.02, y0 + (e / ny) * (y1 - y0) + 0.02, -0.03, 0.015, W); if (j === 1) G.cerc("szAhsap", [[0.3, (y0 + y1) / 2], [0, y1 - 0.4], [-0.3, (y0 + y1) / 2], [0, y0 + 0.4]], [[-0.03, 0], [-0.03, 0.035], [0.03, 0.035], [0.03, 0]], W, true);
        // Saçak altı beyaz ahşap
        S.b("szAhsap").dort(F.V(a[0], y1, a[1]), F.V(b[0], y1, b[1]), F.V(EX[j + 1][0], 4.98, EX[j + 1][1]), F.V(EX[j][0], 4.98, EX[j][1]), UV, renk("#d9d8d0"));
      }
      for (const s of [-1, 1]) { F.kut(T, s * 0.95 - 0.12, s * 0.95 + 0.12, 2.12, 2.5, 0, 0.42, TSK); for (let q = 0; q < 7; q++) for (const [x, d] of [[2.32, 0], [2.02, 0.24]]) { if (d && q > 5) continue; const h = 1.2 + q * 0.56 + d, X = s * x, rr = 0.085; if (cep && d) continue; F.boru(T, oval(X, h, rr, rr, cep ? 8 : 14), 0.004, 0.022, TS, true, 4); F.disk(T, X, h, rr, rr, 0.005, [0, 0, 0.05, 0.05], kar(TS, 0.48), 12); F.disk(T, X, h, rr * 0.45, rr * 0.45, 0.02, [0, 0, 0.05, 0.05], kar(TS, 0.85), 8); } F.kut(T, s > 0 ? 1.85 : -KH, s > 0 ? KH : -1.85, 5.2, 5.75, -0.7, 0.0, TS); for (let q = 0; q < 4; q++) { const x = s * (2.46 - q * 0.19); F.kut(T, x - 0.055, x + 0.055, 5.35 - q * 0.05, 6.15 - (q % 2) * 0.1, -0.12, 0.1, TSK); } }
      for (const e of EX) dis.push(F.at(...e));
    });
    const m = dis.length, or = P(...KT), kd = [[1.03, 4.95], [1.03, 5.02], [0.72, 5.36], [0.36, 5.72], [0.02, 5.95]]; ag(S.b("kursun"), (i, j) => { const p = dis[i % m], [f, h] = kd[j]; return [or[0] + (p[0] - or[0]) * f, or[1] + (p[1] - or[1]) * f, Z + h]; }, m, 4, (i, j) => (j < 2 ? KURK : KUR), (i, j) => [i / 3, j / 2]); if (!cep) for (let i = 0; i < m; i++) { const p = dis[i], q = (j) => [or[0] + (p[0] - or[0]) * kd[j][0], or[1] + (p[1] - or[1]) * kd[j][0], Z + kd[j][1] + 0.01]; for (let j = 1; j < 4; j++) cubuk(S, "kursun", q(j), q(j + 1), 0.022, KUR, 4); }
    // Türbeye bağlayan alçak taş yapı
    const F = duz(S, P(W4 - 0.1, 3.9), P(KT[0] - KH + 0.05, 3.9), Z), pe = [{ ...say, x: -0.72, w: 0.8, y: 0.95, h: 1.2 }, { ...say, x: 0.72, w: 0.8, y: 0.95, h: 1.2 }]; F.duvar(T, -0.4, 2.62, pe, TS); F.silme(T, 2.55, [[0, 0], [0.06, 0.03], [0.08, 0.14], [0.14, 0.18], [0.14, 0.26], [0, 0.28]], TSK); for (const w of pe) { F.icYan(T, w, 0, -0.25, TSK); F.dolgu("blCam", w, -0.24, renk("#59646a")); for (let i = 0; i <= 5; i++) cubuk(S, "szDemir", F.V(w.x - 0.4 + i * 0.16, 0.95, -0.08), F.V(w.x - 0.4 + i * 0.16, 2.15, -0.08), 0.012, YES, 4); for (let i = 0; i <= 5; i++) cubuk(S, "szDemir", F.V(w.x - 0.4, 0.95 + i * 0.24, -0.08), F.V(w.x + 0.4, 0.95 + i * 0.24, -0.08), 0.01, YES, 4); }
    const A = duz(S, P(KT[0] - KH, 0.9), P(W4 - 0.1, 0.9), Z); A.duvar(T, -0.4, 2.62, [], TS); S.b("kursun").duz(ccw([P(W4 - 0.2, 0.75), P(KT[0] - KH, 0.75), P(KT[0] - KH, 4.02), P(W4 - 0.2, 4.02)]), null, Z + 2.84, KUR); void c;
  }

  /* ================= Mermer çeşme ================= */
  function cesme() {
    const MR = kar(MR0, 0.88), MRK = kar(MRK0, 0.9);
    const M = "szMermer", d = 0.36, w = (h) => 0.86 - 0.05 * h, ac = (h) => (h < 1.36 ? 0.46 - 0.12 * (h / 1.36) : h < 1.8 ? 0.34 * Math.sqrt(Math.max(0, 1 - ((h - 1.36) / 0.44) ** 1.6)) : 0), H = [-0.3, 0, 0.4, 0.9, 1.3, 1.36, 1.46, 1.56, 1.66, 1.74, 1.8, 2.2, 2.66], F = [duz(S, P(CS[0] - 0.9, CS[1] + d), P(CS[0] + 0.9, CS[1] + d), Z), duz(S, P(CS[0] + 0.9, CS[1] - d), P(CS[0] - 0.9, CS[1] - d), Z)];
    F.forEach((f, on) => {
      const X = (h, s) => s * w(Math.max(0, h)), zz = (h) => -0.045 * Math.max(0, h); for (const s of [-1, 1]) { ag(S.b(M), (i, j) => { const h = H[j], a = s > 0 ? ac(h) : X(h, -1), b = s > 0 ? X(h, 1) : -ac(h); return f.V(i ? b : a, h, zz(h)); }, 1, H.length - 1, (i, j) => kar(MR, H[j] < 0.3 ? 0.8 : 1), (i, j) => [(i ? s * 0.8 : 0) / 1.4 + on * 0.4, H[j] / 1.4]); ag(S.b(M), (i, j) => { const h = H[j]; return f.V(s * ac(h), h, i ? -0.3 : zz(h)); }, 1, 9, kar(MR, 0.72), (i, j) => [i / 6, H[j] / 2]); f.kut(M, s * 0.86 - 0.1, s * 0.86 + 0.1, 1.22, 1.42, -0.42, 0.03, MRK); f.disk(M, s * 0.86, 1.32, 0.05, 0.05, 0.034, [0, 0, 0.05, 0.05], kar(MR, 0.55), 10);
        ag(S.b(M), (i, j) => { const h = H[j]; return f.V(X(h, s), h, i ? -d - 0.01 : zz(h)); }, 1, H.length - 1, MRK, (i, j) => [i / 4, H[j] / 1.4]); }
      // Niş: yivli yarım kubbe, basamaklı taş göbek, iki sıra dişli kemer
      f.ser(M, [-0.46, 0.46], () => -0.3, () => 1.82, -0.32, kar(MR, 0.55)); f.kabuk(M, 0, 1.3, 0.46, -0.24, MRK, { n: 7, a: 0.95, kab: 0.18 }); for (const [a, y, h, z] of [[0.3, 1.12, 0.2, -0.12], [0.24, 0.98, 0.16, -0.16], [0.17, 0.72, 0.28, -0.2], [0.1, 0.6, 0.14, -0.22]]) f.kut(M, -a, a, y, y + h, -0.32, z, MRK); f.kut(M, -0.34, 0.34, -0.3, 0.12, -0.32, 0.1, kar(MR, 0.6));
      const n = cep ? 15 : 27, kv = (k, z) => Array.from({ length: n }, (_, i) => { const t = (i / (n - 1)) * Math.PI; return [k * Math.cos(t), 1.36 + k * 1.05 * Math.sin(t), z]; }); f.cerc(M, kv(0.6, 0), [[-0.02, -0.02], [-0.015, 0.0], [0.0, 0.0], [0.005, -0.06]], MRK); if (!cep) for (const [k, a] of [[0.56, 0.016], [0.41, 0.014]]) kv(k, 0).forEach(([x, y]) => f.kut(M, x - a, x + a, y - a, y + a, -0.07, -0.045, kar(MR, 0.42)));
      // Boş kitabe panosu ve basamaklı çerçevesi; üstte defneli arma (yazısı silinmiş)
      f.ser(M, [-0.5, 0.5], () => 1.99, () => 2.19, -0.095, kar(MR, 0.86)); f.cerc(M, [[0.5, 1.99], [0.5, 2.19], [-0.5, 2.19], [-0.5, 1.99]], [[0, -0.095], [0.0, -0.06], [0.025, -0.06], [0.025, -0.08], [0.05, -0.08], [0.05, -0.06], [0.07, -0.09]], MR, true); for (const s of [-1, 1]) { f.kut(M, s * 0.6 - 0.02, s * 0.6 + 0.02, 1.99, 2.24, -0.1, -0.065, MRK); f.kut(M, s * 0.64 - 0.02, s * 0.64 + 0.02, 2.08, 2.24, -0.1, -0.065, MRK); }
      for (const s of [-1, 1]) for (let i = 0; i < (cep ? 7 : 13); i++) { const q = i / (cep ? 6 : 12), t = -1.62 + q * 1.95, x = 0.5 * Math.cos(t), y = 2.5 + 0.2 * Math.sin(t), yo = Math.atan2(0.2 * Math.cos(t), -0.5 * Math.sin(t)); for (const e of [-0.42, 0.42]) f.yaprak(M, s * x, y, s > 0 ? yo + e : Math.PI - yo - e, 0.15 - 0.04 * q, -0.1, kar(MR, 0.95), s); } f.cerc(M, oval(0, 2.45, 0.1, 0.1, 18), [[-0.1, -0.075], [-0.02, -0.07], [0, -0.05], [0.02, -0.1]], MR, true);
    });
    kasa(S, M, (a, b, h) => Q(CS[0] + a, CS[1] + b, h), -0.74, 0.74, -0.25, 0.25, 2.55, 2.68, MR); for (const s of [-1, 1]) { const c = P(CS[0] + s * 0.56, CS[1]); S.kutu(M, c, u, Z + 2.66, 0.36, 0.5, 0.05, MRK); S.torna(M, c, [[0.13, Z + 2.7], [0.13, Z + 2.8], [0.22, Z + 2.86], [0.23, Z + 2.9], [0.12, Z + 2.96], [0.1, Z + 3.0], [0.07, Z + 3.03], [0.05, Z + 3.09], [0.005, Z + 3.13]], cep ? 12 : 24, kar(MR, 0.8)); S.torna(M, c, [[0.2, Z + 2.66], [0.2, Z + 2.76]], 16, MRK); }
    // Bahçe yüzündeki yarım yuvarlak oymalı tekne
    { const c = P(CS[0], CS[1] - d), n = 16, q = (r, h) => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + (i / n) * Math.PI, a = [r * Math.cos(t), r * Math.sin(t)]; return [c[0] + u[0] * a[0] + v[0] * a[1], c[1] + u[1] * a[0] + v[1] * a[1], Z + h]; }), L = [q(0.42, 0.28), q(0.62, 0.42), q(0.66, 0.78), q(0.56, 0.78), q(0.45, 0.5), q(0.01, 0.46)]; ag(S.b(M), (i, j) => L[j][i], n, 5, (i, j) => kar(MR, j > 3 ? 0.6 : i % 2 ? 0.92 : 1), (i, j) => [i / 10, j / 5]); for (const s of [-1, 1]) S.kutu(M, P(CS[0] + s * 0.34, CS[1] - d - 0.25), u, Z - 0.2, 0.14, 0.2, 0.52, MRK); }
    kasa(S, "szTas", (a, b, h) => Q(CS[0] + a, CS[1] + b, h), -1.25, 1.25, -0.6, 0.95, -0.3, 0.06, TSK);
  }

  /* ================= Parmaklıklar ================= */
  function mizrak(r0, n0, r1, n1, { H = 1.75, dir = 2, aralik = 0.15 } = {}) {
    const L = Math.hypot(r1 - r0, n1 - n0), BE = renk("#dfe1dc"), at = (t, h) => Q(r0 + (r1 - r0) * t, n0 + (n1 - n0) * t, h), n = Math.round(L / (cep ? aralik * 1.6 : aralik)), X = "szDemir", d = [(r1 - r0) / L, (n1 - n0) / L]; for (const h of [0.5, H - 0.36, H - 0.14]) cubuk(S, X, at(0, h), at(1, h), 0.018, BE, 4);
    for (let i = 0; i <= n; i++) { const t = i / n; cubuk(S, X, at(t, 0.28), at(t, H), 0.013, BE, 4); const c = at(t, 0); S.torna(X, c, [[0.004, Z + H - 0.02], [0.028, Z + H + 0.03], [0.002, Z + H + 0.12]], 4, BE); if (!cep && i < n) { const m = (i + 0.5) / n, R = aralik * 0.36; for (let k = 0; k < 8; k++) { const q = (e) => [...P(r0 + d[0] * (m * L + R * Math.cos(e)), n0 + d[1] * (m * L + R * Math.cos(e))), Z + H - 0.25 + R * Math.sin(e)]; cubuk(S, X, q((k / 8) * P2), q(((k + 1) / 8) * P2), 0.007, BE, 3); } } }
    const F = duz(S, P(r0, n0), P(r1, n1), Z), m = Math.round(L / 0.3); F.ser(X, Array.from({ length: m * 2 + 1 }, (_, i) => -L / 2 + (i * L) / (m * 2)), () => 0.12, (x) => (Math.round((x + L / 2) / (L / (m * 2))) % 2 ? 0.52 : 0.26), 0.004, BE); for (let i = 0; i <= dir; i++) { const c = P(r0 + ((r1 - r0) * i) / dir, n0 + ((n1 - n0) * i) / dir), y = Z + H; S.kutu(X, c, u, Z - 0.1, 0.055, 0.055, H + 0.2, BE); const e = 0.13; for (const s of [-1, 1]) cubuk(S, X, [c[0] + d[0] * u[0] * s * e + d[1] * v[0] * s * e, c[1] + d[0] * u[1] * s * e + d[1] * v[1] * s * e, y + 0.06], [c[0], c[1], y + 0.26], 0.026, BE, 4); }
    kasa(S, "szTas", (a, b, h) => at(a / L, h).map((q, i) => (i < 2 ? q + (i ? -d[0] * u[0] - d[1] * v[0] : d[0] * u[1] + d[1] * v[1]) * b : q)), 0, L, -0.14, 0.14, -0.4, 0.14, TSK); hat(P(r0, n0), P(r1, n1));
  }
  // Dökme demir, babalı alçak parmaklık
  function dokum(r0, n0, r1, n1, k) { const L = Math.hypot(r1 - r0, n1 - n0), BE = renk("#e4e5e0"), F = duz(S, P(r0, n0), P(r1, n1), Z); F.ser("szCit", [-L / 2, L / 2], () => 0.2, () => 1.2, 0, B, (x, h) => [(x + L / 2) * Math.round(L) / L, h - 0.2]); for (let i = 0; i <= k; i++) { const c = P(r0 + ((r1 - r0) * i) / k, n0 + ((n1 - n0) * i) / k); S.kutu("szDemir", c, u, Z + 0.1, 0.17, 0.17, 0.28, BE); S.kutu("szDemir", c, u, Z + 0.38, 0.13, 0.13, 0.7, BE); S.kutu("szDemir", c, u, Z + 1.08, 0.18, 0.18, 0.08, BE); S.torna("szDemir", c, [[0.08, Z + 1.16], [0.05, Z + 1.2], [0.09, Z + 1.27], [0.06, Z + 1.35], [0.01, Z + 1.4]], 10, BE); } F.kut("szTas", -L / 2, L / 2, -0.4, 0.2, -0.14, 0.14, TSK); hat(P(r0, n0), P(r1, n1)); }
  function citler() {
    mizrak(-10.7, 4.2, -4.25, 4.2, { dir: 3 }); mizrak(-14, 4.2, -12.9, 4.2, { dir: 1 }); mizrak(12.7, 4.2, 20, 4.2, { dir: 3 }); dokum(-14, 1.0, -14, 4.2, 1); dokum(-14, -7.2, -14, -1.0, 2);
    // Çeşmenin iki yanındaki kıvrımlı demirler
    for (const s of [-1, 1]) { const F = duz(S, P(CS[0] + s * 1.05 - 0.3, CS[1]), P(CS[0] + s * 1.05 + 0.3, CS[1]), Z), BE = renk("#dfe1dc"); for (const [y, k] of [[1.15, 1], [0.55, -1]]) { F.kiv("szDemir", [...sarmal(-0.1, y + 0.1 * k, 0.13, k > 0 ? 0 : 6.28, k > 0 ? 5 : 1.28, 0.3, 12).reverse(), [0.02, y - 0.1 * k], [0.0, y - 0.28 * k]], 0, 0.016, BE, 4, 1); F.kiv("szDemir", [...sarmal(0.12, y + 0.1 * k, 0.1, k > 0 ? 3.1 : 3.1, k > 0 ? -1.9 : 8, 0.3, 12).reverse(), [0.02, y - 0.16 * k]], 0, 0.014, BE, 4, 1); } F.boru("szDemir", [[-0.25, 0.25], [0.25, 0.25]], 0, 0.018, BE, false, 4); }
  }

  /* ================= Bahçe ================= */
  function bahce() {
    for (const s of [-1, 1]) kasa(S, "szMermer", (a, b, h) => Q(a, b, h), -13.9, -6.0, s > 0 ? 0.8 : -0.94, s > 0 ? 0.94 : -0.8, -0.2, 0.13, MRK); kasa(S, "szMermer", (a, b, h) => Q(a, b, h), -4.9, -W4, -1.1, 1.1, -0.2, 0.06, MRK);
    // Gül fidanları: dal, yaprak, birkaç çiçek
    const Y = S.b("szYaprak"), r = S.r.bind(S), gul = (a, b, H, R, n) => { const c = P(a, b); for (let k = 0; k < 4; k++) { const t = r() * P2, e = [c[0] + Math.cos(t) * R * 0.7, c[1] + Math.sin(t) * R * 0.7, Z + H * (0.6 + r() * 0.35)]; cubuk(S, "szAhsap", [...c, Z], e, 0.012, renk("#4d4a2e"), 3); } for (let i = 0; i < n; i++) { const t = r() * P2, q = Math.sqrt(r()) * R, h = Z + H * (0.25 + 0.75 * r()) * (1 - (0.3 * q) / R), p = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), h], f = r() < 0.05, L = f ? 0.05 : 0.055 + r() * 0.05, g = r() * P2, d = [Math.cos(g) * L, Math.sin(g) * L], z = (r() - 0.3) * L, cc = f ? renk(["#c2354a", "#e8b7b0", "#e9d9c0"][i % 3]) : kar(renk(r() < 0.5 ? "#4f7a35" : "#6c8f45"), 0.65 + r() * 0.5); Y.dort([p[0] - d[0], p[1] - d[1], h], [p[0] + d[1] * 0.6, p[1] - d[0] * 0.6, h + z], [p[0] + d[0], p[1] + d[1], h + z * 1.4], [p[0] - d[1] * 0.6, p[1] + d[0] * 0.6, h + z], UV, cc); } };
    const kn = cep ? 45 : 150; for (const [a, b, H, R] of [[-6.8, 1.9, 1.0, 0.5], [-8.6, 2.3, 1.3, 0.45], [-10.4, 1.8, 0.9, 0.5], [-12.4, 2.4, 1.2, 0.5], [-5.6, 3.1, 1.1, 0.5], [-7.2, -1.8, 1.2, 0.5], [-9, -2.4, 1.0, 0.55], [-10.8, -1.7, 1.5, 0.4], [-12.6, -2.6, 1.0, 0.5], [-8.2, -4.2, 1.1, 0.6], [-11.6, -3.9, 1.3, 0.5], [6, 2.0 - 3.4, 1.0, 0.5], [14.5, 2.2, 1.1, 0.6], [16.8, 2.6, 0.9, 0.5]]) gul(a, b, H, R, kn);
    // Bahçe fenerleri
    for (const [a, b] of [[-6.9, 1.25], [-15.0, -5.6]]) { const c = P(a, b), D = renk("#1b1f1e"); S.torna("szDemir", c, [[0.09, Z], [0.09, Z + 0.12], [0.05, Z + 0.2], [0.035, Z + 0.9], [0.05, Z + 0.95], [0.028, Z + 1.0], [0.025, Z + 2.3], [0.06, Z + 2.34]], 10, D); S.torna("szAhsap", c, [[0.06, Z + 2.36], [0.11, Z + 2.62]], 6, renk("#e9ead9")); S.torna("szDemir", c, [[0.19, Z + 2.6], [0.17, Z + 2.66], [0.07, Z + 2.76], [0.03, Z + 2.8], [0.01, Z + 2.88]], 10, D); }
  }

  /* ================= Ertuğrul Tekkesi ================= */
  function tekke() {
    const n = TEK.length, H = 10.9, w = TEK.map((q) => P(...q)), kose = [];
    for (let i = 0; i < n; i++) {
      // Dünya düzleminde saat yönünün tersine dolaş
      const a = o.tek[i], b = o.tek[(i + 1) % n], F = duz(S, a, b, Z), l = F.l / 2, [ra, na] = o.ab(...a), [rb, nb] = o.ab(...b), arka = (na + nb) / 2 < -18, yan = Math.abs(ra - rb) < 0.4; F.ds = i * 2.3; void yan;
      const k = Math.max(1, Math.round(F.l / 2.45) - ((Math.round(F.l / 2.45) + 1) % 2)), p = (F.l - 0.6) / k, xs = Array.from({ length: k }, (_, j) => -F.l / 2 + 0.3 + (j + 0.5) * p), pen = xs.filter((_, j) => k < 4 ? j === (k >> 1) : j % 2 === 0), L = "szLambri", ss = !arka || F.l < 8;
      const alt = pen.map((x) => ({ ...say, x, w: 1.14, y: 4.55, h: 2.05 })), ust = pen.map((x) => ({ x, w: 1.2, y: 7.75, h: 2.35, dik: 0.6, p: 2 })), kuc = na > -8 || nb > -8 ? pen.filter((_, j) => k > 4 || j === 0).map((x) => ({ ...say, x: x + (k < 4 ? 0.7 : 0), w: 0.55, y: 2.1, h: 0.8 })) : [];
      if (F.l < 1.6) { F.duvar(L, -0.5, 3.7, [], KR); F.duvar(L, 3.7, H, [], ADA); } else { F.duvar(L, -0.5, 3.7, kuc, KR); F.duvar(L, 3.7, 7.3, alt, ADA); F.duvar(L, 7.3, H, ust, ADA); }
      if (F.l > 1.6) {
        for (const q of kuc) { F.icYan("szAhsap", q, 0, -0.2, KRE); F.dolgu("blCam", q, -0.19, renk("#4b5458")); F.cerc("szAhsap", cevre(q, 4), [[0, 0.01], [0, 0.05], [0.08, 0.05], [0.08, 0]], KRE); }
        for (const q of alt) { F.icYan("szAhsap", q, 0, -0.16, KAH); F.dolgu("blCam", q, -0.15, renk("#66777c")); for (const s of [-0.5, 0, 0.5]) F.kut("szAhsap", q.x + s * 1.06 - 0.045, q.x + s * 1.06 + 0.045, q.y, q.y + q.h, -0.15, -0.06, KAH); for (const h of [0, 0.62, 1]) F.kut("szAhsap", q.x - 0.57, q.x + 0.57, q.y + h * (q.h - 0.08), q.y + h * (q.h - 0.08) + 0.08, -0.15, -0.07, KAH); F.cerc("szAhsap", [[q.x + 0.57, q.y], [q.x + 0.57, q.y + q.h], [q.x - 0.57, q.y + q.h], [q.x - 0.57, q.y]], [[0, 0], [0, 0.05], [0.13, 0.05], [0.13, 0]], YE, true); }
        for (const q of ust) { F.dolgu("szPancur", q, -0.05, B, [0, 0, 1, 1]); F.icYan("szAhsap", q, 0, -0.06, KAH); F.kut("szAhsap", q.x - 0.03, q.x + 0.03, q.y, q.y + q.h, -0.05, 0, KAH); F.cerc("szAhsap", cevre(q, cep ? 8 : 14), [[0, 0], [0, 0.05], [0.13, 0.06], [0.15, 0]], YE); F.kut("szAhsap", q.x - 0.72, q.x + 0.72, q.y - 0.14, q.y, 0, 0.12, YEK); }
        // Pencere aralarında kör kemerli panolar
        for (const x of xs) if (!pen.includes(x) && ss) { const q = { x, w: Math.min(1.45, p - 0.7), y: 7.75, h: 2.1, dik: Math.min(1.45, p - 0.7) / 2, p: 2 }; F.cerc("szAhsap", cevre(q, cep ? 8 : 14), [[0, 0], [0, 0.05], [0.13, 0.06], [0.15, 0]], YE); F.cerc("szAhsap", [[x + q.w / 2, 4.3], [x + q.w / 2, 6.8], [x - q.w / 2, 6.8], [x - q.w / 2, 4.3]], [[0, 0], [0, 0.04], [0.1, 0.05], [0.12, 0]], YE, true); }
        for (let j = 0; j <= k; j++) { const x = -F.l / 2 + 0.3 + j * p; if (j && j < k && !ss) continue; F.kut("szAhsap", x - 0.15, x + 0.15, 3.95, 7.1, 0, 0.07, YE); F.kut("szAhsap", x - 0.15, x + 0.15, 7.6, 10.3, 0, 0.07, YE); }
      }
      for (const [y, pr, r] of [[3.55, [[0, 0], [0.09, 0.02], [0.1, 0.36], [0.03, 0.42], [0, 0.42]], YE], [7.05, [[0, 0], [0.08, 0.02], [0.1, 0.22], [0.16, 0.26], [0.16, 0.34], [0.05, 0.38], [0.05, 0.56], [0, 0.6]], YE], [10.2, [[0, 0], [0.08, 0.02], [0.08, 0.34], [0.3, 0.42], [0.34, 0.5], [0.46, 0.56], [0.48, 0.74], [0.1, 0.86], [0.1, 1.28], [0.16, 1.32], [0.16, 1.42], [-0.3, 1.44]], YEK]]) F.silme("szAhsap", y, pr, (r2, j) => kar(r, 0.8 + (0.25 * j) / pr.length), { uc: 0 });
      { const nd = Math.round(F.l / (cep ? 0.62 : 0.31)); for (let j = 0; j < nd; j++) { const x = -l + ((j + 0.5) * F.l) / nd; F.kut("szAhsap", x - 0.07, x + 0.07, 10.36, 10.58, 0.08, 0.26, YE); } }
      // Korkuluk duvarında yarım yuvarlak tepelikler
      if (F.l > 4) for (const x of F.l > 7 ? xs.filter((_, j) => j % 2 === 0) : [0]) { const m = 12, R = 0.72; F.ser("szAhsap", Array.from({ length: m + 1 }, (_, j) => x - R * Math.cos((j / m) * Math.PI)), () => 11.55, (q) => 11.6 + 0.62 * Math.sqrt(Math.max(0, R * R - (q - x) ** 2)), 0.12, YE); F.boru("szAhsap", Array.from({ length: m + 1 }, (_, j) => [x + R * Math.cos((j / m) * Math.PI), 11.6 + 0.62 * R * Math.sin((j / m) * Math.PI)]), 0.12, 0.06, YEK, false, 4); }
      kose.push(a);
    }
    S.b("kursun").duz(o.tek, null, Z + 11.2, KURK); for (const [r0, r1, n0, n1] of [[-7.5, 14.6, -19.1, -7.4], [-12.5, -7.2, -22.7, -4.5], [14.3, 19.5, -22.4, -4.5]]) S.kirma({ m: P((r0 + r1) / 2, (n0 + n1) / 2), u: r1 - r0 > n1 - n0 ? u : v, L: Math.max(r1 - r0, n1 - n0) - 0.8, W: Math.min(r1 - r0, n1 - n0) - 0.8 }, Z + 11.15, { tasma: 0, egim: 0.3, ad: "kiremit", alt: false, baca: false }); void w; void kose;
  }

  /* ================= Minare: kare kaide, sekizgen gövde, konsollu şerefe, soğan tepe ================= */
  function minare() {
    const c = P(...MI), f = Math.atan2(u[1], u[0]), M = "szMinare", K = renk("#d6ccb4"), KK = renk("#beb39a"), sk = (r, h, r2, h2, col = K) => { const a = cokgen(8, r, f), b = cokgen(8, r2, f), Y = S.b(M); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; Y.dort([c[0] + a[i][0], c[1] + a[i][1], Z + h], [c[0] + a[j][0], c[1] + a[j][1], Z + h], [c[0] + b[j][0], c[1] + b[j][1], Z + h2], [c[0] + b[i][0], c[1] + b[i][1], Z + h2], [i / 4, h / 4, (i + 1) / 4, h / 4, (i + 1) / 4, h2 / 4, i / 4, h2 / 4], col); } };
    S.kutu(M, c, u, Z - 0.3, 2.5, 2.5, 5.0, K); S.kutu(M, c, u, Z + 4.7, 2.7, 2.7, 0.25, KK); sk(1.24, 4.95, 0.98, 5.7); sk(0.98, 5.7, 0.86, 12.0); for (const h of [6.0, 11.7]) { sk(1.04, h, 1.04, h + 0.12, KK); sk(1.04, h + 0.12, 0.9, h + 0.16, KK); }
    S.torna(M, c, [[0.88, Z + 11.9], [0.95, Z + 12.05], [0.92, Z + 12.3], [1.12, Z + 12.55], [1.1, Z + 12.7], [1.36, Z + 12.95], [1.42, Z + 13.1], [1.42, Z + 13.2], [0.6, Z + 13.22]], cep ? 16 : 32, K); const nk = 16; for (let i = 0; i < nk; i++) { const t = f + (i / nk) * P2, d = [Math.cos(t), Math.sin(t)], z = (r, h) => [c[0] + d[0] * r, c[1] + d[1] * r, Z + h]; cubuk(S, M, z(0.98, 12.15), z(1.34, 12.9), 0.075, KK, 5); S.torna(M, z(1.34, 0).slice(0, 2), [[0.05, Z + 13.2], [0.07, Z + 13.4], [0.035, Z + 13.6], [0.06, Z + 13.9]], 7, K); } for (const [h, q] of [[13.2, 0.09], [13.9, 0.1]]) S.torna(M, c, [[1.25, Z + h], [1.43, Z + h], [1.45, Z + h + q], [1.25, Z + h + q]], cep ? 16 : 32, KK);
    sk(0.74, 13.2, 0.7, 16.0); S.torna(M, c, [[0.7, Z + 15.9], [0.92, Z + 16.05], [0.95, Z + 16.2], [0.72, Z + 16.35], [0.86, Z + 16.7], [0.9, Z + 17.1], [0.74, Z + 17.55], [0.5, Z + 17.9], [0.56, Z + 18.0], [0.42, Z + 18.3], [0.22, Z + 18.7], [0.14, Z + 19.0], [0.1, Z + 19.1]], cep ? 16 : 32, kar(K, 0.94)); for (let i = 0; i < 8; i++) { const t = f + (i / 8) * P2, d = [Math.cos(t), Math.sin(t)]; cubuk(S, M, [c[0] + d[0] * 0.86, c[1] + d[1] * 0.86, Z + 16.6], [c[0] + d[0] * 0.8, c[1] + d[1] * 0.8, Z + 17.4], 0.07, KK, 5); }
    S.torna("blAltin", c, [[0.1, 19.05], [0.2, 19.2], [0.08, 19.4], [0.15, 19.6], [0.06, 19.8], [0.1, 19.95], [0.03, 20.1], [0.015, 20.7]].map(([a, h]) => [a, Z + h]), 14);
    o.dolu.push(ccw([[-1.25, -1.25], [1.25, -1.25], [1.25, 1.25], [-1.25, 1.25]].map(([a, b]) => P(MI[0] + a, MI[1] + b))));
  }

  /* ================= Taş set ve merdiven ================= */
  function set() {
    const T = "blTas", RK = renk("#a89c8c"), F = [duz(S, P(-16.2, -6.9), P(-12.4, -6.9), Z), duz(S, P(-34, -6.9), P(-19.1, -6.9), Z), duz(S, P(-20.1, -6.9), P(-20.1, 2.2), Z)]; F.forEach((f, i) => { const h = i ? 3.2 : SET; f.duvar(T, -0.4, h, [], RK); f.kut("szMermer", -f.l / 2, f.l / 2, h, h + 0.1, -0.45, 0.06, MRK); }); { const f = duz(S, P(-20.6, 2.2), P(-20.6, -6.9), Z); f.duvar(T, -0.4, 3.2, [], RK); const e = duz(S, P(-20.6, 2.2), P(-20.1, 2.2), Z); e.duvar(T, -0.4, 3.2, [], RK); } hat(P(-20.3, -6.9), P(-20.3, 2.2));
    S.b("szTas").duz(ccw([P(-34, -30), P(-12.4, -30), P(-12.4, -6.9), P(-34, -6.9)]), null, Z + SET, renk("#b9b2a4"));
    const n = 16, r0 = -19.1, r1 = -16.2; for (let i = 0; i < n; i++) kasa(S, "szMermer", (a, b, h) => Q(a, b, h), r0, r1, -6.95, -2.6 - i * 0.272, (i * SET) / n - 0.05, ((i + 1) * SET) / n, i % 2 ? MR : MRK);
    for (const r of [r0 + 0.08, r1 - 0.08]) { const A = [r, -2.6, 0], Bn = [r, -6.95, SET], m = cep ? 8 : 16, BE = renk("#e4e5e0"), z = (t, h) => Q(r, A[1] + (Bn[1] - A[1]) * t, Bn[2] * t + h); for (const h of [0.95, 0.55]) cubuk(S, "szDemir", z(0, h + 0.1), z(1, h), 0.024, BE, 5); for (let i = 0; i <= m; i += i % 4 ? 1 : 1) cubuk(S, "szDemir", z(i / m, 0), z(i / m, 0.98), i % 4 ? 0.011 : 0.024, BE, 4); }
    { const BE = renk("#e4e5e0"); for (const [a, b] of [[-16.2, -15.4], [-34, -20.5]]) { const m = Math.max(2, Math.round((b - a) / (cep ? 0.6 : 0.3))); for (const h of [0.55, 0.95]) cubuk(S, "szDemir", Q(a, -7.05, SET + h), Q(b, -7.05, SET + h), 0.02, BE, 4); for (let i = 0; i <= m; i++) cubuk(S, "szDemir", Q(a + ((b - a) * i) / m, -7.05, SET), Q(a + ((b - a) * i) / m, -7.05, SET + 0.95), i % 5 ? 0.01 : 0.022, BE, 4); } }
  }
}
