// Nuruosmaniye Şehsuvar Vâlide Sultan Türbesi kaplamaları: isli küfeki, alçı baklava kafes, çizgili tente, granit levha. Hepsi çizimdir.
import { doku, rasgele, tuval } from "./dokular.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { bcMalzeme } from "./bulut-c-ortak.js";
import { asfaltT, yerM } from "./bulut-e-ortak.js";

// Çapraz çubuklu kafes; a: çubuk rengi, z: göz rengi, k: çubuk kalınlığı (gözün oranı)
const baklavaT = (a, z, k, th) => { const n = 256, [c, x] = tuval(n, n), r = rasgele(th); x.fillStyle = z; x.fillRect(0, 0, n, n); for (let i = 0; i < 60; i++) { x.fillStyle = r() < 0.5 ? "rgba(150,160,170,.10)" : "rgba(0,0,0,.18)"; x.fillRect(r() * n, r() * n, 20 + r() * 50, 10 + r() * 40); } for (const [w, s] of [[k * n + 7, "rgba(0,0,0,.5)"], [k * n, a]]) { x.strokeStyle = s; x.lineWidth = w; for (const t of [-1, 0, 1]) for (const y of [0, 1]) { x.beginPath(); x.moveTo((t - 0.1) * n, (y ? 1.1 : -0.1) * n); x.lineTo((t + 1.1) * n, (y ? -0.1 : 1.1) * n); x.stroke(); } } return c; };
const tenteT = (A, B, th) => { const [c, x] = tuval(256, 256), r = rasgele(th); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? A : B; x.fillRect(i * 32, 0, 32, 256); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(60,50,40,${r() * 0.07})`; x.fillRect(r() * 256, r() * 256, 4 + r() * 30, 6 + r() * 60); } return c; };
const granitT = (th) => { const [c, x] = tuval(256, 256), r = rasgele(th); x.fillStyle = "#57443a"; x.fillRect(0, 0, 256, 256); const K = ["#70574a", "#3f322d", "#846b5a", "#322826", "#60493d"]; for (let i = 0; i < 5200; i++) { x.fillStyle = K[(r() * 5) | 0]; const q = 1 + r() * 3; x.fillRect(r() * 256, r() * 256, q, q); } return c; };
export const svMalzeme = (cep) => bcMalzeme("sv", cep, 1756, { tasZemin: "#efece6", ek: (Y) => ({
  svAlci: Mt({ map: doku(baklavaT("#d9d6cd", "#22272b", 0.2, 3), { tam: true }), roughness: 0.9 }), svKafes: Mt({ map: doku(baklavaT("#8b857a", "#1d2226", 0.1, 4), { tam: true }), roughness: 0.8 }),
  svTente: Mt({ map: doku(tenteT("#5f7a68", "#d8d6c8", 5)), roughness: 0.95, side: 2 }), svBez: Mt({ map: doku(tenteT("#ffffff", "#f4f2ec", 6)), roughness: 0.95, side: 2 }), svGranit: Mt({ map: doku(granitT(7), { tam: true }), roughness: 0.4 }),
  svAsfalt: yerM(Y(asfaltT(1760))), svIsik: Mt({ color: "#d9cfa6", emissive: "#a8985c", emissiveIntensity: 0.5, roughness: 0.7 })
}) });
