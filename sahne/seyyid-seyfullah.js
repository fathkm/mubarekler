// SEYYİD SEYFULLAH KASIM EFENDİ HAZİRESİ (Silivrikapı): iki sokağın köşesinde, parmaklıklı pencereleri olan beyaz duvarla çevrili, üstü açık hazire; köşede yeşil kubbeli, çini alınlıklı çardak.
// Dayanak: vlyalcin'in Commons'taki iki fotoğrafı (güneydoğu ve güneybatıdan), OpenStreetMap sokakları. Duvar boyları, pencere aralıkları ve yükseklikler iki fotoğrafın perspektifinden hesaplandı.
// Tahminler: içerideki taşların düzeni ve pîrin kabrinin görünüşü (içeriden fotoğraf yok), kuzeyde kapanan duvar, çardağın dört yüzünün aynı oluşu. Sokak kapısı fotoğrafta görünmediği için çizilmedi; yalnız yanındaki yüksek beyaz ayak var.
// Eksenler: G güney yüzü, E doğu yüzü (Seyfullah Efendi Sokağı), K kuzeybatı yüzü; u her yüzde sokaktan bakanın soldan sağına.
import { cevreEkle, yama, levha as levhaD } from "./bulut-d-cevre.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ccw, icinde } from "./yapi.js";
import { ot, ag } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { lokma } from "./surici-orgu.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { ssMalzeme2, R } from "./seyyid-seyfullah-doku.js";

const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], P1 = [2.7, -14.3], P2 = [-5.6, -15.5], P3 = [-10.0, -10.8], uE = [0.128, 0.9918], LE = 23, PE = [P1[0] + uE[0] * LE, P1[1] + uE[1] * LE], KD = [-11.2, -0.4], KE = [-5.2, 12.0]; // köşe, kıvrım, batı ucu, doğu ucu
const HAZ = [P1, PE, KE, KD, P3, P2], CK = [0.95, -12.35]; // CK çardağın ortası
const egim = (x, y) => 0.95 * Math.min(1, Math.max(0, (y + 8) / 16.5)) + 0.18 * yum(-3, -9, x) * yum(-6, -11, y); // sokağın kuzeye yükselişi
export function seyyidSeyfullah(S) {
  const g = S.ham(1, -17), r = rasgele(1601), cep = !!S.cep, W = (x, y, h) => [x, y, g + h], icTop = 0.55;
  const uz = (x, y) => { let m = 1e9; HAZ.forEach((a, i) => { const b = HAZ[(i + 1) % HAZ.length], vx = b[0] - a[0], vy = b[1] - a[1], q = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy))); m = Math.min(m, Math.hypot(a[0] + vx * q - x, a[1] + vy * q - y)); }); return icinde(HAZ, x, y) ? 0 : m; };
  const M0 = [0.4, -12.2], u0 = [0.77, -0.638];
  const o = {
    C: M0, g, W, T: (a, b) => [a, b], merkez: M0, yari: 7, on: u0, tepe: 6, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: [0, -7], y: 20 }, icMalzeme: () => ssMalzeme2(S.cep),
    yer: (x, y, h) => { const d = uz(x, y), z = g - 0.02 + egim(x, y); return z + (h - z) * yum(6, 18, d); },
    serbest: (x, y) => (uz(x, y) < 0.9 ? false : undefined),
    dolu: [ccw(HAZ)], sil: (b) => uz(...b.m) < 4 || (b.p || []).some((q) => icinde(HAZ, q[0], q[1])) || (b.p || []).some((q, i, L) => { const k = L[(i + 1) % L.length]; for (let j = 0; j <= 10; j++) { const f = j / 10, X = q[0] + (k[0] - q[0]) * f, Y = q[1] + (k[1] - q[1]) * f; if (Y < -20 && Y > -22.5 && X > -14 && X < 6) return true; } return false; }),
    alan: [["cim", ccw(HAZ)]], agac: [["servi", 0.1, -5.6, 1.75], ["servi", 0.9, -4.6, 1.6], ["servi", 3.4, 6.4, 1.3], ["servi", -7.6, -6.2, 1.1], ["servi", -9.3, -3.2, 0.9], ["cinar", -4.4, -9.8, 1.4], ["cam", -3.4, -6.4, 1.3], ["servi", 0.9, 1.6, 1.9], ["cinar", 2.0, -9.2, 0.42], ["cinar", -5.5, 4.5, 1.3]],
    yayDar: [-6, 13], bakis: { u: u0, e: 0.05, d: 16 }, yuru: [6, -19, 1, -13]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; Object.assign(o.bakis, { u: u0, e: 0.055, d: dikey ? 20 : 15.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(9.5, -22.5, 1.9), W(7.6, -20.8, 1.8)], bak: W(0.6, -12.4, 2.5), ad: "Seyyid Seyfullah Haziresi", yazi: "İlâhîleri bugün de okunan Seyyid Seyfullah Kasım Efendi, Silivrikapı’daki Emirler Tekkesi’nin üstü açık haziresinde yatar. Hazire caddeye beyaz, pencereli bir duvarla açılır." },
    { yol: [W(4.6, -21.0, 1.8), W(1.2, -20.2, 1.8)], bak: W(-0.2, -12, 3.6), ad: "Köşedeki çardak", yazi: "Köşede yeşil kubbeli, alınlığı turkuaz kaplı, geniş kemerli bir çardak vardır. Kabrin üzerinde ise kubbe yoktur." },
    { yol: [W(6.8, -16.4, 1.8), W(6.9, -10.5, 1.95)], bak: W(4.1, -3.5, 2.3), ad: "Seyfullah Efendi Sokağı", yazi: "Duvar, sokağın yokuşu boyunca kademe kademe yükselir. Hazirenin girişi bu sokaktaki kemerli kapıdandır; kapının fotoğrafı olmadığı için modelde çizilmedi." },
    { yol: [W(6.3, -5.2, 2.2), W(5.1, -3.05, 2.4)], bak: W(0.3, 0.2, 1.75), ad: "Pencereden selâm", yazi: "Seyyid Seyfullah Temmuz 1601’de vefat etti ve tekkesinin haziresine defnedildi. İçerideki taşların düzeni modelde yaklaşıktır. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "sf", { r, L: R.sahide, dz: R.derz }), { Y, pano, yanlar, kutu, sec } = T, HT = hazireTas(S, "sf", T, r);
  // a'dan b'ye yüz; sokaktan bakınca a solda. d dışa
  const yuz = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]], M = (x, h, d = 0) => [a[0] + u[0] * x + n[0] * d, a[1] + u[1] * x + n[1] * d, g + h]; M.L = L; M.n = n; M.u = u; return M; };
  const DU = 0.62; // duvar kalınlığı
  // Çıkmayı taşıyan kıvrımlı küçük konsol: yandan S biçimli, tepesinde ince tabla
  const KP = [[0, 0.02], [0.13, 0.02], [0.13, -0.05], [0.1, -0.08], [0.125, -0.14], [0.115, -0.2], [0.07, -0.25], [0.05, -0.3], [0, -0.33]];
  const konsol = (M, u, h) => { const q = 0.085, c = kar(R.beyaz, 0.96), Y1 = Y("Siva"); for (let i = 1; i < KP.length; i++) { const [d0, y0] = KP[i - 1], [d1, y1] = KP[i]; Y1.dort(M(u - q, h + y0, d0), M(u - q, h + y1, d1), M(u + q, h + y1, d1), M(u + q, h + y0, d0), [0, 0, 0, 0.02, 0.04, 0.02, 0.04, 0], kar(c, i > 4 ? 0.88 : 1)); if (i > 1) for (const e of [-1, 1]) { const A = M(u + e * q, h + y0, d0), B = M(u + e * q, h + y1, d1), C = M(u + e * q, h + y1, 0), D = M(u + e * q, h + y0, 0); Y1.dort(...(e > 0 ? [A, B, C, D] : [D, C, B, A]), [0, 0, 0, 0.02, 0.03, 0.02, 0.03, 0], kar(c, 0.9)); } } };
  // Pencereli duvar: B = [u0, u1, duvar üstü, pencere altı], pencereler [orta, yarı en, alt, üst]
  function duvar(M, B, PN, { sol = 0, sag = 0 } = {}) {
    B.forEach(([a, b, ust, kot], bi) => {
      const pn = PN.filter((p) => p[0] > a && p[0] < b), al = kot - 0.29, uc = (d) => [a - (bi ? 0 : sol * d), b + (bi === B.length - 1 ? sag * d : 0)], [a1, b1] = uc(0.09), de = pn.map(([x, w, c, d]) => D4(x - w, x + w, c, d));
      pano("sfSiva", M, D4(a1, b1, al, ust), 0.09, R.beyaz, undefined, de); pano("sfSiva", M, D4(a + (bi ? 0 : DU * sol), b, 0.2, ust), -DU, kar(R.beyaz, 0.9), undefined, de);
      for (const [x, w, c, d] of pn) { const q = D4(x - w, x + w, c, d); yanlar("sfSiva", M, [...q, q[0]], 0.09, -DU, kar(R.beyaz, 0.95)); lokma(S, "sfBoya", M, x - w, x + w, c - 0.0, d + 0.0, -0.2, R.demir, { a: 0.2, q: 0.015, k: 0.027 }); }
      // Alt duvar: büyük levha derzleri, yeşil etek
      const n = Math.max(1, Math.round((b - a) / 0.62)), tb = (u) => { const p = M(u, 0, 0.4); return egim(p[0], p[1]); }; for (let i = 0; i < n; i++) { const u0 = a + ((b - a) * i) / n, u1 = a + ((b - a) * (i + 1)) / n, t0 = tb(u0), t1 = tb(u1), rows = [[-0.4, -0.4, 0.26, 0.26, R.taban]], tt = Math.min(t0, t1) + 0.26; void tt; Y("Siva").dort(M(u0, t0 - 0.4, 0.012), M(u1, t1 - 0.4, 0.012), M(u1, t1 + 0.26, 0.012), M(u0, t0 + 0.26, 0.012), [0, 0, 0.15, 0, 0.15, 0.16, 0, 0.16], rows[0][4]); Y("Siva").dort(M(u0, t0, 0), M(u1, t1, 0), M(u1, al + 0.05, 0), M(u0, al + 0.05, 0), [u0 / 4, 0, u1 / 4, 0, u1 / 4, 0.3, u0 / 4, 0.3], kar(R.beyaz, 0.93 + r() * 0.05)); }
      for (let h = al - 0.4; h > 0.1; h -= 0.4) { let s = null; for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n, ac = h > tb(u) + 0.3; if (ac && s === null) s = u; if ((!ac || i === n) && s !== null) { if (u - s > 0.3) pano("sfDuz", M, D4(s, u, h, h + 0.007), 0.003, R.derz); s = null; } } } for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; if (al - tb(u) > 0.35) pano("sfDuz", M, D4(u - 0.003, u + 0.003, Math.max(tb(u) + 0.26, al - (i % 2 ? 0.4 : 0.8)), al - (i % 2 ? 0 : 0.4)), 0.003, R.derz); }
      pano("sfDuz", M, D4(a1, b1, kot - 0.14, kot - 0.133), 0.093, R.derz); for (const u of pn.map((p) => p[0] + p[1] + 0.2)) if (u < b - 0.05) pano("sfDuz", M, D4(u, u + 0.006, al, ust - 0.03), 0.093, R.derz);
      // Çıkmanın alt silmesi ve konsollar
      kutu("sfSiva", M, (a1 + b1) / 2, al - 0.05, b1 - a1, 0.06, -0.02, 0.13, kar(R.beyaz, 0.97)); for (const [x, w] of pn) for (const e of [-1, 1]) { const u = x + e * (w - 0.08); if (al - tb(u) < 0.42) continue; konsol(M, u, al - 0.05); }
      // Yıpranmış harpuşta: iki yana eğimli
      const L = [[0.15, ust], [0.15, ust + 0.05], [-DU / 2 + 0.05, ust + 0.17], [-DU - 0.06, ust + 0.05], [-DU - 0.06, ust]], sN = Math.max(1, Math.round((b - a) / 0.5)), sx = (i, d) => { const f = i / sN; return a + (b - a) * f + (i === 0 && !bi ? -sol * d : 0) + (i === sN && bi === B.length - 1 ? sag * d : 0); }; for (let i = 0; i < sN; i++) for (let k = 1; k < L.length; k++) { const [d0, h0] = L[k - 1], [d1, h1] = L[k], c = k === 1 ? kar(R.beyaz, 0.92) : kar(R.kopuk, 0.9 + r() * 0.2); Y("Beton").dort(M(sx(i, d0), h0, d0), M(sx(i + 1, d0), h0, d0), M(sx(i + 1, d1), h1, d1), M(sx(i, d1), h1, d1), [i * 0.13, d0 / 4, i * 0.13 + 0.13, d0 / 4, i * 0.13 + 0.13, d1 / 4, i * 0.13, d1 / 4], c); }
      if (bi) { const ea = B[bi - 1]; const h0 = Math.min(ust, ea[2]), h1 = Math.max(ust, ea[2]) + 0.14; const hk = h1 - 0.09, uv = [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], cu = kar(R.beyaz, 0.9); Y("Siva").dort(M(a, h0, 0.09), M(a, h0, -DU), M(a, hk, -DU), M(a, hk, 0.09), uv, cu); Y("Beton").dort(M(a, hk, 0.15), M(a, hk, -DU - 0.06), M(a, hk + 0.12, -DU / 2 + 0.05), M(a, hk + 0.12, -DU / 2 + 0.05), uv, R.kopuk); if (Math.abs(kot - ea[3]) > 0.02) Y("Siva").dort(M(a, Math.min(kot, ea[3]) - 0.32, 0.1), M(a, Math.min(kot, ea[3]) - 0.32, 0), M(a, Math.max(kot, ea[3]) - 0.27, 0), M(a, Math.max(kot, ea[3]) - 0.27, 0.1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.beyaz, 0.9)); }
    });
  }
  const levha = (ad, M, x, w, h0, h1, d = 0.12, c = R.altin) => { const q = D4(x - w, x + w, h0, h1); pano(ad, M, q, d, [1, 1, 1], (u, h) => [(u - x + w) / (2 * w), (h - h0) / (h1 - h0)]); yanlar("sfBoya", M, [...q, q[0]], d, 0.08, c); };
  function duvarlar() {
    const G = yuz(P2, P1), E = yuz(P1, PE), K = yuz(P3, P2), g1 = G.L / 5;
    duvar(G, [[0, G.L, 2.86, 1.42]], Array.from({ length: 5 }, (_, i) => [0.1 + g1 * (i + 0.5) - 0.05, 0.53, 1.42, 2.4]), { sol: 0.45, sag: 0.8 });
    duvar(E, [[0, 6.6, 2.86, 1.42], [6.6, 16.8, 3.24, 1.82], [16.8, LE, 3.3, 2.0]], [[2.35, 1.45, 1.42, 2.42], [5.15, 0.78, 1.42, 2.42], ...[7.9, 10.0, 11.95, 13.9, 15.8].map((x) => [x, 0.6, 1.82, 2.78]), ...[17.9, 19.4, 20.8, 22.1].map((x) => [x, 0.5, 2.0, 2.86])], { sol: 0.8 });
    duvar(K, [[0, K.L, 3.05, 1.62]], [[1.15, 0.72, 1.62, 2.62], [3.2, 0.72, 1.62, 2.62], [5.3, 0.82, 1.62, 2.62]], { sag: 0.45 });
    levha("sfTabela", E, 2.35, 0.72, 2.53, 2.77); levha("sfSokak", E, 5.1, 0.3, 2.47, 2.83, 0.12, R.kirmizi); levha("sfTabela", G, G.L - 3.2, 0.62, 2.5, 2.72); levha("sfPirinc", G, G.L - 1.72, 0.11, 1.75, 2.1);
    // Doğu ucundaki yüksek beyaz ayak; ötesi fotoğrafta yok
    { const p = E(LE + 0.45, 0, -0.25), u = E.u; S.kutu("sfSiva", p.slice(0, 2), u, g + 0.4, 0.95, 0.95, 3.45, R.beyaz, 0.9); S.kutu("sfSiva", p.slice(0, 2), u, g + 3.85, 1.12, 1.12, 0.1, R.beyaz); const c = [p[0], p[1], g + 4.22], k = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [p[0] + (u[0] * a - u[1] * b) * 0.56, p[1] + (u[1] * a + u[0] * b) * 0.56, g + 3.95]); k.forEach((q, i) => Y("Beton").dort(q, k[(i + 1) % 4], c, c, [0, 0, 0.3, 0, 0.15, 0.2, 0.15, 0.2], R.kopuk)); }
    // Kuzeyde sade kapanış duvarı
    for (const [a, b] of [[PE, KE], [KE, KD], [KD, P3]]) { const M = yuz(a, b); for (const d of [0, -0.3]) pano("sfSiva", M, D4(0, M.L, -0.2, 2.75), d, kar(R.siva, 0.92)); kutu("sfBeton", M, M.L / 2, 2.75, M.L, 0.08, -0.36, 0.06, R.kopuk); }
  }
  // Köşedeki çardak: pahlı dört ayak, basık geniş kemerler, turkuaz alınlık, geniş saçak, yeşil kubbe
  function cardak() {
    const z = 0.5, ek = Math.atan2(-0.145, -0.99), A = 1.5, pah = 0.33, KU = 4.02, us = [Math.cos(ek), Math.sin(ek)], P = (a, b) => [CK[0] + us[0] * a - us[1] * b, CK[1] + us[1] * a + us[0] * b], W1 = 0.84, ky = 2.68, kH = 0.7, yz = (k, d = A) => { const f = ek + (k * PI) / 2, n = [Math.cos(f), Math.sin(f)], tt = [-n[1], n[0]]; return (u, h, e = 0) => [CK[0] + n[0] * (d + e) + tt[0] * u, CK[1] + n[1] * (d + e) + tt[1] * u, g + h]; }, Lk = A - pah;
    const kem = (w, h, y) => yayN(w, h, y, 0.16, 26);
    for (let k = 0; k < 4; k++) { const M = yz(k), ic = [[-W1, z], ...kem(W1, kH, ky), [W1, z]], ds = kem(W1 + 0.15, kH + 0.15, ky), yk = [[-Lk, z], [-W1, z], ...kem(W1, kH, ky), [W1, z], [Lk, z], [Lk, KU], [-Lk, KU]]; pano("sfSiva", M, yk, 0, R.beyaz);
      const ks = Lk - 0.09, ci = [[-ks, ky - 0.1], ...ds.filter(([u]) => Math.abs(u) < ks), [ks, ky - 0.1], [ks, KU - 0.14], [-ks, KU - 0.14]]; pano("sfCini", M, ci, 0.012, [1, 1, 1], (u, h) => [u / 1.6, h / 1.6]); pano("sfSiva", M, [...ds, ...kem(W1, kH, ky).reverse()], 0.05, R.beyaz); yanlar("sfSiva", M, ds.slice().reverse(), 0.05, 0, kar(R.beyaz, 0.85)); yanlar("sfSiva", M, ic, 0.05, -0.3, kar(R.beyaz, 0.86)); pano("sfSiva", M, yk, -0.3, kar(R.beyaz, 0.85));
      const a = yz(k)(Lk, 0), b = yz(k + 1)(-Lk, 0), i0 = yz(k)(Lk - 0.1, 0, -0.32); Y("Siva").dort([a[0], a[1], g + z - 0.2], [b[0], b[1], g + z - 0.2], [b[0], b[1], g + KU], [a[0], a[1], g + KU], [0, 0, 0.12, 0, 0.12, 1, 0, 1], R.beyaz); void i0; }
    const sek = (d) => { const q = A + d, p = pah + d * 0.41; return ccw([[q - p, -q], [q, -q + p], [q, q - p], [q - p, q], [-q + p, q], [-q, q - p], [-q, -q + p], [-q + p, -q]].map((e) => P(...e))); };
    const halka = (ad, L, c) => { for (let i = 1; i < L.length; i++) { const p = sek(L[i - 1][0]), q = sek(L[i][0]); p.forEach((a, j) => { const j1 = (j + 1) % p.length; Y(ad).dort([...a, g + L[i - 1][1]], [...p[j1], g + L[i - 1][1]], [...q[j1], g + L[i][1]], [...q[j], g + L[i][1]], [j * 0.3, i * 0.1, j * 0.3 + 0.3, i * 0.1, j * 0.3 + 0.3, i * 0.1 + 0.1, j * 0.3, i * 0.1 + 0.1], kar(c, L[i][2] ?? 1)); }); } }; halka("Siva", [[0, KU - 0.02], [0.05, KU, 0.9], [0.05, KU + 0.05], [0.12, KU + 0.07, 0.9], [0.12, KU + 0.12, 0.98]], R.beyaz); halka("Kubbe", [[0.12, KU + 0.12], [0.17, KU + 0.12, 0.6], [0.17, KU + 0.16, 0.8], [0.0, KU + 0.25, 0.95], [-0.02, KU + 0.31, 0.8]], R.yesil);
    { const p = sek(-0.1).reverse(); Y("Siva").duz(ccw(p), null, g + KU - 0.05, kar(R.beyaz, 0.7), 4); }
    // Kubbe: tabanı pahlı kareye, üstü yuvarlağa yaklaşır; hafif dilim izleri
    const N = cep ? 32 : 64, K = cep ? 9 : 16, sq = (f) => { const q = f - ek, c = Math.abs(Math.cos(q)), s = Math.abs(Math.sin(q)), d = A - 0.02; return Math.min(d / Math.max(c, s), (2 * d - pah - 0.1) / (c + s)); }; ag(Y("Kubbe"), (i, j) => { const f = (i / N) * 2 * PI, q = j / K, e = q * PI * 0.5, R0 = sq(f), Rr = 1.5, k = Math.min(1, q * 2), rr = (R0 * (1 - k) + Rr * k) * Math.cos(e) ** 0.92; return [CK[0] + Math.cos(f) * Math.max(0.01, rr), CK[1] + Math.sin(f) * Math.max(0.01, rr), g + KU + 0.28 + 0.92 * Math.sin(e) ** 1.06]; }, N, K, (i, j) => kar(R.yesil, 0.92 + 0.08 * Math.sin(i * 1.7) * (1 - j / K) + (j < 2 ? -0.1 : 0) - (i % (N / 8) === 0 ? 0.1 : 0)));
    S.torna("sfBoya", CK, [[0.07, g + KU + 1.17], [0.1, g + KU + 1.22], [0.06, g + KU + 1.27], [0.06, g + KU + 1.32], [0.004, g + KU + 1.4]], 12, R.altin); S.kutu("sfDuz", CK, us, g + z - 0.3, 2 * A - 0.1, 2 * A - 0.1, 0.36, R.sahide[1]);
  }
  function icerisi() {
    // Hazire toprağı ve taşlar (yaklaşık düzen)
    const icp = [[P1[0] - 0.75, P1[1] + 0.7], [PE[0] - 0.75, PE[1] - 0.1], [KE[0] + 0.2, KE[1] - 0.2], [KD[0] + 0.3, KD[1]], [P3[0] + 0.5, P3[1] + 0.4], [P2[0] + 0.35, P2[1] + 0.65]]; Y("Harc").duz(ccw(icp), null, g + icTop + 0.42, kar(R.toprak, 0.0001).map((_, i) => R.toprak[i]), 4);
    const y = g + icTop + 0.42, f = Math.atan2(0.99, -0.13), az = PI * 1.0; void f; const L = [];
    const kabir = (x, z, L0, H1, H2, w, c) => { S.kutu("sfDuz", [x, z], [0, 1], y - 0.2, L0, w * 2, 0.2 + 0.42, c, 0.8); S.kutu("sfDuz", [x, z], [0, 1], y + 0.42, L0 + 0.1, w * 2 + 0.1, 0.07, kar(c, 1.05)); S.kutu("sfOt", [x, z], [0, 1], y + 0.42, L0 - 0.3, w * 2 - 0.24, 0.075, R.toprak); HT.sutun([x, z + L0 / 2 - 0.16], y + 0.45, az, { R: 0.15, H: H1, bas: "kavuk", cell: 0, c, eg: 0, ey: 0 }); HT.levha([x, z - L0 / 2 + 0.14], y + 0.45, az, { w: 0.36, H: H2, uc: "sivri", cell: 1, c, eg: 0, ey: 0 }); L.push([x, z, 1.3]); };
    kabir(0, 0, 2.4, 1.3, 0.85, 0.5, R.sahide[2]); kabir(1.4, -7.6, 2.0, 1.1, 0.75, 0.4, R.sahide[0]); kabir(-1.2, -7.2, 2.0, 1.0, 0.7, 0.4, R.sahide[1]); kabir(-2.8, -3.4, 2.0, 1.05, 0.75, 0.4, R.sahide[3]);
    let k = 0, dn = 0; const N = cep ? 26 : 62; while (k < N && dn++ < 3000) { const x = -10 + r() * 15, z = -14 + r() * 24; if (!icinde(icp, x, z) || Math.hypot(x - CK[0], z - CK[1]) < 3.3) continue; if (L.some(([a, b, q]) => Math.abs(a - x) < 0.6 && Math.abs(b - z) < Math.max(1, q)) || o.agac.some((q) => Math.hypot(q[1] - x, q[2] - z) < 0.7)) continue; let kn = 1e9; icp.forEach((a, i) => { const b = icp[(i + 1) % icp.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); kn = Math.min(kn, Math.abs((x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0])) / l); }); if (kn < 0.55) continue; L.push([x, z, 1]); k++; const q = r(), h = 0.75 + r() * 0.75, c = kar(sec(R.sahide), 0.8 + r() * 0.2); if (q < 0.4) HT.sutun([x, z], y, az, { R: 0.1 + r() * 0.04, H: h, bas: r() < 0.6 ? "kavuk" : "duz", cell: 0, c }); else HT.levha([x, z], y, az, { w: 0.32 + r() * 0.12, H: h, uc: ["omuz", "yay", "sivri"][(r() * 3) | 0], cell: r() < 0.6 ? 0 : 1, c }); }
    for (let i = 0; i < (cep ? 260 : 2600); i++) { const x = -10 + r() * 15, z = -14 + r() * 24; if (icinde(icp, x, z)) ot(Y("Ot"), [x, z, y - 0.01], 0.06 + r() ** 2 * 0.22, r, R.ot, 4); }
  }
  function cevre() {
    // Kızıl parke kaldırım, bordür ve sarı mantar babalar; doğu sokağı küp taş
    const yol = [P3, P2, P1, PE].map((p) => p.slice()), uE2 = [PE[0] + uE[0] * 3, PE[1] + uE[1] * 3]; yol[3] = uE2; const ofs = (d) => yol.map((p, i) => { const n = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }, n0 = i ? n(yol[i - 1], p) : n(p, yol[i + 1]), n1 = i < yol.length - 1 ? n(p, yol[i + 1]) : n0, k = 1 + n0[0] * n1[0] + n0[1] * n1[1]; return [p[0] + ((n0[0] + n1[0]) / k) * d, p[1] + ((n0[1] + n1[1]) / k) * d]; });
    const KW = 1.55, i0 = ofs(-0.05), i1 = ofs(KW), i2 = ofs(KW + 0.18), i3 = ofs(KW + 5.4), zem = (x, y) => egim(x, y), bant = (ad, A, B, dz, c, m, uvk) => { for (let s = 0; s < 3; s++) for (let i = 0; i < m; i++) { const l = (K, f) => [K[s][0] + (K[s + 1][0] - K[s][0]) * f, K[s][1] + (K[s + 1][1] - K[s][1]) * f], a = l(A, i / m), b = l(A, (i + 1) / m), d = l(B, i / m), e = l(B, (i + 1) / m), z = (p) => [p[0], p[1], g + zem(...p) + dz]; Y(ad).dort(z(d), z(e), z(b), z(a), [d, e, b, a].flatMap((p) => [p[0] / uvk, p[1] / uvk]), c); } };
    bant("Parke", i0, i1, 0.09, R.parke, 24, 2);
    for (let s = 0; s < 3; s++) { const a = i1[s], b = i1[s + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / 0.8), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [u[1], -u[0]]; for (let i = 0; i < m; i++) { const f = (i + 0.5) / m, p = [a[0] + (b[0] - a[0]) * f + n[0] * 0.09, a[1] + (b[1] - a[1]) * f + n[1] * 0.09]; S.kutu("sfBeton", p, u, g + zem(...p) - 0.2, l / m - 0.012, 0.18, 0.31, kar(sec(R.bordur), 0.92 + r() * 0.16), 0.8); }
      if (s === 2 || s === 1) for (let d = 1.6; d < l - 0.5; d += 2.3) { const p = [a[0] + u[0] * d - n[0] * 0.2, a[1] + u[1] * d - n[1] * 0.2], z = g + zem(...p) + 0.08; S.torna("sfBoya", p, Array.from({ length: 7 }, (_, i) => { const f = (i / 6) * PI * 0.5; return [Math.max(0.004, 0.17 * Math.cos(f)), z + 0.2 * Math.sin(f)]; }), 14, kar(R.sari, 0.9 + r() * 0.1)); } }
    { const A = [i2[2], i2[3]], B = [i3[2], i3[3]], m = 24; for (let i = 8; i < m; i++) { const l = (K, f) => [K[0][0] + (K[1][0] - K[0][0]) * f, K[0][1] + (K[1][1] - K[0][1]) * f], q = [l(B, i / m), l(B, (i + 1) / m), l(A, (i + 1) / m), l(A, i / m)]; Y("Kup").dort(...q.map((p) => [p[0], p[1], g + zem(...p) + 0.015]), q.flatMap((p) => [p[0] / 3, p[1] / 3]), R.kup); } }
    for (let i = 0; i < (cep ? 60 : 300); i++) { const s = (r() * 3) | 0, f = r(), p = [i0[s][0] + (i0[s + 1][0] - i0[s][0]) * f, i0[s][1] + (i0[s + 1][1] - i0[s][1]) * f], q = r() < 0.6 ? 0 : 1, c = q ? [i2[s][0] + (i2[s + 1][0] - i2[s][0]) * f, i2[s][1] + (i2[s + 1][1] - i2[s][1]) * f] : p, l = Math.hypot(i0[s + 1][0] - i0[s][0], i0[s + 1][1] - i0[s][1]), n = [(i0[s + 1][1] - i0[s][1]) / l, -(i0[s + 1][0] - i0[s][0]) / l], e = q ? 0.02 : 0.08; ot(Y("Ot"), [c[0] + n[0] * e, c[1] + n[1] * e, g + zem(...c) + (q ? 0.0 : 0.09)], 0.03 + r() ** 3 * 0.14, r, R.ot, 4); }
  }
  o.yap = () => { const bos = (x, y) => uz(x, y) < 11; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); duvarlar(); cardak(); icerisi(); cevre(); };
  // Yoldaki düz asfalt; köşede mavi levha (yazısız)
  cevreEkle(S, o, () => { const z = (x, y) => S.h(x, y) + 0.027, c = "#74757a", M1 = [M0[0] + u0[0] * 5.4, M0[1] + u0[1] * 5.4], t = [-u0[1], u0[0]], at = (a, b) => [M1[0] + t[0] * a + u0[0] * b, M1[1] + t[1] * a + u0[1] * b]; yama(S, "dcAsfalt", [at(-15, -9), at(15, -9), at(13, 11), at(-13, 11)], z, c); const p = at(1.1, -0.35), k = g + egim(...p) + 0.08; S.torna("demir", p, [[0.035, k], [0.035, k + 3]], 9, [0.35, 0.37, 0.38]); levhaD(S, [p[0] + u0[0] * 0.05, p[1] + u0[1] * 0.05], k + 2.45, u0, 0.5, 0.55, "#1c62a8", { cer: "#e8e9e6" }); });
  return o;
}
