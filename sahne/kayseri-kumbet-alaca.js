// ALACA KÜMBET, Kayseri, 1184-1190 arası: kare gövde, güneyde ve doğuda üçgen pahla sekizgene geçiş, alçak saçak, iri taş külah. Bugün Talas yolunun orta refüjünde durur.
// Dayanak: Commons'taki yedi fotoğraf (Dosseman ve ötekiler, CC BY-SA). Kenar uzunluğu harita çizimi ile fotoğraf oranından 6,7 m bulundu; yönler, arka plandaki sur ve apartmanlardan çözüldü: kapı kuzeybatıda, ikiz pencere güneybatıda.
// Haritadaki iki şerit yapının dibinden geçtiği için refüj, fotoğraftaki genişliğe göre yakın çevrede biraz açıldı. İç fotoğraf bulunamadı; ziyaret kapıda biter.
import * as THREE from "three";
import { kur, malzeme, beyazLevha, seyrelt, kavsaraN, sivriF, sivriN, kemerYolu, cerceveYolu, lekeTon, T_, kar, sirala, yum, renk, B, YESIL, profil, cubuk, ag, PN } from "./kayseri-kumbet-ortak.js";
import { sokakK } from "./cevre-k.js";
import { oyma, bant, hat, dolu, daire, dal } from "./hudavend-hatun-oyma.js";
import { doku } from "./dokular.js";

const TAS = T_(["#736f68", "#6b665f", "#7c7670", "#65605a", "#807b74", "#6f6b64"]), KOYU = T_(["#55514c", "#4d4945", "#5c5752", "#47433f"]), YENI = T_(["#84807a", "#7d7974", "#8b8781"]), KUL = T_(["#8c867e", "#817b74", "#958f87", "#7b766f", "#9d968d"]), KULK = T_(["#585450", "#635d5a", "#6b6763"]), OY = renk("#847f79");
const s = 3.36, KB = 1.392, HP = 3.05, HU = 5.62, HN = 4.95, HW = 4.62, SAC = 5.78, TEP = 11, KX = -0.62, PX = -0.1;
const MK = [[1.5, 0.545], [1.74, 0.475], [1.94, 0.4], [2.17, 0.205], [2.4, 0.085], [2.62, 0]], ARK = [0.63, 0.86, 1.74];

const kr0 = kar;
// Kapı mukarnasının dört sırası (alttan üste): düğümlü madalyon ile yaprak, beş sivri göz, katlı orta taş, yelpaze. Fotoğraftan ölçüldü
const siralar = () => oyma(1024, 1024, (x) => {
  const sivri = (cx, y0, w, h, t = 0) => { const L = [[cx - w, y0], ...Array.from({ length: 9 }, (_, i) => { const q = i / 8; return [cx - w * Math.cos((q * Math.PI) / 2) ** 0.8, y0 - h * (0.35 + 0.65 * q ** 1.3)]; })], R = L.slice(0, -1).reverse().map(([a, b]) => [2 * cx - a, b]), P = [...L, ...R]; x.fillStyle = "rgb(62,62,62)"; x.beginPath(); P.forEach((q) => x.lineTo(...q)); x.fill(); hat(x, P, 9, 225); for (let i = -1; i <= 1; i++) { x.save(); x.translate(cx, y0 - 4); x.rotate(i * 0.36 + t); const u = h * (0.82 - Math.abs(i) * 0.2); x.fillStyle = `rgb(${196 - Math.abs(i) * 18},0,0)`.replace(",0,0", `,${196 - Math.abs(i) * 18},${196 - Math.abs(i) * 18}`); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(w * 0.42, -u * 0.5, 0, -u); x.quadraticCurveTo(-w * 0.42, -u * 0.5, 0, 0); x.fill(); hat(x, [[0, -6], [0, -u * 0.86]], 4, 80); x.restore(); } };
  const S = (k, f) => { x.save(); x.beginPath(); x.rect(0, (3 - k) * 256, 1024, 256); x.clip(); x.translate(0, (3 - k) * 256); dolu(x, 0, 0, 1024, 256, 150); f(); x.fillStyle = "rgb(215,215,215)"; x.fillRect(0, 0, 1024, 12); x.fillStyle = "rgb(30,30,30)"; x.fillRect(0, 246, 1024, 10); x.restore(); };
  S(0, () => { sivri(120, 240, 62, 200, -0.1); sivri(904, 240, 62, 200, 0.1); for (const c of [345, 690]) { hat(x, [[c - 92, 236], [c - 92, 150], [c, 26], [c + 92, 150], [c + 92, 236]], 8, 215); for (const [a, b] of [[0, -46], [-46, 26], [46, 26]]) bant(x, Array.from({ length: 20 }, (_, i) => [c + a + 44 * Math.cos((i * Math.PI) / 10), 150 + b + 44 * Math.sin((i * Math.PI) / 10)]), 12, { kap: true }); daire(x, c, 150, 13, 235); } hat(x, [[512, 20], [470, 120], [512, 240], [554, 120], [512, 20]], 7, 210); });
  S(1, () => { for (let i = 0; i < 5; i++) sivri(104 + i * 204, 242, 84, 212); for (let i = 0; i < 4; i++) hat(x, [[206 + i * 204, 30], [206 + i * 204, 240]], 6, 95); });
  S(2, () => { sivri(130, 242, 92, 216, 0.12); sivri(330, 242, 74, 200); sivri(694, 242, 74, 200); sivri(894, 242, 92, 216, -0.12); x.fillStyle = "rgb(205,205,205)"; x.beginPath(); for (const q of [[400, 14], [624, 14], [610, 120], [540, 244], [484, 244], [414, 120]]) x.lineTo(...q); x.fill(); for (const e of [-1, 1]) { x.fillStyle = "rgb(120,120,120)"; x.beginPath(); for (const q of [[112, 14], [34, 78], [28, 236], [100, 118]]) x.lineTo(512 + e * q[0], q[1]); x.fill(); hat(x, [[512 + e * 104, 20], [512 + e * 30, 80], [512 + e * 26, 238]], 7, 240); hat(x, [[512 + e * 92, 128], [512 + e * 30, 92]], 5, 70); } });
  S(3, () => { for (let i = 0; i < 9; i++) { const a = -1.25 + i * 0.3125, u = 30 + (i % 2) * 8; hat(x, [[512 + Math.sin(a) * 60, 250 - Math.cos(a) * 20], [512 + Math.sin(a) * 620, 250 - Math.cos(a) * 340]], u * 0.5, i % 2 ? 90 : 215); } x.fillStyle = "rgb(178,178,178)"; x.beginPath(); for (const q of [[372, 250], [372, 120], [430, 48], [512, 18], [594, 48], [652, 120], [652, 250]]) x.lineTo(...q); x.fill(); hat(x, [[372, 250], [372, 120], [430, 48], [512, 18], [594, 48], [652, 120], [652, 250]], 10, 235); });
}, { tohum: 3807, zemin: 150, dip: 0.3, isik: 1.35, leke: 0.16 }); void dal;
export function alacaKumbet(S) {
  const C = [0.15, 7.15], A = -38;
  // Refüj: iki şerit yapının yanında dışa kayar, ileride haritadaki yerine döner
  const v0 = [Math.sin((52 * Math.PI) / 180), Math.cos((52 * Math.PI) / 180)], boyu = [v0[1], -v0[0]]; for (const y of S.yollar || []) { if (y.tur !== "primary" || y.p.length !== 2) continue; const [a, b] = y.p, L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; if (Math.abs(u[0] * boyu[0] + u[1] * boyu[1]) < 0.95) continue; const t = (C[0] - a[0]) * u[0] + (C[1] - a[1]) * u[1], uz = (C[0] - a[0]) * -u[1] + (C[1] - a[1]) * u[0], yan = Math.abs(uz); if (yan > 11 || t < 0 || t > L) continue; const N = 30, kay = Math.max(0, (yan < 8.5 ? 9.9 : 10.6) - yan), Q = []; for (let i = 0; i <= N; i++) { const q = (L * i) / N, k = kay * (1 - yum(11, 30, Math.abs(q - t))) * -Math.sign(uz); Q.push([a[0] + u[0] * q - u[1] * k, a[1] + u[1] * q + u[0] * k]); } y.p = Q; }
  const g = S.ham(...C) + 0.03, K = kur(S, { C, A, g, tohum: 1187, derz: renk("#5e564c"), tas: TAS }), { Y, sec, P, r, kenar, orgu, silme, kutu, yanlar, pano, cep, W: N, ic } = K, p = K.kare(s, s), c1 = (z = r) => kar(sec(TAS, z), 1 + z() * 0.16);
  const mal = () => { const m = malzeme(S.cep, "al", { kyLevha: () => beyazLevha("ALACA KÜMBET", "ALACA TOMB") }); if (!m.kySira) { const [a, b] = siralar(); m.kySira = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.95, map: doku(a, { tekrar: false, tam: true }), bumpMap: doku(b, { renk: false, tekrar: false }), bumpScale: 4 }); } return m; };
  const serbest = (X, Z) => { const [u, d] = ic(X, Z); return Math.abs(u) < 5.9 && d < 6.3 && d > -5.8 ? false : undefined; };
  const o = {
    merkez: C, yari: 6, on: K.n0, serbest, ic, P, T: P, tepe: TEP, insanOto: 0, vakit: "ogle", engeller: [], dolu: [p], yer: (x, y, h) => g + (h - g) * yum(14, 40, Math.hypot(x - C[0], y - C[1])),
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6 || /Alaca K[uü]mbet/i.test(b.ad || ""),
    alan: [["asfalt", [P(5.6, 24), P(15.5, 24), P(15.5, -28), P(5.6, -28)]], ["tasZ", [P(-4.6, 24), P(4.6, 24), P(5.35, 14), P(5.35, -11), P(3.4, -22), P(-3.4, -22), P(-5.35, -11), P(-5.35, 14)]], ["cim", [P(4.95, 1.6), P(4.95, -4.9), P(-4.95, -4.9), P(-4.95, 3.6), P(-s, 3.6), P(-s, -s), P(s, -s), P(s, 1.6)]]],
    agac: [["cam", ...P(1.5, -14), 0.32], ["cam", ...P(-1.4, -17), 0.3], ["cam", ...P(0.4, -20.5), 0.3]], lambaYok: (x, y) => { const [u, d] = ic(x, y); return Math.abs(u) < 17 && Math.abs(d) < 26; }, arabaYok: (x, y) => { const [u, d] = ic(x, y); return Math.abs(u) < 5.5 && Math.abs(d) < 26; },
    bakis: { u: K.n0.map((v, i) => v * Math.cos(2.32) + K.t0[i] * Math.sin(2.32)), e: 0.05, d: 20 }, yuru: [...P(-2.4, 17), ...P(KX, 5)], icMalzeme: mal
  };
  seyrelt(S, o, 13);
  o.ziyaret = () => [
    { yol: [N(12, -11, 3), N(11, -8, 2.6)], bak: N(0, 0, 4.4), ad: "Alaca Kümbet", yazi: "Kümbet Talas Caddesi'nin orta kısmında, Yoğunburç'un karşısındadır. Kitabesindeki yılın son rakamı silinmiştir; okunabilen kısım 1184-1190 arasını gösterir." },
    { yol: [N(9, -4, 2), N(7.6, -1.6, 2)], bak: N(s, PX, 1.9), ad: "İkiz pencere", yazi: "Güneybatı yüzünde yan yana iki pencere vardır. Çevrelerini oymalı bir kuşak dolanır, üstlerinde çerçeveli uzun bir taş pano durur. Mezar katı bulunmayan yapının ışığı buradan gelir." },
    { yol: [N(5, -8.8, 1.7), N(6.6, -8.8, 1.7)], bak: N(2, -2, 4.6), ad: "Kareden sekizgene", yazi: "Kare gövdenin köşeleri eğik kesilerek sekiz kenara geçilir. Üstteki taş külah da sekiz yüzlüdür. Koyu ve açık taşların karışık sırası yapının adını hatırlatır, fakat adın kaynağını bilmiyoruz." },
    { yol: [N(-5, 13, 2.2), N(-3.6, 9.6, 2)], bak: N(KX, s, 2.2), ad: "Kapı yüzü", yazi: "Kapı kuzeybatı yüzünde, köşeye yakındır. Üçgenlerden örülen bir geçme kuşak onu üç yandan çevirir. Kemerin iki omzunda yıldızlı birer gülçe vardır." },
    { yol: [N(-0.9, 7.4, 2), N(KX, 6, 2)], bak: N(KX, s, 2), ad: "Yaprak oymalı mukarnas", yazi: "Nişin içindeki mukarnasın gözlerine yelpaze gibi açılan yapraklar oyulmuştur. Kapıdan yedi basamakla içeri inilir." },
    { yol: [N(-2.4, 9.6, 1.9), N(-1.2, 8, 1.8)], bak: N(KX, s, 1.3), ad: "Emir Sadreddin Ömer", yazi: "Kitabesine göre kümbet, Cemaleddin Muhammed oğlu Emir Sadreddin Ömer için yapılmıştır. İçeride son onarımda konmuş taş bir sanduka vardır. İç fotoğraf bulamadığımız için ziyaret kapıda biter. Ruhuna Fâtiha." }
  ];
  o.insan = () => [[...P(-3.6, 5.4), S.h(...P(-3.6, 5.4)), P(KX, 3), "dua", "amca"], [...P(-5.2, 7.2), S.h(...P(-5.2, 7.2)), P(KX, 3), "bagli", "hanim"]];
  o.yap = () => { govde(); sacak(); kapi(); ikizPencere(); mazgal(); cevre(); };

  // Köşeler: 0 kuzey, 1 batı (dolu, düz bloklar), 2 güney, 3 doğu (üçgen pah)
  const TK = [HN, HW, 0, 0], kn = (k, h) => (TK[k] ? (h < TK[k] ? s : KB) : h < HP ? s : Math.max(KB, s + ((KB - s) * (h - HP)) / (HU - HP))), tk = (z, h, k, u = 0) => { const q = h + Math.sin(u * 1.1 + k * 2) * 0.7 + Math.sin(u * 2.7 + k) * 0.35; return kar(sec(k === 2 && h < 2.4 ? YENI : TAS, z), q > 2.9 ? 0.74 + 0.1 * z() : z() < 0.07 ? 0.84 : 0.96); };
  function govde() {
    const H = [-0.5, ...sirala(0, HP, 0.34), ...sirala(HP, HW, 0.39).slice(1), HN, 5.3, HU];
    for (let k = 0; k < 4; k++) { const M = kenar(p[k], p[(k + 1) % 4]), t = lekeTon(k * 2.3, 0.12), delik = k === 0 ? [{ u0: KX - 0.83, u1: KX + 0.83, alt: -9, ust: (u) => sivriF(0.83, 0.98, 1.84)(u - 0) }] : k === 1 ? [{ u0: PX - 0.8, u1: PX + 0.8, alt: 0.12, ust: () => 1.28 }, { u0: PX - 0.17, u1: PX + 0.17, alt: 3.72, ust: (u) => 4.3 + 0.17 * Math.sqrt(Math.max(0, 1 - ((u - PX) / 0.17) ** 2)) }] : [{ u0: -0.1, u1: 0.1, alt: k === 2 ? 3.1 : 3.5, ust: () => (k === 2 ? 3.85 : 4.3) }]; if (k === 0) delik[0].ust = ((f) => (u) => f(u - KX))(sivriF(0.83, 0.98, 1.84));
      orgu(M, H, (h) => [-kn(k, h), kn((k + 1) % 4, h)], (z, u, h) => kar(tk(z, h, k, u), (0.964 + z() * 0.062) * (k ? 1 : 2) * t(u, h) * (1 - 0.22 * Math.max(0, Math.sin(u * 5.3 + k * 2)) ** 6 * yum(5.6, 1, h))), { en: [0.4, 0.95], kal: () => (r() - 0.5) * 0.02, delik }); }
    for (let k = 0; k < 4; k++) { const M = kenar(p[k], p[(k + 1) % 4]); K.eskime(M, [-KB, KB], { ust: HU, boy: 2.4, d: 0.028 }); K.eskime(M, [-s, s], { alt: 0, boy2: 1.2, d: 0.028, bosA: k === 0 ? [KX - 0.84, KX + 0.84] : k === 1 ? [PX - 0.8, PX + 0.8] : null }); if (!k) K.eskime(M, [KB, s], { ust: HW - 0.02, boy: 3.2, d: 0.028 }); }
    // Üçgen pahlar (güney ve doğu) ile kuzey ve batıdaki yüksek köşe blokları
    for (let k = 0; k < 4; k++) { const q = [k === 0 || k === 3 ? -1 : 1, k < 2 ? 1 : -1], n = [q[0] / Math.SQRT2, q[1] / Math.SQRT2], yan = n[0] * n[1] > 0 ? 1 : -1; void yan; const t = [-n[1], n[0]], d0 = s * Math.SQRT2, HB = HU - HP, E = d0 - s, L = Math.hypot(HB, E), el = -1; // n: köşe yönü (u, d); bakana göre sağ = t'nin tersi (u ekseni ters elli)
      const T0 = TK[k]; if (!T0) { const M = (u, h, d = 0) => { const a = d0 - (E * (h - HP)) / HB + (d * HB) / L; return N(n[0] * a + el * -t[0] * u, n[1] * a + el * -t[1] * u, h + (d * E) / L); }; orgu(M, sirala(HP, HU, 0.36), (h) => { const w = (KB * (h - HP)) / HB; return [-w, w]; }, (z, u, h) => kar(sec(TAS, z), (z() < 0.25 ? 0.84 : 0.97) + z() * 0.06), { en: [0.4, 0.85] }); }
      else { const M = (u, h, d = 0) => N(n[0] * (s + d) + el * -t[0] * u, n[1] * (s + d) + el * -t[1] * u, h); orgu(M, sirala(T0, HU, 0.33), [-KB, KB], (z, u, h) => kar(tk(z, h, k), 0.917 + z() * 0.106), { en: [0.4, 0.85] }); const a = [q[0] * s, q[1] * KB], b = [q[0] * s, q[1] * s], e = [q[0] * KB, q[1] * s], V = [a, b, e].map(([u, d]) => P(u, d)); Y("Tas").duz(V, null, g + T0, kar(KOYU[2], 1.05)); } }
  }
  function sacak() {
    const p8 = K.cokgen(8, s); silme(p8, g, [[0, HU - 0.01, 0.65], [0.05, HU + 0.01, 0.9], [0.11, HU + 0.05, 1.08], [0.13, HU + 0.1, 1.05], [0.17, HU + 0.12, 0.7], [0.18, SAC, 0.95], [-0.1, SAC + 0.01, 0.8]], (z) => kar(sec([...KULK, TAS[0]], z), 0.928 + z() * 0.125), { blok: 0.8 });
    // Fotoğraftaki gibi açık ve koyu taş sıraları kümelenir
    K.kulah(8, s + 0.17, SAC, TEP, (z, u, h, j, k = 0) => { const kume = Math.sin(j * 1.25 + k * 0.5 + u * 0.5) + Math.sin(j * 2.3 + k) * 0.6; return kar(sec(z() < (kume > 0.45 ? 0.8 : 0.1) || h > 5.4  ? KULK : KUL, z), 0.887 + z() * 0.086); }, { sira: 0.325, en: [0.32, 0.8] });
  }
  function kapi() {
    const kar = (c, k) => kr0(c, k * 2.1); // kapı yüzü kuzeybatıda, gün boyu gölgede
    const M0 = kenar(p[0], p[1]), M = (u, h, d = 0) => M0(u + KX, h, d), c = c1(), [W, HK, KY] = ARK, OW = 0.83, OH = 0.98, OY1 = 1.84;
    // Kalın kaval kemer ve iki kolu
    profil(Y("Duz"), M, kemerYolu(OW, OH, OY1, 0.02, 44), [[-0.012, 0.002, 0.55], [0, 0.05, 0.95], [0.035, 0.085, 1.1], [0.09, 0.075, 1.05], [0.105, 0.03, 0.6], [0.125, 0.045, 1], [0.185, 0.0, 0.95], [0.205, -0.05, 0.7], [0.205, -0.1, 0.5]], kar(c, 1.06)); yanlar("kyDuz", M, kemerYolu(OW, OH, OY1, 0, 40), 0.003, -0.05, kar(c, 0.55));
    const kv = kavsaraN(MK); pano("kyTas", M, [[-W - 0.02, 0], [-0.55, 0], ...kv, [0.55, 0], [W + 0.02, 0], ...sivriN(W + 0.02, HK + 0.02, KY + 0.1, 40).reverse()], -0.085, kar(YENI[2], 1.04)); yanlar("kyDuz", M, kv, -0.085, -0.17, kar(c, 0.7)); K.serit(M, kemerYolu(W - 0.012, HK, KY + 0.1, 1.1, 36), 0.075, -0.078, "rumi", kar(OY, 1.05));
    { // Dört sıra içbükey taş ve tepedeki küçük oyuk
      const F = (u, h, d = 0) => M(u, h, d - 0.085), D = [-0.46, -0.36, -0.26, -0.13, -0.05], n = cep ? 10 : 18, cl = kar(TAS[1], 1.22), dr = (d, q, u) => d * Math.sqrt(Math.max(0.02, 1 - 0.96 * Math.min(1, (u / q) ** 2))) - 0.006;
      for (let i = 0; i < 4; i++) { const q = MK[i][1] + 0.012, [y0, y1] = [MK[i][0], MK[i + 1][0]], m = 3, f = (u, t) => { const a = dr(D[i], q, u), b = dr(D[i + 1], q, u); return a + (b - a) * t ** 1.8; }; ag(Y("Sira"), (a, b) => { const u = -q + (2 * q * a) / n, t = b / m; return F(u, y0 + (y1 - y0) * t, f(u, t)); }, n, m, (a, b) => kar(cl, 0.82 + 0.08 * b + (i === 1 ? 0.05 : 0)), (a, b) => [0.004 + (0.992 * a) / n, (i + 0.012 + (0.976 * b) / m) / 4]);
        for (let a = 0; a < n; a++) { const u = -q + (2 * q * a) / n, v = u + (2 * q) / n; Y("Duz").dort(F(u, y0, dr(D[i], q, u) - 0.05), F(v, y0, dr(D[i], q, v) - 0.05), F(v, y0, dr(D[i], q, v)), F(u, y0, dr(D[i], q, u)), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(cl, 0.35)); } }
      for (const e of [-1, 1]) Y("Duz").dort(F(e * 0.09, 2.38), F(0, 2.38, -0.1), F(0, 2.6, -0.03), F(e * 0.09, 2.5), [0, 0, 0.03, 0, 0.03, 0.05, 0, 0.05], kar(cl, e < 0 ? 0.6 : 0.85));
      for (const e of [-1, 1]) for (const [w, h, q, z] of [[0.05, 1.43, 0.07, 0.03], [0.08, 1.38, 0.05, 0.02]]) kutu("kyTas", F, e * (0.59 - w / 2), h, w + 0.03, q, -0.3, z, kar(c, 0.95)); }
    const nk = K.nis((u, h, d = 0) => M(u, h, d - 0.085), { w: 0.55, a: 0, h1: 1.5, der: -0.52, kapi: null }, (z) => kar(sec(KOYU, z), 1.072 + z() * 0.096)); void nk;
    // Yeşil sac kapı: elmas kabartmalı
    { const F = (u, h, d = 0) => M(u, h, d - 0.5), ys = renk("#3d8560"); kutu("kyBoya", F, 0, 0, 1.06, 1.24, 0, 0.03, ys); for (const e of [-1, 1]) kutu("kyBoya", F, e * 0.52, 0, 0.05, 1.27, 0.02, 0.07, kar(ys, 0.8)); kutu("kyBoya", F, 0, 1.22, 1.08, 0.05, 0.02, 0.07, kar(ys, 0.8)); const n = 9, m = 10, a = 1 / n, b = 1.2 / m; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const x = -0.5 + (i + 0.5) * a, y = 0.02 + (j + 0.5) * b, V = [[x - a / 2, y - b / 2], [x + a / 2, y - b / 2], [x + a / 2, y + b / 2], [x - a / 2, y + b / 2]], T = F(x, y, 0.055); for (let q = 0; q < 4; q++) { const f = V[q], l = V[(q + 1) % 4]; Y("Boya").dort(F(...f, 0.032), F(...l, 0.032), T, T, [0, 0, 0, 0, 0, 0, 0, 0], ys); } } }
    // Oyma kuşak, dış silme ve gülçeler
    const oy = kar(OY, 1); for (const [q, y0, y1] of [[0.94, 0.6, 3.2]]) { K.serit(M, [[q + 0.15, 1.35], [q + 0.15, y1], [-q - 0.15, y1], [-q - 0.15, 1.35]], 0.29, 0.012, "ucgen", oy); void y0; } for (const e of [-1, 1]) K.parcaPano(M, Array.from({ length: 28 }, (_, i) => { const t = (i * Math.PI) / 14; return [e * 0.51 + 0.155 * Math.cos(t), 2.71 + 0.155 * Math.sin(t)]; }), 0.012, "gulce", kar(OY, e < 0 ? 1.12 : 0.9), [e * 0.51 - 0.155, e * 0.51 + 0.155, 2.555, 2.865]);
    for (const [u, h, w, q] of [[-0.94, 1.78, 0.29, 0.008], [-0.94, 2.28, 0.29, 0.008], [-0.94, 2.74, 0.29, 0.01], [0.94, 1.62, 0.29, 0.008], [0.94, 2.12, 0.29, 0.012], [0.94, 2.66, 0.29, 0.008], [-0.45, 2.92, 0.009, 0.28], [0.36, 2.92, 0.02, 0.28]]) kutu("kyDuz", M, u, h, w, q, 0, 0.0155, kar(YENI[2], h > 2 && u > 0 ? 1.15 : 0.6)); for (let i = 0; i < 9; i++) kutu("kyDuz", M, 0.35 + r() * 0.05, 2.95 + i * 0.026, 0.03 + r() * 0.05, 0.03, 0, 0.016, kar(YENI[2], 1.1));
    profil(Y("Tas"), M, cerceveYolu(1.34, 0.02, 3.46), [[-0.01, 0.002, 0.55], [0, 0.045, 0.95], [0.12, 0.055, 1.05], [0.2, 0.02, 0.9], [0.245, 0.012, 0.65]], (i) => kar(c, i === 1 ? 0.82 : 1)); kutu("kyTas", M, 0.05, 3.44, 2.2, 0.1, -0.05, 0.1, kar(KOYU[2], 1.05));
    K.levha("kyLevha", M0, 2.35, 2.28, 0.56, 0.41, 0.035);
  }
  function ikizPencere() {
    const M0 = kenar(p[1], p[2]), M = (u, h, d = 0) => M0(u + PX, h, d), c = c1(), oy = kar(OY, 1), D = -0.36;
    // iki açıklık, aralarında dikme
    for (const e of [-1, 1]) { const x = e * 0.46, w = 0.265; yanlar("kyDuz", M, [[x - w, 0.12], [x - w, 1.18], [x + w, 1.18], [x + w, 0.12], [x - w, 0.12]], -0.03, D, kar(c, 0.75)); pano("kyCam", M, [[x - w, 0.12], [x + w, 0.12], [x + w, 1.18], [x - w, 1.18]], D); K.izgara(M, x - w, x + w, 0.12, 1.18, -0.13, { a: 0.085, b: 0.085, q: 0.007, c: renk("#2f5a47") }); profil(Y("Duz"), M, [[x + w, 0.12], [x + w, 1.18], [x - w, 1.18], [x - w, 0.12]], [[0.002, -0.05, 0.6], [0, -0.03], [-0.06, 0.0, 1.05], [-0.07, 0.03, 1.08], [-0.095, 0.03, 1], [-0.1, 0, 0.7]], kar(c, 1.04)); }
    kutu("kyTas", M, 0, 0.12, 0.39, 1.16, -0.3, -0.004, kar(YENI[1], 1)); for (const e of [-1, 1]) kutu("kyTas", M, e * 0.765, 0.12, 0.075, 1.16, -0.3, -0.003, kar(YENI[0], 1)); kutu("kyTas", M, 0, 1.18, 1.6, 0.1, -0.3, -0.002, kar(YENI[2], 1)); kutu("kyTas", M, 0, 0.02, 1.7, 0.1, -0.3, 0.05, kar(YENI[1], 0.95));
    kutu("kyKara", M, 0.12, 1.62, 0.2, 0.27, -0.2, 0.012);
    // yazısı kalmamış çerçeveli taş pano
    kutu("kyDuz", M, 0, 2.18, 1.28, 0.32, -0.02, 0.026, kar(YENI[2], 1.02)); profil(Y("Duz"), M, [[0.66, 2.16], [0.66, 2.52], [-0.66, 2.52], [-0.66, 2.16], [0.66, 2.16]], [[0.02, 0.002, 0.6], [0.01, 0.05], [-0.035, 0.06, 1.1], [-0.06, 0.002, 0.7]], c); for (const e of [-1, 1]) K.serit(M, [[e * 0.6, 2.19], [e * 0.6, 2.49]], e * 0.12, 0.031, "ucgen", oy);
    K.serit(M, cerceveYolu(1.27, 0.95, 2.9), 0.29, 0.012, "ucgen", oy); profil(Y("Tas"), M, cerceveYolu(1.5, 0.02, 3.14), [[-0.01, 0.002, 0.55], [0, 0.045, 0.95], [0.1, 0.055, 1.05], [0.17, 0.02, 0.9], [0.225, 0.012, 0.65]], c); kutu("kyKara", M, -1.62, 1.12, 0.2, 0.3, -0.2, 0.014);
  }
  function mazgal() {
    const kr = (M, u0, u1, h0, h1, c) => { yanlar("kyDuz", M, [[u0, h0], [u0, h1], [u1, h1], [u1, h0], [u0, h0]], 0, -0.4, kar(c, 0.5)); kutu("kyKara", M, (u0 + u1) / 2, h0, u1 - u0, h1 - h0, -0.42, -0.4); };
    for (const [k, a, b] of [[2, 3.1, 3.85], [3, 3.5, 4.3]]) { const M = kenar(p[k], p[(k + 1) % 4]); kr(M, -0.1, 0.1, a, b, TAS[1]); if (k === 3) kutu("kyTas", M, 0.24, a - 0.55, 0.32, 0.4, -0.02, 0.09, kar(KOYU[2], 1.1)); }
    // İkiz kemercikli küçük pencere
    const M0 = kenar(p[1], p[2]), M = (u, h, d = 0) => M0(u + PX, h, d); kr(M, -0.17, 0.17, 3.72, 4.47, TAS[2]); const L = [[-0.18, 4.22], [-0.18, 4.52], [0.18, 4.52], [0.18, 4.22], ...Array.from({ length: 11 }, (_, i) => { const t = (i * Math.PI) / 10; return [0.09 + 0.08 * Math.cos(t), 4.24 + 0.1 * Math.sin(t)]; }), ...Array.from({ length: 11 }, (_, i) => { const t = (i * Math.PI) / 10; return [-0.09 + 0.08 * Math.cos(t), 4.24 + 0.1 * Math.sin(t)]; })]; pano("kyDuz", M, L, -0.03, kar(TAS[4], 1)); S.torna("kyDuz", M(0, 0, -0.08).slice(0, 2), [[0.035, g + 3.72], [0.022, g + 3.76], [0.022, g + 4.18], [0.035, g + 4.24]], 8, renk("#b5b0a8")); profil(Y("Duz"), M, [[0.2, 3.72], ...Array.from({ length: 13 }, (_, i) => { const t = (i * Math.PI) / 12; return [0.2 * Math.cos(t), 4.36 + 0.24 * Math.sin(t)]; }), [-0.2, 3.72]], [[-0.012, 0.002, 0.6], [0, 0.03], [-0.045, 0.03, 1.05], [-0.055, 0.002, 0.6]].reverse(), kar(TAS[4], 1.02));
  }
  /* ================= Refüj ================= */
  function cevre() {
    const TS = T_(["#a29a8d", "#968e82", "#aca497"]), kp = renk("#a8a196"), dm = renk("#26292a"), H = 0.42, a = 4.95, e = 5.25, izg = (L) => { K.duvarcik(L, H, 0.42, TS.length ? (z) => sec(TS, z) : null, kp); K.cit(L, 0.88, dm, { ara: 0.17, uc: false, taban: H + 0.06, y0: 0.02, direk: 1.7, yatay: [0.05, 0.3, 0.55, 0.86] }); };
    // Alçak taş duvar ve üstündeki kareli parmaklık; fotoğraftaki boşluklarla
    izg([P(-a, e - 0.2), P(-a, -1.2)]); izg([P(-a, -2.6), P(-a, -e), P(-0.6, -e)]); izg([P(0.9, -e), P(a, -e), P(a, -3)]); izg([P(a, -1.7), P(a, 2.4)]); izg([P(-a, e + 0.6), P(1.4, e + 0.6)]); izg([P(3, e + 0.6), P(a, e + 0.6), P(a, 3.8)]);
    K.bank(P(5.32 + 0.35, -1), K.n0); K.bank(P(-2.6, 8.6), K.t0);
    // Bordür ve gül fidanları
    const bz = renk("#a89c92"); for (const sg of [-1, 1]) for (let i = -20; i < 24; i++) { const x = sg * (Math.abs(i) < 14 ? 5.38 : 5.38 - (Math.abs(i) - 13) * 0.12), q = P(x, i + 0.5); S.kutu("kyDuz", q, K.n0, S.h(...q) - 0.1, 0.985, 0.18, 0.24, kar(bz, 0.86 + r() * 0.22)); }
    const gl = T_(["#d98f94", "#e3b3ae", "#c8646c"]), yp = T_(["#4f6b35", "#5f7a3e", "#425c2c"]); for (let i = 0; i < 9; i++) { const q = i < 5 ? P(3.95 + r() * 0.35, -3 + i * 1.1) : P(-3 + (i - 5) * 1.7, -4.15 - r() * 0.3), y = S.h(...q); for (let k = 0; k < 4; k++) { const t = r() * 6.28, b = [q[0] + Math.cos(t) * 0.16, q[1] + Math.sin(t) * 0.16, y + 0.45 + r() * 0.4]; cubuk(S, "kyDemir", [q[0], q[1], y], b, 0.007, renk("#5a6b3a"), 4); K.otlar([[b[0], b[1], b[2] - 0.22], [(q[0] + b[0]) / 2, (q[1] + b[1]) / 2, y + 0.02], [b[0], b[1], b[2] - 0.32], [(q[0] + 2 * b[0]) / 3, (q[1] + 2 * b[1]) / 3, b[2] - 0.4]], yp, 0.2); if (k < 3) S.torna("kyOt", b, [[0.002, b[2]], [0.045, b[2] + 0.02], [0.05, b[2] + 0.05], [0.01, b[2] + 0.075]], 7, sec(gl)); } }
    K.otlar(Array.from({ length: cep ? 24 : 70 }, () => { const k = 1 + ((r() * 3) | 0), M = kenar(p[k], p[(k + 1) % 4]), q = M((r() * 2 - 1) * s, 0, 0.04 + r() * 0.08); return [q[0], q[1]]; }), YESIL, 0.11);
  }
  // Kümbetin önünden geçen caddenin kesik çizgisi
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 512); for (let i = 0; i < 9; i++) { const p = P(10.4, 20 - i * 5.4); A2.blok("duz", p, K.n0, S.h(...p) + 0.01, 2.4, 0.13, 0.012, "#dedcd4"); } }; }
  return o;
}
void B; void ag; void PN;
