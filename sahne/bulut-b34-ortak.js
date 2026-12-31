// b grubunun kendi örgü ayarı: ortak takım (tahir-zuhre-orgu.js) değişmeden, yalnız çağrıldığı modelde tuğla ve kesme taşı daha derin kabartır.
import { sirala, kar } from "./tahir-zuhre-orgu.js";
import { tasDuvar } from "./uc-kumbetler-orgu.js";
export function derinle(T, { L, dz, s = 0.078, en = [0.2, 0.27], g = 0.011, dik = 0.006 }) {
  const { tugla, kesme, r, sec, Y } = T;
  if (!T.cep) T.tugla = (M, h0, h1, U, { delik = [], ton = () => 1, sr = s, K = L, dd = 0.02 } = {}) => tasDuvar(Y("Tugla"), M, sirala(h0, h1, sr), U, { r, en, g, gu: dik, dd, delik, derz: dz, kal: () => (r() - 0.5) * 0.026, renk: (j, z, u, h) => kar(sec(K, z), (0.8 + z() * 0.36) * ton(u, h)) });
  else T.tugla = tugla;
  T.kesme = (M, H, U, K, o = {}) => kesme(M, H, U, K, { dd: 0.032, kal: () => (r() - 0.4) * 0.036, ...o });
  return T;
}
