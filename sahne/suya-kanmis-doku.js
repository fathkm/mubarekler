// Suya Kanmış Hatun ve Emir Şahap (Kayseri): ölçüler, renkler ve kaplamalar (tamamı çizim). Renkler Commons fotoğraflarından ölçüldü.
import { tuval } from "./dokular.js";
import { yaz } from "./bursa-ortak.js";
import { oyma, SERIT, kirp, dolu } from "./hudavend-hatun-oyma.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { malzeme, oymaM, levhaM } from "./cimcime-ortak.js";

// Suya Kanmış: Tuncer'in rölövesine göre kenar 4,3 m; saçak 5,72 m. Külah 2006'dan sonra eklendi, yüksekliği fotoğraftan
export const SK = { AP: 3.72, KAL: 0.95, KAI: 0.75, SAC: 5.72, TEP: 9.75, W: 0.95, H: 1.17, Y: 2.47, W2: 1.285, H2: 1.5, W3: 1.65, H3: 1.79, ESIK: 0.86, ROT: -2.7, ZEM: 0.12, B0: 4.92, B1: 5.24 };
// Emir Şahap: envanterdeki 9,90 x 7,70 m; yükseklikler Cirtil'in kesitinden
export const ES = { X: 3.85, Y: 4.95, AZ: 16.4, SIL: 1.12, SAC: 4.72, SIRT: 5.42, KOR: 5.5, DEN: 5.95, KAPI: 1.5 };
export const R = {
  tas: T_(["#78716c", "#827a76", "#706964", "#87807c", "#756d67", "#7d7570", "#8b8580"]), pembe: T_(["#857973", "#7d716b", "#8c817b"]), koyu: T_(["#5d5754", "#56504d", "#645d5a"]), derz: renk("#938e8a"), silme: T_(["#706a65", "#79726e", "#69635e"]), kulah: T_(["#817e7a", "#797672", "#898683", "#7e7a76"]),
  etas: T_(["#857f79", "#7e7770", "#908a83", "#89837c", "#817b74", "#958f88"]), ekoyu: T_(["#6e6863", "#76706a", "#67615c"]), epembe: T_(["#887d76", "#8d837e"]), acik: T_(["#a3a09c", "#9b9793"]), mermer: renk("#d3d1cc"), ahsap: renk("#a55a30"), demir: renk("#1d1c1d"), beton: T_(["#9a9a9c", "#8d8e91", "#a4a4a5"])
};
/* Yazı kuşağı: Âl-i İmrân 18-21. Metin alquran.cloud'daki imlâ metniyle (quran-simple-clean) karşılaştırıldı, durak işaretleri çıkarıldı */
export const AYET = "شهد الله أنه لا إله إلا هو والملائكة وأولو العلم قائما بالقسط لا إله إلا هو العزيز الحكيم إن الدين عند الله الإسلام وما اختلف الذين أوتوا الكتاب إلا من بعد ما جاءهم العلم بغيا بينهم ومن يكفر بآيات الله فإن الله سريع الحساب فإن حاجوك فقل أسلمت وجهي لله ومن اتبعن وقل للذين أوتوا الكتاب والأميين أأسلمتم فإن أسلموا فقد اهتدوا وإن تولوا فإنما عليك البلاغ والله بصير بالعباد إن الذين يكفرون بآيات الله ويقتلون النبيين بغير حق ويقتلون الذين يأمرون بالقسط من الناس فبشرهم بعذاب أليم";
export const bolum = (n) => { const k = AYET.split(" "), T = k.reduce((a, w) => a + w.length + 1, 0), o = Array.from({ length: n }, () => []); let s = 0; for (const w of k) { o[Math.min(n - 1, Math.floor((s / T) * n))].push(w); s += w.length + 1; } return o.map((a) => a.join(" ")); };
const kusak = () => oyma(2048, 1024, (x) => { bolum(6).forEach((t, i) => { const y = (i * 1024) / 6, h = 1024 / 6; dolu(x, 0, y, 2048, h, 62); dolu(x, 0, y, 2048, 7, 215); dolu(x, 0, y + h - 7, 2048, 7, 215); x.save(); x.translate(1024, y + h * 0.52); x.scale(1, 1.22); for (const e of [-2.2, 0, 2.2]) yaz(x, t, e, 0, 1990, h * 0.58, "rgb(235,235,235)"); x.restore(); }); }, { tohum: 1871, zemin: 62, dip: 0.6 });
// Mermer kitabe: Çayırdağ'ın yayımladığı okuma; satır bölünmesi fotoğraftan (ilk satır "الأمير" ile biter)
const kitabe = () => oyma(1024, 400, (x) => { dolu(x, 0, 0, 1024, 400, 116); dolu(x, 0, 0, 1024, 12, 235); dolu(x, 0, 388, 1024, 12, 235); dolu(x, 0, 194, 1024, 10, 235); yaz(x, "هذا تربة المرحوم المغفور الأمير", 512, 108, 960, 150, "rgb(238,238,238)"); yaz(x, "شهاب نور الله قبره في صفر سنة ثمان وعشرين وسبعمائة", 512, 304, 970, 118, "rgb(238,238,238)"); }, { tohum: 1328, zemin: 116, dip: 0.35, leke: 0.05 });
const imza = () => oyma(512, 256, (q) => { kirp(q, 0, 0, 512, 256, () => { dolu(q, 0, 0, 512, 256, 70); q.save(); q.translate(0, 256); q.rotate(-Math.PI / 2); SERIT.rumi(q, 0, 256, 512 * 1.6); q.restore(); }); }, { tohum: 733, zemin: 70, dip: 0.5 });
function levha() {
  const [c, x] = tuval(1024, 768); x.fillStyle = "#d9d7d1"; x.fillRect(0, 0, 1024, 768); for (let i = 0; i < 5000; i++) { x.fillStyle = i % 2 ? "rgba(90,90,90,.16)" : "rgba(255,255,255,.4)"; x.fillRect((i * 733.7) % 1024, (i * 391.3) % 768, 2, 2); } x.strokeStyle = "#33312f"; x.lineWidth = 3; x.strokeRect(34, 34, 956, 700); x.strokeRect(44, 44, 936, 680);
  x.fillStyle = "#1c1b1a"; const t = (s, X, Y, b, o = "left", en = 930) => { x.font = `600 ${b}px "Segoe UI", Arial, sans-serif`; x.textAlign = o; x.fillText(s, X, Y, en); };
  t("SUYA KANMIŞ HATUN TÜRBESİ", 512, 178, 54, "center"); t("XIV. yüzyılda yapılmıştır. Mimari olarak altıgen şeklinde ayaklı ve üst örtüsü", 52, 254, 31); t("tamamlanamamış kesmetaştan bir yapıdır. Suya Kanmış Hatun", 52, 306, 31); t("vakfiyeleri olan bir hanımdır.", 52, 356, 31); t("SUYA KANMIŞ HATUN TOMB", 512, 462, 46, "center"); t("It was build in the 14 th Century. It was build as hexagonal building with a dome", 52, 550, 30); t("of stone. Suya Kanmış Hatun was a woman with many foundations.", 52, 602, 30); return c;
}
export const syknMalzeme = (cep) => malzeme("sykn", cep, () => ({ syknKusak: oymaM(kusak(), false, false, { bumpScale: 2 }), syknLevha: levhaM(levha(), cep), syknImza: oymaM(imza(), cep, false), syknKitabe: oymaM(kitabe(), cep, false, { roughness: 0.6 }), syknYaprak: Mt({ roughness: 0.8 }), syknSac: Mt({ roughness: 0.5, metalness: 0.2 }) }));
