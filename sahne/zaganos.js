// ZAĞANOS PAŞA CAMİİ VE TÜRBESİ (Karesi/Balıkesir): 1904'te yenilenen taş-tuğla örgülü kubbeli cami; kıblesinde mermer etekli, siyah ahşap kemerli, camlı sekizgen türbe ve hazire.
// Dayanak: OpenStreetMap sınırları, KÜRE Ansiklopedi'deki külliye tarifi, Commons'taki kırk sekiz fotoğraf (Dosseman CC BY-SA 4.0, Karakalem CC BY 4.0 ve başkaları). Yükseklikler fotoğraf oranından.
// Türbe haritada ayrı çizilmemiştir: yeri, arkasındaki cami cephesinin iki fotoğraftaki ölçeğinden bulundu (caminin 9 m güneyi, eksenin 3 m doğusu).
// Yerel eksen P(a, b): cami ortası (0, 0), a doğuya, b kuzeye (kıble duvarı b = -16.7); h avludan metre.
import { cevre30 } from "./bulut-d-cevre30.js";
import { ccw } from "./yapi.js";
import { zgMalzeme } from "./zaganos-doku.js";
import { zgCami } from "./zaganos-cami.js";
import { zgCevre } from "./zaganos-cevre.js";
import { zgIc, zgCanli } from "./zaganos-ic.js";
import { cevre, duz } from "./mihrisah-ortak.js";
import { P2, kar, cokgen, cubuk, ag, kursunKubbe, renk, B } from "./barok-ortak.js";

export const YR = 16.6, T0 = [3.3, -25.6], AP = 2.72, FT = 0.18, FM = 0.35, ICT = 2.42; // cami yarı eni, türbe ortası, türbe iç yarıçapı, zeminler
export const PENC = { x: 0, w: 1.64, y: 1.44, h: 2.86, dik: 0.74, p: 2 }, KPW = 1.16, KPH = 2.55;
export const KY = renk("#2b211d"), KY2 = renk("#1f1815"), DOG = renk("#54301f"), KUR = renk("#c3c4c2");

export function zaganosPasa(S) {
  const kay = S.t?.kay || [-49.5, -45.9], C = [-73.65 - kay[0], -27.4 - kay[1]], e = [0.9516, 0.3073], f = [-0.3073, 0.9516];
  const P = (a, b) => [C[0] + a * e[0] + b * f[0], C[1] + a * e[1] + b * f[1]], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * f[0] + Y * f[1]]; }, Z = S.ham(...P(3, -30)), Q = (a, b, h) => [...P(a, b), Z + h], TQ = (x, y, h) => Q(T0[0] + x, T0[1] + y, h), sek = (ap) => cokgen(8, ap, -Math.PI / 2).map(([x, y]) => P(T0[0] + x, T0[1] + y)); let kat = Z, sonIc = P(...T0);
  const o = {
    P, ab, Q, TQ, Z, e, f, C, sek, T: P, merkez: P(...T0), yari: 22, on: [-f[0], -f[1]], tepe: 7.6, vakit: "ogle", insanOto: 0, eskiMezar: true, get cep() { return !!S.cep; }, get icKat() { return kat; }, set icKat(k) { kat = k; }, get icMerkez() { return sonIc; }, set icMerkez(q) { sonIc = q; },
    bakis: { u: [0.16 * e[0] - f[0], 0.16 * e[1] - f[1]], e: 0.08, d: 19.5 }, yayDar: [-3, 1], yuru: [...P(3.3, -36), ...P(3.3, -30)], dolu: [ccw([P(-YR, -YR), P(YR, -YR), P(YR, YR), P(-YR, YR)]), sek(3)], alan: [], agac: [], engeller: [], icMalzeme: () => zgMalzeme(S.cep), icCanli: (K, sahne) => zgCanli(o, S, K, sahne)
  };
  zgCevre.hazirla(S, o);
  o.serbest = (x, y) => {
    const [a, b] = ab(x, y), X = a - T0[0], Y = b - T0[1]; kat = Z; const ic = (q) => { for (let i = 0; i < 8; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 4; if (X * Math.cos(t) + Y * Math.sin(t) > q) return false; } return true; };
    // türbe: kapı aralığı, içeride sandukaların önündeki geçit
    if (ic(3.25)) { if (Math.abs(X) < 0.3 && Y < -1.6) { kat = Z + FT; return true; } kat = Z + FT; return ic(ICT - 0.35) && !(X > -1.85 && X < 1.8 && Y > -1.2 && Y < 1.6); }
    if (Math.abs(a) < YR + 0.6 && Math.abs(b) < YR + 0.6) { kat = Z + FM; if (Math.abs(b) < 0.55 && a < -14.4) return true; const m = 15.05; if (Math.abs(a) > m || Math.abs(b) > m) return false; if (Math.abs(Math.abs(a) - 6.6) < 1.45 && Math.abs(Math.abs(b) - 6.6) < 1.45) return false; if (b < -13.6 && Math.abs(a) < 1.7) return false; if (a > -5.9 && a < -4.3 && b < -10.4) return false; if (Math.hypot(a - 4.95, b + 6.1) < 1.1 || (a < -11.2 && b > 3.8 && b < 7.6)) return false; if (b > 9 && Math.abs(a) > 1.4 && b < 15.6) return false; return true; }
    return o.cevreSerbest(a, b);
  };
  o.ziyaret = () => [
    { yol: [Q(12, -48, 4.4), Q(8.5, -46.5, 1.6), Q(5, -44.4, 0.2)], bak: Q(1.6, -22, 5.2), ad: "Zağanos Paşa Külliyesi", yazi: "Fatih Sultan Mehmed'in veziri Zağanos Paşa'nın Balıkesir'de yaptırdığı külliye 1461'de tamamlandı. Vezirin türbesi, camisinin kıble tarafındaki küçük hazirededir." },
    { yol: [Q(3.3, -41.4, 0.9), Q(3.3, -37, 1.7), Q(3.0, -33.6, 1.72)], bak: TQ(0, 0, 3.1), ad: "Türbe", yazi: "Sekizgen türbenin eteği pembe taştan, gövdesi koyu renkli ahşaptandır. Köşelerdeki yivli sütunlar yuvarlak kemerleri taşır; kemerlerin arası bütünüyle camdır. Ahşap kubbesi kurşunla kaplıdır." },
    { yol: [Q(3.3, -30.6, 1.72), TQ(0, -2.9, 1.8), TQ(-0.25, -1.9, 1.78)], bak: TQ(-0.55, 0.75, 1.42), ad: "Huzurda", yazi: "İki sandukadan sarıklı olanı Zağanos Paşa'ya, yanındaki eşi Sitti Nefise Hatun'a aittir. Örtülerin üstünde kelime-i tevhid işlidir. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [TQ(0, -1.9, 1.75), TQ(0.2, -1.8, 1.72)], bak: TQ(-1.2, 0.9, 1.62), ad: "Kavuk", yazi: "Baş ucundaki kalın beyaz sarık vezir kavuğunu andırır. Ahşap korkuluğun köşesinden iri taneli tesbihler sarkar; camdan caminin taş duvarı görünür." },
    { yol: [TQ(0, -1.85, 1.75), TQ(0, -2.9, 1.8), Q(2.3, -31.4, 1.75)], bak: Q(-6, -29.5, 1.6), ad: "Hazire", yazi: "Türbenin batısındaki çimenlikte Osmanlı mezar taşları vardır. Sadrazam Galib Paşa da bu hazirede gömülüdür." },
    { yol: [Q(3.4, -36, 1.8), Q(1.6, -44, 1), Q(-13.8, -39.4, 1), Q(-25, -20, 1.75), Q(-27.5, -10, 1.72)], bak: Q(-18.4, 10.8, 9), ad: "Muvakkithâne ve minare", yazi: "Minarenin dibindeki beş köşeli küçük yapıda namaz vakitleri hesaplanırdı. Minarenin gövdesi yivlidir ve taş bir külahla biter." },
    { yol: [Q(-28, -14, 1.75), Q(-27, -19, 1.75)], bak: Q(-15, -5, 6.2), ad: "Zağanos Paşa Camii", yazi: "İlk cami 1577 ve 1897 depremlerinde ağır hasar gördü. Bugünkü yapı 1904'te mutasarrıf Ömer Ali Bey tarafından eski temeller üzerine yapıldı. Koyu renkli taş sıralarının arasında ince tuğla hatıllar uzanır." },
    { yol: [Q(-22.4, 0.4, 1.75), Q(-17, 0, 2), Q(-10.5, 0.6, 2.05), Q(-1.5, 5.4, 2.05)], bak: Q(0.6, -15, 4.1), ad: "Harim", yazi: "Kare harimi dört kalın paye ile iki yönde uzanan yuvarlak kemerler dokuz bölüme ayırır. Kemer ayaklarını iki sıra demir gergi birbirine bağlar." },
    { yol: [Q(-0.6, -4.5, 2.05), Q(-0.4, -9.4, 2)], bak: Q(0, -15.4, 2.75), ad: "Mihrap", yazi: "Mermer mihrabın iki yanında koyu yeşil çifte sütunlar vardır. Üstünde Âl-i İmrân sûresinin 37. âyetinden “Zekeriyyâ onun yanına, mihraba her girişinde…” anlamındaki bölüm yazılıdır." },
    { yol: [Q(-3.6, -8.4, 2.05), Q(-4.2, -7.0 + 2.6, 2.05), Q(-3.4, 1.8, 1.95)], bak: Q(0.4, -0.6, 17), ad: "Kubbe", yazi: "Ortadaki büyük kubbe sekizgen bir kasnağa oturur. Kasnağın pencereleri göbekteki kalemişlerini aydınlatır; dört köşede ve mihrap önünde daha küçük kubbeler vardır." }
  ];
  o.insan = () => [[...P(T0[0] + 1.35, T0[1] - 1.86), Z + FT, P(T0[0], T0[1] + 0.6), "dua", "ceketli"], [...P(5.6, -34.4), Z, P(3.3, -26), "bagli", "amca", 1], [...P(-23.5, -7.2), Z, P(-17, 0), "bagli", "genc", 1], [...P(8.4, -4.5), Z + FM, P(8.4, -16), "dua", "amca"], [...P(-27.6, 5), Z, P(-18, 9), "bagli", "hanim", 1]];
  o.yap = () => { turbe(); zgCami(S, o); zgCevre(S, o); if (o.oda !== "yok") zgIc(S, o); }; return cevre30(S, o, "zaganos-pasa");

  /* ================= Türbe ================= */
  function turbe() {
    const cep = !!S.cep, k = sek(AP), kd = sek(AP + 0.1), PB = renk("#ab968d"), PBK = renk("#9c867d"), c = P(...T0), D = "zgAhsap", q = PENC;
    k.forEach((p, i) => {
      const n = (i + 1) % 8, F = duz(S, p, k[n], Z), G = duz(S, kd[i], kd[n], Z), kp = i === 0, l = F.l / 2, dl = { x: 0, w: KPW, y: 0.02, h: KPH, dik: 0.001, p: 40 };
      // Pembe taş etek ve denizlik
      G.ds = i * 1.7; if (kp) for (const [a, b] of [[-G.l / 2, -KPW / 2], [KPW / 2, G.l / 2]]) G.ser("zgMermer", [a, b], () => -0.5, () => 1.3, 0, PB); else G.duvar("zgMermer", -0.5, 1.3, [], PB); for (const [x0, x1] of kp ? [[-G.l / 2, -KPW / 2], [KPW / 2, G.l / 2]] : [[-G.l / 2, G.l / 2]]) { G.kut("zgMermer", x0, x1, 1.3, 1.43, -0.42, 0.06, PBK); G.kut("zgMermer", x0, x1, -0.4, 0.12, 0, 0.05, PBK); }
      // Kemerli ahşap gövde
      F.duvar(D, 1.42, 4.72, [{ ...q, y: 1.4201, h: q.h + 0.02 }], KY); F.icYan(D, { ...q, y: 1.43 }, 0, -0.3, KY2, 0); const yay = cevre(q, cep ? 10 : 20).slice(1, -1); F.cerc(D, yay, [[0, 0], [0, 0.05], [0.05, 0.075], [0.1, 0.05], [0.13, 0.05], [0.14, 0]], KY); F.kut(D, -0.08, 0.08, q.y + q.h - 0.02, 4.72, 0, 0.1, KY); F.kut(D, -0.11, 0.11, 4.6, 4.7, 0, 0.13, KY);
      camlik(F, q, kp);
      // Saçak: silmeler, triglifler, dişler
      F.silme(D, 4.62, [[0, 0], [0.08, 0], [0.08, 0.13], [0.12, 0.16], [0.12, 0.42], [0.17, 0.44], [0.17, 0.56], [0.25, 0.58], [0.27, 0.64], [0.48, 0.68], [0.5, 0.78], [0.58, 0.86], [0.61, 0.93]], (a, j) => kar(KY, 0.9 + 0.05 * (j % 3)), { gon: [0.414, 0.414, 0] });
      const nt = 5, L2 = l + 0.05; for (let j = 0; j <= nt; j++) { const x = -L2 + (2 * L2 * j) / nt; if (j < nt || 1) for (const s of cep ? [0] : [-0.055, 0, 0.055]) F.kut(D, x + s - 0.018, x + s + 0.018, 4.8, 5.03, 0.11, 0.15, KY2); } const nd = cep ? 10 : 20; for (let j = 0; j < nd; j++) { const x = -L2 + (2 * L2 * (j + 0.5)) / nd; F.kut(D, x - 0.032, x + 0.032, 5.08, 5.18, 0.16, 0.25, kar(KY, 1.3)); }
      // Kurşun eteğe geçiş
      const w = 0.61 * 0.414, m = cep ? 3 : 6; ag(S.b("kursun"), (a, j) => { const x = -l - w + ((2 * (l + w)) * a) / m, A = F.V(x, 5.55, 0.61), t = Math.atan2(A[1] - c[1], A[0] - c[0]), r = 2.42; return j ? [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), Z + 5.72] : A; }, m, 1, KUR, (a, j) => [a / 4, j / 3]); F.boru("kursun", [[-l - w, 5.55], [l + w, 5.55]], 0.61, 0.03, kar(KUR, 0.8), false, 5);
      sutun(p, i);
    });
    kursunKubbe(S, c, Z + 5.7, 2.44, 2.15, { nk: 16, n: cep ? 28 : 56, r: KUR, kal: 0.018, al: 0 }); S.torna("kursun", c, [[0.16, Z + 7.81], [0.13, Z + 7.93], [0.03, Z + 7.97]], 12, KUR); S.alem(c, Z + 7.87, 0.3);
    if (!cep) for (const r of [0.55, 0.85]) { const t = Math.asin(r); for (let i = 0; i < 40; i++) { const w = (j) => { const u = (j / 40) * P2; return [c[0] + 2.45 * Math.cos(t) * Math.cos(u), c[1] + 2.45 * Math.cos(t) * Math.sin(u), Z + 5.7 + 2.15 * r + 0.01]; }; cubuk(S, "kursun", w(i), w(i + 1), 0.011, kar(KUR, 0.8), 3); } }
    // Kapı: taş çerçeve, içeri açık camlı kanat, eşik ve basamak
    { const F = duz(S, kd[0], kd[1], Z), T = "zgMermer"; for (const s of [-1, 1]) F.kut(T, s * 0.53 - 0.07, s * 0.53 + 0.07, -0.2, KPH, -0.42, 0.05, PB); F.kut(T, -0.6, 0.6, KPH - 0.14, KPH, -0.42, 0.05, PB); F.kut(T, -0.66, 0.66, -0.3, 0.17, -0.5, 0.12, PBK); F.kut(T, -0.95, 0.95, -0.3, 0.09, 0.1, 0.5, kar(PBK, 0.9)); F.kut("zgKaldirim", -0.62, 0.62, 0, 0.03, 0.52, 1.1, renk("#4a4d50"));
      const x = 0.5, V = (t, h, d) => F.V(x - d, h, -0.42 - t), kn = (t0, t1, h0, h1, d0, d1, r) => { const p = [[t0, d0], [t1, d0], [t1, d1], [t0, d1]]; p.forEach((a, i) => { const b = p[(i + 1) % 4]; S.b(D).dort(V(a[0], h0, a[1]), V(b[0], h0, b[1]), V(b[0], h1, b[1]), V(a[0], h1, a[1]), [0, 0, 1, 0, 1, 1, 0, 1], r); }); S.b(D).dort(...p.map((a) => V(a[0], h1, a[1])), [0, 0, 1, 0, 1, 1, 0, 1], r); }; for (const t of [0, 0.2, 0.4, 0.6, 0.74]) kn(t, t + 0.06, 0.2, 2.38, 0, 0.05, DOG); for (const h of [0.2, 0.5, 0.82, 1.2, 1.62, 2.28]) kn(0, 0.8, h, h + 0.1, 0.005, 0.045, DOG); S.b("camIzg").dort(V(0, 0.2, 0.025), V(0.8, 0.2, 0.025), V(0.8, 2.38, 0.025), V(0, 2.38, 0.025), [0, 0, 1, 0, 1, 1, 0, 1], B); cubuk(S, "blAltin", V(0.72, 1.12, 0.05), V(0.72, 1.12, 0.12), 0.012, B, 5); }
  }
  // Köşedeki yivli gömme sütun
  function sutun(p, i) {
    const cep = !!S.cep, t = Math.atan2(p[1] - o.merkez[1], p[0] - o.merkez[0]), c = [p[0] + 0.03 * Math.cos(t), p[1] + 0.03 * Math.sin(t)], D = "zgAhsap", nf = 14, m = nf * (cep ? 2 : 4); S.torna(D, c, [[0.25, Z + 1.43], [0.25, Z + 1.5], [0.21, Z + 1.53], [0.235, Z + 1.58], [0.19, Z + 1.63], [0.185, Z + 1.66]], 20, KY); ag(S.b(D), (a, j) => { const u = (a / m) * P2, r = (0.18 - 0.018 * j) * (1 - 0.13 * Math.abs(Math.sin((a / m) * nf * Math.PI)) ** 0.6 + 0.06); return [c[0] + r * Math.cos(u), c[1] + r * Math.sin(u), Z + (j ? 3.5 : 1.66)]; }, m, 1, (a) => kar(KY, 0.7 + 0.5 * (1 - Math.abs(Math.sin((a / m) * nf * Math.PI))))); S.torna(D, c, [[0.17, Z + 3.5], [0.2, Z + 3.53], [0.17, Z + 3.56], [0.19, Z + 3.66], [0.26, Z + 3.72]], 20, KY); S.kutu(D, c, [Math.cos(t), Math.sin(t)], Z + 3.7, 0.48, 0.48, 0.09, KY); S.kutu(D, c, [Math.cos(t), Math.sin(t)], Z + 3.79, 0.3, 0.34, 0.9, KY); void i;
  }
  // Kemer içi doğrama: kayıtlar, tepede yuvarlak göz ve kesişen kavisler
  function camlik(F, q, kapi) {
    const cep = !!S.cep, D = "zgAhsap", z = -0.13, ys = q.y + q.h - q.dik, w = q.w / 2, g0 = 0.59, X = F.kx(q, 16), alt = (x) => (kapi && Math.abs(x) < g0 - 1e-6 ? KPH - 0.02 : q.y), ust = (x) => { const u = Math.min(1, Math.abs(x - q.x) / w); return ys + q.dik * Math.sqrt(1 - u * u); };
    if (kapi) { for (const [a, b, h] of [[-w, -g0, q.y], [-g0, g0, KPH - 0.02], [g0, w, q.y]]) { const L = [a, ...X.filter((x) => x > a && x < b), b]; F.ser("camIzg", L, () => h, ust, z, B); } } else F.ser("camIzg", X, () => q.y, ust, z, B); void alt;
    const kay = (x0, x1, y0, y1, d = 0.06) => { F.kut(D, x0, x1, y0, y1, z - d / 2, z + d / 2, DOG); F.ser(D, [x0, x1], () => y0, () => y1, z - d / 2, DOG); }; F.cerc(D, cevre(q, cep ? 10 : 20), [[-0.07, z - 0.05], [-0.07, z + 0.05], [0, z + 0.05]], DOG); F.cerc(D, cevre(q, cep ? 10 : 20), [[-0.07, z - 0.05], [0, z - 0.05]], DOG);
    for (const y of [2.52, 3.22, ys - 0.02]) for (const [a, b] of kapi && y < KPH ? [[-w, -g0], [g0, w]] : [[-w, w]]) kay(a, b, y - 0.035, y + 0.035); for (const s of [-1, 1]) { kay(s * 0.47 - 0.03, s * 0.47 + 0.03, kapi ? KPH : q.y, ys); if (kapi) kay(s * 0.62 - 0.03, s * 0.62 + 0.03, q.y, KPH); } if (!kapi) { kay(-0.03, 0.03, 2.52, 3.2); kay(-0.44, 0.44, 2.85, 2.89, 0.04); kay(-w, w, q.y, q.y + 0.07); }
    const yay = (cx, cy, r, t0, t1, n = cep ? 8 : 16) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }), ic = (L) => L.filter(([x, y]) => Math.abs(x) < w && y < ust(x)); F.boru(D, yay(0, ys + 0.44, 0.25, 0, P2), z, 0.028, DOG, false, 4); for (const s of [-1, 1]) { F.boru(D, ic(yay(s * 0.42, ys, 0.42, 0, Math.PI)), z, 0.026, DOG, false, 4); F.boru(D, ic(yay(s * w, ys, 0.62, s > 0 ? Math.PI : 0, s > 0 ? 1.7 : 1.44)), z, 0.026, DOG, false, 4); }
  }
}
