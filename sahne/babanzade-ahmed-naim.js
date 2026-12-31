// BABANZÂDE AHMED NAİM KABRİ (Edirnekapı Şehitliği): Mehmed Âkif'in yanındaki kabir. Yapı mehmed-akif-ersoy.js içinde çizilir; burada yalnız açılış bakışı ve durak sırası değişir.
import { mehmedAkif } from "./mehmed-akif-ersoy.js";

export function babanzadeNaim(S) {
  const o = mehmedAkif(S), { P } = o, a = P(-3.3, 0.6), b = P(-3.75, 4.8), l = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = o.ziyaret;
  o.hedefKay = [a[0] - o.merkez[0], a[1] - o.merkez[1]]; o.bakisSec = () => { o.bakis = { u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], e: 0.13, d: 5.2 }; }; o.bakisSec(); o.yayDar = [-4, 5];
  o.ziyaret = () => { const [ak, , , bn, , son] = dur(); return [{ ...bn, yazi: "Hadis âlimi Babanzâde Ahmed Naim 1934’te vefat etti. Dostu Mehmed Âkif 1936’da onun yanına defnedildi; iki kabir 1960’ta birlikte buraya taşındı. Kabrin haritadaki yeri yaklaşıktır." }, { ...ak, yazi: "Yanındaki kabir, İstiklâl Marşı şairi Mehmed Âkif Ersoy’undur." }, son]; };
  return o;
}
