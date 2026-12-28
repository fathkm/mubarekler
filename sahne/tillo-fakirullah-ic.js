// İSMÂİL FAKÎRULLAH TÜRBESİ'nin içi: sekizgen türbe, koridor, kapı bölümü ve Salih Bey odası.
// Dayanak: Dosseman'ın Commons'taki iç fotoğrafları (2010, CC BY-SA 4.0). Odaların birbirine bağlanışı üç fotoğraftan çıkarıldı; kapı bölümünün doğu duvarı tahmindir.
import { renk, B, icinde, ofset, uz } from "./yapi.js";
import { yuz, icKubbe, sekilN, dortN } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kemN, basN, sahide, T_, kar } from "./tillo-doku.js";
import { odaDuvar, icPencere, levhaP, cevizSanduka, tilloCanli } from "./tillo-ic.js";
import { OD, KAPI, sekP } from "./tillo-fakirullah.js";

const PI = Math.PI, AK = renk("#dde8f0"), YS = renk("#c6e3d4"), CV = renk("#594230"), CK = renk("#3f2c1d"), TS = renk("#b3a797"), KIR = renk("#7d2c3c"), YH = renk("#4f8a68");

export function fkIc(S, o) {
  const { K, g, w, eng } = o, { ZS, ZK } = OD, tk = (p) => p.map((q) => K(...q)), P13 = (13 * PI) / 180, us = [Math.cos(P13), Math.sin(P13)], ns = [-us[1], us[0]], U = (d) => { const a = K(0, 0), b = K(...d); return [b[0] - a[0], b[1] - a[1]]; }, dS = U(us), Q = (s, q) => K(us[0] * s + ns[0] * q, us[1] * s + ns[1] * q);
  /* ---- Sekizgen ---- */
  {
    const D = sekP(3.2), del = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => { const y = (i + 1) % 8, t = (y * PI) / 4, c = [3.5 * Math.cos(t), 3.5 * Math.sin(t)]; if (y === 0) return [{ kenar: i, c, der: 0.02, n: (x) => dortN(x - 0.5, x + 0.5, ZS, 2.15) }]; return y % 2 ? [] : [{ kenar: i, c, der: 0.3, n: (x) => basN(x, 1.0, 0.92, 1.5, 0.16), arka: [0.92, 0.95, 1.38] }, { kenar: i, c, der: 0.4, n: (x) => kemN(x, 0.72, 4.62, 1.24) }]; });
    const F = odaDuvar(S, K, g, OD.sek, ZS, 6.7, { r: AK, del }); F.forEach((f, i) => { const y = (i + 1) % 8; if (y === 0 || y % 2) return; icPencere(S, f, 0, 0.92, 0.95, 1.38, -0.25, renk("#6e4a32")); f.dik("icGun", -0.36, 0.36, 4.62, 5.86, -0.36); });
    const G = odaDuvar(S, K, g, D, 6.7, 8.3, { r: AK, del: [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => i % 2).map((i) => { const t = (((i + 1) % 8) * PI) / 4; return { kenar: i, c: [3.2 * Math.cos(t), 3.2 * Math.sin(t)], der: 0.35, n: (x) => kemN(x, 0.67, 7.12, 0.86) }; }) }); G.forEach((f, i) => i % 2 && f.dik("icGun", -0.34, 0.34, 7.1, 8, -0.24));
    S.b("icSiva").duz(tk(OD.sek), [tk(D)], g + 6.7, AK); const hal = Array.from({ length: 48 }, (_, i) => K(3.12 * Math.cos((i / 48) * 2 * PI), 3.12 * Math.sin((i / 48) * 2 * PI))); S.b("icSiva").duz(tk(D), [hal], g + 8.3, AK); icKubbe(S, "icSiva", K(0, 0), g + 8.3, 3.12, 1.9, AK);
    S.b("icLaminat").duz(tk(OD.sek), null, g + ZS, B, 2);
    // duvar dibi oyma kaplama ve ziyaretçi bölmesi
    const pano = (a, b, H, cift) => { const f = yuz(S, K(...a), K(...b), g + ZS), n = Math.max(1, Math.round(f.l / 0.62)), d = f.l / n; for (let i = 0; i < n; i++) { const x = -f.l / 2 + (i + 0.5) * d; for (const z of cift ? [0.028, -0.028] : [0.03]) f.dik("icPano", x - d / 2 + 0.05, x + d / 2 - 0.05, 0.14, H - 0.12, z); f.kutu("icCeviz", x - d / 2, 0, 0, 0.1, H, 0.085, CK); } f.kutu("icCeviz", f.l / 2, 0, 0, 0.1, H, 0.085, CK); for (const [y, h] of [[0, 0.14], [H - 0.12, 0.12]]) f.kutu("icCeviz", 0, y, 0, f.l, h, 0.075, CV); f.kutu("icCeviz", 0, H, 0, f.l + 0.06, 0.045, 0.13, CV); };
    const E = sekP(3.44); for (let i = 0; i < 8; i++) { const y = (i + 1) % 8, a = E[(i + 1) % 8], b = E[i]; if (y === 0) { for (const s of [0, 1]) { const p = s ? b : a, m = [E[i][0], s ? -0.56 : 0.56]; pano(s ? m : p, s ? p : m, 0.78); } continue; } pano(a, b, y === 2 || y === 4 || y === 6 ? 0.74 : 1.05); }
    const PR = [[-3.42, -2.1], [-2.5, -2.32], [1.35, -2.32], [2.55, -1.12], [2.55, 1.95], [2.95, 1.95]]; for (let i = 1; i < PR.length; i++) pano(PR[i - 1], PR[i], 1.18, 1);
    // beş sanduka: ortadaki en büyüğü İsmâil Fakîrullah Hazretleri'nin
    const y = g + ZS; cevizSanduka(S, Q(-1.25, 0.1), dS, y, { L: 2.6, W: 0.95, H: 1.12, ka: 0.4, kaide2: 0.2, lev: "icIF", tepe: 0.5 }); cevizSanduka(S, Q(-0.35, -1.42), dS, y, { L: 1.9, W: 0.66, H: 0.82, ka: 0.34 }); cevizSanduka(S, Q(1.28, -0.22), dS, y, { L: 1.9, W: 0.68, H: 0.82, ka: 0.34 }); cevizSanduka(S, Q(-1.15, 1.55), dS, y, { L: 1.9, W: 0.64, H: 0.8, ka: 0.34 }); cevizSanduka(S, Q(1.05, 1.0), dS, y, { L: 2.05, W: 0.74, H: 0.88, ka: 0.36, lev: "icIH" });
    // duvarda çerçeveli levhalar (yazıları okunamadı, bezeme)
    const G5 = F[5], L = F[6]; void G5; levhaP(L, "icTabloK", 0.75, 2.5, 0.75, 1.0); levhaP(L, "icTablo", 0.75, 2.05, 0.62, 0.38); levhaP(L, "icTabloK", -0.2, 2.35, 0.85, 1.15); levhaP(F[4], "icTablo", 0.2, 2.3, 0.9, 0.6);
    // tavandan sarkan sade lamba
    cubuk(S, "icMetal", w(0, 0, 10.1), w(0, 0, 4.9), 0.01, renk("#8f8f8c"), 5); S.torna("icAltin", K(0, 0), [[0.05, g + 4.9], [0.3, g + 4.78], [0.32, g + 4.74], [0.05, g + 4.72]], 20); for (let i = 0; i < 6; i++) { const t = i * 1.047, c = K(0.3 * Math.cos(t), 0.3 * Math.sin(t)); S.torna("icAlev", c, [[0.02, g + 4.74], [0.045, g + 4.8], [0.03, g + 4.87], [0.005, g + 4.9]], 8); }
  }
  /* ---- Koridor ---- */
  const kapiN = (h1) => (x) => dortN(x - 0.47, x + 0.47, h1, 2.15);
  {
    const p = OD.kor, ps = (a, i = 0) => ({ kenar: i, c: [a, -1.75], der: 0.4, n: (x) => dortN(x - 0.38, x + 0.38, 0.95, 1.72), arka: [0.74, 0.95, 0.76] }), H1 = 2.78, H2 = 3.72, KX = [13, -1.75];
    const F = odaDuvar(S, K, g, p, ZK, (i, f) => { const x = f.px([8.6, 0]), l = f.l / 2; return i === 3 ? H1 : i === 1 ? H2 : i === 0 ? [[l, H1], [x, H1], [x, H2], [-l, H2]] : [[l, H2], [x, H2], [x, H1], [-l, H1]]; }, { r: AK, del: [ps(4.95 + 0.25), ps(7.8), ps(10.4), { kenar: 0, c: KX, der: 1.3, n: (x) => kemN(x, 1.7, ZK, 2.75) }, { kenar: 3, c: [4.7, 0], der: 1.2, n: kapiN(ZS) }, { kenar: 0, c: [6.4, -1.75], der: 0.3, n: (x) => kemN(x, 0.62, 0.0, 1.75) }] }), G = F[0], W = F[3];
    for (const a of [5.2, 7.8, 10.4]) icPencere(S, G, G.px([a, 0]), 0.76, 0.95, 0.77, -0.36, renk("#6e4a32")); S.b("icSiva").dort(w(4.7, -1.75, H1), w(8.6, -1.75, H1), w(8.6, 2, H1), w(4.7, 2, H1), [0, 0, 1, 0, 1, 1, 0, 1], AK); { const f = yuz(S, K(8.6, -1.75), K(8.6, 2), g); f.yuzey("icSiva", sekilN(dortN(-f.l / 2, f.l / 2, H1, H2)), 0, 0.5, AK); }
    { const c = [11.1, 0.12], hl = Array.from({ length: 36 }, (_, i) => K(c[0] + 1.7 * Math.cos((i / 36) * 2 * PI), c[1] + 1.7 * Math.sin((i / 36) * 2 * PI))); S.b("icSiva").duz(tk([[8.6, -1.75], [14, -1.75], [14, 2], [8.6, 2]]), [hl], g + H2, AK); S.torna("icSiva", K(...c), [[1.7, g + H2], [1.7, g + 5.0]], 36, AK); icKubbe(S, "icSiva", K(...c), g + 5, 1.7, 0.92, AK); }
    S.b("icHali").duz(tk(p), null, g + ZK, KIR, 2); S.b("icHali").dort(w(3.5, -0.5, ZS + 0.005), w(4.7, -0.5, ZS + 0.005), w(4.7, 0.5, ZS + 0.005), w(3.5, 0.5, ZS + 0.005), [0, 0, 1, 0, 1, 1, 0, 1], KIR);
    // türbe kapısı: oymalı çerçeve, üstünde kör kemer ve levha; halı kaplı iki basamak
    for (const s of [-1, 1]) W.kutu("icCeviz", s * 0.53 - 0.12 + W.px([4.7, 0]) + 0.12, ZS, 0.03, 0.13, 2.06, 0.08, CV); W.kutu("icCeviz", W.px([4.7, 0]), 2.15, 0.03, 1.2, 0.13, 0.08, CV); W.serit("icSiva", kemN(W.px([4.7, 0]), 1.7, ZK, 2.95), 0.07, 0.03, { r: kar(AK, 0.92) }); levhaP(W, "icAnla", W.px([4.7, 0]), 2.36, 0.7, 0.33, 0.03); levhaP(W, "icTablo", W.px([4.7, -1.2]), 2.05, 0.7, 0.34, 0.03);
    S.kutu("icHali", K(4.93, 0), o.u, g + ZK, 0.46, 1.35, ZS - ZK, KIR); S.kutu("icHali", K(5.32, 0), o.u, g + ZK, 0.36, 1.35, (ZS - ZK) / 2, KIR);
    // mihrap: sığ niş, silmeli çerçeve, ince sütunceler
    { const x = G.px([6.4, 0]), M = kar(AK, 0.95); G.dik("icSiva", x - 0.31, x + 0.31, 0, 1.75, -0.29, [0, 0, 1, 1], kar(AK, 0.9)); for (const [d, z] of [[0.62, 0.04], [0.5, 0.07]]) G.serit("icSiva", dortN(x - d, x + d, ZK, 2.66), 0.07, z, { r: M }); G.serit("icSiva", kemN(x, 0.86, -0.02, 1.95), 0.06, 0.05, { r: M }); for (const s of [-1, 1]) { const c = G.at(x + s * 0.4, 0.06); S.torna("icSiva", c, [[0.055, g], [0.055, g + 0.08], [0.032, g + 0.12], [0.032, g + 1.1], [0.055, g + 1.16], [0.06, g + 1.24]], 12, M); } G.kutu("icSiva", x, 2.08, 0.03, 0.96, 0.05, 0.07, M); levhaP(G, "icTablo", x, 2.24, 0.4, 0.32, 0.03); }
    levhaP(F[2], "icTabloK", F[2].px([5.5, 2]), 1.7, 0.7, 0.95, 0.03); levhaP(F[2], "icTablo", F[2].px([6.6, 2]), 1.75, 0.8, 0.5, 0.03); levhaP(F[2], "icTablo", F[2].px([9.6, 2]), 1.75, 0.9, 0.55, 0.03);
    // eski mezarlar
    const yz = g + ZK, tas = (a, b, d, H, tip, W2 = 0.42, eg = 0, ad = "icSah") => sahide(S, K(a, b), U(d), yz, { H, W: W2, tip, eg, ad, duz: "icDuz", r: TS }), mez = (a0, a1, b, W2, h) => { S.kutu("icDuz", K((a0 + a1) / 2, b), o.u, yz, a1 - a0, W2, h, TS); S.kutu("icSah", K((a0 + a1) / 2, b), o.u, yz + h, a1 - a0 - 0.1, W2 - 0.12, 0.02, TS); eng.push([a0 - 0.1, a1 + 0.1, b - W2 / 2, b + W2 / 2]); }, lev = (ad, a, b, d, y) => { const c = K(a, b), e = U(d), t = [-e[1], e[0]], f = yuz(S, [c[0] + t[0] * 0.24, c[1] + t[1] * 0.24], [c[0] - t[0] * 0.24, c[1] - t[1] * 0.24], g + ZK); const m = f.n[0] * e[0] + f.n[1] * e[1] > 0 ? f : yuz(S, [c[0] - t[0] * 0.24, c[1] - t[1] * 0.24], [c[0] + t[0] * 0.24, c[1] + t[1] * 0.24], g + ZK); m.kutu("icCeviz", 0, y, 0, 0.5, 0.15, 0.02, renk("#17402f")); m.dik(ad, -0.24, 0.24, y + 0.01, y + 0.14, 0.013); };
    mez(7.3, 8.9, -1.22, 0.5, 0.3); tas(7.3, -1.22, [1, 0], 1.15, 1, 0.5); tas(8.9, -1.22, [1, 0], 1.1, 2, 0.5); lev("icY1", 8.1, -0.95, [0.5, 0.86], 0.36);
    mez(9.3, 11.2, -0.72, 0.46, 0.2); tas(9.3, -0.72, [1, 0], 1.2, 1, 0.48); tas(11.2, -0.72, [1, 0], 1.0, 2, 0.48);
    S.kutu("icDuz", K(5.15, -1.3), o.u, yz, 0.75, 0.75, 0.24, TS); tas(4.98, -1.45, [1, 0], 0.85, 1, 0.34, 0.05); tas(4.98, -1.08, [1, 0], 0.8, 2, 0.34, -0.06); eng.push([4.7, 5.6, -1.75, -0.92]); lev("icL0", 5.4, -1.15, [1, 0], 0.3);
    S.kutu("icDuz", K(5.6, 1.5), o.u, yz, 1.4, 0.75, 0.24, TS); tas(5.3, 1.6, [1, 0], 1.0, 1, 0.42, -0.1); tas(6.1, 1.35, [1, 0], 1.05, 1, 0.44, 0.12); lev("icY2", 5.35, 1.35, [1, -0.2], 1.0); tas(7.0, 1.55, [1, -0.2], 0.85, 1, 0.62); lev("icY3", 7.1, 1.4, [1, -0.2], 0.08); eng.push([4.8, 7.25, 1.05, 2]);
    // kemerin önündeki basamaklı çift mezar
    S.kutu("icDuz", K(13, -1.42), o.u, yz, 2.0, 1.1, 0.2, TS); S.kutu("icDuz", K(13, -2.1), o.u, yz, 1.66, 1.2, 0.34, kar(TS, 0.96)); for (const [a, b, H, t] of [[12.02, -1.1, 1.2, 1], [13.95, -1.1, 1.15, 2], [12.24, -2.35, 1.2, 1], [13.76, -2.35, 1.15, 2]]) tas(a, b, [a < 13 ? 1 : -1, 0], H, t, 0.36);
  }
  /* ---- Kapı bölümü ve Salih Bey odası ---- */
  {
    const p = OD.gir, H = 2.62, KS = [13.1, -5.85], F = odaDuvar(S, K, g, p, ZK, H, { r: AK, del: [{ kenar: 0, c: KS, der: 0.45, n: (x) => dortN(x - 0.42, x + 0.42, ZK, 1.8) }, { kenar: 2, c: [13, -3.05], der: 0.02, n: (x) => kemN(x, 1.7, ZK, 2.75) }, { kenar: 3, c: [12.12, KAPI.gb], der: 0.5, n: (x) => basN(x, 0.96, ZK, 2.05, 0.12) }] });
    S.b("icSiva").duz(tk(p), null, g + H, AK); S.b("icHali").duz(tk(p), null, g + ZK, renk("#2f6a50"), 2); S.b("icHali").dort(w(11.5, KAPI.gb - 0.48, ZK), w(12.12, KAPI.gb - 0.48, ZK), w(12.12, KAPI.gb + 0.48, ZK), w(11.5, KAPI.gb + 0.48, ZK), [0, 0, 1, 0, 1, 1, 0, 1], renk("#8f8a80"));
    const ce = (f, x, W, y1) => { for (const s of [-1, 1]) f.kutu("icCeviz", x + s * (W / 2 + 0.04), ZK, 0.02, 0.1, y1 - ZK, 0.07, CK); f.kutu("icCeviz", x, y1, 0.02, W + 0.18, 0.1, 0.07, CK); }; ce(F[0], F[0].px(KS), 0.84, 1.8); F[0].serit("icSiva", dortN(F[0].px(KS) - 0.66, F[0].px(KS) + 0.66, ZK, 2.1), 0.05, 0.02, { r: kar(AK, 0.92) });
    { const x = F[1].px([14.5, -4.7]); ce(F[1], x, 0.84, 1.75); F[1].kutu("icCeviz", x, ZK, 0.01, 0.84, 2.05, 0.05, CK); for (const y of [0, 1]) F[1].kutu("icCeviz", x, ZK + 0.14 + y * 0.98, 0.04, 0.6, 0.82, 0.02, CV); }
    // dolap ve üstündeki yeşil levha
    S.kutu("icMetal", K(12.4, -3.42), o.u, g + ZK, 0.5, 0.62, 1.45, renk("#8d9494")); S.kutu("icCeviz", K(12.4, -3.42), o.u, g + ZK + 1.45, 0.54, 0.66, 0.04, CV); eng.push([12.12, 12.6, -3.75, -3.05]); { const f = yuz(S, K(12.16, -3.2), K(12.66, -3.2), g); void f; const h = yuz(S, K(12.66, -3.12), K(12.16, -3.12), g); h.kutu("icCeviz", 0, 1.24, 0, 0.62, 0.2, 0.02, renk("#17402f")); h.dik("icY4", -0.3, 0.3, 1.25, 1.43, 0.013); }
    const q = OD.sal, G = odaDuvar(S, K, g, q, ZK, 2.62, { r: YS, del: [{ kenar: 2, c: [13.1, -6.3], der: 0.02, n: (x) => dortN(x - 0.42, x + 0.42, ZK, 1.8) }, { kenar: 0, c: [14.4, -9.65], der: 0.2, n: (x) => basN(x, 0.86, 0.92, 0.95, 0.14), arka: [0.8, 0.95, 0.8] }, { kenar: 3, c: [12.5, -7.6], der: 0.4, n: (x) => basN(x, 0.8, 0.92, 0.95, 0.14), arka: [0.72, 0.95, 0.8] }] }); icPencere(S, G[0], G[0].px([14.4, 0]), 0.8, 0.95, 0.82, -0.14, renk("#6e4a32")); icPencere(S, G[3], G[3].px([12.5, -7.6]), 0.72, 0.95, 0.82, -0.36, renk("#6e4a32"));
    const c = [14.5, -7.75], hl = Array.from({ length: 36 }, (_, i) => K(c[0] + 1.4 * Math.cos((i / 36) * 2 * PI), c[1] + 1.4 * Math.sin((i / 36) * 2 * PI))); S.b("icSiva").duz(tk(q), [hl], g + 2.62, YS); icKubbe(S, "icSiva", K(...c), g + 2.62, 1.4, 0.95, YS); S.b("icHali").duz(tk(q), null, g + ZK, YH, 2);
    cevizSanduka(S, K(14.9, -8.55), U([Math.cos(P13), Math.sin(P13)]), g + ZK + 0.06, { L: 2.1, W: 0.72, H: 0.95, ka: 0.38, lev: "icSB", sol: 1 }); { const m = K(14.9, -8.55), d = U(us); S.kutu("icCeviz", m, d, g + ZK, 2.75, 1.3, 0.06, CV); } eng.push([13.5, 16.3, -9.3, -7.75]); sahide(S, K(13.0, -9.3), U([0.35, 1]), g + ZK, { H: 1.75, W: 0.5, tip: 0, ad: "icSah", duz: "icDuz", r: renk("#d6cdb4") }); sahide(S, K(15.4, -9.5), U([0, 1]), g + ZK, { H: 1.2, W: 0.32, tip: 1, ad: "icSah", duz: "icDuz", r: TS });
  }
}
export function fkCanli(o, S, K, sahne) {
  const ic = [ofset(OD.sek, 0.1), OD.kor, OD.gir, OD.sal, [[3.3, -0.5], [4.9, -0.5], [4.9, 0.5], [3.3, 0.5]], [[12.1, -3.2], [13.9, -3.2], [13.9, -1.6], [12.1, -1.6]], [[11.6, -5.1], [12.3, -5.1], [12.3, -4.1], [11.6, -4.1]], [[12.6, -6.4], [13.6, -6.4], [13.6, -5.7], [12.6, -5.7]]];
  return tilloCanli(o, K, sahne, { menzil: 10.4, ort: [2.2, -2.6, 2.4], icerde: (a, b, h) => ic.some((p, i) => icinde(p, a, b) && (i ? h < 4.8 : h < 10.2)), L: [{ p: [0.2, 0, 4.6], g: 20, golge: 1, r: "#f4f7ff", m: 14 }, { p: [1.2, -2.4, 3.4], g: 7, m: 9, r: "#f3f6ff" }, { p: [9.2, 0.6, 2.5], g: 8, m: 9, r: "#f8f8ff" }, { p: [13.6, -5, 2.2], g: 3.5, m: 5, r: "#fff8ee" }, { p: [14, -7.4, 2.7], g: 5, m: 6, r: "#f6fbff" }] });
}
