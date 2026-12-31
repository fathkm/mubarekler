// ÇOBAN BEY TÜRBESİ (Molla Arap, Yıldırım, Bursa): yıkılmış ön bölümünün izini taşıyan moloz-tuğla cephe, tuğla kemerli turkuaz demir kapı, kiremit renkli basık kubbe; sağında sarmaşıklı eski duvar.
// Dayanak: Commons'taki tek serbest fotoğraf (kapılı cephe). Ölçüler tek karenin kaçış noktasından; ölçek haritadaki 8,6 m'lik yapı enine bağlandı.
// Tahmin: cephenin yönü (sokağın yapıya göre yeri ve cephe önündeki boş çimen güneyi gösteriyor), öteki üç yüz, eski duvarın görünmeyen ucu ve kalınlığı.
// Yerel eksen: cephe b = 0'da, yapı -b yönüne uzanır; a bakanın sağına, h cephe dibindeki çimenden yukarı.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { orgu, eskime, kubbe } from "./surici-orgu.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { doku } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, agacEkle } from "./bulut-a-ortak.js";
import { yaprakla } from "./sahabe-ortak.js";
import { cimen, yamaOrgu, kabukT } from "./bulut-a-hazire.js";

const R = {
  tas: T_(["#8a7f6c", "#958973", "#7b7263", "#9e907a", "#706c63", "#897760", "#807463"]), acik: T_(["#a29781", "#ada28a", "#938872", "#b5aa92", "#9a8d76"]), eski: T_(["#7f786f", "#8c857a", "#989083", "#6f6961", "#837a6b", "#908068"]),
  tugla: T_(["#8d6f60", "#836658", "#977a6b", "#7b5d4f", "#8a6c5f"]), harc: renk("#9c8362"), koyuH: renk("#7d6c5a"), kubbe: renk("#b9654a"), sacak: renk("#9c4a36"), kusak: renk("#6d6458"),
  boya: renk("#4fc0b4"), boyaK: renk("#3aa398"), demir: renk("#b9c4bd"), perde: renk("#8f8a80"), levha: renk("#8b908c"), pano: renk("#7f7a72"),
  ot: T_(["#566b30", "#637a38", "#475d28", "#74823f"]), cim: renk("#58692f"), sarmasik: T_(["#2f4828", "#273e22", "#3a552f", "#22381c", "#445c31"]), kizil: T_(["#7a4a2c", "#94562f"]), yaprak: T_(["#8d5f38", "#a8763f", "#6f4a30", "#b8a03f", "#7e5232"]), doseme: T_(["#b08a70", "#a37a62", "#a99c88", "#bb9880"]), incir: renk("#8b8377"), incirY: T_(["#8ea43e", "#a9b04a", "#c2a63c"]), mermer: renk("#c9c5b9")
};
const C0 = [0.35, -4.6], AL = -4.15, AR = 4.4, PL = -3.12, PR = 3.75, H1 = 5.05, D = 8.5, GB = -0.16, DX = 0.22, DW = 0.7, DH = 2.2, WA = 3.5; // cephe uçları, orta bölümün girintisi, kapı

export function cobanBey(S) {
  const X = eksen(S, C0, 176, [7, 8], 0.12), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep;
  const icB = (a, b, p = 0) => a > AL - p && a < AR + p && b > -D - p && b < p, duv = (a, b, p = 0) => a > WA - p && a < WA + 1.2 + p && b > -0.5 && b < 12.4 + p;
  const o = sahneO(S, X, {
    yari: 5, tepe: 6.2, vakit: "ogle", icKat: g, hedefKay: P(-0.3, 0).map((v, i) => v - C0[i]), bakisAyar: { u: -0.16, e: 0.02, d: 12, dik: { s: -0.12, e: 0.03, d: 17 } }, yayDar: [-6, 2], yama: { m: P(-1, 5), y: 17 },
    icMalzeme: () => aMalzeme("cbby", S.cep, 1301, () => ({ cbbyYap: Mt({ roughness: 0.75, side: 2 }), cbbyKabuk: Mt({ map: doku(kabukT(), { tam: true }), roughness: 1 }), cbbySac: Mt({ roughness: 0.7 }) })),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 7), Math.max(0, -9 - b, b - 14)); return g - 0.05 + (h - g + 0.05) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return icB(a, b, 0.4) || duv(a, b, 0.4) ? false : b > 0.4 && b < 15 && a > -9 && a < WA ? true : undefined; },
    dolu: [pol([[AL, 0], [AR, 0], [AR, -D], [AL, -D]]), pol([[WA, 12.2], [WA + 1.1, 12.2], [WA + 1.1, 0], [WA, 0]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.abs(a) < 7 && b > -10 && b < 12; }, alan: [["zemin", pol([[-10, 16], [5, 16], [5, 0], [-10, 0]])], ["cim", pol([[-10, 16], [5, 16], [5, 0], [-10, 0]])]], agac: [], yuru: [...P(0, 9), ...P(0.2, 3)]
  });
  o.ziyaret = () => [
    { yol: [V(-1.2, 12.5, 1.7), V(-0.8, 9.6, 1.68)], bak: V(0.1, 0, 2.9), ad: "Çoban Bey Türbesi", yazi: "Osman Gazi’nin oğlu Çoban Bey’in türbesidir. 14. yüzyıl başlarında yapıldı. Yanındaki mescit ve medrese 1855 depreminde yıkıldı, türbe 1971’de onarıldı. Baktığı yön yaklaşıktır." },
    { yol: [V(-1.8, 7, 1.68), V(-1.6, 5.2, 1.68)], bak: V(-0.4, 0, 3.6), ad: "Duvardaki izler", yazi: "Cephenin alt bölümü sıralı tuğla ve taştır. Ortada bir zamanlar buraya bitişen bir bölümün kopmuş duvar izleri görünür. En üstteki açık renkli moloz örgü onları kapatır." },
    { yol: [V(0.2, 6, 1.68), V(0.4, 4.6, 1.68)], bak: V(WA, 2.6, 2.6), ad: "Sarmaşıklı eski duvar", yazi: "Türbeye sağdan bitişen kalın moloz duvarın üstünü sarmaşık ve yabani incir sürgünleri kaplamıştır. Duvarın arkası ve ucu fotoğrafta görünmediği için yaklaşık çizildi." },
    { yol: [V(0.2, 3.2, 1.68), V(0.22, 2.0, 1.66)], bak: V(DX, 0, 1.75), ad: "Kapının önünde", yazi: "Tuğla kemerin altında turkuaz boyalı demir kapı vardır. İçeride Çoban Bey’inkiyle birlikte birkaç mezar daha bulunur. İçinin fotoğrafı bulunmadığından ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "cbby", o, R.tas, R.harc, 1301); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, F = hat([0, 0], [1, 0]);
  const kut = (ad, M, u0, u1, h0, h1, d, c, d0 = -0.02) => { const Q = [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]; pano("cbby" + ad, M, Q, d, c); yanlar("cbby" + ad, M, [...Q, Q[0]], d, d0, kar(c, 0.8)); };
  // Taş sırası ile tuğla sıraları; ort: tuğla payı
  const sirali = (M, u0, u1, h0, h1, { delik = [], ton, d = 0, tug = 2, K = R.tas, boy = [0.1, 0.24] } = {}) => { const N = (u, h, z = 0) => M(u, h, z + d); let h = h0; while (h < h1 - 0.02) { const k = Math.min(boy[0] + r() ** 1.4 * (boy[1] - boy[0]), h1 - h); orgu(Y("Tas"), Y("Harc"), N, { u0, u1, h0: h, h1: h + k, boy: [1, 1.1], en: [0.13, 0.5], g: 0.014, kose: 0.05, oyn: 0.018, pah: 0.016, kal: [-0.004, 0.032], dip: -0.008, K, harc: R.harc, delik, ton, ara: 0.4, r, ince: !cep }); h += k; const n = Math.max(0, Math.round(tug + (r() - 0.5) * 2)); for (let i = 0; i < n && h < h1 - 0.01; i++) { const q = Math.min(0.048, h1 - h); orgu(Y("Tugla"), Y("Harc"), N, { u0, u1, h0: h, h1: h + q, boy: [1, 1.1], en: [0.14, 0.36], g: 0.008, kose: 0.01, oyn: 0.008, pah: 0.006, kal: [-0.004, 0.018], dip: -0.006, K: R.tugla, harc: R.harc, delik, ton, ara: 0.3, r }); h += q; } } };

  function cephe() {
    const ton = eskime(r, { H: H1, ak: 0.12, nem: 0.12, leke: 0.12, akH: 0.8 }), ek = { h0: 0, h1: DH + 0.88, y: DH, w: (h) => { const q = DW + 0.24, k = h <= DH ? DW : q * Math.sqrt(Math.max(0, 1 - ((h - DH) / 0.88) ** 2)); return [DX - k, DX + k]; } }, G = (u, h, d = 0) => F(u, h, d + GB);
    // Alt bölüm: tuğlası bol sıralı örgü; uçlarda öne çıkan ayaklar
    sirali(G, PL, PR, -0.15, 2.42, { delik: [ek], ton, tug: 2.4 }); sirali(F, AL, PL, -0.15, H1, { ton, tug: 1.6 }); sirali(F, PR, AR, -0.15, H1, { ton, tug: 2.4 }); { const E = hat([PL, 0], [PL, GB]), E2 = hat([PR, GB], [PR, 0]); for (const M of [E, E2]) sirali(M, 0, M.l, -0.15, H1, { ton, tug: 2 }); }
    // Orta kuşak: kopmuş duvarın derin, koyu yarası; üstünde açık renkli onarım örgüsü
    pano("cbbyHarc", G, [[PL, 2.4], [PR, 2.4], [PR, H1], [PL, H1]], -0.1, R.koyuH);
    const T2 = { Y, r, cep }, yama = (u0, u1, h0, h1, d, K, EN, BOY, harc, k = 1) => yamaOrgu(T2, (u, h, z = 0) => G(u, h, z + d), u0, u1, h0, h1, { EN, BOY, K, harc, delik: [ek], ton: (u, h) => k * ton(u, h), kose: 0.05, oyn: 0.018, kal: [0, 0.05] });
    yama(PL, PR, 2.42, 3.6, -0.09, [...R.tas, ...R.acik.slice(0, 2)], 0.3, 0.12, R.koyuH, 0.88); yama(PL, PR, 3.42, H1, 0.0, R.acik, 0.36, 0.2, R.harc); for (let i = 0; i < 9; i++) { const u = PL + 0.1 + r() * 5.6, w = 0.5 + r() * 0.8, h = 2.5 + r() * 0.75; if (Math.abs(u + w / 2 - DX) < 1.5 && h < 3.2) continue; yama(u, u + w, h, h + 0.2 + r() * 0.3, -0.02 + r() * 0.03, R.acik, 0.26, 0.12, R.harc, 0.95); }
    // Eski duvar köşelerinin tuğla izleri ve dışarı taşan taşlar
    for (const [u, w, h0, h1, d] of [[-1.25, 0.34, 2.5, 3.6, 0.03], [-0.5, 0.42, 2.95, 3.85, 0.02], [0.9, 0.3, 3.0, 3.75, 0.04], [1.55, 0.36, 2.55, 3.75, 0.03], [2.5, 0.8, 3.3, 3.62, 0.02]]) sirali(G, u, u + w, h0, h1, { delik: [ek], ton, d, tug: 5, boy: [0.05, 0.08] });
    for (let i = 0; i < 170; i++) { const u = PL + 0.15 + r() * (PR - PL - 0.4), h = 2.5 + r() * 1.3, w = 0.06 + r() * 0.22, k = 0.03 + r() * 0.07; if (Math.abs(u - DX) < 1.15 && h < 3.25) continue; S.kutu(r() < 0.45 ? "cbbyTugla" : "cbbyTas", P(u, GB - 0.04), X.t, g + h, w, 0.12 + r() * 0.16, k, kar(sec(r() < 0.5 ? R.acik : R.tas), 0.8 + r() * 0.25), 0.6); }
    // Üst: ayaklarda kirpi, ortada koyu taş kuşak; üstünde boyalı saçak
    kut("Tas", F, PL, PR, H1 - 0.03, H1 + 0.2, 0.05, R.kusak, GB - 0.1); for (const [a, b] of [[AL, PL], [PR, AR]]) for (let j = 0; j < 2; j++) { const y = H1 - 0.06 + j * 0.13, z = 0.03 + j * 0.06; S.kutu("cbbyTugla", P((a + b) / 2, z - 0.09), X.t, g + y, b - a + 0.03, 0.2, 0.035, sec(R.tugla)); const n = Math.round((b - a) / 0.13), dg = P(Math.SQRT1_2, Math.SQRT1_2).map((v, i) => v - P(0, 0)[i]); for (let i = 0; i <= n; i++) S.kutu("cbbyTugla", P(a + ((b - a) * i) / n, z - 0.02), dg, g + y + 0.033, 0.095, 0.095, 0.092, kar(sec(R.tugla), 0.85 + r() * 0.25), 0.6); }
    // Kapı kemeri, alınlık, kemer altı taşları
    const n = 30, oy = (w, h, t) => [DX - w * Math.cos(t), DH + h * Math.sin(t)]; pano("cbbyHarc", G, [...Array.from({ length: 25 }, (_, i) => oy(DW + 0.24, 0.88, (i / 24) * PI)), ...Array.from({ length: 25 }, (_, i) => oy(DW, 0.62, PI - (i / 24) * PI))].reverse(), 0.03, R.harc); for (let i = 0; i < n; i++) { const a = ((i + 0.08) / n) * PI, b = ((i + 0.92) / n) * PI, Q = [oy(DW, 0.62, a), oy(DW, 0.62, b), oy(DW + 0.24, 0.88, b), oy(DW + 0.24, 0.88, a)], c = kar(sec(R.tugla), 0.95 + r() * 0.15); pano("cbbyTugla", G, Q, 0.05, c); yanlar("cbbyTugla", G, [...Q, Q[0]].reverse(), 0.05, 0.02, kar(c, 0.7)); }
    const ic = Array.from({ length: 21 }, (_, i) => oy(DW, 0.62, (i / 20) * PI)); yanlar("cbbyTugla", G, [[DX - DW, 0], ...ic, [DX + DW, 0]], 0.03, -0.24, kar(R.tugla[0], 0.85)); pano("cbbyHarc", G, [[DX - DW, DH], [DX + DW, DH], ...[...ic].reverse()], -0.16, R.harc);
    for (const [a, b, h0, h1, t] of [[-0.6, 0.62, 0.02, 0.06, 1], [-0.52, -0.28, 0.1, 0.28, 0], [-0.24, -0.16, 0.08, 0.3, 1], [-0.12, 0.12, 0.1, 0.3, 0], [0.16, 0.23, 0.08, 0.3, 1], [0.27, 0.52, 0.1, 0.27, 0], [-0.4, 0.4, 0.33, 0.37, 1], [-0.3, -0.05, 0.41, 0.52, 0], [0.02, 0.28, 0.41, 0.52, 0]]) kut(t ? "Tugla" : "Tas", G, DX + a, DX + b, DH + h0, DH + h1, -0.145, t ? sec(R.tugla) : sec(R.acik), -0.17);
    for (const s of [-1, 1]) { const a = DX + s * (DW + 0.24), b = DX + s * (DW + 0.72), [p, q] = [Math.min(a, b), Math.max(a, b)]; kut("Tugla", G, p, q, DH + 0.1, DH + 0.22, 0.1, sec(R.tugla)); kut("Tas", G, p + 0.02, q - 0.02, DH - 0.06, DH + 0.1, 0.08, sec(R.acik)); }
    // Boş yüzlü levhalar ve aşınmış taş
    kut("Mermer", G, 1.18, 1.72, 1.65, 2.02, 0.05, R.levha); kut("Boya", G, 1.33, 1.6, 1.52, 1.63, 0.05, R.boyaK); kut("Tas", G, -1.65, -1.12, 0.72, 1.75, 0.02, kar(R.tas[2], 0.9)); kut("Mermer", G, -1.7, -1.1, -0.05, 0.72, 0.09, R.pano);
  }
  function kapi() {
    const G = (u, h, d = 0) => F(u, h, d + GB - 0.12), a = DX - DW, b = DX + DW, B = (u0, u1, h0, h1, d, c = R.boya, d0 = 0) => kut("Boya", G, u0, u1, h0, h1, d, c, d0); pano("cbbyDuz", G, [[a, 0], [b, 0], [b, DH], [a, DH]], -0.03, kar(R.perde, 0.55)); B(a, a + 0.05, 0, DH, 0.05); B(b - 0.05, b, 0, DH, 0.05); B(a, b, DH - 0.06, DH, 0.05);
    for (const s of [0, 1]) { const p = a + 0.055 + s * (DW - 0.05), q = p + DW - 0.06, y1 = 1.12, y2 = DH - 0.07; for (const [u0, u1, h0, h1] of [[p, p + 0.05, 0.03, y2], [q - 0.05, q, 0.03, y2], [p, q, y2 - 0.05, y2], [p, q, y1, y1 + 0.06], [p, q, 0.03, 0.09]]) B(u0, u1, h0, h1, 0.035);
      // Alt: piramit kabarmalı sac
      const K = 5, N = 9, x0 = p + 0.05, x1 = q - 0.05, h0 = 0.09, h1 = y1, y = Y("Boya"); for (let i = 0; i < K; i++) for (let j = 0; j < N; j++) { const u0 = x0 + ((x1 - x0) * i) / K, u1 = x0 + ((x1 - x0) * (i + 1)) / K, v0 = h0 + ((h1 - h0) * j) / N, v1 = h0 + ((h1 - h0) * (j + 1)) / N, m = G((u0 + u1) / 2, (v0 + v1) / 2, 0.034), Q = [G(u0, v0, 0.01), G(u1, v0, 0.01), G(u1, v1, 0.01), G(u0, v1, 0.01)]; for (let k = 0; k < 4; k++) y.dort(Q[k], Q[(k + 1) % 4], m, m, [0, 0, 0.05, 0, 0.02, 0.03, 0.02, 0.03], kar(R.boya, [0.86, 0.96, 1.1, 1.0][k])); }
      // Üst: camın ardında perde, önünde ince parmaklık
      pano("cbbyMermer", G, [[x0, y1 + 0.06], [x1, y1 + 0.06], [x1, y2 - 0.05], [x0, y2 - 0.05]], -0.005, R.perde); for (let i = 1; i < 5; i++) { const u = x0 + ((x1 - x0) * i) / 5; cubuk(S, "cbbyBoya", G(u, y1 + 0.05, 0.022), G(u, y2 - 0.04, 0.022), 0.006, R.demir, 5); } for (const h of [y1 + 0.28, y2 - 0.28]) cubuk(S, "cbbyBoya", G(x0, h, 0.022), G(x1, h, 0.022), 0.006, R.demir, 5); const m = (x0 + x1) / 2, w = 0.07, hm = (y1 + y2) / 2; for (const [p0, p1] of [[[m - w, hm - 0.14], [m - w, hm + 0.14]], [[m + w, hm - 0.14], [m + w, hm + 0.14]], [[m - w, hm], [m + w, hm]], [[m - w, hm - 0.14], [m + w, hm - 0.14]], [[m - w, hm + 0.14], [m + w, hm + 0.14]]]) cubuk(S, "cbbyBoya", G(...p0, 0.03), G(...p1, 0.03), 0.006, R.demir, 5); }
    kut("Boya", G, DX - 0.02, DX + 0.02, 0.95, 1.12, 0.06, kar(R.boyaK, 0.7), 0.03); S.kutu("cbbyTas", P(DX, 0.02), X.t, g - 0.1, 1.5, 0.34, 0.12, R.acik[2]);
  }
  function govde() {
    const ton = eskime(r, { H: H1, ak: 0.12, nem: 0.12, leke: 0.1, akH: 0.8 }); for (const [p, q] of [[[AR, 0], [AR, -D]], [[AR, -D], [AL, -D]], [[AL, -D], [AL, 0]]]) { const M = hat(p, q); sirali(M, 0, M.l, -0.4, H1, { ton, tug: 1.4, boy: [0.12, 0.26] }); for (let j = 0; j < 2; j++) { const z = 0.03 + j * 0.06, e = M(M.l / 2, 0, z - 0.09).slice(0, 2), t = [q[0] - p[0], q[1] - p[1]].map((v) => v / M.l), d = P(...t).map((v, i) => v - C0[i]); S.kutu("cbbyTugla", e, d, g + H1 - 0.06 + j * 0.13, M.l + 0.1, 0.2, 0.11, sec(R.tugla)); } }
    const y = Y("Sac"), K = [[AL - 0.16, 0.16], [AR + 0.16, 0.16], [AR + 0.16, -D - 0.16], [AL - 0.16, -D - 0.16]], m = [(AL + AR) / 2, -D / 2], z0 = H1 + 0.2, z1 = z0 + 0.09, u = [0, 0, 1, 0, 1, 1, 0, 1]; for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], ic = (q) => [m[0] + (q[0] - m[0]) * 0.72, m[1] + (q[1] - m[1]) * 0.72]; y.dort(V(...a, z0), V(...b, z0), V(...b, z1), V(...a, z1), u, R.sacak); y.dort(V(...a, z1), V(...b, z1), V(...ic(b), z1 + 0.2), V(...ic(a), z1 + 0.2), u, R.kubbe); const e = (q) => [m[0] + (q[0] - m[0]) * 0.9, m[1] + (q[1] - m[1]) * 0.9]; y.dort(V(...e(a), z0), V(...e(b), z0), V(...b, z0), V(...a, z0), u, kar(R.sacak, 0.6)); }
    y.duz(pol([[-3.1, -1.2], [3.4, -1.2], [3.4, -7.3], [-3.1, -7.3]]), null, g + z1 + 0.19, R.kubbe, 1); const C = P(m[0] + 0.1, m[1]); kubbe(S, "cbbySac", C, g + z1 + 0.02, 3.05, 2.05, 12, R.kubbe, { ara: 1 }); S.torna("cbbySac", C, [[3.12, g + z1 + 0.1], [3.12, g + z1 + 0.28], [3.0, g + z1 + 0.34]], cep ? 32 : 60, kar(R.kubbe, 0.92)); cubuk(S, "cbbyDuz", [...C, g + z1 + 2.0], [...C, g + z1 + 2.42], 0.02, renk("#6b625c"), 6);
  }
  // Sağdaki kalın eski duvar; b = 0'dan öne doğru
  const DU = (b) => 5.1 + 0.35 * Math.sin(b * 0.55) - (b > 6 ? (b - 6) * 0.2 : 0) + 0.14 * Math.sin(b * 2.3), cik = (b, h) => 0.12 * Math.sin(b * 0.9 + 1) + 0.07 * Math.sin(b * 2.1 + h * 1.6) - 0.05 * h;
  function eskiDuvar() {
    const L = 12.2, M = hat([WA, 0], [WA, L]), T2 = { Y, r, cep }, ton = eskime(r, { H: 5, ak: 0.1, nem: 0.16, leke: 0.14 }), Mg = (u, h, d = 0) => M(u, h, d + cik(u, h)), s = 1.0;
    for (let u = 0; u < L - 0.01; u += s) { const u1 = Math.min(L, u + s), H = DU(u + s / 2); for (let h = -0.25; h < H; h += 1.05) { yamaOrgu(T2, Mg, u, u1, h, Math.min(H, h + 1.05), { EN: 0.62, BOY: 0.4, K: R.eski, harc: R.koyuH, ton, kose: 0.05, oyn: 0.025, kal: [0, 0.09], pah: 0.03 }); } pano("cbbyHarc", M, [[u - 0.02, -0.2], [u1 + 0.02, -0.2], [u1 + 0.02, H], [u - 0.02, H]], -0.3, R.koyuH); }
    // Birkaç tuğla kalıntısı, uç ve arka yüz, üst
    for (const [u, h, n] of [[10.6, 2.2, 6], [9.8, 1.9, 3], [11.1, 2.9, 4]]) for (let i = 0; i < n; i++) S.kutu("cbbyTugla", Mg(u + r() * 0.2, 0, 0.03).slice(0, 2), P(0, 1).map((v, k) => v - C0[k]), g + h + i * 0.09, 0.5 + r() * 0.3, 0.2, 0.07, sec(R.tugla), 0.6);
    yamaOrgu(T2, (u, h, d = 0) => { const q = P(WA + u, L + d); return [...q, g + h]; }, -0.05, 1.1, -0.2, DU(L) - 0.1, { EN: 0.5, BOY: 0.35, K: R.eski, harc: R.koyuH, ton, kose: 0.05, kal: [0, 0.08] }); const A = hat([WA + 1.1, L], [WA + 1.1, 0]); for (let u = 0; u < L; u += 2) { const u1 = Math.min(L, u + 2); yamaOrgu(T2, A, u, u1, -0.3, DU(L - (u + u1) / 2) - 0.1, { EN: 0.7, BOY: 0.45, K: R.eski, harc: R.koyuH, ton, kose: 0.05 }); } for (let b = 0; b < L; b += 0.5) S.b("cbbyHarc").dort(V(WA - 0.15, b, DU(b) - 0.06), V(WA - 0.15, b + 0.5, DU(b + 0.5) - 0.06), V(WA + 1.15, b + 0.5, DU(b + 0.5) - 0.06), V(WA + 1.15, b, DU(b) - 0.06), [0, 0, 0.1, 0, 0.1, 0.3, 0, 0.3], R.koyuH);
    // Uçtaki mermer parçası
    S.kutu("cbbyMermer", P(WA + 0.25, L + 0.35), X.t, g - 0.1, 0.62, 0.5, 0.95, R.mermer, 0.6); for (let i = 0; i < 9; i++) S.kutu("cbbyTas", P(WA - 0.25 + r() * 0.7, L - 1.4 + r() * 1.7), P(Math.cos(i), Math.sin(i)).map((v, k) => v - C0[k]), g - 0.1, 0.3 + r() * 0.3, 0.25 + r() * 0.2, 0.2 + r() * 0.35, sec(R.eski), 0.6);
  }
  function bitki() {
    // Sarmaşık: koyu dolgu yüzeyi ve üstünde yapraklar
    const alt = (b) => 2.35 + 0.55 * Math.sin(b * 1.15 + 0.4) + 0.3 * Math.sin(b * 2.9) + (b > 9.2 ? -0.7 : 0), kal = (b, h) => 0.2 + 0.32 * Math.max(0, Math.sin(b * 0.8 + 0.9)) + 0.16 * Math.sin(b * 2.2 + h * 1.9) + 0.3 * Math.max(0, 1 - b / 5), y = Y("Yap"), nn = P(-1, 0).map((v, i) => v - C0[i]);
    const Sg = (b, t) => { const a0 = Math.max(0.5, alt(b)), H = DU(b) + 0.12, h = a0 + (H - a0) * Math.min(1, t * 1.25), geri = Math.max(0, t - 0.8) * 5; return [WA - (cik(b, h) + kal(b, h) * Math.sin(Math.min(1, t * 1.3 + 0.05) * PI * 0.62)) * (1 - geri) + geri * 1.2, b, h + (geri ? 0.18 * Math.sin(geri * PI) : 0)]; };
    const NB = cep ? 26 : 50, NT = cep ? 8 : 14; for (let i = 0; i < NB; i++) for (let j = 0; j < NT; j++) { const q = (m, n) => V(...Sg(0.1 + (12.2 * m) / NB, n / NT)); y.dort(q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.sarmasik[1], 0.42 + 0.2 * r())); }
    yaprakla(S, "cbbyYap", (z) => { const b = 0.05 + z() * 12.3, t = z() ** 0.9; return [V(...Sg(b, Math.max(0, t - 0.03 * z()))), t > 0.8 ? [nn[0] * 0.3, nn[1] * 0.3] : nn]; }, 17000, r, [...R.sarmasik, ...R.sarmasik, R.sarmasik[2]], 0.075, true);
    // Sarkan uçlar
    yaprakla(S, "cbbyYap", (z) => { const b = z() * 12, t = z() ** 1.6; return [V(WA - cik(b, 2) - 0.1 - 0.12 * (1 - t), b, alt(b) - t * (0.25 + 0.45 * Math.abs(Math.sin(b * 7)))), nn]; }, 2600, r, R.sarmasik, 0.065, true);
    // Cephenin solundaki sarmaşık
    const Lp = [[-3.0, 4.95, 0.35], [-2.95, 4.5, 0.75], [-2.85, 4.0, 1.0], [-3.1, 3.4, 1.15], [-3.4, 2.8, 1.05], [-3.7, 2.2, 1.0], [-3.9, 1.6, 0.95], [-4.0, 1.0, 0.95], [-3.9, 0.45, 1.15], [-2.7, 0.3, 0.45]], on = P(0, 1).map((v, i) => v - C0[i]); for (const [a, h, w] of Lp) S.torna("cbbyYap", P(a, -0.12), [[0.02, g + h - 0.42], [w * 0.3, g + h - 0.3], [w * 0.42, g + h], [w * 0.3, g + h + 0.3], [0.02, g + h + 0.42]], 9, kar(R.sarmasik[1], 0.45));
    yaprakla(S, "cbbyYap", (z) => { const [a, h, w] = Lp[(z() * Lp.length) | 0], t = z() * 2 * PI, q = Math.sqrt(z()); const x = Math.cos(t) * q * w, k = Math.sin(t) * q * 0.45; return [V(a + x, Math.max(0.03, 0.42 * w * Math.sqrt(1 - q * q)), Math.max(0.05, h + k)), on]; }, 7000, r, [...R.sarmasik, ...R.sarmasik, ...R.sarmasik, R.kizil[1]], 0.07, true);
    // Duvar üstünde yabani incir sürgünleri
    const N = cep ? 26 : 60; for (let i = 0; i < N; i++) { const b = 2.6 + r() * 4.6, a = WA + 0.35 + r() * 0.5, h0 = DU(b) - 0.05, H = 1.3 + r() * 1.7, x = (r() - 0.5) * 0.8, z = (b - 5) * 0.12 + (r() - 0.5) * 0.7; let p = [a, b, h0]; for (let k = 1; k <= 4; k++) { const t = k / 4, q = [a + x * t * t - 0.3 * t, b + z * t * t, h0 + H * t]; cubuk(S, "cbbyKabuk", V(...p), V(...q), 0.022 * (1.15 - t), R.incir, 5); p = q; } if (r() < 0.8) yaprakla(S, "cbbyYap", (v) => [V(p[0] + (v() - 0.5) * 0.35, p[1] + (v() - 0.5) * 0.35, p[2] - v() * 0.7), nn], 9, r, R.incirY, 0.1); }
    for (const [b, da, db, H] of [[2.3, -1.6, -2.0, 1.5], [2.6, -1.5, -1.0, 2.3], [2.2, -1.1, -2.6, 0.7]]) { const p0 = V(WA + 0.2, b, DU(b)), p1 = V(WA + da * 0.5, b + db * 0.5, DU(b) + H * 0.7), p2 = V(WA + da, b + db, DU(b) + H); cubuk(S, "cbbyKabuk", p0, p1, 0.03, R.incir, 6); cubuk(S, "cbbyKabuk", p1, p2, 0.018, R.incir, 5); yaprakla(S, "cbbyYap", (v) => { const t = v(); return [p1.map((q, i) => q + (p2[i] - q) * t + (v() - 0.5) * 0.25), nn]; }, 22, r, R.incirY, 0.1); }
    // Çimen, dökülmüş yapraklar, yassı taşlar
    const bos = (a, b) => (a < WA - 0.25 && !(b < 0.15 && a > AL)) || b > 13; cimen(S, "cbbyYap", V, 11000, (z) => { const a = -8 + z() * 12.5, b = 0.1 + z() ** 1.2 * 13; return bos(a, b) ? [a, b] : null; }, r, R.ot, [0.025, 0.07]);
    for (let i = 0; i < (cep ? 900 : 3200); i++) { const k = r() < 0.7, b = 0.4 + r() * 12, a = k ? WA - 0.2 - Math.abs(r() + r() - 1) * (3 + b * 0.35) : -7 + r() * 10, s = 0.035 + r() * 0.05, f = r() * 7; if (!bos(a, b)) continue; const Q = (x, z, h) => V(a + Math.cos(f) * x - Math.sin(f) * z, b + Math.sin(f) * x + Math.cos(f) * z, h); y.dort(Q(-s, 0, 0.012), Q(0, -s * 0.6, 0.03 + r() * 0.02), Q(s, 0, 0.015), Q(0, s * 0.6, 0.03 + r() * 0.02), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(R.yaprak), 0.8 + r() * 0.4)); }
    const tasY = (a, b, w, d, f) => S.kutu("cbbyTas", P(a, b), P(Math.cos(f), Math.sin(f)).map((v, i) => v - C0[i]), g - 0.05, w, d, 0.075 + r() * 0.015, kar(sec(R.doseme), 0.95 + r() * 0.1), 0.8); for (const [a, b, w, d, f] of [[0.1, 0.75, 0.5, 0.35, 0.1], [0.6, 1.0, 0.45, 0.32, -0.2], [0.05, 1.45, 0.42, 0.34, 0.2], [0.55, 1.7, 0.5, 0.3, -0.1], [-0.45, 2.0, 0.55, 0.34, 0.15], [0.1, 2.5, 0.5, 0.3, 0.05], [-0.65, 2.7, 0.52, 0.36, -0.1], [-1.35, 3.2, 0.5, 0.34, 0.12], [-1.9, 2.6, 0.55, 0.3, -0.05], [-1.7, 3.5, 0.5, 0.36, 0.2], [-2.6, 4.0, 0.6, 0.45, 0.1], [-3.6, 4.0, 0.62, 0.42, -0.1], [-4.4, 3.2, 0.7, 0.34, 0.5], [-4.8, 3.9, 0.6, 0.4, 0.05]]) tasY(a, b, w, d, f);
    // Solda çalı, genç ağaç
    yaprakla(S, "cbbyYap", (z) => { const t = z() * 2 * PI, u = z() * PI * 0.5, q = 0.75; return [V(-6.2 + Math.cos(t) * Math.cos(u) * q, -1.2 + Math.sin(t) * Math.cos(u) * q, 0.1 + Math.sin(u) * 1.1), [Math.cos(t), Math.sin(t)]]; }, 1500, r, R.sarmasik, 0.07); S.torna("cbbyYap", P(-6.2, -1.2), [[0.6, g], [0.62, g + 0.5], [0.4, g + 0.95], [0.02, g + 1.1]], 9, kar(R.sarmasik[1], 0.5));
    agacEkle(S, [["cinar", ...P(-6.6, 0.6), 0.85, "ihlamur"], ["cinar", ...P(-9.5, -9), 1.35, "cinar"]]);
  }
  o.yap = () => { const ic = (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 6 && b > -10 && b < 14; }; aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[-6.5, 6, -9.5, 16]]); cephe(); kapi(); govde(); eskiDuvar(); bitki(); };
  return o;
}
