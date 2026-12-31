// AHMED TÂHİR MARAŞÎ KABRİ (Fatih Camii haziresi): boğumlu gri parmaklık içinde mermer kabir; önde yalın, başta yazılı silindir taş, parmaklıkta sarı levha.
// Dayanak: Commons'taki tek serbest fotoğraf (kamera, parmaklık, kapak ve iki taş ondan çözüldü).
// Yazılar: sarı levha fotoğrafta baştan sona okunuyor. Baş taşının satırları okunamadığı için sade dal konuldu.
// Tahminler: kayıttaki nokta hazirenin geneli içindir; kabir, kaynağın söylediği gibi Ahmed Amîş Efendi'nin yanına kondu. Yön kıbleye göredir. Parmaklığın soldaki ve arkadaki uçları, sağdaki komşu kabrin ayrıntısı, ağaçlar ve duvar yaklaşıktır.
// Yerel eksen (M): ön parmaklığın sol köşesi (0, 0); u sağa, d ayak ucundan dışarı.
import { rasgele, tuval, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc, levhaM } from "./cimcime-ortak.js";
import { soMalzeme, orgu } from "./surici-orgu.js";
import { mermerM, yerM, kufekiT, kufekiM } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cali } from "./vezir-ortak.js";
import { cepheM } from "./bulut-k-ortak.js";
import { mezarTakim, satirT } from "./bulut-k-mezar.js";
import { yasli } from "./bulut-c-yas.js";
import { turler } from "./bulut-c-cevre.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { atmMermer: { tane: 0.35, liken: 0.22, iz: 0.35, ton: [0.94, 0.94, 0.93], lk: [0.33, 0.32, 0.28] }, atmSut: { tane: 0.3, liken: 0.16, iz: 0.4, lk: [0.33, 0.32, 0.28] }, atmYazi: { tane: 0.3, liken: 0.16, iz: 0.35, lk: [0.33, 0.32, 0.28] }, atmTas: { tane: 0.5, liken: 0.35, iz: 0.3, lk: [0.33, 0.32, 0.28] } };

const AZ = 62, EU = 1.85, ED = 3.5, ALT = -0.23, KAP = 0.01, YER = -0.34, KU = 0.95, KD = -1.75, PX = -13.9, PY = 16.6; // yön; parmaklığın eni, boyu; döşeme ve kapak üstü; toprak; kabrin ortası; kayıt noktasına göre yeri
const isit = (Q, k) => Q.map((c) => [c[0] * k, c[1] * k, c[2] * k]);
const R = { mer: isit(T_(["#dcdad4", "#d2d0ca", "#e4e2dc"]), 1.15), tas: isit(T_(["#d2c9bb"]), 1.3)[0], gri: T_(["#83878d"])[0], griK: T_(["#6d7278"])[0], siyah: T_(["#23282e"])[0], mavi: T_(["#2c3748"])[0], sari: T_(["#c28a1c"])[0], harp: isit(T_(["#a59f92", "#968f82", "#b2aca0", "#8b8579"]), 1.1), harc: T_(["#8d877b"])[0], yap: T_(["#4e6b2c", "#6b8436", "#3c5524", "#7f9440"]), cim: T_(["#6f9a3a", "#86ad48", "#587f2e", "#98b955"]), sap: T_(["#5a4335"])[0], sedir: isit(T_(["#4a5f45", "#5a704f", "#3d5140", "#6d8058"]), 1.35), govde: isit(T_(["#8b8078", "#786d65"]), 1.35) };
/* ---------- Kaplamalar ---------- */
const levhaT = () => { const [c, x] = tuval(770, 1024), or = (t, y, b, e, f, k) => { x.save(); x.font = f.replace("#", b); x.fillStyle = k; const g = x.measureText(t).width; x.translate(385, y); x.scale(e / g, 1); x.fillText(t, 0, 0); if (b > 80) { x.strokeStyle = k; x.lineWidth = b * 0.085; x.lineJoin = "bevel"; x.strokeText(t, 0, 0); } x.restore(); }; x.fillStyle = "#c58d1d"; x.fillRect(0, 0, 770, 1024); const g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "rgba(255,226,140,.12)"); g.addColorStop(1, "rgba(90,50,0,.12)"); x.fillStyle = g; x.fillRect(0, 0, 770, 1024); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#17161b"; x.beginPath(); x.ellipse(396, 146, 118, 62, 0, PI, 2 * PI); x.bezierCurveTo(520, 215, 470, 222, 396, 222); x.bezierCurveTo(320, 222, 268, 210, 278, 146); x.fill(); x.strokeStyle = "#8a7340"; x.lineWidth = 3; x.beginPath(); x.moveTo(330, 208); x.lineTo(346, 118); x.lineTo(396, 128); x.lineTo(384, 210); x.closePath(); x.moveTo(396, 128); x.lineTo(508, 160); x.stroke();
  or("Kutbu’l-Ârifîn, Gavsu’l Vâsılîn", 282, 42, 494, 'italic 600 #px Georgia, "Times New Roman", serif', "#1b1a1c"); or("MÜRŞİD-İ KÂMİL", 350, 38, 300, "700 #px Arial, Helvetica, sans-serif", "#1b1a1c"); for (const [t, y] of [["AHMED", 466], ["TAHİR", 620], ["MARAŞÎ", 776]]) or(t, y, 158, 428, '700 #px Impact, "Arial Narrow", Arial, sans-serif', "#451019"); or("HZ.", 896, 92, 104, '700 #px Impact, "Arial Narrow", Arial, sans-serif', "#451019"); for (const [a, b] of [[34, 46], [734, 46], [40, 984], [732, 984]]) { x.fillStyle = "#6e6a60"; x.beginPath(); x.arc(a, b, 15, 0, 7); x.fill(); x.fillStyle = "#d8d4c6"; x.beginPath(); x.arc(a - 4, b - 4, 7, 0, 7); x.fill(); } return c; };
const yaziT = () => satirT(620, 1500, Array.from({ length: 11 }, (_, i) => [0.03 + i * 0.086, 0.03 + (i + 1) * 0.086 - 0.008]), { z: "#d9d4c4", k: "#a8914f", cz: "#b39c5c", l: 9, kose: 0.12, kx: 0.03, tohum: 9 });
// Dikine yağmur izli, ince gözenekli mermer
const sutT = () => { const [c, x] = tuval(1024, 1024), r = rasgele(1957); x.fillStyle = "#dcd8cc"; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 520; i++) { const X = r() * 1024, b = 160 + r() * 800, y = r() * 700 - 60, q = x.createLinearGradient(0, y, 0, y + b), k = r() < 0.62 ? "112,108,96" : "250,248,240", e = 0.03 + r() * 0.1; q.addColorStop(0, `rgba(${k},0)`); q.addColorStop(0.3, `rgba(${k},${e})`); q.addColorStop(1, `rgba(${k},0)`); x.fillStyle = q; x.fillRect(X, y, 1.5 + r() * 9, b); } for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.65 ? "rgba(84,80,70,.16)" : "rgba(255,255,250,.2)"; x.fillRect(r() * 1024, r() * 1024, 1 + r() * 3, 1 + r() * 4); } return c; };
const toprakT = () => { const [c, x] = tuval(1024), r = rasgele(1954); x.fillStyle = "#5f5a3c"; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { const g = r(); x.fillStyle = g < 0.55 ? `rgba(104,140,56,${0.2 + r() * 0.45})` : g < 0.8 ? "rgba(62,50,36,.35)" : "rgba(168,158,120,.3)"; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, 2 + r() * 7, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } return c; };
const malz = (cep) => soMalzeme("atm", cep, 1954, (Y) => ({ atmMermer: mermerM(Y, 1954, "#e9e7e1", 0.8), atmSut: levhaM(sutT(), cep, { roughness: 0.75 }), atmYazi: levhaM(yaziT(), cep, { roughness: 0.7 }), atmLevha: levhaM(levhaT(), cep, { roughness: 0.35 }), atmDemir: Mt({ roughness: 0.5, metalness: 0.3 }), atmBoya: Mt({ roughness: 0.55, metalness: 0.15 }), atmToprak: yerM(Y, toprakT()), atmTas: kufekiM(doku(Y(kufekiT(1956, 1.5)), { tam: true })), atmHarc: Mt({ roughness: 1 }), atmOt: Mt({ roughness: 1 }) }));

export function ahmedTahirMarasi(S) {
  const nd = yonV(AZ), nu = [-nd[1], nd[0]], O = [PX - KU * nu[0] - KD * nd[0], PY - KU * nu[1] - KD * nd[1]], cep = !!S.cep, r = rasgele(1954), g = S.ham(PX, PY) - YER, M = cepheM(O, AZ, g), Q = M.q, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8;
  const yer = (x, y, h) => { const [u, d] = M.ters(x, y), e = Math.hypot(Math.max(0, -5 - u, u - 7), Math.max(0, -10 - d, d - 4)), q = Math.min(1, e / 7), z = g + YER - 0.02; return z + (h - z) * q * q * (3 - 2 * q); };
  const o = {
    C: Q(KU, KD), g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: Q(1.25, -1.0), yari: 4, on: yonV(AZ + 26), tepe: 3, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, icMalzeme: () => yasli(malz(cep), YAS), yama: { m: Q(1.2, -3), y: 13 }, yayDar: [-8, 5], yer,
    serbest: (x, y) => { const [u, d] = M.ters(x, y); if (u > -0.2 && u < 5.6 && d > -ED - 0.3 && d < 0.95) return false; return undefined; }, dolu: [[Q(-0.1, 0.1), Q(5.3, 0.1), Q(5.3, -ED), Q(-0.1, -ED)]], sil: (b) => Math.hypot(b.m[0] + 14, b.m[1] - 43) < 5 || Math.hypot(b.m[0] + 42, b.m[1] - 29) < 5, alan: [["cim", [Q(-7, -13), Q(9, -13), Q(9, 0.8), Q(-7, 0.8)]], ["tasZ", [Q(-7, 0.75), Q(9, 0.75), Q(9, 3.2), Q(-7, 3.2)]]],
    agac: [["servi", ...Q(-6, -9.5), 1.4], ["servi", ...Q(7.6, -8), 1.45], ["servi", ...Q(0.4, -11.5), 1.5], ["servi", ...Q(-10, -6), 1.4], ["cam", ...Q(3.8, -12.4), 1.2, "karacam"]], yuru: [...Q(2.6, 3.0), ...Q(1.2, 1.5)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + 26), e: k ? 0.15 : 0.13, d: k ? 7.4 : 5.4 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-0.6, 3.6, 1.45), Wp(0.3, 1.75, 1.35)], bak: M(1.0, 0.95, -1.4), ad: "Ahmed Tâhir Maraşî’nin kabri", yazi: "Kabir Fatih Camii haziresindedir. Vasiyeti üzerine hocası Ahmed Amîş Efendi’nin yanına defnedildi; sağdaki parmaklık onundur. Kabrin yeri ve yönü yaklaşık çizildi." },
    { yol: [Wp(0.35, 1.35, 1.2), Wp(0.24, 0.8, 0.95)], bak: M(0.2, 0.74, 0), ad: "Parmaklıktaki levha", yazi: "Levhada adı yazar. 1885’te Maraş’ta doğan Ahmed Tâhir Memiş Efendi, Halvetî-Şâbânî yolunun şeyhiydi. “Memiş” soyadını hocası Amîş Efendi’ye saygısından aldı." },
    { yol: [Wp(0.4, 0.95, 1.4), Wp(0.5, 1.05, 1.45)], bak: M(0.92, 1.25, -2.9), ad: "Baş taşı", yazi: "Taşta Halvetiyye’nin Şâbâniyye kolundan olduğu ve vefat tarihi yazılıdır. Satırlar fotoğrafta okunamadığı için yerlerine sade dal çizildi. 11 Temmuz 1954’te vefat eden Ahmed Tâhir Efendi’ye burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "atm", { r, L: R.mer, dz: R.mer[0] }), { Y, pano, kutu } = T, Z = mezarTakim(S, "atm", M, { r });
  const yuz = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], N = (s, h, k = 0) => M(a[0] + t[0] * s - t[1] * k, h, a[1] + t[1] * s + t[0] * k); N.l = l; return N; };
  const G = { c: R.gri, c2: R.griK, dip: ALT - 0.08, altKol: ALT + 0.08 };
  // Silindir taş: dipte bilezik ve kabartma yapraklar; üste doğru hafif genişler
  function silindir(u, d, h0, h1, q0, q1, yb, k = 1) { const c = kar(R.tas, k), H = h1 - h0; Z.sil("Sut", u, d, [[q0 * 1.0, h0], [q0 * 1.02, h0 + 0.1], [q0 * 1.06, h0 + 0.11]], c, cep ? 24 : 44, 1, 0.8); Z.yaprakli("Sut", u, d, h0 + 0.11, h0 + yb, (t) => q0 * (1.06 + 0.2 * Math.sin(PI * Math.min(1, t * 1.15)) * (1 - 0.45 * t) + 0.06 * t), c, { kac: 8, der: 0.024 }); Z.sil("Sut", u, d, [[q0 * 1.14, h0 + yb], [q0 * 1.17, h0 + yb + 0.025], [q0 * 1.02, h0 + yb + 0.045], [q0 * 1.01, h0 + yb + 0.06], [q1 * 0.99, h1 - 0.03], [q1 * 0.98, h1 - 0.012], [q1 * 0.9, h1], [0.004, h1 + 0.012]], c, cep ? 26 : 52, 1, 1); void H; }
  function kabir() {
    // Döşeme, kapak taşı, toprak
    Z.blok("Mermer", 0.03, EU - 0.05, -ED + 0.05, -0.02, YER - 0.3, ALT, R.mer[0], 1.7); Z.blok("Mermer", -0.09, EU + 0.09, -ED - 0.09, 0.09, YER - 0.3, ALT - 0.075, kar(R.mer[1], 0.85), 1.7); const a = 0.28, b = 1.7, f = -0.52, e = -3.36, su = 0.62, sv = 1.36, sf = -0.96, se = -2.72;
    Z.kesit("Mermer", a, b, e, f, [[0, ALT], [0, KAP - 0.006], [-0.006, KAP]], R.mer[1], 1.6, 0.12); for (const [p, q, x, y, c] of [[a, b, sf, f, 0], [a, b, e, se, 2], [a, su, se, sf, 1], [sv, b, se, sf, 0]]) Z.ust("Mermer", p + 0.002, q - 0.002, x + 0.002, y - 0.002, KAP, R.mer[c], 1.6); Z.ust("Toprak", su, sv, se, sf, KAP - 0.03, [0.8, 0.72, 0.6], 1.2); for (const [p, q, x, y] of [[su, sv, sf - 0.004, sf], [su, su + 0.004, se, sf], [sv - 0.004, sv, se, sf]]) Z.kesit("Mermer", p, q, x, y, [[0, KAP - 0.04], [0, KAP]], kar(R.mer[1], 0.7));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) cali(S, "atm", Q(su + 0.15 + i * 0.22 + r() * 0.03, sf - 0.16 - j * 0.206), g + KAP - 0.06, { R: 0.13, H: 0.1 + r() * 0.05, n: cep ? 160 : 620, L: R.yap, r, boy: 0.0085, ic: kar(R.yap[2], 0.55) });
    for (const [u, d] of [[0.72, -1.25], [0.78, -1.75], [1.15, -1.4], [0.75, -2.2], [1.1, -2.3]]) for (let k = 0; k < 4; k++) { const w = r() * 6, e2 = 0.05 + r() * 0.1, p = [u + Math.sin(w) * e2, d + Math.cos(w) * e2], h = 0.26 + r() * 0.2; Z.hat("Ot", [M(u, KAP - 0.03, d), M((u + p[0]) / 2 + 0.012, KAP + h * 0.55, (d + p[1]) / 2), M(p[0], KAP + h, p[1])], 0.007, R.sap, 5); }
    silindir(0.985, -0.75, KAP, 2.28, 0.158, 0.206, 0.53, 1); silindir(0.92, -3.0, KAP, 2.37, 0.168, 0.216, 0.55, 1); Z.silYuz("atmYazi", 0.92, -3.0, (h) => 0.17 + ((h - 0.6) / 1.77) * 0.0465, 0.66, 2.27, 2.35, [1.12, 1.12, 1.1]);
  }
  function parmakliklar() {
    const P = [[0, 0], [EU, 0], [EU, -ED / 2], [EU, -ED], [0, -ED], [0, -ED / 2]], K = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]; for (const [u, d] of P) Z.dikme(u, d, YER - 0.1, 1.28, R.gri); for (const [a, b] of K) { const N = yuz(P[a], P[b]); Z.parmak((s, h, k) => N(s + 0.045, h, k), N.l - 0.09, { ...G, ara: 0.158, faz: 1 }); }
    // Sarı levha
    { const N = (s, h, k = 0) => M(s, h, 0.032 + k); kutu("atmBoya", N, 0.186, 0.485, 0.366, 0.515, -0.006, 0.0, kar(R.sari, 0.7)); pano("atmLevha", N, [[0.003, 0.485], [0.369, 0.485], [0.369, 1.0], [0.003, 1.0]], 0.0015, [1.12, 1.12, 1.12], (u, h) => [(u - 0.003) / 0.366, (h - 0.485) / 0.515]); }
    // Yol kenarındaki koyu, alçak parmaklık
    { const N = yuz([-3.4, 0.72], [6.4, 0.72]); Z.parmak(N, N.l, { c: R.siyah, y: 0.53, ara: 0.157, uzun: 0.21, kisa: 0.1, dip: YER - 0.05, altKol: YER + 0.12, q: 0.012, faz: 0 }); for (const u of [-3.4, -0.95, 1.5, 3.95, 6.4]) { Z.blok("Boya", u - 0.035, u + 0.035, 0.685, 0.755, YER - 0.1, 0.66, R.siyah); Z.sil("Boya", u, 0.72, [[0.03, 0.66], [0.05, 0.68], [0.03, 0.7], [0.045, 0.75], [0.03, 0.79], [0.004, 0.84]], R.siyah, 10); } }
  }
  // Sağda hocasının parmaklıklı kabri: yalnız bu fotoğrafta görünen bölümü, yalın biçimde
  function komsuKabir() {
    const a = 2.2, b = 5.1, f = -0.15, e = -3.1; Z.blok("Mermer", a - 0.1, b + 0.1, e - 0.1, f + 0.1, YER - 0.3, -0.12, kar(R.mer[1], 0.92), 1.7); const P = [[a, f], [b, f], [b, (e + f) / 2], [b, e], [a, e], [a, (e + f) / 2]]; for (const [u, d] of P) Z.dikme(u, d, -0.14, 1.28, R.tas); for (let i = 0; i < 6; i++) { const N = yuz(P[i], P[(i + 1) % 6]); Z.parmak((s, h, k) => N(s + 0.045, h, k), N.l - 0.09, { c: R.gri, c2: R.griK, dip: -0.12, altKol: -0.02, ara: 0.16 }); }
    const c = [(a + b) / 2, (e + f) / 2]; for (const [u, d] of P) { const m = cep ? 8 : 16, pt = (t) => { const w = t * PI * 0.5, z = 0.02 + 0.98 * (1 - Math.cos(w)); return M(u + (c[0] - u) * z, 1.5 + 1.45 * Math.sin(w), d + (c[1] - d) * z); }; Z.hat("Demir", [M(u, 1.4, d), ...Array.from({ length: m + 1 }, (_, i) => pt(i / m))], 0.014, R.gri, 5); }
    for (const [d0, d1] of [[-1.45, -0.45], [-2.8, -1.8]]) { Z.blok("Mermer", a + 0.25, b - 0.25, d0, d1, -0.12, 0.24, R.mer[0], 1.6); Z.ust("Toprak", a + 0.75, b - 0.75, d0 + 0.16, d1 - 0.16, 0.244, [0.8, 0.75, 0.6], 1.2); for (let i = 0; i < 6; i++) cali(S, "atm", Q(a + 0.95 + i * 0.2, (d0 + d1) / 2 + (r() - 0.5) * 0.2), g + 0.2, { R: 0.2, H: 0.13, n: cep ? 160 : 420, L: R.yap, r, boy: 0.009, ic: kar(R.yap[2], 0.55) }); }
    silindir(2.85, -2.3, 0.24, 2.12, 0.15, 0.185, 0.45, 0.96); Z.silYuz("atmYazi", 2.85, -2.3, (h) => 0.151 + ((h - 0.75) / 1.36) * 0.035, 0.8, 2.02, 2.3, [1.1, 1.1, 1.06], { yon: 0.0 }); silindir(4.5, -0.95, 0.24, 2.2, 0.15, 0.185, 0.45, 0.96);
  }
  function cevre() {
    // Arkada yüksek, koyu parmaklık; altı alçak taş duvar
    for (const [A, B] of [[[2.75, -4.3], [6.6, -4.3]], [[2.75, -7.6], [2.75, -4.3]]]) { const N = yuz(A, B), l = N.l, m = Math.round(l / 0.2), s = l / m; kutu("atmHarc", N, l / 2, YER - 0.2, l + 0.3, 1.0, -0.16, 0.16, R.harp[0]); for (const h of [0.95, 1.25, 2.3, 2.62, 2.72]) cubuk(S, "atmDemir", N(0, h), N(l, h), 0.017, R.mavi, 4); for (let i = 0; i <= m; i++) { const u = i * s; cubuk(S, "atmDemir", N(u, 0.7), N(u, 2.8), 0.013, R.mavi, 5); const p = N(u, 0); if (i % 2 === 0) S.torna("atmDemir", [p[0], p[1]], [[0.013, g + 2.78], [0.03, g + 2.82], [0.018, g + 2.85], [0.042, g + 2.92], [0.003, g + 3.06]], 7, R.mavi); if (i < m) for (const [y, q] of [[2.46, 0.07], [1.1, 0.07]]) Z.hat("Demir", Array.from({ length: 11 }, (_, k) => N(u + s / 2 + Math.cos((k / 10) * 2 * PI) * q, y + Math.sin((k / 10) * 2 * PI) * q)), 0.008, R.mavi); } for (const u of [0, l / 2, l]) { const [x, y] = M.ters(...N(u, 0)); Z.sil("Demir", x, y, [[0.085, 0.75], [0.085, 1.0], [0.062, 1.04], [0.062, 2.6], [0.09, 2.66], [0.09, 2.78], [0.05, 2.84], [0.08, 2.98], [0.05, 3.1], [0.004, 3.26]], R.mavi, 10); } }
    // Hazirenin arka duvarı ve önündeki taşlar
    orgu(Y("Tas"), Y("Harc"), yuz([-8, -13], [8, -13]), { K: R.harp, harc: R.harc, r, ton: () => 0.82 + r() * 0.3, boy: [0.15, 0.27], en: [0.2, 0.55], g: 0.012, kose: 0.03, oyn: 0.012, kal: [0, 0.03], u0: 0, u1: 16, h0: YER - 0.2, h1: 2.15 }); { const N = yuz([-8, -13], [8, -13]); kutu("atmHarc", N, 8, 2.15, 16.1, 0.12, -0.45, 0.06, R.harp[2]); }
    for (const [u, d, tip] of [[-1.4, -7.5, 0], [0.5, -8.4, 1], [1.7, -6.6, 1], [-3.2, -5.2, 1], [-4.4, -8.6, 0], [2.0, -9.6, 0], [-2.2, -10.2, 1], [5.4, -9.4, 0]]) Z.komsu(u, d, { tip, h: 0.2 + r() * 0.18, tas: 0.8 + r() * 0.4, tz: YER, en: 0.85, boy: 1.9, c: Z.sec(R.mer), ot: R.cim });
    Z.agacG(-0.5, -5.4, YER, { q: 0.21, boy: 8.4, eg: -1.3, c: R.govde[0], yap: R.sedir, alt: 0.46, kac: 12, dag: 1.1 }); Z.agacG(-0.75, -8.9, YER, { q: 0.2, boy: 9, eg: -0.3, c: R.govde[1], yap: R.sedir, alt: 0.42, kac: 12, dag: 1.2 }); Z.agacG(1.35, -9.4, YER, { q: 0.15, boy: 9, eg: 0, c: R.govde[1], yap: R.sedir, alt: 0.3, kac: 13, dag: 1.2 }); Z.agacG(3.4, -8.6, YER, { q: 0.18, boy: 8, eg: 0.4, c: R.govde[1], yap: R.sedir, alt: 0.3, kac: 14, dag: 1.3 });
    Z.ust("Toprak", -6.8, 8.8, -12.9, 0.7, YER + 0.002, [1.1, 1.15, 0.95], 2.4); for (let i = 0; i < (cep ? 380 : 1700); i++) { const u = -6.5 + r() * 15, d = -12.6 + r() * 13.2; if (u > -0.15 && u < 5.3 && d > -ED - 0.15) continue; ot(Y("Ot"), M(u, YER, d), 0.05 + r() * 0.1, r, R.cim, 6); }
  }
  o.yap = () => { turler(S, o); const bos = (x, y) => { const [u, d] = M.ters(x, y); return u > -7.5 && u < 9 && d > -13.6 && d < 8; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); kabir(); parmakliklar(); komsuKabir(); cevre(); };
  void ag; return o;
}
