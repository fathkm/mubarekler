// Türbe sahnesi: ışık, gökyüzü, su, bitki örtüsü, kamera ve yürüyüş
import { tabelaMat } from "./sokak-esya.js";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Sehir, R } from "./sehir.js";
import { asilHazirla } from "./asil.js";
import { simgeKur } from "./simge.js";
export { asilHazirla };
import { fotoYukle, foto, fotoOlcu, hepsiniUnut, isle, zeminBilgi } from "./foto.js";
import { SahneGecisi } from "./golgeleme.js";
import { Insanlar } from "./insanlar.js";
import { Bitkiler } from "./bitki-tur.js";
import { ARAZI, araziBilgi, iklim, iklimAdi } from "./arazi.js";
import { cephe, cepheVar, hazirCepheler, dalga, ayrinti, doku, rasgele, tuval, derinligiAc, daralt } from "./dokular.js";

const C = (h) => new THREE.Color(h);
/** Çevre verisi inerken fotoğraf dokuları ve türbenin modeli de istenir; sahne kurulurken ikisi birbirini beklemez */
export const onYukle = (t, cep) => { if (cep) fotoOlcu(cep > 1 ? 256 : 512); return Promise.all([fotoYukle(), asilHazirla(t)]); };
/** Kart okunurken dokular yalnız tarayıcının önbelleğine iner: çözülmez, bellekte yer tutmaz */
export async function dokuIndir() { const k = new URL("../doku/", import.meta.url).href, b = await (await fetch(k + "bilgi.json")).json(); for (const ad of [...Object.keys(b).flatMap((a) => [a + "_r", a + "_n"]), "y_ot"]) await (await fetch(k + ad + ".webp", { priority: "low" })).blob(); }
// Dokuların ölçü bilgisi resimlerden çok önce gelir; modeller kurulurken yalnız o gerekir
const bilgiGelsin = async (y) => { let son = false; y.then(() => (son = true), () => (son = true)); while (!son) { try { zeminBilgi(); return; } catch { await new Promise((r) => setTimeout(r, 10)); } } };
// az: güneşin yönü (kuzeyden saat yönüne), el: yüksekliği
export const ZAMAN = {
  sabah: { ad: "Sabah", doy: 0.65, az: 98, el: 28.3, gok: 1, gokU: 0.5972, gunes: "#ffe4c0", guc: 5, tepe: "#5470a5", ufuk: "#c6d8e8", hale: "#ffd9a0", yer: "#a79d8a", ortam: 0.95, sis: 0.0007, gece: 0, poz: 0.8, bulut: "#fff4e4", parla: 0.08 },
  ogle: { ad: "Öğle", doy: 0.5, az: 205, el: 47.9, gok: 1, gokU: 0.595, ton: [1.12, 1.02, 0.92], gunes: "#fff2df", guc: 5.4, tepe: "#6f8fc0", ufuk: "#c1c9dc", hale: "#fff5da", yer: "#a8a08e", ortam: 0.85, sis: 0.00055, gece: 0, poz: 0.92, bulut: "#ffffff", parla: 0.06 },
  aksam: { ad: "Akşam", az: 262, el: 11, gok: 1, gokU: 0.5967, ton: [1.3, 1.02, 0.86], gunes: "#ffb673", guc: 5.8, tepe: "#6a8199", ufuk: "#c9bda6", hale: "#ff9d50", yer: "#8a7763", ortam: 0.9, sis: 0.0007, gece: 0.2, poz: 1.02, bulut: "#ffdcc0", parla: 0.14 },
  gece: { ad: "Gece", az: 150, el: 42, gunes: "#a9c3ff", guc: 0.62, tepe: "#071126", ufuk: "#26375a", hale: "#8ea8dc", yer: "#1a2030", ortam: 0.5, sis: 0.0006, gece: 1, poz: 1.15, bulut: "#31415f", parla: 0.5 }
};

const GOK = `
uniform vec3 uTepe,uUfuk,uHale,uYer,uBulut,uGunes; uniform float uGece,uT,uFoto,uU,uTavan; uniform vec3 uTon; uniform sampler2D uGok; varying vec3 vY;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vY); float y=d.y, g=max(dot(d,uGunes),0.);
  vec3 c=mix(uUfuk,uTepe,pow(clamp(y,0.,1.),.36));
  if(uFoto>.5){ // gerçek gökyüzü fotoğrafı; güneşi sahnenin güneşine döndürülür
    float a=atan(d.x,-d.z)-atan(uGunes.x,-uGunes.z), e=asin(clamp(y,0.,1.))/1.5708; vec3 q=pow(textureGrad(uGok,vec2(fract(uU+a/6.28318),.004+e*.99),vec2(.0002,0.),vec2(0.,.0008)).rgb,vec3(2.2)); c=min(q/(1.-min(q,vec3(.985))),vec3(uTavan))*uTon;
    vec3 yr=mix(uUfuk,uYer,.6)*.75; c=mix(c,mix(uUfuk,uTepe,.12),smoothstep(.07,-.012,y)*.96); c=mix(c,yr,smoothstep(-.3,-.6,y)); gl_FragColor=vec4(c,1.); return; } // ufuk çizgisi uzaktaki sisle aynı renge erir
  c+=uHale*(pow(g,7.)*.34*(1.-uGece)+pow(g,60.)*.45*(1.-.6*uGece))*smoothstep(-.12,.1,y);
  if(y>.012){
    vec2 p=d.xz/(y+.16)*1.25+uT*.0035; float b=fbm(p+fbm(p*1.7)*.55), k=smoothstep(.49,.83,b)*smoothstep(.01,.2,y);
    float isik=clamp(1.15-(fbm(p+uGunes.xz*.16)-.35)*1.3,.35,1.25);
    c=mix(c,uBulut*isik+uHale*pow(g,5.)*.4*(1.-uGece),k*.82);
    if(uGece>.7){ vec2 q=d.xz/(1.+y)*230.; float s=h(floor(q)); vec2 o=fract(q)-.5; c+=vec3(.85,.9,1.)*step(.985,s)*smoothstep(.22,0.,length(o))*(1.-k)*smoothstep(.05,.4,y)*(.5+fract(s*91.)*1.1); }
  }
  c+=uHale*smoothstep(.99945,.99985,g)*(uGece>.7?3.2:22.);
  c=mix(c,mix(uUfuk,uYer,.65),smoothstep(0.,-.18,y));
  gl_FragColor=vec4(c,1.);
}`;

// Yürüyen kişi bahçe duvarlarından geçemesin
function duvarda(s, x, z) { for (const p of s.duvarHat || []) for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], ex = b[0] - a[0], ey = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ey) / (ex * ex + ey * ey || 1))); if (Math.hypot(a[0] + ex * t - x, a[1] + ey * t - z) < 0.42) return true; } return false; }
// Kendi durakları yazılmamış türbede rehberli ziyaret: uzaktan bakış, yaklaşma, kabrin önü ve çevre
function genelZiyaret(s, b) {
  const t = s.t, m = s.merkez, u = b.u, [x0, y0, x1, y1] = t.id === "yahya-efendi" ? [m[0] + u[0] * 30, m[1] + u[1] * 30, m[0] + (u[0] * 0.7 - u[1] * 0.72) * 12, m[1] + (u[0] * 0.72 + u[1] * 0.7) * 12] : s.asil.yuru, L = Math.hypot(x1 - x0, y1 - y0) || 1, g = t.id === "eyup-sultan" || t.id === "yahya-efendi" ? 0 : Math.max(0, Math.min(0.2, (L - 4) / L)), kis = (a, n = 300) => { a = String(a || ""); if (a.length <= n) return a; const k = a.slice(0, n), i = k.lastIndexOf(". "); return i > 80 ? k.slice(0, i + 1) : k.replace(/\s\S*$/, "…"); };
  const hava = (a, d, e) => { const c = Math.cos(a), q = Math.sin(a); return [m[0] + (u[0] * c - u[1] * q) * d, m[1] + (u[0] * q + u[1] * c) * d, s.kh + Math.tan(e) * d]; }, yer = (k) => { const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k; return [x, y, Math.max(s.h(x, y), s.asil.icKat ?? -1e9) + 1.7]; }, hedef = [x1, y1, Math.max(yer(g)[2] + 0.2, s.kh + 1.9)], tepe = [...m, s.kh + (s.tepe - s.kh) * 0.35];
  return [
    { yol: [hava(0.25, b.d, b.e), hava(0, b.d * 0.8, b.e)], bak: tepe, ad: t.ad, yazi: kis(t.ozet) },
    { yol: [yer(0)], bak: [hedef[0], hedef[1], hedef[2] + 0.6], ad: "Türbenin önünde", yazi: kis(t.turbe?.[0] || t.adres) },
    { yol: [yer(g)], bak: hedef, ad: "Huzurda", yazi: kis(t.hayat?.[0] || t.ozet) },
    { yol: [yer(0), hava(0.06, b.d, b.e)], bak: tepe, ad: "Türbenin çevresi", yazi: kis(t.turbe?.[1] || t.hayat?.[1] || t.adres) }];
}
/* Dönüş yörüngesinin ölçümü: çember YN açıya bölünür; her açıdan YP×YP piksellik bir derinlik çizimi alınır */
const YN = 72, YP = 64, YA = (Math.PI * 2) / YN, DON = 0.42, KENDI = new Set(["eyup-sultan", "osman-bey"]); // KENDI: dönüşünü model dosyası yönetir
/* Kapalılık puanı; 1'in üstü kapalıdır. Türbenin önü (4'te 1; alem, direk, dal gibi yakın şeylerde 0,07), ekranın yakın bir yüzeyle dolması (0,3) ve kameraya değen yüzey (0,06) ayrı ayrı sayılır; her pikselin payı ayrı çizilir, ortalaması mipmap'in son düzeyidir; puan uS'yi aşmazsa sorgu pikseli çizilir */
const ESIK = [1, 1.25, 1.6, 2], YOR_OLC = `uniform highp sampler2D tD; uniform mat4 uK; uniform vec4 uB; uniform vec3 uM,uE,uC,uY; uniform float uH[8];
  void main(){ ivec2 P=ivec2(gl_FragCoord.xy); vec3 p=uK[3].xyz, c=(p-uM)*uE; float cc=dot(c,c), d=texelFetch(tD,P,0).r, uz=d>=1.?1e6:uB.z*uB.w/(uB.w-d*(uB.w-uB.z)); vec3 v=mat3(uK)*vec3(((vec2(P)+.5)/${YP}.*2.-1.)*uB.xy,-1.), w=v*uE, X=p+v*uz; vec4 k=vec4(0.);
    float A=dot(w,w), B=dot(w,c), F=B*B-A*(cc-1.); if(F>0.&&cc>1.&&uz<(-B-sqrt(F))/A-uC.x&&length(X.xz-uM.xz)>uC.y){ k.x=1.; if(uz<uC.z*.4) k.y=1.; }
    if(uz<1.3) k.w=1.; if(uz<uC.z*.45){ float t=clamp(dot(X.xz-p.xz,uY.xy)/uY.z,0.,6.99); int j=int(t); if(X.y>mix(uH[j],uH[j+1],t-float(j))+.8) k.z=1.; }
    gl_FragColor=k; }`, YOR_ES = `uniform sampler2D tO; uniform float uN,uS; void main(){ vec4 k=texelFetch(tO,ivec2(0),${Math.log2(YP)}); if(max(max(k.x/.25,k.y/.07)/max(uN,.0002),max(k.z/.3,k.w/.06))>uS) discard; gl_FragColor=vec4(1.); }`;
const sar = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
/** i'yi içeren açık yayın iki ucu (adım olarak); çember baştan başa açıksa "tam" */
function acikYay(k, esik, i) { const ac = (n) => k[((n % YN) + YN) % YN] <= esik; let a = i, b = i; while (b - i < YN && ac(b + 1)) b++; if (b - i >= YN - 1) return "tam"; while (ac(a - 1)) a--; return [a, b]; }

export class TurbeSahnesi {
  constructor(kap, { hafif = false, cep = 0, koptu } = {}) { // cep: 1 telefon, 2 telefonda bir kez çöktüyse en hafif düzen
    this.cep = cep; hafif ||= !!cep; if (cep) fotoOlcu(cep > 1 ? 256 : 512); derinligiAc(!hafif); this.kap = kap; this.hafif = hafif; // hafif: ekran kartı belleği yetmeyen cihazlar için küçük doku ve gölge
    const g = (this.g = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" }));
    if (!g.capabilities.isWebGL2) throw new Error("WebGL2 yok");
    g.debug.checkShaderErrors = false; g.shadowMap.enabled = true; g.shadowMap.type = THREE.PCFSoftShadowMap; g.shadowMap.autoUpdate = false; g.toneMapping = THREE.AgXToneMapping; kap.append(g.domElement); g.domElement.tabIndex = 0; g.domElement.addEventListener("webglcontextlost", () => { if (!this.bitti) koptu?.(); });
    this.s = new THREE.Scene(); this.k = new THREE.PerspectiveCamera(46, 1, 0.25, 6000); this.s.fog = new THREE.FogExp2(0xffffff, 0.0004);
    this.u = { uT: { value: 0 }, uGece: { value: 0 }, uYaprak: { value: 0 } }; this.oran = Math.min(devicePixelRatio || 1, cep === 1 ? 1.35 : hafif ? 1 : 1.5); this.saat = new THREE.Clock();
    this.gok(); this.isik(); this.islem(); this.denetim();
    this.boy = new ResizeObserver(() => this.boyut()); this.boy.observe(kap); this.boyut(); this.zaman("sabah");
  }
  gok() {
    const u = (this.gu = { uTepe: { value: C(0) }, uUfuk: { value: C(0) }, uHale: { value: C(0) }, uYer: { value: C(0) }, uBulut: { value: C(0) }, uGunes: { value: new THREE.Vector3(0, 1, 0) }, uGece: { value: 0 }, uFoto: { value: 0 }, uU: { value: 0 }, uTavan: { value: 40 }, uTon: { value: new THREE.Vector3(1, 1, 1) }, uGok: { value: null }, uT: this.u.uT });
    const m = (ek) => new THREE.ShaderMaterial({ uniforms: { ...u, ...ek }, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: "varying vec3 vY; void main(){ vY=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }", fragmentShader: GOK });
    this.gokK = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), m()); this.gokK.frustumCulled = false; this.gokK.renderOrder = -1; this.s.add(this.gokK);
    this.ortamS = new THREE.Scene(); const mo = m({ uTavan: { value: 7 }, uDoy: { value: 0 } }); this.ortamDoy = mo.uniforms.uDoy; // gölgedeki taş mavileşmesin: ortam ışığının rengi, gözün ve fotoğraf makinesinin yaptığı gibi dengelenir; görünen gök değişmez
    mo.fragmentShader = "uniform float uDoy;\n" + GOK.replace(/void\s+main\s*\(\s*\)/, "void gokBoya()") + "\nvoid main(){ gokBoya(); float dl = dot(gl_FragColor.rgb, vec3(.2126,.7152,.0722)); gl_FragColor.rgb = mix(gl_FragColor.rgb, dl * vec3(1.03,1.,.95), uDoy); }\n";
    mo.vertexShader = "varying vec3 vY; void main(){ vY=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"; this.ortamS.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), mo)); this.pm = new THREE.PMREMGenerator(this.g);
    { const h = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); this.g.setRenderTarget(h); this.g.compile(this.ortamS, this.k); this.g.setRenderTarget(null); h.dispose(); } // ortam ışığının gölgelendiricisi arkada derlenir, sırası gelince beklenmez
  }
  isik() {
    const g = (this.gun = new THREE.DirectionalLight(0xffffff, 3)); g.castShadow = true; g.shadow.mapSize.setScalar(this.cep > 1 ? 1024 : this.hafif ? 2048 : 4096); const c = g.shadow.camera; c.left = c.bottom = -190; c.right = c.top = 190; c.near = 10; c.far = 1100; g.shadow.bias = -0.00025; g.shadow.normalBias = 0.12; g.shadow.radius = 2.5; this.s.add(g, g.target);
    this.dolgu = new THREE.HemisphereLight(0xffffff, 0x887766, 0.35); this.s.add(this.dolgu);
  }
  islem() {
    const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.e = new EffectComposer(this.g, t); this.sg = new SahneGecisi(this.s, this.k); this.e.addPass(this.sg); this.parla = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.2, 0.55, 0.92); this.e.addPass(this.parla); this.e.addPass(new OutputPass());
  }
  boyut() { const w = this.kap.clientWidth, h = this.kap.clientHeight; if (!w || !h) return; this.k.aspect = w / h; this.k.fov = w < h * 0.9 ? 58 : 46; this.k.updateProjectionMatrix(); this.g.setPixelRatio(this.oran); this.g.setSize(w, h); this.e.setPixelRatio(this.oran); this.e.setSize(w, h); }

  /** Gökyüzü fotoğrafı (Poly Haven, CC0); yüklenene dek çizilen gök görünür */
  gokAl(ad) {
    const z = ZAMAN[ad]; if (!z.gok) return null; this.gokD ||= {}; const D = this.gokD; if (D[ad]) return D[ad].image ? D[ad] : null;
    const t = (D[ad] = new THREE.Texture()); t.wrapS = THREE.RepeatWrapping; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; const i = new Image(); i.onload = () => { t.image = i; t.needsUpdate = true; if (this.an === ad) this.zaman(ad); }; i.src = new URL(`../doku/gok_${ad}.webp`, import.meta.url).href; return null;
  }
  zaman(ad) {
    const z = ZAMAN[ad]; this.an = ad; this.zamanHaber?.(ad); const a = (z.az * Math.PI) / 180, e = (z.el * Math.PI) / 180, y = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); this.gunYon = y; this.bitkiler?.zaman(y, z.gece);
    const u = this.gu; u.uTepe.value.set(z.tepe); u.uUfuk.value.set(z.ufuk); u.uHale.value.set(z.hale); u.uYer.value.set(z.yer); u.uBulut.value.set(z.bulut); u.uGunes.value.copy(y); { const f = this.gokAl(ad); u.uFoto.value = f ? 1 : 0; u.uGok.value = f; u.uU.value = z.gokU || 0; u.uTon.value.set(...(z.ton || [1, 1, 1])); } u.uGece.value = z.gece; this.u.uGece.value = z.gece; this.u.uYaprak.value = (1 - z.gece) * 0.09;
    this.gun.color.set(z.gunes); this.gun.intensity = z.guc; this.dolgu.color.set(z.tepe).lerp(C(z.gece === 1 ? "#ffffff" : "#ffe9d2"), 0.72); this.dolgu.groundColor.set(z.yer); this.dolgu.intensity = z.gece === 1 ? 0.55 : 0.16; this.s.fog.color.set(z.ufuk).lerp(C(z.tepe), 0.12); this.s.fog.density = z.sis; this.pozH = z.poz; this.g.toneMappingExposure = z.poz * (this.icerde ? this.icPoz() : 1); this.parla.strength = z.parla; this.parla.threshold = z.gece > 0.7 ? 0.75 : 1;
    this.s.environmentIntensity = z.ortam; this.ortamDoy.value = z.doy || 0; const oa = ad + u.uFoto.value; if (this.ortamAc && this.ortamAd !== oa) { this.ortamAd = oa; this.ortam?.dispose(); this.ortam = this.pm.fromScene(this.ortamS, 0.02); this.s.environment = this.ortam.texture; } // kurulum bitmeden ve aynı gök için ikinci kez çekilmez
    for (const [q, m] of hazirCepheler()) { m.emissiveIntensity = q === "dukkan" ? z.gece * 1.5 : q === "cami" ? z.gece * 0.95 : z.gece * 0.85; m.envMapIntensity = 1; }
    if (this.mat) { this.mat.isikCam.emissiveIntensity = z.gece * 1.5; this.mat.fener.emissiveIntensity = 0.15 + z.gece * 5; this.mat.far.emissiveIntensity = z.gece * 5; this.mat.arkaFar.emissiveIntensity = 0.1 + z.gece * 3; for (const l of this.lambalar) l.intensity = z.gece * l.userData.g; }
    this.golge(); if (this.ic) { this.ic.zaman(z, y); if (this.kurulu && (!this.gir || !this.calisiyor)) this.icOrtam(); else this.icBekle = true; }
  }
  /** Türbe içinin yansıma haritası on iki kez sahne çizer; ilk kareyi bekletmesin diye sahne açıldıktan sonra alınır */
  icOrtam() {
    this.icBekle = false; if (!this.ic) return; const g = this.icAg.map((m) => m.visible), v = !this.icIlk; this.icIlk = false;
    // Gök fotoğrafı ilk kez iniyorsa harita iç yapı gizliyken, dışarının aydınlığıyla alınır: onaylanan iç görünümler böyle çekilmişti; ötekilerde iç yapının kendisi yansır
    for (const m of this.icAg) m.visible = v; this.g.shadowMap.needsUpdate = true; this.ic.yak(true); this.ic.ortam(); this.ic.yak(!!this.icerde); this.icAg.forEach((m, i) => (m.visible = g[i]));
  }
  golge() { this.bitkiler?.guncelle(this.k.position); const h = this.gh || new THREE.Vector3(), c = this.gun.shadow.camera, y = this.icerde ? 13 : this.kip === "yuru" || this.kip === "ziyaret" ? 75 : 190; if (c.right !== y) { c.left = c.bottom = -y; c.right = c.top = y; c.updateProjectionMatrix(); this.gun.shadow.normalBias = y < 20 ? 0.025 : y < 100 ? 0.06 : 0.12; this.gun.shadow.radius = y < 20 ? 3.5 : 2.5; } this.gun.target.position.copy(h); this.gun.position.copy(h).addScaledVector(this.gunYon, 520); this.gun.target.updateMatrixWorld(); this.g.shadowMap.needsUpdate = true; }

  /* ---- Sahneyi kur ---- */
  malzeme() {
    if (this.mat) return this.mat; const S = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, ...o });
    this.mat = { duz: S({}), demir: S({ roughness: 0.45, metalness: 0.7 }), altin: S({ color: "#e2a93b", metalness: 1, roughness: 0.24, emissive: "#5a3500", emissiveIntensity: 0.35 }), yesil: S({ color: "#4e8a4c", roughness: 1 }), cimen: S({ color: "#5f7d3a", roughness: 1 }), toprakK: S({ color: "#54422e", roughness: 1, side: THREE.DoubleSide }), yesilCam: S({ color: "#1f7a55", roughness: 0.18, metalness: 0.1, emissive: "#19c978", emissiveIntensity: 0.06 }), isikCam: S({ color: "#26343b", roughness: 0.16, metalness: 0.2, emissive: "#ffae52", emissiveIntensity: 0 }),
      fener: S({ color: "#fff2d8", emissive: "#ffb65a", vertexColors: false }), far: S({ color: "#fff", emissive: "#ffeccc", vertexColors: false }), arkaFar: S({ color: "#8c1410", emissive: "#ff2a12", vertexColors: false }), tabela: tabelaMat() };
    return this.mat;
  }
  async ac(t, veri, haber = () => {}) {
    this.kapat(); const no = (this.sira = (this.sira || 0) + 1), sure = (this.sure = []), ara = async (m) => { sure.push([m, performance.now() | 0]); haber(m); await new Promise((r) => setTimeout(r, 0)); return no === this.sira; };
    if (!(await ara("Dokular"))) return false; const foy = fotoYukle(); await Promise.all([asilHazirla(t), bilgiGelsin(foy)]); if (no !== this.sira) return false;
    const M = this.malzeme(), s = (this.sehir = new Sehir(veri, t, { cep: this.cep, hafif: this.hafif })), K = (this.kok = new THREE.Group()); this.lambalar = [];
    const vakit = (!this.vakitSecildi && s.asil?.vakit) || this.an; this.icIlk = !!ZAMAN[vakit].gok && !this.gokD?.[vakit]; this.gokAl(vakit);
    for (const m of s.kur()) if (!(await ara(m))) return false;
    await foy; if (no !== this.sira) return false;
    if (s.asil?.icMalzeme) { try { await document.fonts.load("700 64px Amiri", "\u0627"); } catch { /* yedek yazı tipi */ } } const IM = s.asil?.icMalzeme?.() || {}; this.icAg = [];
    for (const ad of [...Object.keys(s.y), "mermer"]) if (cepheVar(ad)) { cephe(ad); if (this.cep) daralt(this.cep > 1 ? 256 : 512); if (!(await ara("Dokular"))) return false; }
    for (const [ad, y] of Object.entries(s.y)) { if (!y.i.length) continue; const m = new THREE.Mesh(y.kur(), M[ad] || IM[ad] || (cepheVar(ad) ? cephe(ad) : (console.warn("malzeme yok: " + ad), M.duz))); m.castShadow = !/^(isikCam|yesilCam|camI|v[MKY]|sacakCam|icKristal|icAlev|icKure)/.test(ad); m.receiveShadow = true; if (ad.startsWith("ic")) this.icAg.push(m); K.add(m); } s.y = {};
    if (!(await ara("Zemin"))) return false; this.zeminKur(s, K); if (!(await ara("Ağaçlar"))) return false;
    const b = s.bakisBul(), d = ((s.cimenSay = this.cep > 1 ? 1500 : this.cep ? 4500 : this.hafif ? 9000 : 15000), (this.dag = s.serpistir([b.u[0], b.u[1], b.d]))); this.bitki(s, K, d); if (!(await ara("Sokak"))) return false; this.sokak(s, K, d);
    this.levhaKur(s, K); this.ic = null; if (s.asil?.icCanli) { if (!(await ara("Türbenin içi"))) return false; const n = K.children.length; this.ic = s.asil.icCanli(K, this, mergeGeometries); this.icAg.push(...K.children.slice(n).filter((q) => !q.isLight)); }
    if (s.simge.length) { await simgeKur(THREE, s, K, this); if (no !== this.sira) return false; }
    this.s.add(K); const kucult = () => daralt(this.cep > 1 ? 256 : this.cep ? 512 : Infinity); if (!(await ara("Işık"))) return false; this.gh = new THREE.Vector3(s.merkez[0], s.kh, -s.merkez[1]); this.ortamAc = true; this.zaman(vakit); { // gölgelendiricileri sahnenin çizileceği hedefe göre ve koşut derle
      if (!(await ara("Işık"))) return false; const cizilen = [], bekle = []; this.s.traverse((n) => { if (n.isMesh || n.isPoints || n.isLine || n.isSprite) cizilen.push(n); });
      while (cizilen.length) { const bas = performance.now(); while (cizilen.length && performance.now() - bas < 40) { const p = cizilen.splice(0, 6), h = this.g.getRenderTarget(); this.g.setRenderTarget(this.sg.h); bekle.push(this.g.compileAsync({ traverse: (f) => p.forEach(f), traverseVisible() {} }, this.k, this.s)); this.g.setRenderTarget(h); } if (!(await ara("Işık"))) return false; }
      const d = Promise.all(bekle);
      // Derleme arkada sürerken zemin resimleri çizilir, dokular karta azar azar gönderilir
      const zemin = []; for (const ciz of this.zeminIs.splice(0)) { zemin.push(ciz()); if (!(await ara("Işık"))) return false; } await Promise.race([d, new Promise((r) => setTimeout(r, 10000))]); if (no !== this.sira) return false; // kart derlemeyle uğraşırken doku göndermek sayfayı kilitliyor
      for (const t of zemin) { this.g.initTexture(t); this.g.getContext().flush(); if (!(await ara("Işık"))) return false; } kucult();
      const D = new Set(); K.traverse((n) => { for (const m of n.material ? [n.material].flat() : []) for (const q of [m, this.g.properties.get(m).uniforms || {}]) for (const k in q) { const t = q[k]?.isTexture ? q[k] : q[k]?.value; if (t?.isTexture && t.version && !t.isRenderTargetTexture && t.image) D.add(t); } }); let b = performance.now();
      for (const t of D) { this.g.initTexture(t); if (performance.now() - b > 14) { this.g.getContext().flush(); await new Promise((r) => setTimeout(r, 0)); if (no !== this.sira) return false; b = performance.now(); } }
      // Köşe noktalarını ve dokuları karta azar azar gönder; tek karede yüklemek zayıf kartlarda bağlantıyı koparıyor
      const ag = []; K.traverse((n) => { if (n.isMesh && n.visible) ag.push(n); }); for (const n of ag) n.visible = false; const kucuk = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType }), gl = this.g.getContext(); let yuk = 0, grup = [];
      const gonder = async () => { for (const n of grup) { n.visible = true; n._k = n.frustumCulled; n.frustumCulled = false; } this.g.setRenderTarget(kucuk); this.g.render(this.s, this.k); this.g.setRenderTarget(null); gl.flush(); for (const n of grup) { n.visible = false; n.frustumCulled = n._k; } grup = []; yuk = 0; return ara("Işık"); };
      let tamam = true; for (const n of ag) { grup.push(n); yuk += (n.geometry.attributes.position?.count || 0) + 2e4; if (yuk > 2.5e5 && !(tamam = await gonder())) break; } if (tamam && grup.length) tamam = await gonder(); for (const n of ag) n.visible = true; kucuk.dispose(); if (!tamam) return false; }
    this.kurulu = true; if (this.an !== vakit) this.zaman(this.an); this.golge(); this.ic?.yak(false);
    this.bakis = b; if (s.asil && !s.asil.ziyaret) s.asil.ziyaret = () => genelZiyaret(s, b); this.ziyaretVar = !!s.asil?.ziyaret; this.ziyaretHaber?.(null); this.canlandir(this.u.uT.value, 0); this.giris(b); this.basla(); if (this.cep < 2) this.insanKur(s, K, no); return true;
  }
  /** Ziyaretçiler sahne açıldıktan sonra gelir; yüklenemezse türbe insansız gezilir */
  async insanKur(s, K, no) {
    try {
      const i = new Insanlar(this); const d = this.dag, yakin = (q) => Math.hypot(q[0] - s.merkez[0], q[1] - s.merkez[1]) < 75;
      await i.kur(s, [...["cinar", "servi", "cam"].flatMap((a) => d.agac[a] || []).filter(yakin).map((q) => [q[0], q[1], 0.75]), ...[...(s.asil?.agac || []), ...(s.ekAgac || [])].map((a) => [a[1], a[2], 0.95]), ...d.lamba.filter(yakin).map((q) => [q[0], q[1], 0.4]), ...d.araba.filter(yakin).flatMap((q) => [-1.4, 0, 1.4].map((k) => [q[0] + Math.cos(q[2]) * k, q[1] + Math.sin(q[2]) * k, 1.25]))]); if (no !== this.sira) return;
      if (this.cep) i.g.traverse((n) => { const t = n.material?.map, r = t?.image; if (!r?.width || Math.max(r.width, r.height) <= 512) return; const k = 512 / Math.max(r.width, r.height), [c, x] = tuval(Math.round(r.width * k), Math.round(r.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(r, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; }); // telefonda kişi başı 16 MB yerine 4 MB
      const h = this.g.getRenderTarget(); this.g.setRenderTarget(this.sg.h); const der = this.g.compileAsync(i.g, this.k, this.s); this.g.setRenderTarget(h); await Promise.race([der, new Promise((r) => setTimeout(r, 8000))]); if (no !== this.sira) return;
      if (this.icBekle) this.icOrtam(); K.add(i.g); this.insan = i; this.golge();
    } catch (e) { console.warn("Ziyaretçiler yüklenemedi", e); }
  }
  levhaKur(s, K) {
    for (const l of s.levhalar) {
      const [c, x] = tuval(512, Math.max(48, Math.round((512 * l.boy) / l.en))), W = c.width, H = c.height; x.fillStyle = l.zemin; x.fillRect(0, 0, W, H); x.strokeStyle = x.fillStyle = l.murekkep;
      if (l.yazi) { const kel = l.yazi.split(" "), sat = H / W > 0.42 && kel.length > 1 ? (kel.length > 3 ? [kel.slice(0, 2).join(" "), kel.slice(2).join(" ")] : [kel[0], kel.slice(1).join(" ")]) : [l.yazi]; let b = (H / sat.length) * 0.62; const y = () => (x.font = `700 ${b}px Alegreya, Georgia, serif`); y(); while (Math.max(...sat.map((q) => x.measureText(q).width)) > W * 0.88) { b *= 0.94; y(); } x.textAlign = "center"; x.textBaseline = "middle"; sat.forEach((q, i) => x.fillText(q, W / 2, (H * (i + 0.53)) / sat.length)); }
      else { x.lineWidth = 9; x.strokeRect(14, 14, W - 28, H - 28); for (let i = 0; i < 7; i++) { x.beginPath(); x.arc((W * (i + 1)) / 8, H / 2, W * 0.045, 0, 5); x.stroke(); } }
      const t = doku(c, { tekrar: false }); this.atik.push(t); const m = new THREE.Mesh(new THREE.PlaneGeometry(l.en, l.boy), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 })); m.position.set(l.m[0] + l.n[0] * 0.04, l.y + l.boy / 2, -(l.m[1] + l.n[1] * 0.04)); m.rotation.y = Math.atan2(l.n[0], -l.n[1]); m.receiveShadow = true; K.add(m);
    }
    const f = s.asil?.cicek; if (f) { const r = rasgele(31), L = [], x = f.p.map((q) => q[0]), y = f.p.map((q) => q[1]), ic = (a, b) => { let c = false; for (let i = 0, j = f.p.length - 1; i < f.p.length; j = i++) if (f.p[i][1] > b !== f.p[j][1] > b && a < ((f.p[j][0] - f.p[i][0]) * (b - f.p[i][1])) / (f.p[j][1] - f.p[i][1]) + f.p[i][0]) c = !c; return c; }; for (let i = 0; i < 9000 && L.length < f.n; i++) { const a = Math.min(...x) + r() * (Math.max(...x) - Math.min(...x)), b = Math.min(...y) + r() * (Math.max(...y) - Math.min(...y)); if (ic(a, b)) L.push([a, b, r()]); }
      const O = new THREE.Object3D(), F = new THREE.Color(), g = new THREE.IcosahedronGeometry(1, 0), kur = (boy, y, renk) => { const q = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.9 }), L.length); L.forEach(([a, b, z], i) => { O.position.set(a, (f.y ? s.h(...s.merkez) + f.y : s.h(a, b)) + y * (0.7 + z * 0.6), -b); O.rotation.set(z * 5, z * 9, 0); O.scale.set(boy, boy * 0.75, boy); O.updateMatrix(); q.setMatrixAt(i, O.matrix); q.setColorAt(i, F.set(renk(z))); }); q.receiveShadow = true; K.add(q); };
      kur(0.17, 0.04, (z) => ["#3f6a2c", "#54793a", "#2f5626"][(z * 3) | 0]); kur(0.075, 0.24, (z) => f.renk[(z * f.renk.length) | 0]); }
  }
  /** Toprağın gerçek rengi: Sentinel-2 uydu görüntüsü (EOX, CC BY 4.0). Gelmezse çizilen zemin kalır. */
  uyduAl([lon, lat], yari, v) {
    const z = this.hafif ? 13 : 14, N = 2 ** z, c = Math.cos((lat * Math.PI) / 180), mp = (40075016.686 * c) / N, X = ((lon + 180) / 360) * N, Y = ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / c) / Math.PI) / 2) * N, k = yari / mp, n = 1024, e = n / (2 * k);
    const [cv, x] = tuval(n), t = doku(cv, { tekrar: false, canli: true }); t.flipY = false; const L = [];
    for (let j = Math.floor(Y - k); j <= Math.floor(Y + k); j++) for (let i = Math.floor(X - k); i <= Math.floor(X + k); i++) L.push(new Promise((ok, ol) => { const g = new Image(); g.crossOrigin = "anonymous"; g.onload = () => { x.drawImage(g, (i - X + k) * e, (j - Y + k) * e, e + 0.6, e + 0.6); ok(); }; g.onerror = ol; g.src = `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z}/${j}/${i}.jpg`; }));
    Promise.all(L).then(() => { t.needsUpdate = true; v.value = 1; }, () => {}); return t;
  }
  zeminKur(s, K) {
    const { yari } = s.v.arazi, ma = Math.min(this.g.capabilities.maxTextureSize, this.cep > 1 ? 1024 : this.hafif ? 2048 : 4096), mb = ma / 2, m = s.merkez, Y = 90, is = (this.zeminIs = []);
    // Büyük zemin resimleri burada çizilmez: gölgelendiriciler arkada derlenirken sırayla çizilir, karta gider ve tuvali hemen boşaltılır
    const T = (ciz, o) => { const c = typeof ciz !== "function", t = doku(c ? ciz : tuval(1)[0], { tekrar: false, tam: true, canli: !c, ...o }); t.flipY = false; if (!c) is.push(() => { const r = (t.image = ciz()); t.needsUpdate = true; t.onUpdate = () => { t.onUpdate = null; r.width = r.height = 1; }; return t; }); return t; };
    const uy = T(() => s.zemin(ma, R, 0, 0), { aniso: 16 }), ui = T(() => s.zemin(ma, Y, m[0], m[1]), { aniso: 16 }), uz = T(() => s.zemin(mb, yari)), us = T(() => s.suMaskesi(mb), { renk: false }), ay = (this.ayr ||= ayrinti()); const cy = T(() => s.zemin(mb, R, 0, 0, true), { renk: false }), ci = T(() => s.zemin(mb, Y, m[0], m[1], true), { renk: false }), zb = zeminBilgi(); this.atik = [uy, ui, uz, us, cy, ci];
    const [lc, lx] = tuval(1024); lx.fillStyle = "#000"; lx.fillRect(0, 0, 1024, 1024); this.lambaCiz = (L) => { lx.globalCompositeOperation = "lighter"; for (const [x, y, q = 11, r = "255,170,86"] of L) { const X = ((x + R) / (2 * R)) * 1024, Z = ((R - y) / (2 * R)) * 1024, k = (q / (2 * R)) * 1024, g = lx.createRadialGradient(X, Z, 0, X, Z, k); g.addColorStop(0, `rgba(${r},.6)`); g.addColorStop(0.4, `rgba(${r},.2)`); g.addColorStop(1, `rgba(${r},0)`); lx.fillStyle = g; lx.fillRect(X - k, Z - k, 2 * k, 2 * k); } ul.needsUpdate = true; }; const ul = T(lc, { canli: true }); this.atik.push(ul);
    const uv = { value: 0 }, ud = { value: this.uyduAl(s.t.konum, yari, uv) }; this.atik.push(ud.value);
    const ab = araziBilgi(s.t.il), ym = s.asil?.yama, mat = (yakin, yama) => { const q = new THREE.MeshStandardMaterial({ roughness: 0.94 }); q.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, ab, { uYakin: { value: uy }, uIc: { value: ui }, uUzak: { value: uz }, uSu: { value: us }, uAy: { value: ay }, uLamba: { value: ul }, uCy: { value: cy }, uCi: { value: ci }, uZr: { value: foto("zr") }, uZn: { value: foto("zn") }, uZo: { value: zb.map((b) => new THREE.Vector4(1 / b.o[0], 1 / b.o[1], 1 / b.o[2], 1 / b.m)) }, uUydu: ud, uUV: uv, uGece: this.u.uGece, uDoga: { value: s.t.kirsal || s.t.id === "hz-yusa" ? 1 : 0.8 }, uM: { value: new THREE.Vector2(m[0], -m[1]) } });
      h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vD,vN;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvD=position; vN=normal;");
      h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vD,vN; uniform sampler2D uYakin,uIc,uUzak,uSu,uAy,uLamba,uUydu; uniform float uUV; uniform sampler2D uCy,uCi; uniform mediump sampler2DArray uZr,uZn; uniform vec4 uZo[6]; uniform float uGece,uDoga; uniform vec2 uM; vec3 zN; float zP;\nvoid kat(int i,float w,inout vec3 c,inout vec3 n){ if(w<.02) return; vec2 q=vD.xz*uZo[i].w; vec3 a=texture(uZr,vec3(q,float(i))).rgb*uZo[i].rgb,b=texture(uZr,vec3(q.yx*.171+.3,float(i))).rgb*uZo[i].rgb; c+=w*a*mix(1.,dot(b,vec3(.333)),.5); n+=w*texture(uZn,vec3(q,float(i))).rgb; }")
        .replace("void main() {", (this.hafif ? "" : "#define AR_GOLGE\n") + ARAZI + "void main() {")
        .replace("#include <map_fragment>", `
          vec3 su=texture2D(uSu,(vD.xz+${yari}.)/${2 * yari}.).rgb; if(su.r>.5) discard; float fw=length(fwidth(vD.xz))*.6;
          ${yakin ? "" : `if(max(abs(vD.x),abs(vD.z))<${R - 2}.) discard;`}
          ${yakin && ym && !yama ? `if(max(abs(vD.x-(${ym.m[0].toFixed(2)})),abs(vD.z-(${(-ym.m[1]).toFixed(2)})))<${(ym.y - 0.3).toFixed(2)}) discard;` : ""}
          vec3 zr=${yakin ? `texture2D(uYakin,(vD.xz+${R}.)/${2 * R}.).rgb` : `texture2D(uUzak,(vD.xz+${yari}.)/${2 * yari}.).rgb`};
          ${yakin ? `vec2 ic=(vD.xz-uM+${Y}.)/${2 * Y}.; float kn=smoothstep(${Y}.,${Y - 12}.,max(abs(vD.x-uM.x),abs(vD.z-uM.y))); if(kn>0.) zr=mix(zr,texture2D(uIc,clamp(ic,0.,1.)).rgb,kn);` : ""}
          ${yakin ? "" : `{ vec3 uy=uydu(texture2D(uUydu,(vD.xz+${yari}.)/${2 * yari}.).rgb);  zr=mix(zr,uy,.82*uUV); }`}
          float a1=texture2D(uAy,vD.xz*.41).r,a2=texture2D(uAy,vD.xz*.037+.3).r,a3=texture2D(uAy,vD.xz*.0061).r;
          zr*=(.92+a1*.16)*(.88+a2*.24)*(.86+a3*.28); zN=vec3(.5,.5,.9);
          ${yakin ? `vec3 cn=texture2D(uCy,(vD.xz+${R}.)/${2 * R}.).rgb; if(kn>0.) cn=mix(cn,texture2D(uCi,clamp(ic,0.,1.)).rgb,kn);
          float tp=min(cn.r,cn.g), as=min(cn.g,cn.b), yk=1.-smoothstep(120.,420.,length(vViewPosition)); vec3 c1=vec3(0.),n1=vec3(0.); float w1=cn.r-tp,w2=max(cn.g-tp-as,0.),w3=cn.b-as,w0=max(0.,1.-w1-w2-w3-tp-as); ${s.t.y ? "{ float tg=tp*(.5+.5*smoothstep(.42,.6,a2)); w3+=tg; tp-=tg; zr=mix(zr,zr*vec3(.86,1.,.7),tg*yk); }" : ""}
          { vec3 uy=uydu(textureLod(uUydu,(vD.xz+${yari}.)/${2 * yari}.,1.6).rgb);  zr=mix(zr,uy*(.92+a1*.16)*(.86+a3*.28),(.72*(1.-.6*yk)*min(1.,w3+tp)+.2*w0)*uUV); }
          kat(0,w0,c1,n1); kat(1,w1,c1,n1); kat(2,w2,c1,n1); kat(3,w3,c1,n1); kat(4,tp,c1,n1); kat(5,as,c1,n1); zr*=mix(vec3(1.),c1,.35+.6*yk); zN=mix(zN,n1,yk);
          { float dw=uDoga*smoothstep(${(s.yari + 5).toFixed(1)},${(s.yari + 20).toFixed(1)},length(vD.xz-uM))*clamp(w3*(1.-.6*su.b)+tp+w0*(1.-su.b)*1.2,0.,1.); if(dw>.01){ float ot,ta; vec3 uy=uydu(textureLod(uUydu,(vD.xz+${yari}.)/${2 * yari}.,0.).rgb), zy=arYakin(vD.xz,normalize(vN),uy,uUV,su.b,yk,ot,ta); zy*=mix(1.,clamp(dot(c1,vec3(.333)),.45,1.6),.55*yk); zr=mix(zr,zy,dw); } }
          float aw=smoothstep(110.,215.,length(vD.xz-uM))*clamp(w3+tp+(w0*1.8+w2*.9*smoothstep(.1,.26,length(vN.xz)/max(vN.y,.2)))*(1.-su.b),0.,1.);` : "float aw=1.;"}
          if(aw>.01){ vec3 G=vec3(0.,1.,0.);
            #if NUM_DIR_LIGHTS>0
            G=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
            #endif
            vec3 uy=uydu(textureLod(uUydu,(vD.xz+${yari}.)/${2 * yari}.,0.).rgb); 
            vec3 az=zr; vec2 eg; arazi(vD.xz,vD.y,normalize(vN),normalize(cameraPosition-vD),G,uy,uUV,su,fw,az,eg); zr=mix(zr,az,aw); zN=mix(zN,vec3(.5+eg/2.3,.9),aw); }
          diffuseColor.rgb=zr;`)
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor=clamp(roughness*mix(1.,zN.b/.85,.7),.3,1.);")
        .replace("#include <normal_fragment_maps>", "{ vec2 b=(zN.rg*2.-1.)*1.15; vec3 nd=inverseTransformDirection(normal,viewMatrix); nd=normalize(nd+vec3(b.x,0.,b.y)); normal=normalize((viewMatrix*vec4(nd,0.)).xyz); }")
        .replace("#include <emissivemap_fragment>", yakin ? `totalEmissiveRadiance+=texture2D(uLamba,(vD.xz+${R}.)/${2 * R}.).rgb*diffuseColor.rgb*uGece*2.1;` : "");
    }; q.customProgramCacheKey = () => "zemin" + (s.t.y ? "k" : "") + yakin + yari + (yama ? "y" : "") + (ym ? ym.m.join() + ym.y : ""); return q; };
    const ag = (y, n, f) => { const g = new THREE.PlaneGeometry(2 * y, 2 * y, n, n); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, f(p.getX(i), -p.getZ(i))); g.computeVertexNormals(); return g; };
    const y = new THREE.Mesh(ag(R, 240, (a, b) => s.h(a, b)), mat(true)), u = new THREE.Mesh(ag(yari, 260, (a, b) => s.ham(a, b)), mat(false)); y.receiveShadow = u.receiveShadow = true; y.castShadow = true; y.renderOrder = u.renderOrder = 3; K.add(y, u);
    if (ym) { const n = Math.round(ym.y * 5), g = new THREE.PlaneGeometry(2 * ym.y, 2 * ym.y, n, n); g.rotateX(-Math.PI / 2); const p = g.attributes.position; // ince zemin kenara doğru kaba zeminin üçgenlerine oturur, yamaçta arada yarık kalmaz
      const kb = y.geometry.attributes.position, hc = (2 * R) / 240, kaba = (X, Z) => { const a = Math.min(239.999, Math.max(0, (X + R) / hc)), b = Math.min(239.999, Math.max(0, (Z + R) / hc)), i = a | 0, j = b | 0, fx = a - i, fz = b - j, q = (m, n) => kb.getY((j + n) * 241 + i + m); return fx + fz <= 1 ? q(0, 0) + fx * (q(1, 0) - q(0, 0)) + fz * (q(0, 1) - q(0, 0)) : q(1, 1) + (1 - fx) * (q(0, 1) - q(1, 1)) + (1 - fz) * (q(1, 0) - q(1, 1)); };
      for (let i = 0; i < p.count; i++) { const ke = ym.y - Math.max(Math.abs(p.getX(i)), Math.abs(p.getZ(i))), X = p.getX(i) + ym.m[0], Z = p.getZ(i) - ym.m[1], h = s.h(X, -Z), t = Math.min(1, Math.max(0, ke / 2.5)), k = t * t * (3 - 2 * t); p.setXYZ(i, X, k < 1 ? kaba(X, Z) * (1 - k) + h * k : h, Z); } g.computeVertexNormals(); const m = new THREE.Mesh(g, mat(true, true)); m.receiveShadow = true; m.renderOrder = 3; K.add(m); }
    const w = new THREE.MeshStandardMaterial({ color: "#11424d", roughness: 0.1, metalness: 0.05 }); w.onBeforeCompile = (h) => { h.uniforms.uDalga = { value: (this.dl ||= dalga()) }; h.uniforms.uT = this.u.uT;
      h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vD;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvD=(modelMatrix*vec4(position,1.)).xyz;");
      h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vD; uniform sampler2D uDalga; uniform float uT;").replace("#include <normal_fragment_maps>", `
        float uz=length(vViewPosition), kk=mix(.34,.1,smoothstep(60.,1400.,uz)); vec2 q=vD.xz;
        vec2 n1=texture2D(uDalga,q*.052+vec2(uT*.016,uT*.009)).xy+texture2D(uDalga,q*.021-vec2(uT*.008,uT*.012)).xy+texture2D(uDalga,q*.0047+vec2(uT*.002,0.)).xy-1.5;
        normal=normalize((viewMatrix*vec4(n1.x*kk,1.,n1.y*kk,0.)).xyz);`); }; w.customProgramCacheKey = () => "su";
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2), w); sm.position.y = 0.25; K.add(sm);
  }
  bitki(s, K, d) {
    const r = rasgele(4); if (!this.kabuk) { const q = (ad) => { const t = foto(ad).clone(); t.repeat.set(1.4, 3); t.needsUpdate = true; return t; }; this.kabuk = new THREE.MeshStandardMaterial({ map: q("kabuk_r"), normalMap: q("kabuk_n"), color: "#c9bfb2", roughness: 1 }); }
    const O = (this.yerO = new THREE.Object3D()), F = new THREE.Color(); // kur() bu nesnenin konumunu yazar; sokak() da aynısını kullanmalı
    const kur = (g, m, L, f, golge = true) => { if (!L.length) return; const q = new THREE.InstancedMesh(g, m, L.length); L.forEach((a, i) => { O.rotation.set(0, 0, 0); O.scale.setScalar(1); f(a, i, q); O.updateMatrix(); q.setMatrixAt(i, O.matrix); }); q.castShadow = golge; q.receiveShadow = true; q.computeBoundingSphere(); K.add(q); return q; }; this.ornek = kur;
    // Türü yazılı olmayan (elle dizilmiş) ağaç kendi adıyla çizilir; çınarların beşte ikisi ıhlamurdur
    const L = [], kaya = [], B = (this.bitkiler ||= new Bitkiler(this)), IK = iklim(s.t.il), kr = 1 - IK.bit[2]; for (const a of ["cinar", "servi", "cam"]) (d.agac[a] || []).forEach((q, i) => (q[3] === "kaya" ? kaya : L).push([q[0], q[1], q[2], q[3] || (a === "cinar" && i % 5 > 2 ? "ihlamur" : a)]));
    for (const q of d.agac.uzak || []) L.push([q[0], q[1], q[2], q[3] || "ihlamur"]); for (const [x, z, b] of s.caliL || []) L.push([x, z, b * 0.95, "cali"]); B.kur(L, s, K); B.zaman(this.gunYon, ZAMAN[this.an].gece); this.yakG = Object.fromEntries(Object.entries(B.G).filter(([k]) => !k.endsWith("_2"))); // yakG: deneme araçları okur
    if (kaya.length) { // yerden çıkan taşlar: yarısı gömülü, köşeli
      if (!this.kayaG) { const q = rasgele(41), g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, H = new Map(); for (let i = 0; i < p.count; i++) { const k = [0, 1, 2].map((j) => p.array[i * 3 + j].toFixed(2)).join(), e = H.get(k) || H.set(k, 0.72 + q() * 0.5).get(k); p.setXYZ(i, p.getX(i) * e, p.getY(i) * e * 0.62, p.getZ(i) * e * 0.8); } g.computeVertexNormals(); this.kayaG = g; }
      this.kayaM ||= new THREE.MeshStandardMaterial({ map: this.cep ? null : foto("puruzlu_r"), roughness: 0.95, flatShading: true }); const T = new THREE.Color(IK.kaya); kur(this.kayaG, this.kayaM, kaya, ([x, z, b], i, q) => { O.position.set(x, s.h(x, z) + b * 0.08, -z); O.rotation.set((r() - 0.5) * 0.5, r() * 6.3, (r() - 0.5) * 0.5); O.scale.set(b, b * (0.7 + r() * 0.5), b * (0.7 + r() * 0.5)); q.setColorAt(i, F.copy(T).multiplyScalar(1 + r() * 0.7)); }, !this.cep); }
    if (!this.otG) { const g = []; for (let i = 0; i < 3; i++) { const q = new THREE.PlaneGeometry(1.3, 1); q.translate(0, 0.48, 0); q.rotateY((i * Math.PI) / 3); const N = q.attributes.normal; for (let j = 0; j < 4; j++) N.setXYZ(j, 0, 1, 0); g.push(q); } this.otG = mergeGeometries(g); this.otM = new THREE.MeshStandardMaterial({ map: foto("y_ot"), alphaTest: 0.35, side: THREE.DoubleSide, roughness: 1 }); this.otM.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>", "#include <map_fragment>\n{ float ku=abs(vMapUv.x*2.-1.); diffuseColor.a*=smoothstep(0.,.3,1.-pow(ku,2.2)-vMapUv.y*.72); diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*vec3(1.12,1.06,.8),diffuseColor.rgb,.55)*(.62+.6*vMapUv.y); }").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor*=.2; material.specularF90=.06;"); }; }
    if (!this.cimG) { // on dört sap: dipte koyu, uçta açık; rüzgârda salınır
      const q = rasgele(12), P = [], N = [], C = []; for (let i = 0; i < 14; i++) { const a = q() * 6.283, u = Math.sqrt(q()) * 0.42, x = Math.cos(a) * u, z = Math.sin(a) * u, t = q() * 6.283, w = 0.011 + q() * 0.012, h = 0.16 + q() * 0.24, e = (0.25 + q() * 0.7) * h, dx = Math.cos(t), dz = Math.sin(t), L = [[-w, 0, 0], [w, 0, 0], [-w * 0.75, h * 0.55, e * 0.3], [w * 0.75, h * 0.55, e * 0.3], [0, h, e]].map(([k, y, f]) => [x + dx * k - dz * f, y, z + dz * k + dx * f]);
        for (const n of [0, 1, 2, 2, 1, 3, 2, 3, 4]) { P.push(...L[n]); N.push(-dz * 0.25, 1, dx * 0.25); const k = 0.34 + 0.66 * (L[n][1] / h) ** 0.8, s = 0.86 + ((i * 7) % 5) * 0.06; C.push(k * s * (L[n][1] / h > 0.9 ? 1.12 : 1), k * s, k * s * 0.9); } }
      const g = new THREE.BufferGeometry(); for (const [ad, L] of [["position", P], ["normal", N], ["color", C]]) g.setAttribute(ad, new THREE.Float32BufferAttribute(L, 3)); this.cimG = g;
      this.cimM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.82, envMapIntensity: 0.7 }); this.cimM.onBeforeCompile = (h) => { h.uniforms.uT = this.u.uT; h.uniforms.uIsik = this.u.uYaprak; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;").replace("#include <begin_vertex>", "#include <begin_vertex>\nfloat fz=instanceMatrix[3].x*.6+instanceMatrix[3].z*.5; transformed.x+=(sin(uT*1.7+fz)+.4*sin(uT*4.3+fz*3.))*position.y*position.y*.42;"); h.fragmentShader = "uniform float uIsik;\n" + h.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,1.,.4)*uIsik*1.2;").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor*=.2; material.specularF90=.06;"); }; }
    const F2 = new THREE.Color(); this.cimenM = kur(this.cimG, this.cimM, d.cimen, ([x, z, b, c], i, q) => { O.position.set(x, s.h(x, z) - 0.02, -z); O.rotation.y = c * 40; O.scale.set(b * 1.15, b, b * 1.15); const kuru = Math.sin(x * 0.11 + 1) * Math.cos(z * 0.09) * 0.5 + 0.5; const ku = Math.min(1, Math.max(0, kr * (s.yerde(x, z) === 5 ? 0.75 : 1.25) - 0.36 + kuru * 0.45 * kr)); q.setColorAt(i, F.setHSL(0.26 - kuru * 0.05 + c * 0.02, 0.55 - kuru * 0.08, 0.17 + kuru * 0.07 + c * 0.05).lerp(F2.setHSL(0.118 + c * 0.02, 0.34, 0.27 + c * 0.09), ku)); }, false);
    kur(this.otG, this.otM, d.ot, ([x, z, b], i, q) => { O.position.set(x, s.h(x, z), -z); O.rotation.y = x * 9; O.scale.set(b * 1.15, b * (0.38 + r() * 0.4), b * 1.15); q.setColorAt(i, F.setHSL(0.13 + r() * 0.08 * (1 - kr * 0.7), 0.22 + kr * 0.2, 0.6 + r() * 0.24)); }, false);
  }
  sokak(s, K, d) {
    const M = this.mat, O = this.yerO, kur = this.ornek, r = rasgele(8), F = new THREE.Color(), renksiz = (g) => { g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
    if (!this.sG) {
      const levha = new THREE.Shape(); levha.moveTo(-0.2, -0.3); levha.lineTo(-0.23, 0.95); levha.quadraticCurveTo(-0.23, 1.15, 0, 1.34); levha.quadraticCurveTo(0.23, 1.15, 0.23, 0.95); levha.lineTo(0.2, -0.3); const a = new THREE.ExtrudeGeometry(levha, { depth: 0.1, bevelEnabled: false, curveSegments: 5 });
      const kavuk = new THREE.LatheGeometry([[0.13, -0.3], [0.11, 1.05], [0.2, 1.1], [0.25, 1.22], [0.2, 1.36], [0.1, 1.44], [0.01, 1.52]].map((q) => new THREE.Vector2(...q)), 10);
      const direk = mergeGeometries([new THREE.CylinderGeometry(0.16, 0.2, 0.5, 10).translate(0, 0.25, 0), new THREE.CylinderGeometry(0.05, 0.075, 3.6, 8).translate(0, 2.2, 0), new THREE.CylinderGeometry(0.2, 0.06, 0.16, 8).translate(0, 4.02, 0), new THREE.ConeGeometry(0.3, 0.26, 8).translate(0, 4.7, 0)]);
      // Otomobil: çamurluk oyukları, boyalı direkler, yukarı daralan cam bölüm, jantlı teker
      const g = new THREE.Shape(); g.moveTo(-2.06, 0.3); g.lineTo(-2.1, 0.76); g.quadraticCurveTo(-2.06, 0.93, -1.72, 0.96); g.lineTo(0.92, 0.95); g.quadraticCurveTo(1.78, 0.87, 2.02, 0.68); g.quadraticCurveTo(2.12, 0.55, 2.08, 0.3); g.lineTo(1.7, 0.3); g.absarc(1.32, 0.33, 0.39, -0.08, Math.PI + 0.08, false); g.lineTo(-0.9, 0.26); g.absarc(-1.28, 0.33, 0.39, -0.08, Math.PI + 0.08, false); g.closePath();
      const dar = (q) => { const p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - 0.3 * Math.max(0, p.getY(i) - 0.94))); q.computeVertexNormals(); return q; }, govde = new THREE.ExtrudeGeometry(g, { depth: 1.54, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.1, bevelSegments: this.cep ? 1 : 2, curveSegments: this.cep ? 3 : 6 }).translate(0, 0, -0.77);
      const t = new THREE.Shape(); t.moveTo(-1.86, 0.93); t.quadraticCurveTo(-1.62, 1.3, -1.36, 1.41); t.lineTo(0.1, 1.44); t.quadraticCurveTo(0.45, 1.34, 1.05, 0.93); t.closePath(); const camG = dar(new THREE.ExtrudeGeometry(t, { depth: 1.44, bevelEnabled: false, curveSegments: this.cep ? 2 : 5 }).translate(0, 0, -0.72));
      const cubuk = (x1, y1, x2, y2, w, z, d) => { const L = Math.hypot(x2 - x1, y2 - y1); return new THREE.BoxGeometry(L, w, d).rotateZ(Math.atan2(y2 - y1, x2 - x1)).translate((x1 + x2) / 2, (y1 + y2) / 2, z).toNonIndexed(); }, tavan = []; tavan.push(dar(new THREE.BoxGeometry(1.62, 0.055, 1.5).translate(-0.6, 1.46, 0).toNonIndexed()));
      for (const z of [-0.725, 0.725]) for (const q of [[1.03, 0.94, 0.2, 1.45, 0.07], [-0.3, 0.94, -0.34, 1.44, 0.09], [-1.3, 0.94, -1.36, 1.44, 0.12], [-1.88, 0.92, -1.36, 1.45, 0.13]]) tavan.push(dar(cubuk(...q, z, 0.03)));
      for (const z of [-0.93, 0.93]) tavan.push(new THREE.BoxGeometry(0.13, 0.13, 0.17).translate(0.74, 1, z).toNonIndexed());
      const cam = mergeGeometries([camG, ...[[2.1, 0.42, 0.05, 0.16, 1.1], [-2.12, 0.4, 0.05, 0.13, 1.3]].map(([x, y, a, b, c]) => new THREE.BoxGeometry(a, b, c).translate(x, y, 0).toNonIndexed()), new THREE.BoxGeometry(3.6, 0.14, 1.5).translate(0, 0.3, 0).toNonIndexed(), ...[-0.875, 0.875].map((z) => new THREE.BoxGeometry(0.012, 0.6, 0.012).translate(-0.3, 0.62, z).toNonIndexed())]);
      const boya = (q, c) => { q.setAttribute("color", new THREE.BufferAttribute(new Float32Array(q.attributes.position.count * 3).fill(c), 3)); return q; }, teker = mergeGeometries([[-1.28, -0.75], [1.32, -0.75], [-1.28, 0.75], [1.32, 0.75]].flatMap(([x, z]) => { const y = Math.sign(z), a = [boya(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 14).rotateX(Math.PI / 2).translate(x, 0.33, z), 0.028), boya(new THREE.CircleGeometry(0.215, 12).rotateY(y > 0 ? 0 : Math.PI).translate(x, 0.33, z + y * 0.113), 0.5)]; for (let i = 0; i < 5; i++) a.push(boya(new THREE.PlaneGeometry(0.05, 0.12).translate(0, 0.13, 0).rotateZ((i / 5) * 6.283).rotateY(y > 0 ? 0 : Math.PI).translate(x, 0.33, z + y * 0.116), 0.03)); return a; })), far = (x) => mergeGeometries([-0.62, 0.62].map((z) => new THREE.BoxGeometry(0.1, 0.13, 0.36).translate(x, 0.71, z)));
      // Bugünkü mezar: mermer çerçeve, ortası toprak, omuzlu baş taşı ve alçak ayak taşı
      const kt = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(), bt = new THREE.Shape(); bt.moveTo(-0.3, 0); bt.lineTo(-0.3, 0.74); bt.quadraticCurveTo(-0.29, 0.86, -0.17, 0.87); bt.quadraticCurveTo(-0.1, 1.02, 0, 1.03); bt.quadraticCurveTo(0.1, 1.02, 0.17, 0.87); bt.quadraticCurveTo(0.29, 0.86, 0.3, 0.74); bt.lineTo(0.3, 0); bt.closePath();
      const bas = new THREE.ExtrudeGeometry(bt, { depth: 0.07, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 5 }).rotateY(Math.PI / 2).translate(-1.02, 0.28, 0), yeniG = mergeGeometries([kt(2.1, 0.55, 0.14, 0, 0.05, 0.39), kt(2.1, 0.55, 0.14, 0, 0.05, -0.39), kt(0.2, 0.55, 0.64, 0.95, 0.05, 0), kt(0.2, 0.55, 0.64, -0.95, 0.05, 0), kt(0.09, 0.3, 0.4, 0.96, 0.45, 0), bas]), icT = kt(1.72, 0.5, 0.64, 0, -0.01, 0), icO = mergeGeometries(Array.from({ length: 9 }, (_, i) => new THREE.IcosahedronGeometry(0.1 + ((i * 7) % 5) * 0.018, 0).scale(1.2, 0.8, 1).translate(-0.7 + (i % 5) * 0.34, 0.27, ((i * 3) % 4 - 1.5) * 0.13)));
      this.sG = { yeniG, icT, icO, levha: a, kavuk, direk, fener: new THREE.CylinderGeometry(0.2, 0.15, 0.44, 8).translate(0, 4.34, 0), govde: mergeGeometries([govde, ...tavan]), cam, teker, on: far(2), arka: far(-2.1) };
      this.sM = { tas: isle(new THREE.MeshStandardMaterial({ map: cephe("mermer").map, normalMap: cephe("mermer").normalMap, color: "#d3cdc0", roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.55, kabart: 0.45, doy: 0.1, dik: false, buyut: 1.6 }), direk: new THREE.MeshStandardMaterial({ color: "#2a312f", roughness: 0.5, metalness: 0.6 }), boya: new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.35 }), cam: new THREE.MeshStandardMaterial({ color: "#11181d", roughness: 0.06, metalness: 0.5 }), lastik: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.15 }), sonukFar: new THREE.MeshStandardMaterial({ color: "#d5dade", roughness: 0.12, metalness: 0.25 }), sonukArka: new THREE.MeshStandardMaterial({ color: "#7d1310", roughness: 0.2 }) };
    }
    const G = this.sG, T = this.sM, tas = (a) => ([x, z, b, e]) => { O.position.set(x, s.h(x, z), -z); O.rotation.set(e * 0.3, 0.5 + e, e * 0.35); O.scale.set(b, b, b); };
    for (const [g, k] of [[G.levha, 0], [G.kavuk, 1]]) kur(g, T.tas, d.tas.filter((q) => q[4] === k), (a, i, q) => { tas()(a); q.setColorAt(i, F.setHSL(0.11, 0.08, 0.72 + r() * 0.28)); });
    const yer = ([x, z, a, c]) => { O.position.set(x, s.h(x, z), -z); O.rotation.set((c - 0.5) * 0.05, a, (c * 7 % 1 - 0.5) * 0.05); O.scale.set(0.95 + c * 0.1, 0.85 + (c * 13 % 1) * 0.35, 0.95 + c * 0.12); }; T.yeni ||= new THREE.MeshStandardMaterial({ map: cephe("mermer").map, roughness: 0.42 }); T.toprak ||= new THREE.MeshStandardMaterial({ roughness: 1 });
    kur(G.yeniG, T.yeni, d.yeni, (a, i, q) => { yer(a); const c = (a[3] * 31) % 1; q.setColorAt(i, c < 0.72 ? F.setHSL(0.1, 0.05 + c * 0.05, 0.6 + ((c * 97) % 1) * 0.3) : c < 0.88 ? F.setHSL(0.08, 0.05, 0.36) : F.setHSL(0.07, 0.16, 0.5)); }); kur(G.icT, T.toprak, d.yeni, (a, i, q) => { yer(a); q.setColorAt(i, F.setHSL(0.08, 0.32, 0.16 + a[3] * 0.08)); }, false);
    kur(G.icO, T.toprak, d.yeni.filter((a) => (a[3] * 17) % 1 < 0.62), (a, i, q) => { yer(a); q.setColorAt(i, F.setHSL(0.24 + a[3] * 0.06, 0.42, 0.16 + a[3] * 0.1)); }, false);
    const lam = ([x, z]) => O.position.set(x, s.h(x, z), -z); kur(G.direk, T.direk, d.lamba, lam); kur(G.fener, M.fener, d.lamba, lam, false);
    const RENK = ["#e9e9e6", "#e9e9e6", "#c9ccce", "#8d9296", "#26292c", "#26292c", "#8f1d1d", "#1f3d63", "#d8d2c2", "#5b6670", "#3c4248", "#f2f2f0", "#d99a1c", "#a9adb0"], arac = (L, golge) => { const y = ([x, z, a]) => { O.position.set(x, s.h(x, z) + 0.03, -z); O.rotation.set(0, a, 0); }; return [kur(G.govde, T.boya, L, (a, i, q) => { y(a); q.setColorAt(i, F.set(RENK[Math.floor(((i * 0.618 + r() * 0.35) % 1) * RENK.length)])); }, golge), kur(G.cam, T.cam, L, y, golge), kur(G.teker, T.lastik, L, y, false), kur(G.on, M.far, L, y, false), kur(G.arka, M.arkaFar, L, y, false)]; };
    const p = arac(d.araba, true); // park halindekilerin farı kapalı
    if (p[3]) p[3].material = T.sonukFar; if (p[4]) p[4].material = T.sonukArka;
    this.trafik = []; if (d.hat.length) { const n = Math.min(26, d.hat.length * 2); for (let i = 0; i < n; i++) this.trafik.push({ h: d.hat[i % d.hat.length], s: r() * 400, v: 6 + r() * 5 }); this.trafikM = arac(this.trafik.map(() => [0, 0, 0]), false); for (const m of this.trafikM) m.frustumCulled = false; }
    this.lambaCiz([...d.lamba, ...s.lambaNok.map(([x, y]) => [x, y, s.lambaNok.length > 8 ? 9 : 16]), [...s.merkez, s.yari + 13, "255,190,120"]]);
    // Türbe ve minare ışıkları
    const nokta = (x, y, h, g, m) => { if (s.asil?.icCanli && this.lambalar.length >= 3) return; const l = new THREE.PointLight("#ffb15c", 0, m, 1.7); l.position.set(x, h, -y); l.userData.g = g; K.add(l); this.lambalar.push(l); };
    const m = s.merkez, f = s.on, u = [-f[1], f[0]]; for (const [x, y, h] of s.lambaNok.slice(0, 2)) nokta(x, y, h, 15, 18); for (const e of [-1, 1]) nokta(m[0] + f[0] * (s.yari + 5) + u[0] * e * 8, m[1] + f[1] * (s.yari + 5) + u[1] * e * 8, s.kh + 3.4, 62, 40);
    nokta(m[0] - f[0] * (s.yari + 5), m[1] - f[1] * (s.yari + 5), s.kh + 4, 55, 36);
    for (const [x, y, h] of (s.serefe || []).filter((q) => Math.hypot(q[0], q[1]) < 140).slice(0, 3)) nokta(x, y, h + 2.6, 60, 22);
    // Martılar
    const kg = new THREE.BufferGeometry(); kg.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0.16, 0, 0, -0.2, 0.62, 0.06, -0.02, 0.62, 0.06, -0.02, 0, 0, -0.2, 1.15, 0, -0.16, 0, 0, 0.16, -0.62, 0.06, -0.02, 0, 0, -0.2, -0.62, 0.06, -0.02, -1.15, 0, -0.16, 0, 0, -0.2, 0, 0.03, 0.3, 0.06, 0, 0, -0.06, 0, -0.3]), 3)); kg.computeVertexNormals();
    this.kusM ||= (() => { const q = new THREE.MeshStandardMaterial({ color: "#f3f3ef", side: THREE.DoubleSide, roughness: 1 }); q.onBeforeCompile = (h) => { h.uniforms.uT = this.u.uT; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.y+=abs(position.x)*sin(uT*(5.+fract(float(gl_InstanceID)*.37)*3.)+float(gl_InstanceID))*.42;"); }; return q; })();
    this.kus = new THREE.InstancedMesh(kg, this.kusM, 26); this.kus.frustumCulled = false; K.add(this.kus);
  }
  canlandir(t, dt) {
    const s = this.sehir, O = (this.O ||= new THREE.Object3D()), m = this.gh;
    for (let i = 0; i < 26; i++) { const q = 26 + (i % 7) * 13, a = t * (0.16 + (i % 5) * 0.016) * (i % 2 ? 1 : -1) + i * 1.9, y = 26 + (i % 6) * 6 + Math.sin(t * 0.4 + i) * 3; O.position.set(m.x + Math.cos(a) * q, m.y + y, m.z + Math.sin(a) * q); O.rotation.set(0, -a + (i % 2 ? 0 : Math.PI), (i % 2 ? 1 : -1) * 0.25); O.scale.setScalar(0.95); O.updateMatrix(); this.kus.setMatrixAt(i, O.matrix); } this.kus.instanceMatrix.needsUpdate = true;
    if (this.trafik.length) { this.trafik.forEach((c, i) => { c.s = (c.s + c.v * dt) % c.h.L; const { p, s: S, en } = c.h; let k = 1; while (k < S.length - 1 && S[k] < c.s) k++; const [a, b] = [p[k - 1], p[k]], q = (c.s - S[k - 1]) / (S[k] - S[k - 1] || 1), u = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...u) || 1, x = a[0] + u[0] * q + (u[1] / l) * en * 0.22, z = a[1] + u[1] * q - (u[0] / l) * en * 0.22, dis = Math.max(Math.abs(x), Math.abs(z)) > R - 3, h = s.h(x, z), h2 = s.h(x + (u[0] / l) * 2, z + (u[1] / l) * 2); O.position.set(x, h + 0.03, -z); O.rotation.set(0, Math.atan2(u[1], u[0]), Math.atan2(h2 - h, 2), "YXZ"); O.scale.setScalar(dis ? 0 : 1); O.updateMatrix(); for (const n of this.trafikM) n.setMatrixAt(i, O.matrix); }); O.rotation.order = "XYZ"; for (const n of this.trafikM) n.instanceMatrix.needsUpdate = true; }
  }

  /* ---- Kamera ---- */
  denetim() {
    const o = (this.o = new OrbitControls(this.k, this.g.domElement)); o.enableDamping = true; o.dampingFactor = 0.06; o.minDistance = 9; o.maxDistance = 420; o.maxPolarAngle = 1.52; o.autoRotateSpeed = 0.42; o.zoomSpeed = 0.8;
    const e = this.g.domElement, dur = () => { if (this.gir) { this.gir = null; this.o.enabled = this.kip === "kus"; } if (o.autoRotate) { o.autoRotate = false; this.donHaber?.(false); } }; e.addEventListener("pointerdown", dur); e.addEventListener("wheel", dur, { passive: true });
    this.tus = {}; const T = { KeyW: "i", ArrowUp: "i", KeyS: "g", ArrowDown: "g", KeyA: "l", KeyD: "r", ArrowLeft: "d", ArrowRight: "e" };
    this.tusI = (v) => (q) => { if (this.kip !== "yuru" || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return; if (T[q.code]) { this.tus[T[q.code]] = v; q.preventDefault(); } if (q.code.startsWith("Shift")) this.tus.kos = v; };
    addEventListener("keydown", this.tusI(1)); addEventListener("keyup", this.tusI(0)); addEventListener("blur", () => (this.tus = {}));
    let b = null; e.addEventListener("pointerdown", (q) => { if (this.kip === "yuru") { b = [q.clientX, q.clientY]; e.setPointerCapture(q.pointerId); e.focus({ preventScroll: true }); } }); e.addEventListener("pointermove", (q) => { if (!b || this.kip !== "yuru") return; this.yaw += (q.clientX - b[0]) * 0.0042; this.pitch = Math.max(-1.1, Math.min(1.25, this.pitch + (q.clientY - b[1]) * 0.0036)); b = [q.clientX, q.clientY]; }); e.addEventListener("pointerup", () => (b = null)); e.addEventListener("pointercancel", () => (b = null));
  }
  /** Açılış yeri. Dar sokakta karşı binanın içine düşerse kamera çatıya çıkmaz, sokakta kalacak kadar türbeye yaklaşır */
  hedef(b) {
    const s = this.sehir, kay = s.asil?.hedefKay || [0, 0], m = [s.merkez[0] + kay[0], s.merkez[1] + kay[1]], H = s.tepe - s.kh, yer = (d) => new THREE.Vector3(m[0] + b.u[0] * d * Math.cos(b.e), s.kh + 1.6 + d * Math.sin(b.e), -(m[1] + b.u[1] * d * Math.cos(b.e)));
    const kapali = (c) => s.bina(c.x, -c.z) && this.yorAlt(c) - c.y > 0.15; let c = yer(b.d);
    if (s.asil?.yayDar && kapali(c)) { let q = 0.4; while (q < 1 && !kapali(yer(b.d * (q + 0.03)))) q += 0.03; if (q > 0.44) c = yer(b.d * (q - 0.02)); }
    const t = new THREE.Vector3(m[0], s.kh + H * 0.4, -m[1]); this.o.minDistance = Math.min(9, c.distanceTo(t) * 0.92); this.o.maxPolarAngle = s.asil?.alttan ? Math.max(1.52, Math.acos((c.y - t.y) / c.distanceTo(t)) + 0.02) : 1.52; return { c, t }; // yakın tasarlanan açılış geriye, karşı binanın içine itilmesin
  }
  giris(b) { // uzaktan süzülerek iniş
    this.kip = "kus"; const h = this.hedef(b), a = Math.atan2(-b.u[1], b.u[0]); this.o.target.copy(h.t); this.o.enabled = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { this.k.position.copy(h.c); this.o.enabled = true; this.o.update(); return; }
    this.gir = { t: 0, sure: 6.5, h, a, d: Math.hypot(h.c.x - h.t.x, h.c.z - h.t.z), y: h.c.y - h.t.y }; this.girisAdim(0);
  }
  girisAdim(dt) {
    const g = this.gir; g.t += dt / g.sure; const x = Math.min(1, g.t), e = 1 - Math.pow(1 - x, 3.2), q = 1 - e, d = g.d + q * 400, a = g.a + q * 1.35; this.k.position.set(g.h.t.x + Math.cos(a) * d, g.h.t.y + g.y + q * 250, g.h.t.z + Math.sin(a) * d); this.k.lookAt(g.h.t);
    if (x > 0.8 && !this.yor) { this.yorungeKur(g.h.c, g.h.t); if (this.yor) this.yor.bekle = true; }
    if (x >= 1) { this.gir = null; this.o.enabled = true; this.o.autoRotate = true; this.donHaber?.(true); }
  }
  /* ---- Etrafında dönüş: önü kapanan açılara girmeden ---- */
  yorAlt(p) { const s = this.sehir, kb = s.asil?.kamBos?.(p.x, -p.z); if (kb !== undefined) return Math.max(p.y, kb); return Math.max(p.y, s.ham(p.x, -p.z) + 1.5 + (s.bina(p.x, -p.z) || 0)); } // kare() kamerayı bundan aşağı indirmez
  yorungeKur(p, t) {
    const s = this.sehir; if (KENDI.has(s.t.id)) return; const o = this.o, v = p.clone(); v.y = this.yorAlt(v); v.sub(t); const R = Math.max(o.minDistance, Math.min(o.maxDistance, v.length())), f = Math.min(o.maxPolarAngle, Math.acos(v.y / v.length()));
    this.yorBirak(); this.yor = { t: t.clone(), a0: Math.atan2(v.x, v.z), b: 0, R, f, R0: R, f0: f, R1: R, f1: f, dik: this.k.aspect < 0.9, kap: [], n: 0, yon: 1, hiz: 0, aday: null, en: null, yay: null, kare: 0 };
  }
  /** Ölçümün çizim hedeflerini bırakır; yarım kalan ölçüm kaldığı açıdan yeniden başlar */
  yorBirak() { const h = this.yorH; if (this.yor) this.yor.n = this.yor.kap.length; if (!h) return; this.yorH = null; const gl = this.g.getContext(); for (const w of h.sor) w.q?.forEach((q) => gl.deleteQuery(q)); h.a.depthTexture.dispose(); h.a.dispose(); h.b.dispose(); h.o.dispose(); this.yorQ.o.material.uniforms.tD.value = this.yorQ.e.material.uniforms.tO.value = null; }
  /** Yörüngenin i. açısında kameranın yeri; binanın üstüne çıkmak gerekiyorsa true döner */
  yorYer(Y, i, R, f, p) { const a = Y.a0 - i * YA; p.set(Y.t.x + R * Math.sin(f) * Math.sin(a), Y.t.y + R * Math.cos(f), Y.t.z + R * Math.sin(f) * Math.cos(a)); const y = this.yorAlt(p), ic = this.sehir.bina(p.x, -p.z) && y - p.y > 0.15; p.y = y; return ic; }
  /** Karede en çok bir küçük çizim; dönüş sürerken ya da iniş biterken çalışır. Çizim yapıldıysa true döner */
  yorOlc(ham) {
    const Y = this.yor; if (!Y || Y.yay) return false; if (this.kip !== "kus" || this.icerde || !(this.gir || this.o.autoRotate)) { this.yorBirak(); return false; }
    const g = this.g, gl = g.getContext(), s = this.sehir, U = THREE.WebGLRenderTarget;
    // Sonuç piksel okunarak değil örtme sorgusuyla alınır: piksel okumak ekran kartını bekletip 60 ms takıltıyordu
    const Q = (this.yorQ ||= (() => { // bir kez, arkada derlenir
      const V = (value) => ({ value }), kur = (uniforms, fragmentShader) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: "void main(){ gl_Position=vec4(position.xy,0.,1.); }", fragmentShader })), W = THREE.Vector3;
      const q = { o: kur({ tD: V(null), uK: V(new THREE.Matrix4()), uB: V(new THREE.Vector4()), uM: V(new W()), uE: V(new W()), uC: V(new W()), uY: V(new W()), uH: V(new Float32Array(8)) }, YOR_OLC), e: kur({ tO: V(null), uN: V(1), uS: V(1) }, YOR_ES) }, h = new U(4, 4, { depthBuffer: false }), e = g.getRenderTarget(), son = () => { q.hazir = true; h.dispose(); };
      g.setRenderTarget(h); Promise.all([q.o, q.e].map((w) => g.compileAsync(w._mesh, this.k))).then(son, son); g.setRenderTarget(e); return q; })());
    if (!Q.hazir) return false; const h = (this.yorH ||= (() => { const a = new U(YP, YP, { depthTexture: new THREE.DepthTexture(YP, YP, THREE.UnsignedIntType) }); const o = new U(YP, YP, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapNearestFilter }); Q.o.material.uniforms.tD.value = a.depthTexture; Q.e.material.uniforms.tO.value = o.texture; return { a, o, b: new U(1, 1, { depthBuffer: false }), k: new THREE.PerspectiveCamera(), sor: [] }; })());
    while (h.sor.length) { const w = h.sor[0]; if (w.q) { if (!w.q.every((q) => gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE))) { if (++w.yas > 900) { Y.yay = "tam"; this.yorBirak(); } break; } w.k = ESIK.find((_, i) => gl.getQueryParameter(w.q[i], gl.QUERY_RESULT)) ?? 3; for (const q of w.q) gl.deleteQuery(q); } h.sor.shift(); Y.kap.push(w.k); }
    if (Y.yay) return false; if (Y.kap.length >= YN) { this.yorSec(Y); return false; } if (Y.n >= YN || h.sor.length > 11 || ++Y.kare % (Y.aday ? 4 : ham < 0.022 ? 2 : 3)) return false;
    const [dR, df] = Y.aday || [1, 0], k = h.k, m = s.merkez; k.fov = this.k.fov; k.aspect = this.k.aspect; k.near = 0.25; k.far = Y.R0 + 2 * s.yari + 6; k.updateProjectionMatrix();
    if (this.yorYer(Y, Y.n++, Math.max(this.o.minDistance, Y.R0 * dR), Math.max(Math.min(0.35, Y.f0), Y.f0 - df), k.position)) { h.sor.push({ k: 3 }); return false; } k.lookAt(Y.t); k.updateMatrixWorld();
    // Yalnız türbeden yakını gerekir: uzak düzlem kısadır, gök, çimen, kuş ve kişiler gizlenir. Yüzeylerin arkası da çizilir ki binanın içine giren kamera duvarı görsün
    const giz = [this.gokK, this.cimenM, this.kus, this.insan?.g, ...this.icAg].filter((n) => n?.visible), eski = g.getRenderTarget(), gn = g.shadowMap.needsUpdate, C = gl.CULL_FACE; for (const n of giz) n.visible = false; g.shadowMap.needsUpdate = false; g.state.disable(C); const ac = gl.enable; gl.enable = function (q) { if (q !== C) ac.call(gl, q); };
    try { g.setRenderTarget(h.a); g.clear(); g.render(this.s, k); } finally { delete gl.enable; g.state.disable(C); g.shadowMap.needsUpdate = gn; for (const n of giz) n.visible = true; }
    const u = Q.o.material.uniforms, v = Q.e.material.uniforms, p = k.position, H = Math.max(2.4, s.tepe - s.kh), r = Math.max(1.6, s.yari * 0.85), ty = Math.tan((k.fov * Math.PI) / 360), D = Math.hypot(p.x - m[0], p.z + m[1]) || 1, x = (Y.t.x - p.x), z = (Y.t.z - p.z), l = Math.hypot(x, z) || 1; u.uK.value.copy(k.matrixWorld); u.uB.value.set(ty * k.aspect, ty, k.near, k.far); u.uM.value.set(m[0], s.kh + H / 2, -m[1]); u.uE.value.set(1 / r, 2 / H, 1 / r); u.uC.value.set(Math.max(1, s.yari * 0.2), s.yari * 1.25 + 0.5, D); u.uY.value.set(x / l, z / l, (D * 0.6) / 7);
    for (let i = 0; i < 8; i++) { const q = i * u.uY.value.z; u.uH.value[i] = s.h(p.x + (x / l) * q, -(p.z + (z / l) * q)); }
    v.uN.value = this.yorPay(k, u); g.setRenderTarget(h.o); Q.o.render(g); g.setRenderTarget(h.b); const q = ESIK.map((e) => { const w = gl.createQuery(); v.uS.value = e; gl.beginQuery(gl.ANY_SAMPLES_PASSED, w); Q.e.render(g); gl.endQuery(gl.ANY_SAMPLES_PASSED); return w; }); h.sor.push({ q, yas: 0 }); g.setRenderTarget(eski); return true;
  }
  /** Türbenin ekrandaki payı (32×32 ışınla) */
  yorPay(k, u) { const c = k.position.clone().sub(u.uM.value).multiply(u.uE.value), cc = c.lengthSq() - 1, v = new THREE.Vector3(), N = 32; if (cc <= 0) return 1; let n = 0; for (let i = 0; i < N * N; i++) { v.set(((((i % N) + 0.5) / N) * 2 - 1) * u.uB.value.x, (((((i / N) | 0) + 0.5) / N) * 2 - 1) * u.uB.value.y, -1).applyQuaternion(k.quaternion).multiply(u.uE.value); const B = v.dot(c); if (B < 0 && B * B > v.lengthSq() * cc) n++; } return n / N / N; }
  /** Bütün çember ölçülünce dönüş yayını seçer */
  yorSec(Y) {
    // Çember bitti. Açılış açısının kendi önü biraz kapalı olabilir (dal, sütun): eşik ona göre esner
    const es = (Y.esik ??= Math.max(1, Math.min(2, Y.kap[0]))), k0 = Y.kap; let i0 = 0;
    if (!Y.aday && k0[0] > es) for (let u = 1, en = 0; u <= YN / 2 && !en; u++) for (const e of [-u, u]) { const a = k0[(e + YN) % YN] <= es && acikYay(k0, es, e); if (a && a[1] - a[0] >= 6) { i0 = e; en = 1; break; } } // ziyaretçinin seçtiği açı kapalıysa en yakın açık yay
    const yay = k0[(i0 + YN) % YN] <= es ? acikYay(k0, es, i0) : null, gen = yay === "tam" ? YN : yay ? yay[1] - yay[0] : 0; (Y.den ||= []).push([Y.aday, gen * (360 / YN), k0]);
    if (!Y.en || gen > Y.en.gen + 2) Y.en = { gen, yay, aday: Y.aday }; const L = [[1, 0.2], [1, 0.42], [0.78, 0.2]], sira = Y.den.length - 1;
    if (Y.en.gen < (sira ? 12 : 8) && sira < L.length && !this.sehir.asil?.yayDar) { Y.aday = L[sira]; Y.kap = []; Y.n = 0; if (!sira) Y.gec = yay || [0, 0]; return; } // yay 40 dereceden darsa daha yüksek ya da yakın yörünge denenir
    const e = Y.en; if (e.aday) { Y.R1 = Math.max(this.o.minDistance, Y.R0 * e.aday[0]); Y.f1 = Math.max(Math.min(0.35, Y.f0), Y.f0 - e.aday[1]); } Y.yay = e.yay === "tam" ? "tam" : (([a, b]) => (b - a < 3 ? [Math.min(a, -1), Math.max(b, 1)] : [a, b]))(e.yay || [0, 0]); const dar = this.sehir.asil?.yayDar; if (dar) { const y0 = Y.yay === "tam" ? [-YN, YN] : Y.yay, y = y0[0] <= 0 && y0[1] >= 0 ? y0 : [-1, 1]; Y.yay = [Math.max(y[0], dar[0]), Math.min(y[1], dar[1])]; } this.yorBirak();
  }
  /** OrbitControls'un kendi dönüşünün hızını ayarlar: açık yayda gidip gelir, uçlarda yavaşlar */
  donus(dt) {
    const o = this.o; o.autoRotateSpeed = DON; if (!o.autoRotate || KENDI.has(this.sehir.t.id)) { this.doner = false; return; }
    const p = this.k.position, v = (this.yv ||= new THREE.Vector3()).copy(p); if (!this.doner) v.y = this.yorAlt(p); v.sub(o.target); const R = v.length(), f = Math.acos(v.y / R), a = Math.atan2(v.x, v.z); let Y = this.yor;
    if (!Y || Y.dik !== this.k.aspect < 0.9 || (!this.doner && (Math.abs(R / Y.R - 1) > 0.02 || Math.abs(f - Y.f) > 0.02 || Y.t.distanceTo(o.target) > 0.1))) { this.yorungeKur(p, o.target); Y = this.yor; } if (!this.doner) Y.hiz = 0; this.doner = true;
    Y.b += sar(Y.a0 - a - Y.b); let lo = 0, hi = 0; const y = Y.yay || Y.gec;
    if (y === "tam") { lo = -1e9; hi = 1e9; } else if (y) { const O = ((y[0] + y[1]) / 2) * YA, T = Math.PI * 2 * Math.round((Y.b - O) / (Math.PI * 2)); lo = y[0] * YA + T; hi = y[1] * YA + T; }
    else if (!Y.bekle) { const L = Y.kap; let n = 0; while (n < L.length && L[n] <= Math.max(1, Math.min(2, L[0]))) n++; hi = Math.max(0, n - 1) * YA; } // ölçüm sürerken yalnız açık olduğu bilinen yere kadar; açılıştan sonraki ilk birkaç saniye kamera hiç dönmez, ölçümün uzattığı kareler sezilmez
    if (y && y !== "tam") { if (Y.b >= hi - 0.004) Y.yon = -1; else if (Y.b <= lo + 0.004) Y.yon = 1; } else Y.yon = 1;
    const u = Y.yon > 0 ? hi - Y.b : Y.b - lo, z = y ? Math.min(0.16, (hi - lo) * 0.35) : 0.1, hd = u <= 0 ? 0 : Math.max(y ? 0.08 : 0, Math.min(Math.abs(Y.f1 - Y.f) > 0.04 ? 0.25 : 1, Math.sqrt(u / z))); Y.hiz += (Y.yon * hd - Y.hiz) * Math.min(1, dt * 1.8); if (!y && Y.b + 0.002 > hi) Y.hiz = 0; o.autoRotateSpeed = DON * Y.hiz;
    const q = Math.min(1, dt * 0.55); Y.R += (Y.R1 - Y.R) * q; Y.f += (Y.f1 - Y.f) * q; p.set(o.target.x + Y.R * Math.sin(Y.f) * Math.sin(a), o.target.y + Y.R * Math.cos(Y.f), o.target.z + Y.R * Math.sin(Y.f) * Math.cos(a));
  }
  don(v) { if (this.kip === "yuru") this.yuru(false); if (this.kip === "ziyaret") this.ziyaretBitir(true); this.o.autoRotate = v; this.donHaber?.(v); }
  yuru(v) {
    this.gir = null; if (this.kip === "ziyaret") this.ziyaretBitir(false); const s = this.sehir, m = s.merkez.slice();
    if (!v) { this.kip = "kus"; this.tus = {}; const h = this.hedef(this.bakis); this.k.position.copy(h.c); this.o.target.copy(h.t); this.o.enabled = true; this.o.update(); this.kipHaber?.("kus"); return; }
    this.kip = "yuru"; this.golge(); this.o.enabled = false; this.o.autoRotate = false; this.donHaber?.(false); let en = null; const t0 = Math.atan2(s.on[1], s.on[0]);
    for (const q of [15, 18, 21, 12, 25]) for (const e of [0, 0.3, -0.3, 0.6, -0.6, 1, -1, 1.6, -1.6, 2.3, -2.3, 3.1]) { const x = m[0] + Math.cos(t0 + e) * (s.yari + q), y = m[1] + Math.sin(t0 + e) * (s.yari + q); if (s.bina(x, y)) continue; let ka = 0; for (let i = 1; i < q; i++) if (s.bina(m[0] + Math.cos(t0 + e) * (s.yari + i), m[1] + Math.sin(t0 + e) * (s.yari + i))) ka++; const p = -ka - Math.abs(e) * 2 - Math.abs(q - 20) * 0.15; if (!en || p > en.p) en = { p, x, y }; }
    if (s.asil) { const y = s.asil.yuru; en = { x: y[0], y: y[1] }; m[0] = y[2]; m[1] = y[3]; }
    en ||= { x: m[0] + s.on[0] * 14, y: m[1] + s.on[1] * 14 }; this.yer = [en.x, en.y]; this.yaw = Math.atan2(-(m[0] - en.x), m[1] - en.y); this.pitch = 0.13; this.goz = s.h(en.x, en.y) + 1.7; this.g.domElement.focus({ preventScroll: true }); this.kipHaber?.("yuru");
  }
  yuruAdim(dt) {
    const T = this.tus, s = this.sehir, v = (T.kos ? 7.5 : 3.4) * dt; if (T.d) this.yaw += 1.5 * dt; if (T.e) this.yaw -= 1.5 * dt; const i = (T.i || 0) - (T.g || 0), y = (T.r || 0) - (T.l || 0), f = [-Math.sin(this.yaw), Math.cos(this.yaw)], n = [f[1], -f[0]], dx = (f[0] * i + n[0] * y) * v, dy = (f[1] * i + n[1] * y) * v;
    const ok = (x, z) => { const sb = s.asil?.serbest?.(x, z); if (sb !== undefined) return sb; if (duvarda(s, x, z)) return false; if (Math.max(Math.abs(x), Math.abs(z)) > R - 12 || s.suda(x, z)) return false; for (const [a, b] of [[0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]) if (s.bina(x + a, z + b)) return false; return true; };
    const icerde = !ok(...this.yer); if (icerde || ok(this.yer[0] + dx, this.yer[1])) this.yer[0] += dx; if (icerde || ok(this.yer[0], this.yer[1] + dy)) this.yer[1] += dy; if (i || y) this.adim = (this.adim || 0) + v * 2.1;
    this.goz += ((s.asil?.serbest?.(...this.yer) !== undefined ? s.asil.icKat : s.h(...this.yer)) + 1.7 - this.goz) * Math.min(1, dt * 8); this.k.position.set(this.yer[0], this.goz + Math.sin(this.adim || 0) * 0.035, -this.yer[1]); this.k.rotation.set(this.pitch, this.yaw, 0, "YXZ");
    if (Math.hypot(this.yer[0] - this.gh.x, -this.yer[1] - this.gh.z) > (this.icerde ? 3 : 32)) { this.gh.set(this.yer[0], this.goz, -this.yer[1]); this.golge(); }
  }
  /* ---- İçeri girince: göz alışması, avize, keskin gölge ---- */
  icPoz() { return this.icPozHam() * (this.sehir.asil?.d ? 0.8 - 0.32 * this.u.uGece.value : 0.86); }
  icPozHam() { return this.an === "gece" ? 0.78 : 1.45; }
  icKontrol(dt) {
    if (!this.ic) { this.icerde = false; return; } const p = this.k.position, v = this.ic.icerde(p.x, -p.z, p.y), uz = Math.hypot(p.x - this.sehir.merkez[0], p.z + this.sehir.merkez[1]);
    for (const m of this.icAg) m.visible = uz < 85;
    if (v !== !!this.icerde) { this.icerde = v; if (v) this.gh.set(...(([x, y]) => [x, p.y, -y])(this.sehir.asil.icMerkez || this.sehir.asil.T(9, 4.3))); else this.gh.set(p.x, p.y, p.z); this.k.near = v ? 0.07 : 0.25; this.k.updateProjectionMatrix(); this.golge(); }
    const as = this.sehir.asil, X = p.x - as.T(0, 0)[0], Y = -p.z - as.T(0, 0)[1]; this.ic.yak(!!v, v && !!as.s && X * as.s[0] + Y * as.s[1] < 7.1); const h = this.pozH * (v ? this.icPoz() : 1); this.g.toneMappingExposure += (h - this.g.toneMappingExposure) * Math.min(1, dt * 1.6); if (this.parla) { const q = ZAMAN[this.an].parla * (v ? 0.2 : 1); this.parla.strength += (q - this.parla.strength) * Math.min(1, dt * 1.6); }
  }
  /* ---- Rehberli ziyaret ---- */
  ziyaret() {
    if (!this.ziyaretVar) return; this.gir = null; this.o.enabled = false; this.o.autoRotate = false; this.donHaber?.(false); if (this.kip === "yuru") this.kipHaber?.("kus"); this.kip = "ziyaret"; this.tus = {}; this.dur = this.sehir.asil.ziyaret(); this.zOto = true; this.golge(); this.durak(0, true);
  }
  durak(i, ilk) {
    if (i < 0 || i >= this.dur.length) return this.ziyaretBitir(true); const d = this.dur[i], v = ([x, y, h]) => new THREE.Vector3(x, h, -y), son = this.k.position.clone(), yon = this.k.getWorldDirection(new THREE.Vector3()), geri = this.zi !== undefined && i < this.zi && !ilk;
    const yol = geri ? [v(d.yol.at(-1))] : d.yol.map(v), nok = ilk || geri ? [yol.at(-1)] : [son, ...yol]; if (ilk) nok.unshift(v(d.yol[0]));
    const e = nok.length > 1 ? new THREE.CatmullRomCurve3(nok, false, "centripetal") : null; this.zi = i; this.zz = { e, t: 0, sure: e ? Math.max(3.2, e.getLength() / 1.55) : 0.01, b0: ilk || geri ? v(d.bak) : son.clone().addScaledVector(yon, 4), b1: v(d.bak), nok, bek: 3 + d.yazi.length / 15, vardi: false }; if (ilk || geri) this.k.position.copy(nok[0]); this.ziyaretHaber?.({ i, n: this.dur.length, ad: d.ad, yazi: d.yazi, oto: this.zOto });
  }
  ziyaretAdim(dt) {
    const z = this.zz; if (!z) return; z.t = Math.min(1, z.t + dt / z.sure); const x = z.t, q = x * x * (3 - 2 * x), p = this.k.position; if (z.e) z.e.getPointAt(q, p);
    const b = (this.zb ||= new THREE.Vector3()), k = Math.min(1, x * 1.25), w = k * k * (3 - 2 * k); b.copy(z.b0).lerp(z.b1, w); if (z.e && z.e.getLength() > 5 && x < 0.86) { const i = z.e.getPointAt(Math.min(1, q + 2.2 / z.e.getLength())); i.y -= 0.12; const s = Math.sin(Math.min(1, x / 0.86) * Math.PI) * 0.85; b.lerp(i, s); }
    { const c = this.k, w = this.kap.clientWidth, h = this.kap.clientHeight, dar = w < 700; if (!c.view?.enabled || c.view.fullWidth !== w || c.view.fullHeight !== h) c.setViewOffset(w, h, dar ? 0 : -w * 0.13, dar ? h * 0.16 : h * 0.03, w, h); } // yazı kartı konuyu örtmesin
    if (x >= 1) { const t = (z.s = (z.s || 0) + dt); p.y += Math.sin(t * 0.55) * 0.0006; b.x += Math.sin(t * 0.21) * 0.1; b.y += Math.sin(t * 0.17) * 0.05; if (this.zOto && t > z.bek) return this.durak(this.zi + 1); } this.k.lookAt(b);
    if (!this.icerde && Math.hypot(p.x - this.gh.x, p.z - this.gh.z) > 30) { this.gh.copy(p); this.golge(); }
  }
  ziyaretBitir(kus) { this.k.clearViewOffset(); this.zz = null; this.zi = undefined; this.kip = "kus"; this.ziyaretHaber?.(null); if (kus) { const h = this.hedef(this.bakis); this.k.position.copy(h.c); this.o.target.copy(h.t); this.o.enabled = true; this.o.update(); this.gh.set(this.sehir.merkez[0], this.sehir.kh, -this.sehir.merkez[1]); this.icerde = false; this.golge(); } }
  basla() { if (this.calisiyor) return; this.calisiyor = true; this.saat.getDelta(); this.olc = { n: 0, t: 0 }; this.g.setAnimationLoop(() => this.kare()); }
  kare() {
    const ham = this.saat.getDelta(), dt = Math.min(ham, 0.05); this.u.uT.value += dt; if (!this.kurulu) return;
    if (this.gir) this.girisAdim(dt); else if (this.kip === "yuru") this.yuruAdim(dt); else if (this.kip === "ziyaret") this.ziyaretAdim(dt);
    else { this.donus(dt); this.o.update(dt); const s = this.sehir, p = this.k.position; p.y = this.yorAlt(p); const T = this.o.target, d = Math.hypot(T.x, T.z); if (d > R * 0.7) { T.x *= (R * 0.7) / d; T.z *= (R * 0.7) / d; } }
    this.icKontrol(dt); if (this.icBekle && !this.gir) this.icOrtam(); if (!this.icerde) this.bitkiler?.guncelle(this.k.position); this.canlandir(this.u.uT.value, dt); this.insan?.adim(dt, this.k.position); this.e.render(); const yo = this.yorCiz; this.yorCiz = this.yorOlc(ham);
    // Yavaş bilgisayarda çözünürlüğü kademeli düşür
    if (document.visibilityState === "visible" && ham < 0.5 && !yo) { const o = this.olc; o.n++; o.t += ham; if (o.t > 2.5) { const f = o.n / o.t; this.fps = f; if (f < 27 && this.cimenM?.count > 1800) this.cimenM.count >>= 1; else if (f < 27 && this.oran > 0.65) { this.oran = Math.max(0.65, this.oran * 0.8); this.boyut(); this.e.render(); } else if (f < 24 && this.sg.ao) this.sg.ao = false; else if (f < 24 && this.parla.enabled) this.parla.enabled = false; o.n = o.t = 0; } }
  }
  /** Ekran kartı bağlantısı koptuğunda her şeyi bırak; yerine yeni bir sahne kurulur */
  yokEt() { this.bitti = true; for (const h of this.bitkiler?.pis || []) h.dispose(); hepsiniUnut(); try { this.kapat(); } catch { /* bağlam zaten yok */ } this.boy.disconnect(); this.g.setAnimationLoop(null); this.g.dispose(); this.g.domElement.remove(); }
  kapat() {
    this.yor = null; this.yorBirak(); this.k.clearViewOffset(); this.cimenM = null; this.zz = null; this.ic = null; this.icBekle = false; this.icerde = false; this.k.near = 0.25; this.sira = (this.sira || 0) + 1; this.g.setAnimationLoop(null); this.calisiyor = false; this.kurulu = false; this.gir = null; this.tus = {}; if (this.insan) { this.insan.g.traverse((n) => { if (n.isSkinnedMesh) n.skeleton.dispose(); }); this.insan.g.removeFromParent(); this.insan = null; } if (!this.kok) return;
    const tut = new Set([...(this.bitkiler?.tut() || []), ...Object.values(this.sG || {}), this.kayaG, this.otG, this.cimG]); this.bitkiler?.birak(); this.kok.traverse((n) => { if (n.isInstancedMesh) n.dispose(); if (n.geometry && !tut.has(n.geometry)) n.geometry.dispose(); }); this.s.remove(this.kok); for (const t of this.atik || []) t.dispose(); this.kok = this.sehir = null;
  }
}
