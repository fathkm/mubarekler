// ERZURUMLU İBRÂHİM HAKKI (Siirt, Tillo): hocası İsmâil Fakîrullah'ın türbesinde, onun kuzeyindeki sandukada yatar.
// Yapı, içi ve çevresi tillo-fakirullah.js'teki modelin kendisidir; burada yalnız ziyaretin sırası ve metni İbrâhim Hakkı'ya göre kurulur.
import { tilloFakirullah } from "./tillo-fakirullah.js";

export function ibrahimHakki(S) {
  const o = tilloFakirullah(S), w = (a, b, h) => [...o.K(a, b), o.g + h];
  const kisi = o.insan; o.insan = () => kisi().filter((k) => k[5] !== "hanim"); // koridorda bakış yolunun önünde duran ziyaretçi
  o.ziyaret = () => [
    { yol: [w(-4, -21, 4.2), w(0, -17, 2.4)], bak: w(6, 0, 4.2), ad: "Hoca ile talebenin türbesi", yazi: "Erzurumlu İbrâhim Hakkı Hazretleri, burada hocası İsmâil Fakîrullah Hazretleri'nin yanında yatar. Büyük kubbenin altı türbedir. Yanındaki koridor küçük kubbeli iki bölüme ve ışık kulesine bağlanır." },
    { yol: [w(7.4, -12.4, 1.9), w(9.4, -6.6, 1.72)], bak: w(11.9, -4.3, 1.4), ad: "Kapı", yazi: "Türbeye doğudaki küçük kubbeli bölümden girilir. İbrâhim Hakkı dokuz yaşındayken babasının yanına, Tillo'ya getirildi ve İsmâil Fakîrullah'ın yanında yetişti." },
    { yol: [w(10.9, -4.6, 1.5), w(13, -4.5, 1.35), w(13, -2.4, 1.6), w(11.7, 0.5, 1.35)], bak: w(5.2, -0.5, 0.7), ad: "Koridor", yazi: "Koridorda Fakîrullah ailesinden kişilerin ve başka Tilloluların eski mezarları durur. Karşıdaki basamaklar iki büyüğün yattığı bölüme çıkar." },
    { yol: [w(7, 0.1, 1.35), w(4.6, 0, 1.75), w(3.15, 0.2, 1.85), w(3.1, 0.75, 1.95)], bak: w(0.6, 1.1, 1.1), ad: "Erzurumlu İbrâhim Hakkı", yazi: "Kuzeydeki sanduka “Mârifetnâme”nin yazarı İbrâhim Hakkı Hazretleri'nindir. 22 Haziran 1780'de Tillo'da vefat etti. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(3.1, -0.5, 1.8), w(2.75, -2.25, 1.85), w(0.6, -2.85, 1.9), w(-1.95, -2.72, 1.95)], bak: w(-1.5, -0.2, 1.2), ad: "Hocası İsmâil Fakîrullah", yazi: "Ortadaki en büyük sanduka hocası İsmâil Fakîrullah Hazretleri'nindir. İbrâhim Hakkı vasiyetinde bu türbeye gömülmek istemediğini yazmıştı. Hocasının oğlu Mustafa Fânî onu yine de buraya defnettirdi." },
    { yol: [w(0.6, -2.85, 1.9), w(2.75, -2.25, 1.85), w(3.1, -0.5, 1.8), w(4.4, 0, 1.75), w(7, 0.2, 1.4), w(12.9, 0.3, 1.4), w(13, -4.4, 1.4), w(11, -4.6, 1.6), w(8.6, -9, 1.7), w(4, -15, 1.65)], bak: w(13.6, 1.5, 9), ad: "Işık kulesi", yazi: "Sekiz köşeli kuleyi, hocası için kurduğu ışık düzeninin parçası olarak yaptırdı. Gece ile gündüzün eşitlendiği günlerde doğan güneşin ışığı kuleden yansıyıp hocasının sandukasının başına düşerdi." },
    { yol: [w(1, -17, 1.6), w(-5, -18, 1.6)], bak: w(5, 0, 5), ad: "Düzen bugün", yazi: "Kaynaklara göre bu düzen 1960'lardaki onarımda pencerenin yeri değişince bozuldu. 2011'de gökbilimcilerin çalışmasıyla yeni bir pencere açıldı ve ışık yeniden sandukaya ulaştı." }
  ];
  return o;
}
