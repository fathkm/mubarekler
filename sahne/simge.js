// Şehir simgeleri: kendisi türbe olmayan ama türbe sahnelerinden görünen önemli yapılar.
// Her simge gerçek enlem ve boylamıyla yazılır; görüş alanındaki her sahnede yerine oturur, haritadaki kaba karşılığını kaldırır.
// Çevrede simge yoksa yalnız bu kısa liste gezilir: dosya indirilmez, veri kopyalanmaz.
//   yer      [boylam, enlem]; modelin (0,0) noktası       yon    modelin kendi doğu ekseninin gerçek doğudan sola dönüklüğü (derece)
//   uzak     bu uzaklıktan (m) ötede çizilmez              taban  zeminin mutlak yüksekliği; yazılmazsa arazi verisinden alınır
//   kaldir   { r } yarıçap ya da { alan: [[x, y], ...] } modelin kendi eksenlerinde çokgen: ortası içine düşen bina, uzak bina, duvar (çevreyi dolanan ihata duvarı kalır), yol, ağaç, minare kalkar
//   ada      1: haritadaki kara parçası (deniz içindeki ada) da kalkar, adayı model çizer
//   dolu     [çokgen, ...] modelin kendi eksenlerinde: karadaki simgelerde ağaç, lamba ve ziyaretçi üstüne konmasın
//   dosya, islev   tembel yüklenen model: islev({ THREE, yakin, sade, d, sahne, zemin, icte, komsu }) -> THREE.Object3D (metre; x doğu, y yukarı, -z kuzey)
//            yakin: ayrıntılı alanda (telefonda hep sade düzen); zemin(x, y): modelin sıfırına göre arazi yüksekliği; icte(x, y): nokta sahnenin ayrıntılı alanında mı (ikisi de modelin eksenlerinde)
//            sade: telefonda uzaktaki simge (pencere ve ince dilimler atlanır); komsu(x, y): o noktadaki türbeyi sahnenin ortak kalıbı zaten çiziyor mu
//   haric    aynı yapıyı kendi içinde modelleyen sahnelerin türbe kimlikleri
export const SIMGELER = [
  { ad: "Kız Kulesi", yer: [29.004139, 41.021106], yon: 9.05, uzak: 2600, taban: 0, kaldir: { r: 110 }, ada: 1, dosya: "kiz-kulesi", islev: "kizKulesi", haric: [] },
  { ad: "Süleymaniye Camii", yer: [28.96404, 41.0160577], yon: 42.1, uzak: 2600, taban: 59, kaldir: { alan: [[-38, -33.5], [38, -33.5], [38, 85.5], [-38, 85.5]] }, dolu: [[[-36.5, -33], [36.5, -33], [36.5, 84], [-36.5, 84]]], dosya: "simge-suleymaniye", islev: "suleymaniyeSimge", haric: ["kanuni-sultan-suleyman", "hurrem-sultan", "gumushanevi", "mehmed-zahid-kotku"] },
  { ad: "Beyazıt Kulesi", yer: [28.964895, 41.012786], yon: 58, uzak: 2600, kaldir: { alan: [[-8, -8], [8, -8], [8, 8], [-8, 8]] }, dolu: [[[-6.5, -6.5], [6.5, -6.5], [6.5, 6.5], [-6.5, 6.5]]], dosya: "beyazit-kulesi", islev: "beyazitKulesi", haric: [] },
  { ad: "Ayasofya", yer: [28.9800476, 41.0085252], yon: -33, uzak: 2600, kaldir: { alan: [[-64, 59], [-64, -45], [-62, -45], [-62, -59], [-70.5, -59], [-70.5, -75.5], [-53.5, -75.5], [-53.5, -59], [-61.8, -59], [-61.8, -45], [-37, -45], [-37, -63], [-18, -63], [-18, -51], [40, -51], [48, -38], [53, -38], [53, 34], [57, 34], [57, 44], [39, 44], [39, 59]] }, dolu: [[[-57.2, -36.5], [38.4, -36.5], [38.4, 37], [-57.2, 37]], [[-20, -47], [38, -47], [38, -36], [-20, -36]], [[38, -37], [47, -37], [47, 23], [38, 23]], [[-40, 36], [21, 36], [21, 49], [-40, 49]], [[23, 43], [38, 43], [38, 58], [23, 58]], [[-66.8, -72], [-56.8, -72], [-56.8, -62], [-66.8, -62]], [[-35.5, -61.8], [-19.9, -61.8], [-19.9, -46], [-35.5, -46]]], dosya: "simge-ayasofya", islev: "ayasofyaSimge", haric: ["sultan-i-mustafa-ve-sultan-ibrahim"] },
  { ad: "Kanûnî Sultan Süleyman Türbesi", yer: [28.9645165, 41.0156872], yon: 42.1, uzak: 1200, kaldir: { alan: [[-11, -11], [16, -11], [16, 11], [-11, 11]] }, dolu: [[[-9.7, -9.7], [14.5, -9.7], [14.5, 9.7], [-9.7, 9.7]]], dosya: "simge-kanuni", islev: "kanuniSimge", haric: ["kanuni-sultan-suleyman", "hurrem-sultan", "gumushanevi", "mehmed-zahid-kotku"] },
  { ad: "Hürrem Sultan Türbesi", yer: [28.9648523, 41.0156539], yon: 42.1, uzak: 1200, kaldir: { alan: [[-8, -8], [8, -8], [8, 11], [-8, 11]] }, dolu: [[[-6.6, -6.6], [6.6, -6.6], [6.6, 9], [-6.6, 9]]], dosya: "simge-kanuni", islev: "hurremSimge", haric: ["kanuni-sultan-suleyman", "hurrem-sultan", "gumushanevi", "mehmed-zahid-kotku"] },
  { ad: "Sultanahmet Camii", yer: [28.9768794, 41.0052516], yon: -42.8, uzak: 2600, taban: 39.4, kaldir: { alan: [[-87, -36], [33, -36], [33, 34], [-87, 36]] }, dolu: [[[-83, -32.5], [-27, -32.5], [-27, 32.5], [-83, 32.5]], [[-28, -32.5], [29.5, -32.5], [29.5, 32.5], [-28, 32.5]]], dosya: "simge-sultanahmet", islev: "sultanahmetSimge", haric: [] },
  { ad: "Bursa Ulu Camii", yer: [29.061881, 40.183923], yon: 6.4, uzak: 2600, taban: 229.5, kaldir: { alan: [[-36.5, -30], [36.5, -30], [36.5, 26], [41, 26], [41, 34.5], [17.5, 34.5], [17.5, 47.5], [8.5, 47.5], [8.5, 34.5], [-15, 34.5], [-15, 46.5], [-24.2, 46.5], [-24.2, 34.5], [-41, 34.5], [-41, 26], [-36.5, 26]] }, dolu: [[[-35, -29], [35, -29], [35, 29], [-35, 29]], [[-39.9, 25.9], [-33, 25.9], [-33, 32.5], [-39.9, 32.5]], [[33, 25.9], [39.9, 25.9], [39.9, 32.5], [33, 32.5]], [[-6, 28], [6, 28], [6, 33.5], [-6, 33.5]], [[-23.3, 38.3], [-15.9, 38.3], [-15.9, 45.7], [-23.3, 45.7]], [[9.2, 39.1], [16.7, 39.1], [16.7, 46.5], [9.2, 46.5]]], dosya: "simge-bursa-ulu", islev: "bursaUluSimge", haric: [] },
  { ad: "Edirne Selimiye Camii", yer: [26.5593597, 41.6779477], yon: -50.1, uzak: 2600, kaldir: { alan: [[-70, -31], [-27, -31], [-27, -33], [29, -33], [29, 33], [-27, 33], [-27, 31], [-70, 31]] }, dolu: [[[-69.5, -5], [-65, -5], [-65, 5], [-69.5, 5]], [[-65.8, -29.5], [-23, -29.5], [-23, 29.5], [-65.8, 29.5]], [[-24.8, -31.5], [25.3, -31.5], [25.3, 31.5], [-24.8, 31.5]], [[25, -9.5], [28, -9.5], [28, 9.5], [25, 9.5]]], dosya: "simge-selimiye", islev: "selimiyeSimge", haric: [] },
  { ad: "Diyarbakır Ulu Camii", yer: [40.2357574, 37.9123044], yon: -1.6, uzak: 2600, kaldir: { alan: [[-42.5, -21.5], [-24, -21.5], [-24, -26.8], [-16.6, -26.8], [-16.6, -21.5], [43.5, -21.5], [43.5, -5], [48.5, -5], [48.5, 31.8], [37, 31.8], [37, 51], [-2, 51], [-3, 55], [-9, 62.8], [-30, 62], [-31, 55], [-33.5, 53.5], [-36.5, 42], [-38.5, 29], [-42.5, 0]] }, dolu: [[[-41, -20.5], [42.5, -20.5], [42.5, 0.6], [-41, 0.6]], [[-23.4, -26], [-17.4, -26], [-17.4, -20], [-23.4, -20]], [[31.4, 0], [47, 0], [47, 30.5], [31.4, 30.5]], [[-41.2, 0], [-31.3, 0], [-26.6, 28.5], [-36.6, 28.5]], [[-33.6, 28.4], [35.6, 28.4], [35.6, 49.8], [3, 49.8], [2.8, 38.3], [-33.5, 38.3]], [[-34.6, 38], [2.8, 38], [-3.6, 53.8], [-9.6, 61.3], [-29, 60.6], [-32, 52.3]], [[-1.4, 11.5], [6.8, 11.5], [6.8, 19.7], [-1.4, 19.7]], [[-12.4, 11.9], [-4.6, 11.9], [-4.6, 19.7], [-12.4, 19.7]]], dosya: "simge-diyarbakir-ulu", islev: "diyarbakirUluSimge", haric: [] },
  { ad: "Kayseri Kalesi", yer: [35.4890181, 38.7211292], yon: 0, uzak: 2600, kaldir: { alan: [[-106, -7], [-101, -35], [-80, -35], [-80, -47], [-60, -47], [-59, -37], [-29, -45], [-13, -48.5], [63, -55.2], [74, -53.5], [96.5, -47], [105.5, -40], [101, -25], [93.5, -12], [84, -12], [64, 13.5], [56, 21.5], [39, 39], [30, 42.5], [-36.5, 49], [-49.5, 49.5], [-47, 39.5], [-47, 22.5], [-66.5, 22.5], [-66.5, 39.5], [-62.5, 56], [-85, 58.5], [-99, 53], [-101, 28], [-104, 17]] }, dolu: [[[-106, -7], [-101, -35], [-80, -35], [-80, -47], [-60, -47], [-59, -37], [-29, -45], [-13, -48.5], [63, -55.2], [74, -53.5], [96.5, -47], [105.5, -40], [101, -25], [93.5, -12], [84, -12], [64, 13.5], [56, 21.5], [39, 39], [30, 42.5], [-36.5, 49], [-49.5, 49.5], [-62.5, 56], [-85, 58.5], [-99, 53], [-101, 28], [-104, 17], [-106, -7], [-89, -5], [-88, 27], [-82, 45], [-65, 38.5], [-23, 33], [32, 27], [66, -14], [90, -38], [13, -41], [-27, -34], [-87, -27], [-90, -22], [-89, -5]]], dosya: "simge-kayseri-kalesi", islev: "kayseriKalesi", haric: [] },
];
const YAKIN = 480; // sehir.js'teki R: bunun içi ayrıntılı alan

const icinde = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const don = (g, x, y) => { const a = ((g.yon || 0) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [g.x + x * c - y * s, g.y + x * s + y * c]; };

// Ortak kalıp (kalip.js) o noktadaki komşu türbeyi kendisi mi çiziyor? Öyleyse simge yinelemez
const komsuMu = (s, x, y) => !!s.asil?.d && Array.isArray(s.t.komsu) && s.t.komsu.some((q) => Math.hypot(q.k[0] - x, q.k[1] - y) < 9);

/** Sahnenin gördüğü simgeler ve onların yerini boşaltan çevre verisi. Özgün veri değişmez (kaydir.js onu bellekte tutar). */
export function simgeAl(v, t) {
  const L = []; if (!t.konum) return [v, L];
  for (const g of SIMGELER) {
    if (g.haric?.includes(t.id)) continue; const y = (g.yer[1] - t.konum[1]) * 110950; if (Math.abs(y) > g.uzak) continue; // ölçek, sahne verisini kesen betikle aynı
    const x = (g.yer[0] - t.konum[0]) * 111320 * Math.cos((t.konum[1] * Math.PI) / 180), d = Math.hypot(x, y); if (d > g.uzak || Math.max(Math.abs(x), Math.abs(y)) > v.arazi.yari - 30) continue;
    L.push({ ...g, x, y, d, yakin: d < YAKIN });
  }
  if (!L.length) return [v, L];
  const A = L.filter((g) => g.kaldir).map((g) => { const p = g.kaldir.alan?.map((q) => don(g, ...q)); return p ? (x, y) => icinde(p, x, y) : (x, y) => Math.hypot(x - g.x, y - g.y) < g.kaldir.r; });
  const var1 = (x, y) => A.some((f) => f(x, y)), orta = (p) => { let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [(2 * x) / p.length, (2 * y) / p.length]; }, kal = (p) => !var1(...orta(p)), cogu = (p) => ikili(p).length > p.length / 2, ikili = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) if (!var1(a[i], a[i + 1])) r.push(a[i], a[i + 1]); return r; };
  const ada = L.filter((g) => g.ada), adaMi = (p) => { const [x, y] = orta(p); return ada.some((g) => Math.hypot(x - g.x, y - g.y) < g.kaldir.r); };
  return [{ ...v, bina: v.bina.filter((b) => kal(b.p)), uzakBina: v.uzakBina.filter((b) => kal(b[1])), duvar: v.duvar.filter((d) => kal(d[2]) || cogu(d[2])), yol: v.yol.filter((y) => kal(y[3])), agac: ikili(v.agac), cesme: ikili(v.cesme), minare: v.minare.filter((q) => !var1(q[0], q[1])), turbe: v.turbe.filter((q) => !var1(q[0], q[1])), su: ada.length ? v.su.filter(([p, dis]) => dis || !adaMi(p)) : v.su }, L];
}
/** Ayrıntılı alandaki simgenin oturduğu yeri dolu say (Sehir.hazirla'dan önce) */
export function simgeDolu(s) { for (const g of s.simge) for (const p of (g.yakin && g.dolu) || []) s.doldur(p.map((q) => don(g, ...q)), (i) => (s.bh[i] = 9)); }
/** Modelleri indirip yerleştir; biri yüklenemezse sahne onsuz açılır */
export async function simgeKur(THREE, s, K, sahne) {
  await Promise.all(s.simge.map(async (g) => { try {
    const m = await import(`./${g.dosya}.js`), h0 = g.taban ?? s.ham(g.x, g.y), n = m[g.islev]({ THREE, yakin: g.yakin && !sahne.cep, sade: !!sahne.cep && !g.yakin, d: g.d, sahne, zemin: (x, y) => s.ham(...don(g, x, y)) - h0, komsu: (x, y) => komsuMu(s, ...don(g, x, y)), icte: (x, y) => Math.max(...don(g, x, y).map(Math.abs)) < YAKIN }); n.name = "simge:" + g.ad;
    n.position.set(g.x, h0, -g.y); n.rotation.y = ((g.yon || 0) * Math.PI) / 180; n.traverse((q) => { if (q.isMesh) { q.castShadow = g.yakin; q.receiveShadow = g.yakin; } }); K.add(n);
  } catch (e) { console.warn("simge", g.ad, e); } }));
}
