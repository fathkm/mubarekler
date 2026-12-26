// Ziyaretçiler: türbenin önünde dua edenler ve sokaktan geçenler
// Modeller: Microsoft Rocketbox (MIT), araclar/insan.html ile hazırlanır. Kimse belirli bir şahsı temsil etmez.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { rasgele } from "./dokular.js";

const AD = { hoca: "Male_Adult_15", genc: "Male_Adult_02", amca: "Male_Adult_03", ceketli: "Male_Adult_07", gomlekli: "Male_Adult_14", hanim: "Female_Adult_06", carsafli: "Female_Adult_10", kiz: "Female_Child_02" };
const BOY = { kiz: 0.8, hanim: 0.96, carsafli: 0.96 }, yuk = new GLTFLoader(), dok = new THREE.TextureLoader(), depo = {};

function modelAl(ad) {
  return (depo[ad] ||= (async () => {
    const d = "doku/insan/" + AD[ad], g = await yuk.loadAsync(d + ".glb"), mat = {};
    const ms = []; g.scene.traverse((n) => { if (n.isSkinnedMesh) ms.push(n); });
    // İçeride ayakkabı çıkarılır: ayak kemiklerine bağlı noktalar çorap rengine boyanır
    for (const m of ms) {
      const G = m.geometry, si = G.attributes.skinIndex, sw = G.attributes.skinWeight, c = new Float32Array(si.count), ayak = m.skeleton.bones.map((b) => /Foot|Toe/.test(b.name));
      for (let i = 0; i < si.count; i++) { let t = 0; for (let k = 0; k < 4; k++) if (ayak[si.getComponent(i, k)]) t += sw.getComponent(i, k); c[i] = t; } G.setAttribute("ayak", new THREE.BufferAttribute(c, 1)); G.userData.ortak = true;
    }
    await Promise.all([...new Set(ms.map((m) => m.material.name))].map(async (n) => {
      const t = await dok.loadAsync(`${d}_${n}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      for (const ic of [0, 1]) {
        const m = (mat[n + ic] = new THREE.MeshStandardMaterial({ map: t, roughness: n === "head" ? 0.68 : 0.9, ...(n === "opacity" ? { alphaTest: 0.42, side: THREE.DoubleSide } : {}) }));
        if (n === "opacity" && /Male_Adult_03/.test(d)) m.visible = false; // seyrek saç kartları kopuk leke gibi duruyordu
        if (ic) { m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float ayak; varying float vAyak;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvAyak = ayak;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vAyak;").replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.035, 0.036, 0.042), smoothstep(0.55, 0.75, vAyak));"); }; m.customProgramCacheKey = () => "corap"; }
      }
    }));
    return { g, mat };
  })().catch((e) => { delete depo[ad]; throw e; }));
}

const uzakD = (a, b, x, y) => { const X = b[0] - a[0], Y = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * X + (y - a[1]) * Y) / (X * X + Y * Y || 1))); return Math.hypot(x - a[0] - X * t, y - a[1] - Y * t); };

/** Kim, nerede duracak: elle verilen yerler (asil.insan) + türbenin önünde ve sokakta boş yerler */
export function yerlestir(s, engel = []) {
  const as = s.asil, r = rasgele(71), m = s.merkez, L = [], tur = as?.ziyaret ? as.ziyaret().map((d) => d.yol) : [], yol = tur.flatMap((y) => y.slice(1).map((q, i) => [y[i], q]));
  if (as) yol.push([[as.yuru[0], as.yuru[1]], [as.yuru[2], as.yuru[3]]]);
  const bos = (x, y, g = 0.55) => { if (as?.serbest?.(x, y) !== undefined || s.suda(x, y)) return false; for (let a = 0; a < 8; a++) if (s.bina(x + Math.cos(a * 0.785) * g, y + Math.sin(a * 0.785) * g)) return false; return !s.bina(x, y) && !(s.duvarHat || []).some((p) => p.some((q, i) => i && uzakD(p[i - 1], q, x, y) < g + 0.2)) && !engel.some((q) => Math.hypot(q[0] - x, q[1] - y) < q[2]); };
  for (const q of as?.insan?.() || []) L.push({ x: q[0], y: q[1], z: q[2], bak: q[3], d: q[4], ad: q[5], ic: q[6] });
  // Duranlar: girişe bakan taraftaki sert zemin
  const on = as ? [as.yuru[0] - m[0], as.yuru[1] - m[1]] : s.on, ol = Math.hypot(...on) || 1, ya = s.yari || 5, A = [];
  for (let i = 0; i < 1400; i++) {
    const a = r() * 6.283, u = ya * 0.55 + r() * (ya * 0.6 + 6), x = m[0] + Math.cos(a) * u, y = m[1] + Math.sin(a) * u, ye = s.yerde(x, y); if (ye === 3 || ye === 4 || ye === 5 || ye === 1 || !bos(x, y) || yol.some((k) => uzakD(...k, x, y) < 1.35)) continue;
    let e = 0; for (const [p, q] of [[1, 0], [0, 1]]) e = Math.max(e, Math.abs(s.h(x + p * 0.5, y + q * 0.5) - s.h(x - p * 0.5, y - q * 0.5))); if (e > 0.22) continue;
    A.push([u * 0.35 - 3.2 * ((Math.cos(a) * on[0] + Math.sin(a) * on[1]) / ol) + r() * 1.6, x, y]);
  }
  A.sort((a, b) => a[0] - b[0]); const kim = ["amca", "hanim", "genc", "carsafli", "gomlekli", "ceketli"], hedef = as?.insanOto ?? (as?.insan ? 2 : 4); let n = 0;
  for (const [, x, y] of A) { if (n >= hedef) break; if (L.some((q) => Math.hypot(q.x - x, q.y - y) < 1.25)) continue; L.push({ x, y, bak: m, d: n % 3 === 2 ? "bagli" : "dua", ad: kim[n] }); n++; if (n === 2) { const q = [0.62, -0.62].map((k) => [x + ((m[1] - y) / Math.hypot(m[0] - x, m[1] - y)) * k, y - ((m[0] - x) / Math.hypot(m[0] - x, m[1] - y)) * k]).find((q) => bos(...q, 0.35)); if (q) L.push({ x: q[0], y: q[1], bak: m, d: "dua", ad: "kiz" }); } }
  // Yürüyenler: yolun kenarında, önü açık en uzun parça
  const Y = []; for (const y of s.yollar) {
    const e = y.alan ? 0 : /primary|secondary|tertiary|residential|unclassified|living_street/.test(y.tur) ? y.en / 2 + 1.15 : Math.max(0, y.en / 2 - 0.8); if (y.kopru || /motorway|trunk/.test(y.tur)) continue;
    for (const yon of e ? [1, -1] : [1]) { let p = []; const bit = () => { if (p.length > 9) Y.push(p); p = []; };
      for (let i = 1; i < y.p.length; i++) { const [a, b] = [y.p[i - 1], y.p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.4) continue; const N = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; for (let d = 0; d < l; d += 1.5) { const x = a[0] + ((b[0] - a[0]) * d) / l + N[0] * e * yon, z = a[1] + ((b[1] - a[1]) * d) / l + N[1] * e * yon; if (Math.hypot(x - m[0], z - m[1]) < 62 && bos(x, z, 0.4) && s.yerde(x, z) !== 3 && !(p.length && Math.hypot(p.at(-1)[0] - x, p.at(-1)[1] - z) < 0.7)) p.push([x, z]); else if (Math.hypot(x - m[0], z - m[1]) >= 62 || !bos(x, z, 0.4)) bit(); } } bit(); }
  }
  Y.sort((a, b) => Math.min(...a.map((q) => Math.hypot(q[0] - m[0], q[1] - m[1]))) - Math.min(...b.map((q) => Math.hypot(q[0] - m[0], q[1] - m[1])))); const yk = ["ceketli", "gomlekli", "hanim", "hoca", "genc", "carsafli"], sec = [];
  for (const p of Y) { if (sec.length >= 5) break; const o = p[p.length >> 1]; if (sec.some((q) => q.some((k) => Math.hypot(k[0] - o[0], k[1] - o[1]) < 5))) continue; sec.push(p.slice(0, 40)); }
  sec.forEach((p, i) => L.push({ yol: p, d: "yuru", ad: yk[i], t0: r() })); return L;
}

export class Insanlar {
  constructor(sahne) { this.s = sahne; this.g = new THREE.Group(); this.L = []; }
  async kur(sehir, engel) {
    const yer = yerlestir(sehir, engel), M = {}; await Promise.all([...new Set(yer.map((y) => y.ad))].map(async (a) => { M[a] = await modelAl(a); })); this.sehir = sehir; const r = rasgele(5);
    for (const y of yer) {
      const { g, mat } = M[y.ad], o = clone(g.scene), k = new THREE.Group(), b = 0.01 * (0.985 + r() * 0.03); o.scale.multiplyScalar(b); k.add(o); k.name = y.ad; o.traverse((n) => { if (n.isSkinnedMesh) { n.material = mat[n.material.name + (y.ic ? 1 : 0)]; n.castShadow = true; n.receiveShadow = true; } });
      const mx = new THREE.AnimationMixer(o), klip = g.animations.find((q) => q.name === y.d), ak = mx.clipAction(klip); ak.timeScale = y.yol ? 1 : 0.55 + r() * 0.2; ak.play(); mx.setTime(r() * 2.5); const i = { ...y, k, mx, hiz: 0.84 * (BOY[y.ad] || 1), s: 0, yon: 1 };
      if (y.yol) { let u = 0; i.u = [0]; for (let j = 1; j < y.yol.length; j++) i.u.push((u += Math.hypot(y.yol[j][0] - y.yol[j - 1][0], y.yol[j][1] - y.yol[j - 1][1]))); i.s = y.t0 * u; this.konum(i, 1); } else { k.position.set(y.x, y.z ?? sehir.h(y.x, y.y), -y.y); k.rotation.y = Math.atan2(y.bak[0] - y.x, -(y.bak[1] - y.y)); }
      this.L.push(i); this.g.add(k);
    }
  }
  konum(i, w) {
    const T = i.u.at(-1); if (i.s >= T) { i.s = T; i.yon = -1; } if (i.s <= 0) { i.s = 0; i.yon = 1; } let j = 1; while (j < i.u.length - 1 && i.u[j] < i.s) j++;
    const a = i.yol[j - 1], b = i.yol[j], t = (i.s - i.u[j - 1]) / (i.u[j] - i.u[j - 1] || 1), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, d = Math.atan2((b[0] - a[0]) * i.yon, -(b[1] - a[1]) * i.yon); i.k.position.set(x, this.sehir.h(x, y), -y);
    let f = d - i.k.rotation.y; f = Math.atan2(Math.sin(f), Math.cos(f)); i.k.rotation.y += f * w; return Math.abs(f);
  }
  /** Yakındakiler kıpırdar, uzaktakiler durur; kameranın içinde kalan kişi çizilmez */
  adim(dt, k) {
    for (const i of this.L) {
      const p = i.k.position, u = Math.hypot(p.x - k.x, p.z - k.z), v = u < 150 && !(u < 0.7 && Math.abs(k.y - p.y - 1.2) < 1.3); i.k.visible = v; if (!v && u >= 150) continue;
      if (i.yol) { const f = this.konum(i, Math.min(1, dt * 3)); i.s += i.yon * i.hiz * dt * (f > 0.9 ? 0.15 : 1); } if (u < 70) i.mx.update(dt);
    }
  }
}
