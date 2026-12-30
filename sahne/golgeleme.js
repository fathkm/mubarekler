// Köşe ve temas gölgesi (SSAO), ardından fotoğraf benzeri renk eğrisi
import * as THREE from "three";
import { Pass, FullScreenQuad } from "three/addons/postprocessing/Pass.js";

// Kimi ekran kartı (Intel) yüzey kenarlarında gölge haritasını ve komşu piksele bakan pürüz hesabını şaşırıyor: gölgede beyaz, yüzeylerde siyah noktacıklar. Harita hep ve sabit düzeyde okunur; pürüze normal türevi eklenmez; sayı olmayan sonuç (bitlerinden anlaşılır) yüzeyin kendi rengine döner.
{ const C = THREE.ShaderChunk, a = "shadowmap_pars_fragment"; C[a] = C[a].replace("texture2D( depths, uv )", "textureLod( depths, uv, 0. )").replace("if ( frustumTest ) {", "{").replace("return mix( 1.0, shadow, shadowIntensity );", "return frustumTest ? mix( 1.0, shadow, shadowIntensity ) : 1.0;"); if (!C.opaque_fragment.includes("uSay")) C.opaque_fragment += "\n{ /*uSay*/ vec3 q = gl_FragColor.rgb; uvec3 b = floatBitsToUint( q ) & 0x7f800000u; if ( max( b.x, max( b.y, b.z ) ) == 0x7f800000u ) q = clamp( diffuseColor.rgb, 0., 1. ) * .7; gl_FragColor.rgb = clamp( q, 0., 12. ); }"; C.lights_physical_fragment = C.lights_physical_fragment.replace("max( max( dxy.x, dxy.y ), dxy.z )", "0.0"); }

// Hava perdesi: ilk 180 m'ye dokunmaz, ötesinde uzaklıkla düzgün artar (FogExp2 orta uzaklıkta çok zayıf kalıyordu)
THREE.ShaderChunk.fog_fragment = THREE.ShaderChunk.fog_fragment.replace("exp( - fogDensity * fogDensity * vFogDepth * vFogDepth )", "exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - fogDensity * .2 * max( 0., vFogDepth - 180. ) )");

const V = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";
const ORTAK = "uniform sampler2D tD; uniform mat4 uPi; varying vec2 vUv; vec3 yer(vec2 u){ float d=texture2D(tD,u).r; vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }";

export class SahneGecisi extends Pass {
  constructor(s, k) {
    super(); this.s = s; this.k = k; this.needsSwap = true; this.ao = true;
    this.h = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.h.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.a = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.b = this.a.clone();
    this.u = { tD: { value: this.h.depthTexture }, uPi: { value: new THREE.Matrix4() }, uP: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() } };
    const M = (f, u) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: f, depthTest: false, depthWrite: false }));
    this.q1 = M(`${ORTAK} uniform mat4 uP; uniform vec2 uPx;
      void main(){ float d=texture2D(tD,vUv).r; if(d>=.99999){ gl_FragColor=vec4(1.); return; } vec3 p=yer(vUv);
        vec3 sa=yer(vUv+vec2(uPx.x,0.))-p, so=p-yer(vUv-vec2(uPx.x,0.)), yu=yer(vUv+vec2(0.,uPx.y))-p, as=p-yer(vUv-vec2(0.,uPx.y));
        vec3 n=normalize(cross(abs(sa.z)<abs(so.z)?sa:so,abs(yu.z)<abs(as.z)?yu:as));
        float uz=-p.z, a0=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), t=0.;
        for(int i=0;i<10;i++){ float f=(float(i)+.5)/10., r=f*f, a=a0+float(i)*2.39996; float R=i<5?.42:1.5; R=max(R,uz*.012);
          vec2 u=vUv+vec2(cos(a)*uP[0][0],sin(a)*uP[1][1])*.5*min(R*(i<5?f*2.:f)/uz,.16); vec3 q=yer(u)-p; float l=length(q)+1e-4; t+=max(dot(n,q)/l-.09-uz*.0006,0.)*smoothstep(R*1.6,R*.3,l); }
        gl_FragColor=vec4(pow(clamp(1.-t*.2,0.,1.),1.5),clamp(uz/200.,0.,1.),0.,1.); }`, this.u);
    this.ub = { tA: { value: null }, uY: { value: new THREE.Vector2() } };
    this.q2 = M(`uniform sampler2D tA; uniform vec2 uY; varying vec2 vUv; void main(){ vec2 c=texture2D(tA,vUv).rg; float s=c.r*1.2,w=1.2; for(int i=-3;i<=3;i++){ if(i==0) continue; vec2 q=texture2D(tA,vUv+uY*float(i)).rg; float k=exp(-abs(q.g-c.g)*(900./(1.+c.g*40.)))*(1.-abs(float(i))*.18); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/w,c.g,0.,1.); }`, this.ub);
    this.uc = { tR: { value: this.h.texture }, tA: { value: null }, uAo: { value: 1 }, uSis: { value: 0 } };
    // Komşularından parlak ya da koyu kalan tek piksel (parlakta ikili de) hatalıdır, komşularına çekilir; çizgi ve desen etkilenmez
    // Gölge tam siyaha değil sıcak bir koyuya gider; uzakta sise karışır
    this.q3 = M("uniform sampler2D tR,tA; uniform float uAo,uSis; varying vec2 vUv; void main(){ vec4 c=texture2D(tR,vUv); ivec2 P=ivec2(gl_FragCoord.xy), U=textureSize(tR,0)-1; vec3 n0=vec3(1e4), n1=vec3(0.), n2=vec3(0.); for(int i=0;i<9;i++){ if(i==4) continue; vec3 q=texelFetch(tR,clamp(P+ivec2(i%3-1,i/3-1),ivec2(0),U),0).rgb; n0=min(n0,q); n2=max(n2,min(n1,q)); n1=max(n1,q); } c.rgb=clamp(c.rgb,n0*.88,n2*1.12); vec2 a=texture2D(tA,vUv).rg; float g=mix(1.,a.r,uAo*(1.-smoothstep(.45,1.,a.g))); c.rgb*=mix(vec3(g*g*.15+g*.85),vec3(g),vec3(.0,.5,1.)); float l=dot(c.rgb,vec3(.2126,.7152,.0722)); c.rgb=max(mix(vec3(l),c.rgb,1.1),0.); c.rgb*=pow(max(l,1e-4)/.22,.25)*1.12; c.rgb*=mix(vec3(.955,1.,1.065),vec3(1.025,1.,.965),smoothstep(.03,.5,l)); gl_FragColor=vec4(c.rgb,1.); }", this.uc);
  }
  setSize(w, h) { this.h.setSize(w, h); const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); this.a.setSize(a, b); this.b.setSize(a, b); this.u.uPx.value.set(1 / w, 1 / h).multiplyScalar(2); }
  render(g, yaz) {
    g.setRenderTarget(this.h); g.clear(); g.render(this.s, this.k); this.uc.uAo.value = this.ao ? 1 : 0;
    if (this.ao) { this.u.uPi.value.copy(this.k.projectionMatrixInverse); this.u.uP.value.copy(this.k.projectionMatrix); g.setRenderTarget(this.a); this.q1.render(g); this.ub.tA.value = this.a.texture; this.ub.uY.value.set(1 / this.a.width, 0); g.setRenderTarget(this.b); this.q2.render(g); this.ub.tA.value = this.b.texture; this.ub.uY.value.set(0, 1 / this.a.height); g.setRenderTarget(this.a); this.q2.render(g); }
    this.uc.tA.value = this.a.texture; g.setRenderTarget(this.renderToScreen ? null : yaz); this.q3.render(g);
  }
}

/** Son renk: ton eğrisinden sonra koyular derinleşir, renkler canlanır. Soluk taş az, yeşil, gök ve çini daha çok doyar; parlaklar yanmaz */
export const RENK = { uCan: { value: 1.5 }, uKoyu: { value: 0.85 } };
export function renkKat(cikis) {
  Object.assign(cikis.uniforms, RENK); const m = cikis.material; m.uniforms = cikis.uniforms; const son = "// color space"; if (!m.fragmentShader.includes(son)) { console.warn("renk katmanı eklenemedi"); return; }
  m.fragmentShader = m.fragmentShader.replace("precision highp float;", "precision highp float;\n\t\tuniform float uCan,uKoyu;").replace(son, `{ vec3 c=pow(clamp(gl_FragColor.rgb,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.2126,.7152,.0722)), o=l+l*(1.-l)*(1.-l)*.42*uKoyu, h=mix(l,o,smoothstep(.12,.34,l)); h=mix(h,h*h/(h+.07)*1.07,uKoyu*smoothstep(.5,.0,l)); h=mix(h,h*h*(3.-2.*h),uKoyu*.3*smoothstep(.25,.6,l)); c*=h/max(l,1e-3);
			float mx=max(c.r,max(c.g,c.b)), mn=min(c.r,min(c.g,c.b)), d=(mx-mn)/max(mx,1e-3), kz=smoothstep(.2,.5,c.r-max(c.g,c.b)); c=mix(vec3(h),c,mix(mix(1.+(uCan-1.)*.7,uCan,smoothstep(.05,.25,d))*(1.-.27*smoothstep(.5,.92,d)),.93,kz))*(1.-.2*kz); /* kırmızı halı ve örtü parlamaz, derinleşir */ float t=max(c.r,max(c.g,c.b)); if(t>1.) c=mix(c/t,vec3(1.),(1.-1./t)*.35); gl_FragColor.rgb=pow(max(c,0.),vec3(2.2)); }
			// color space`);
}
