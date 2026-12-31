// KEÇECİZÂDE FUAD PAŞA TÜRBESİ (Binbirdirek, Fatih/İstanbul; 1869 sonrası): sekizgen, dört yüzü dilimli at nalı kemerli, bütün yüzleri Endülüs üslubunda oyma mermer
// Dayanak: harita konumu (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar (eski Kongre Kütüphanesi fotoğrafı dahil), KÜRE Ansiklopedi. Ölçüler fotoğraf oranından kestirildi.
// D3(x,y,h): türbe ortasından doğu, kuzey, yukarı (metre). Kapı kuzeydoğuya, avluya bakar; öteki üç kemer pencere, aradaki dört yüz sağırdır. İçinin serbest fotoğrafı yoktur, kapı kapalıdır.
import { ciplak } from "./bulut-c-cevre.js";
import * as THREE from "three";
import { ccw, temel, icinde } from "./yapi.js";
import { yum, dortN } from "./bursa-ortak.js";
import { fpMalzeme, uvA, AT, dilim4, MAD, SEB } from "./fuad-pasa-doku.js";
import { fpCevre } from "./fuad-pasa-cevre.js";
import { UV, KUR, KURK, kar, ters, cokgen, cerceve, kursunKubbe, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";

const AP = 3.72, HL = AP * Math.tan(Math.PI / 8), RV = AP / Math.cos(Math.PI / 8), KAPI = (33 * Math.PI) / 180, P2 = Math.PI * 2;
const MER = renk("#ece6da"), GRI = renk("#d2ccbf"), KOY = renk("#a39d90"), SOM = [0.92, 0.92, 0.92], KAPR = renk("#4b7566"), sag = (a, b, x) => a + (b - a) * x;

export function fuadPasa(S) {
  const C = [0, 0], Z = S.ham(0, 0) + 0.05, DV = cokgen(8, AP, KAPI), D3 = (x, y, h) => [x, y, Z + h], yon = (a) => [Math.cos(a), Math.sin(a)], uzak = (x, y) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, x * Math.cos(KAPI + (k * Math.PI) / 4) + y * Math.sin(KAPI + (k * Math.PI) / 4)); return m; }, n0 = yon(KAPI), t0 = [-n0[1], n0[0]], W = (a, b, h) => [n0[0] * a + t0[0] * b, n0[1] * a + t0[1] * b, Z + h];
  const o = {
    C, merkez: C, yari: 7.5, on: n0, T: (a, b) => [a, b], Z, G: Z, D3, W, uzak, tepe: 14.5, vakit: "ogle", insanOto: 0, eskiMezar: true, engeller: [], dolu: [DV], alan: [], agac: [], hedefKay: [1.8, -0.9],
    yayDar: [-10, 1], bakis: { u: yon((205 * Math.PI) / 180), e: 0.02, d: 18.4 }, yuru: [...W(9, 1.2, 0).slice(0, 2), 0, 0], icMalzeme: () => fpMalzeme(S.cep)
  };
  fpCevre.hazirla(S, o); o.serbest = (x, y) => (uzak(x, y) < AP + 0.95 ? false : o.serbest2(x, y));
  o.ziyaret = () => [
    { yol: [D3(-20, -10.4, 1.9), D3(-15.5, -6.8, 1.6), D3(-12.4, -5.0, 1.6)], bak: D3(0, 0, 5.6), ad: "Keçecizâde Fuad Paşa Türbesi", yazi: "Tanzimat devrinin sadrazamlarından Keçecizâde Fuad Paşa 1869'da Nice'te vefat etti, naaşı İstanbul'a getirildi. Sekiz köşeli, kubbeli türbesi kabrinin üzerine sonradan yapıldı." },
    { yol: [D3(-7.8, -6.4, 1.6), D3(-4.4, -8.6, 1.6), D3(-3.4, -8.8, 1.65)], bak: D3(-1.2, -3.4, 4.0), ad: "Mermer oymalar", yazi: "Sağır yüzlerin ortasında boncuk dizili, dört dilimli bir madalyon vardır; içi kıvrık dallarla doludur. Köşe sütunları kızıl taştandır." },
    { yol: [D3(-5.2, -7.4, 1.65), D3(-7.0, -5.2, 1.65)], bak: D3(-3.1, -2.0, 3.9), ad: "Şebekeli pencereler", yazi: "Pencerelerin kemerleri at nalı biçiminde ve dilim dilimdir. İçlerini düğümlerle örülmüş yeşil bir şebeke kapatır. Duvarları baştan başa Endülüs üslubunda kabartmalar kaplar." },
    { yol: [D3(-7.2, -8.4, 1.65), D3(-4.6, -11.4, 1.7)], bak: D3(11.6, 1.2, 5.6), ad: "Fuad Paşa Camii", yazi: "Türbenin yanındaki sekizgen, tek kubbeli camiyi de Fuad Paşa yaptırdı. Yerinde Fatih devrine bağlanan ve 1865 yangınında yanan Uzun Şücâ' Mescidi vardı." },
    { yol: [D3(6.6, 7.2, 1.65), W(7.8, 1.4, 1.65)], bak: W(AP, 0, 6.4), ad: "Kapı yüzü", yazi: "Kapının üstünde baklava kafesli, dilimli bir taç yükselir. Duvarın en üstünü oymalı kuşaklar ve dişli bir korkuluk dolaşır." },
    { yol: [W(8.0, 0.2, 1.65), W(7.3, 0, 1.66)], bak: W(AP, 0, 3.1), ad: "Kapı önünde dua", yazi: "Yeşil kapının kanatlarında gülçeler ve kıvrık dallar oymalıdır. İçinin serbest lisanslı fotoğrafı bulunmadığı için ziyaret burada, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...W(6.2, 1.5, 0), W(AP, 0, 0).slice(0, 2), "dua", "amca"], [...D3(-8.4, 1.6, 0), [0, 0], "bagli", "hanim"]];
  o.yap = () => { cep = o.cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - 8, y + 4) > 24); govde(); for (let k = 0; k < 8; k++) kose(k); sacak(); fpCevre(S, o); // Fotoğraflarda önde ve yanda duran yapraksız ağaçlar
    { let q = 1869; const r = () => (q = (q * 16807) % 2147483647) / 2147483647, m = o.merkez || [0, 0], u = o.bakis.u, X = { P: (a, b) => [m[0] + u[0] * b - u[1] * a, m[1] + u[1] * b + u[0] * a], g: S.ham(...m) }; for (const [a, b, H, k] of [[-7.4, 6.4, 9.5, 0.16], [7.8, 4.2, 10.5, 0.18], [9.5, -4.5, 10, 0.17]]) ciplak(S, X, "fpDuz", a, b, 0, H, k, [0.13, 0.115, 0.1], r, { dal: 3, kat: 4, ilk: 0.36 }); } };
  let cep = !!S.cep;

  // Yatay kesitli parça: L = [[z, y]..] alttan üste; ton her yüzey için
  function prof(F, ad, x0, x1, L, r = MER) { const Y = S.b(ad); for (let i = 1; i < L.length; i++) { const [z0, y0] = L[i - 1], [z1, y1] = L[i], dv = Math.hypot(z1 - z0, y1 - y0) / 4, du = (x1 - x0) / 4; if (dv < 1e-4) continue; Y.dort(F.V(x0, y0, z0), F.V(x1, y0, z0), F.V(x1, y1, z1), F.V(x0, y1, z1), [0, y0 / 4, du, y0 / 4, du, y0 / 4 + dv, 0, y0 / 4 + dv], r, z1 < z0 - 0.02 ? 1.03 : 1); } }
  const yarim = (F, ad, x, w, y0, y1, z, r = MER) => { const u = uvA(ad); F.dik("fpOyma", x, x + w, y0, y1, z, u, r); F.dik("fpOyma", x - w, x, y0, y1, z, [u[2], u[1], u[0], u[3]], r); };
  // Kuşak: 1,2 m'lik oyma parça ortadan iki yana yinelenir
  const bant = (F, ad, x0, x1, y0, y1, z, r = MER) => { const L = AT[ad][4]; for (let k = Math.floor(x0 / L); k * L < x1; k++) { const a = Math.max(x0, k * L), b = Math.min(x1, (k + 1) * L); if (b - a > 0.004) F.dik("fpOyma", a, b, y0, y1, z, uvA(ad, a / L - k, 0, b / L - k, 1), r); } };

  // Kemer sınırları: s = 0 dış silme, 1 iç dilimli kenar; y0 eşik
  const YS = 3.72; let M = 76;
  function sinir(s, y0) {
    const R = []; for (let i = 0; i <= M; i++) { const q = i / M, jm = 0.2, p = Math.max(0, (q - jm) / (1 - jm)); let I, D; if (q < jm) { const t = q / jm; I = [0.8, sag(y0, YS, t)]; D = [1.27, sag(y0, YS - 0.42, t)]; } else {
      { const a = sag(-0.72, Math.PI / 2, yum(0.1, 1, p) * 0.35 + 0.65 * Math.max(0, (p - 0.1) / 0.9)), dl = Math.abs(Math.sin(((p - 0.1) / 0.9) * Math.PI * 5.5)), r = 0.72 + 0.085 * dl + 0.1 * Math.max(0, (p - 0.9) / 0.1); I = p < 0.1 ? [sag(0.8, 0.55, p / 0.1), YS + 0.13 * (p / 0.1)] : [r * Math.cos(a), YS + 0.62 + r * 1.0 * Math.sin(a)]; }
      { if (p < 0.2) { const t = p / 0.2; D = [1.27 - 0.17 * Math.sin((t * Math.PI) / 2), YS - 0.42 + 0.5 * t]; } else { const t = (p - 0.2) / 0.8, a = sag(-0.42, Math.PI / 2, t), e = Math.max(0, Math.sin(a)); D = [1.205 * Math.cos(a), YS + 0.57 + (a < 0 ? 1.2 : 1.22) * Math.sin(a) + 0.13 * e ** 5]; } } }
      R.push([sag(D[0], I[0], s), sag(D[1], I[1], s)]); } return [...R, ...ters(R.slice(0, -1)).map(([x, y]) => [-x, y])]; }
  const KES = [[0, 0], [0.03, 0.075], [0.1, 0.09], [0.15, 0.06], [0.19, 0.0], [0.24, 0.0], [0.28, 0.045], [0.35, 0.05], [0.4, 0.0], [0.45, -0.05], [0.5, -0.05], [0.54, -0.015], [0.6, -0.03], [0.64, -0.1], [0.7, -0.14], [0.75, -0.11], [0.81, -0.13], [0.85, -0.22], [0.92, -0.26], [1, -0.24], [1, -0.5]];
  const KTON = [0.9, 0.98, 1, 0.94, 0.72, 0.74, 0.96, 1, 0.76, 0.66, 0.7, 0.95, 0.88, 0.64, 0.66, 0.88, 0.82, 0.58, 0.6, 0.72, 0.5]; // silme çukurları gölgede
  function kemer(F, y0) { const K = KES.map(([s]) => sinir(s, y0)), n = K[0].length - 1; ag(S.b("fpMermer"), (i, j) => F.V(K[j][i][0], K[j][i][1], KES[j][1]), n, KES.length - 1, (i, j) => kar(MER, KTON[j]), (i, j) => [K[j][i][0] / 4 + j * 0.013, K[j][i][1] / 4]);
    // Üzengi taşları: iki yanda dışa kıvrılan küçük beyaz tomarlar
    for (const s of [-1, 1]) for (const [dx, dy, r] of [[0, 0, 0.075], [0.055, -0.07, 0.06], [0.05, 0.06, 0.055]]) { cubuk(S, "fpDuz", F.V(s * (0.6 + dx), YS + 0.06 + dy, -0.42), F.V(s * (0.6 + dx), YS + 0.06 + dy, -0.02), r, MER, 9); S.b("fpDuz").geo(new THREE.SphereGeometry(r, 9, 6), F.mat(s * (0.6 + dx), YS + 0.06 + dy, -0.02), MER); }
    return [K[0], K[K.length - 1]]; }

  function govde() {
    M = cep ? 44 : 76; temel(S, "fpMermer", ofset(DV, 0.5), Z, KOY); S.b("fpDuz").duz(ofset(DV, 0.62), null, Z + 0.07, KOY); S.silme("fpDuz", DV, Z - 0.3, 0.37, 0.62, KOY);
    DV.forEach((p, i) => {
      const F = yuz(S, p, DV[(i + 1) % 8], Z), l = HL, acik = i % 2 === 0, kapi = !i, y0 = kapi ? 0.72 : 1.42;
      if (acik) { const [dis] = kemer(F, y0), a = l; F.sek("fpMermer", sekilN([[-a, 0], [dis[dis.length - 1][0], 0], ...(kapi ? [] : [[dis[dis.length - 1][0], y0]]), ...ters(dis), ...(kapi ? [] : [[dis[0][0], y0]]), [dis[0][0], 0], [a, 0], [a, 8.1], [-a, 8.1]]), -0.3, 0.3, MER); if (!kapi) { F.sek("fpMermer", sekilN(dortN(-1.3, 1.3, 0, y0)), -0.3, 0.3, MER); prof(F, "fpMermer", -l + 0.2, l - 0.2, [[0.3, 0], [0.3, 0.42], [0.16, 0.5], [0.12, 0.72], [0.09, 0.8], [0, 0.83]], GRI); prof(F, "fpDuz", -1.29, 1.29, [[0, 1.3], [0.12, 1.34], [0.12, 1.42], [-0.5, 1.43]], MER); } icKemer(F, kapi, y0); }
      else { F.sek("fpMermer", sekilN(dortN(-l, l, 0, 8.1)), -0.3, 0.3, MER); saffAlt(F, l); yarim(F, "alt", 0, 1.3, 2.93, 4.9, 0.014);
        // Boncuk dizisi
        const n = 46; for (let k = 0; k < n; k++) { const t = ((k + 0.5) / n) * P2, r = dilim4(t) * 0.865, X = r * MAD.sx * Math.cos(t), Y = 2.93 + (MAD.y + r * MAD.sy * Math.sin(t)) * (1.97 / 1.9); S.b("fpDuz").geo(new THREE.SphereGeometry(0.043, cep ? 6 : 9, cep ? 4 : 6), F.mat(X, Y, 0.02), MER); }
        prof(F, "fpDuz", -l + 0.1, l - 0.1, [[0, 4.93], [0.07, 4.96], [0.07, 5.0], [0.03, 5.02]]); bant(F, "dis", -l + 0.12, l - 0.12, 5.02, 5.34, 0.03); }
      prof(F, "fpDuz", -l + 0.1, l - 0.1, acik ? [[0.02, 5.5], [0.05, 5.52], [0.05, 5.56], [0.01, 5.58]] : [[0, 5.34], [0.09, 5.37], [0.12, 5.44], [0.12, 5.48], [0.03, 5.56]]); if (!acik || 1) yarim(F, kapi ? "ustD" : acik ? "ustW" : "ustK", 0, 1.3, acik ? 5.62 : 5.56, 8.04, 0.02, acik ? MER : MER);
      F.dik("fpAkinti", -l + 0.1, l - 0.1, acik ? 5.7 : 5.6, 8.03, 0.045, [i * 0.37, 0, i * 0.37 + 0.8, 1]); if (!acik) { F.dik("fpAkinti", -l + 0.2, l - 0.2, 3.0, 4.92, 0.1, [i * 0.61, 0, i * 0.61 + 0.7, 1], [1, 1, 1]); F.dik("fpAkinti", -l + 0.05, l - 0.05, 0.98, 2.05, 0.215, [i * 0.23, 0, i * 0.23 + 0.9, 1]); }
      if (acik) { // kemerin sivri tepesi panonun alt kenarına biner
        F.kutu("fpDuz", 0, 5.55, 0.05, 0.34, 0.12, 0.07, MER); }
    });
  }
  // Sağır yüzün kaidesi: kademeli taban, kartuşlu gövde, silme ve palmetli kuşak
  function saffAlt(F, l) {
    prof(F, "fpMermer", -l, l, [[0.44, 0], [0.44, 0.5], [0.36, 0.56], [0.34, 0.86], [0.38, 0.9], [0.38, 0.96], [0.25, 1.1], [0.23, 1.28], [0.17, 1.36], [0.17, 2.04], [0.22, 2.07], [0.24, 2.14], [0.31, 2.19], [0.31, 2.25], [0.11, 2.27], [0.1, 2.74], [0.16, 2.77], [0.17, 2.83], [0.08, 2.88], [0.06, 2.92], [0, 2.93]], MER);
    for (const [x, w] of [[-0.82, 0.36], [0, 0.38], [0.82, 0.36]]) { const K = [[-w, 1.6], [-w + 0.07, 1.52], [w - 0.07, 1.52], [w, 1.6], [w, 1.84], [w - 0.07, 1.92], [-w + 0.07, 1.92], [-w, 1.84]].map(([a, b]) => [a + x, b]); F.sek("fpDuz", sekilN(K), 0.17, 0.035, MER); }
    bant(F, "friA", -l + 0.16, l - 0.16, 2.27, 2.74, 0.112);
  }
  // Açıklığın içi: üstte yedi düğümlü şebeke; altta kapı kanatları ya da parmaklık
  function icKemer(F, kapi, y0) {
    const z = -0.46; F.dik("blCam", -0.95, 0.95, y0, 5.5, z - 0.16); F.dik("fpSebeke", -0.86, 0.86, YS - 0.12, YS + 1.6, z + 0.02, SEB.gul); F.dik("fpSebeke", -0.86, 0.86, YS - 0.12, YS + 1.6, z - 0.03, SEB.gul, renk("#35514a"));
    if (!kapi) { F.dik("fpSebeke", -0.8, 0.8, y0, YS + 0.02, z + 0.02, SEB.uzun); F.dik("fpSebeke", -0.8, 0.8, y0, YS + 0.02, z - 0.03, SEB.uzun, renk("#35514a")); F.kutu("blAhsap", 0, YS - 0.03, z, 1.6, 0.07, 0.07, KAPR); return; }
    const u = uvA("kapi"); for (const s of [-1, 1]) F.dik("fpKapi", s < 0 ? -0.8 : 0.008, s < 0 ? -0.008 : 0.8, y0, YS + 0.02, z + 0.04, s < 0 ? u : [u[2], u[1], u[0], u[3]], KAPR); F.kutu("blAhsap", 0, y0, z + 0.05, 0.05, YS - y0, 0.05, kar(KAPR, 0.8)); F.kutu("blAhsap", 0, YS, z + 0.03, 1.62, 0.07, 0.09, kar(KAPR, 0.9)); F.kutu("demir", 0.1, 1.95, z + 0.06, 0.05, 0.14, 0.02, renk("#1a1d1c"));
    // Basamaklar
    S.kutu("fpDuz", F.at(0, 0.05), F.d, Z, 2.56, 1.0, 0.72, GRI); S.kutu("fpDuz", F.at(0, 0.62), F.d, Z - 0.1, 3.0, 0.95, 0.42, KOY); prof(F, "fpDuz", -1.52, 1.52, [[1.05, 0.26], [1.12, 0.29], [1.12, 0.33], [1.08, 0.36]], KOY);
  }
  // Köşe: kademeli kaide, kızıl sütun, başlık, tomar ve üst ayak
  function kose(k) {
    const a = KAPI + ((k - 0.5) * Math.PI) / 4, n = yon(a), t = [-n[1], n[0]], q = (r) => [n[0] * r, n[1] * r], Y = (r) => { const p = q(r); return yuz(S, [p[0] - t[0], p[1] - t[1]], [p[0] + t[0], p[1] + t[1]], Z); }, kt = (ad, w, d, r, y, h, c = MER) => S.kutu(ad, q(r), t, Z + y, w, d, h, c), don = 0.93 + 0.07 * Math.sin(k * 5);
    const kes = (L, w, c = MER) => { for (let i = 1; i < L.length; i++) { const [r0, y0] = L[i - 1], [r1, y1] = L[i], e = (r) => w + (r - 4.1) * 0.9, V = (r, s, h) => [n[0] * r + t[0] * s, n[1] * r + t[1] * s, Z + h]; for (const [A, C1, D1, E] of [[V(r0, -e(r0), y0), V(r0, e(r0), y0), V(r1, e(r1), y1), V(r1, -e(r1), y1)], [V(r0, e(r0), y0), V(3.4, e(r0), y0), V(3.4, e(r1), y1), V(r1, e(r1), y1)], [V(3.4, -e(r0), y0), V(r0, -e(r0), y0), V(r1, -e(r1), y1), V(3.4, -e(r1), y1)]]) S.b("fpDuz").dort(A, C1, D1, E, [0, y0 / 4, 0.14, y0 / 4, 0.14, y1 / 4, 0, y1 / 4], kar(c, don)); } };
    kes([[4.44, 0], [4.44, 0.62], [4.36, 0.7], [4.34, 0.98], [4.24, 1.12], [4.24, 1.22], [4.17, 1.26], [4.17, 2.02], [4.22, 2.06], [4.3, 2.16], [4.3, 2.24], [4.17, 2.27], [4.17, 2.74], [4.24, 2.78], [4.24, 2.84], [3.6, 2.85]], 0.25);
    { const F = Y(4.175), u = uvA("ped"), v = uvA("dug"); F.dik("fpOyma", -0.21, 0.21, 1.3, 2.0, 0.004, u, MER); F.dik("fpOyma", -0.21, 0.21, 2.29, 2.72, 0.004, v, MER); }
    const c = q(RV + 0.0); S.torna("fpDuz", c, [[0.2, Z + 2.84], [0.21, Z + 2.9], [0.17, Z + 2.95]], 18, GRI); S.torna("fpSomaki", c, [[0.142, Z + 2.94], [0.146, Z + 4.0], [0.138, Z + 5.02]], 18, SOM, 1, 0.5); S.torna("fpDuz", c, [[0.16, Z + 4.98], [0.17, Z + 5.03], [0.15, Z + 5.07]], 18, MER);
    // Başlık: aşağıdan genişleyen kare çan
    { const Yb = S.b("fpOyma"), u = uvA("bas"), V = (r, s, d, h) => [c[0] + n[0] * d + t[0] * s, c[1] + n[1] * d + t[1] * s, Z + h]; for (const [y0, y1, a0, a1] of [[5.06, 5.4, 0.135, 0.215]]) for (const [e, f] of [[1, 0], [0, 1], [0, -1]]) { const P = (w, s, h) => (e ? V(0, s * w, w, h) : V(0, f * w, -f * s * w, h)); Yb.dort(P(a0, -1, y0), P(a0, 1, y0), P(a1, 1, y1), P(a1, -1, y1), [u[0], u[1], u[2], u[1], u[2], u[3], u[0], u[3]], MER); } }
    kt("fpDuz", 0.47, 0.47, RV, 5.4, 0.1); kt("fpDuz", 0.42, 0.42, RV - 0.02, 5.5, 0.05, GRI); // tomar
    kt("fpDuz", 0.38, 0.4, RV - 0.04, 5.55, 0.46); { const F = Y(RV + 0.165); F.dik("fpOyma", -0.19, 0.19, 5.56, 6.0, 0.004, uvA("kon"), MER); for (const s of [-1, 1]) for (const d of [0.02]) cubuk(S, "fpDuz", F.V(s * 0.14, 5.84, -0.2), F.V(s * 0.14, 5.84, 0.05 + d), 0.085, MER, 12), S.b("fpDuz").geo(new THREE.SphereGeometry(0.084, 12, 6), F.mat(s * 0.14, 5.84, 0.05 + d).multiply(new THREE.Matrix4().makeScale(1, 1, 0.35)), MER); }
    kt("fpDuz", 0.34, 0.34, RV - 0.06, 6.0, 1.86); { const F = Y(RV + 0.112), u = (a0, a1) => uvA("pil", 0, a0, 1, a1); F.dik("fpOyma", -0.15, 0.15, 6.03, 6.62, 0.004, u(0, 0.3), MER); F.kutu("fpSomaki", 0, 6.68, 0.004, 0.17, 0.5, 0.02, SOM); cerceve(F, -0.13, 0.13, 6.64, 7.22, [[0, 0.03, 0.03]], "fpDuz", MER); F.dik("fpOyma", -0.15, 0.15, 7.24, 7.66, 0.004, u(0.3, 0.51), MER); F.dik("fpOyma", -0.17, 0.17, 7.68, 7.9, 0.03, uvA("bas", 0, 0, 1, 0.55), MER); }
    kt("fpDuz", 0.4, 0.42, RV - 0.05, 7.88, 0.12);
  }
  // Saçak: köşelerde öne çıkan kat kat kuşaklar, kızıl bant, dişli korkuluk
  function sacak() {
    const e = 0.27, c = 0.09, H0 = []; DV.forEach((v, k) => { const f0 = KAPI + ((k - 1) * Math.PI) / 4, f1 = KAPI + (k * Math.PI) / 4, n0 = yon(f0), n1 = yon(f1), a0 = [-n0[1], n0[0]], a1 = [-n1[1], n1[0]], vv = yon(f0 + Math.PI / 8), r = (AP + c) / Math.cos(Math.PI / 8); H0.push([v[0] - a0[0] * e, v[1] - a0[1] * e], [v[0] - a0[0] * e + n0[0] * c, v[1] - a0[1] * e + n0[1] * c], [vv[0] * r, vv[1] * r], [v[0] + a1[0] * e + n1[0] * c, v[1] + a1[1] * e + n1[1] * c], [v[0] + a1[0] * e, v[1] + a1[1] * e]); });
    const hal = (d) => ofset(H0, d), kn = (d, f) => { const P = hal(d); P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.05) f(yuz(S, p, q, Z), i % 5 === 4, i); }); };
    // [dışa çıkma, yükseklik] kesiti boyunca kesintisiz yüzey
    const kesit = (ad, L, r = MER) => { for (let i = 1; i < L.length; i++) { const A = hal(L[i - 1][0]), D = hal(L[i][0]), y0 = Z + L[i - 1][1], y1 = Z + L[i][1]; A.forEach((a, k) => { const m = (k + 1) % A.length, l = Math.hypot(A[m][0] - a[0], A[m][1] - a[1]) / 4; S.b(ad).dort([...a, y0], [...A[m], y0], [...D[m], y1], [...D[k], y1], [0, y0 / 4, l, y0 / 4, l, y0 / 4 + 0.03, 0, y0 / 4 + 0.03], r, L[i][0] > L[i - 1][0] + 0.02 ? 0.82 : 1); }); } };
    kesit("fpDuz", [[-0.1, 7.98], [0.02, 8.0], [0.05, 8.04], [0.05, 8.22], [0.12, 8.24], [0.14, 8.3], [0.1, 8.31]]); kn(0.05, (F, uz) => { const n = uz ? 9 : 1; for (let j = 0; j < n; j++) { const x = uz ? ((j + 0.5) / n - 0.5) * F.l : 0; F.sek("fpDuz", sekilN([[x - 0.09, 8.22], [x - 0.05, 8.08], [x + 0.05, 8.08], [x + 0.09, 8.22]]), 0, 0.045, MER); } });
    kesit("fpDuz", [[0.1, 8.31], [0.1, 8.36], [0.07, 8.37], [0.07, 8.56], [0.1, 8.57], [0.1, 8.62]]); kesit("fpSomaki", [[0.07, 8.385], [0.095, 8.39], [0.095, 8.54], [0.07, 8.545]], SOM); kn(0.1, (F, uz) => { for (const x of uz ? [-0.98, -0.72, 0, 0.72, 0.98] : F.l > 0.2 ? [0] : []) F.sek("fpSomaki", sekilN(Array.from({ length: 24 }, (_, i) => { const t = (i / 24) * P2, r = 0.135 * (0.9 + 0.1 * Math.cos(4 * t)); return [x + r * Math.cos(t), 8.465 + r * Math.sin(t)]; })), 0, 0.05, SOM, 1); });
    kesit("fpDuz", [[0.1, 8.62], [0.18, 8.63], [0.2, 8.69], [0.15, 8.7], [0.15, 8.97], [0.23, 8.99], [0.25, 9.03], [0.21, 9.05], [0.21, 9.48], [0.3, 9.5], [0.33, 9.57], [0.33, 9.68], [0.44, 9.73], [0.48, 9.8], [0.48, 9.86], [0.3, 9.87]]); kn(0.15, (F) => bant(F, "tab", -F.l / 2, F.l / 2, 8.7, 8.97, 0.006)); kn(0.21, (F) => bant(F, "friU", -F.l / 2, F.l / 2, 9.05, 9.48, 0.006));
    // Yumru dizisi ve dişli korkuluk: aralarında yuvarlak delikler, tepede iri boncuklar
    kn(0.33, (F, uz) => { const n = Math.max(1, Math.round(F.l / (cep ? 0.27 : 0.2))); for (let j = 0; j < n; j++) S.b("fpDuz").geo(new THREE.SphereGeometry(0.052, cep ? 5 : 7, cep ? 3 : 5), F.mat(((j + 0.5) / n - 0.5) * F.l, 9.625, 0.02), GRI); void uz; });
    kn(0.4, (F) => { const n = Math.max(1, Math.round(F.l / (cep ? 0.29 : 0.235))), g = F.l / n; for (let j = 0; j < n; j++) { const x = ((j + 0.5) / n - 0.5) * F.l, w = g / 2, L = [[x - w, 9.85], [x + w, 9.85], [x + w, 10.02]]; for (let k = 0; k <= 8; k++) { const t = (k / 8) * Math.PI; L.push([x + w * (0.98 - 0.0 * k) * Math.cos(t), 10.03 + 0.125 * Math.sin(t)]); } L.push([x - w, 10.02]); const del = Array.from({ length: 10 }, (_, k) => { const t = (-k / 10) * P2; return [x + w * 0.56 * Math.cos(t), 9.985 + 0.066 * Math.sin(t)]; }); F.sek("fpDuz", sekilN(L, [del]), 0, 0.1, KOY); S.b("fpDuz").geo(new THREE.SphereGeometry(0.052, cep ? 5 : 7, cep ? 3 : 5), F.mat(x - w, 10.1, 0.07), GRI); cubuk(S, "fpDuz", F.V(x - w, 9.86, 0.1), F.V(x - w, 10.08, 0.12), 0.026, GRI, 5); } });
    for (let k = 0; k < 8; k++) { const a = KAPI + ((k - 0.5) * Math.PI) / 4, n = yon(a), t = [-n[1], n[0]], r = (AP + c + 0.42) / Math.cos(Math.PI / 8), F = yuz(S, [n[0] * r - t[0], n[1] * r - t[1]], [n[0] * r + t[0], n[1] * r + t[1]], Z), H = [[-0.13, 9.86], [0.13, 9.86], [0.17, 10.05], [0.1, 10.16], [0.07, 10.12], [0.05, 10.24], [0, 10.36], [-0.05, 10.24], [-0.07, 10.12], [-0.1, 10.16], [-0.17, 10.05]]; F.sek("fpDuz", sekilN(H), -0.05, 0.12, KOY); }
    // Kurşun çatı ve alçak kubbe
    const yc = Z + 9.9, R = 3.3; S.b("kursun").duz(hal(0.38), null, yc - 0.01, KURK); S.torna("kursun", C, [[R + 0.34, yc], [R + 0.3, yc + 0.22], [R + 0.05, yc + 0.28]], 48, KURK); kursunKubbe(S, C, yc + 0.25, R, 2.35, { nk: 24, n: 56, al: 0, kal: 0.028, r: [0.62, 0.56, 0.49] }); S.torna("blAltin", C, [[0.3, yc + 2.56], [0.14, yc + 2.72], [0.09, yc + 2.86], [0.26, yc + 3.05], [0.24, yc + 3.18], [0.07, yc + 3.34], [0.05, yc + 3.9], [0.02, yc + 4.0]], 16); S.b("blAltin").geo(new THREE.TorusGeometry(0.15, 0.03, 7, 18, 4.9), new THREE.Matrix4().makeTranslation(0, yc + 4.14, 0).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2 + 0.7)));
  }
  void icinde; void ccw; void KUR; void UV; return o;
}
