// Fotoğraf dokuları (Poly Haven ve ambientCG, CC0). Mevcut kaplamaların üstüne gerçek ölçüsünde işlenir.
import * as THREE from "three";

const KOK = new URL("../doku/", import.meta.url).href;
let bilgi = null, soz = null, olcu = 1024;
export const fotoOlcu = (n) => (olcu = n); // telefonda 512
const depo = {}, D = {}, KUCUK = /_[rn]$/; // telefon, doku/k içindeki 512 noktalık kopyaları indirir (6,1 yerine 1,5 MB)

const resim = (ad, kez = 0) => new Promise((tamam, hata) => { const i = new Image(); i.onload = () => tamam(i); i.onerror = () => (kez < 3 ? setTimeout(() => resim(ad, kez + 1).then(tamam, hata), 400 * 2 ** kez) : hata(new Error("doku yok: " + ad))); i.src = KOK + (olcu <= 512 && kez < 2 && KUCUK.test(ad) ? "k/" : "") + ad + ".webp" + (kez ? "?" + kez : ""); });
async function yap(ad, renk, ek = {}) {
  let r = await resim(ad); if (olcu < 1024 && Math.max(r.width, r.height) > olcu) { const k = olcu / Math.max(r.width, r.height), c = document.createElement("canvas"); c.width = Math.round(r.width * k); c.height = Math.round(r.height * k); const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(r, 0, 0, c.width, c.height); r = c; }
  const t = new THREE.Texture(r); if (renk) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = ek.kart ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.anisotropy = ek.kart ? 4 : 8; t.needsUpdate = true; return t;
}
const YUZEY = ["siva", "puruzlu", "tas", "moloz", "kiremit", "ahsap", "mermer", "kadife", "hali", "kabuk"], KART = ["y_ot"], ZEMIN = 6;

// Zemin katmanları tek dizide: doku birimi sayısı sınırlı
function dizi(L, renk) {
  const n = olcu, v = new Uint8Array(n * n * 4 * L.length), c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d", { willReadFrequently: true });
  L.forEach((r, i) => { x.drawImage(r, 0, 0, n, n); v.set(x.getImageData(0, 0, n, n).data, i * n * n * 4); });
  const t = new THREE.DataArrayTexture(v, n, n, L.length); t.format = THREE.RGBAFormat; if (renk) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; t.onUpdate = () => { t.onUpdate = null; t.image.data = null; }; return t;
}
export const fotoYukle = () => (soz ||= (async () => {
  bilgi = await (await fetch(KOK + "bilgi.json")).json(); const z = Array.from({ length: ZEMIN }, (_, i) => i), is = [];
  for (const a of YUZEY) is.push(yap(a + "_r", true).then((t) => (depo[a + "_r"] = t)), yap(a + "_n", false).then((t) => (depo[a + "_n"] = t)));
  for (const a of KART) is.push(yap(a, true, { kart: true }).then((t) => (depo[a] = t)));
  is.push(Promise.all(z.map((i) => resim(`z${i}_r`))).then((L) => (depo.zr = dizi(L, true))), Promise.all(z.map((i) => resim(`z${i}_n`))).then((L) => (depo.zn = dizi(L, false))));
  await Promise.all(is);
})().catch((e) => { soz = null; throw e; }));
// Görüntü kopunca eski ekran kartı belleğine bağlı ne varsa unutulur; yeni sahne baştan hazırlar
const unut = [() => { soz = null; for (const o of [depo, D]) for (const k in o) delete o[k]; }];
export const unutulacak = (f) => unut.push(f), hepsiniUnut = () => unut.forEach((f) => f());
export const foto = (ad) => depo[ad];
export const zeminBilgi = () => Array.from({ length: ZEMIN }, (_, i) => bilgi["z" + i]);

/* m: malzeme; ad: fotoğraf; uv: kaplama biriminin metre karşılığı [yatay, dikey]
   guc: fotoğrafın renge etkisi, kabart: kabartı etkisi, buyut: fotoğraf ölçeği
   dik: dikey yüzeylerde düşey ölçü dünya yüksekliğinden alınsın (yüksekliği değişen duvarlar için) */
export function isle(m, ad, { uv = [4, 4], guc = 1, kabart = 1, buyut = 1, dik = true, doy = 1, cevir = false } = {}) {
  const b = bilgi?.[ad]; if (!b || !m.map) return m; m.normalMap ||= (D.duz ||= (() => { const c = document.createElement("canvas"); c.width = c.height = 4; const x = c.getContext("2d"); x.fillStyle = "rgb(128,128,255)"; x.fillRect(0, 0, 4, 4); return new THREE.CanvasTexture(c); })());
  const o = new THREE.Vector3(1 / b.o[0], 1 / b.o[1], 1 / b.o[2]), eski = m.onBeforeCompile;
  m.onBeforeCompile = (h, g) => {
    eski?.call(m, h, g); Object.assign(h.uniforms, { uFr: { value: depo[ad + "_r"] }, uFn: { value: depo[ad + "_n"] }, uFo: { value: o }, uFk: { value: new THREE.Vector4(uv[0], uv[1], 1 / (b.m * buyut), dik ? 1 : 0) }, uFg: { value: new THREE.Vector4(guc, kabart, b.p, doy) } });
    h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vFy;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvFy=vec2(position.y,1.-step(.5,abs(normal.y)));");
    h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vFy; uniform sampler2D uFr,uFn; uniform vec3 uFo; uniform vec4 uFk,uFg; float fW; vec3 fN;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        { vec2 q=vec2(vMapUv.x*uFk.x,mix(vMapUv.y*uFk.y,vFy.x,vFy.y*uFk.w))*uFk.z; ${cevir ? "q=q.yx;" : ""}
          #ifdef USE_ROUGHNESSMAP
            vec4 pm=texture2D(roughnessMap,vRoughnessMapUv); fW=smoothstep(.56,.72,pm.g)*(1.-smoothstep(.1,.3,pm.b));
          #else
            fW=1.;
          #endif
          vec3 f=texture2D(uFr,q).rgb*uFo, u=texture2D(uFr,q*.137+vec2(.37,.61)).rgb*uFo; f=mix(vec3(dot(f,vec3(.3333))),f,uFg.w);
          f*=mix(1.,dot(u,vec3(.3333)),.45); diffuseColor.rgb*=mix(vec3(1.),f,fW*uFg.x); fN=texture2D(uFn,q).rgb; ${cevir ? "fN.rg=fN.gr;" : ""} }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*mix(1.,fN.b/uFg.z,fW*.8),.05,1.);")
      .replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replace("mapN.xy *= normalScale;", "mapN.xy *= normalScale; mapN.xy+=(fN.rg*2.-1.)*fW*uFg.y;"));
  };
  m.customProgramCacheKey = () => "foto" + (cevir ? 1 : 0); return m;
}
