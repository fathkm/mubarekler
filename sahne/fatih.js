// FATİH SULTAN MEHMED TÜRBESİ (Fatih Camii haziresi, İstanbul)
// Dayanak: OpenStreetMap yapı sınırları ve Wikimedia Commons'taki serbest fotoğraflar (dış, sundurma, iç, kubbe). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu), b onun solu. Türbe on kenarlıdır, barok sundurması kapı yüzüne yaslanır.
import * as THREE from "three";
import { gurultu, rasgele, tuval, doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { renk, B, uz, ccw, ofset, cokgenP, temel, cepheYap, bahce, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { icMalzeme, avize, rumi as dal } from "./hudayi-ic.js";
import { blok, yuz, sekilN, dortN, icKubbe, gul } from "./bursa-ortak.js";
import { mermer, sacak as sacakN, demir, dograma as dogramaN, sebeke, ortu as ortuN, ayet, ustLevha, duvar } from "./fatih-doku.js";
import { fmAvize, fmSarik, fmSamdan, fmPerde, fmKapi } from "./fatih-ic.js";
import { sundurma as sundurmaYap } from "./fatih-sacak.js";
import { cevre30, YES } from "./cevre30.js";

const R = 7, N = 10, AP = R * Math.cos(Math.PI / N), IA = 6.05, IR = IA / Math.cos(Math.PI / N), H1 = 5.34, H = 9.4, HT = 9.55, HD = 10, W0 = 0.6435;
const BA = 4.35, BW = 4.4; // sundurma gövdesi: derinlik, en
const rumi = (x, X, Y, s, a, r1, r2) => dal(x, X, Y, s * 0.56, a, r1, r2);
export const yay = (w, y, h, n = 16) => { const r = w / 2, p = [[-r, y], [r, y]]; for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI; p.push([r * Math.cos(t), y + h - r + r * Math.sin(t)]); } return p; }; // yuvarlak kemerli açıklık

export function fatih(S) {
  const u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], C = [0, 0], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], ab = (x, y) => [x * u[0] + y * u[1], x * v[0] + y * v[1]];
  const TR = (t, r) => P(-t, r), D = cokgenP(C, R, N, W0 + Math.PI / N), G = S.ham(0, 0) + 0.3, cok = (a, b) => { let q = -9; for (let k = 0; k < N; k++) q = Math.max(q, a * Math.cos((k * 2 * Math.PI) / N) + b * Math.sin((k * 2 * Math.PI) / N)); return q; };
  const GOVDE = ccw([P(AP - 0.2, -BW / 2), P(AP + BA, -BW / 2), P(AP + BA, BW / 2), P(AP - 0.2, BW / 2)]);
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = cok(a, b); if (a > AP - 0.3 && a < AP + BA + 0.35 && Math.abs(b) < BW / 2 + 0.25) return a > AP + BA - 0.45 ? Math.abs(b) < 0.72 : Math.abs(b) < BW / 2 - 0.5;
    if (q > AP + 0.45) return undefined; if (a > IA - 0.4 && Math.abs(b) < 0.5) return true; if (q > IA - 0.35) return false; return !(Math.abs(a) < 3.75 && Math.abs(b) < 1.9);
  };
  const o = {
    merkez: C, W: (p, d, h) => [...P(d, p), G + h], yari: 8, on: u, serbest, icKat: G + 0.05, tepe: 15, duz: [24, 44], icMerkez: C, dolu: [D, GOVDE], eskiMezar: true, P, ab, TR, T: P, G,
    yer: (x, y, b) => { const d = Math.hypot(x, y), t = Math.min(1, Math.max(0, (d - 17) / 18)); return b + (G - 0.12 - b) * (1 - t * t * (3 - 2 * t)); },
    sil: (b) => b.A < 260 && uz(b.m || [999, 999], C) < 14,
    alan: [["mermerZ", ccw([P(-13, -11.5), P(24, -11.5), P(24, 12.5), P(-13, 12.5)])]],
    agac: [["cam", ...P(13, -18.5), 1.25], ["cam", ...P(2, -18), 1.15], ["servi", ...P(-3, -16), 1.6], ["servi", ...P(6, -19), 1.8], ["servi", ...P(27, -15.5), 1.5], ["servi", ...P(-9, -17.5), 1.7], ["servi", ...P(0, -25), 1.8], ["cinar", ...P(9, -26), 1.1], ["servi", ...P(17, -28), 1.6], ["servi", ...P(6, 14.5), 1.3], ["cinar", ...P(15, 15.5), 0.95], ["servi", ...P(-7, 14.6), 1.4]],
    vakit: "ogle", yayDar: [-3, 3], bakis: { u: [0.98, 0.2], e: 0.15, d: 21 }, yuru: [...P(17, -5), ...P(12.5, 0)], engeller: [], icMalzeme: fmMalzeme, icCanli: (K, sahne) => canli(o, S, K, sahne)
  };
  const W = (q, h) => [...q, G + h];
  o.ziyaret = () => [
    { yol: [W(P(21, -9), 3.2), W(P(18.5, -8), 1.6)], bak: W(P(5, 0), 4.6), ad: "Hazireden türbeye", yazi: "Türbe, Fatih Camii'nin kıble tarafındadır. İlk yapı 1766 depreminde yıkıldı; bugünkü türbeyi Mimar Mehmed Tahir Ağa yaptı." },
    { yol: [W(P(15.4, -5.4), 1.55), W(P(14.8, -4.6), 1.5)], bak: W(P(9.4, 0.4), 5.6), ad: "Dalgalı saçak", yazi: "Giriş sundurmasının geniş saçağı barok üslubundadır. Alt yüzü altın kabartmalarla süslüdür." },
    { yol: [W(P(12.6, 0), 1.62), W(P(8.6, 0), 1.66), W(P(5.2, 0), 1.68), W(P(4.7, -2.2), 1.7)], bak: W(P(-0.4, 0.5), 1.35), ad: "Huzura giriş", yazi: "İstanbul'u 29 Mayıs 1453'te fetheden Sultan II. Mehmed burada yatar. Türbede başka kabir yoktur." },
    { yol: [W(P(3.9, -2.6), 1.66), W(TR(2.1, -5.2), 1.62)], bak: W(TR(-0.9, 0.2), 1.3), ad: "Sandukası", yazi: "Siyah örtülü sandukanın çevresini gümüş renkli bir şebeke, onu da cam bir bölme kuşatır. Örtünün yazısı fotoğrafta okunamadığından burada dal işlemesiyle gösterildi." },
    { yol: [W(TR(1.9, -4.3), 1.6), W(TR(2.3, -4.1), 1.62)], bak: W(TR(2, 0), 2.15), ad: "Baş ucu", yazi: "Baş ucunda beyaz sarık, iki yanında şamdan durur. Fatih, 3 Mayıs 1481'de sefer yolunda, Gebze yakınlarında vefat etti." },
    { yol: [W(TR(3.4, 2.9), 1.6), W(TR(0.6, 3.4), 1.6)], bak: W(P(5.8, 0.1), 3.4), ad: "Kapının üstü", yazi: "Mermer kapının tepeliğinde “Küllü nefsin zâikatü'l-mevt” yazılıdır: Her nefis ölümü tadacaktır (Âl-i İmrân, 185). Üstteki levha okunamadığından bezemeyle gösterildi." },
    { yol: [W(TR(3.2, 2.6), 1.6), W(TR(1.6, 3.5), 1.5)], bak: W(TR(-0.4, 0.4), 10.4), ad: "Kubbenin içi", yazi: "Kubbe turuncu ve altın renkli bezemelerle kaplıdır. Yuvarlak levhalardaki yazılar burada bezemeyle gösterildi." }
  ];
  o.insan = () => [[...TR(1.9, 2.4), G + 0.05, TR(1.5, 0), "dua", "amca", 1], [...P(13.4, 1.8), S.h(...P(13.4, 1.8)), P(8, 0), "dua", "hanim"], [...P(14.2, 2.6), S.h(...P(14.2, 2.6)), P(8, 0), "bagli", "genc"], [...P(6.5, -10.4), S.h(...P(6.5, -10.4)), P(4, 0), "bagli", "amca"]];
  const KA = [1.75, 1.72, 1.66], T1 = [1.04, 0.965, 0.86], T2 = [0.92, 0.85, 0.75], KU = renk("#8b9095");
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return cok(a, b) > AP + 2 && !(a > 5 && a < 16 && Math.abs(b) < 7); }); dis(); sundurma(); cevre(); ic(S, o); };

  function dis() {
    for (const [c, y] of [[1.25, 0], [0.9, 0.16], [0.55, 0.32]]) { if (y < 0.1) temel(S, "fmTas", ofset(D, c), G + y, T2); S.silme("fmTas", D, G + y - 0.16, 0.16, c, T2); }
    D.forEach((a, i) => {
      const b = D[(i + 1) % N], kapi = i === N - 1, F = yuz(S, a, b, G), l = F.l;
      cepheYap(S, "fmTas", a, b, G, H1, kapi ? [{ x: l / 2, w: 1.5, y: 0, h: 3.12, t: "yuvarlak", c: null, iz: "yok" }] : [{ x: l / 2, w: 1.27, y: 1.39, h: 2.29, t: "duz", c: "#eceae5", cm: "fmTas", cg: 0.17, cik: 0.11, iz: "yok" }], { r: T1, kalin: 0.5, cam: false });
      cepheYap(S, "fmTas", a, b, G + H1, H - H1, [{ x: l / 2, w: 1.08, y: 0.62, h: 2.38, t: "yuvarlak", c: "#eceae5", cm: "fmTas", cg: 0.26, cik: 0.09, iz: "yok" }], { r: T1, kalin: 0.5, cam: false });
      if (!kapi) {
        const h = 2.29, y = 1.39; F.dik("fmGolge", -0.62, 0.62, y, y + h, -0.24); F.dik("fmSebeke", -0.635, 0.635, y, y + h, -0.1);
        F.serit("fmTas", yay(1.66, 3.92, 0.83).slice(1), 0.17, 0.1, { kapali: false, r: T2 }); F.serit("fmTas", yay(1.66, 3.92, 0.83).slice(1), 0.04, 0.15, { kapali: false, r: T1 }); F.kutu("fmTas", 0, 3.76, 0.05, 1.8, 0.07, 0.14, T1); F.kutu("fmTas", 0, 3.83, 0.09, 1.98, 0.1, 0.2, T2); F.kutu("fmTas", 0, 1.13, 0.09, 1.86, 0.11, 0.24, T2); F.kutu("fmTas", 0, 1.04, 0.05, 1.7, 0.09, 0.16, T1);
        for (const [x0, x1, y0, y1] of [[-1.16, 1.16, 4.86, 4.92], [-1.16, -1.1, 1.1, 4.86], [1.1, 1.16, 1.1, 4.86]]) F.kutu("fmTas", (x0 + x1) / 2, y0, 0.035, x1 - x0, y1 - y0, 0.08, T2);
      }
      const Y = H1 + 0.62; F.pano("fmGolge", sekilN(yay(1.06, Y, 2.36)), -0.22); F.pano("fmPetek", sekilN(yay(1.08, Y, 2.38)), -0.12, B); F.serit("fmTas", yay(1.62, Y + 1.5, 0.98).slice(1), 0.08, 0.12, { kapali: false, r: T2 }); F.serit("fmTas", yay(1.86, Y + 1.5, 1.1).slice(1), 0.035, 0.07, { kapali: false, r: T1 });
      // Köşe ayakları: altta ve üstte ayrı kaide ve başlıkla
      const c = a, n = [c[0] / R, c[1] / R], t = [-n[1], n[0]], q = (k) => [c[0] + n[0] * k, c[1] + n[1] * k]; for (const [y, h, L, Kk] of [[0.34, 0.92, 1, 0.56], [1.26, 0.1, 1.1, 0.64], [1.36, 0.14, 0.98, 0.56], [1.5, 0.08, 0.86, 0.48], [1.58, 3.12, 0.72, 0.4], [4.7, 0.08, 0.82, 0.46], [4.78, 0.12, 0.74, 0.42], [4.9, 0.12, 0.92, 0.54], [5.02, 0.14, 1.04, 0.64], [H1 + 0.22, 0.62, 0.94, 0.46], [H1 + 0.84, 0.08, 0.84, 0.4], [H1 + 0.92, 2.72, 0.7, 0.32], [H - 0.6, 0.1, 0.8, 0.4], [H - 0.5, 0.12, 0.9, 0.48], [H - 0.38, 0.14, 1.02, 0.58]]) S.kutu("fmTas", q(-0.12), t, G + y, L, Kk, h, T1);
      for (const [y, h, L, Kk, ad] of [[H1 - 0.18, 0.16, 1.2, 0.86, "fmTas"], [H1 - 0.02, 0.1, 1.34, 1.06, "fmTas"], [H1 + 0.08, 0.05, 1.42, 1.14, "kursun"], [H - 0.24, 0.16, 1.2, 0.86, "fmTas"], [H - 0.08, 0.14, 1.36, 1.1, "fmTas"], [H + 0.06, 0.08, 1.5, 1.26, "kursun"]]) S.kutu(ad, q(-0.12), t, G + y, L, Kk, h, ad === "kursun" ? KU : T1);
    });
    for (const [y, h, c, ad] of [[H1 - 0.18, 0.16, 0.14, "fmTas"], [H1 - 0.02, 0.1, 0.24, "fmTas"], [H1 + 0.08, 0.05, 0.28, "kursun"], [H - 0.24, 0.16, 0.14, "fmTas"], [H - 0.08, 0.14, 0.26, "fmTas"], [H + 0.06, 0.08, 0.34, "kursun"]]) S.silme(ad, D, G + y, h, c, ad === "kursun" ? KU : T1);
    const dk = ofset(D, 0.33), r0 = 5.86; D.forEach((_, i) => { const a = dk[i], b = dk[(i + 1) % N], f = (p) => [p[0] * 0.84, p[1] * 0.84]; S.b("kursun").dort([...a, G + H + 0.14], [...b, G + H + 0.14], [...f(b), G + H + 0.5], [...f(a), G + H + 0.5], [0, 0, 1.4, 0, 1.2, 0.4, 0.2, 0.4]); });
    const KH = 4.5, kes = Array.from({ length: 19 }, (_, i) => { const t = (i / 18) * 1.5708; return [Math.max(0.01, r0 * Math.cos(t)), G + H + 0.42 + KH * Math.sin(t)]; }); S.torna("kursun", C, kes, 64, KA, 10, 0.24);
    for (let i = 0; i < 40; i++) { const t = (i / 40) * 6.2832; let p = null; for (let j = 0; j <= 14; j++) { const e = (j / 14) * 1.46, q = r0 * Math.cos(e) + 0.012, c = [Math.cos(t) * q, Math.sin(t) * q, G + H + 0.43 + KH * Math.sin(e)]; if (p) cubuk(S, "kursun", p, c, 0.032, [1.3, 1.28, 1.24], 5); p = c; } }
    S.alem(C, G + H + KH + 0.36, 1);
  }

  function sundurma() { sundurmaYap(S, { P, G, u, v, AP, BA, BW, GOVDE, T1, T2, yay });
    // Türbenin mermer kapısı sundurmanın içinde
    const I = yuz(S, D[N - 1], D[0], G); I.serit("fmTas", yay(1.5, 0, 3.12).slice(1), -0.2, 0.05, { kapali: false, r: T2 }); for (const e of [-1, 1]) { I.kutu("fmTas", e * 1.12, 0, 0.12, 0.34, 3.4, 0.24, T1); I.kutu("fmTas", e * 1.12, 3.4, 0.14, 0.46, 0.16, 0.32, T2); } I.kutu("fmTas", 0, 3.56, 0.12, 2.75, 0.16, 0.34, T2); I.dik("fmKitabe", -1, 1, 3.82, 4.72, 0.05);
    for (const e of [-1, 1]) { const q = P(AP - 1.02, e * 0.74); S.kutu("icFmAhsap", q, u, G + 0.05, 0.78, 0.06, 2.4); for (const [k, m] of [[0.25, 0.7], [1.1, 0.85]]) S.kutu("icFmAhsap", P(AP - 1.02, e * 0.705), u, G + k, 0.52, 0.03, m, [1.35, 1.3, 1.25]); S.b("fmAltin").geo(new THREE.SphereGeometry(0.045, 10, 8), new THREE.Matrix4().setPosition(...(([x, y]) => [x, G + 1.12, -y])(P(AP - 1.33, e * 0.68)))); }
  }

  function cevre() { // hazirenin yeşil demir parmaklığı ve fenerler
    const yes = "#1c3a34"; bahce(S, "fmTas", [P(-13, -13.6), P(23, -13.6)], 0.55, { par: 1.15, parR: yes, kalin: 0.4, harpusta: "mermer" }); bahce(S, "fmTas", [P(-12, 12.8), P(5, 12.8)], 0.4, { par: 1.05, parR: "#20262a", kalin: 0.35, harpusta: "mermer" }); for (const q of [[17, -11], [-3, -11], [19, 10]]) feneri(S, P(...q));
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    const { P } = o; for (const [a, b, R, H] of [[0, 14.3, 1.3, 4.6], [-5, 14.4, 1.1, 4.0]]) A.fidan(P(a, b), { H, R, n: 1000, b: 0.12, K: YES.gul }); // sağda parmaklığın ardındaki yeşillik
    A.cit([P(-11, -14.4), P(21, -14.4)], { w: 0.7, h: 1.5, sik: 45, b: 0.13, K: YES.koyu }); // solda parmaklığın ardındaki koyu yeşil sıra
  });
}

/* ================= Kaplamalar (tamamı çizim) ================= */
export const ciz = (w, h, ta, f) => { const [c, x] = tuval(w, h); if (ta) { x.fillStyle = ta; x.fillRect(0, 0, w, h); } f(x, w, h, rasgele(1453)); return c; };
export const lekele = (x, w, h, tohum, g) => { const n = 256, v = gurultu(n, tohum), [k, y] = tuval(n), o = y.createImageData(n, n); for (let i = 0; i < n * n; i++) { const a = (v[i] - 0.5) * 2; o.data.set(a > 0 ? [255, 236, 200, a * 255 * g] : [10, 8, 4, -a * 255 * g * 1.4], i * 4); } y.putImageData(o, 0, 0); x.drawImage(k, 0, 0, w, h); };
const petek = () => ciz(512, 1024, null, (x, w, h) => { x.fillStyle = "#dcdad3"; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "destination-out"; const s = 38, dx = s * 1.86, dy = s * 1.61; for (let j = -1; j < h / dy + 1; j++) for (let i = -1; i < w / dx + 1; i++) { const X = i * dx + (j % 2 ? dx / 2 : 0) + 22, Y = j * dy + 30; x.beginPath(); for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3 + Math.PI / 6; x.lineTo(X + s * 0.86 * Math.cos(t), Y + s * 0.86 * Math.sin(t)); } x.fill(); } x.globalCompositeOperation = "source-over"; x.strokeStyle = "#e3e1db"; x.lineWidth = 26; x.beginPath(); x.moveTo(13, h); x.lineTo(13, w / 2); x.arc(w / 2, w / 2, w / 2 - 13, Math.PI, 0); x.lineTo(w - 13, h); x.stroke(); });
const kitabe = () => ciz(1024, 460, "#2c4a3c", (x, w, h) => { x.strokeStyle = "#cda552"; x.lineWidth = 14; x.strokeRect(12, 12, w - 24, h - 24); for (let j = 0; j < 3; j++) for (const i of [0, 1]) { x.lineWidth = 5; x.strokeRect(38 + i * 482, 36 + j * 134, 466, 118); for (let k = 0; k < 5; k++) rumi(x, 85 + i * 482 + k * 92, 95 + j * 134, 0.82, k % 2 ? 0.6 : 3.7, "#cda552", "#e2c47c"); } }); // yazı okunamadığından bezeme
const kubbeN = () => ciz(2048, 2048, "#5a3a1e", (x, n, _, r) => { const m = n / 2, q = (k) => k * m, dai = (k, f) => { x.fillStyle = f; x.beginPath(); x.arc(m, m, q(k), 0, 7); x.fill(); }, hal = (k, w, f) => { x.strokeStyle = f; x.lineWidth = w; x.beginPath(); x.arc(m, m, q(k), 0, 7); x.stroke(); }, don = (N, f) => { for (let i = 0; i < N; i++) { x.save(); x.translate(m, m); x.rotate((i / N) * 6.2832); f(i); x.restore(); } };
  hal(0.965, 46, "#a8772e"); don(120, (i) => { x.fillStyle = i % 2 ? "#e3c684" : "#6b4a1e"; x.beginPath(); x.ellipse(q(0.965), 0, 15, 9, 0, 0, 7); x.fill(); }); hal(0.94, 8, "#d8ab52"); dai(0.92, "#4b2d18"); don(72, () => rumi(x, q(0.885), 0, 0.85, 1.6, "#7a4a22", "#8d6430")); dai(0.85, "#a8431a"); hal(0.85, 10, "#cda050");
  for (let i = 0; i < 900; i++) { const t = r() * 6.28, k = 0.5 + r() * 0.34; x.fillStyle = r() < 0.5 ? "rgba(40,44,60,.65)" : "rgba(214,160,80,.5)"; x.beginPath(); x.ellipse(m + q(k) * Math.cos(t), m + q(k) * Math.sin(t), 13, 5, r() * 6, 0, 7); x.fill(); }
  don(6, () => { x.translate(q(0.69), 0); x.fillStyle = "#c98f45"; x.beginPath(); x.ellipse(0, 0, 70, 178, 0, 0, 7); x.fill(); x.fillStyle = "#e3c98f"; x.beginPath(); x.ellipse(0, 0, 58, 162, 0, 0, 7); x.fill(); x.fillStyle = "#34414f"; x.beginPath(); x.ellipse(0, 0, 46, 146, 0, 0, 7); x.fill(); for (let k = -3; k <= 3; k++) gul(x, 0, k * 38, 20, k % 2 ? ["#b9683a", "#cf9a5c", "#e8d39a"] : ["#7f8f6a", "#a8b186", "#d8c08a"], k); });
  x.save(); x.translate(m, m); x.rotate(Math.PI / 6); x.translate(-m, -m); don(6, () => { x.translate(q(0.69), 0); gul(x, 0, 0, 104, ["#c1702f", "#8a3214", "#e2b765"]); gul(x, 0, 0, 58, ["#e0a850", "#a8511f", "#f0d490"]); for (let k = 0; k < 8; k++) rumi(x, 128 * Math.cos(k * 0.785), 128 * Math.sin(k * 0.785), 0.95, k * 0.785 + 1.5, "#d3a24c", "#39443a"); }); x.restore();
  don(12, (i) => { x.fillStyle = "#c79a3e"; x.save(); x.translate(q(i % 2 ? 0.8 : 0.57), q(i % 2 ? 0 : 0.0)); x.rotate(0.7); x.beginPath(); x.ellipse(0, 0, 34, 20, 0, 0, 7); x.fill(); x.restore(); });
  dai(0.5, "#b57a34"); dai(0.485, "#e2c07a"); dai(0.47, "#b2431b"); for (let i = 0; i < 260; i++) { const t = r() * 6.28, k = 0.2 + r() * 0.26; x.fillStyle = r() < 0.5 ? "rgba(44,60,40,.75)" : "rgba(230,180,90,.55)"; x.beginPath(); x.ellipse(m + q(k) * Math.cos(t), m + q(k) * Math.sin(t), 12, 5, r() * 6, 0, 7); x.fill(); }
  don(6, () => { x.save(); x.translate(q(0.5), 0); gul(x, 0, 0, 38, ["#e4cb92", "#b98a45", "#8c6a3c"]); x.restore(); for (const s of [-1, 1]) for (const [f, l] of [["#6b3a16", 34], ["#dcb562", 24], ["#f0dca4", 9]]) { x.strokeStyle = f; x.lineWidth = l; x.lineCap = "round"; x.beginPath(); x.moveTo(q(0.24), s * 14); x.bezierCurveTo(q(0.3), s * 30, q(0.33), s * 120, q(0.4), s * 118); x.bezierCurveTo(q(0.45), s * 112, q(0.44), s * 50, q(0.4), s * 62); x.stroke(); } });
  dai(0.215, "#2f4a2c"); x.fillStyle = "#e0bd72"; x.beginPath(); for (let i = 0; i < 24; i++) { const t = (i / 24) * 6.2832, k = q(i % 2 ? 0.135 : 0.21); x.lineTo(m + k * Math.cos(t), m + k * Math.sin(t)); } x.fill(); dai(0.125, "#d9c28d"); don(24, (i) => { x.fillStyle = i % 2 ? "#a8431a" : "#6f7b5a"; x.beginPath(); x.ellipse(q(0.108), 0, 13, 7, 0, 0, 7); x.fill(); }); dai(0.092, "#c0641f"); hal(0.06, 5, "#eac77c"); hal(0.03, 5, "#eac77c"); lekele(x, n, n, 77, 0.1); });
const vitray = () => ciz(512, 1024, "#f4f7fa", (x, w, h) => { const K = ["#8a1f2a", "#d8a22e", "#1f5fa0", "#2d7a4a", "#6b3f8f"]; const yol = (m) => { x.beginPath(); x.moveTo(m, h - m); x.lineTo(m, w / 2); x.arc(w / 2, w / 2, w / 2 - m, Math.PI, 0); x.lineTo(w - m, h - m); x.closePath(); }; x.strokeStyle = "#46331c"; for (let i = 0; i < 11; i++) for (const s of [0, 1]) { x.fillStyle = K[(i + s * 2) % 5]; x.fillRect(s ? w - 74 : 14, 262 + i * 70, 60, 62); } for (let i = 0; i < 9; i++) { const t = Math.PI + ((i + 0.5) / 9) * Math.PI; x.fillStyle = K[i % 5]; x.beginPath(); x.arc(w / 2 + 212 * Math.cos(t), w / 2 + 212 * Math.sin(t), 33, 0, 7); x.fill(); } for (const [m, l] of [[8, 18], [82, 12]]) { x.lineWidth = l; yol(m); x.stroke(); } x.lineWidth = 9; for (let i = 0; i < 12; i++) for (const X of [14, w - 74]) { x.beginPath(); x.moveTo(X, 258 + i * 70); x.lineTo(X + 60, 258 + i * 70); x.stroke(); } x.strokeRect(150, 330, 212, 470); for (const Y of [330, 565, 800]) { x.beginPath(); x.moveTo(82, Y); x.lineTo(w - 82, Y); x.stroke(); } for (const Y of [230, 900]) { x.beginPath(); x.ellipse(w / 2, Y, 80, 60, 0, 0, 7); x.stroke(); } });
export const perde = () => ciz(512, 1024, "#5d0d18", (x, w, h, r) => { for (let X = 0; X < w; ) { const l = 18 + r() * 30, g = x.createLinearGradient(X, 0, X + l, 0); g.addColorStop(0, "rgba(20,0,4,.75)"); g.addColorStop(0.45, "rgba(170,34,50,.45)"); g.addColorStop(1, "rgba(20,0,4,.6)"); x.fillStyle = g; x.fillRect(X, 0, l + 1, h); X += l; } });
const madalyon = () => ciz(256, 256, null, (x) => { x.fillStyle = "#b98e42"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = "#0f1412"; x.beginPath(); x.arc(128, 128, 110, 0, 7); x.fill(); for (let i = 0; i < 6; i++) { x.save(); x.translate(128, 128); x.rotate((i * Math.PI) / 3); rumi(x, 56, 0, 0.95, 0.9, "#c79a48", "#e2c47c"); x.restore(); } });

let onb = null; unutulacak(() => (onb = null));
export function fmMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, ...o }), ic = (o) => { const m = Y(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; }, tek = (c) => doku(c, { tekrar: false });
  return (onb = { ...icMalzeme(), fmTas: isle(Y({ map: doku(mermer()), roughness: 0.62 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.35, doy: 0.1 }), fmTasK: Y({ color: "#c9b48a", roughness: 0.8 }), fmBas: Y({ color: "#b59a63", roughness: 0.6, metalness: 0.25 }), fmDogOn: Y({ map: tek(dogramaN(true, 3.42, 5.1)), alphaTest: 0.5, roughness: 0.45 }), fmDogYan: Y({ map: tek(dogramaN(false, 2.42, 4.15)), alphaTest: 0.5, roughness: 0.45 }),
    fmGolge: Y({ color: "#14161a", roughness: 0.3 }), fmPetek: Y({ map: tek(petek()), alphaTest: 0.5, roughness: 0.9 }), fmSebeke: Y({ map: tek(demir()), alphaTest: 0.45, roughness: 0.5, metalness: 0.35 }), fmBronz: Y({ color: "#6a4a20", roughness: 0.45, metalness: 0.6 }), fmMaun: Y({ color: "#4f2613", roughness: 0.38 }), fmCam: Y({ color: "#1c2226", transparent: true, opacity: 0.62, roughness: 0.06, metalness: 0.25, depthWrite: false }), fmAltin: Y({ color: "#c79a3c", metalness: 0.85, roughness: 0.38 }), fmSacak: Y({ map: tek(sacakN()), roughness: 0.7 }), fmKitabe: Y({ map: tek(kitabe()), roughness: 0.6 }),
    icFmMaun: ic({ color: "#5a2f1c", roughness: 0.5 }), icFmDuvar: ic({ map: tek(duvar(HT)), color: "#8d7f6d", roughness: 0.72, metalness: 0.1 }), icFmKubbe: ic({ map: tek(kubbeN()), roughness: 0.75, metalness: 0.05 }), icFmHali: isle(ic({ color: "#b51d2c", roughness: 1 }), "hali", { uv: [1.6, 1.6], guc: 0.7, kabart: 0.7, doy: 0.1 }), icFmVitray: ic({ map: tek(vitray()), emissiveMap: tek(vitray()), emissive: "#ffffff", emissiveIntensity: 1, roughness: 0.4 }), icFmPerde: ic({ map: tek(perde()), roughness: 0.95 }), icFmGun: ic({ color: "#ffffff", emissive: "#e8f0fb", emissiveIntensity: 1.3 }), icFmYaldiz: ic({ color: "#a37c3a", metalness: 0.75, roughness: 0.42 }), icFmMermer: ic({ map: doku(blok(1773, ["#dedcd6", "#d4d3cf", "#e4e2dc"], { sira: 5, w0: 1, w1: 2, derz: "#b8b6b0", dg: 2, yas: 0.1, damar: 7 })), roughness: 0.35 }), icFmAhsap: ic({ color: "#8a4f28", roughness: 0.5 }), icFmKadife: ic({ roughness: 0.95 }), icFmOrtu: ic({ map: tek(ortuN()), roughness: 0.7 }), icFmGumus: ic({ map: doku(sebeke()), alphaTest: 0.4, metalness: 0.9, roughness: 0.3 }), icFmKris: ic({ color: "#eef6fa", metalness: 0.25, roughness: 0.05, emissive: "#fff1dc", emissiveIntensity: 0.18 }), icFmFanus: new THREE.MeshStandardMaterial({ color: "#f3f8fa", transparent: true, opacity: 0.4, roughness: 0.05, metalness: 0.1, vertexColors: true, side: THREE.DoubleSide, depthWrite: false, emissive: "#ffe8c8", emissiveIntensity: 0.3 }), icFmIsil: ic({ color: "#fff6e6", emissive: "#fff0d8", emissiveIntensity: 1.1 }), icFmAyet: ic({ map: tek(ayet()), roughness: 0.5 }), icFmLevha: ic({ map: tek(ustLevha()), roughness: 0.5 }), icFmMetal: ic({ color: "#c9ccd0", metalness: 1, roughness: 0.22 }), icFmSarik: ic({ color: "#f3f1ea", roughness: 0.95 }), icFmMad: ic({ map: tek(madalyon()), alphaTest: 0.5, roughness: 0.5 }), icFmCam: new THREE.MeshStandardMaterial({ color: "#e3eef2", transparent: true, opacity: 0.05, roughness: 0.04, metalness: 0.15, vertexColors: true, side: THREE.DoubleSide, depthWrite: false }), icFmMum: ic({ color: "#efe3c4", roughness: 0.6 }) });
}

/* ================= İç mekân ================= */
function ic(S, o) {
  const { TR, G, P } = o, y0 = G + 0.05, C = o.merkez, I = cokgenP(C, IR, N, W0 + Math.PI / N), hd = P(-1, 0), rd = P(0, 1);
  S.b("icFmHali").duz(ofset(I, 0.12), null, y0, B); S.b("icFmHali").dort([...P(IA - 0.1, -0.75), y0 + 0.002], [...P(AP + BA - 0.3, -0.75), y0 + 0.002], [...P(AP + BA - 0.3, 0.75), y0 + 0.002], [...P(IA - 0.1, 0.75), y0 + 0.002], [0, 0, 4, 0, 4, 1, 0, 1]);
  for (let i = 0; i < N; i++) {
    const F = yuz(S, I[(i + 1) % N], I[i], y0), l = F.l, kapi = i === N - 1, w = l / 2, dl = [yay(1.1, 5.97, 2.46).slice().reverse()]; dl.push(kapi ? yay(1.42, 0, 3.1).slice().reverse() : dortN(-0.62, 0.62, 0.9, 3.4).reverse()); F.pano("icFmDuvar", sekilN(dortN(-w, w, 0, HT), dl), 0);
    F.pano("icFmVitray", sekilN(yay(1.1, 5.97, 2.46)), -0.2); F.kutu("icFmMermer", 0, 5.88, 0.03, 1.36, 0.09, 0.12, renk("#b3a08a")); F.serit("icFmMermer", yay(1.1, 5.97, 2.46).slice(1).reverse(), -0.13, 0.03, { kapali: false, r: renk("#b3a08a") }); for (const e of [-0.55, 0.55]) F.kutu("icFmMermer", e, 5.97, -0.1, 0.02, 1.9, 0.22);
    // Pencereler arası kemerler ve yaldızlı kordon
    { const nk = Array.from({ length: 19 }, (_, k) => { const t = Math.PI * (k / 18); return [(w - 0.1) * Math.cos(t), 7.62 + 1.72 * Math.sin(t)]; }); for (let k = 1; k < nk.length; k++) cubuk(S, "icFmYaldiz", F.V(...nk[k - 1], 0.05), F.V(...nk[k], 0.05), 0.045, B, 7); for (const e of [-1, 1]) cubuk(S, "icFmYaldiz", F.V(e * (w - 0.08), 0.75, 0.05), F.V(e * (w - 0.08), 7.62, 0.05), 0.05, B, 7); for (const e of [-1, 1]) { F.kutu("icFmYaldiz", e * (w - 0.1), 7.5, 0.08, 0.24, 0.16, 0.16); F.kutu("icFmYaldiz", e * (w - 0.1), 0.72, 0.08, 0.22, 0.12, 0.14); } }
    if (kapi) fmKapi(S, F, yay);
    else { F.dik("icFmGun", -0.62, 0.62, 0.9, 3.4, -0.3); for (const e of [-0.57, 0, 0.57]) F.kutu("icFmMaun", e, 0.9, -0.24, 0.1, 2.5, 0.08); for (const y of [0.9, 1.7, 2.5, 3.32]) F.kutu("icFmMaun", 0, y, -0.24, 1.24, 0.09, 0.08); F.kutu("icFmMermer", 0, 0.8, 0.03, 1.5, 0.1, 0.3); F.kutu("icFmAhsap", 0, 0.9, -0.14, 1.24, 0.54, 0.06); F.kutu("icFmAhsap", 0.32, 1.44, -0.14, 0.6, 1.96, 0.05); for (const y of [1.52, 2.14, 2.76]) F.kutu("icFmAhsap", 0.32, y, -0.105, 0.42, 0.52, 0.03, [1.35, 1.3, 1.25]); fmPerde(S, F); }
    // Köşe madalyonları
    { const c = I[i], n = [-c[0] / IR, -c[1] / IR], t = [-n[1], n[0]], m = [c[0] + n[0] * 0.2, c[1] + n[1] * 0.2], s = 0.36, y = y0 + 8.95, d = 0.1; S.b("icFmMad").dort([m[0] + t[0] * s, m[1] + t[1] * s, y - s], [m[0] - t[0] * s, m[1] - t[1] * s, y - s], [m[0] - t[0] * s + n[0] * d, m[1] - t[1] * s + n[1] * d, y + s], [m[0] + t[0] * s + n[0] * d, m[1] + t[1] * s + n[1] * d, y + s], [0, 0, 1, 0, 1, 1, 0, 1]); }
  }
  // Kemer üstü kuşak, yaldızlı çember ve kubbe
  { const n = 80, RK = 5.5, alt = (t) => { const k = (2 * Math.PI) / N; let e = (((t - W0) % k) + k) % k; if (e > k / 2) e -= k; const r = IA / Math.cos(e); return [r * Math.cos(t), r * Math.sin(t)]; }; for (let i = 0; i < n; i++) { const t = (i / n) * 6.2832, s = ((i + 1) / n) * 6.2832, a = alt(t), b = alt(s), c = [RK * Math.cos(t), RK * Math.sin(t)], d = [RK * Math.cos(s), RK * Math.sin(s)]; S.b("icFmKadife").dort([...a, y0 + HT], [...b, y0 + HT], [...d, y0 + HD], [...c, y0 + HD], [0, 0, 1, 0, 1, 1, 0, 1], renk("#5a4322")); } S.torna("icFmYaldiz", C, [[RK, y0 + HD - 0.06], [RK - 0.14, y0 + HD], [RK - 0.17, y0 + HD + 0.1], [RK - 0.08, y0 + HD + 0.18], [RK, y0 + HD + 0.2]], 80); icKubbe(S, "icFmKubbe", C, y0 + HD + 0.05, RK, 3.6); }
  fmAvize(S, TR(0.12, 0), y0 + 2.72, y0 + HD + 3.55); for (let i = 0; i < N; i += 2) { const c = I[i], k = 0.965, q = [c[0] * k, c[1] * k]; S.torna("icFmYaldiz", q, [[0.02, y0 + 6.5], [0.07, y0 + 6.55], [0.03, y0 + 6.62]], 10); S.torna("icFmIsil", q, [[0.03, y0 + 6.62], [0.06, y0 + 6.7], [0.05, y0 + 6.78], [0.005, y0 + 6.84]], 10); }

  // Sanduka
  { const L = 2.35, w = 0.78, hb = 0.3, hy = 1.55, hs = 2.25, sy = renk("#2e2f35"), q = (t, r, h) => [...TR(t, r), y0 + h], uv = [0, 0, 1, 0, 1, 1, 0, 1], yz = (ad, a, b, c, d, r = B, m = uv) => S.b(ad).dort(a, b, c, d, m, r);
    S.kutu("icFmMermer", TR(0, 0), hd, y0, 7.1, 3.36, 0.1); S.kutu("icFmMermer", TR(0, 0), hd, y0 + 0.1, 2 * L + 0.3, 2 * w + 0.26, hb - 0.1);
    for (const s of [-1, 1]) { yz("icFmKadife", q(-L, s * w, hb), q(L, s * w, hb), q(L, s * w * 0.95, hy), q(-L, s * w * 0.95, hy), sy); yz("icFmOrtu", ...(s > 0 ? [q(L, w * 0.96, hy), q(-L, w * 0.96, hy), q(-L, 0.04, hs), q(L, 0.04, hs)] : [q(-L, -w * 0.96, hy), q(L, -w * 0.96, hy), q(L, -0.04, hs), q(-L, -0.04, hs)])); const e = s * L; yz("icFmKadife", q(e, w, hb), q(e, -w, hb), q(e, -w * 0.95, hy), q(e, w * 0.95, hy), sy); yz("icFmKadife", q(e, w * 0.95, hy), q(e, -w * 0.95, hy), q(e, -0.04, hs), q(e, 0.04, hs), sy); cubuk(S, "icFmKadife", q(-L, s * w * 0.96, hy), q(L, s * w * 0.96, hy), 0.02, sy, 6); }
    cubuk(S, "icFmKadife", q(-L, 0, hs), q(L, 0, hs), 0.05, sy, 8);
    { const c = TR(L - 0.16, 0), y = y0 + hs; S.kutu("icFmKadife", c, hd, y - 0.3, 0.34, 0.34, 0.32, sy); S.torna("icFmKadife", c, [[0.16, y], [0.15, y + 0.3], [0.17, y + 0.36]], 20, sy); fmSarik(S, c, y + 0.34, hd); S.torna("icFmKadife", c, [[0.13, y + 0.86], [0.11, y + 0.96], [0.01, y + 0.99]], 14, renk("#5a1a20")); }
    // Gümüş şebeke, cam bölme ve şamdanlar
    const X = 2.7, Z = 0.98, hz = 1.4, n1 = 21, n2 = 8, sb = (a, b, n) => { const p = y0 + 0.1; S.b("icFmGumus").dort([...a, p], [...b, p], [...b, p + hz], [...a, p + hz], [0, 0, n, 0, n, 1, 0, 1]); }; for (const s of [-1, 1]) for (const k of [0, 0.025]) { sb(TR(-X, s * (Z + k)), TR(X, s * (Z + k)), n1); sb(TR(s * (X + k), -Z), TR(s * (X + k), Z), n2); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = TR(a * X, b * Z); S.torna("icFmMetal", c, [[0.06, y0 + 0.1], [0.04, y0 + 0.22], [0.034, y0 + 1.02], [0.055, y0 + 1.1], [0.03, y0 + 1.2], [0.05, y0 + 1.3], [0.005, y0 + 1.46]], 12); }
    const GX = 3.5, GZ = 1.62; for (const s of [-1, 1]) { for (const [a, b] of [[TR(-GX, s * GZ), TR(GX, s * GZ)], [TR(s * GX, -GZ), TR(s * GX, GZ)]]) { S.b("icFmCam").dort([...a, y0 + 0.1], [...b, y0 + 0.1], [...b, y0 + 2.6], [...a, y0 + 2.6], uv); cubuk(S, "icFmMetal", [...a, y0 + 0.1], [...b, y0 + 0.1], 0.025); } for (const e of [-GX, 0, GX]) cubuk(S, "icFmMetal", [...TR(e, s * GZ), y0], [...TR(e, s * GZ), y0 + 2.6], 0.022, B, 10); }
    for (const e of [-1, 1]) fmSamdan(S, TR(3.08, e * 1.2), y0 + 0.1);
  }
}

function canli(o, S, K, sahne) {
  const M = fmMalzeme(), g = o.G, isik = new THREE.SpotLight("#ffe9cc", 0, 18, 1.2, 0.8, 1.4); isik.position.set(0.4, g + 9.6, 0.4); isik.target.position.set(0, g, 0); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.8; isik.shadow.camera.far = 12; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#ffdca8", o.TR(0.2, 0), 5.8, 12, 19], ["#ffe6c4", o.TR(-2.2, -3.2), 3.4, 2.6, 9], ["#ffe6c4", o.TR(2.4, 3.2), 3.4, 2.6, 9]].map(([r, c, h, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.35); l.position.set(c[0], g + h, -c[1]); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [a, b] = o.ab(x, y); return h > g - 0.5 && h < g + 14.2 && (Math.hypot(a, b) < 6.25 || (Math.abs(b) < 2.5 && a > 0 && a < AP + 0.1)); },
    zaman(z) { const e = z.gece > 0.7 ? 1.35 : z.gece > 0.1 ? 1.15 : 1; isik.userData.g = 17 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icFmGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.3; M.icFmVitray.emissiveIntensity = z.gece > 0.7 ? 0.05 : 1; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 17 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 80, rt)), c = o.TR(-2.6, -2.8); kam.position.set(c[0], g + 3, -c[1]); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 0.62 : 0.6; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
