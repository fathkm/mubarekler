// Birbirine yakın türbeler tek çevre verisini paylaşır. Veriyi seçilen türbe tam ortaya gelecek biçimde kaydırır.
const bellek = new Map();
export const sahneIndir = (id) => indir(id);
async function indir(id) {
  if (!bellek.has(id)) { if (bellek.size > 3) bellek.delete(bellek.keys().next().value); bellek.set(id, (async () => { const c = await fetch(`veri/sahne/${id}.json.gz`); if (!c.ok) throw new Error(`Çevre verisi yok: ${id}`); let a = c.body; const b = new Uint8Array(await new Response(a).arrayBuffer()); if (b[0] === 0x7b) return JSON.parse(new TextDecoder().decode(b)); /* sunucu kendisi açmış olabilir */ return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).json(); })().catch((e) => { bellek.delete(id); throw e; })); }
  return bellek.get(id);
}
const yuv = (a) => Math.round(a * 10) / 10;
export async function sahneVerisi(t) {
  const v = await indir(t.sahne), [dx, dy] = t.kay || [0, 0]; if (!dx && !dy) return v;
  const d = (p) => { const r = new Array(p.length); for (let i = 0; i < p.length; i += 2) { r[i] = yuv(p[i] - dx); r[i + 1] = yuv(p[i + 1] - dy); } return r; }, uc = (l) => l.map(([a, b, ...e]) => [a - dx, b - dy, ...e]);
  const o = { ...v, alan: v.alan.map(([c, p, ...e]) => [c, d(p), ...e]), yol: v.yol.map((y) => { const z = y.slice(); z[3] = d(y[3]); return z; }), duvar: v.duvar.map(([a, b, p, ...e]) => [a, b, d(p), ...e]), agac: d(v.agac), cesme: d(v.cesme), minare: uc(v.minare), turbe: uc(v.turbe), su: v.su.map(([p, ...e]) => [d(p), ...e]), uzakYesil: v.uzakYesil.map(([p, ...e]) => [d(p), ...e]), uzakBina: v.uzakBina.map(([h, p, ...e]) => [h, d(p), ...e]), bina: [] };
  for (const b of v.bina) { const p = d(b.p); let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } const m = Math.max(Math.abs(x), Math.abs(y)) / (p.length / 2); if (m < 474) o.bina.push(b.ic ? { ...b, p, ic: b.ic.map(d) } : { ...b, p }); else if (!b.alt && b.tur !== "roof") o.uzakBina.push([b.h || (b.kat || 3) * 3.1, p]); }
  { // yükseklik ızgarasını yeni ortaya göre yeniden örnekle
    const { n, adim, yari, h } = v.arazi, s = (a) => Math.max(0, Math.min(n - 1.001, a)), y = new Array(h.length); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = s(i + dx / adim), z = s(j + dy / adim), a = x | 0, b = z | 0, f = x - a, g = z - b, k = b * n + a; y[j * n + i] = (h[k] * (1 - f) + h[k + 1] * f) * (1 - g) + (h[k + n] * (1 - f) + h[k + n + 1] * f) * g; } o.arazi = { n, adim, yari, h: y }; }
  return o;
}
