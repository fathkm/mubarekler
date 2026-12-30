// Kesme taş yüzeyin yaşlanması: ince tane, yer yer liken, düşey yağmur izi. Dünya ölçüsünde ekran kartında hesaplanır; ek doku belleği istemez.
// Ahlat ve Bitlis kümbetleri kullanır. Desen yalnız leke ve tanedir, biçim içermez.
import * as THREE from "three";
const GL = `
float yH(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float yN(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(yH(i),yH(i+vec3(1,0,0)),f.x),mix(yH(i+vec3(0,1,0)),yH(i+vec3(1,1,0)),f.x),f.y),mix(mix(yH(i+vec3(0,0,1)),yH(i+vec3(1,0,1)),f.x),mix(yH(i+vec3(0,1,1)),yH(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
/** m: malzeme (isle'den geçmiş olabilir); tane, liken, iz: 0-1 etkiler; ton: genel renk çarpanı; doygun: liken yalnız boz taşta çıksın (tepe renginin doygunluğuna bakar); lk: liken rengi; keskin: 1 ise leke kenarı pütürlü ve keskin (yakından bakılan yerler) */
export function yaslandir(m, { tane = 0.3, liken = 0.4, iz = 0.25, ton = [1, 1, 1], doygun = 0, lk = [0.56, 0.52, 0.42], keskin = 0 } = {}) {
  const eski = m.onBeforeCompile, ank = m.customProgramCacheKey.call(m), U = { uYs: { value: new THREE.Vector4(tane, liken, iz, doygun) }, uYt: { value: new THREE.Vector3(...ton) }, uYl: { value: new THREE.Vector3(...lk) }, uYk: { value: keskin } };
  m.onBeforeCompile = (h, g) => {
    eski?.call(m, h, g); Object.assign(h.uniforms, U);
    h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vYp;").replace("#include <project_vertex>", "#include <project_vertex>\nvYp=(modelMatrix*vec4(transformed,1.)).xyz+vec3(300.,40.,300.);");
    h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vYp; uniform vec4 uYs; uniform vec3 uYt,uYl; uniform float uYk;" + GL)
      .replace("#include <color_fragment>", `#include <color_fragment>
        { float uz=1.-smoothstep(9.,30.,length(vViewPosition)), a=yN(vYp*1.15), b=yN(vYp*4.7+7.), c=yN(vYp*17.+3.), d=mix(.5,yN(vYp*61.),uz), s=1.;
          #ifdef USE_COLOR
            float mx=max(vColor.r,max(vColor.g,vColor.b)), mn=min(vColor.r,min(vColor.g,vColor.b)); s=mix(1.,1.-smoothstep(.35,.66,(mx-mn)/max(mx,.01)),uYs.w);
          #endif
          diffuseColor.rgb*=uYt*(1.+uYs.x*((a-.5)*.45+(b-.5)*.5+(c-.5)*.75+(d-.5)*.9));
          float l=smoothstep(.5,.72,a*.42+b*.36+c*.22)*(.55+.45*smoothstep(.35,.6,c*.5+d*.5))*uYs.y*s; if(uYk>0.){ float e=mix(.5,yN(vYp*173.+11.),1.-smoothstep(3.,9.,length(vViewPosition))); l=mix(l,smoothstep(.515,.6,a*.34+b*.24+c*.18+d*.15+e*.09)*uYs.y*s*(.7+.6*c),uYk); }
          float y=dot(diffuseColor.rgb,vec3(.3333));
          diffuseColor.rgb=mix(diffuseColor.rgb,uYl*(.75+.5*c)*mix(1.,y/.3,.35),clamp(l,0.,.92));
          float k=yN(vec3(vYp.x*2.6,vYp.y*.22,vYp.z*2.6)); diffuseColor.rgb*=1.-uYs.z*smoothstep(.52,.86,k)*(.6+.4*b); }`);
  };
  m.customProgramCacheKey = () => ank + "yas"; return m;
}
