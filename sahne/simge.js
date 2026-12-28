// Şehir simgeleri: kendisi türbe olmayan ama türbe sahnelerinden görünen önemli yapılar.
// Her simge gerçek enlem ve boylamıyla yazılır; görüş alanındaki her sahnede yerine oturur, haritadaki kaba karşılığını kaldırır.
// Çevrede simge yoksa yalnız bu kısa liste gezilir: dosya indirilmez, veri kopyalanmaz.
//   yer      [boylam, enlem]; modelin (0,0) noktası       yon    modelin kendi doğu ekseninin gerçek doğudan sola dönüklüğü (derece)
//   uzak     bu uzaklıktan (m) ötede çizilmez              taban  zeminin mutlak yüksekliği; yazılmazsa arazi verisinden alınır
//   kaldir   { r } yarıçap ya da { alan: [[x, y], ...] } modelin kendi eksenlerinde çokgen: ortası içine düşen bina, uzak bina, duvar, yol, ağaç, minare kalkar
//   ada      1: haritadaki kara parçası (deniz içindeki ada) da kalkar, adayı model çizer
//   dolu     [çokgen, ...] modelin kendi eksenlerinde: karadaki simgelerde ağaç, lamba ve ziyaretçi üstüne konmasın
//   dosya, islev   tembel yüklenen model: islev({ THREE, yakin, d, sahne, zemin, icte }) -> THREE.Object3D (metre; x doğu, y yukarı, -z kuzey)
//            yakin: ayrıntılı alanda (telefonda hep sade düzen); zemin(x, y): modelin sıfırına göre arazi yüksekliği; icte(x, y): nokta sahnenin ayrıntılı alanında mı (ikisi de modelin eksenlerinde)
//   haric    aynı yapıyı kendi içinde modelleyen sahnelerin türbe kimlikleri
export const SIMGELER = [
  { ad: "Kız Kulesi", yer: [29.004139, 41.021106], yon: 9.05, uzak: 2600, taban: 0, kaldir: { r: 110 }, ada: 1, dosya: "kiz-kulesi", islev: "kizKulesi", haric: [] },
  { ad: "Süleymaniye Camii", yer: [28.96404, 41.0160577], yon: 42.1, uzak: 2600, taban: 59, kaldir: { alan: [[-38, -33.5], [38, -33.5], [38, 85.5], [-38, 85.5]] }, dolu: [[[-36.5, -33], [36.5, -33], [36.5, 84], [-36.5, 84]]], dosya: "simge-suleymaniye", islev: "suleymaniyeSimge", haric: ["kanuni-sultan-suleyman", "hurrem-sultan", "gumushanevi", "mehmed-zahid-kotku"] },
  { ad: "Beyazıt Kulesi", yer: [28.964895, 41.012786], yon: 58, uzak: 2600, kaldir: { alan: [[-8, -8], [8, -8], [8, 8], [-8, 8]] }, dolu: [[[-6.5, -6.5], [6.5, -6.5], [6.5, 6.5], [-6.5, 6.5]]], dosya: "beyazit-kulesi", islev: "beyazitKulesi", haric: [] },
];
const YAKIN = 480; // sehir.js'teki R: bunun içi ayrıntılı alan

const icinde = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const don = (g, x, y) => { const a = ((g.yon || 0) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [g.x + x * c - y * s, g.y + x * s + y * c]; };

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
  const var1 = (x, y) => A.some((f) => f(x, y)), orta = (p) => { let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [(2 * x) / p.length, (2 * y) / p.length]; }, kal = (p) => !var1(...orta(p)), ikili = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) if (!var1(a[i], a[i + 1])) r.push(a[i], a[i + 1]); return r; };
  const ada = L.filter((g) => g.ada), adaMi = (p) => { const [x, y] = orta(p); return ada.some((g) => Math.hypot(x - g.x, y - g.y) < g.kaldir.r); };
  return [{ ...v, bina: v.bina.filter((b) => kal(b.p)), uzakBina: v.uzakBina.filter((b) => kal(b[1])), duvar: v.duvar.filter((d) => kal(d[2])), yol: v.yol.filter((y) => kal(y[3])), agac: ikili(v.agac), cesme: ikili(v.cesme), minare: v.minare.filter((q) => !var1(q[0], q[1])), turbe: v.turbe.filter((q) => !var1(q[0], q[1])), su: ada.length ? v.su.filter(([p, dis]) => dis || !adaMi(p)) : v.su }, L];
}
/** Ayrıntılı alandaki simgenin oturduğu yeri dolu say (Sehir.hazirla'dan önce) */
export function simgeDolu(s) { for (const g of s.simge) for (const p of (g.yakin && g.dolu) || []) s.doldur(p.map((q) => don(g, ...q)), (i) => (s.bh[i] = 9)); }
/** Modelleri indirip yerleştir; biri yüklenemezse sahne onsuz açılır */
export async function simgeKur(THREE, s, K, sahne) {
  await Promise.all(s.simge.map(async (g) => { try {
    const m = await import(`./${g.dosya}.js`), h0 = g.taban ?? s.ham(g.x, g.y), n = m[g.islev]({ THREE, yakin: g.yakin && !sahne.cep, d: g.d, sahne, zemin: (x, y) => s.ham(...don(g, x, y)) - h0, icte: (x, y) => Math.max(...don(g, x, y).map(Math.abs)) < YAKIN }); n.name = "simge:" + g.ad;
    n.position.set(g.x, h0, -g.y); n.rotation.y = ((g.yon || 0) * Math.PI) / 180; n.traverse((q) => { if (q.isMesh) { q.castShadow = g.yakin; q.receiveShadow = g.yakin; } }); K.add(n);
  } catch (e) { console.warn("simge", g.ad, e); } }));
}
