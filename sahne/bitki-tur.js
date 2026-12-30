// Bitki örtüsü: iklime göre tür karışımı, tuvalde çizilen yaprak dokusu ve üç uzaklık düzeyi.
// Yakında dallı ağaç, ortada hafif biçim, uzakta o ağacın kendi resminden kart. Dışarıdan doku indirilmez.
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { agacKur, TUR } from "./agac.js";
import { unutulacak } from "./foto.js";

/* ---- Hangi iklimde ne yetişir ---- */
const KARISIM = {
  ic: { orman: "karacam 5 mese 4 badem 1", kir: "mese 4 badem 3 karacam 1", park: "cinar 2 ihlamur 2 karacam 2 kavak 1 badem 1", igne: "karacam", cali: "mese" },
  dogu: { orman: "mese 6 karacam 1", kir: "mese 3 badem 1 kavak 1", park: "kavak 2 cinar 1 ihlamur 1 karacam 1", igne: "karacam", cali: "geven" },
  akdeniz: { orman: "kizilcam 6 mese 1 zeytin 1", kir: "zeytin 5 kizilcam 2 badem 1", park: "cinar 2 zeytin 2 cam 1 kizilcam 1", igne: "kizilcam", cali: "maki" },
  guneydogu: { orman: "mese 5 badem 2", kir: "badem 3 zeytin 2 mese 3", park: "cinar 2 zeytin 1 kavak 1 badem 2", igne: "kizilcam", cali: "mese" },
  marmara: { orman: "mese 3 gurgen 4 cam 1 ihlamur 1", kir: "mese 3 cam 1 ihlamur 1 cinar 1", park: "cinar 3 ihlamur 3 cam 1 gurgen 1", igne: "cam", cali: "maki" },
  karadeniz: { orman: "gurgen 6 ladin 2 ihlamur 2", kir: "gurgen 5 ihlamur 2 ladin 1", park: "ihlamur 2 gurgen 2 cinar 1 ladin 1", igne: "ladin", cali: "maki" },
};
const cetvel = {}; for (const [k, v] of Object.entries(KARISIM)) { cetvel[k] = {}; for (const y of ["orman", "kir", "park"]) { const L = v[y].split(" "); cetvel[k][y] = L.flatMap((a, i) => (i % 2 ? [] : Array(+L[i + 1]).fill(a))); } }
/** Tür seçimi: aynı tür kümelenir (meşcere), arada tek tük başkası karışır */
export const turSec = (ik, yer, x, y, r) => { const L = cetvel[ik][yer], g = 0.5 + 0.27 * Math.sin(x / 61 + 1.3 * Math.sin(y / 47)) + 0.23 * Math.sin(y / 39 + 1.7 * Math.sin(x / 73)); return L[Math.min(L.length - 1, Math.max(0, ((g * 0.62 + r * 0.38) * L.length) | 0))]; };
export const igneli = (ik) => KARISIM[ik].igne;
const SIRA = ["cinar", "ihlamur", "cam", "mese", "zeytin", "badem", "gurgen", "kavak", "karacam", "kizilcam", "ladin", "servi", "cali", "geven"];
// Ton: çarpan (kırmızı, yeşil, mavi), değişim payı
const TON = { cinar: [0.84, 0.85, 0.72], ihlamur: [0.84, 0.86, 0.74], cam: [0.96, 1, 0.92], mese: [1.02, 0.98, 0.84], zeytin: [1.02, 1, 1.02], badem: [1.1, 1.04, 0.86], gurgen: [0.94, 1, 0.84], kavak: [1.08, 1.08, 0.86], karacam: [0.98, 1, 0.94], kizilcam: [1.12, 1.08, 0.82], ladin: [0.84, 0.92, 0.9], servi: [1, 1, 0.95], cali: [1.2, 1.12, 0.94], geven: [1.4, 1.22, 0.92] };

/* ---- Yaprak dokusu: 4 x 2 göz ---- */
const YAPRAK = [ // boy, en (göz payı), dal sayısı, dalda yaprak, renk (ton, doygunluk, açıklık), biçim
  { b: 0.06, w: 0.95, n: 26, m: 11, c: [82, 38, 33], tip: "lob" }, { b: 0.06, w: 0.54, n: 28, m: 13, c: [87, 40, 31], tip: "oval" },
  { b: 0.06, w: 0.5, n: 28, m: 12, c: [82, 36, 32], tip: "mese" }, { b: 0.074, w: 0.2, n: 30, m: 19, c: [82, 15, 43], tip: "oval" },
  { b: 0.05, w: 0.5, n: 28, m: 15, c: [82, 34, 36], tip: "oval" }, { b: 0.085, w: 0, n: 24, m: 19, c: [90, 30, 26], tip: "igne" },
  { b: 0.055, w: 0, n: 32, m: 30, c: [94, 25, 32], tip: "igne" }, { b: 0.05, w: 0, n: 36, m: 26, c: [90, 25, 26], tip: "pul" }];
const zar = (t) => () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
let DOKU = null; unutulacak(() => (DOKU = null));
export function yaprakDokusu(n) {
  if (DOKU) return DOKU; const W = n * 4, H = n * 2, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true }); x.lineCap = "round";
  YAPRAK.forEach((y, d) => {
    const r = zar(400 + d * 17); x.save(); x.beginPath(); x.rect((d % 4) * n, (d >> 2) * n, n, n); x.clip(); x.translate((d % 4) * n, (d >> 2) * n); x.scale(n, n);
    // Gerçek bir dal ucu gibi: ortada ana sürgün, iki yana ayrılan yan sürgünler; arada gök görünen boşluklar kalır
    const eg = (r() - 0.5) * 0.24, ana = (t) => [0.5 + eg * Math.sin(t * 2.6), 0.96 - t * 0.8], ys = Math.round(y.n * 0.36);
    for (let i = 0; i < y.n; i++) {
      const arka = i < ys, ka = i / y.n, u = arka ? 0.2 + r() * 0.6 : (i - ys + 0.5) / (y.n - ys), yn = i % 2 ? 1 : -1, uc = !arka && i > y.n - 3, [px, py] = ana(u), dg = -1.5708 + (uc ? (r() - 0.5) * 0.3 : yn * (arka ? 0.5 + r() * 1.3 : 1.12 - 0.55 * u + (r() - 0.5) * 0.3)), boy = uc ? 0.13 : (0.36 * Math.sin(Math.min(1, u * 0.78 + 0.26) * Math.PI) + 0.07) * (arka ? 0.75 : 0.8 + r() * 0.35), kat = (arka ? 0.42 : 0.7) + 0.38 * r() + 0.1 * u;
      const e = -yn * (0.2 + r() * 0.5), at = (t) => [px + Math.cos(dg + e * t * 0.5) * boy * t, py + Math.sin(dg + e * t * 0.5) * boy * t];
      x.strokeStyle = `hsl(32 22% ${(20 * kat) | 0}%)`; x.lineWidth = 0.0045; x.beginPath(); x.moveTo(...at(0)); x.quadraticCurveTo(...at(0.5), ...at(1)); x.stroke();
      for (let j = 0; j < y.m; j++) {
        const t = (j + 0.4) / y.m, [ax, ay] = at(t), yan = j % 2 ? 1 : -1, a = dg + e * t + yan * (y.tip === "igne" || y.tip === "pul" ? 0.45 + r() * 0.5 : 0.65 + r() * 0.7) * (j === y.m - 1 ? 0.1 : 1), b = y.b * (0.72 + r() * 0.5), L = y.c[2] * kat * (0.84 + r() * 0.36), h = y.c[0] + (r() - 0.5) * 16 - ka * 5, sa = y.c[1] * (0.85 + r() * 0.3);
        x.save(); x.translate(ax, ay); x.rotate(a);
        if (y.tip === "igne") { x.strokeStyle = `hsl(${h} ${sa}% ${L}%)`; x.lineWidth = 0.0042; for (const g of [-0.22, 0, 0.2]) { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(b * 0.5, g * b * 0.7, b * (0.86 + r() * 0.2), g * b * 1.3); x.stroke(); } }
        else if (y.tip === "pul") { x.strokeStyle = `hsl(${h} ${sa}% ${L}%)`; x.lineWidth = 0.0085; x.beginPath(); x.moveTo(0, 0); x.lineTo(b, 0); x.moveTo(b * 0.4, 0); x.lineTo(b * 0.75, b * 0.3); x.moveTo(b * 0.45, 0); x.lineTo(b * 0.8, -b * 0.28); x.stroke(); }
        else {
          const w = b * y.w * (0.65 + r() * 0.45), yol = (s) => { // yarım yaprak
            x.moveTo(0, 0); if (y.tip === "lob") { x.lineTo(b * 0.18, s * w * 0.5); x.lineTo(b * 0.36, s * w * 0.24); x.lineTo(b * 0.66, s * w * 0.42); x.lineTo(b * 0.68, s * w * 0.15); x.lineTo(b, 0); }
            else if (y.tip === "mese") { x.quadraticCurveTo(b * 0.2, s * w * 0.42, b * 0.34, s * w * 0.24); x.quadraticCurveTo(b * 0.5, s * w * 0.68, b * 0.64, s * w * 0.3); x.quadraticCurveTo(b * 0.84, s * w * 0.52, b, 0); }
            else x.bezierCurveTo(b * 0.25, s * w * 0.62, b * 0.7, s * w * 0.55, b, 0); };
          x.fillStyle = `hsl(${h} ${sa}% ${L}%)`; x.beginPath(); yol(1); x.fill(); x.fillStyle = `hsl(${h - 3} ${sa}% ${L * 1.17}%)`; x.beginPath(); yol(-1); x.fill();
        } x.restore();
      }
    } x.restore();
  });
  // Saydam yerlere o gözün ortalama rengi yayılır: uzakta siyah kenar çıkmaz
  const v = x.getImageData(0, 0, W, H).data; for (let d = 0; d < 8; d++) { const x0 = (d % 4) * n, y0 = (d >> 2) * n, s = [0, 0, 0, 0]; for (let j = y0; j < y0 + n; j += 3) for (let i = x0; i < x0 + n; i += 3) { const k = (j * W + i) * 4; if (v[k + 3] > 200) { s[0] += v[k]; s[1] += v[k + 1]; s[2] += v[k + 2]; s[3]++; } } const o = s.map((q) => q / (s[3] || 1)); for (let j = y0; j < y0 + n; j++) for (let i = x0; i < x0 + n; i++) { const k = (j * W + i) * 4, a = v[k + 3]; if (a < 90) { const t = a / 90; v[k] = v[k] * t + o[0] * (1 - t); v[k + 1] = v[k + 1] * t + o[1] * (1 - t); v[k + 2] = v[k + 2] * t + o[2] * (1 - t); } } }
  const t = new THREE.DataTexture(new Uint8Array(v.buffer), W, H, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; t.onUpdate = () => { t.onUpdate = null; t.image.data = null; }; c.width = c.height = 0;
  return (DOKU = t);
}

// Yaprak ışığı: yumuşak saran güneş, arkadan geçen sarı-yeşil ışık (gölgeyi hesaba katar); parlak yansıma hesabı yapılmaz
const ISIK = `#include <lights_physical_pars_fragment>
uniform float uGec; vec3 yGov;
void RE_Direct_Yaprak(const in IncidentLight L,const in vec3 P,const in vec3 N,const in vec3 E,const in vec3 C,const in PhysicalMaterial m,inout ReflectedLight o){
  float nl=dot(N,L.direction), on=max(nl*.68+.3,0.), ar=max(.3-nl*.5,0.)*(.35+1.5*pow(max(dot(-E,L.direction),0.),4.))*uGec;
  o.directDiffuse+=L.color*RECIPROCAL_PI*m.diffuseColor*(on+ar*yGov); }
void RE_Spec_Yaprak(const in vec3 R,const in vec3 I,const in vec3 K,const in vec3 P,const in vec3 N,const in vec3 E,const in vec3 C,const in PhysicalMaterial m,inout ReflectedLight o){ o.indirectDiffuse+=m.diffuseColor*I*RECIPROCAL_PI*2.1; }
#undef RE_Direct
#define RE_Direct RE_Direct_Yaprak
#undef RE_IndirectSpecular
#define RE_IndirectSpecular RE_Spec_Yaprak`;
const DUZN = "vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;";
const RUZGAR = `#include <begin_vertex>
#ifdef USE_INSTANCING
{ float fz=instanceMatrix[3].x*.31+instanceMatrix[3].z*.27, sl=max(0.,position.y-1.6)*.011; float g=.6+.4*sin(uT*.31+instanceMatrix[3].x*.02);
  transformed.x+=(sin(uT*1.1+fz+position.y*.4)*sl+sin(uT*3.3+position.z*2.3+fz)*sl*.4)*g; transformed.z+=cos(uT*.9+fz)*sl*g; if(uv.x<2.) transformed.y+=sin(uT*4.1+position.x*3.+position.z*2.+fz)*.014*g; }
#endif`;
// Görüş yönüne dönen kart: iki yükseklikten (10 ve 52 derece) çekilmiş resimden uygunu seçilir
const E0 = 0.17, E1 = 0.9;
const KART_V = `
attribute vec4 iY, iR; uniform vec4 uKutu[16]; varying vec3 vR, vSag, vUst, vOn; uniform vec3 uGun; float kIc;
vec3 kartYer(out vec2 kuv){
  float sp=floor(iR.w), mr=fract(iR.w)>.25?-1.:1.; vec4 k=uKutu[int(sp)]; float b=iY.w, by=b*(.88+.26*fract(iY.x*3.7+iY.z*1.3)); vec3 m=iY.xyz+vec3(0.,k.w*by,0.);
  vec3 kam=-(transpose(mat3(viewMatrix))*viewMatrix[3].xyz), g=projectionMatrix[2][3]==0.?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(kam-m);
  float e=asin(clamp(g.y,-1.,1.)), ust=step(.5,e); vec2 h=normalize(g.xz+1e-5); float q=mix(${E0.toFixed(2)},${E1.toFixed(2)},ust), c=cos(q), s=sin(q);
  vOn=vec3(h.x*c,s,h.y*c); vSag=vec3(h.y,0.,-h.x); vUst=cross(vOn,vSag); vec2 u=position.xy; kIc=k.x*b;
  kuv=vec2((mod(sp,8.)+.5+u.x*mr*.98)/8.,(floor(sp/8.)*2.+ust+.5+u.y*.98)/4.); vR=iR.rgb; vec3 p=m+vSag*u.x*2.*k.x*b+vUst*u.y*2.*mix(k.y,k.z,ust)*by; vSag*=mr; return p; }`;

export class Bitkiler {
  constructor(o) { // o: TurbeSahnesi
    this.o = o; this.g = o.g; const c = o.cep, h = o.hafif; this.N0 = c > 1 ? 0 : c ? 10 : h ? 18 : 56; this.N1 = c > 1 ? 60 : c ? 110 : h ? 120 : 300; this.D0 = c ? 38 : h ? 50 : 58; this.D1 = c ? 90 : h ? 105 : 130; this.gz = c ? 80 : h ? 144 : 192;
    this.G = {}; this.piSet = new Set(); this.pis = null; this.uGun = { value: new THREE.Vector3(0, 1, 0) }; this.uGec = { value: 1 }; this.uYak = { value: new THREE.Vector2(2, 12) }; this.uKutu = { value: Array.from({ length: 16 }, () => new THREE.Vector4(1, 1, 1, 1)) };
    this.doku = yaprakDokusu(c > 1 ? 192 : c ? 256 : h ? 320 : 512);
    const W = this.doku.image.width, H = this.doku.image.height, u = o.u, yy = (h, ek = "") => { h.uniforms.uT = u.uT; h.uniforms.uGec = this.uGec; h.uniforms.uYak = this.uYak; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;" + ek); };
    this.yap = new THREE.MeshStandardMaterial({ map: this.doku, alphaTest: 0.45, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 1, vertexColors: true }); this.yap.customProgramCacheKey = () => "yaprak" + W;
    // Kameranın dibindeki yapraklar nokta nokta değil, yaprak yaprak seyrelir (uYak: tümüyle silinen ve seyrelmenin bittiği uzaklığın karesi)
    const HARF = `{ float yk=dot(vViewPosition,vViewPosition); if(yk<uYak.y&&vMapUv.x<1.5&&yk<uYak.x+(uYak.y-uYak.x)*fract(sin(dot(floor(vMapUv*vec2(68.,34.))+floor(vColor.r*97.),vec2(12.99,78.23)))*43758.5)) discard; }
#include <map_fragment>\n{ vec2 kx=dFdx(vMapUv)*${W}.,ky=dFdy(vMapUv)*${H}.; if(vMapUv.x>1.5){ diffuseColor=vec4(diffuse,1.); yGov=vec3(0.); } else { float ld=.5*log2(max(max(dot(kx,kx),dot(ky,ky)),1e-6)); diffuseColor.a*=1.+max(0.,ld)*.13;
  if(ld>.25){ float ob=floor(${Math.log2(W / 4).toFixed(2)}-ld-.4), n=exp2(max(2.,ob)); vec2 yi=floor(vMapUv*vec2(4.,2.)*n); float yh=fract(sin(dot(yi,vec2(12.99,78.23)))*43758.5), gu=min(1.,(ld-.25)*.9); diffuseColor.a+=(yh-.62)*gu*.85; diffuseColor.rgb*=1.+(yh-.5)*.5*gu; } // uzakta küçülen yapraklar tek parça levhaya dönüşmesin: kart yaprak öbeklerine bölünür
  yGov=vec3(1.05,1.15,.4); } }`;
    this.yap.onBeforeCompile = (h) => { yy(h); h.fragmentShader = "uniform vec2 uYak;\n" + h.fragmentShader; h.vertexShader = h.vertexShader.replace("#include <begin_vertex>", RUZGAR); h.fragmentShader = h.fragmentShader.replace("#include <normal_fragment_begin>", DUZN).replace("#include <map_fragment>", HARF).replace("#include <lights_physical_pars_fragment>", ISIK); };
    // Kart malzemesi ve gölgesi
    const D = { uKutu: this.uKutu, uGun: this.uGun }; this.kart = new THREE.MeshStandardMaterial({ alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 1 }); this.kart.customProgramCacheKey = () => "agacKart"; this.pn = { value: null };
    this.kart.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, D, { uPn: this.pn }); yy(h, KART_V); h.vertexShader = h.vertexShader.replace("#include <begin_vertex>", "vec2 kuv; vec3 transformed=kartYer(kuv); vMapUv=kuv;").replace("#include <worldpos_vertex>", "vec4 worldPosition=vec4(transformed+uGun*kIc*1.1+vec3(0.,kIc*.5,0.),1.);");
      h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vR,vSag,vUst,vOn; uniform sampler2D uPn;").replace("#include <map_fragment>", "{ vec4 q=texture2D(map,vMapUv); vec2 kx=dFdx(vMapUv)*vec2(textureSize(map,0)),ky=dFdy(vMapUv)*vec2(textureSize(map,0)); float ld=.5*log2(max(max(dot(kx,kx),dot(ky,ky)),1e-6)); q.a*=1.+max(0.,ld)*.22; if(ld<0.){ vec2 yp=vMapUv*vec2(textureSize(map,0))*1.7, yi=floor(yp), yf=yp-yi-.5; float yh=fract(sin(dot(yi,vec2(12.99,78.23)))*43758.5), yb=min(1.,-ld*.7); q.a+=(yh-.5-dot(yf,yf)*.9)*yb*.8*step(.03,q.a); q.rgb*=1.+(yh-.5)*.35*yb; } /* yakından bakılan kartın kenarı yaprak öbeklerine bölünür */ diffuseColor=vec4(q.rgb*q.rgb*vR,q.a); yGov=vec3(1.05,1.15,.4); }").replace("#include <normal_fragment_begin>", "vec3 kn=texture2D(uPn,vMapUv).rgb*2.-1.; vec3 normal=normalize((viewMatrix*vec4(vSag*kn.x+vUst*kn.y+vOn*max(kn.z,.05),0.)).xyz); vec3 nonPerturbedNormal=normal;").replace("#include <lights_physical_pars_fragment>", ISIK);
    };
    this.kartG = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaTest: 0.42, side: THREE.DoubleSide }); this.kartG.onBeforeCompile = (h) => { Object.assign(h.uniforms, D); h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\n" + KART_V).replace("#include <begin_vertex>", "vec2 kuv; vec3 transformed=kartYer(kuv); vMapUv=kuv;"); };
  }
  geo(ad, v, d) { return (this.G[ad + v + "_" + d] ||= agacKur(ad, v + 1, d)); }
  /** Türlerin iki yükseklikten resmini ve yüzey yönünü tek dokuya çeker */
  resimle(turler) {
    if (this.pis && turler.every((t) => this.piSet.has(t))) return; for (const t of turler) this.piSet.add(t); const { g, gz } = this, W = gz * 8, H = Math.round(gz * 1.5) * 4;
    const yeni = () => new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 2 }); this.pis ||= [yeni(), yeni()];
    const S = new THREE.Scene(), K = new THREE.OrthographicCamera(0, 8, 4, 0, -10, 10), at = [], uk = { value: 0 };
    for (const t of this.piSet) {
      const s = SIRA.indexOf(t), [gv, yp] = agacKur(t, 1, this.o.cep ? 1 : 0); let R = 0, y0 = 0, y1 = 0; const P = yp.attributes.position; for (let i = 0; i < P.count; i++) { R = Math.max(R, Math.hypot(P.getX(i), P.getZ(i))); y1 = Math.max(y1, P.getY(i)); }
      const cy = (y0 + y1) / 2, hv = [E0, E1].map((e) => ((y1 - y0) / 2) * Math.cos(e) + R * Math.sin(e)); this.uKutu.value[s].set(R, hv[0], hv[1], cy); at.push(gv, yp);
      [E0, E1].forEach((e, i) => { const b = new THREE.Group(); b.matrixAutoUpdate = false; b.matrix.makeTranslation((s % 8) + 0.5, (s >> 3) * 2 + i + 0.5, 0).multiply(new THREE.Matrix4().makeScale(0.49 / R, 0.49 / hv[i], 0.02)).multiply(new THREE.Matrix4().makeRotationX(e)).multiply(new THREE.Matrix4().makeTranslation(0, -cy, 0)); S.add(b);
        for (const [q, kb] of [[gv, 1], [yp, 0]]) { const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uD: { value: this.doku }, uE: { value: e }, uKb: { value: new THREE.Vector4(...TUR[t].kab, kb) }, uKip: uk }, vertexShader: "attribute vec3 color; uniform float uE; varying vec3 vN,vC; varying vec2 vU; void main(){ vU=uv; vC=color; float c=cos(uE),s=sin(uE); vN=vec3(normal.x,normal.y*c-normal.z*s,normal.y*s+normal.z*c); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
          fragmentShader: "uniform sampler2D uD; uniform vec4 uKb; uniform float uKip; varying vec3 vN,vC; varying vec2 vU; void main(){ vec4 c=texture2D(uD,vU,-.7); if(uKb.w<.5&&vU.x<1.5&&c.a<.38) discard; vec3 a=uKb.w>.5?uKb.rgb:vU.x>1.5?vC:c.rgb*vC; gl_FragColor=vec4(uKip>.5?normalize(vN)*.5+.5:sqrt(clamp(a,0.,1.)),1.); }" }); const n = new THREE.Mesh(q, m); n.frustumCulled = false; b.add(n); at.push(m); } });
    }
    const h0 = g.getRenderTarget(), c0 = g.getClearColor(new THREE.Color()), a0 = g.getClearAlpha(), tm = g.toneMapping, su = g.shadowMap.needsUpdate; g.toneMapping = THREE.NoToneMapping; g.shadowMap.needsUpdate = false; S.matrixWorldAutoUpdate = true;
    // Kenar yumuşatmalı geçici hedefe çizilir, sonuç yalın dokuya kopyalanır: örnekli tampon bellekte kalmaz
    const gc = new THREE.WebGLRenderTarget(W, H, { samples: 4 }), kp = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: gc.texture } }, vertexShader: "void main(){ gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: "uniform sampler2D t; void main(){ gl_FragColor=texelFetch(t,ivec2(gl_FragCoord.xy),0); }", depthTest: false, depthWrite: false, blending: THREE.NoBlending })); at.push(gc, kp.material);
    this.pis.forEach((h, i) => { uk.value = i; g.setRenderTarget(gc); g.setClearColor(i ? new THREE.Color().setRGB(0.5, 0.75, 0.9, THREE.LinearSRGBColorSpace) : new THREE.Color().setRGB(0.36, 0.43, 0.22, THREE.LinearSRGBColorSpace), 0); g.clear(); g.render(S, K); g.setRenderTarget(h); kp.render(g); });
    g.setRenderTarget(h0); g.setClearColor(c0, a0); g.toneMapping = tm; g.shadowMap.needsUpdate = su; for (const q of at) q.dispose(); this.kart.map = this.kartG.map = this.pis[0].texture; this.pn.value = this.pis[1].texture;
  }
  /** Ağaç listesi: [x, y, ölçek, tür]; yer(x, y): yükseklik */
  kur(L, s, K) {
    this.K = K; const n = L.length, r = zar(77), v = (this.v = { n, p: new Float32Array(n * 4), c: new Float32Array(n * 4), m: new Float32Array(n * 2), sp: new Uint8Array(n) }), tur = [...new Set(L.map((q) => q[3]))]; this.tur = tur; this.resimle(tur);
    L.forEach(([x, y, b, t], i) => {
      const cali = t === "cali" || t === "geven", h = q(x, y), T = TON[t], g = 0.5 + 0.5 * Math.sin(x / 37 + 2 * Math.sin(y / 53)), k = (0.74 + 0.34 * r() + 0.14 * g) * (cali ? 0.95 : 1), w = (r() - 0.45) * 0.2 + (g - 0.5) * 0.1;
      v.p.set([x, h - (cali ? 0.05 : 0.12 * b), -y, b], i * 4); v.sp[i] = SIRA.indexOf(t); v.c.set([k * T[0] * (1 + w), k * T[1], k * T[2] * (1 - Math.abs(w)), v.sp[i] + (r() < 0.5 ? 0.5 : 0)], i * 4); v.m[i * 2] = r() * 6.283; v.m[i * 2 + 1] = 0.88 + 0.26 * fr(x * 3.7 - y * 1.3);
    });
    function q(x, y) { return Math.max(Math.abs(x), Math.abs(y)) < 470 ? s.h(x, y) : s.ham(x, y) - 0.4; } function fr(a) { return a - Math.floor(a); }
    // Uzak kartlar: tek çizim
    const G = new THREE.InstancedBufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); G.setIndex([0, 1, 2, 0, 2, 3]);
    this.iY = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.iR = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); G.setAttribute("iY", this.iY); G.setAttribute("iR", this.iR); G.instanceCount = 0;
    const M = (this.kartM = new THREE.Mesh(G, this.kart)); M.customDepthMaterial = this.kartG; M.castShadow = M.receiveShadow = true; M.frustumCulled = false; M.renderOrder = 2; K.add(M); // çizim sırası: yapılar, ağaçlar, en son zemin; örtülen yer boşuna boyanmaz
    // Yakın ve orta: tür başına örneklenen ağ; sayıları kameraya göre değişir
    this.ag = {}; const say = {}; for (const q of L) say[q[3]] = (say[q[3]] || 0) + 1;
    for (const t of tur) for (const d of [0, 1]) { const N = Math.min(say[t], d ? this.N1 : Math.ceil(this.N0 * 0.7)); if (!N) continue; const cs = d ? 1 : t === "cali" || t === "geven" || this.o.cep ? 1 : 2; for (let c = 0; c < cs; c++) { const g = this.geo(t, c, d ? 2 : this.o.cep ? 1 : 0), q = g.map((h, i) => { const m = new THREE.InstancedMesh(h, g.length > 1 && !i ? this.o.kabuk : this.yap, N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = 1; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (g.length < 2 || i) { m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); } m.count = Math.min(1, N); m.setMatrixAt(0, new THREE.Matrix4().makeTranslation(0, -500, 0)); K.add(m); return m; }); this.ag[t + d + c] = { q, N, n: 0 }; } }
    this.son = null; this.sec = []; this.guncelle(new THREE.Vector3(s.merkez[0], s.kh + 10, -s.merkez[1]), true);
  }
  /** Kamera yer değiştirince ağaçların ayrıntı düzeyini yeniden dağıt */
  guncelle(k, zorla) {
    if (this.o.kip === "yuru" || this.o.kip === "ziyaret") this.uYak.value.set(0.12, 0.8); else this.uYak.value.set(2, 12);
    const { v } = this; if (!v || !this.kartM) return; const A = k.y - (this.o.sehir?.kh ?? k.y); if (!zorla && this.son && this.son.distanceToSquared(k) < Math.max(25, A * A * 0.02)) return; (this.son ||= new THREE.Vector3()).copy(k);
    const { p, c, m, sp } = v, aday = this.sec, D2 = this.D1 ** 2; aday.length = 0; for (let i = 0; i < v.n; i++) { const a = p[i * 4] - k.x, b = p[i * 4 + 1] - k.y, d = p[i * 4 + 2] - k.z, q = a * a + b * b + d * d; if (q < D2) aday.push([sp[i] > 11 ? q * (this.o.cep ? 9 : 2.2) : q, i]); } aday.sort((a, b) => a[0] - b[0]);
    for (const a in this.ag) this.ag[a].n = 0; const O = (this.O ||= new THREE.Object3D()), al = (this.al ||= new Uint8Array(0)).length === v.n ? this.al.fill(0) : (this.al = new Uint8Array(v.n)); let n0 = 0, n1 = 0;
    for (const [q, i] of aday) {
      const t = SIRA[sp[i]]; let a = null; if (n0 < this.N0 && q < this.D0 ** 2) { a = this.ag[t + "0" + (m[i * 2] > 3.14 ? 1 : 0)] || this.ag[t + "00"]; if (a && a.n < a.N) n0++; else a = null; } if (!a && n1 < this.N1) { a = this.ag[t + "10"]; if (a && a.n < a.N) n1++; else a = null; } if (!a) continue;
      al[i] = 1; const b = p[i * 4 + 3]; O.position.set(p[i * 4], p[i * 4 + 1], p[i * 4 + 2]); O.rotation.set(0, m[i * 2], 0); O.scale.set(b, b * m[i * 2 + 1], b); O.updateMatrix(); for (const g of a.q) { g.setMatrixAt(a.n, O.matrix); g.instanceColor?.setXYZ(a.n, c[i * 4], c[i * 4 + 1], c[i * 4 + 2]); } a.n++;
    }
    for (const a in this.ag) { const g = this.ag[a]; for (const q of g.q) { q.visible = g.n > 0; q.count = g.n; q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true; } }
    let n = 0; const Y = this.iY.array, R = this.iR.array; for (let i = 0; i < v.n; i++) if (!al[i]) { for (let j = 0; j < 4; j++) { Y[n * 4 + j] = p[i * 4 + j]; R[n * 4 + j] = c[i * 4 + j]; } n++; } this.iY.needsUpdate = this.iR.needsUpdate = true; this.kartM.geometry.instanceCount = n; this.kartM.visible = n > 0;
  }
  zaman(yon, gece) { this.uGun.value.copy(yon); this.uGec.value = 1 - gece * 0.75; }
  birak() { this.v = this.kartM = this.K = null; this.ag = {}; this.sec = []; }
  tut() { return Object.values(this.G).flat(); }
}
