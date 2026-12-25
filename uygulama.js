(async () => {
  const $ = (s) => document.querySelector(s), kacir = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // "hudayi" yazınca "Hüdâyî" bulunsun
  const sade = (s) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/\u2011/g, "-").normalize("NFD").replace(/[\u0300-\u036f'’]/g, "");
  const sakin = matchMedia("(prefers-reduced-motion: reduce)"), dar = matchMedia("(max-width: 760px)");
  const uyar = (m, sure) => { const u = $("#uyari"); u.textContent = m; u.hidden = false; clearTimeout(uyar.z); if (sure) uyar.z = setTimeout(() => (u.hidden = true), sure); };
  const TURAD = { sahabe: "Sahabe", evliya: "Evliya ve âlim", padisah: "Padişah", hanedan: "Hanedan", devlet: "Devlet adamı", makam: "Makam" };
  const RENK = { sahabe: "#8ff0d8", evliya: "#ffd58a", padisah: "#ff9d7e", hanedan: "#ffb9a3", devlet: "#b9d4f5", makam: "#cfeec2" };

  /* ---------- Veri ---------- */
  let V;
  try { V = await (await fetch("veri/ozet.json")).json(); } catch { return uyar("Türbe listesi yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin."); }
  const ILLER = V.iller, T = V.t.map(([id, ad, tamAd, semt, il, tur, yy, vefat, lon, lat, bilgi, resim, yol, yaklasik], no) => {
    const i = ILLER[il][0]; return { no, id, ad, tamAd, semt, il: i, ilSlug: ILLER[il][1], tur: V.tur[tur], yy, vefat, konum: [lon, lat], bilgi, resim, yol, yaklasik, ara: sade([ad, tamAd, semt, i, yol, yy ? `${yy}. yüzyıl ${yy}. asır` : "", vefat, TURAD[V.tur[tur]]].join(" ")) };
  });
  const BUL = new Map(T.map((t) => [t.id, t])), ilBellek = new Map();
  const ayrinti = async (t) => { if (!ilBellek.has(t.ilSlug)) ilBellek.set(t.ilSlug, fetch(`veri/il/${t.ilSlug}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { ilBellek.delete(t.ilSlug); throw e; })); const D = await ilBellek.get(t.ilSlug), d = D[t.id]; tamamla(d); return [d, D]; };
  const KIP = { acik: "acik", cephe: "mescid", cati: "mescid" };
  function tamamla(t) { // kısa kayıtlarda eksik alanlar
    if (t.y) { t.model ||= KIP[t.y.tip] || "kubbeli"; t.olcek ||= Math.max(0.4, Math.min(1.3, Math.max(...t.y.p.map((q) => Math.hypot(...q))) / (t.model === "kubbeli" ? 8 : 12))); t.yon ??= 200; }
    t.menkibeler ||= []; t.farklar ||= []; t.yatanlar ||= { liste: [] }; t.hayat ||= []; t.turbe ||= []; t.kaynaklar ||= [];
  }
  const uzak = (a, b) => Math.hypot((a[0] - b[0]) * 111.32 * Math.cos((a[1] * Math.PI) / 180), (a[1] - b[1]) * 110.95);
  const mesafe = (k) => (k < 1 ? `${Math.max(10, Math.round(k * 100) * 10)} m` : `${k < 10 ? k.toFixed(1).replace(".", ",") : Math.round(k)} km`);
  const resim = (t, b) => (t.resim ? `veri/resim/${b ? "k/" : ""}${t.resim === 1 ? t.id : t.resim}.webp` : "");
  const kandil = (t) => `<svg class="kandil" aria-hidden="true" viewBox="0 0 32 32" style="color:${RENK[t.tur]}"><path d="M16 3v6M10.5 9.5h11l-2 3.2c3.6 2 4.8 6 2.4 9L18.5 25h-5l-3.4-3.3c-2.4-3-1.2-7 2.4-9zM13 28h6"/></svg>`;

  /* ---------- Harita ---------- */
  let secili = null, tur = "", il = "", yy = 0, hazir = false, sahneAcik = false;
  let I = { zemin: [23.9, 34.3, 47.1, 43.6], iller: { type: "FeatureCollection", features: [] } };
  const ilSoz = fetch("veri/iller.json").then((r) => r.json()).then((v) => (I = v)).catch(() => {});
  await ilSoz;
  const [x0, y0, x1, y1] = I.zemin, say = new Map(); for (const t of T) say.set(t.il, (say.get(t.il) || 0) + 1);
  const omt = (id, type, layer, ek) => ({ id, type, source: "omt", "source-layer": layer, ...ek }), sinif = (...s) => ["in", ["get", "class"], ["literal", s]];
  const adAl = ["coalesce", ["get", "name:tr"], ["get", "name"]], gir = (z, a, b) => ["interpolate", ["linear"], ["zoom"], z, 0, z + 1.2, a, ...(b ? b : [])];
  const TURKIYE = [[25.6, 35.7], [44.9, 42.2]], renkIfade = ["match", ["get", "tur"], ...Object.entries(RENK).flat(), "#ffd58a"];
  if (!window.maplibregl) uyar("Harita yüklenemedi. Listeden gezmeye devam edebilirsiniz.");
  const kose = () => (dar.matches ? { left: 0, right: 0, top: 70, bottom: 120 } : { left: document.body.classList.contains("listeKapali") ? 0 : 390, right: 0, top: 40, bottom: 110 });
  let harita = null;
  try { harita = window.maplibregl && new maplibregl.Map({
    container: "harita", bounds: TURKIYE, fitBoundsOptions: { padding: dar.matches ? 6 : { left: 400, right: 20, top: 40, bottom: 120 } }, minZoom: 2.6, maxZoom: 19, maxPitch: 0, dragRotate: false, pitchWithRotate: false, touchPitch: false, renderWorldCopies: false, fadeDuration: 120, antialias: false,
    pixelRatio: Math.min(devicePixelRatio || 1, 2), maxBounds: dar.matches ? [[x0 - 12, y0 - 17], [x1 + 12, y1 + 15]] : [[x0 - 16, y0 - 6], [x1 + 4, y1 + 5]], attributionControl: { compact: true },
    locale: { "NavigationControl.ZoomIn": "Yaklaştır", "NavigationControl.ZoomOut": "Uzaklaştır", "AttributionControl.ToggleAttribution": "Harita kaynakları" },
    style: {
      version: 8, glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: {
        omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
        zemin: { type: "image", url: "veri/zemin.webp", coordinates: [[x0, y1], [x1, y1], [x1, y0], [x0, y0]] },
        iller: { type: "geojson", data: I.iller, tolerance: 0.6 },
        cizgi: { type: "geojson", data: I.cizgi || I.iller, tolerance: 0.3 },
        ilad: { type: "geojson", data: { type: "FeatureCollection", features: I.iller.features.map((f) => ({ type: "Feature", properties: { ad: f.properties.ad, n: say.get(f.properties.ad) || 0 }, geometry: { type: "Point", coordinates: [f.properties.x, f.properties.y] } })) } }
      },
      layers: [
        { id: "arka", type: "background", paint: { "background-color": ["interpolate", ["linear"], ["zoom"], 8, "#0a1c30", 10, "#17354c"] } },
        { id: "zemin", type: "raster", source: "zemin", maxzoom: 11.5, paint: { "raster-opacity": ["interpolate", ["linear"], ["zoom"], 9, 1, 11.2, 0], "raster-fade-duration": 0 } },
        omt("yesil", "fill", "landcover", { minzoom: 9.5, filter: sinif("wood", "grass"), paint: { "fill-color": "#1a4048", "fill-opacity": gir(9.5, 0.75) } }),
        omt("kabristan", "fill", "landuse", { minzoom: 11, filter: sinif("cemetery"), paint: { "fill-color": "#245a55", "fill-opacity": 0.8 } }),
        omt("su", "fill", "water", { minzoom: 8, paint: { "fill-color": "#0a1c30", "fill-opacity": gir(8.4, 1) } }),
        { id: "ilyuz", type: "fill", source: "iller", maxzoom: 9, paint: { "fill-color": "#7fd6cf", "fill-opacity": ["case", ["boolean", ["feature-state", "ustunde"], false], 0.16, 0] } },
        { id: "ilcizgi", type: "line", source: "cizgi", paint: { "line-color": "#a9d6dc", "line-opacity": ["interpolate", ["linear"], ["zoom"], 5, 0.2, 9, 0.34, 13, 0.12], "line-width": ["interpolate", ["linear"], ["zoom"], 5, 0.6, 10, 1.4] } },
        omt("yol-kucuk", "line", "transportation", { minzoom: 12.5, filter: sinif("tertiary", "minor", "service", "pedestrian", "path"), layout: { "line-cap": "round" }, paint: { "line-color": "#34566d", "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 12.5, 0.5, 18, 11] } }),
        omt("yol-buyuk", "line", "transportation", { minzoom: 8, filter: sinif("motorway", "trunk", "primary", "secondary"), layout: { "line-cap": "round" }, paint: { "line-color": "#476b82", "line-opacity": gir(8, 1), "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 8, 0.5, 13, 2.4, 18, 16] } }),
        omt("bina", "fill", "building", { minzoom: 14.5, paint: { "fill-color": "#274961", "fill-outline-color": "#3a5f78", "fill-opacity": gir(14.5, 1) } }),
        omt("yol-ad", "symbol", "transportation_name", { minzoom: 15, layout: { "symbol-placement": "line", "text-field": adAl, "text-font": ["Noto Sans Regular"], "text-size": 13 }, paint: { "text-color": "#a7c2cf", "text-halo-color": "#122c42", "text-halo-width": 1.4 } }),
        omt("yer-ad", "symbol", "place", { minzoom: 8.2, filter: sinif("city", "town", "suburb", "village", "quarter", "neighbourhood"), layout: { "text-field": adAl, "text-font": ["Noto Sans Regular"], "symbol-sort-key": ["coalesce", ["get", "rank"], 99], "text-size": ["match", ["get", "class"], "city", 17, "town", 14, 12.5], "text-max-width": 8 }, paint: { "text-color": "#9fbccb", "text-halo-color": "#0d2438", "text-halo-width": 1.4 } }),
        { id: "ilad", type: "symbol", source: "ilad", minzoom: 5.6, maxzoom: 8.4, layout: { "text-field": ["format", ["get", "ad"], {}, "\n", {}, ["to-string", ["get", "n"]], { "font-scale": 0.86, "text-color": "#ffd58a" }], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 5.6, 11.5, 8, 17], "text-padding": 4, "symbol-sort-key": ["-", 0, ["get", "n"]] }, paint: { "text-color": "#d6e6ec", "text-halo-color": "#0b2034", "text-halo-width": 1.5 } }
      ]
    }
  }); } catch (e) { console.warn(e); uyar("Bu cihaz haritayı çizemiyor. Listeden gezmeye devam edebilirsiniz."); }
  window.harita = harita;
  const nokta = (L) => ({ type: "FeatureCollection", features: L.map((t) => ({ type: "Feature", properties: { id: t.id, ad: t.ad, tur: t.tur, s: 3 - t.bilgi, y: t.yaklasik || 0 }, geometry: { type: "Point", coordinates: t.konum } })) });
  if (harita) {
    harita.touchZoomRotate.disableRotation(); harita.keyboard.disableRotation?.();
    if (!dar.matches) harita.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    let hataSayisi = 0; harita.on("error", (e) => { console.warn(e.error); if (++hataSayisi === 8) uyar("Haritanın bazı parçaları yüklenemiyor. Bağlantınızı kontrol edin.", 8000); });
    harita.once("style.load", () => {
      harita.addSource("turbeler", { type: "geojson", data: nokta(suzulen()), tolerance: 0 });
      harita.addSource("rota", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      harita.addLayer({ id: "rota", type: "line", source: "rota", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ff8a68", "line-width": 3, "line-dasharray": [0.2, 2] } });
      const buyu = (a, b, c, d) => ["interpolate", ["linear"], ["zoom"], 4, a, 7, b, 11, c, 16, d];
      harita.addLayer({ id: "hale", type: "circle", source: "turbeler", paint: { "circle-radius": buyu(7, 13, 24, 40), "circle-color": renkIfade, "circle-opacity": ["interpolate", ["linear"], ["zoom"], 4, 0.16, 8, 0.24, 14, 0.3], "circle-blur": 1 } });
      harita.addLayer({ id: "nokta", type: "circle", source: "turbeler", paint: { "circle-radius": buyu(1.5, 2.6, 5.5, 8), "circle-color": ["interpolate", ["linear"], ["zoom"], 5, "#fff3d6", 9, renkIfade], "circle-blur": ["interpolate", ["linear"], ["zoom"], 5, 0.35, 10, 0.05], "circle-opacity": ["interpolate", ["linear"], ["zoom"], 9, 1, 11, ["case", ["==", ["get", "y"], 1], 0.15, 1]], "circle-stroke-color": ["case", ["==", ["get", "y"], 1], renkIfade, "#0b2034"], "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 9, 0, 11, 1.6] } });
      harita.addLayer({ id: "nokta-ad", type: "symbol", source: "turbeler", minzoom: 8.4, layout: { "text-field": ["get", "ad"], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 8.4, 12, 14, 15], "text-variable-anchor": ["left", "right", "top", "bottom"], "text-radial-offset": 0.8, "text-justify": "auto", "text-max-width": 9, "symbol-sort-key": ["get", "s"] }, paint: { "text-color": "#fff6e3", "text-halo-color": "#0a1c30", "text-halo-width": 1.6 } });
      hazir = true; rotaCiz(); if (il) ileGit(il); if (secili) isaretle(secili);
    });
    // Üzerine gelince küçük tanıtım
    const ipucu = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 14, className: "ipucu", maxWidth: "260px" }); let ustIl = null, sonIpucu = "";
    const yakala = (p, r) => harita.queryRenderedFeatures([[p.x - r, p.y - r], [p.x + r, p.y + r]], { layers: ["nokta"] }).map((f) => [f, harita.project(f.geometry.coordinates).dist(p)]).sort((a, b) => a[1] - b[1])[0]?.[0];
    if (matchMedia("(hover: hover)").matches) harita.on("mousemove", (e) => {
      if (!hazir) return; const f = yakala(e.point, 9), t = f && BUL.get(f.properties.id); harita.getCanvas().style.cursor = f || harita.getZoom() < 8.4 ? "pointer" : "";
      if (t) { if (sonIpucu !== t.id) { sonIpucu = t.id; ipucu.setLngLat(t.konum).setHTML(`${t.resim ? `<img alt="" src="${resim(t, 1)}">` : ""}<strong>${kacir(t.ad)}</strong><span>${kacir(altYazi(t))}</span>`).addTo(harita); } } else if (sonIpucu) { sonIpucu = ""; ipucu.remove(); }
      const g = !f && harita.getZoom() < 8.4 ? harita.queryRenderedFeatures(e.point, { layers: ["ilyuz"] })[0]?.id : null;
      if (g !== ustIl) { if (ustIl != null) harita.setFeatureState({ source: "iller", id: ustIl }, { ustunde: false }); ustIl = g ?? null; if (ustIl != null) harita.setFeatureState({ source: "iller", id: ustIl }, { ustunde: true }); }
    });
    harita.on("click", (e) => {
      if (!hazir) return; const z = harita.getZoom(), f = yakala(e.point, dar.matches ? 16 : 10);
      const ayni = f && harita.queryRenderedFeatures([[e.point.x - 14, e.point.y - 14], [e.point.x + 14, e.point.y + 14]], { layers: ["nokta"] }).map((q) => BUL.get(q.properties.id)).filter((t, i, L) => t && L.indexOf(t) === i && uzak(t.konum, BUL.get(f.properties.id).konum) < 0.012).sort((a, b) => (a.yaklasik ? 1 : 0) - (b.yaklasik ? 1 : 0) || b.bilgi - a.bilgi || a.no - b.no);
      if (ayni?.length > 1) { ipucu.remove(); const s = new maplibregl.Popup({ className: "ipucu secenek", offset: 14, maxWidth: "280px", closeButton: false }).setLngLat(f.geometry.coordinates).setHTML(`<p>Burada ${ayni.length} kabir var</p>${ayni.map((t) => `<button type="button" data-id="${t.id}">${kacir(t.ad)}</button>`).join("")}`).addTo(harita); s.getElement().onclick = (e) => { const b = e.target.closest("button"); if (b) { s.remove(); ac(b.dataset.id); } }; return; }
      if (f && (z >= 7.4 || !dar.matches)) return ac(f.properties.id);
      const g = z < 8.4 && harita.queryRenderedFeatures(e.point, { layers: ["ilyuz"] })[0]; if (g && say.get(g.properties.ad)) return ilSec(g.properties.ad);
      if (f) ac(f.properties.id);
    });
  }
  const isaret = harita && new maplibregl.Marker({ element: Object.assign(document.createElement("div"), { className: "isaret" }) });
  function isaretle(t) { if (!harita) return; if (t) isaret.setLngLat(t.konum).addTo(harita); else isaret.remove(); }
  const git = (k, z) => harita && hazir && harita.flyTo({ center: k, zoom: z, padding: kose(), duration: sakin.matches ? 0 : 1600, essential: false });
  function ileGit(ad) {
    if (!harita || !hazir) return; const f = I.iller.features.find((f) => f.properties.ad === ad); if (!f) return;
    let a = 99, b = 99, c = -99, d = -99; for (const p of f.geometry.coordinates) for (const [x, y] of p[0]) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
    harita.fitBounds([[a, b], [c, d]], { padding: Object.fromEntries(Object.entries(kose()).map(([k, v]) => [k, v + 24])), duration: sakin.matches ? 0 : 1400 });
  }

  /* ---------- Süzme ve liste ---------- */
  function suzulen() { const q = sade($("#ara").value.trim()).split(/\s+/).filter(Boolean); return T.filter((t) => (!tur || t.tur === tur) && (!il || t.il === il) && (!yy || t.yy === yy) && q.every((k) => t.ara.includes(k))); }
  const altYazi = (t) => [t.semt && t.semt !== t.il ? `${t.semt}, ${t.il}` : t.il, t.yy ? `${t.yy}. yüzyıl` : TURAD[t.tur]].join(" · ");
  let liste = [], cizilen = 0;
  function satirlar() {
    const L = liste.slice(cizilen, cizilen + 40); cizilen += L.length;
    $("#sonuclar").insertAdjacentHTML("beforeend", L.map((t) => `<li><button type="button" data-id="${t.id}">${t.resim ? `<img alt="" loading="lazy" width="76" height="58" src="${resim(t, 1)}">` : `<i>${kandil(t)}</i>`}<span><strong>${kacir(t.ad)}</strong><small>${kacir(altYazi(t))}</small></span></button></li>`).join(""));
  }
  const ara = $("#ara"), sonuclar = $("#sonuclar"); let bekleyen = 0;
  function listele() {
    const q = sade(ara.value.trim()); liste = suzulen().sort((a, b) => (q ? sade(b.ad).startsWith(q) - sade(a.ad).startsWith(q) : 0) || b.bilgi - a.bilgi || a.no - b.no); cizilen = 0; sonuclar.innerHTML = ""; sonuclar.scrollTop = 0; satirlar();
    $("#sayi").textContent = liste.length ? `${liste.length.toLocaleString("tr")} kabir` : "Bu aramayla eşleşen türbe yok. Yazımı kısaltmayı ya da süzgeçleri kaldırmayı deneyin.";
    if (hazir) harita.getSource("turbeler").setData(nokta(liste)); cagCiz();
    $("#il").value = il; $("#yy").value = yy || ""; document.querySelectorAll("#suzgec button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tur === tur));
  }
  sonuclar.addEventListener("scroll", () => { if (cizilen < liste.length && sonuclar.scrollTop + sonuclar.clientHeight > sonuclar.scrollHeight - 600) satirlar(); }, { passive: true });
  sonuclar.onclick = (e) => { const b = e.target.closest("button"); if (b) ac(b.dataset.id); };
  ara.oninput = () => { clearTimeout(bekleyen); bekleyen = setTimeout(listele, 90); listeyi(true); };
  ara.onkeydown = (e) => { if (e.key === "Enter" && liste[0]) { clearTimeout(bekleyen); listele(); ac(liste[0].id); } };
  if (dar.matches) ara.onfocus = () => listeyi(true);
  $("#suzgec").innerHTML = [["", "Hepsi"], ...Object.entries(TURAD)].map(([k, v]) => `<button type="button" data-tur="${k}" aria-pressed="${!k}">${k ? `<i style="background:${RENK[k]}"></i>` : ""}${v}</button>`).join("");
  $("#suzgec").onclick = (e) => { const b = e.target.closest("button"); if (b) { tur = b.dataset.tur; listele(); } };
  $("#il").innerHTML = `<option value="">Bütün iller</option>` + ILLER.map(([a]) => `<option value="${a}">${a} (${say.get(a)})</option>`).join("");
  function ilSec(ad) { il = ad; listele(); if (ad) ileGit(ad); else turkiye(); }
  $("#il").onchange = (e) => ilSec(e.target.value);
  function listeyi(acik) { document.body.classList.toggle("listeKapali", !acik); const b = $("#listeAc"); b.setAttribute("aria-expanded", acik); b.firstElementChild.textContent = acik ? "Listeyi gizle" : "Listeyi aç"; $("#liste").inert = !acik; }
  $("#listeAc").onclick = () => listeyi(document.body.classList.contains("listeKapali"));
  function turkiye() { harita && hazir && harita.fitBounds(TURKIYE, { padding: dar.matches ? 6 : { left: document.body.classList.contains("listeKapali") ? 20 : 400, right: 20, top: 40, bottom: 120 }, duration: sakin.matches ? 0 : 1400 }); }
  $("#turkiye").onclick = () => { il = ""; tur = ""; yy = 0; ara.value = ""; listele(); turkiye(); if (dar.matches) listeyi(false); };
  $("#ust a").onclick = (e) => { e.preventDefault(); $("#turkiye").click(); };
  $("#konumum").onclick = () => {
    if (!navigator.geolocation) return uyar("Tarayıcınız konum bilgisini vermiyor.", 5000); const b = $("#konumum"); b.disabled = true; b.textContent = "Konum alınıyor";
    navigator.geolocation.getCurrentPosition((p) => { b.disabled = false; b.textContent = "Bana en yakın"; const k = [p.coords.longitude, p.coords.latitude], y = T.map((t) => [uzak(k, t.konum), t]).sort((a, b) => a[0] - b[0]).slice(0, 40); liste = y.map((a) => a[1]); cizilen = 0; sonuclar.innerHTML = ""; satirlar(); $("#sayi").textContent = `Size en yakın ${liste.length} kabir. En yakını ${mesafe(y[0][0])}.`; listeyi(true); git(k, 11); },
      () => { b.disabled = false; b.textContent = "Bana en yakın"; uyar("Konum alınamadı. Tarayıcıda konum iznini açıp yeniden deneyin.", 6000); }, { timeout: 12000, maximumAge: 300000 });
  };

  /* ---------- Yüzyıl çizgisi ---------- */
  const YY = [...new Set(T.map((t) => t.yy).filter((y) => y >= 7))].sort((a, b) => a - b), cagY = []; for (let y = 7; y <= Math.max(...YY); y++) cagY.push(y);
  $("#yy").innerHTML = `<option value="">Bütün yüzyıllar</option>` + cagY.map((y) => `<option value="${y}">${y}. yüzyıl (${T.filter((t) => t.yy === y).length})</option>`).join("");
  $("#yy").onchange = (e) => cagSec(+e.target.value || 0);
  $("#cagSutun").innerHTML = cagY.map((y) => `<button type="button" data-yy="${y}"><i></i><span>${y}</span></button>`).join("");
  const cagB = [...document.querySelectorAll("#cagSutun button")];
  function cagCiz() { // sütunlar, yüzyıl dışındaki süzgeçlere göre
    const s = {}, y2 = yy; yy = 0; for (const t of suzulen()) s[t.yy] = (s[t.yy] || 0) + 1; yy = y2; const en = Math.max(1, ...cagY.map((y) => s[y] || 0));
    cagB.forEach((b, i) => { const n = s[cagY[i]] || 0; b.firstElementChild.style.height = n ? `${Math.round((6 + 94 * Math.sqrt(n / en)) * (dar.matches ? 0.48 : 0.6))}px` : "2px"; b.setAttribute("aria-pressed", yy === cagY[i]); b.setAttribute("aria-label", `${cagY[i]}. yüzyıl, ${n} kabir`); b.title = `${cagY[i]}. yüzyıl: ${n} kabir`; }); $("#cagSil").hidden = !yy; document.body.classList.toggle("cagli", !!yy);
  }
  function cagSec(y) { yy = y; listele(); }
  let oyun = 0; function cagDur() { clearInterval(oyun); oyun = 0; $("#cagOynat").setAttribute("aria-pressed", false); }
  $("#cagSutun").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; cagDur(); cagSec(yy === +b.dataset.yy ? 0 : +b.dataset.yy); };
  $("#cagSil").onclick = () => { cagDur(); cagSec(0); };
  $("#cagOynat").onclick = () => { if (oyun) return cagDur(); $("#cagOynat").setAttribute("aria-pressed", true); if (!il) turkiye(); let i = yy ? cagY.indexOf(yy) : -1; const adim = () => { if (++i >= cagY.length) { cagDur(); return cagSec(0); } cagSec(cagY[i]); }; adim(); oyun = setInterval(adim, 1500); };

  /* ---------- Sözler ---------- */
  let SOZ = [], sozNo = 0; const sozYaz = (kap, s) => { kap.querySelector("blockquote").textContent = s.soz; kap.querySelector("figcaption, cite").textContent = (s.eser ? `${s.kim}, ${s.eser}` : s.kim) + (s.anlam ? " (anlamı)" : ""); };
  fetch("veri/sozler.json").then((r) => (r.ok ? r.json() : [])).then((L) => { SOZ = L.map((s) => [Math.random(), s]).sort((a, b) => a[0] - b[0]).map((a) => a[1]); if (!SOZ.length) return; const k = $("#soz"); harita.on("zoom", () => k.classList.toggle("yakinda", harita.getZoom() > 8.5)); const degis = () => { if (document.hidden || $("#kart").open || sahneAcik) return; k.classList.remove("gorun"); setTimeout(() => { sozYaz(k, SOZ[sozNo++ % SOZ.length]); k.classList.add("gorun"); }, 700); }; degis(); setInterval(degis, 13000); }).catch(() => {});

  /* ---------- Bilgi kartı ---------- */
  const kart = $("#kart"), paragraf = (d) => d.map((p) => `<p>${kacir(p)}</p>`).join(""), bolum = (b, ic) => (ic ? `<h3>${b}</h3>${ic}` : "");
  const gorunum = (t) => t.gorunum || (t.y && { foto: "Türbenin sınırı haritadan, biçimi fotoğraflardan alındı. Süslemeler benzetmedir, birebir kopya değildir." + (t.y.ickay ? "" : " İçinin fotoğrafına bakılmadı; iç düzeni döneminin üslubunda bir canlandırmadır."), harita: "Türbenin yeri ve sınırı gerçektir. Fotoğrafına henüz ulaşılamadığı için yüksekliği, cephesi ve içi döneminin üslubunda bir canlandırmadır.", yok: "Yapının bugünkü görünüşü doğrulanmadı. Gördüğünüz biçim temsilîdir." }[t.y.kay]);
  const GUVEN = { yapi: ["Yeri doğrulandı", "Türbenin kendisi haritada çizili ya da iki ayrı kaynak aynı yeri gösteriyor."], bina: ["Yeri yapıyla eşleşti", "Kayıtlı nokta, haritadaki küçük bir yapının üzerine ya da hemen yanına düşüyor."], cami: ["Cami veya tekke haziresinde", "Kabir bu yapının içinde ya da bahçesindedir. Tam yerini görevliye sorabilirsiniz."], nokta: ["Tek kaynaktan alındı", "Yeri tek bir kayda dayanıyor; birkaç on metre oynayabilir. Gitmeden önce sokak görüntüsüne bakmanızı öneririz."], mezarlik: ["Kabristan biliniyor, kabir işaretli değil", "Rota sizi kabristana götürür. Kabrin yerini görevliye sormanız gerekir."], koy: ["Yalnız köyü ya da mahallesi biliniyor", "Rota sizi yerleşime götürür. Kabrin yerini oradakilere sormanız gerekir."] };
  const tel = /Android|iPhone|iPad/i.test(navigator.userAgent), elma = /iPhone|iPad|Mac/i.test(navigator.userAgent);
  const rotaBag = ([lon, lat]) => ({ g: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`, a: `https://maps.apple.com/?daddr=${lat},${lon}`, y: `https://yandex.com.tr/harita/?rtext=~${lat},${lon}&rtt=auto`, s: `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}` });
  async function kartAc(o) {
    kart.innerHTML = `<div class="gorsel">${o.resim ? `<img alt="${kacir(o.ad)} türbesinin üç boyutlu görünümü" src="${resim(o)}">` : `<i>${kandil(o)}</i>`}<div><h2 id="kartAd">${kacir(o.ad)}</h2><p>${kacir(altYazi(o))}</p></div></div><div class="yazi"><p class="bekle">Bilgiler yükleniyor</p></div><button type="button" class="kapat" aria-label="Kartı kapat"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    if (!kart.open) kart.showModal(); kart.querySelector(".kapat").onclick = kapat; let t;
    try { [t] = await ayrinti(o); } catch { if (secili === o) kart.querySelector(".yazi").innerHTML = `<p>Bilgiler yüklenemedi. Bağlantınızı kontrol edip kartı yeniden açın.</p>`; return; }
    if (secili !== o) return; const b = rotaBag(t.konum), y = t.yatanlar, e = t.eserler, gv = GUVEN[t.gv || "yapi"], s = SOZ.find((s) => s.id === t.id) || SOZ.filter((s) => sade(t.ad + t.tamAd).includes(sade(s.kim).split(" ").pop()) && sade(s.kim).split(" ").every((k) => sade(`${t.ad} ${t.tamAd}`).includes(k)))[0];
    const yakin = T.filter((q) => q !== o).map((q) => [uzak(o.konum, q.konum), q]).sort((a, b) => a[0] - b[0]).slice(0, 6);
    const komsu = t.komsu && BUL.get(t.komsu), sahneId = o.yaklasik ? komsu?.id : t.id; if (sahneId) kart.querySelector(".gorsel").insertAdjacentHTML("beforeend", `<button type="button" id="gez" class="ana">${o.yaklasik ? "Bulunduğu yeri üç boyutlu gez" : "Türbeyi üç boyutlu gez"}</button>`);
    kart.querySelector(".yazi").innerHTML = `
      ${t.tamAd ? `<p class="tam">${kacir(t.tamAd)}</p>` : ""}<p class="ozet">${kacir(t.ozet)}</p>
      <dl>${t.vefat ? `<dt>Vefatı</dt><dd>${kacir(t.vefat)}</dd>` : ""}${t.yol ? `<dt>Yolu</dt><dd>${kacir(t.yol)}</dd>` : ""}<dt>Yeri</dt><dd>${kacir(t.adres || altYazi(o))}</dd>${t.durum ? `<dt>Kabir</dt><dd>${kacir(t.durum)}</dd>` : ""}</dl>
      <div class="yolla"><a class="ana" target="_blank" rel="noopener" href="${elma && tel ? b.a : b.g}">Yol tarifi al</a><button type="button" id="rotaya" aria-pressed="${rota.includes(o.id)}">${rota.includes(o.id) ? "Rotamdan çıkar" : "Rotama ekle"}</button>${navigator.share ? `<button type="button" id="paylas">Paylaş</button>` : ""}</div>
      <p class="baska">Başka haritayla: <a target="_blank" rel="noopener" href="${elma && tel ? b.g : b.a}">${elma && tel ? "Google" : "Apple"}</a><a target="_blank" rel="noopener" href="${b.y}">Yandex</a><a target="_blank" rel="noopener" href="${b.s}">Sokak görüntüsü</a></p>
      ${gv ? `<p class="guven ${t.gv || "yapi"}"><strong>${gv[0]}.</strong> ${kacir(t.konumNotu || gv[1])}</p>` : ""}
      ${t.ziyaretNotu ? `<p class="not">${kacir(t.ziyaretNotu)}</p>` : ""}
      ${s ? `<figure><blockquote>${kacir(s.soz)}</blockquote><figcaption>${kacir(s.kim)}${s.eser ? `, ${kacir(s.eser)}` : ""}</figcaption></figure>` : ""}
      ${bolum("Hayatı", paragraf(t.hayat))}${bolum("Türbesi", paragraf(t.turbe))}
      ${bolum("Burada yatanlar", (y.aciklama ? `<p>${kacir(y.aciklama)}</p>` : "") + (y.liste.length ? `<ul>${y.liste.map(([a, b]) => `<li><strong>${kacir(a)}</strong> ${kacir(b)}</li>`).join("")}</ul>` : ""))}
      ${bolum("Kıssalar ve menkıbeler", t.menkibeler.length ? `<p class="kucuk">Bunlar nesilden nesile aktarılan rivayetlerdir, tarihî belge değildir.</p>${t.menkibeler.map(([a, b], i) => `<details${i ? "" : " open"}><summary>${kacir(a)}</summary><p>${kacir(b)}</p></details>`).join("")}` : t.menkibeNotu ? `<p>${kacir(t.menkibeNotu)}</p>` : "")}
      ${e ? bolum("Eserleri", (e.aciklama ? `<p>${kacir(e.aciklama)}</p>` : "") + (e.liste.length ? `<ul>${e.liste.map((x) => `<li>${kacir(x)}</li>`).join("")}</ul>` : "")) : ""}
      ${t.farklar.length ? bolum("Kaynakların ayrıldığı noktalar", paragraf(t.farklar)) : ""}
      <h3>Yakınındaki kabirler</h3><ul class="yakin">${yakin.map(([m, q]) => `<li><button type="button" data-id="${q.id}">${q.resim ? `<img alt="" loading="lazy" src="${resim(q, 1)}">` : `<i>${kandil(q)}</i>`}<strong>${kacir(q.ad)}</strong><small>${mesafe(m)}</small></button></li>`).join("")}</ul>
      ${bolum("Kaynaklar", `<ul class="kaynak">${t.kaynaklar.map(([a, u]) => (/^https?:/.test(u || "") ? `<li><a target="_blank" rel="noopener" href="${kacir(u)}">${kacir(a)}</a></li>` : `<li>${kacir(a)}</li>`)).join("") || "<li>Yeri: OpenStreetMap ve Vikiveri</li>"}</ul>`)}
      ${gorunum(t) ? `<p class="kucuk">Üç boyutlu görünüm: ${kacir(gorunum(t))} Çevredeki evlerin yeri gerçek, cepheleri temsilîdir.</p>` : ""}`;
    if ($("#gez")) $("#gez").onclick = () => (location.hash = `${o.id}/gez`);
    $("#rotaya").onclick = () => { rotaDegis(o.id); const v = rota.includes(o.id); $("#rotaya").setAttribute("aria-pressed", v); $("#rotaya").textContent = v ? "Rotamdan çıkar" : "Rotama ekle"; };
    if ($("#paylas")) $("#paylas").onclick = () => navigator.share({ title: `${o.ad} | Mübarekler`, text: t.ozet, url: location.href }).catch(() => {});
    kart.querySelector(".yakin").onclick = (e) => { const b = e.target.closest("button"); if (b) ac(b.dataset.id); };
  }
  kart.addEventListener("cancel", (e) => { e.preventDefault(); kapat(); });
  kart.addEventListener("click", (e) => { if (e.target === kart) kapat(); });
  const ac = (id) => (location.hash = id), kapat = () => { history.pushState(null, "", location.pathname + location.search); adres(); };

  function adres() {
    const [id, kip] = decodeURIComponent(location.hash.slice(1)).split("/"), t = BUL.get(id) || null, once = secili; secili = t;
    document.title = t ? `${t.ad} | Mübarekler` : "Mübarekler: Türbeler Haritası"; isaretle(t);
    if (!t) { if (kart.open) kart.close(); sahnedenCik(); return; }
    if (kip === "gez" && !t.yaklasik) { if (kart.open) kart.close(); return sokagaIn(t); }
    sahnedenCik(); if (once !== t || !kart.open) kartAc(t); if (dar.matches) listeyi(false);
    if (harita && hazir && (once !== t)) harita.jumpTo({ center: t.konum, zoom: Math.max(harita.getZoom(), 9.5) });
  }
  addEventListener("hashchange", adres); addEventListener("popstate", () => !location.hash && adres());

  /* ---------- Ziyaret rotası ---------- */
  let rota = []; try { rota = JSON.parse(localStorage.getItem("rota") || "[]").filter((i) => BUL.has(i)); } catch {}
  function rotaDegis(id) { if (!rota.includes(id) && rota.length >= 10) return uyar("Harita uygulamaları bir rotada en çok 10 durak kabul ediyor. Önce bir durağı çıkarın.", 6000); rota = rota.includes(id) ? rota.filter((i) => i !== id) : [...rota, id]; rotaCiz(); }
  function rotaCiz() {
    try { localStorage.setItem("rota", JSON.stringify(rota)); } catch {} const k = $("#rota"), L = rota.map((i) => BUL.get(i)); k.hidden = !L.length;
    if (hazir) harita.getSource("rota").setData({ type: "FeatureCollection", features: L.length > 1 ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: L.map((t) => t.konum) } }] : [] });
    if (!L.length) return; const m = L.slice(1).reduce((a, t, i) => a + uzak(L[i].konum, t.konum), 0), n = L.map((t) => `${t.konum[1]},${t.konum[0]}`);
    const u = `https://www.google.com/maps/dir/?api=1&destination=${n.at(-1)}${n.length > 1 ? `&waypoints=${encodeURIComponent(n.slice(0, -1).join("|"))}` : ""}&travelmode=driving`;
    k.innerHTML = `<details><summary>Ziyaret rotam <b>${L.length}</b></summary><ol>${L.map((t) => `<li><button type="button" data-id="${t.id}">${kacir(t.ad)}<small>${kacir(t.semt || t.il)}</small></button><button type="button" data-sil="${t.id}" aria-label="${kacir(t.ad)} durağını çıkar">Çıkar</button></li>`).join("")}</ol>${m ? `<p>Kuş uçuşu ${mesafe(m)}</p>` : ""}<div>${L.length > 2 ? `<button type="button" id="rotaDiz">En kısa sıraya diz</button>` : ""}<a class="ana" target="_blank" rel="noopener" href="${u}">Rotayı haritada aç</a></div></details>`;
    k.firstElementChild.open = rotaCiz.acik ?? false; k.firstElementChild.ontoggle = (e) => (rotaCiz.acik = e.target.open);
    k.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.sil) rotaDegis(b.dataset.sil); else if (b.dataset.id) ac(b.dataset.id); else if (b.id === "rotaDiz") { rota = kisalt(L).map((t) => t.id); rotaCiz(); } };
  }
  function kisalt(L) { // her başlangıçtan en yakın komşu, sonra çaprazları aç
    let en = null; const boy = (R) => R.slice(1).reduce((a, t, i) => a + uzak(R[i].konum, t.konum), 0);
    for (const b of L) { let R = [b], K = L.filter((t) => t !== b); while (K.length) { const s = R.at(-1), y = K.reduce((a, t) => (uzak(s.konum, t.konum) < uzak(s.konum, a.konum) ? t : a)); R.push(y); K = K.filter((t) => t !== y); }
      for (let d = true; d; ) { d = false; for (let i = 0; i < R.length - 1; i++) for (let j = i + 1; j < R.length; j++) { const Y = [...R.slice(0, i), ...R.slice(i, j + 1).reverse(), ...R.slice(j + 1)]; if (boy(Y) < boy(R) - 1e-6) { R = Y; d = true; } } } if (!en || boy(R) < boy(en)) en = R; } return en;
  }

  /* ---------- 3D sokak sahnesi ---------- */
  let sahne = null, hafif = /[?&]hafif/.test(location.search) || (tel && (navigator.deviceMemory || 4) <= 4), kopma = 0; const perde = $("#perde"), hz = $("#hazirlik");
  function koptu() { // ekran kartı belleği yetmedi: daha hafif ayarla baştan kur, olmazsa karta dön
    const t = secili; console.info("3B görüntü kesildi, hafif ayarla yeniden kuruluyor"); sahne?.yokEt(); sahne = window.sahne = null; sahnedenCik(); if (!t) return;
    if (++kopma > 2) { uyar("Bu cihazın ekran kartı üç boyutlu gezinti için şu an yetmiyor. Kartlardan ve haritadan gezmeye devam edebilirsiniz.", 9000); return ac(t.id); }
    hafif = true; setTimeout(() => secili === t && sokagaIn(t), 1200);
  }
  const betik = (yol) => new Promise((tamam, hata) => { const s = document.createElement("script"); s.src = yol; s.onload = tamam; s.onerror = () => hata(new Error(yol)); document.head.append(s); });
  async function sokagaIn(o) {
    perde.hidden = false; const g = perde.querySelector("img"); g.hidden = !o.resim; if (o.resim) g.src = resim(o); $("#perdeAd").textContent = o.ad; hz.textContent = "Sokak hazırlanıyor"; perde.style.setProperty("--ilerleme", "4%"); if (SOZ.length) sozYaz(perde, SOZ[sozNo++ % SOZ.length]); let adim = 0;
    try {
      const [t, D] = await ayrinti(o); if (t.y) t.komsu ||= Object.values(D).filter((q) => q !== t && q.y && q.sahne === t.sahne).map((q) => ({ ad: q.ad, y: q.y, k: [q.kay[0] - t.kay[0], q.kay[1] - t.kay[1]] })).filter((q) => Math.hypot(...q.k) < 100);
      const [m, veri] = await Promise.all([import("./sahne/sahne.js"), t.sahne ? import("./sahne/kaydir.js").then((k) => k.sahneVerisi(t)) : window.SAHNE?.[t.id] || betik(`veri/sahne/${t.id}.js`)]);
      if (secili !== o) return; $("#sahne").hidden = false;
      if (!sahne) {
        sahne = window.sahne = new m.TurbeSahnesi($("#tuval"), { hafif, koptu });
        sahne.donHaber = (v) => $("#don").setAttribute("aria-pressed", v);
        sahne.kipHaber = (k) => { $("#yuru").textContent = k === "yuru" ? "Yukarıdan bak" : "Sokakta yürü"; $("#sahne").classList.toggle("yuruyor", k === "yuru"); };
        $("#zaman").innerHTML = Object.entries(m.ZAMAN).map(([k, z]) => `<button type="button" data-zaman="${k}" aria-pressed="${k === sahne.an}">${z.ad}</button>`).join("");
        $("#zaman").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; sahne.vakitSecildi = true; sahne.zaman(b.dataset.zaman); };
        sahne.zamanHaber = (ad) => document.querySelectorAll("#zaman button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.zaman === ad));
        $("#don").onclick = () => sahne.don(!sahne.o.autoRotate); $("#yuru").onclick = () => sahne.yuru(sahne.kip !== "yuru");
        $("#ziyaret").onclick = () => sahne.ziyaret(); $("#zGeri").onclick = () => sahne.durak(Math.max(0, sahne.zi - 1)); $("#zIleri").onclick = () => sahne.durak(sahne.zi + 1); $("#zBitir").onclick = () => sahne.ziyaretBitir(true);
        $("#zDur").onclick = () => { sahne.zOto = !sahne.zOto; $("#zDur").textContent = sahne.zOto ? "Duraklat" : "Devam et"; };
        sahne.ziyaretHaber = (d) => {
          $("#sahne").classList.toggle("ziyarette", !!d); $("#durak").hidden = !d; $("#ziyaret").hidden = !sahne.ziyaretVar; if (!d) return;
          $("#durakNo").textContent = `${d.i + 1} / ${d.n}`; $("#durakAd").textContent = d.ad; $("#durakYazi").textContent = d.yazi; $("#zGeri").disabled = d.i === 0; $("#zIleri").textContent = d.i === d.n - 1 ? "Bitir" : "İleri"; $("#zDur").textContent = d.oto ? "Duraklat" : "Devam et";
        };
        document.querySelectorAll("#yon button").forEach((b) => { const y = b.dataset.yon; b.onpointerdown = (e) => { e.preventDefault(); sahne.tus[y] = 1; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => (sahne.tus[y] = 0); });
      }
      $("#sahne").classList.remove("yuruyor"); $("#yuru").textContent = "Sokakta yürü"; $("#sahneAd").textContent = o.ad;
      if (!(await sahne.ac(t, t.sahne ? veri : window.SAHNE[t.id], (m) => { hz.textContent = m + " hazırlanıyor"; perde.style.setProperty("--ilerleme", `${Math.min(96, 8 + ++adim * 11)}%`); })) || secili !== o || !location.hash.endsWith("/gez")) return;
      sahneAcik = true; document.body.classList.add("sahnede"); $("#sahne").classList.add("acik"); perde.hidden = true; harita?.stop();
    } catch (e) { console.error(e); if (secili !== o) return; uyar("Üç boyutlu görünüm açılamadı. Bilgi kartından devam edebilirsiniz.", 7000); ac(o.id); }
  }
  function sahnedenCik() { sahneAcik = false; perde.hidden = true; document.body.classList.remove("sahnede"); $("#sahne").classList.remove("acik"); $("#sahne").hidden = true; sahne?.kapat(); }
  $("#sahneGeri").onclick = kapat; $("#sahneBilgi").onclick = () => secili && ac(secili.id);

  if (dar.matches) listeyi(false); listele(); rotaCiz(); adres();
})();
