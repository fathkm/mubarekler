// DERYÂ-İ ALİ BABA TÜRBESİ (Kazlıçeşme, Zeytinburnu): yol kenarında tek odalı küçük yapı; mermer kaplı ön yüz, demir çubuklu geniş cam, bordo kapı ve üstünde yazılı mermer levha.
// Dayanak: Commons'taki iki serbest fotoğraf (önden ve soldan). Ölçüler iki fotoğrafın ortak kamera çözümünden; saçak ve doğrama yeni tarihli olan ilk fotoğraftaki gibi.
// Yeri: haritada yapı çizili değil. Ön yüzün kaldırıma uzaklığı ve açısı fotoğraftan ölçülüp haritadaki yola uygulandı.
// Tahminler: sağ yan ve arka yüz (soldaki görünen yan duvar gibi), damın üstü. Camın ardı fotoğraflarda seçilemiyor, bu yüzden içi yapılmadı. Türbe kapısındaki levhanın iki satırı fotoğraftan okunduğu gibi yazıldı.
// Yerel eksen: a ön yüze bakanın sağına, b yola doğru, h kaldırımdan yukarı; (0, 0) ön yüzün ortası.
import { yum, eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { tuval } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, iz, parke, gurCali, mermerT, igneliAgac, surgunM } from "./bulut-a-ortak.js";

const R = { mermer: T_(["#f0eae0", "#e4ded3", "#f7f2e8"]), mermerK: renk("#c9c1b4"), harc: renk("#8f887c"), yan: renk("#97827a"), dam: renk("#4b4442"), kirmizi: renk("#9c2422"), bordo: renk("#74241e"), bordoK: renk("#58201b"), demir: renk("#26272b"), beton: T_(["#a9a297", "#9c958a", "#b3aca0"]), parke: T_(["#b9ab9a", "#aa9d8d", "#c4b7a6", "#9f9384"]), kilit: T_(["#7f776c", "#8b8378", "#746c62"]), bord: T_(["#d9d3c6", "#cfc8ba"]), sari: renk("#d3b445"), govde: renk("#5f5247"), igne: T_(["#3b4f3a", "#465c43", "#2f4231"]), yaprak: T_(["#6f9a3c", "#5a8733", "#86ad4b", "#4b762e"]), ot: T_(["#3b6426", "#4a742e", "#325720"]), kuru: T_(["#9c8a54", "#8c7d4a", "#ab9a64", "#76733f"]) };
const HW = 1.475, D = 5.9, H = 3.13, xw = [0.33, 1.91, 2.65], hw = [0.5, 2.32, 1.88], az = 154.7, C0 = [1.21, -4.6], EG = 0.187, KE = (a) => 1.42 + a * EG; // kaldırım kenarı ön yüze göre hafif eğik

const levT = () => { const w = 1400, h = 260, [c, x] = tuval(w, h), m = mermerT(61); x.fillStyle = "#ece7dc"; x.fillRect(0, 0, w, h); x.globalAlpha = 0.35; x.drawImage(m, 0, 0, w, h); x.globalAlpha = 1; eskit(c, x, 62, 0.08); x.textAlign = "center"; x.textBaseline = "middle"; const yz = (s, y, p, g) => { x.font = `600 ${p}px "Times New Roman", Georgia, serif`; for (const [d, k] of [[-1.6, "#fffdf6"], [0, "#6b5232"]]) { x.fillStyle = k; x.fillText(s, w / 2 + d, y + d, g); } }; yz("FATİH SULTAN MEHMET HAN’IN SAKABAŞISI", 78, 62, 1290); yz("DERYA-İ ALİ BABA TÜRBESİ", 176, 100, 1290); return c; };

// Cam: içi göstermeyen yumuşak gök ve yol yansıması
const camT = () => { const w = 1024, h = 1024, [c, x] = tuval(w, h), q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#8f9c9b"); q.addColorStop(0.45, "#77847f"); q.addColorStop(0.62, "#56635b"); q.addColorStop(0.8, "#6d716b"); q.addColorStop(1, "#7f807a"); x.fillStyle = q; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const X = ((i * 0.618) % 1) * w, Y = ((i * 0.7549) % 1) * h * 0.6, a = 60 + ((i * 37) % 110), o = x.createRadialGradient(X, Y, 0, X, Y, a), k = i % 2 ? "196,210,210" : "48,62,54"; o.addColorStop(0, `rgba(${k},.2)`); o.addColorStop(1, `rgba(${k},0)`); x.fillStyle = o; x.fillRect(0, 0, w, h); } return c; };

export function deryaiAliBaba(S) {
  const X = eksen(S, C0, az, [7, 7], 0.1), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 3, tepe: 3.4, vakit: "ogle", icMalzeme: () => aMalzeme("da", S.cep, 1453, () => ({ daLevha: levhaM(levT(), S.cep, { roughness: 0.55 }), daVitrin: levhaM(camT(), S.cep, { roughness: 0.12, metalness: 0.05 }), daYaprak: Mt({ roughness: 0.7, side: 2 }), ...surgunM("da") })), icKat: g, hedefKay: P(0, -0.6).map((v, i) => v - C0[i]), bakisAyar: { u: -0.42, e: 0.05, d: 6.4, dik: { s: -0.35, e: 0.07, d: 7.6 } }, yayDar: [-4, 6], yama: { m: P(0, -2), y: 12 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 5), Math.max(0, -8 - b, b - KE(a) - 0.2)); return b > KE(a) ? g - 0.12 + (h - g + 0.12) * yum(0, 5, b - KE(a)) : g - 0.06 + (h - g + 0.06) * yum(0, 6, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < HW + 0.3 && b < 0.3 && b > -D - 0.3) return false; if (Math.abs(a) < 6 && b > 0.3 && b < 9) return true; return a < -HW - 0.3 && a > -2.6 && b > -3 ? true : undefined; },
    dolu: [pol([[-HW, 0], [HW, 0], [HW, -D], [-HW, -D]])], sil: (b) => Math.hypot(...b.m) < 3, alan: [["cim", pol([[9, 0.2], [9, -12], [-9, -12], [-9, -0.5], [-6, 0.1]])]], agac: [], yuru: [...P(-1.5, 5.5), ...P(-0.6, 2.2)]
  });
  o.ziyaret = () => [
    { yol: [V(-2.6, 5.4, 1.65), V(-1.9, 4.4, 1.62)], bak: V(0.1, 0, 1.6), ad: "Deryâ-i Ali Baba", yazi: "Asıl adı Ali Efendi’dir. Anadolu’dan gelip İstanbul’un fethine katıldığı ve orduda sakabaşı, yani su dağıtanların başı olduğu kabul edilir. Fetihten sonra kendisine Kazlıçeşme’de geniş bir arazi verildiği, onun da gelirini yoksullara vakfettiği anlatılır." },
    { yol: [V(0, 3.4, 1.6), V(0.05, 2.9, 1.62)], bak: V(0.03, 0, 2.5), ad: "Mermer levha", yazi: "Rivayete göre askerin susuz kaldığı bir gün Fatih’e kırbasının içinde deryayı göstermiş, “Deryâ-yı Ali Baba” adını böyle almıştır. Üstteki mermer levhada Fatih’in sakabaşısı olduğu yazılıdır; yazı fotoğraftan okunduğu gibi çizildi." },
    { yol: [V(-0.35, 1.9, 1.55), V(-0.3, 1.45, 1.5)], bak: V(-0.3, 0, 1.3), ad: "Parmaklıklı cam", yazi: "Türbe tek odalı, küçük ve sade bir yapıdır. Önü demir parmaklıklı camla kapalıdır. Camın ardı serbest fotoğraflarda seçilemediği için içi yapılmadı; ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "da", o, R.mermer, R.harc, 1453); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, bo = "daBoya", sv = "daSiva", mr = "daMermer", dz = "daDuz", B1 = [1, 1, 1];
  const kt = (ad, a, b, z, w, d, h, c) => S.kutu(ad, P(a, b), t, g + z, w, d, h, c, 1);

  function yapi() {
    const Q = [[-HW, 0], [HW, 0], [HW, -D], [-HW, -D]], [xa, xb, xc] = xw, [w0, w1, hd] = hw;
    // Yan ve arka duvarlar: pembemsi sıva; ön yüz mermer levha kaplı
    Q.forEach((q, i) => { if (!i) return; const M = hat(q, Q[(i + 1) % 4]); pano(sv, M, D4(0, M.l, -0.4, H), 0, R.yan); iz(T, "da", M, 0, M.l, 0, 0.9, { ad: "Nem", d: 0.005, w: 4, kay: i }); iz(T, "da", M, 0, M.l, 1.6, H, { d: 0.005, w: 4, k: 0.7, kay: i }); });
    const M = hat(Q[0], Q[1]), L = M.l, lv = (u0, u1, h0, h1, d = 0, k = 1) => { pano(mr, M, D4(u0 + 0.002, u1 - 0.002, h0 + 0.002, h1 - 0.002), d, kar(sec(R.mermer), k)); }; pano(dz, M, D4(0, L, -0.3, H), -0.006, R.harc, undefined, [D4(xa, xb, w0, w1), D4(xb, xc, 0.03, w1)]);
    for (const [u0, u1] of [[0, 0.2], [0.2, xa], [xc, 2.76], [2.76, L]]) for (const [h0, h1] of u1 - u0 > 0.15 ? [[-0.1, 1.02], [1.02, 2.4]] : [[-0.1, 1.5], [1.5, 2.4]]) lv(u0, u1, h0, h1); for (const [u0, u1] of [[0, 1.0], [1.0, 2.05], [2.05, L]]) lv(u0, u1, 2.96, H); lv(0, 0.35, 2.4, 2.96); lv(2.66, L, 2.4, 2.96); lv(0.35, 2.66, 2.4, 2.49); lv(0.35, 2.66, 2.92, 2.96); lv(xa, xc, 2.325, 2.4); iz(T, "da", M, 0, L, 2.4, H, { d: 0.004, w: 3, k: 0.7 }); for (const [p, s] of [[0, xa], [xc, L]]) iz(T, "da", M, p, s, 0, 0.7, { ad: "Nem", d: 0.004, w: 3, k: 0.6 });
    // Yazılı levha
    { const K = D4(0.36, 2.65, 2.49, 2.92); pano("daLevha", M, K, 0.022, B1, (u, h) => [(u - 0.36) / 2.29, (h - 2.49) / 0.43]); yanlar(mr, M, kapa(K), 0.022, -0.005, R.mermerK); }
    // Cam altı parapeti: yamuk göbekli mermer
    lv(xa, xb, 0.43, w0 - 0.012, 0.004); { const a = xa + 0.02, b = xb - 0.02, z = 0.002; for (const [q, k] of [[[[a, -0.05], [a + 0.24, -0.05], [a + 0.24, 0.2], [a, 0.43]], 0.86], [[[b - 0.24, -0.05], [b, -0.05], [b, 0.43], [b - 0.24, 0.2]], 0.86], [[[a, 0.43], [a + 0.24, 0.2], [b - 0.24, 0.2], [b, 0.43]], 1.0], [[[a + 0.24, -0.05], [(a + b) / 2, -0.05], [(a + b) / 2, 0.2], [a + 0.24, 0.2]], 0.94], [[[(a + b) / 2, -0.05], [b - 0.24, -0.05], [b - 0.24, 0.2], [(a + b) / 2, 0.2]], 0.97]]) { const m = q.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]); pano(mr, M, q.map(([u, h]) => [m[0] + (u - m[0]) * 0.992, m[1] + (h - m[1]) * 0.985]), z, kar(k === 1 ? R.mermer[2] : R.mermer[0], k)); } } kutu(mr, M, (xa + xb) / 2, w0 - 0.03, xb - xa + 0.06, 0.03, -0.05, 0.035, R.mermer[1]);
    // Geniş cam ve bordo doğrama
    const ZC = -0.11, K1 = D4(xa, xb, w0, w1), K2 = D4(xb, xc, 0.03, w1); yanlar(mr, M, kapa(D4(xa, xc, 0.03, w1)), 0, -0.14, R.mermerK); void K1; void K2;
    const cam = (u0, u1, h0, h1) => { pano("daVitrin", M, D4(u0, u1, h0, h1), ZC, B1, (u, h) => [(u - xa) / 2.4, (h - 0.03) / 2.3]); }; cam(xa, xb, w0, w1); kutu(dz, M, (xa + xb) / 2, 0.03, xb - xa, w0 - 0.03, -0.14, -0.012, R.mermerK);
    const br = (u, h, w, b, c = R.bordo, d0 = -0.12, d1 = -0.05) => kutu(dz, M, u, h, w, b, d0, d1, c); br((xa + xb) / 2, w0, xb - xa, 0.05); br((xa + xb) / 2, w1 - 0.05, xb - xa, 0.05); br(xa + 0.025, w0, 0.05, w1 - w0); br(xb - 0.02, 0.03, 0.06, w1 - 0.03); br(xc - 0.03, 0.03, 0.06, w1 - 0.03); br((xb + xc) / 2, hd - 0.02, xc - xb, 0.05); br((xb + xc) / 2, w1 - 0.045, xc - xb, 0.045);
    // Üst panjur ve kapı kanadı
    for (let h = hd + 0.04; h < w1 - 0.06; h += 0.036) { const a = xb + 0.02, b = xc - 0.05; pano(dz, M, D4(a, b, h, h + 0.036), -0.12, kar(R.bordoK, 0.35)); const y = Y("Duz"); y.dort(M(a, h, -0.06), M(b, h, -0.06), M(b, h + 0.03, -0.1), M(a, h + 0.03, -0.1), [0, 0, 1, 0, 1, 0.05, 0, 0.05], R.bordo); }
    { const a = xb + 0.03, b = xc - 0.06, m = (a + b) / 2; cam(a, b, 0.4, hd - 0.02); for (const u of [a + 0.03, b - 0.03]) br(u, 0.05, 0.06, hd - 0.08, kar(R.bordo, 1.1), -0.12, -0.07); br(m, 0.05, b - a, 0.1, R.bordo, -0.12, -0.07); br(m, 0.38, b - a, 0.07, kar(R.bordo, 1.1), -0.12, -0.07); pano(dz, M, D4(a, b, 0.1, 0.4), -0.1, R.bordoK); kutu(dz, M, m, 0.17, b - a - 0.18, 0.17, -0.1, -0.082, R.bordo); br(m, hd - 0.09, b - a, 0.07, kar(R.bordo, 1.1), -0.12, -0.07); S.torna("daYaldiz", M(a + 0.03, 0, -0.05).slice(0, 2), [[0.002, g + 0.95], [0.024, g + 0.96], [0.026, g + 0.98], [0.024, g + 1.0], [0.002, g + 1.01]], 12, B1); }
    // Demir parmaklık: düşey çubuklar, aralarında halkalı iki sıra
    const hal = (u, h, q, z) => { const n = cep ? 8 : 16; let e = null; for (let i = 0; i <= n; i++) { const f = (i / n) * 2 * PI, v = M(u + Math.cos(f) * q, h + Math.sin(f) * q, z); if (e) cubuk(S, bo, e, v, 0.0065, R.demir, 5); e = v; } }, park = (u0, u1, h0, h1, n, sir, z) => { const w = (u1 - u0) / n; for (let i = 0; i <= n; i++) cubuk(S, bo, M(u0 + i * w, h0, z), M(u0 + i * w, h1, z), 0.008, R.demir, 5); for (const h of sir) for (let i = i0(n); i < n; i += 2) hal(u0 + (i + 0.5) * w, h, w * 0.62, z); for (const h of [h0 + 0.01, h1 - 0.01]) cubuk(S, bo, M(u0 - 0.03, h, z), M(u1 + 0.03, h, z), 0.009, R.demir, 6); }, i0 = (n) => (n % 2 ? 0 : 1);
    park(xa + 0.03, xb - 0.04, w0 + 0.0, w1 + 0.02, 19, [1.97, 0.87], 0.03); park(xb + 0.05, xc - 0.07, 0.42, hd - 0.03, 7, [1.62, 0.87], -0.035); for (const [u, h] of [[xa + 0.03, w1 + 0.02], [(xa + xb) / 2, w1 + 0.02], [xb - 0.04, w1 + 0.02], [xc - 0.05, w1 + 0.02]]) { cubuk(S, bo, M(u, h, 0.03), M(u, h + 0.07, 0.03), 0.007, R.demir, 5); cubuk(S, bo, M(u, h + 0.05, 0.03), M(u, h + 0.05, -0.02), 0.007, R.demir, 5); } cubuk(S, bo, M(xb - 0.04, w1 + 0.01, 0.03), M(xc - 0.02, w1 + 0.01, 0.03), 0.009, R.demir, 6); for (const h of [0.95, 1.6]) for (const u of [xa - 0.03, xb]) cubuk(S, bo, M(u, h, -0.02), M(u + 0.05, h, 0.03), 0.008, R.demir, 5);
    // Dam: ince kırmızı saçak, ardında alçak koyu çıkıntı
    kt("daDuz", 0, -D / 2, H, 2 * HW + 0.1, D + 0.1, 0.085, R.kirmizi); kt("daBeton", 0, -D / 2, H + 0.085, 2 * HW + 0.02, D + 0.02, 0.02, R.dam); kt("daDuz", 0.12, -D / 2 - 0.25, H + 0.1, 2 * HW - 0.55, D - 0.9, 0.17, renk("#54302c"));
  }
  function yer() {
    // Kaldırım, boyalı bordür, yan betonlar
    const kay = (a, k) => [a, KE(a) + k]; Y("Beton").duz(pol([[-9, 0.15], [9, 0.15], kay(9, -0.15), kay(4.0, -0.15), kay(-6.3, -0.15), [-9, 0.12]].filter(([a, b]) => b >= 0.1)), null, g - 0.014, R.beton[1], 4); parke(T, "Beton", V, [-7, 9, -0.3, 3.0], 0.2, 0.1, R.parke, { der: 0.004, oyn: 0.004, atla: (a, b) => b > KE(a) - 0.18 || (Math.abs(a) < HW && b < 0) });
    const n = 20; for (let i = 0; i < n; i++) { const a = -7 + i * 0.8, M = hat(kay(a, 0), kay(a + 0.8, 0)), c = [2, 3, 9, 10, 12, 13, 17].includes(i) ? R.sari : sec(R.bord); kutu("daBeton", M, M.l / 2, -0.35, M.l - 0.012, 0.36, -0.15, 0, c); } // yağmur ızgarası
    { const M = hat(kay(2.05, 0.42), kay(2.75, 0.42)), z = -0.112; kt; const y = Y("Duz"); const kr = (u0, u1, d0, d1, c, h) => y.dort(M(u0, h, d1), M(u1, h, d1), M(u1, h, d0), M(u0, h, d0), [0, 0, 1, 0, 1, 1, 0, 1], c); kr(0, M.l, -0.16, 0.2, renk("#6d6a66"), z); for (let i = 0; i < 12; i++) kr(0.05 + i * 0.052, 0.075 + i * 0.052, -0.12, 0.16, renk("#1e1d1d"), z + 0.004); }
    // Sol ve sağdaki alçak bordürlü beton yollar
    for (const [s, a0, a1, b0, b1] of [[-1, HW, HW + 0.82, -0.25, -6.6], [1, HW, HW + 0.95, -0.3, -5.6]]) { const w = a1 - a0, l = b0 - b1; kt("daBeton", (s * (a0 + a1)) / 2, (b0 + b1) / 2, -0.1, w, l, 0.13, R.beton[1]); const m = 7; for (let i = 0; i < m; i++) { if (s < 0 && i === 0) { S.kutu("daBeton", P(s * a1 - 0.12, b0 - 0.3), [t[0] * 0.94 + t[1] * 0.3, t[1] * 0.94 - t[0] * 0.3], g + 0.02, 0.16, 0.7, 0.13, R.beton[2], 1); continue; } kt("daBeton", s * a1, b0 - ((i + 0.5) * l) / m, -0.1, 0.13, l / m - 0.015, 0.3 + 0.02 * r(), sec(R.beton)); } kt("daBeton", (s * (a0 + a1)) / 2, b1, -0.1, w + 0.13, 0.13, 0.3, R.beton[0]); }
    // Servilerin dibindeki kilitli parke sekisi
    { const Z = 0.03, A = [[-2.42, -0.35], [-2.42, -9.0], [-4.5, -9.0], [-5.6, -7.0], [-4.6, -1.0], [-4.1, -0.35]]; Y("Beton").duz(pol([...A].reverse()), null, g + Z - 0.012, R.beton[1], 4); const ic = (a, b) => a < -2.45 && a > (b < -7 ? -5.6 + (-7 - b) * 0.55 : -4.6 + ((b + 1) / 6) * 1.0) && b < -0.4 && b > -8.9; parke(T, "Beton", (a, b, h) => V(a, b, h + Z), [-5.6, -2.4, -9, -0.35], 0.2, 0.16, R.kilit, { der: 0.005, oyn: 0.012, atla: (a, b) => !ic(a, b) }); A.forEach((q, i) => { const e = A[(i + 1) % A.length]; if (i === 0) return; const M = hat(q, e); kutu("daBeton", M, M.l / 2, -0.1, M.l, 0.18, -0.05, 0.05, R.beton[2]); }); }
    // Sağda ağaç dibindeki beton seki
    { const Z = 0.02, y = Y("Beton"); y.duz(pol([[2.5, -5.2], [2.5, -0.2], [5.4, 0.1], [5.6, -1.6], [4.4, -4.6]]), null, g + Z, R.beton[0], 4); for (const [a, b] of [[2.9, -1.2], [3.7, -0.7], [3.3, -2.6]]) kt("daBeton", a, b, 0, 0.6, 0.35, 0.07, sec(R.beton)); }
    // Çim, arkada kurumuş uzun ot
    const yp = Y("Ot"), dis = (a, b) => (a > -5.7 && a < 5.5 && b > -9.1) || b > -0.1; for (let i = 0; i < (cep ? 700 : 5200); i++) { const a = -9 + r() * 18, b = -0.2 - r() * 11.5; if (!dis(a, b)) ot(yp, V(a, b, -0.05), 0.05 + r() * 0.07, r, R.ot, 5); } for (let i = 0; i < (cep ? 500 : 3400); i++) { const a = -11 + r() * 22, b = -11.4 - r() * 6; ot(yp, V(a, b, -0.05), 0.3 + r() * 0.5, r, R.kuru, 6); } for (let i = 0; i < (cep ? 30 : 160); i++) ot(yp, V(-2.38 - r() * 0.08, -0.4 - r() * 6, 0), 0.05 + r() * 0.1, r, R.ot, 5); for (let i = 0; i < (cep ? 20 : 90); i++) { const a = -6.5 + r() * 14; if (Math.abs(a) > HW + 0.1) ot(yp, V(a, 0.05 + r() * 0.12, 0), 0.03 + r() * 0.06, r, R.ot.concat(R.kuru), 4); }
  }
  function agaclar() {
    // Solda iki servi; geniş taçları yolun üstüne sarkar
    igneliAgac(S, "da", P(-3.35, -4.3), g, { H: 11.5, R: 2.35, alt: 0.18, n: cep ? 900 : 3300, boy: 0.8, r, L: R.igne, kabuk: R.govde }); igneliAgac(S, "da", P(-3.9, -5.9), g, { H: 10.4, R: 2.2, alt: 0.24, n: cep ? 700 : 2600, boy: 0.8, r, L: R.igne, kabuk: R.govde }); igneliAgac(S, "da", P(-7.4, -7.6), g, { H: 10.5, R: 2.7, alt: 0.18, n: cep ? 400 : 1400, boy: 0.85, r, L: R.igne, kabuk: R.govde });
    // Sağda iri yapraklı iki ağaç; açılış bakışında levhayı kapatmasın diye dalları sağda tutuldu
    const kol = (p, q, k) => cubuk(S, "daAhsap", V(...p), V(...q), k, R.govde, 8), yp = (a, b, h, q, n) => gurCali(S, "daYaprak", P(a, b), g + h, { R: q, H: q * 1.25, n: cep ? n >> 2 : n, L: R.yaprak, r, boy: 0.13 });
    for (const [a, b, e, u, L] of [[3.4, -3.8, 0.25, 0.3, [[2.6, -3.2, 3.1, 1.1], [3.9, -2.9, 2.9, 1.2], [3.2, -4.6, 3.6, 1.3], [2.4, -4.4, 4.2, 1.2], [4.3, -4.3, 3.8, 1.2], [3.3, -3.4, 4.6, 1.3], [2.5, -3.6, 5.2, 1.4], [3.8, -4.2, 5.6, 1.4], [4.6, -3.4, 2.4, 1.0]]], [4.5, -0.5, 0.35, 0.25, [[5.3, -0.9, 2.7, 1.1], [4.4, -1.4, 3.3, 1.2], [3.6, -0.7, 3.5, 0.95], [5.4, 0.0, 3.6, 1.1], [4.5, -0.3, 4.4, 1.2], [3.5, -1.5, 4.3, 1.1], [4.6, -1.0, 5.4, 1.4], [5.9, -0.8, 4.6, 1.3], [5.6, -1.4, 2.0, 0.9]]]]) { const T1 = [a + e * 0.6, b, 1.5], T2 = [a + e, b + u * 0.3, 2.5]; kol([a, b, -0.2], T1, 0.14); kol([a, b, -0.2], [a, b, 0.12], 0.19); kol(T1, T2, 0.1); for (const [p, q, h, k] of L) { kol(T1, [(T1[0] + p) / 2, (T1[1] + q) / 2, (1.5 + h) / 2 + 0.3], 0.07); kol([(T1[0] + p) / 2, (T1[1] + q) / 2, (1.5 + h) / 2 + 0.3], [p, q, h + 0.5], 0.04); yp(p, q, h, k * 1.12, 1050); } }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 9 && b > -12 && b < KE(a); }); bosalt(S, o, [[-9, 9, -18, 2]]); yapi(); yer(); agaclar(); };
  return o;
}
