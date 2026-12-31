// İç mekân ışığı: pencereden düşen güneş lekeleri ve sandukaların dibindeki yumuşak gölge.
// Üçgeni yok denecek kadar azdır (parça başına iki üçgen); gece kendiliğinden söner.
import * as THREE from "three";

let cam, bulanik, yumusak;
const tuval = (n) => { const c = document.createElement("canvas"); c.width = c.height = n; return [c, c.getContext("2d")]; };
const doku = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
// Kayıtlı pencere: üç göz eninde, dört göz boyunda; kenarı hafif bulanık
const camT = () => (cam ||= (() => { const n = 128, [k, y] = tuval(n), [c, x] = tuval(n); y.fillStyle = "#000"; y.fillRect(0, 0, n, n); y.fillStyle = "#fff"; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) y.fillRect(16 + i * 33, 14 + j * 26, 28, 21); x.filter = "blur(2.2px)"; x.drawImage(k, 0, 0); return doku(c); })());
const golT = () => (bulanik ||= (() => { const n = 64, [k, y] = tuval(n), [c, x] = tuval(n); y.fillStyle = "#000"; y.fillRect(13, 13, 38, 38); x.filter = "blur(6px)"; x.drawImage(k, 0, 0); return doku(c); })());

// Açık kapıdan yere yayılan, kenarı yumuşak güneş
const yumT = () => (yumusak ||= (() => { const n = 64, [k, y] = tuval(n), [c, x] = tuval(n); y.fillStyle = "#000"; y.fillRect(0, 0, n, n); y.fillStyle = "#fff"; y.fillRect(11, 11, 42, 42); x.filter = "blur(4px)"; x.drawImage(k, 0, 0); return doku(c); })());

const dortgen = (at, p) => { const g = new THREE.BufferGeometry(), v = p.map((q) => at(...q)); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => v[i]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([[0, 0], [1, 0], [1, 1], [0, 1]].flatMap((q, i, A) => (i ? [] : [0, 1, 2, 0, 2, 3].flatMap((e) => A[e]))), 2)); return g; };

/**
 * canliYap'ın döndürdüğü nesneyi alır, ışık lekelerini ekler, aynı nesneyi geri verir.
 * cevre: içerideki yansıyan ışığın payı (1 = olduğu gibi). at: modelin iç ölçüsünden dünyaya; leke: [{ p: [[a,b,h] x4], g }]; golge: [{ m: [a,b], w, l, t, h, g }]
 */
export function gunlu(C, K, at, { leke = [], golge = [], renk = "#ffe6bd", cevre = 0, sahne = null } = {}) {
  const L = [];
  for (const { p, g = 0.5, yum = 0 } of leke) { const m = new THREE.Mesh(dortgen(at, p), new THREE.MeshBasicMaterial({ map: yum ? yumT() : camT(), color: renk, transparent: true, opacity: g, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.renderOrder = 3; m.userData.g = g; K.add(m); L.push(m); }
  for (const { m: [a, b], w, l, t = 0, h = 0.012, g = 0.55 } of golge) { const c = Math.cos(t), s = Math.sin(t), k = (x, y) => [a + x * c - y * s, b + x * s + y * c, h], X = l * 0.84, Y = w * 0.84, m = new THREE.Mesh(dortgen(at, [k(-X, -Y), k(X, -Y), k(X, Y), k(-X, Y)]), new THREE.MeshBasicMaterial({ map: golT(), transparent: true, opacity: g, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.renderOrder = 2; K.add(m); }
  const z0 = C.zaman; C.zaman = function (z) { z0.call(this, z); const k = z.gece > 0.1 ? 0 : 1; for (const m of L) { m.visible = !!k; m.material.opacity = m.userData.g * k; } };
  // Duvardan duvara seken ışık: fotoğraftaki loşluğa göre kısılır, pencere ve kandil ışığı öne çıkar
  if (cevre && sahne) { const o0 = C.ortam; C.ortam = function () { o0.call(this); const t = this.pm0?.texture; sahne.s.traverse((n) => { for (const m of n.material ? [].concat(n.material) : []) if (m.envMap === t && t) m.envMapIntensity = cevre; }); }; }
  return C;
}
/** Yere düşen pencere lekesi: m orta, w en, l boy, t yön (içe doğru), k eğim */
export const yerLeke = (a, b, w, l, t, { g = 0.5, h = 0.016, k = 0.25, yum = 0 } = {}) => { const c = Math.cos(t), s = Math.sin(t), q = (x, y) => { const e = x + y * k; return [a + e * -s + y * c, b + e * c + y * s, h]; }; return { p: [q(-w / 2, -l / 2), q(w / 2, -l / 2), q(w / 2, l / 2), q(-w / 2, l / 2)], g, yum }; };
