// TÜRBE KALIBI: gerçek sınır ve fotoğraftan okunan özelliklerle (t.y) türbeyi dışı ve içiyle kurar.
// y: { tip: kubbe | cati | acik | cephe | baldaken, p: sınır [[x,y]] (türbe noktasına göre metre), H, mal, r, pen, kas, rev, cevre, sac, cat, on, kay, ic }
// pen: { t: duz|yuvarlak|basik|sivri, n, w, ust: sivri|yuvarlak|0, tek: tek sıra yüksek pencere }   ic: { du: cini|kalem|siva, s: [[ad, e|k|c]], seb }
// kay: "foto" (fotoğrafa göre) | "harita" (yalnız sınırı gerçek) | "yok" (biçimi doğrulanmadı)
import { renk, B, uz, alan, ccw, orta, kutuP, temel, cepheYap, direkHat, bahce, lahit, ofset, icinde, cokgenP } from "./yapi.js";
import { kIcMalzeme, odaYap, odaCanli } from "./kalip-ic.js";

const KAL = 0.62; let KIBLE = [0.485, -0.875], AYAK = [0.875, 0.485]; // baş batıda, ayak doğuda; yüz kıbleye döner
function kibleKur([lo, la]) { const R = Math.PI / 180, x = (39.8262 - lo) * R, f = la * R, h = 21.4225 * R, a = Math.atan2(Math.sin(x), Math.cos(f) * Math.tan(h) - Math.sin(f) * Math.cos(x)); KIBLE = [Math.sin(a), Math.cos(a)]; AYAK = [-KIBLE[1], KIBLE[0]]; }
const MAL = { kesme: ["kesme", "#e6dcc6"], mermer: ["mermer", "#ece8df"], almasik: ["almasik", "#ddcdbb"], siva: ["siva", "#eee3cd"], moloz: ["moloz", "#cfc0a6"], lambri: ["lambri", "#8a5a3c"], tugla: ["tugla", "#c99a80"] };

function ozellik(p) {
  const m = orta(p), n = p.length; let ap = 1e9; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], l = uz(a, b) || 1; ap = Math.min(ap, Math.abs((b[0] - a[0]) * (a[1] - m[1]) - (a[0] - m[0]) * (b[1] - a[1])) / l); }
  let k = null; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], l = uz(a, b); if (l < 0.3) continue; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], X = p.map((q) => q[0] * u[0] + q[1] * u[1]), Y = p.map((q) => -q[0] * u[1] + q[1] * u[0]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), A = (x1 - x0) * (y1 - y0); if (!k || A < k.A - 0.01) { const x = (x0 + x1) / 2, y = (y0 + y1) / 2; k = { A, u, L: x1 - x0, W: y1 - y0, m: [x * u[0] - y * u[1], x * u[1] + y * u[0]] }; } }
  if (k.L < k.W) { k.u = [-k.u[1], k.u[0]]; [k.L, k.W] = [k.W, k.L]; } return { m, ap, k };
}
/** Kaydı yerel düzleme oturt: sınır, kapı yüzü, açıklıklar */
function coz(S, y, o, ad, komsular) {
  const p = ccw(y.p.map((q) => [q[0] + o[0], q[1] + o[1]])), { m, ap, k } = ozellik(p), n = p.length, d = { y, ad, p, m, ap, k, tip: y.tip || "kubbe" }, engel = S.binalar.filter((b) => Math.hypot(b.m[0] - m[0], b.m[1] - m[1]) < 90 && !sil1(d, b));
  const dolu = (x, z) => engel.some((b) => icinde(b.p, x, z)) || komsular.some((q) => icinde(q, x, z)); let yon = [KIBLE[0] * -1, KIBLE[1] * -1], en = 1e9; for (const r of S.yollar) for (let i = 1; i < r.p.length; i++) { const [a, b] = [r.p[i - 1], r.p[i]], L2 = uz(a, b) ** 2 || 1, t = Math.max(0, Math.min(1, ((m[0] - a[0]) * (b[0] - a[0]) + (m[1] - a[1]) * (b[1] - a[1])) / L2)), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u = uz(q, m); if (u > 1 && u < en) { en = u; yon = [(q[0] - m[0]) / u, (q[1] - m[1]) / u]; } }
  if (y.on) { const l = Math.hypot(...y.on); yon = y.on.map((q) => q / l); }
  let iy = -1e9; d.yuz = p.map((a, i) => { const b = p[(i + 1) % n], L = uz(a, b), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], N = [u[1], -u[0]], o2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let bos = 0; for (const e of [1.2, 3, 5, 8]) if (!dolu(o2[0] + N[0] * e, o2[1] + N[1] * e)) bos++; const puan = N[0] * yon[0] + N[1] * yon[1] + (y.on ? 0 : bos * 0.3) + Math.min(L, 6) * 0.08 - (L < 1.7 ? 9 : 0); if (puan > iy) { iy = puan; d.oi = i; } return { a, b, L, u, N, o: o2, kapali: bos < 1 || dolu(o2[0] + N[0] * 0.8, o2[1] + N[1] * 0.8) }; });
  d.on = d.yuz[d.oi].N; d.H = y.H || Math.min(8.4, 4.4 + ap * 0.55); const pn = { t: "duz", ust: d.H > 6 ? "sivri" : 0, ...y.pen };
  d.yuz.forEach((f, i) => {
    f.ac = []; const kapi = i === d.oi, L = f.L; if (f.kapali && !kapi) return; let s = pn.n || Math.max(1, Math.round((L - 1) / 2.9)); if (kapi && s % 2 === 0) s = L > 5 ? s + 1 : 1; if (L < 1.7) return;
    const ara = L / s, w = Math.min(pn.w || 1.15, ara * 0.5), tek = pn.tek, alt = { w, y: 0.9, h: tek ? Math.min(d.H - 2, w * 2.9) : Math.min(1.95, d.H - 1.7), t: pn.t, c: pn.c || "#f3eee2", cm: "mermer", cg: 0.14, cik: 0.05, iz: pn.iz || "lokma", ara: 0.2 };
    for (let j = 0; j < s; j++) { const x = (j + 0.5) * ara; if (kapi && j === (s - 1) / 2) f.ac.push((d.kapi = { x, w: Math.min(d.H > 8 ? 1.6 : 1.3, L * 0.42), y: 0.002, h: d.H > 8 ? 2.95 : 2.45, t: pn.kt || "basik", c: "#f1ece0", cm: "mermer", cg: 0.24, cik: 0.1, iz: "kapi", kr: "#5a3721", kr2: "#74492d" })), tek && d.H > 7 && f.ac.push({ x, w: Math.min(w, L * 0.5), y: 3.7, h: Math.min(d.H - 5, w * 1.9), t: pn.t, c: "#f3eee2", cm: "mermer", cg: 0.14, cik: 0.05, iz: pn.iz || "lokma", ara: 0.2 }); else f.ac.push({ x, ...alt }); if (pn.ust && !tek && d.H - (pn.y2 || 3.75) > 1.8) f.ac.push({ x, w: w * 0.86, y: (pn.y2 || 3.75), h: Math.min(pn.h2 || 2, d.H - (pn.y2 || 3.75) - 0.9), t: pn.ust, c: "#f1ecdf", cm: "mermer", cg: 0.1, cik: 0.03, iz: "surme" }); }
  });
  const f = d.yuz[d.oi], x = d.kapi?.x ?? f.L / 2; d.kp = [f.a[0] + f.u[0] * x, f.a[1] + f.u[1] * x]; d.kare = k.L / k.W < 1.3 && Math.abs(alan(p)) / (k.L * k.W) > 0.7; if (d.tip === "kubbe" && (!d.kare || ap < 1.2)) d.tip = "cati"; return d;
}
/** Şehrin genel modelindeki hangi bina bu türbenin kendisi? */
function sil1(d, b) { const A = Math.abs(alan(d.p)); if (d.tip === "cephe") return false; if (!b.ad && b.A < A * 0.7 && uz(b.m, d.m) < d.ap + (d.y.rev ? 5 : 1.5)) return true; return (icinde(d.p, ...b.m) && b.A < A * 3) || (icinde(b.p, ...d.m) && (b.A < A * (b.ad || b.tur || d.tip === "acik" ? 2 : 5) || (b.tur === "turbe" && b.A < A * 6))); }

function disYap(S, d, ic) {
  const { y, p, m, H } = d, [ad, r0] = MAL[y.mal] || MAL.kesme, r = ad === "tugla" && y.r && (y.kulah || y.tg) ? tuglaRenk(y.r) : renk(y.r || r0), g = (d.g = S.h(...m) + (y.kot ?? 0.28)), mr = renk("#e9e4d8");
  if (d.tip === "acik") return acikYap(S, d); if (d.tip === "cephe") return cepheLevha(S, d); if (d.tip === "baldaken") return baldaken(S, d);
  temel(S, ad, ofset(p, 0.14), g, r); S.b("mermer").duz(ofset(p, 0.14), null, g + 0.01, mr); S.silme(ad, p, g + 0.02, 0.5, 0.1, r);
  d.yuz.forEach((f) => cepheYap(S, ad, f.a, f.b, g, H, ic ? f.ac.map((q) => (q.iz === "kapi" ? { ...q, iz: "yok" } : q)) : f.ac, { r, kalin: KAL, cam: !ic, uv: ad === "almasik" || ad === "lambri" ? 0.5 : 0.25 }));
  if (ic) for (const f of d.yuz) for (const q of f.ac) if (q.iz !== "kapi") S.kutu("camI", [f.a[0] + f.u[0] * q.x - f.N[0] * 0.36, f.a[1] + f.u[1] * q.x - f.N[1] * 0.36], f.u, g + q.y, q.w, 0.012, q.h - 0.04);
  if (y.kose) p.forEach((q, i) => { const c = [q[0] + (q[0] - m[0]) * 0.012, q[1] + (q[1] - m[1]) * 0.012]; S.kademe("mermer", c, [[0.26, g], [0.26, g + 0.4], [0.2, g + 0.5], [0.2, g + H - 0.6], [0.28, g + H - 0.45], [0.28, g + H - 0.2]], 14, mr); });
  if (!y.pen?.tek && H > 6 && !y.cevre) S.silme("mermer", p, g + 3.25, 0.13, 0.07, mr);
  if (y.sac) { S.silme("duz", p, g + H - 0.1, 0.12, y.sac, renk("#8a6446")); S.silme("kursun", p, g + H + 0.02, 0.1, y.sac + 0.05); } else for (const [a, h, c] of [[-0.5, 0.14, 0.1], [-0.2, 0.2, 0.2], [0, 0.18, 0.34], [0.18, 0.14, 0.42]]) S.silme(y.mal === "lambri" ? "duz" : "mermer", p, g + H + a, h, c, mr);
  if (d.tip === "cati") { const k = d.k, ad2 = y.cat || "kursun", dik4 = Math.abs(alan(p)) / (k.L * k.W) > 0.86; if (dik4) S.kirma({ m: k.m, u: k.u, L: k.L, W: k.W }, g + H + 0.28, { ad: ad2, tasma: 0.42, egim: y.egim || 0.46, baca: false }); else { const t = p.map((q) => q), Y = S.b(ad2), T = [...m, g + H + 0.3 + d.ap * 0.6], o = ofset(t, 0.42); o.forEach((a, i) => { const b = o[(i + 1) % o.length], L = uz(a, b) / 2.4; Y.dort([...a, g + H + 0.28], [...b, g + H + 0.28], T, T, [0, 0, L, 0, L / 2, 1.5, L / 2, 1.5]); }); } d.tepe = g + H + 2.4; }
  else if (y.kulah) kumbet(S, d, ic, ad, r);
  else if (y.kubMal) { // kurşunsuz, taş ya da tuğla örme soğan kubbe (Zeynel Bey)
    const q = (d.q = d.ap * 0.97 - 0.18), dh = (d.dh = y.kas ?? 0.6), z = g + H + 0.2, kr = renk(y.kubR || y.r || "#e6dcc6"), kh = q * (y.kubH || 1.15), z1 = z + dh; S.b(ad).duz(ofset(p, 0.1), ic ? [cokgenP(m, Math.min(q - 0.2, d.ap - KAL), 40).reverse()] : null, z, r); y.basik ??= 0.7;
    S.kademe(ad, m, [[q, z - 0.1], [q, z1]], 40, r, 8); const pr = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * 1.5708; pr.push([q * Math.max(0.02, Math.cos(a)) * (1 + 0.1 * Math.sin(a * 2)) + 0.05 * Math.cos(a), z1 + kh * (Math.sin(a) * 0.86 + 0.14 * (i / 14) ** 3)]); } S.torna(y.kubMal, m, pr, 40, kr); S.alem(m, z1 + kh - 0.02, 0.4); d.tepe = z1 + kh + 1;
  }
  else {
    const q = (d.q = d.ap * 0.97 - (y.dar || 0.18)), dh = (d.dh = y.kas ?? 0.5 + q * 0.2), z = g + H + 0.34; const delik = ic ? [cokgenP(m, Math.min(q - 0.2, d.ap - KAL), 40).reverse()] : null; S.b("kursun").duz(ofset(p, 0.4), delik, z); const kr = y.mal === "almasik" ? r : mr;
    S.kademe(ad === "lambri" ? "kesme" : ad, m, [[q * 1.1, z - 0.05], [q * 1.1, z + 0.28], [q * 1.05, z + 0.32]], 40, r, 8); if (dh > 0.6) S.kasnak(m, z + 0.25, q * 1.045, dh, y.kn || 16, delik); else S.kademe("kesme", m, [[q * 1.03, z + 0.2], [q * 1.03, z + 0.4 + dh]], 40, kr, 8);
    if (y.agirlik) for (const c of p) { const e = [m[0] + (c[0] - m[0]) * 0.93, m[1] + (c[1] - m[1]) * 0.93]; S.kademe("mermer", e, [[0.42, z], [0.42, z + 1.2], [0.52, z + 1.3]], 8, mr); S.kubbe(e, z + 1.28, 0.5, 0.62, 12); S.alem(e, z + 1.85, 0.28); }
    S.kubbe(m, z + dh + 0.36, q, q * (y.basik || 0.9), 64); S.alem(m, z + dh + 0.28 + q * (y.basik || 0.9), Math.min(1.1, 0.4 + q * 0.12)); d.tepe = z + dh + q + 1.4;
  }
  if (y.cevre) cevreRevak(S, d, g, y.cevre); const f = d.yuz[d.oi], kp = d.kp;
  if (y.rev && !y.cevre) S.revak([kp[0], kp[1]], f.N, g, Math.min(f.L - 0.2, y.rev * 2.8), y.revd || 2.9, y.rev, Math.min(H - 0.8, 4.6), y.revk !== 0);
  if (ic || y.rev) for (let i = 0; i < 2; i++) S.kutu("mermer", [kp[0] + f.N[0] * ((y.cevre ? 3.2 : y.rev ? (y.revd || 2.9) + 0.6 : 0.28) + i * 0.32), kp[1] + f.N[1] * ((y.cevre ? 3.2 : y.rev ? (y.revd || 2.9) + 0.6 : 0.28) + i * 0.32)], f.u, g - 1.2, 2.2 + i * 0.5, 0.5, 1.2 - i * 0.14, mr);
  if (ad !== "lambri" || ic) S.levha(d.ad.toLocaleUpperCase("tr"), [kp[0] + f.N[0] * 0.08 + f.u[0] * 1.35 * (f.L > 4 ? 1 : 0), kp[1] + f.N[1] * 0.08 + f.u[1] * 1.35 * (f.L > 4 ? 1 : 0)], f.N, f.L > 4 ? g + 1.35 : g + 2.85, 0.95, f.L > 4 ? 0.52 : 0.36, "#f1ede2", "#2f2a22");
}
// Anadolu kümbeti: içeride kubbe, dışarıda sivri külah. Çokgen gövdede külah gövdeye oturur, kare gövdede araya sekizgen kasnak girer.
function kumbet(S, d, ic, ad, r) {
  const { y, p, m, g, H } = d, q = (d.q = d.ap * 0.97 - 0.18), kasnak = y.kas ?? (p.length < 6 ? 0.8 + q * 0.3 : 0), n = y.kn || (p.length < 6 ? 8 : 0), kr = (y.kmal === "tugla" ? tuglaRenk : renk)(y.kr || (ad === "almasik" || ad === "siva" || ad === "tugla" ? "#d8ccb4" : y.r || "#e6dcc6")), kad = y.kmal || "kesme"; let z = g + H + 0.34, t = ofset(p, 0.32); d.dh = kasnak + 0.1; y.basik ??= Math.min(0.5, (y.kulahH || 1.3) * 0.32);
  if (kasnak || n) { const R = q * 1.07; S.b(kad).duz(ofset(p, 0.4), ic ? [cokgenP(m, Math.min(q - 0.2, d.ap - KAL), 40).reverse()] : null, z, kr); const kd = ((y.kasmal || ad) === "tugla" ? tuglaRenk : renk)(y.kasr || y.kr || y.r || "#e6dcc6"); S.kademe(y.kasmal || (ad === "siva" ? "kesme" : ad), m, [[R, z - 0.1], [R, z + kasnak + 0.12], [R + 0.16, z + kasnak + 0.2], [R + 0.22, z + kasnak + 0.34]], n || 8, kd, 6); z += kasnak + 0.32; t = cokgenP(m, R + 0.24, n || 8); }
  const K = (y.kulahH || 1.3) * q + 0.35, T = [...m, z + K], Y = S.b(kad); ccw(t).forEach((a, i, L) => { const b = L[(i + 1) % L.length], w = uz(a, b) / 2.4, v = K / 2.4; Y.dort([...a, z], [...b, z], T, T, [0, 0, w, 0, w / 2, v, w / 2, v], kr); });
  S.torna(kad, m, [[0.2, z + K - 0.3], [0.14, z + K + 0.04]], 10, kr); S.alem(m, z + K - 0.02, 0.5); d.tepe = z + K + 1.2;
}
// Anadolu'nun açık renkli tuğlası: doku koyu kırmızı olduğundan istenen renge yaklaştırılır
function tuglaRenk(h) { const c = renk(h), t = [0.36, 0.085, 0.042]; return c.map((q, i) => (q / t[i]) ** 0.72); }
// Yapıyı çepeçevre dolaşan sütunlu revak (Kanûnî ve II. Selim devri)
function cevreRevak(S, d, g, der) {
  const o = ofset(d.p, der), mr = renk("#e6e0d3"), z = g + 2.35, hk = 1.75; const t = ofset(d.p, der + 0.55); S.duvar("mermer", t, Math.min(...t.map((q) => S.h(...q))) - 1, g + 0.02, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mermer" }); S.b("mermer").duz(t, null, g + 0.02, mr);
  o.forEach((a, i) => { const b = o[(i + 1) % o.length], L = uz(a, b), n = Math.max(1, Math.round(L / 2.3)), w = L / n, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; cepheYap(S, "mermer", a, b, z, hk, Array.from({ length: n }, (_, j) => ({ x: (j + 0.5) * w, w: w - 0.34, y: 0.001, h: Math.min(1.45, w * 0.62), t: "sivri", c: null, iz: "yok" })), { r: mr, kalin: 0.36, cam: false }); for (let j = 0; j < n; j++) { const c = [a[0] + u[0] * w * j - u[1] * -0.18 * -1, a[1] + u[1] * w * j]; S.kademe("mermer", c, [[0.27, g], [0.27, g + 0.12], [0.2, g + 0.24]], 14, mr); S.torna("mermer", c, [[0.17, g + 0.22], [0.15, z - 0.34]], 16, renk(j % 3 ? "#ddd6ca" : "#b9a99c"), 1); S.torna("mermer", c, [[0.15, z - 0.34], [0.27, z - 0.05], [0.27, z + 0.02]], 14, mr); } });
  const ds = ofset(d.p, der + 0.5), h0 = z + hk, h1 = h0 + 0.75; S.silme("mermer", o, h0 - 0.06, 0.16, 0.3, mr); ds.forEach((a, i) => { const j = (i + 1) % ds.length, L = uz(a, ds[j]) / 3; S.b("kursun").dort([...a, h0 + 0.06], [...ds[j], h0 + 0.06], [...d.p[j], h1], [...d.p[i], h1], [0, 0, L, 0, L, 1, 0, 1]); S.b("duz").dort([...d.p[i], h0 - 0.02], [...d.p[j], h0 - 0.02], [...ds[j], h0 - 0.02], [...a, h0 - 0.02], [0, 0, 1, 0, 1, 1, 0, 1], renk("#b99a78")); });
}
// Kapalı yapısı olmayan kabir: parmaklıklı ya da taş çerçeveli hazire
function acikYap(S, d) {
  const { y, p, m } = d, k = d.k, f = d.yuz[d.oi], kr = y.r || "#2a4236", say = Math.max(1, y.ic?.s?.length || 1); d.g = S.h(...m); const kapi = 0.62, sol = [d.kp[0] - f.u[0] * kapi, d.kp[1] - f.u[1] * kapi], sag = [d.kp[0] + f.u[0] * kapi, d.kp[1] + f.u[1] * kapi], hat = [sag]; for (let i = 1; i <= p.length; i++) hat.push(p[(d.oi + i) % p.length]); hat.push(sol);
  bahce(S, y.mal === "mermer" ? "mermer" : "kesme", hat, y.dh || 0.55, { par: y.par ?? 1.15, parR: kr, kalin: 0.3 }); for (const c of [...p, sol, sag]) { const z = S.h(...c); S.kutu("mermer", c, f.u, z - 0.6, 0.42, 0.42, 2.5); S.torna("mermer", c, [[0.24, z + 1.9], [0.28, z + 1.98], [0.16, z + 2.1], [0.01, z + 2.3]], 12); }
  const a = [AYAK[1], -AYAK[0]], W = Math.min(k.L, k.W) - 1, en = Math.max(1, Math.floor((Math.max(k.L, k.W) - 0.8) / 1.7)); let n = 0; const yer = (i, j) => [m[0] + a[0] * i * 1.6 + AYAK[0] * j * 2.7, m[1] + a[1] * i * 1.6 + AYAK[1] * j * 2.7], N = []; for (let j = -3; j <= 3; j++) for (let i = -8; i <= 8; i++) { const c = yer(i, j); if ([-1.25, 1.25].every((e) => icinde(ofset(p, -0.45), c[0] + AYAK[0] * e, c[1] + AYAK[1] * e))) N.push([Math.hypot(i, j * 1.7), c]); } N.sort((q, r) => q[0] - r[0]); if (!N.length) N.push([0, m]);
  for (const [, c] of N.slice(0, Math.max(say, y.dolu ? 9 : 1))) { const bas = !n; lahit(S, c, AYAK, S.h(...c), bas ? { L: Math.min(2.5, W), W: 0.95, H: 0.55, bas: 2 } : { L: 1.8, W: 0.68, H: 0.3, bas: 1.2 + ((n * 7) % 5) * 0.13, kavuk: n % 3 !== 1 }); n++; }
  S.levha(d.ad.toLocaleUpperCase("tr"), [sag[0] + f.N[0] * 0.23, sag[1] + f.N[1] * 0.23], f.N, S.h(...sag) + 1.15, 0.4, 0.5, "#f1ede2", "#2f2a22"); d.tepe = d.g + 3.6; (S.ekAgac ||= []).push(...p.filter((_, i) => i % 2 === 0).map((q) => ["servi", q[0] + (q[0] - m[0]) * 0.25, q[1] + (q[1] - m[1]) * 0.25, 0.9]));
}
// Türbe büyük bir yapının içindeyse: o yapının duvarında kapısı ve niyaz penceresi
function cepheLevha(S, d) {
  const f = d.yuz[d.oi], g = (d.g = S.h(...f.o) + 0.15), H = 3.6; const a = [f.a[0] + f.N[0] * 0.22, f.a[1] + f.N[1] * 0.22], b = [f.b[0] + f.N[0] * 0.22, f.b[1] + f.N[1] * 0.22]; cepheYap(S, "mermer", a, b, g, H, [{ x: f.L * 0.28, w: 1.15, y: 0.02, h: 2.4, t: "basik", c: "#f3eee2", cm: "mermer", cg: 0.16, iz: "kapi", kr: "#5a3721" }, { x: f.L * 0.7, w: 1.2, y: 0.85, h: 1.7, t: "yuvarlak", c: "#f3eee2", cm: "mermer", cg: 0.16, iz: "dokme" }], { r: renk("#e4dccb"), kalin: 0.3 }); S.silme("mermer", ccw([a, b, [f.b[0] - f.N[0] * 0.1, f.b[1] - f.N[1] * 0.1], [f.a[0] - f.N[0] * 0.1, f.a[1] - f.N[1] * 0.1]]), g + H, 0.22, 0.18); S.levha(d.ad.toLocaleUpperCase("tr"), [a[0] + f.u[0] * f.L / 2 + f.N[0] * 0.02, a[1] + f.u[1] * f.L / 2 + f.N[1] * 0.02], f.N, g + 2.95, Math.min(2.6, f.L * 0.7), 0.42, "#24382f", "#efe3bd"); d.tepe = g + 7; }
// Sütunlar üstünde kubbeli açık türbe
function baldaken(S, d) {
  const { p, m, y } = d, g = (d.g = S.h(...m) + 0.4), mr = renk(y.r || "#e6e0d3"), H = y.H && y.H < 5 ? y.H : 3.9; temel(S, "mermer", ofset(p, 0.3), g, mr); S.b("mermer").duz(ofset(p, 0.3), null, g + 0.01, mr); d.yuz.forEach((f, i) => { const n = Math.max(1, Math.round(f.L / 3.2)), w = f.L / n; cepheYap(S, "mermer", f.a, f.b, g + 2.1, H - 2.1, Array.from({ length: n }, (_, j) => ({ x: (j + 0.5) * w, w: w - 0.5, y: 0.001, h: Math.min(H - 2.6, w * 0.55), t: "sivri", c: null, iz: "yok" })), { r: mr, kalin: 0.45, cam: false }); for (let j = 0; j < n; j++) { const c = [f.a[0] + f.u[0] * w * j, f.a[1] + f.u[1] * w * j]; S.kademe("mermer", c, [[0.3, g], [0.3, g + 0.15], [0.23, g + 0.3]], 14, mr); S.torna("mermer", c, [[0.21, g + 0.28], [0.19, g + 1.8]], 16, mr); S.torna("mermer", c, [[0.19, g + 1.8], [0.33, g + 2.08], [0.33, g + 2.12]], 14, mr); } if (i !== d.oi) direkHat(S, [f.a, f.b], g, 1.05, "#2a4236"); });
  S.silme("mermer", p, g + H, 0.2, 0.25, mr); const z = g + H + 0.2, q = d.ap * 0.95; S.b("kursun").duz(ofset(p, 0.25), null, z); if (d.kare) { S.kademe("mermer", m, [[q * 1.02, z], [q * 1.02, z + 0.45]], 32, mr, 6); S.kubbe(m, z + 0.42, q, q * 0.85, 44); S.alem(m, z + 0.36 + q * 0.85, 0.5); } else S.kirma({ m: d.k.m, u: d.k.u, L: d.k.L, W: d.k.W }, z, { ad: "kursun", baca: false }); const s = d.y.ic?.s?.length || 1; for (let i = 0; i < s; i++) { const e = (i - (s - 1) / 2) * 1.35, c = [m[0] + KIBLE[0] * e, m[1] + KIBLE[1] * e]; if (icinde(p, ...c)) lahit(S, c, AYAK, g, { L: Math.min(2.2, d.ap * 1.5), W: 0.8, bas: 1.7 }); } d.tepe = z + q + 1.5;
}

const kisalt = (a, n = 300) => { const s = String(a || ""); if (s.length <= n) return s; const k = s.slice(0, n), i = k.lastIndexOf(". "); return i > 80 ? k.slice(0, i + 1) : k.replace(/\s\S*$/, "…"); };
export function kalip(S, t) {
  kibleKur(t.konum); const K = t.komsu || [], kp = K.map((q) => ccw(q.y.p.map((v) => [v[0] + q.k[0], v[1] + q.k[1]]))), d = coz(S, t.y, [0, 0], t.ad, kp), ks = K.map((q, i) => coz(S, q.y, q.k, q.ad, [d.p, ...kp.filter((_, j) => j !== i)])), hep = [d, ...ks], { m, on, k } = d, kapaliTur = d.tip === "kubbe" || d.tip === "cati", gir = kapaliTur && d.ap > 1.7, g0 = S.ham(0, 0);
  const yari = Math.max(k.L, k.W) / 2, one = (e, y2 = 0) => [d.kp[0] + on[0] * e - on[1] * y2, d.kp[1] + on[1] * e + on[0] * y2], rv = t.y.cevre ? t.y.cevre + 1 : t.y.rev ? (t.y.revd || 2.9) + 1 : 0.7;
  const o = { d, cepheler: hep.filter((q) => q.tip === "cephe").map((q) => q.m), merkez: m, yari: Math.max(4, yari), on, duz: [yari + 7, yari + 30], sil: (b) => hep.some((q) => sil1(q, b)), dolu: hep.filter((q) => !/acik|baldaken|cephe/.test(q.tip)).map((q) => q.p), alan: [["mermerZ", ccw([one(rv + 3.4, 2.6), one(rv + 3.4, -2.6), one(-0.2, -1.8), one(-0.2, 1.8)])]], agac: [], vakit: t.y.vakit || "ogle", yuru: [...one(rv + 8.5, 0.6), ...one(0)], tepe: kapaliTur ? d.H + 4 : 4, bakis: { u: [on[0] - on[1] * 0.42, on[1] + on[0] * 0.42], e: 0.36, d: Math.max(20, yari * 2.5 + 12, kapaliTur ? (d.H + (t.y.kas || 0) + (t.y.kulah ? t.y.kulahH || 1.3 : 0.9) * d.ap) * 1.75 : 0) } };
  if (t.y.cevre) o.alan.unshift(["mermerZ", ofset(d.p, t.y.cevre + 1.4)]); for (const q of ks) if (q.y.cevre) o.alan.push(["mermerZ", ofset(q.p, q.y.cevre + 1.4)]);
  for (const q of hep) if (q.tip === "acik") o.alan.push(["mezarlik", q.p]);
  o.bakisSec = () => { // Kamera, önünü kapatmayan bir yöne dursun (bina yükseklikleri belli olduktan sonra çağrılır)
    // Yapının tepesinden aşağı bakan ışın, arada kalan binaların damından geçiyor mu? Kapalıysa daha dik, daha yakın ya da başka yönden bak.
    const yk = S.binalar.filter((b) => !o.sil(b) && b.d < 140).map((b) => ({ p: b.p, m: b.m, r: Math.max(...b.p.map((q) => uz(q, b.m))), H: b.minare ? 2 : (b.yuk || 12) + Math.min(6, 1.5 + Math.sqrt(b.A || 100) * (b.tur === "cami" ? 0.3 : 0.17)) })).concat(ks.filter((q) => !/acik|cephe/.test(q.tip)).map((q) => { const r = Math.max(...q.p.map((v) => uz(v, q.m))); return { p: q.p, m: q.m, r, H: q.H + r * 0.9 + 1 }; })), kot = S.h(...m), D0 = o.bakis.d; let en = 1e9;
    for (const e of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.7, -1.7, 2.3, -2.3, 3.1]) for (const el of [0.34, 0.5, 0.72, 0.98]) for (const f of yari > 6 ? [1, 0.82, 0.68] : [1, 0.72, 0.5, 0.38]) {
      const c = Math.cos(e), s = Math.sin(e), u = [on[0] * c - on[1] * s, on[0] * s + on[1] * c], D = Math.max(yari + 4.5, D0 * f); let ka = Math.abs(Math.abs(e) - 0.4) * 1.3 + (el - 0.34) * 7 + (1 - f) * 3 + (Math.abs(e) > 1.3 ? 1.5 : 0);
      for (let q = yari + 1; q <= D + 2; q += 1.5) for (const w of q > D - 6 ? [-4, 0, 4] : [-2.5, 0, 2.5]) { const x = m[0] + u[0] * q - u[1] * w, y = m[1] + u[1] * q + u[0] * w, z = kot + 2 + q * Math.tan(el); for (const b of yk) if (uz(b.m, [x, y]) < b.r && z < S.h(...b.m) + b.H && icinde(b.p, x, y)) { ka += q > D - 3 ? 2.5 : 0.8; break; } }
      if (ka < en - 0.01) { en = ka; Object.assign(o.bakis, { u, e: el, d: D }); } } };
  o.yap = () => { for (const q of ks) disYap(S, q, false); disYap(S, d, gir); if (gir) { o.P = o.icKat = d.g + 0.02; odaYap(S, d, o, { KAL, AYAK, KIBLE, renk }); } S.lambaNok.push([...one(1.6, 1.2), d.g + 2.9], [...one(1.6, -1.2), d.g + 2.9]); };
  const R = (e, y2, h) => [...one(e, y2), S.h(...one(e, y2)) + h], T1 = t.turbe?.[0] || "", H1 = t.hayat?.[0] || t.ozet;
  if (gir) {
    const pi = ofset(d.p, -KAL - 0.32), ici = (o.engeller = []); // engeller: [merkez, yön, yarım boy, yarım en]
    o.icMerkez = m; o.icMalzeme = kIcMalzeme; o.T = (a, b) => [m[0] + a, m[1] + b];
    o.serbest = (x, y) => { const X = x - d.kp[0], Y = y - d.kp[1], a = X * on[0] + Y * on[1], b = -X * on[1] + Y * on[0]; if (a > -1.15 && a < rv + 0.9 && Math.abs(b) < (a > 0 ? 0.8 : 0.36)) return true; if (icinde(pi, x, y)) return !ici.some(([c, u, L, W]) => { const p1 = x - c[0], q1 = y - c[1]; return Math.abs(p1 * u[0] + q1 * u[1]) < L + 0.2 && Math.abs(-p1 * u[1] + q1 * u[0]) < W + 0.2; }); return icinde(d.p, x, y) ? false : undefined; };
    o.icCanli = (Kk, sahne) => odaCanli(d, o, S, Kk, sahne, { KAL });
    const I = (q, h) => [...q, d.g + h], ic = (a, b) => [d.kp[0] - on[0] * a - on[1] * b, d.kp[1] - on[1] * a + on[0] * b], gz = 1.62;
    o.ziyaret = () => { const giris = ic(KAL + 0.75, 0), dur = o.durNok || giris, bas = o.basNok || m; return [
      { yol: [R(rv + 9, 2.4, 2.2), R(rv + 5, 0.8, 1.8)], bak: I(d.kp, Math.min(4, d.H * 0.6)), ad: t.ad, yazi: kisalt(t.ozet) },
      { yol: [R(rv + 2.6, 0.2, 1.7), I(one(1.5), 1.7)], bak: I(ic(3, 0), 1.7), ad: "Türbenin kapısı", yazi: kisalt(T1 || t.adres) },
      { yol: [I(one(0.4), 1.68), I(ic(0.5, 0), 1.66), I(giris, gz)], bak: I(bas, 1.05), ad: "Huzurda", yazi: kisalt(t.icYazi || `Türbede ${o.sandukaSay} sanduka var. ${t.vefat ? "Vefatı: " + t.vefat + "." : ""}`) },
      { yol: [I(dur, 1.78)], bak: I(bas, 1.15), ad: t.ad, yazi: kisalt(H1) },
      { yol: [I(giris, 1.6)], bak: [m[0] - on[0] * 0.4, m[1] - on[1] * 0.4, d.g + d.H + 0.8], ad: d.tip === "kubbe" ? "Kubbenin altı" : "Tavan", yazi: t.y.kay === "foto" && t.y.ickay ? "İç düzen türbenin fotoğraflarına göre hazırlandı." : "Türbenin dışı kaynaklara göre kuruldu. İç süslemesi, bulunduğu dönemin üslubunda bir canlandırmadır." },
      { yol: [I(ic(0.4, 0), 1.7), I(one(1.2), 1.8), R(rv + 6, -2.4, 4.2)], bak: [...m, d.g + d.H * 0.6], ad: "Türbenin çevresi", yazi: kisalt(t.turbe?.[1] || t.adres) }]; };
    o.insan = () => (d.ap < 2.4 ? [] : (o.insanYer || []).slice(0, 2).map(([x, y], i) => [x, y, o.P, bas2(), i ? "bagli" : "dua", ["amca", "genc", "hanim"][(i + t.ad.length) % 3], 1])); const bas2 = () => o.basNok || m;
  } else o.ziyaret = () => [{ yol: [R(rv + 9, 2.4, 2.2), R(rv + 4.5, 0.6, 1.8)], bak: [...d.kp, d.g + 1.6], ad: t.ad, yazi: kisalt(t.ozet) }, { yol: [R(rv + 1.7, 0.3, 1.7)], bak: [...(d.tip === "cephe" ? d.kp : m), d.g + 1.1], ad: "Kabrin başında", yazi: kisalt(H1) }, { yol: [R(rv + 5, -2.8, 4)], bak: [...m, d.g + 1.5], ad: "Çevresi", yazi: kisalt(T1 || t.adres) }];
  return o;
}
