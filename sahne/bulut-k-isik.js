// Türbe içi ışığı: parlayan camların yeri modelden bulunur, her cam alanına, yönüne ve uzaklığına göre içeri ışık yayar. Üçgen eklemez.
import * as THREE from "three";

const EN = 14;
// ad'ı verilen cam ağlarını pencerelere ayırır: [orta, içe bakan yön, alan]
function camlar(K, adlar, orta, icerlek) {
  const P = []; const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), u = new THREE.Vector3();
  for (const m of K.children) {
    if (!m.isMesh || !adlar.includes(m.name)) continue; const q = m.geometry.attributes.position, I = m.geometry.index, N = I ? I.count : q.count, at = (i) => (I ? I.getX(i) : i);
    for (let i = 0; i < N; i += 3) {
      a.fromBufferAttribute(q, at(i)); b.fromBufferAttribute(q, at(i + 1)); c.fromBufferAttribute(q, at(i + 2)); n.subVectors(b, a).cross(u.subVectors(c, a)); const A = n.length() / 2; if (A < 1e-5) continue; n.normalize();
      const p = new THREE.Vector3().add(a).add(b).add(c).divideScalar(3); if (n.dot(u.subVectors(orta, p)) < 0) n.negate(); P.push({ p, n: n.clone(), A });
    }
  }
  const G = [];
  for (const t of P) { let e = null, en = 0.85; for (const g of G) { if (g.n.dot(t.n) < 0.8 * g.n.length()) continue; const d = g.o.distanceTo(t.p); if (d < en) { en = d; e = g; } } if (!e) G.push((e = { o: t.p.clone(), n: new THREE.Vector3(), A: 0 })); e.o.multiplyScalar(e.A).addScaledVector(t.p, t.A).divideScalar(e.A + t.A); e.n.addScaledVector(t.n, t.A); e.A += t.A; }
  while (G.length > EN) { let x = 0, y = 1, en = 1e9; for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { const d = G[i].o.distanceTo(G[j].o) * (Math.min(G[i].A, G[j].A) + 0.2) * (1.4 - G[i].n.dot(G[j].n) / (G[i].n.length() * G[j].n.length())); if (d < en) { en = d; x = i; y = j; } } const g = G[x], h = G[y]; g.o.multiplyScalar(g.A).addScaledVector(h.o, h.A).divideScalar(g.A + h.A); g.n.add(h.n); g.A += h.A; G.splice(y, 1); }
  for (const g of G) { g.n.normalize(); g.o.addScaledVector(g.n, icerlek); } return G;
}

/** c: modelin icCanli nesnesi. M: malzemeler. cam: parlayan cam malzemelerinin adları. pen: elle verilen pencereler [[x,h,-y],[nx,nh,-ny],alan].
 *  guc: gün ışığı, renk: ışığın rengi, spot/nokta/ortam: eski ışıkların çarpanı, noktaRenk: lambaların rengi, taban: her yüze düşen dolaylı ışık, on: iç malzeme adlarının başı */
export function icIsik(c, K, n0, M, { cam = [], pen = [], orta, guc = 14, renk = "#eaf0f6", spot = 0.6, nokta = 0.45, ortam = 0.8, noktaRenk = null, icerlek = 0.12, taban = 0.035, gece = 0.03, haric = [], ton = {}, on = "ic" }) {
  for (const [a, t] of Object.entries(ton)) { const m = M[a]; if (!m) continue; const k = (m.userData.rk0 ||= m.color.clone()); m.color.copy(k).multiply(Array.isArray(t) ? new THREE.Color(...t) : new THREE.Color(t)); }
  const L = K.children.slice(n0).filter((q) => q.isPointLight), o3 = new THREE.Vector3(...orta), G = camlar(K, cam, o3, icerlek); for (const [p, n, A] of pen) G.push({ o: new THREE.Vector3(...p), n: new THREE.Vector3(...n).normalize(), A }); G.length = Math.min(G.length, EN);
  if (noktaRenk) for (const l of L) l.color.set(noktaRenk);
  const U = { uPk: { value: 0 }, uPt: { value: taban }, uPr: { value: new THREE.Color(renk) }, uPo: { value: Array.from({ length: EN }, (_, i) => (G[i] ? new THREE.Vector4(G[i].o.x, G[i].o.y, G[i].o.z, G[i].A) : new THREE.Vector4(0, -999, 0, 0))) }, uPn: { value: Array.from({ length: EN }, (_, i) => G[i]?.n || new THREE.Vector3(0, 1, 0)) } };
  const Q = Object.entries(M).filter(([a, m]) => a.startsWith(on) && m.isMeshStandardMaterial && !cam.includes(a) && !haric.includes(a)).map((q) => q[1]);
  for (const m of Q) {
    if (m.userData.pIsik) { Object.assign(m.userData.pIsik, U); m.needsUpdate = true; continue; } const T = (m.userData.pIsik = { ...U }), k = m.customProgramCacheKey(), es = m.onBeforeCompile;
    m.customProgramCacheKey = () => k + "|pIsik" + EN;
    m.onBeforeCompile = function (h, r) {
      es?.call(this, h, r); Object.assign(h.uniforms, T);
      h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPd;").replace("#include <project_vertex>", "#include <project_vertex>\nvPd = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vPd; uniform float uPk; uniform float uPt; uniform vec3 uPr; uniform vec4 uPo[${EN}]; uniform vec3 uPn[${EN}];`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        { vec3 nD = inverseTransformDirection(normal, viewMatrix); float e = uPt * (0.35 + 0.65 * max(nD.y, 0.0)); for (int i = 0; i < ${EN}; i++) { vec3 y = uPo[i].xyz - vPd; float d2 = dot(y, y) + 0.02; y *= inversesqrt(d2); e += uPo[i].w * max(dot(nD, y) * 0.86 + 0.14, 0.0) * max(-dot(uPn[i], y), 0.0) / (3.1416 * d2 + uPo[i].w); }
          reflectedLight.indirectDiffuse += uPr * (e * uPk) * BRDF_Lambert(material.diffuseColor); }`);
    };
    m.needsUpdate = true;
  }
  const z0 = c.zaman, o0 = c.ortam;
  c.zaman = function (z) { z0.call(this, z); const gc = z.gece > 0.7; if (!gc) { this.isik.userData.g *= spot; for (const l of L) l.userData.g *= nokta; } U.uPk.value = guc * (gc ? gece : z.gece > 0.1 ? 0.45 : 1); };
  if (o0) c.ortam = function () { const r = o0.call(this); for (const m of Q) m.envMapIntensity *= ortam; return r; };
  c.pencereler = G; return c;
}
