// Gazi Osman Paşa Türbesi'nin kubbe eteğindeki kûfî kuşak. Harfler, fotoğrafta görünen bölümün çizgi üslubuyla tek tek çizildi:
// kısa gövdeler, boydan boya uzayan çift elif-lamlar, bunların yanındaki küçük halkalar. Metin: besmele ve Âyetü'l-Kürsî (Bakara 255).
export const KURSI = "بسم الله الرحمن الرحيم الله لا اله الا هو الحى القيوم لا تأخذه سنة ولا نوم له ما فى السموات وما فى الأرض من ذا الذى يشفع عنده الا باذنه يعلم ما بين أيديهم وما خلفهم ولا يحيطون بشىء من علمه الا بما شاء وسع كرسيه السموات والأرض ولا يـٔوده حفظهما وهو العلى العظيم";
const A = 5, KES = "اأدذروةىء "; // sola bağlanmayanlar
const TEMEL = { ت: "ب", ث: "ب", ن: "ب", ي: "ب", "ـ": "ب", ش: "س", خ: "ح", ج: "ح", ذ: "د", ز: "ر", ق: "ف", ض: "ص", ظ: "ط", غ: "ع", أ: "ا", ة: "ه" };
const NOKTA = { ب: [-1, 1], ت: [1, 2], ن: [1, 1], ي: [-1, 2], ش: [1, 3], خ: [1, 1], ذ: [1, 1], ف: [1, 1], ق: [1, 2], ض: [1, 1], ظ: [1, 1], ة: [1, 2] };
// Metni sağdan sola yollar hâline getirir; x sola doğru, y yukarı; birim harf gövdesinin boyu
export function kufi(metin) {
  const Y = [], N = []; let x = 0, hal = 0; const c = (...p) => Y.push(p.map(([a, b]) => [x + a, b]));
  const halka = (a, b, r = 0.26) => Y.push(Array.from({ length: 11 }, (_, i) => [x + a + r * Math.cos((i / 10) * 6.2832), b + r * Math.sin((i / 10) * 6.2832)]));
  const nokta = (h, a, us, alt) => { const n = NOKTA[h]; if (!n) return; for (let i = 0; i < n[1]; i++) N.push([x + a + (n[1] === 3 ? (i - 1) * 0.36 : (i - (n[1] - 1) / 2) * 0.42), n[0] > 0 ? us + (n[1] === 3 && i === 1 ? 0.34 : 0) : alt]); };
  const hemze = (a, y) => { c([a + 0.08, y + 0.62], [a + 0.44, y + 0.62], [a + 0.44, y + 0.26], [a + 0.1, y + 0.26]); c([a, y], [a + 0.54, y + 0.08]); };
  const dik = (a, yon) => { c([a, 0], [a, A - 0.18 * yon], [a + 0.13 * yon, A + 0.1]); }, kucuk = (a) => { hemze(a + 0.22, A * 0.84); };
  const H = [...metin]; for (let i = 0; i < H.length; i++) {
    const h = H[i], on = H[i - 1], son = H[i + 1], sag = !!on && !KES.includes(on), sol = !!son && son !== " " && !KES.includes(h) && h !== "ء"; let b = TEMEL[h] || h, w = 0.6; if (b === " ") { x += 0.5; continue; } if (h === "ٔ") continue;
    if (!sag && on && on !== " ") x += 0.3; const taban = (g) => { const a = sag ? 0 : 0.14, z = sol ? g : g - 0.1; if (z > a) c([a, 0], [z, 0]); };
    if (b === "ل" && "اأ".includes(son) && son) { // lam-elif: altta küçük bir düğümle birleşen iki dik
      c([0.2, 0.55], [0.2, A], [0.33, A + 0.22]); c([0.75, 0.55], [0.75, A], [0.62, A + 0.22]); c([0.2, 0.6], [0.02, 0.24], [0.47, -0.16], [0.93, 0.24], [0.75, 0.6]); c([0.2, 0.55], [0.75, 0.55]); if (on !== "ا" && hal++ % 2) halka(-0.06, 2.1); else halka(1.01, 2.4); if (son === "أ") kucuk(0.72); x += 1.0; i++; if (H[i + 1] && H[i + 1] !== " ") x += 0; continue;
    }
    if (b === "ا") { if (sag) { c([0, 0], [0.2, 0]); } dik(0.2, 1); halka(hal++ % 2 ? -0.06 : 0.46, 1.9 + (hal % 3) * 0.3); if (h === "أ") kucuk(0.22); w = 0.3; }
    else if (b === "ل") { if (sag) c([0, 0], [0.2, 0]); dik(0.2, -1); if (on === "ل") halka(0.46, 2.2); w = on === "ا" ? 0.62 : 0.8; if (son === "ه") w = 1.1; c([0.2, 0], [w, 0]); }
    else if (b === "ب") {
      if (sol) { w = 0.62; const u = h === "ـ" ? 0.95 : !sag ? 1.05 : 0.85; c([0.3, 0], [0.3, u]); if (sag) c([0, 0], [0.3, 0]); c([0.3, 0], [w, 0]); if (h === "ـ") hemze(0.06, 1.3); else nokta(h, 0.3, 1.5, -0.5); }
      else if (h === "ن") { if (sag) c([0, 0], [0.24, 0]); c([0.24, 0.95], [0.24, -0.45], [1.05, -0.45], [1.05, 0.25]); nokta(h, 0.66, 0.75); w = 1.15; }
      else { c([0.14, 0.7], [0.14, 0], [1.5, 0], [1.5, 0.95]); nokta(h, 0.82, 0.75, -0.5); w = 1.6; }
    } else if (b === "س") { taban(1.35); for (const a of [0.2, 0.62, 1.04]) c([a, 0], [a, 0.85]); nokta(h, 0.62, 1.3); w = 1.35; }
    else if (b === "ح") { c([0.95, 1.1], [0.12, 0]); taban(1.15); nokta(h, 0.35, 1.25); w = 1.15; }
    else if (b === "د") { c([1.0, 0.98], [0.22, 0.78], [0.22, 0]); c([sag ? 0 : 0.1, 0], [1.05, 0]); nokta(h, 0.6, 1.45); w = 1.05; }
    else if (b === "ر") { if (sag) c([0, 0], [0.24, 0]); c([0.24, 0.75], [0.24, -0.1], [0.72, -0.5]); w = 0.66; }
    else if (b === "و") { if (sag) c([0, 0], [0.16, 0]); c([0.16, 0.45], [0.16, 0.95], [0.78, 0.95], [0.78, 0.4], [0.16, 0.4], [0.16, -0.15], [0.62, -0.55]); w = 0.85; }
    else if (b === "ف") { if (sag) c([0, 0], [0.16, 0]); c([0.16, 0.45], [0.16, 1.15], [0.8, 1.15], [0.8, 0.5], [0.16, 0.5], [0.16, 0], [1.0, 0]); nokta(h, 0.5, 1.62); w = 1.0; }
    else if (b === "م") { if (sag) c([0, 0], [0.14, 0]); if (sol) { c([0.14, 0], [0.14, 0.72], [0.8, 0.72], [0.8, 0]); c([0.05, 0], [0.98, 0]); w = 0.98; } else { c([0.8, 0], [0.14, 0], [0.14, 0.72], [0.8, 0.72], [0.8, -0.75]); w = 0.92; } }
    else if (b === "ه") { if (sol) { taban(1.35); c([0.2, 0], [0.2, 0.85], [1.12, 0.85], [1.12, 0]); c([0.66, 0], [0.66, 0.85]); w = 1.35; } else { if (sag) c([0, 0], [0.2, 0]); c([0.2, 1.35], [0.2, 0], [0.98, 0], [0.98, 0.28], [0.2, 0.92]); nokta(h, 0.72, 1.35); w = 1.05; } }
    else if (b === "ى") { if (sag) c([0, 0], [0.3, 0]); c([0.3, 0.85], [0.3, -0.55], [1.25, -0.55], [1.25, 0.1]); w = 1.32; }
    else if (b === "ك") { taban(1.3); c([1.3, 1.95], [0.2, 1.3], [0.2, 0.75], [1.08, 0.75], [1.08, 0]); w = 1.3; }
    else if (b === "ص") { taban(1.7); c([0.2, 0], [0.2, 0.65], [1.05, 0.65], [1.05, 0]); nokta(h, 0.62, 1.15); if (sol) { c([1.4, 0], [1.4, 0.6]); w = 1.7; } else { c([1.05, 0], [1.4, 0]); c([1.4, 0.6], [1.4, -0.45], [2.2, -0.45], [2.2, 0.25]); w = 2.3; } }
    else if (b === "ط") { taban(1.35); c([0.2, 0], [0.2, 0.68], [1.1, 0.68]); c([1.1, 0], [1.1, 2.6]); nokta(h, 0.55, 1.2); w = 1.35; }
    else if (b === "ع") { if (sag) { c([0, 0], [0.52, 0], [0.14, 0.85], [0.9, 0.85], [0.52, 0]); if (sol) { c([0.52, 0], [1.05, 0]); w = 1.05; } else { c([0.52, 0], [0.98, -0.3], [0.98, -0.78], [0.05, -0.78]); w = 1.1; } } else { c([0.1, 0.92], [0.72, 0.92], [0.72, 0.4], [0.3, 0]); c([0.05, 0], [1.1, 0]); w = 1.1; } }
    else if (b === "ء") { hemze(0.05, 0.1); w = 0.68; }
    else throw new Error("kufi: " + h);
    x += w;
  }
  return { Y, N, en: x + 1.4 };
}
// Kuşağın [x0, x1] dilimini tuvale çizer (soldan sağa ters çevrilmiş koordinat: metin sağdan başlar)
export function kufiCiz(g, K, x0, x1, X, Yt, W, H, renk) {
  const k = W / (x1 - x0), px = (a) => X + W - (a - x0) * k, py = (b) => Yt + H - ((b + 1.55) / 7.2) * H; g.save(); g.beginPath(); g.rect(X, Yt, W, H); g.clip(); g.strokeStyle = g.fillStyle = renk; g.lineWidth = (0.21 / 7.2) * H; g.lineJoin = "round"; g.lineCap = "butt";
  for (const L of K.Y) { if (L.every(([a]) => a < x0 - 1 || a > x1 + 1)) continue; g.beginPath(); L.forEach(([a, b], i) => (i ? g.lineTo : g.moveTo).call(g, px(a), py(b))); g.stroke(); }
  for (const [a, b] of K.N) { const r = (0.13 / 7.2) * H; g.beginPath(); g.moveTo(px(a), py(b) - r * 1.3); g.lineTo(px(a) + r * 1.3, py(b)); g.lineTo(px(a), py(b) + r * 1.3); g.lineTo(px(a) - r * 1.3, py(b)); g.fill(); }
  g.restore();
}
