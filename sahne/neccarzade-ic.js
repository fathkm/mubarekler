// Neccârzâde Türbesi'nin içi. Dayanak: Commons'taki tek iç fotoğraf (Ahmet Yurtbakan). Sıra sıra altı sanduka, üç ve iki pencereli duvarlar, benekli halı.
// Tahminler: kuzeydoğu ve arka duvar, kapı, tavan. Fotoğraftaki örtü yazıları işlenmedi, yerlerinde dal bezemesi var.
import { cubuk } from "./hudayi.js";
import { canliYap } from "./barok-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { besikSanduka } from "./dort-turbe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { bosluk, KAL, parmaklik, PN, TB, XC, XU } from "./neccarzade.js";
import { nrMalzeme, R } from "./neccarzade-doku.js";

const G = (a) => "icNr" + a, TAV = 5.5;
export function icKur(S, o, T, { V, hat, A, EN }) {
  const cep = !!S.cep, { pano, yanlar, kutu, serit } = T, e = EN - KAL, D = 2 * A - 2 * KAL, Y = (a) => S.b(G(a)), at = (a, z, h) => V(a, -KAL - z, h); // z: cephe duvarının iç yüzünden içeri
  const yuz = (p, q) => { const H = hat([p[0], A - KAL - p[1]], [q[0], A - KAL - q[1]]), M = (u, h, d = 0) => H(u + H.l / 2, h, d); M.z = H.l / 2; return M; };
  const K = [[-e, 0], [e, 0], [e, D], [-e, D]]; Y("Benek").duz(K.map(([a, z]) => at(a, z, 0).slice(0, 2)).reverse(), null, o.g + TB + 0.004, [1, 1, 1], 1.1);
  { const y = Y("Siva"), n = 6; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a0 = -e + (2 * e * i) / n, a1 = -e + (2 * e * (i + 1)) / n, z0 = (D * j) / n, z1 = (D * (j + 1)) / n; y.dort(at(a0, z0, TAV), at(a1, z0, TAV), at(a1, z1, TAV), at(a0, z1, TAV), [0, 0, 1, 0, 1, 1, 0, 1], R.tavan); } }
  // Pencere: geniş ağızlı oyuk, koyu ahşap doğrama, parlak dışarısı
  function pencere(M, x, acik) { const { w, a, y } = PN, W2 = w + 0.09, F = bosluk(x, W2, a - 0.04, y), I = bosluk(x, w, a, y), der = -0.145; for (let i = 0; i < F.length; i++) { const j = (i + 1) % F.length; Y("Siva").dort(M(...I[i], der), M(...I[j], der), M(...F[j], 0), M(...F[i], 0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.duv, i === 0 ? 1.03 : 0.96)); }
    pano("icNrIsik", M, I, der - 0.024, [1, 1, 1], (u, h) => [(u - x + w) / (2 * w), (h - a) / (y + w - a)]); parmaklik(T, G("Demir"), M, x, der - 0.012, R.demirIc); const c = R.ahsapIc, ah = G("Ahsap"), z1 = der + 0.05; for (const s of [-1, 1]) kutu(ah, M, x + s * (w - 0.045), a, 0.09, y - a, der, z1, c); kutu(ah, M, x, a, 0.085, y + w - a - 0.04, der, z1 + 0.012, c); for (const [h, b] of [[a, 0.09], [2.6, 0.04], [3.33, 0.095], [y - 0.05, 0.09]]) kutu(ah, M, x, h, 2 * w, b, der, z1, c); const KE = bosluk(x, w - 0.035, y, y, 20).slice(2); serit(ah, M, KE, 0.04, der + 0.02, c, 0.03); kutu(G("Mermer"), M, x, a - 0.09, 2 * W2 + 0.14, 0.055, -0.05, 0.05, [0.86, 0.84, 0.82]);
    // Açık duran üst kanat
    if (acik) { const N = (u, h, d = 0) => M(x + w - 0.06 + u * 0.35 + d, h, der + 0.06 + u * 0.93); for (const [u, h, b, t] of [[0.03, 3.42, 0.06, 0.62], [0.55, 3.42, 0.06, 0.62]]) kutu(ah, N, u, h, b, t, -0.02, 0.02, c); for (const h of [3.42, 3.98]) kutu(ah, N, 0.29, h, 0.56, 0.06, -0.02, 0.02, c); pano(G("Cam2"), N, D4(0.06, 0.52, 3.48, 3.98), 0, [0.5, 0.52, 0.55]); pano(G("Cam2"), (u, h, d = 0) => N(0.58 - u, h, -d), D4(0.06, 0.52, 3.48, 3.98), 0, [0.5, 0.52, 0.55]); } }
  const sa = yuz([e, D], [e, 0]), on = yuz([e, 0], [-e, 0]), so = yuz([-e, 0], [-e, D]), ar = yuz([-e, D], [e, D]), xs = XU.map((q) => q - D / 2), duv = (M, L, acik) => { pano(G("Siva"), M, M === ar ? [[-M.z, TB], [-1.7, TB], [-1.7, TB + 2.2], [-0.5, TB + 2.2], [-0.5, TB], [M.z, TB], [M.z, TAV], [-M.z, TAV]] : D4(-M.z, M.z, TB, TAV), 0, R.duv, undefined, L.map((x) => bosluk(x, PN.w + 0.09, PN.a - 0.04, PN.y))); L.forEach((x, i) => pencere(M, x, acik === i)); for (const [a, b] of M === ar ? [[-M.z, -1.7], [-0.5, M.z]] : [[-M.z, M.z]]) kutu(G("Siva"), M, (a + b) / 2, TB, b - a, 0.1, 0, 0.012, R.duvK); };
  duv(sa, xs.map((x) => -x), 1); duv(on, XC); duv(so, xs); duv(ar, []); { const w = 0.6; for (const s of [-1, 1]) kutu(G("Ahsap"), ar, -1.1 + s * 0.93, TB + 0.02, 0.58, 2.16, 0.065, 0.11, R.ahsapIc); for (const s of [-1, 1]) kutu(G("Ahsap"), ar, -1.1 + s * (w + 0.05), TB, 0.1, 2.3, 0, 0.06, kar(R.ahsapIc, 1.2)); kutu(G("Ahsap"), ar, -1.1, TB + 2.2, 2 * w + 0.2, 0.1, 0, 0.06, kar(R.ahsapIc, 1.2)); }
  // Duvardaki küçük çerçeve (içindeki resim seçilemiyor, boş)
  kutu(G("Pirinc"), on, -on.z + 0.42, 2.5, 0.24, 0.6, 0, 0.02, [0.66, 0.64, 0.62]); kutu(G("Siva"), on, -on.z + 0.42, 2.52, 0.2, 0.56, 0.01, 0.024, [0.86, 0.85, 0.84]);
  /* ---------- Sandukalar: başları pencereli uzun duvarda ---------- */
  const L0 = 2.3, dizi = [[7.42, "Yesil", 1, "yesil"], [6.3, "Siyah", 1, "yesil"], [5.18, "Siyah", 1, "yesil"], [4.02, "Siyah", 0.98, "mavi"], [2.86, "Siyah", 1.08, "uzun"], [1.62, "Siyah", 0.68, "yesil"]];
  for (const [z, ortu, k, bas] of dizi) { const L = L0 * (k < 0.8 ? 0.8 : 1), w = 0.262 * Math.min(1, k + 0.05), h = 0.41 * k, t = 0.68 * k, V2 = (s, q, y) => at(-(1.03 - L) - s, z + q, TB + y), sc = ortu === "Yesil" ? R.sacakS : z < 5 ? R.sacakA : R.sacak;
    besikSanduka(S, G("Kadife"), V2, { L, w, h, t, renk: R.yesil, uc: R.yesil, ortu: { s0: 0.1, s1: L - 0.1, sark: h * 0.78, ad: G(ortu), sacak: sc, dis: 0.07, sacAd: G("Kumas") } });
    for (const s of [0.1, L - 0.1]) for (const y of [-1, 1]) { cubuk(S, G("Kumas"), V2(s, y * (w + 0.03), h * 0.3), V2(s, y * (w + 0.022), h + 0.02), 0.013, sc, 5); cubuk(S, G("Kumas"), V2(s, y * (w + 0.022), h + 0.02), V2(s, 0, t + 0.022), 0.013, sc, 5); }
    // Baş ucu: öne eğik omuz, üstünde sarık
    const c = V2(-0.03, 0, t), q = 0.165 * (k < 0.8 ? 0.8 : 1), y0 = c[2] - 0.06, kr = bas === "mavi" ? R.mavi : R.yesilK, uz = bas === "uzun" ? 0.2 : 0; ag(Y("Kadife"), (i, j) => { const f = (i / 16) * 2 * PI, u = j / 4, wq = (w * 1.02) * (1 - u) + 0.09 * u; return V2(-0.05 + Math.cos(f) * (0.1 * (1 - u) + 0.08 * u), Math.sin(f) * wq, (h * 0.75) * (1 - u) ** 1.3 + (t + 0.05 + uz) * (1 - (1 - u) ** 1.3)); }, 16, 4, () => kar(R.yesilK, 1.0), (i, j) => [i / 16, j / 8]);
    S.torna(G("Kadife"), [c[0], c[1]], [[0.075, y0 - 0.04], [0.08, y0 + 0.06 + uz], [q * 0.8, y0 + 0.09 + uz], [q, y0 + 0.15 + uz], [q * 1.02, y0 + 0.2 + uz], [q * 0.93, y0 + 0.27 + uz], [q * 0.62, y0 + 0.315 + uz], [0.001, y0 + 0.33 + uz]], cep ? 14 : 28, kr); for (let j = 1; j < 3; j++) { const m = cep ? 10 : 20; let p0 = null; for (let i = 0; i <= m; i++) { const f = (i / m) * 2 * PI, y = y0 + 0.115 + uz + j * 0.05 + 0.03 * Math.sin(f + j), v = (y - y0 - uz - 0.19) / 0.15, rr = q * 0.985 * Math.sqrt(Math.max(0.2, 1 - v * v * 0.9)), p = [c[0] + Math.cos(f) * rr, c[1] + Math.sin(f) * rr, y]; if (p0) cubuk(S, G("Kadife"), p0, p, 0.011, kar(kr, 1.05), 5); p0 = p; } } }
}
export function nrCanli(o, S, K, sahne) { const at = (a, z, h) => { const q = o.icAt(a, z, h); return [q[0], q[2], -q[1]]; };
  return canliYap(S, K, sahne, nrMalzeme(S.cep), { at, spot: [2.0, 4.2, 3.9], hedef: [-0.4, 4.6, 0.2], guc: 9, isik: [["#f3f1f2", [-0.6, 5.6, 3.2], 3.6, 9], ["#f0f2f4", [-0.4, 2.0, 2.8], 2.7, 7], ["#eef2f4", [1.6, 7.0, 2.2], 1.6, 5]], gun: ["icNrIsik"], bas: [], kam: [-0.8, 4.6, 1.6], icerde(x, y, h) { const [a, b] = o.ab(x, y); return Math.abs(a) < 2.4 && Math.abs(b) < 4.1 && h > o.g + 0.8 && h < o.g + 5.6; } }); }
