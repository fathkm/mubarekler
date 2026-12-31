// EVRANOS DEDE (Karagümrük): sokağa bakan maviye boyalı, pütürlü sıvalı tek katlı cephe; iki kemerli pencere, ortada kemerli kapı, arkasında üstü açık küçük hazire.
// Dayanak: Karakalem'in Commons'taki iki fotoğrafı (6 Eylül 2026, CC BY-SA 4.0), OSM'deki bina sınırı, kayıttaki anlatım (üstü açık, alçak duvarla çevrili, yan yana üç kabir).
// Ölçü: iki fotoğraf birlikte çözüldü; kapı 1,95 m alınınca cephe 6,5 m çıkıyor. Haritada 5,1 m'dir; fark sağdaki ve soldaki komşudan alındı.
// Tahminler: içerideki kabirlerin yeri, yönü ve biçimi (fotoğrafı yok, yalnız sıraları kaynaktan), komşuların yan ve arka yüzleri.
import { cevreEkle, yama, komsuRenk } from "./bulut-d-cevre.js";
import { rasgele, tuval } from "./dokular.js";
import { yum, eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kar, yayN, yayF, malzeme, levhaM, aralikAc } from "./cimcime-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { eksen, D4, sivaM, sadeKabir } from "./bulut-d-sade.js";

const L = 3.26, MAVI = renk("#7fadc3"), ACIK = renk("#9cc2d2"), YESIL = renk("#1d3b31"), KOYU = renk("#16302a"), BEYAZ = renk("#d9d2c8"), KIREC = renk("#dcd3cb"), KAHVE = renk("#7d4438"), SOMON = renk("#bb8f7a"), PAS = renk("#7d4a3b"), BANT = renk("#6f8f7c"), TAS = renk("#d3cfc6"), BORU = renk("#cbc3ba");
const PEN = { w: 0.78, a: 1.06, y: 1.82, H: 0.63 }, KAPI = { w: 0.62, a: 0.32, y: 1.66, H: 0.61, x: -0.08 }, XL = -1.86, XR = 1.76, SIV = 0.2;
// Yalnız fotoğraftan okunan satırlar; en üstteki satır ile tarih okunmadığı için boş
const levha = () => { const [c, x] = tuval(720, 300); x.fillStyle = "#e9dfd2"; x.fillRect(0, 0, 720, 300); eskit(c, x, 1495, 0.07); x.fillStyle = "#4d4640"; x.font = "600 37px Arial, sans-serif"; ["MENSUP EVRANOS DEDE", "", "VE ONUN TÜRBEDARI AHMET", "EFENDİ HAZRETLERİNİN TÜR", "BELERİDİR RUHUNA EL FATİHA"].forEach((t, i) => t && x.fillText(t, 38, 88 + i * 42, 650)); return c; };
const mal = (cep) => malzeme("ev", cep, () => ({ evSiva: sivaM(1495, cep, { iri: 1.3, kabart: 3.2 }), evBadana: sivaM(1496, cep, { iri: 0.7, kabart: 0.9, eski: 0.1 }), evCam: Mt({ color: "#1b2436", roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.88 }), evLevha: levhaM(levha(), cep) }));

export function evranosDede(S) {
  const E = eksen(S, [-0.67, -2.66], [4.8, -1.7]), { P, W, ab, Dk, duv, g } = E, r = rasgele(1495), cep = !!S.cep, SOL = ab(-9.4, 1.3), SA = ab(-4.8, 10.2);
  const o = {
    merkez: P(0, 1.5), yari: 9, on: E.on, tepe: 4, vakit: "ogle", engeller: [], insanOto: 0, icMalzeme: () => mal(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y); return g - 0.05 + (h - g + 0.05) * yum(0, 9, Math.hypot(Math.max(0, Math.abs(a) - 10), Math.max(0, -5 - b, b - 7))); },
    dolu: [Dk(-L, L, 0, 5.4), Dk(L, 10.9, 0, 7.4), [P(-L, 0), P(...SOL), P(...SA), P(-L, 7)]], sil: (b) => { const [a, q] = ab(...b.m); return a > -9 && a < 11 && q > 0 && q < 6; },
    alan: [["kaldirimZ", Dk(-9.4, 11, -1.35, 0.2)]], agac: [], hedefKay: [0, 0],
    bakis: { u: [E.on[0] + E.e0[0] * 0.3, E.on[1] + E.e0[1] * 0.3], e: 0.13, d: 12.5 }, yuru: [...P(2.5, -7), ...P(0.3, -1.8)],
    insan: () => [[...P(5.6, -1.9), g, P(1.7, 0), "bagli", "amca"]]
  };
  o.ziyaret = () => { const t = S.t; return [
    { yol: [W(6.5, -7.6, 1.7), W(3.6, -6.2, 1.7)], bak: W(0, 0, 1.7), ad: t.ad, yazi: t.ozet },
    { yol: [W(1.4, -3.4, 1.65), W(0.4, -2.5, 1.65)], bak: W(-0.1, 0, 1.75), ad: "Kapı ve levha", yazi: "Türbenin duvarı doğrudan sokağa bakar. Mavi boyalı cephede kemerli bir kapı ile iki kemerli pencere vardır; kapının üstündeki levhada Evranos Dede’nin adı yazılıdır." },
    { yol: [W(1.7, -2.3, 1.65), W(1.76, -1.35, 1.62)], bak: W(1.6, 1.6, 1.3), ad: "Huzurda", yazi: "İçerisi üstü açık küçük bir haziredir; yan yana üç kabir vardır. Soldaki Evranos Dede’nin, ortadaki padişah imamı Hüsameddin Efendi’nin, sağdaki Şeyh Şücâ Efendi’nindir. Kapı kapalı olduğu için ziyaret pencerenin önünde biter." }
  ]; };
  aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 13 && b > -16 && b < 8; });
  const T = takim(S, "ev", { r, L: [MAVI], dz: MAVI }), { Y, pano, yanlar, kutu } = T, M = duv([-L, 0], [L, 0]);
  const kemer = (q, k = 0) => [[-q.w - k, q.a - k], ...yayN(q.w + k, q.H + k, q.y, SIV, 24), [q.w + k, q.a - k]].map(([u, h]) => [u + (q.x || 0), h]);
  // Pencere: koyu yeşil söve, derin boşluk, küçük gözlü doğrama; ortada küçük kemer ve üç ışın
  function pencere(x) {
    const N = (u, h, z = 0) => M(x + u, h, z), ic = kemer(PEN), z = -0.3, f = yayF(PEN.w, PEN.H, PEN.y, SIV), cb = (a, b, q = 0.017, d = z + 0.03) => cubuk(S, "evDemir", N(...a, d), N(...b, d), q, YESIL, 5);
    pano("evAhsap", N, kemer(PEN, 0.065), 0.022, YESIL, undefined, [ic]); yanlar("evAhsap", N, [...kemer(PEN, 0.065), kemer(PEN, 0.065)[0]], 0.022, 0, kar(YESIL, 0.8)); yanlar("evAhsap", N, [...ic, ic[0]].reverse(), 0.022, z, YESIL); pano("evCam", N, ic, z);
    const y3 = 1.9; for (const u of [-0.33, 0, 0.33]) cb([u, PEN.a], [u, u ? y3 : 2.16]); for (const h of [1.12, 1.38, 1.64, y3]) cb([-PEN.w, h], [PEN.w, h]); for (const u of [-0.74, 0.74]) cb([u, PEN.a], [u, y3], 0.03); const k = yayN(0.33, 0.26, y3, SIV, 10); for (let i = 1; i < k.length; i++) cb(k[i - 1], k[i], 0.022); for (const [a, b] of [[[-0.24, 2.08], [-0.5, f(0.5) - 0.02]], [[0.24, 2.08], [0.5, f(0.5) - 0.02]], [[0, 2.16], [0, f(0)]]]) cb(a, b, 0.018); const c = ic.slice(1, -1); for (let i = 1; i < c.length; i++) cb(c[i - 1], c[i], 0.03);
  }
  function kapi() {
    const ic = kemer(KAPI), N = (u, h, z = 0) => M(KAPI.x + u, h, z), D = -0.34; pano("evAhsap", M, kemer(KAPI, 0.055), 0.022, YESIL, undefined, [ic]); yanlar("evAhsap", M, [...ic, ic[0]].reverse(), 0.022, D, kar(YESIL, 0.75)); pano("evAhsap", M, ic, D, KOYU);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) for (const [q, z, k] of [[0, 0.02, 1.5], [0.03, 0.028, 0.75], [0.055, 0.02, 1.25]]) kutu("evAhsap", N, s * 0.27, 0.42 + i * 0.25 + q, 0.42 - 2 * q, 0.21 - 2 * q, D, D + z, kar(YESIL, k)); const cb = (a, b) => cubuk(S, "evAhsap", N(...a, D + 0.03), N(...b, D + 0.03), 0.017, kar(YESIL, 1.3), 5); for (const s of [-1, 1]) { const k = yayN(0.27, 0.22, 1.68, SIV, 8).map(([u, h]) => [u + s * 0.27, h]); for (let i = 1; i < k.length; i++) cb(k[i - 1], k[i]); cb([s * 0.35, 1.95], [s * 0.42, 2.03]); }
    kutu("evTas", N, 0, KAPI.a - 0.06, 1.24, 0.065, D, 0.05, TAS); kutu("evAhsap", N, 0.05, KAPI.a + 0.006, 0.62, 0.02, -0.24, 0.03, renk("#8d7a62"));
  }
  function cephe() {
    const dl = [kemer({ ...PEN, x: XL }), kemer(KAPI), kemer({ ...PEN, x: XR })]; pano("evSiva", M, D4(-L, L, -0.8, 2.92), 0, MAVI, (u, h) => [u / 1.1, h / 1.1], dl); pano("evBadana", (u, h, z = 0) => M(-u, h, -0.36 - z), D4(-L, L, -0.3, 3.2), 0, KIREC, undefined, dl.map((p) => p.map(([u, h]) => [-u, h])));
    kutu("evBadana", M, 0, -0.5, 2 * L, 0.72, -0.2, 0.012, kar(MAVI, 0.9)); // boyalı süpürgelik
    // Parapet
    pano("evSiva", M, D4(-L, L, 2.92, 3.22), 0.22, ACIK, (u, h) => [u / 1.1, h / 1.1]); yanlar("evBadana", M, [[L, 2.92], [-L, 2.92]], 0.22, 0, kar(MAVI, 0.6)); yanlar("evBadana", M, [[-L, 3.22], [L, 3.22]], 0.22, -0.36, ACIK); for (const s of [-1, 1]) kutu("evBadana", M, s * (L - 0.005), 2.92, 0.012, 0.3, 0, 0.22, kar(MAVI, 0.85));
    pencere(XL); pencere(XR); kapi(); kutu("evTas", M, -0.1, 2.48, 0.94, 0.38, 0, 0.026, TAS); pano("evLevha", M, D4(-0.57, 0.37, 2.48, 2.86), 0.028, [1, 1, 1], T.kutuUv(-0.57, 0.37, 2.48, 2.86));
    // Yağmur boruları
    const br = (K, c, q = 0.045) => { for (let i = 1; i < K.length; i++) cubuk(S, "evDemir", M(...K[i - 1]), M(...K[i]), q, c, 8); }; br([[-L + 0.2, 2.9, 0.07], [-L + 0.02, 1.7, 0.07], [-L + 0.02, 0.1, 0.07]], MAVI); br([[-L - 0.1, 4.0, 0.12], [-L - 0.16, 1.9, 0.12], [-L - 0.02, 1.62, 0.1]], ACIK); br([[L + 0.08, 3.5, 0.1], [L + 0.08, 0.06, 0.1]], BORU, 0.05);
  }
  // Üstü açık hazire: alçak yan ve arka duvarlar, üç sade kabir
  function hazire() {
    for (const [p, q] of [[[-L, 5.4], [-L, 0.36]], [[L, 0.36], [L, 5.4]], [[L, 5.4], [-L, 5.4]]]) { const d = duv(p, q), h = 1.9; pano("evBadana", (u, k, z = 0) => d(-u, k, -z), D4(-d.l / 2, d.l / 2, -0.3, h), 0.16, KIREC); pano("evBadana", d, D4(-d.l / 2, d.l / 2, -0.3, h), 0, kar(KIREC, 0.95)); yanlar("evBadana", d, [[-d.l / 2, h], [d.l / 2, h]], 0, -0.16, KIREC); }
    S.b("evBadana").dort(W(-L, 0.3, 0.16), W(L, 0.3, 0.16), W(L, 5.4, 0.16), W(-L, 5.4, 0.16), [0, 0, 2, 0, 2, 1.6, 0, 1.6], renk("#a9a296")); const bas = [-0.875, -0.485]; [[-1.9, 2.9, [[0.1, 0], [0.13, 0.03], [0.15, 0.16], [0.13, 0.27], [0.01, 0.31]]], [0.05, 2.7, null], [2.0, 2.5, null]].forEach(([a, b, k], i) => sadeKabir(S, "evTas", P(a, b), bas, g + 0.16, { r: kar(TAS, 0.94 + i * 0.03), bas: 0.95, w: k ? 0.24 : 0.36, kalin: k ? 0.16 : 0.09, baslik: k }));
    for (let i = 0; i < (cep ? 20 : 60); i++) ot(Y("Ot"), W(-2.8 + r() * 5.6, 1.6 + r() * 2.4, 0.17), 0.06 + r() * 0.08, r, [renk("#5d7a3a"), renk("#7d9350")], 4);
  }
  // Sağdaki iki katlı komşu: kireç badana, yeşil kuşak, geniş ahşap saçak, dört parmaklıklı pencere
  function sag() {
    const X0 = L + 0.02, X1 = 10.9, D = duv([X0, 0], [X1, 0]), K = (a) => a - (X0 + X1) / 2, w = D.l / 2, pn = [4.75, 6.3, 7.85, 9.4], dl = [...pn.map((a) => D4(K(a) - 0.48, K(a) + 0.48, 2.82, 3.98)), D4(K(4.15), K(7.0), -0.1, 1.86), D4(K(7.6), K(9.9), 0.3, 1.9)]; pano("evBadana", D, D4(-w, w, -0.8, 4.4), 0, KIREC, undefined, dl);
    pano("evBadana", D, D4(-w, w, 2.36, 2.62), 0.008, BANT); for (const p of dl) { yanlar("evBadana", D, [...p, p[0]].reverse(), 0, -0.22, kar(KIREC, 0.7)); }
    for (const a of pn) { const u = K(a); pano("evCam", D, D4(u - 0.48, u + 0.48, 2.82, 3.98), -0.2); for (const q of [-0.45, 0, 0.45]) kutu("evAhsap", D, u + q, 2.82, 0.05, 1.16, -0.2, -0.16, BEYAZ); kutu("evAhsap", D, u, 3.6, 0.96, 0.05, -0.2, -0.16, BEYAZ); const bel = [[2.76, 0.12], [2.8, 0.26], [2.95, 0.36], [3.15, 0.34], [3.4, 0.17], [3.62, 0.08], [4.12, 0.08]], n = cep ? 6 : 9; for (let i = 0; i <= n; i++) { const v = u - 0.5 + i / n; for (let j = 1; j < bel.length; j++) cubuk(S, "evDemir", D(v, ...bel[j - 1]), D(v, ...bel[j]), 0.009, j > 4 ? renk("#2a2b2b") : BORU, 4); } for (const [h, z] of [[2.78, 0.2], [3.1, 0.35], [3.62, 0.08], [3.98, 0.08]]) cubuk(S, "evDemir", D(u - 0.5, h, z), D(u + 0.5, h, z), 0.012, h > 3.6 ? renk("#2a2b2b") : BORU, 4); }
    pano("evKara", D, D4(K(4.15), K(7.0), -0.1, 1.86), -0.2); for (let i = 0; i <= 18; i++) cubuk(S, "evDemir", D(K(4.17 + i * 0.156), 0, -0.03), D(K(4.17 + i * 0.156), 1.84, -0.03), i % 9 ? 0.014 : 0.035, SOMON, 4); for (const h of [0.06, 0.75, 1.2, 1.8]) cubuk(S, "evDemir", D(K(4.15), h, -0.02), D(K(7.0), h, -0.02), 0.018, SOMON, 4);
    pano("evAhsap", D, D4(K(7.6), K(8.6), 0.3, 1.9), -0.05, renk("#9b3d3a")); pano("evBadana", D, D4(K(8.6), K(9.9), 0.3, 1.9), -0.05, BEYAZ);
    // Saçak, oluk ve arkaya yükselen çatı; yan duvarlar çatıya kadar
    const Z = (b) => 4.42 + (b + 0.95) * 0.2, y = Y("Ahsap"), q = (p, c, ad = "Ahsap") => Y(ad).dort(...p.map((v) => W(...v)), [0, 0, 3.8, 0, 3.8, 4, 0, 4], c); q([[X0 - 0.1, 0.02, Z(0) - 0.12], [X1 + 0.35, 0.02, Z(0) - 0.12], [X1 + 0.35, -0.95, Z(-0.95) - 0.04], [X0 - 0.1, -0.95, Z(-0.95) - 0.04]], KAHVE); q([[X0 - 0.1, -0.95, Z(-0.95) + 0.05], [X1 + 0.35, -0.95, Z(-0.95) + 0.05], [X1 + 0.35, 3.8, Z(3.8)], [X0 - 0.1, 3.8, Z(3.8)]], renk("#8a5a48")); q([[X1 + 0.35, 7.5, 4.6], [X0 - 0.1, 7.5, 4.6], [X0 - 0.1, 3.8, Z(3.8)], [X1 + 0.35, 3.8, Z(3.8)]], renk("#8a5a48"));
    cubuk(S, "evDemir", W(X0 - 0.1, -0.98, Z(-0.95) + 0.02), W(X1 + 0.35, -0.98, Z(-0.95) + 0.02), 0.07, BORU, 8); cubuk(S, "evDemir", W(X0 + 0.35, -0.95, Z(-0.95) - 0.05), W(X0 + 0.02, -0.1, 3.5), 0.05, BORU, 8);
    for (const [p, e] of [[[X0, 7.4], 1], [[X1, 0], 0]]) { const d = duv(p, [p[0], e ? 0 : 7.4]), m = d.l / 2, v = (u) => (e ? m - u : m + u); pano("evBadana", d, [[-m, -0.8], [m, -0.8], [m, Z(v(m) > 3.8 ? 3.8 : v(m)) - 0.1], [e ? m - 3.8 : 3.8 - m, Z(3.8) - 0.1], [-m, e ? 4.5 : Z(0) - 0.1]], 0, kar(KIREC, 1.02)); } pano("evBadana", duv([X1, 7.4], [X0, 7.4]), D4(-w, w, -0.8, 4.5), 0, KIREC);
  }
  // Soldaki işlik: oluklu saç çatı, levha kaplı üst bölüm, açık alt kat
  function sol() {
    const D = duv(SOL, [-L - 0.02, 0]), w = D.l / 2, OSB = renk("#a98e66"); pano("evBadana", D, D4(-w, w, -0.8, 4.05), -0.02, renk("#b3a797"), undefined, [D4(-w + 0.3, w - 0.45, 0, 2.95)]); pano("evAhsap", D, D4(-w + 0.3, w - 0.45, 3.0, 3.95), 0.01, OSB); pano("evKara", D, D4(-w + 0.3, w - 0.45, 0, 2.95), -0.5); pano("evAhsap", D, D4(0.4, w - 0.45, 0, 1.9), -0.1, PAS);
    for (const u of [-w + 0.3, -1.1, 0.4, w - 0.45]) cubuk(S, "evDemir", D(u, 0, 0.03), D(u, 2.95, 0.03), 0.035, PAS, 6); for (const h of [1.95, 2.5, 2.95]) cubuk(S, "evDemir", D(-w + 0.3, h, 0.03), D(w - 0.45, h, 0.03), 0.03, PAS, 6); cubuk(S, "evDemir", D(-w, 4.02, 0.22), D(w + 0.05, 4.02, 0.22), 0.075, BORU, 8);
    const c = [[...SOL], [-L, 0], [-L, 7], SA], y = Y("Demir"), n = 26; for (let i = 0; i < n; i++) { const m = (t, on, z) => { const p = on ? [c[0][0] + (c[1][0] - c[0][0]) * t, c[0][1] + (c[1][1] - c[0][1]) * t - 0.2] : [c[3][0] + (c[2][0] - c[3][0]) * t, c[3][1] + (c[2][1] - c[3][1]) * t]; return W(...p, (on ? 4.1 : 4.5) + z); }, a = i / n, b = (i + 1) / n, h = i % 2 ? 0.035 : 0, k = i % 2 ? 0 : 0.035; y.dort(m(a, 1, h), m(b, 1, k), m(b, 0, k), m(a, 0, h), [0, 0, 0.2, 0, 0.2, 1, 0, 1], renk("#6f625a")); }
    for (const [p, q] of [[[-L, 0], [-L, 7]], [[-L, 7], SA], [SA, SOL]]) { const d = duv(p, q); pano("evBadana", d, D4(-d.l / 2, d.l / 2, -0.8, 4.1), 0, renk("#b3a797")); }
  }
  o.yap = () => { cephe(); hazire(); sag(); sol(); };
  // Sokağın asfaltı ve arkada yükselen turuncu, sarı cepheler
  komsuRenk(S, (b) => { const [a, q] = ab(...b.m); return q > 5 && q < 45 && a > -4 && a < 14 ? "#e0a088" : q > 0 && q < 45 && a >= 14 && a < 40 ? "#ecc685" : q > 5 && q < 45 && a <= -4 && a > -30 ? "#ddb9a8" : null; });
  cevreEkle(S, o, () => { const z = (x, y) => S.h(x, y) + 0.03; yama(S, "dcAsfalt", [P(-13, -1.45), P(13, -1.45), P(13, -10), P(-13, -10)], z, "#46474b"); });
  return o;
}
