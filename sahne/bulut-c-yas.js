// Yirmi ikinci ve yirmi üçüncü turda yükseltilen türbelerin ortak yaşlandırması: malzeme takımındaki adlara göre tane, liken ve yağmur izi ekler. Ek doku belleği istemez.
import { yaslandir } from "./kumbet-yas.js";
/** M: malzeme takımı; Y: { malzemeAdi: yaslandir seçenekleri } */
export function yasli(M, Y) { for (const k in Y) { const m = M[k]; if (!m || m.userData.yas) continue; yaslandir(m, { keskin: 1, ...Y[k] }); m.userData.yas = 1; } return M; }
