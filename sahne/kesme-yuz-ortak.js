// Düzgün kesme taş yüzü: yağmur izleri, ince damarlar, hafif lekeler (4 m, döşenir). Hüsamettin Gazi Bey, Seyit Vakkas ve Abdurrahman Gazi (Palandöken) modelleri kullanır.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { yarim } from "./cimcime-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";

const yuz = (tohum, damar, nokta) => { const n = 1024, [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = "#f0eeea"; x.fillRect(0, 0, n, n);
  for (let i = 0; i < 150; i++) { const X = r() * n, Y = r() * n, L = 60 + r() * 260, w = 5 + r() * 26, k = r() < 0.6 ? "88,76,62" : "255,253,246"; for (const o of [0, -n, n]) for (const v of [0, -n]) { const G = x.createLinearGradient(0, Y + v, 0, Y + v + L); G.addColorStop(0, `rgba(${k},0)`); G.addColorStop(0.25, `rgba(${k},.075)`); G.addColorStop(1, `rgba(${k},0)`); x.fillStyle = G; x.fillRect(X + o - w / 2, Y + v, w, L); } }
  for (let i = 0; i < damar; i++) { let X = r() * n, Y = r() * n; x.strokeStyle = `rgba(110,102,94,${0.05 + r() * 0.1})`; x.lineWidth = 0.7 + r() * 1.6; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 7; k++) { X += 14 + r() * 30; Y += (r() - 0.4) * 34; x.lineTo(X, Y); } x.stroke(); }
  for (let i = 0; i < nokta; i++) { const q = 0.4 + r() ** 5 * 1.3; x.fillStyle = r() < 0.6 ? `rgba(60,50,42,${0.06 + r() * 0.16})` : `rgba(255,250,238,${0.1 + r() * 0.2})`; x.beginPath(); x.arc(r() * n, r() * n, q, 0, 7); x.fill(); } eskit(c, x, tohum + 1, 0.16); return c; };
// İki malzeme döndürür: [on]Tas ve [on]Duz
export const yuzTas = (on, cep, tohum, { damar = 60, nokta = 0 } = {}) => { const m = doku(yarim(cep)(yuz(tohum, damar, nokta)), { tam: true }), y = () => isle(Mt({ map: m, roughness: 0.84 }), "puruzlu", { uv: [4, 4], guc: 0.22, kabart: 0.45, doy: 0.04 }); return { [on + "Tas"]: y(), [on + "Duz"]: y() }; };
