// AKDEDE SULTAN KABRİ (Ankara, Çankaya, Dikmen sırtı): alçak taş set üstünde yeşil demir parmaklık; içinde bir yazılı baş taşı, ayak ucunda iri yekpare kaya.
// Dayanak: Commons'taki dört fotoğraf (Rubberdoorpost, 2025, CC BY-SA 4.0). Setin boyu taş boylarından, yönü kabir ekseninden ve gölgelerden kestirildi.
// K(a, b): a ayak ucuna (doğu-kuzeydoğu), b arkaya (kuzey-kuzeybatı). h: bozkırdan metre.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele, tuval, doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yaz } from "./bursa-ortak.js";
import { lekele } from "./fatih.js";
import { tasDuvar, ag, ot, gozenekDoku } from "./uc-kumbetler-orgu.js";
import { arac } from "./burmali-minare-ortak.js";
import { Mt, T_, tek } from "./bursevi-hayrani-doku.js";
import { eksen, kar, kari, gur, kirMalzeme, kirOrt, otluk, PI } from "./akdede-orgu.js";

const L2 = 2.5, W2 = 1.9, SK = 0.98, HP = 1.04, FH = 1.5; // yarı boy, yarı en, set, harpuşta üstü, parmaklık
const R = { bej: T_(["#d3c09f", "#cfbb99", "#d8c6a7", "#d1bfa1"]), beyaz: T_(["#cfcabf", "#c8c2b5", "#d3cec4"]), tug: T_(["#93503c", "#8a4836", "#9b5a45", "#8f4c39"]), harp: T_(["#bfa987", "#b6a180", "#c6b393"]), derz: renk("#6f685c"), yesil: renk("#3f6b52"), ot: T_(["#a08c62", "#8d7a52", "#b19d74", "#77683f", "#9a8558"]), otY: T_(["#5d6b34", "#6e7a3f", "#4c5a2b"]) };
const tasY = () => { const w = 640, h = 720, [c, x] = tuval(w, h), r = rasgele(1985); x.fillStyle = "#9da09f"; x.fillRect(0, 0, w, h); lekele(x, w, h, 86, 0.3); for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "50,52,50" : "226,228,226"},${r() * 0.22})`; x.fillRect(r() * w, r() * h, 2, 2); } const g = x.createLinearGradient(0, 0, 0, 170); g.addColorStop(0, "rgba(38,40,36,.62)"); g.addColorStop(1, "rgba(38,40,36,0)"); x.fillStyle = g; x.fillRect(0, 0, w, 170); for (let i = 0; i < 40; i++) { const X = r() * w, q = 40 + r() * 190; x.fillStyle = `rgba(40,42,38,${r() * 0.2})`; x.fillRect(X, 0, 4 + r() * 22, q); }
  const m = "#1c1e1f"; yaz(x, "بسم الله الرحمن الرحيم", w / 2, 175, 500, 96, m); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = m; [["AKDEDENİN", 316, 420], ["RUHU  İÇİN", 420, 390], ["EL  FATİHA", 522, 356], ["18  11  1985", 624, 300]].forEach(([t, Y, e]) => { x.font = "700 92px 'Arial Narrow', Arial, sans-serif"; const q = x.measureText(t).width; x.save(); x.translate(w / 2, Y); x.scale(Math.min(1.2, e / q), 1); x.fillText(t, 0, 0); x.restore(); }); return c; };
let onb = null; unutulacak(() => (onb = null));
function malzeme() {
  if (onb) return onb; const gz = gozenekDoku(), I = (o, f, k) => isle(Mt({ map: gz, ...o }), f, { uv: [4, 4], doy: 0.1, ...k });
  return (onb = { akTas: I({ roughness: 0.92 }, "puruzlu", { guc: 0.35, kabart: 0.5 }), akTugla: I({}, "puruzlu", { guc: 0.6, kabart: 0.9 }), akKaya: I({}, "tas", { guc: 0.75, kabart: 1.7, buyut: 0.45 }), akDemir: Mt({ roughness: 0.6, metalness: 0.15 }), akYazi: tek(tasY(), { roughness: 0.9 }), akOt: Mt({ roughness: 1 }), akToprak: I({ roughness: 1 }, "puruzlu", { guc: 0.7, kabart: 1.2 }), vKak: kirMalzeme(411, { ak: 0.55, nem: 0.9, sol: 0.8 }) });
}
export function akdede(S) {
  let cep = false; // telefon bilgisi sahne kurulduktan sonra gelir; yap() içinde okunur
  const { K, U, ab } = eksen([0, 0], (29 * PI) / 180), g = S.ham(0, 0), r = rasgele(18111985), P = arac(S, { K, U, g, r, n: { tas: "akTas", silme: "akTas", demir: "akDemir", ahsap: "akTas" }, pal: R.bej, koyu: R.beyaz, derz: R.derz }), { DZ, Y, sec, w, dk, kut, kutK } = P;
  const uz = (a, b) => Math.hypot(Math.max(0, Math.abs(a) - L2), Math.max(0, Math.abs(b) - W2));
  const o = {
    merkez: [0, 0], yari: 3.4, on: K(0.3, -1), tepe: 2.9, vakit: "ogle", insanOto: 0, duz: [7, 24], dolu: [dk(-L2, L2, -W2, W2)], engeller: [], T: K, sil: (b) => b.ek && b.d < 66, serbest: (x, y) => (uz(...ab(x, y)) < 0.45 ? false : undefined),
    alan: [["toprak", Array.from({ length: 40 }, (_, i) => { const f = (i / 40) * 2 * PI, q = 27 + 6 * Math.sin(f * 3 + 1) + 3 * Math.sin(f * 7) + 2 * Math.sin(f * 13 + 2); return K(q * Math.cos(f), q * Math.sin(f)); })]], agac: [["cinar", ...K(12.5, 3.5), 0.62], ["cinar", ...K(14.5, 6), 0.42], ["servi", ...K(2, 21), 0.55], ["servi", ...K(4.2, 22), 0.62], ["servi", ...K(6.4, 21.5), 0.5]],
    bakis: { u: K(0.62, -0.92), e: 0.04, d: 7.9 }, yuru: [...K(3.5, -8), ...K(1.2, -3.6)], icMalzeme: malzeme
  };
  o.ziyaret = () => [
    { yol: [w(6.5, -8.5, 2.6), w(4.2, -6, 1.75)], bak: w(0, 0, 1.25), ad: "Akdede Sultan", yazi: "Kabir Çankaya'da, şehre bakan bir bozkır yamacındadır. Üstü açıktır; taştan bir set ile yeşil demir parmaklığın içindedir. Akdede Sultan'ın hayatı hakkında güvenilir bilgi bulunamadı." },
    { yol: [w(1, -4.6, 1.7), w(-1.6, -4.1, 1.6)], bak: w(0.1, -0.5, 1.15), ad: "Taş set ve parmaklık", yazi: "Set, açık renk kesme taşla örülmüş, araya iki sıra tuğla konmuştur. Parmaklığın içinde daha eski bir çevreden kalma alçak direkler de görülür." },
    { yol: [w(-4.6, -1.2, 1.7), w(-3.35, -0.12, 1.62)], bak: w(-1.95, -0.1, 1.45), ad: "Baş taşı", yazi: "Taşta besmelenin altında “Akdedenin ruhu için el Fatiha” yazar. Üzerindeki 18 11 1985 tarihi, taşın konduğu günü gösteriyor olmalıdır." },
    { yol: [w(1.4, -4, 1.7), w(3.9, -1.3, 1.6)], bak: w(1.75, -0.3, 1.38), ad: "Ayak ucundaki kaya", yazi: "Ayak ucunda işlenmemiş, yekpare bir kaya dikilidir. Yüzünü turuncu likenler kaplamıştır. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...K(-3.3, -2.9), S.h(...K(-3.3, -2.9)), K(-0.5, 0), "dua", "amca"]];
  o.yap = () => { cep = !!S.cep; set(); parmaklik(); taslar(); otlar(); }; return o;

  function set() {
    const H = [-0.42, -0.2, 0.0, 0.195, 0.39, 0.475, 0.56, 0.76, SK], KB = [[-L2, -W2], [L2, -W2], [L2, W2], [-L2, W2]];
    KB.forEach((p, i) => { const q = KB[(i + 1) % 4], M = DZ(p, q), l = M.l / 2, tas = (h0, h1, pal, kz) => tasDuvar(Y("akTas"), M, [h0, h1], () => [-l + kz * 0.03, l - kz * 0.03], { r, en: [0.86, 1.18], g: 0.0045, gu: 0.0045, dd: 0.012, derz: R.derz, kal: () => (r() - 0.5) * 0.006, renk: (j, z, u) => kar(kari(sec(pal), sec(R.beyaz), z() * 0.18), 0.95 + z() * 0.07) });
      for (let j = 0; j < 4; j++) tas(H[j], H[j + 1], j < 3 ? R.beyaz : r() < 0.6 ? R.beyaz : R.bej, 0); tas(H[6], H[7], R.bej, 0); tas(H[7], H[8], R.bej, 0);
      tasDuvar(Y("akTugla"), M, [H[4], H[5], H[6]], () => [-l, l], { r, en: [0.2, 0.25], g: 0.007, gu: 0.006, dd: 0.012, derz: kar(R.derz, 1.15), kal: () => (r() - 0.5) * 0.007, renk: (j, z) => kar(sec(R.tug), 0.9 + z() * 0.17) });
      kirOrt(S, "vKak", M, -l, l, -0.12, SK, 0.012, [], B, i * 0.31); });
    // Harpuşta taşları: yer yer kaymış, araları açık
    KB.forEach((p, i) => { const q = KB[(i + 1) % 4], M = DZ(p, q), l = M.l / 2; let u = -l - 0.05; while (u < l) { let e = 0.75 + r() * 0.55; if (l + 0.05 - u - e < 0.45) e = l + 0.05 - u; kut("akTas", M, u + e / 2, SK - 0.004 + r() * 0.008, e - 0.008, HP - SK, -0.36, 0.045 + (r() - 0.5) * 0.024, kar(sec(R.harp), 0.9 + r() * 0.12)); u += e; } for (const e of [-1, 1]) kut("akTas", M, e * (l - 0.02), SK, 0.2, HP - SK + 0.004, -0.1, 0.05, kar(renk("#b09a4c"), 0.95)); });
    // İçerideki toprak: ortası hafif kabarık
    ag(Y("akToprak"), (i, j) => { const a = -L2 + 0.3 + ((2 * L2 - 0.6) * i) / 20, b = -W2 + 0.3 + ((2 * W2 - 0.6) * j) / 16; return w(a, b, HP - 0.03 + 0.1 * Math.cos((a / L2) * 1.5) * Math.cos((b / W2) * 1.5) + 0.03 * gur(a * 2, b * 2)); }, 20, 16, (i, j) => kar(renk("#7d6c4e"), 0.8 + 0.35 * gur(i, j)));
  }
  function parmaklik() {
    const c = R.yesil, X = L2 - 0.12, Z = W2 - 0.12, h0 = HP, KS = [[-X, -Z], [X, -Z], [X, Z], [-X, Z]], ck = () => kar(c, 0.9 + r() * 0.2);
    KS.forEach((p, i) => { const q = KS[(i + 1) % 4], M = DZ(p, q), l = M.l / 2, n = Math.round(M.l / 0.158); kut("akDemir", M, -l, h0, 0.075, FH + 0.03, -0.037, 0.037, c); for (const h of [0.035, 0.8, FH - 0.02]) kut("akDemir", M, 0, h0 + h, M.l, 0.034, -0.017, 0.017, ck()); for (let k = 1; k < n; k++) { const u = -l + (M.l * k) / n; kut("akDemir", M, u, h0 + 0.03, 0.017, FH - 0.03, -0.009, 0.009, ck()); } if (i === 2) for (const u of [-0.75, 0.85]) kut("akDemir", M, u, h0 - 0.02, 0.06, FH, -0.09, -0.03, c); });
    // Eski iç çevrenin kalıntıları
    const V = [[-1.45, -0.78], [0.2, -0.8], [1.25, -0.75], [1.25, 0.8], [0.1, 0.8], [-1.45, 0.78]]; V.forEach(([a, b]) => kutK("akDemir", a, b, h0 - 0.1, 0.06, 0.06, 0.98, kar(c, 0.72))); const cb = (p, q) => cubuk(S, "akDemir", w(...p), w(...q), 0.017, kar(c, 0.72), 4); cb([1.25, -0.75, h0 + 0.87], [1.25, 0.8, h0 + 0.87]); cb([1.25, 0.8, h0 + 0.87], [0.1, 0.8, h0 + 0.86]); cb([-1.45, -0.78, h0 + 0.87], [-1.45, 0.78, h0 + 0.88]); cb([-0.2, 1.3, h0 + FH - 0.06], [1.0, 1.72, h0 + FH + 0.07]);
  }
  function taslar() {
    // Baş taşı: ortası yüksek, omuzları kavisli levha; yazı batı yüzünde
    const M = DZ([-1.99, 0.24], [-1.99, -0.44]), y0 = HP - 0.05, w2 = 0.34, om = 0.62 + 0.15, ts = 0.7 + 0.15, L = [[-w2, 0], [w2, 0], [w2, om - 0.09], ...Array.from({ length: 6 }, (_, i) => { const t = (i / 5) * (PI / 2); return [w2 - 0.09 * (1 - Math.cos(t)), om - 0.09 + 0.09 * Math.sin(t)]; }), [w2 - 0.09, om - 0.015], [w2 - 0.105, ts - 0.012], [w2 - 0.12, ts]], T = [...L, ...L.slice(2).reverse().map(([u, h]) => [-u, h])];
    const N = (u, h, d = 0) => M(u, h + y0, d); N.n = M.n; N.d = M.d; const s = Y("akYazi"), y = Y("akTas"); { const V = T.map((q) => new THREE.Vector2(...q)); for (const [z, ad, yon] of [[0, s, 1], [-0.11, y, -1]]) { const b = ad.p.length / 3, nn = [M.n[0] * yon, 0, -M.n[1] * yon]; V.forEach((q) => ad.v(...N(q.x, q.y, z), nn, z === 0 ? (q.x + w2) / (2 * w2) : q.x / 4, z === 0 ? Math.max(0, (q.y - 0.02) / (ts - 0.02)) : q.y / 4, z === 0 ? B : renk("#8d908e"))); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) ad.i.push(...f.map((i) => i + b)); } } P.yan("akTas", N, [...T, T[0]], 0, -0.11, renk("#b9bab4"));
    // Ayak ucundaki kaya
    // Kökte geniş, yukarı doğru daralıp bir yana yatan; yüzü boyuna yarıklı
    const n = cep ? 40 : 96, m = cep ? 26 : 60, C = [1.72, -0.32], HK = 0.92, bic = (f, t) => { const k = (1 - 0.47 * t ** 1.25) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.86) / 0.14) ** 2.2)), yar = -0.035 * Math.max(0, Math.sin(f * 9 + 1.3 * Math.sin(t * 5))) ** 5 * (1 - t * 0.5), cz = 1 + 0.06 * Math.sin(f * 3 + t * 3) + 0.035 * Math.sin(f * 7 - t * 9) + 0.022 * Math.sin(f * 17 + t * 31) + 0.016 * Math.sin(f * 29 - t * 47) + yar; return [k * cz * 0.25 * Math.sign(Math.cos(f)) * Math.abs(Math.cos(f)) ** 0.75 + 0.03 * t, k * cz * 0.35 * Math.sign(Math.sin(f)) * Math.abs(Math.sin(f)) ** 0.75 + 0.07 * t]; };
    ag(Y("akKaya"), (i, j) => { const f = (i / n) * 2 * PI, t = j / m, q = bic(i === n ? 0 : f, t); return w(C[0] + q[0], C[1] + q[1], HP - 0.12 + HK * t * (1 + 0.05 * Math.sin(f) * t)); }, n, m, (i, j) => { const f = (i / n) * 2 * PI, t = j / m, qx = Math.cos(f) * 1.4, qy = Math.sin(f) * 1.7, v = gur(qx * 3.3 + t * 2, t * 9 + qy * 2, 2) * gur(qx * 7 + qy * 9, t * 23 + qx * 6, 5) + 0.12 * Math.max(0, t - 0.75), c = kar(kari(renk("#bcb5ac"), renk("#8e8a86"), 0.5 * gur(f * 9, t * 5, 3) ** 2), 0.88 + 0.22 * gur(f * 13, t * 23)); return v > 0.4 && t > 0.3 ? kari(c, renk("#a5601c"), Math.min(0.9, (v - 0.4) * 9)) : t < 0.2 ? kari(c, renk("#8f7f58"), 0.35 * (1 - t / 0.2)) : c; }, (i, j) => [(i / n) * 0.55, (j / m) * 0.25]);
    for (let i = 0; i < 16; i++) { const p = K((r() - 0.5) * 9, -2.4 - r() * 3), q = 0.05 + r() * 0.13; S.b("akKaya").geo(new THREE.DodecahedronGeometry(q * 0.8, 0), new THREE.Matrix4().makeTranslation(p[0], S.h(...p) + q * 0.1, -p[1]).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(r() * 3, r() * 3, r()))).multiply(new THREE.Matrix4().makeScale(1.3, 0.7, 1)), kar(renk("#a89d8c"), 0.8 + r() * 0.3)); }
  }
  function otlar() {
    const kuru = [...R.ot, ...R.ot, R.otY[0]], z0 = HP + 0.03;
    otluk(S, "akOt", (z) => { const a = (z() - 0.5) * 4.5, b = (z() - 0.5) * 3.3; return Math.hypot(a - 1.75, b + 0.32) < 0.36 || (Math.abs(a + 2.05) < 0.14 && Math.abs(b + 0.1) < 0.4) || (a < -2.1 && Math.abs(b + 0.1) < 0.5) ? null : K(a, b); }, 900, r, [0.1, 0.31], kuru, 6, () => g + z0);
    otluk(S, "akOt", (z) => { const a = (z() - 0.5) * 2 * (L2 + 0.55), b = (z() - 0.5) * 2 * (W2 + 0.55), u = uz(a, b); return u < 0.06 ? null : K(a, b); }, 1700, r, [0.14, 0.46], kuru, 6);
    otluk(S, "akOt", (z) => { const f = z() * 2 * PI, q = 3 + z() ** 0.8 * 21, a = q * Math.cos(f), b = q * Math.sin(f); return uz(a, b) < 0.3 || (b < -2.4 && b > -5.2 && Math.abs(a) < 5 && gur(a, b, 1) < 0.62) ? null : K(a, b); }, 11000, r, [0.1, 0.34], kuru, 5);
    otluk(S, "akOt", (z) => { const a = (z() - 0.5) * 12, b = -2.6 - z() * 3.2; return gur(a * 0.9, b, 1) < 0.5 ? K(a, b) : null; }, 1500, r, [0.05, 0.12], R.otY, 6);
    for (const [a, b, q, h] of [[-3.1, -2.5, 0.42, 0.7], [-2.6, -2.35, 0.25, 0.45], [2.6, 4.2, 0.6, 0.7], [-1.5, 5.2, 0.9, 0.9], [4.8, 2.6, 0.5, 0.6]]) for (let i = 0; i < (cep ? 12 : 30); i++) { const f = r() * 2 * PI, e = q * Math.sqrt(r()), p = K(a + e * Math.cos(f), b + e * Math.sin(f)); ot(S.b("akOt"), [...p, S.h(...p)], h * (0.6 + r() * 0.5), r, T_(["#7a6c48", "#8c7b54", "#6b6440", "#5a5030"]), 9); }
  }
}
