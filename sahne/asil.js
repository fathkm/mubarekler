// Türbelerin aslına göre tek tek modelleri: hangi türbeyi hangi dosya çizer.
// Dayanak: Wikimedia Commons fotoğrafları, KÜRE Ansiklopedi'deki külliye tarifleri, OpenStreetMap bina sınırları.
// Yalnız açılan türbenin dosyası indirilir; hepsini birden yüklemek telefonda açılışı geciktiriyordu.
// [dosya, işlev, odak listesi]: odak, aynı külliyedeki hangi türbeden başlanacağını söyler.
const HEPSI = {
  
  
  "karanlik-kumbet": ["karanlik-kumbet", "karanlikKumbet"], "yirmi-iki-sultanlar": ["yirmi-iki", "yirmiIki"],
  "usta-sagird-kumbeti": ["usta-sagird", "ustaSagird"],
  
  "evhaduddin-i-kirmani": ["evhaduddin", "evhaduddin"], "ic-karaaslan": ["ic-karaaslan", "icKaraaslan"], "seyyid-burhaneddin-muhakkik-tirmizi": ["burhaneddin", "burhaneddin"], "emir-erdogmus": ["burhaneddin", "burhaneddin"],
  "kuddusi-baba": ["kuddusi", "kuddusi"], "hz-eyyub-turbesi": ["eyyub-turbe", "eyyubTurbe"], "hz-eyyub-makami": ["eyyub-makam", "eyyubMakam"],
  "ahmed-gazi": ["ahmed-gazi-becin", "ahmedGaziBecin"], "ahmet-gazi-medresesi": ["ahmed-gazi-becin", "ahmedGaziBecin"], "sefer-pasa": ["sefer-pasa", "seferPasa"], "sunbul-baba": ["sunbul-baba", "sunbulBaba"],
  "ramazanoglu-halil-bey": ["ramazanoglu", "ramazanoglu"],
  "fatma-sultan": ["fatma-sultan", "fatmaSultan"], "nakkas-hasan-pasa": ["nakkas-hasan", "nakkasHasan"], "hadim-ibrahim-pasa": ["hadim-ibrahim", "hadimIbrahim"],
  "karyagdi-hatun": ["karyagdi", "karyagdi"], "melike-adile-hatun": ["melike-adile", "melikeAdile"],
  "ozdemiroglu-osman-pasa": ["ozdemiroglu", "ozdemiroglu"], "zubeyde-ve-leyla-hanim": ["zubeyde-leyla", "zubeydeLeyla"], "hz-suleyman-ve-27-sahabe": ["hz-suleyman", "hzSuleyman"], "zaganos-pasa": ["zaganos", "zaganosPasa"], "seyh-isa": ["seyh-isa", "seyhIsa", "SI_ODAK"], "seyh-ilyas-celebi": ["seyh-isa", "seyhIsa", "SI_ODAK"],
  "sultan-i-abdulhamid-ve-sultan-iv-mustafa": ["i-abdulhamid", "iAbdulhamid"], "sultan-resad": ["sultan-resad", "sultanResad"],
  "mimar-sinan": ["mimar-sinan", "mimarSinan"], "sultan-iii-mehmed": ["iii-mehmed", "iiiMehmed"],
  "pir-ilyas": ["pir-ilyas", "pirIlyas"], "burmali-minare-camii": ["burmali-minare", "burmaliMinare", "BM_ODAK"], "cumudar": ["burmali-minare", "burmaliMinare", "BM_ODAK"],
  "halifet-gazi": ["amasya-uclu", "amasyaUclu", "AU_ODAK"], "sadgeldi-pasa": ["amasya-uclu", "amasyaUclu", "AU_ODAK"], "kadilar": ["amasya-uclu", "amasyaUclu", "AU_ODAK"],
  "seyfeddin-torumtay": ["torumtay", "torumtay"], "sultan-i-ahmed": ["i-ahmed", "iAhmed"],
  "sehzade-mehmed": ["sehzade-mehmed", "sehzadeMehmed"], "sultan-ii-mahmud": ["ii-mahmud", "iiMahmud"],
  "sultan-divani": ["sultan-divani", "sultanDivani"], "ahmed-bican": ["gelibolu-kardesler", "geliboluKardesler", "GK_ODAK"], "yazicioglu-mehmed-efendi": ["gelibolu-kardesler", "geliboluKardesler", "GK_ODAK"],
  "sitte-melik": ["sitte-melik", "sitteMelik"],
  "mahperi-hunat-hatun": ["mahperi-hunat", "mahperiHunat"],
  "sultan-ii-selim": ["ii-selim", "iiSelim"],
  "gomec-hatun": ["gomec-hatun", "gomecHatun"],
  "ii-serefhan": ["bitlis-ihlasiye", "bitlisIhlasiye", "BI_ODAK"], "uc-bacilar": ["bitlis-ihlasiye", "bitlisIhlasiye", "BI_ODAK"], "ziyaettin-han": ["bitlis-ihlasiye", "bitlisIhlasiye", "BI_ODAK"], "veli-semseddin-han": ["bitlis-ihlasiye", "bitlisIhlasiye", "BI_ODAK"],
  "tahir-ile-zuhre-mescidi-ve": ["tahir-zuhre", "tahirZuhre"], "ulvi-sultan-mescidi-ve": ["ulvi-sultan", "ulviSultan"],
  "kalender-baba": ["konya-ikili", "konyaIkili", "KI_ODAK"], "kesikbas": ["konya-ikili", "konyaIkili", "KI_ODAK"],
  "sultan-iii-murad": ["iii-murad", "iiiMurad"],
  "candarli-kara-halil-hayreddin-pasa": ["candarli", "candarli"], "sultan-i-murad": ["i-murad", "iMurad"],
  "sadreddin-i-konevi": ["sadreddin-konevi", "sadreddinKonevi"],
  "selcuklu-sultanlari": ["selcuklu-sultanlari", "selcukluSultanlari"],
  
  
  
  
  "lala-sahin-pasa": ["lala-sahin", "lalaSahin"],
  "sari-saltuk-diyarbakir": ["sari-saltuk-diyarbakir", "sariSaltukDiyarbakir"],
  "uftade-hazretleri": ["uftade", "uftade"], "sultan-mesud": ["sultan-mesud", "sultanMesud"],
  "nasreddin-hoca": ["nasreddin-hoca", "nasreddinHoca"],
  "veysel-karani-baykan": ["veysel-karani", "veyselKarani"],
  "halime-hatun": ["halime-hatun", "halimeHatun"],
  "selime-sultan": ["selime-sultan", "selimeSultan"],
  "akcakoca-bey": ["akcakoca", "akcakoca"], "ebussuud-efendi": ["ebussuud", "ebussuud"], "ebul-hasan-harakani": ["harakani", "harakani"],
  "ahi-evran": ["ahi-evran", "ahiEvran"],
  "asik-pasa": ["asik-pasa", "asikPasa"],
  "hudavend-hatun": ["hudavend-hatun", "hudavendHatun"],
  "doner-kumbet": ["doner-kumbet", "donerKumbet"],
  
  
  
  
  "barbaros-hayreddin-pasa": ["barbaros", "barbaros"],
  "ahi-serafeddin": ["ahi-serafeddin", "ahiSerafeddin"],
  "zeynel-bey": ["zeynel-bey", "zeynelBey"],
  "mama-hatun": ["mama-hatun", "mamaHatun"],
  "uc-kumbetler": ["uc-kumbetler", "ucKumbetler"], "emir-saltuk": ["uc-kumbetler", "ucKumbetler"],
  "yildirim-bayezid": ["yildirim-bayezid", "yildirimBayezid"],
  "ertugrul-gazi": ["ertugrul-gazi", "ertugrulGazi"],
  "seyh-edebali": ["seyh-edebali", "seyhEdebali"], "mal-hatun": ["seyh-edebali", "seyhEdebali"],
  "somuncu-baba-darende": ["somuncu-baba", "somuncuBaba"],
  "haci-bektas-i-veli": ["haci-bektas", "haciBektas"],
  "kanuni-sultan-suleyman": ["suleymaniye", "suleymaniye"],
  "yesil-turbe": ["yesil-turbe", "yesilTurbe"],
  "osman-gazi": ["bursa-tophane", "bursaTophane"], "orhan-gazi": ["bursa-tophane", "bursaTophane"],
  "emir-sultan": ["emir-sultan", "emirSultan"],
  
  
  "eyup-sultan": ["eyup", "eyup"],
  "gulnus-emetullah-valide-sultan": ["gulnus", "gulnus"], "ya-vedud-hazretleri": ["ya-vedud", "yaVedud"],
  "aziz-mahmud-hudayi": ["hudayi", "hudayi"],
  "haci-bayram-i-veli": ["haci-bayram", "haciBayram"],
  "mevlana-celaleddin-i-rumi": ["mevlana", "mevlana"],
  "sems-i-tebrizi": ["sems", "sems"],
  "aksemseddin": ["aksemseddin", "aksemseddin"],
  "fatih-sultan-mehmed": ["fatih", "fatih"],
  "yavuz-sultan-selim": ["yavuz", "yavuz"],
  "devati-mustafa-efendi": ["kucuk-turbeler", "devati"],
  "abdulfettah-akri": ["kucuk-turbeler", "akri"],
  "yahya-efendi": ["kucuk-turbeler", "yahya"],
  "hz-yusa": ["kucuk-turbeler", "yusa"],
  "kirklar-sultan": ["kucuk-turbeler", "kirklar"],
  "muhammed-ziyad": ["kucuk-turbeler", "ziyad"],
  "balim-sultan": ["haci-bektas", "haciBektas", "HBV_ODAK"], "guvenc-abdal": ["haci-bektas", "haciBektas", "HBV_ODAK"],
  "hurrem-sultan": ["suleymaniye", "suleymaniye", "SULEY_ODAK"], "gumushanevi": ["suleymaniye", "suleymaniye", "SULEY_ODAK"], "mehmed-zahid-kotku": ["suleymaniye", "suleymaniye", "SULEY_ODAK"],
  "mehmet-bey": ["mevlana", "mevlana", "MEV_ODAK"], "fatma-hatun-konya": ["mevlana", "mevlana", "MEV_ODAK"], "sinan-pasa": ["mevlana", "mevlana", "MEV_ODAK"], "hasan-pasa": ["mevlana", "mevlana", "MEV_ODAK"], "hurrem-pasa": ["mevlana", "mevlana", "MEV_ODAK"],
  "seyyid-battal-gazi": ["battal-gazi", "battalGazi"],
  "seyh-saban-i-veli": ["saban-veli", "sabanVeli"],
  "hz-nuh": ["hz-nuh", "hzNuh"],
  "gazanfer-aga": ["gazanfer", "gazanfer"],
  "mahmud-pasa": ["mahmud-pasa", "mahmudPasa"],
  "husrev-pasa": ["husrev-pasa", "husrevPasa"],
  "ismail-fakirullah": ["tillo-fakirullah", "tilloFakirullah"], "sultan-memduh": ["tillo-memduh", "tilloMemduh"],
  "kececizade-fuad-pasa": ["fuad-pasa", "fuadPasa"],
  "kara-ahmed-pasa": ["kara-ahmed", "karaAhmed"],
  "zal-mahmud-pasa-ve-sah-sultan": ["zal-mahmud", "zalMahmud"], "rustem-pasa": ["rustem", "rustemPasa"],
  "sultan-i-mustafa-ve-sultan-ibrahim": ["vaftizhane", "vaftizhane"],
  "sultan-abdulmecid": ["abdulmecid", "abdulmecid"], "sehzadeler-turbesi-yavuz-selim": ["abdulmecid", "abdulmecid", "AM_ODAK"], "hafsa-sultan": ["abdulmecid", "abdulmecid", "AM_ODAK"], "servetseza-kadinefendi": ["abdulmecid", "abdulmecid", "AM_ODAK"],
  "sultan-ii-bayezid": ["ii-bayezid", "iiBayezid"],
  "sultan-iii-mustafa-ve-sultan-iii-selim": ["laleli", "laleli"],
  "selcuk-hatun": ["ii-bayezid", "iiBayezid", "BY_ODAK"], "mustafa-resid-pasa": ["ii-bayezid", "iiBayezid", "BY_ODAK"],
  "aynulhayat-hatun": ["laleli", "laleli", "LA_ODAK"],
  "gazi-osman-pasa": ["gazi-osman", "gaziOsman"],
  "karamanoglu-alaeddin-bey": ["karaman-alaeddin", "karamanAlaeddin"], "yunus-emre-karaman": ["karaman-yunus", "karamanYunus"],
  "gulbahar-hatun": ["gulbahar-hatun", "gulbahar"],
  "merkez-efendi": ["merkez-efendi", "merkezEfendi"], "seyh-muhammed-zafir": ["seyh-zafir", "seyhZafir"],
  "gulbahar-hatun-ortahisar": ["trabzon-gulbahar", "trabzonGulbahar"],
  "koprulu-mehmed-pasa": ["koprulu", "koprulu"],
  "mihrisah-valide-sultan": ["mihrisah", "mihrisah"], "naksidil-valide-sultan": ["naksidil", "naksidil"], "gulustu-kadinefendi": ["naksidil", "naksidil", "NV_ODAK"],
  "hatice-turhan-sultan": ["turhan", "turhan"], "sultan-v-murad": ["turhan", "turhan", "HT_ODAK"],
  "sultan-ii-murad": ["muradiye", "muradiye"], "sehzade-alaeddin": ["muradiye", "muradiye"], "gulcicek-hatun": ["gulcicek", "gulcicek"],
  "ismail-hakki-bursevi": ["bursevi", "bursevi"], "seyyid-mahmud-hayrani": ["hayrani", "hayrani"],
  "uskudar-mevlevihanesi-turbesi": ["uskudar-mevlevi", "uskudarMevlevi"],
  "sehzade-ahmed": ["muradiye", "muradiye"], "sehzade-mustafa": ["muradiye", "muradiye"], "cem-sultan": ["muradiye", "muradiye"], "sehzade-mahmud-osmangazi": ["muradiye", "muradiye"], "gulruh-hatun": ["muradiye", "muradiye"], "sirin-hatun": ["muradiye", "muradiye"], "mukrime-hatun": ["muradiye", "muradiye"], "gulsah-hatun": ["muradiye", "muradiye"], "huma-hatun": ["muradiye", "muradiye"], "ebe-hatun": ["muradiye", "muradiye"], "saraylilar-turbesi": ["muradiye", "muradiye"],
  "i-izzeddin-keykavus": ["izzeddin-sifaiye", "izzeddinSifaiye"],
  "cimcime-hatun": ["cimcime", "cimcime"], "rabia-hatun-kumbeti": ["rabia-hatun", "rabiaHatun"], "suya-kanmis-hatun": ["suya-kanmis", "suyaKanmis", "SK_ODAK"], "emir-sahap": ["suya-kanmis", "suyaKanmis", "SK_ODAK"]
};
const KOMSU = { "eflaki-dede": ["mevlana", "mevKomsu"], "adi-bilinmeyen-turbe-konya": ["mevlana", "mevKomsu"], "ishak-pasa-meram": ["sems", "semsKomsu"] }; // ortak kalıpla çizilen, çevresi elle modellenen türbeler
const yuklu = new Map();
const al = async (f, kez = 0) => { if (yuklu.has(f)) return; try { yuklu.set(f, await import(`./${f}.js${kez ? "?" + kez : ""}`)); } catch (e) { if (kez > 1) throw e; await new Promise((r) => setTimeout(r, 600 * (kez + 1))); return al(f, kez + 1); } };
/** Türbenin model dosyalarını indirir; asilAl'dan önce beklenmelidir */
export const asilHazirla = (t) => Promise.all((HEPSI[t.id] ? [HEPSI[t.id][0]] : t.y ? ["kalip", ...(KOMSU[t.id] ? [KOMSU[t.id][0]] : [])] : []).map((f) => al(f)));
export function asilAl(S, t) {
  const h = HEPSI[t.id]; if (h) { const m = yuklu.get(h[0]); return h[2] ? m[h[1]](S, m[h[2]][t.id]) : m[h[1]](S); }
  if (!t.y) return undefined; const o = yuklu.get("kalip").kalip(S, t), k = KOMSU[t.id]; return k ? yuklu.get(k[0])[k[1]](S, o) : o;
}
