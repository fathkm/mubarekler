// Şehir simgelerinde taş ve tuğla örgüsü: blok ton farkı ve derzler gölgelendiricide çizilir; üçgen ve doku eklenmez. Yalnız yakın görünüşte kullanılır, uzaklaştıkça söner.
// Hangi duvarın hangi örgüyü alacağı köşe renginden bulunur; tür numarası kaplama koordinatına (uv.y + 64 * tür) yazılır. Yalnız düz ve dik yüzler örülür.
import * as T3 from "three";
import { simgeAg, CAMI } from "./simge-yap.js";

const EN = 4, oran = (r) => { const t = r[0] + r[1] + r[2] || 1; return [r[0] / t, r[1] / t]; }, uzak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const bul = (L, r) => { const o = oran(r); let e = 0, m = 0.0045; L.forEach((k, i) => k.renk.forEach((c) => { const d = uzak(oran(c), o); if (d < m) { m = d; e = i + 1; } })); return e; };

/* tür: { renk: [köşe renkleri], sira: sıra yüksekliği (m), boy: ortalama blok boyu, derz: genişlik, koyu: derz koyuluğu,
          yama: lekelerin boyu (m), yk: lekelerin, sk: sıraların blok rengine etkisi (0..1), kir: düşey akıntı, ton: [[pay, r, g, b] x 4] ortalamaya göre taş renkleri } */
/** Yakında orgu'nun parça parça duvarı yerine tek yüzey: renk farkını gölgelendirici verir */
export const tasTakim = (t, L, ac) => { if (!ac) return t; const { orgu, delikli, S } = t; t.orgu = (a, b, h0, h1, P, r, o = {}) => (bul(L, r) ? delikli(S, a, b, [h0, h1], P, r, o.ic ?? 0.4) : orgu(a, b, h0, h1, P, r, o)); return t; };

function isaretle(Y, L) { // köşe başına tür; komşu köşelerin yönü değişiyorsa (dönel yüzey) örülmez
  const n = Y.p.length / 3, T = new Uint8Array(n), bellek = new Map(); for (let i = 0; i < n; i++) { if (Math.abs(Y.n[i * 3 + 1]) > 0.2) continue; const a = Y.c[i * 3], b = Y.c[i * 3 + 1], c = Y.c[i * 3 + 2], k = `${a.toFixed(3)},${b.toFixed(3)},${c.toFixed(3)}`; if (!bellek.has(k)) bellek.set(k, bul(L, [a, b, c])); T[i] = bellek.get(k); }
  for (let i = 0; i < Y.i.length; i += 3) { const [a, b, c] = [Y.i[i], Y.i[i + 1], Y.i[i + 2]], f = (p, q) => Y.n[p * 3] * Y.n[q * 3] + Y.n[p * 3 + 1] * Y.n[q * 3 + 1] + Y.n[p * 3 + 2] * Y.n[q * 3 + 2] < 0.999; if (f(a, b) || f(b, c)) T[a] = T[b] = T[c] = 0; }
  for (let i = 0; i < n; i++) if (T[i]) Y.u[i * 2 + 1] += 64 * T[i];
}

const KOSE = `vec3 tN=mat3(modelMatrix)*normal; vec2 tT=normalize(vec2(tN.z,-tN.x)+vec2(1e-6,0.)); vec3 tP=(modelMatrix*vec4(position,0.)).xyz; vTs=vec3(dot(tP.xz,tT),tP.y,floor((uv.y+16.)/64.));`;
const BASLIK = `varying vec3 vTs; uniform vec4 uTa[${EN}],uTb[${EN}],uTw[${EN}]; uniform vec3 uTr[${EN * 4}];
float tH(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float tJ(float c,float r){ return tH(vec2(c,r+11.))*.36-.18; } // düşey derz yerinin kayması
float tG(vec2 p){ vec2 i=floor(p),f=fract(p); f*=f*(3.-2.*f); return mix(mix(tH(i),tH(i+vec2(1,0)),f.x),mix(tH(i+vec2(0,1)),tH(i+vec2(1,1)),f.x),f.y); }`;
const ORGU = `#include <color_fragment>
{ int k=int(vTs.z+.5)-1; if(k>=0){ vec4 A=uTa[k],B=uTb[k],W=uTw[k]; vec2 q=vTs.xy+vec2(500.,60.), fw=fwidth(vTs.xy); float px=max(fw.x,fw.y);
  float r=floor(q.y/A.x), rh=tH(vec2(r,3.+float(k))), b=A.y*(.75+.5*rh), x=q.x/b+rh*7.3, c=floor(x), s0=c+tJ(c,r), s1=c+1.+tJ(c+1.,r); if(x<s0){ c-=1.; s1=s0; s0=c+tJ(c,r); } else if(x>s1){ c+=1.; s0=s1; s1=c+1.+tJ(c+1.,r); }
  float dx=min(x-s0,s1-x)*b, dy=min(fract(q.y/A.x),1.-fract(q.y/A.x))*A.x;
  float yk=1.-smoothstep(.3,.95,px/A.x), h=tH(vec2(c,r)+float(k)*17.), n=.65*tG(q/B.x)+.35*tG(q/B.x*2.7+9.), p=mix(mix(h,rh,B.z),smoothstep(.2,.8,n),B.y);
  vec3 ton=p<W.x?uTr[k*4]:p<W.y?uTr[k*4+1]:p<W.z?uTr[k*4+2]:uTr[k*4+3]; ton*=.93+.14*tH(vec2(r,c)+5.);
  vec3 orta=mix(vec3(1.),vec3(.86+.28*n),B.y); float d=min(dx,dy), cz=(1.-smoothstep(A.z*.5,A.z*.5+px,d))*min(1.,A.z*1.6/(A.z+px));
  diffuseColor.rgb*=mix(orta,ton*(1.-A.w*cz),yk)*(1.-B.w*smoothstep(.45,.85,tG(vec2(q.x*.9,q.y*.13)))); } }`;

/** simgeAg gibi; ac doğruysa taş yığını örgülü gereçle çizilir */
export function tasAg(t, sahne, ad, L, ac) {
  if (ac) isaretle(t.S, L); const g = simgeAg(t, sahne, ...CAMI); if (!ac) return g;
  const asil = sahne.smgMat[CAMI[0]][0], m = (sahne.smgTas ||= {})[ad] ||= (() => {
    const v4 = (f) => Array.from({ length: EN }, (_, i) => new T3.Vector4(...(L[i] ? f(L[i]) : [1, 1, 0, 0]))), kum = (k) => { let s = 0; return k.ton.map((c) => (s += c[0])); };
    const u = { uTa: v4((k) => [k.sira, k.boy, k.derz ?? 0.02, k.koyu ?? 0.4]), uTb: v4((k) => [k.yama ?? 4, k.yk ?? 0.3, k.sk ?? 0, k.kir ?? 0]), uTw: v4(kum), uTr: Array.from({ length: EN * 4 }, (_, i) => new T3.Vector3(...(L[i >> 2]?.ton[i % 4]?.slice(1) || [1, 1, 1]))) };
    const k = new T3.MeshStandardMaterial(); k.copy(asil); k.onBeforeCompile = (h, r) => { asil.onBeforeCompile.call(k, h, r); for (const a in u) h.uniforms[a] = { value: u[a] }; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vTs;").replace("#include <begin_vertex>", `#include <begin_vertex>\n${KOSE}`); h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>\n${BASLIK}`).replace("#include <color_fragment>", ORGU); }; k.customProgramCacheKey = () => "simge-tas"; return k;
  })();
  g.children[0].material = m; return g;
}
