// Uzak arazi: eğime, yüksekliğe, bakıya ve ilin iklimine göre kuru ot, toprak, kaya, çalı ve orman.
// Doku dosyası yok: her şey gölgelendiricide, zaten yüklü olan gürültü dokusundan (uAy) ve uydu renginden üretilir.
import * as THREE from "three";

const L = (h) => new THREE.Color(h); // sRGB yazılır, doğrusal saklanır
// bit: ağaç, çalı, yeşil ot, kaya payı (0-1). kuru: kuru ot, top: toprak, kaya, yes: yeşil ot, orm: orman tacı
const IKLIM = {
  karadeniz: { bit: [0.95, 0.75, 0.95, 0.1], kuru: "#8b8a5c", top: "#77664c", kaya: "#85827a", yes: "#64773b", orm: "#3f5530" },
  marmara: { bit: [0.62, 0.7, 0.62, 0.18], kuru: "#9c8f63", top: "#87725a", kaya: "#928d82", yes: "#74803f", orm: "#465935" },
  akdeniz: { bit: [0.4, 0.95, 0.35, 0.5], kuru: "#a6946a", top: "#93725a", kaya: "#a8a196", yes: "#7c8049", orm: "#4b5a36" },
  ic: { bit: [0.16, 0.5, 0.2, 0.42], kuru: "#ab976b", top: "#947b5f", kaya: "#978b7c", yes: "#868350", orm: "#4c5838" },
  guneydogu: { bit: [0.1, 0.42, 0.14, 0.62], kuru: "#b09a6d", top: "#977759", kaya: "#aca08c", yes: "#898350", orm: "#535b39" },
  dogu: { bit: [0.08, 0.3, 0.34, 0.6], kuru: "#a3926a", top: "#88735c", kaya: "#8b8278", yes: "#7f8350", orm: "#4c5838" },
};
const IL = {
  karadeniz: "Rize Trabzon Artvin Giresun Ordu Zonguldak Bartın Kastamonu Sinop Düzce Bolu Karabük Samsun",
  marmara: "İstanbul Bursa Kocaeli Sakarya Yalova Balıkesir Çanakkale Bilecik Kırklareli Edirne Tekirdağ Kütahya",
  akdeniz: "İzmir Aydın Muğla Manisa Antalya Mersin Adana Osmaniye Hatay Denizli Burdur Isparta Kahramanmaraş",
  guneydogu: "Mardin Diyarbakır Şanlıurfa Gaziantep Adıyaman Batman Siirt Şırnak Kilis",
  dogu: "Erzurum Kars Ağrı Van Bitlis Muş Bingöl Tunceli Elazığ Erzincan Ardahan Iğdır Hakkari Malatya Bayburt Gümüşhane",
};
export const iklim = (il) => IKLIM[Object.keys(IL).find((k) => IL[k].split(" ").includes(il)) || "ic"];
export const araziBilgi = (il) => { const q = iklim(il); return { uBit: { value: new THREE.Vector4(...q.bit) }, uKuru: { value: L(q.kuru) }, uTop: { value: L(q.top) }, uKaya: { value: L(q.kaya) }, uYes: { value: L(q.yes) }, uOrm: { value: L(q.orm) } }; };

// main'den önceye girer. AR_GOLGE tanımlıysa ağaçların yere düşen gölgesi de hesaplanır (telefonda kapalı). su: su/orman/yerleşim maskesi (r su, g orman, b yerleşim), uy: uydunun rengi, uv: uydu geldi mi
export const ARAZI = `
uniform vec4 uBit; uniform vec3 uKuru,uTop,uKaya,uYes,uOrm;
vec3 arH(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
// Taçlar: hücre başına en çok bir ağaç ya da çalı; yatık bakışta bakış yönünde (yv) uzar (st), yerde yassı leke değil ayakta duran öbek görünür; xy tepeden kaçış, z kubbe yüksekliği (0 = yer), w kendine özgü ton
vec4 arTac(vec2 q,float yog,vec2 yv,float st){ vec2 i=floor(q-.5); vec4 s=vec4(0.); for(int k=0;k<4;k++){ vec2 c=i+vec2(k&1,k>>1); vec3 h=arH(c); if(h.z>yog) continue; float r=.17+.3*fract(h.z*17.3+h.x); vec2 d=(q-c-.5-(h.xy-.5)*.5)/r*sqrt(st); d-=yv*dot(d,yv)*(1.-1./st); float t=1.-dot(d,d); if(t>s.z) s=vec4(d,t,fract(h.x*7.7+h.y)); } return s; }
void arazi(vec2 p,float H,vec3 N,vec3 V,vec3 G,vec3 uy,float uv,vec3 su,float fw,inout vec3 c,out vec2 eg){
  vec2 p2=mat2(.8,.6,-.6,.8)*p; float b1=texture2D(uAy,p*.00071+.13).r, b2=texture2D(uAy,p2*.0023+.37).r, b3=texture2D(uAy,p*.013+.11).r;
  // Pürüz: 7 m ve 1 m ölçeğinde eğim farkı, taçların kubbesi
  vec2 e1=vec2(texture2D(uAy,mat2(.8,.6,-.6,.8)*(p+vec2(6.,0.))*.0023+.37).r,texture2D(uAy,mat2(.8,.6,-.6,.8)*(p+vec2(0.,6.))*.0023+.37).r)-b2;
  vec2 e2=vec2(texture2D(uAy,(p+vec2(.9,0.))*.013+.11).r,texture2D(uAy,(p+vec2(0.,.9))*.013+.11).r)-b3;
  float sl=length(N.xz)/max(N.y,.2), ku=clamp(-N.z*1.6,-.5,.5), ys=su.b, on=smoothstep(.12,.6,su.g+(b2-.5)*.5)*step(.02,su.g);
  float ly=dot(uy,vec3(.2126,.7152,.0722)), vs=uv*smoothstep(.17,.045,ly), oy=mix(.5,smoothstep(.36,.64,b1*.55+b2*.45+ku*.16),.85);
  // Kaya: dik yerde, sırtlarda ve kurak iklimde; yatay katmanlı
  float kt=texture2D(uAy,vec2(dot(p,vec2(.7,.7))*.0031,H*.023+b2*.12)).r, ky=smoothstep(.02,.3,(sl-.42)*.9+(b2-.5)*.75+(b1-.5)*.35+uBit.w*.42-.11-vs*.35)*smoothstep(.06,.24,sl); ky=max(ky,uBit.w*.75*smoothstep(.54,.7,b3*.45+b2*.55))*(1.-ys);
  vec3 z=mix(uKuru,uTop,smoothstep(.42,.66,b2*.6+b3*.4)); z=mix(z,uYes,clamp(uBit.z*smoothstep(.3,.62,b1*.7+b2*.3+ku*.22)+vs*.3,0.,1.));
  z=mix(z,mix(vec3(ly),uy,.72)*mix(vec3(1.),z/max(dot(z,vec3(.2126,.7152,.0722)),.02)*.55+.45,.5)*.8,.5*uv);
  z=mix(z,uKaya*(.55+.75*kt),ky*.85); z*=.56+.44*b3+.38*b2;
  // Bitki: orman çokgeni, uydudaki koyuluk ve iklim birlikte; öbek öbek
  float ag=clamp(on*(.62+.7*(b2-.3))+vs*.62*(.45+oy)+(.22+.66*uBit.x)*smoothstep(.62-.4*uBit.x,.8-.25*uBit.x,oy+ku*.2)*mix(1.,smoothstep(.27,.12,ly),.75*uv),0.,.96)*(1.-ky*.75)*(1.-ys*.85);
  float ca=clamp(uBit.y*(.05+1.05*smoothstep(.38,.72,oy*.6+b2*.25+b3*.15))+on*.5+vs*.4,0.,.92)*(1.-ky*.45)*(1.-ys*.8);
  float yk=smoothstep(170.,480.,length(vViewPosition)); ag*=.4+.6*yk; ca*=.55+.45*yk; // yakında gerçek ağaçlar durur, yerdeki taçlar seyrelir
  vec2 gd=-G.xz/max(G.y,.3); gd*=min(1.,1.3/max(length(gd),.01));
  float s1=smoothstep(.45,1.5,fw/7.5), s2=smoothstep(.45,1.5,fw/3.2);
  vec2 wp=vec2(b3-.5,b3-e2.x-.5), yv=-normalize(V.xz+1e-4); float st=mix(1.,clamp(.62/max(dot(N,V),.05),1.,2.2),smoothstep(180.,520.,length(vViewPosition))); vec2 q1=p/7.5+wp*.35, q2=p2/3.2+7.+wp*.55, y2=mat2(.8,.6,-.6,.8)*yv; vec4 t1=s1<1.&&ag>.01?arTac(q1,ag,yv,st):vec4(0.), t2=s2<1.&&ca>.01?arTac(q2,ca,y2,st):vec4(0.);
  float g1=0.;
  #ifdef AR_GOLGE
  if(s1<1.&&ag>.01) g1=arTac(q1-gd*.34,ag,yv,st).z;
  #endif
  float  k1=mix(smoothstep(0.,.22,t1.z),ag*.72,s1), k2=mix(smoothstep(0.,.3,t2.z),ca*.55,s2);
  z*=1.-.5*mix(smoothstep(0.,.35,g1),ag*.45,s1)*(1.-k1);
  vec3 ck=mix(uOrm*1.25,uYes*.62,.35+.4*(t2.w-.5)), ak=uOrm*mix(.72+.6*t1.w,1.,s1)*(.8+.45*b2);
  z=mix(z,ck*mix(.5+.6*t2.z+.25*dot(t2.xy,y2)*(st-1.),.8,s2),k2*.9); z=mix(z,ak*mix(.42+.75*t1.z+.22*dot(t1.xy,yv)*(st-1.),.78,s1),k1);
  eg=-(e1*(.9+1.5*ky)+e2*(.35+.6*ky))*(1.-ys*.7)*(1.-k1*.6)+t1.xy*k1*.55*(1.-s1)+(t2.xy*mat2(.8,.6,-.6,.8))*k2*.4*(1.-s2)*(1.-k1);
  eg*=mix(.3,1.,smoothstep(.04,.5,dot(N,G))); // güneş yamacı yalayarak geçerken pürüz siyah-beyaz lekeye dönmesin
  c=mix(z,c*.8,ys*.6);
}
`;
