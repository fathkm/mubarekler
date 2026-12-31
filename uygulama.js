(async () => {
  const $ = (s) => document.querySelector(s), kacir = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // "hudayi" yazınca "Hüdâyî" bulunsun
  const sade = (s) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/\u2011/g, "-").normalize("NFD").replace(/[\u0300-\u036f'’]/g, "");
  const sakin = matchMedia("(prefers-reduced-motion: reduce)"), dar = matchMedia("(max-width: 760px)");
  const uyar = (m, sure) => { const u = $("#uyari"); u.textContent = m; u.hidden = false; clearTimeout(uyar.z); if (sure) uyar.z = setTimeout(() => (u.hidden = true), sure); };
  const TURAD = { sahabe: "Sahabe", evliya: "Evliya ve âlim", padisah: "Padişah", hanedan: "Hanedan", devlet: "Devlet adamı", makam: "Makam" };
  const RENKLER = {
    gece: { sahabe: "#8ff0d8", evliya: "#ffd58a", padisah: "#ff9076", hanedan: "#f5abd8", devlet: "#b0cffa", makam: "#cfeeb0" },
    gunduz: { sahabe: "#0a7d6b", evliya: "#b86a00", padisah: "#c2331d", hanedan: "#a83f86", devlet: "#2b5fae", makam: "#557a1c" }
  };
  let tema = document.documentElement.dataset.tema; const RENK = { ...RENKLER[tema] };
  // Süzgeç simgeleri: sahabe yıldız, evliya kandil, padişah kavuk, hanedan lale, devlet mühür, makam kemerli kapı
  const SIMGE = {
    sahabe: '<path d="m12 3 2.5 5.6 6 .7-4.5 4.1 1.3 6L12 16.3l-5.3 3.1 1.3-6L3.500 9.300l6-.7z"/>',
    evliya: '<path d="M12 2.500v4M8 7h8l-1.500 2.400c2.700 1.500 3.500 4.500 1.700 6.700L13.700 18.500h-3.400l-2.500-2.400C6 13.900 6.800 10.900 9.500 9.400zM9.500 21h5"/>',
    padisah: '<path d="M5 14.500C3.500 9.500 7 5 12 5s8.500 4.500 7 9.500M5 14.500c4 2.300 10 2.300 14 0M5 14.500v3.200c4 2.400 10 2.400 14 0v-3.200M12 5V2.500M8 14.500C8 10 10 7 12 5c2 2 4 5 4 9.500"/>',
    hanedan: '<path d="M12 14c-3.800 0-5.500-2.500-5.500-5.500V4L9.500 6.500 12 2.500l2.500 4L17.500 4v4.500c0 3-1.700 5.500-5.500 5.500zM12 14v7.500M12 20c-2.500 0-4.500-1.200-5.500-3.500M12 20c2.500 0 4.500-1.200 5.500-3.500"/>',
    devlet: '<path d="M7 3.500h10.500v14M7 3.500A2.500 2.500 0 0 0 4.500 6v1.500H7M7 3.500V18a2.500 2.500 0 0 0 2.500 2.500h8A2.500 2.500 0 0 0 20 18v-.5h-8V18a2.500 2.500 0 0 1-2.500 2.500M10 8h4.500M10 12h4.500"/>',
    makam: '<path d="M4 21h16M6 21V10.500C6 6.500 9 5 12 2.500c3 2.500 6 4 6 8V21M9.500 21v-7.500c0-1.800 1.300-2.500 2.500-3.500 1.200 1 2.500 1.700 2.500 3.500V21"/>'
  };

  /* ---------- Veri ---------- */
  let V;
  /* Bağlantı anlık koparsa vazgeçmeden önce iki kez daha dener */
  const cek = async (u) => {
    for (let k = 0; ; k++) {
      try { const r = await fetch(u, k ? { cache: "reload" } : undefined); if (!r.ok) throw new Error(r.status); return await r.json(); }
      catch (e) { if (k === 2) throw e; await new Promise((r) => setTimeout(r, 700 * (k + 1))); }
    }
  };
  try { V = await cek("veri/ozet.json"); } catch { return uyar("Türbe listesi yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin."); }
  const ILLER = V.iller, T = V.t.map(([id, ad, tamAd, semt, il, tur, yy, vefat, lon, lat, bilgi, resim, yol, yaklasik, foto], no) => {
    const i = ILLER[il][0]; return { no, id, ad, tamAd, semt, il: i, ilSlug: ILLER[il][1], tur: V.tur[tur], yy, vefat, konum: [lon, lat], bilgi, resim: foto ? 1 : resim, foto, yol, yaklasik, ara: sade([ad, tamAd, semt, i, yol, yy ? `${yy}. yüzyıl ${yy}. asır` : "", vefat, TURAD[V.tur[tur]]].join(" ")) };
  });
  const BUL = new Map(T.map((t) => [t.id, t])), ilBellek = new Map();
  const ayrinti = async (t) => { if (!ilBellek.has(t.ilSlug)) ilBellek.set(t.ilSlug, cek(`veri/il/${t.ilSlug}.json`).catch((e) => { ilBellek.delete(t.ilSlug); throw e; })); const D = await ilBellek.get(t.ilSlug), d = D[t.id]; tamamla(d); return [d, D]; };
  const KIP = { acik: "acik", cephe: "mescid", cati: "mescid" };
  function tamamla(t) { // kısa kayıtlarda eksik alanlar
    if (t.y) { t.model ||= KIP[t.y.tip] || "kubbeli"; t.olcek ||= Math.max(0.4, Math.min(1.3, Math.max(...t.y.p.map((q) => Math.hypot(...q))) / (t.model === "kubbeli" ? 8 : 12))); t.yon ??= 200; }
    t.menkibeler ||= []; t.farklar ||= []; t.yatanlar ||= { liste: [] }; t.hayat ||= []; t.turbe ||= []; t.kaynaklar ||= [];
  }
  const uzak = (a, b) => Math.hypot((a[0] - b[0]) * 111.32 * Math.cos((a[1] * Math.PI) / 180), (a[1] - b[1]) * 110.95);
  const mesafe = (k) => (k < 1 ? `${Math.max(10, Math.round(k * 100) * 10)} m` : `${k < 10 ? k.toFixed(1).replace(".", ",") : Math.round(k)} km`);
  const resim = (t, b) => t.foto ? (b ? `veri/foto/k/${t.id}.webp` : `veri/foto/${t.id}-1.webp`) : (t.resim ? `veri/resim/${b ? "k/" : ""}${t.resim === 1 ? t.id : t.resim}.webp` : "");
  const kandil = (t) => `<svg class="kandil" aria-hidden="true" viewBox="0 0 32 32" style="color:var(--${t.tur})"><path d="M16 3v6M10.5 9.5h11l-2 3.2c3.6 2 4.8 6 2.4 9L18.5 25h-5l-3.4-3.3c-2.4-3-1.2-7 2.4-9zM13 28h6"/></svg>`;

  /* ---------- Harita ---------- */
  let liste = T, cizilen = 0;
  let secili = null, tur = "", il = "", yy = 0, hazir = false, sahneAcik = false;
  let I = { zemin: [23.9, 34.3, 47.1, 43.6], iller: { type: "FeatureCollection", features: [] } };
  const ilSoz = cek("veri/iller.json").then((v) => (I = v)).catch(() => {});
  await ilSoz;
  const [x0, y0, x1, y1] = I.zemin, say = new Map(); for (const t of T) say.set(t.il, (say.get(t.il) || 0) + 1);
  const omt = (id, type, layer, ek) => ({ id, type, source: "omt", "source-layer": layer, ...ek }), sinif = (...s) => ["in", ["get", "class"], ["literal", s]];
  const adAl = ["coalesce", ["get", "name:tr"], ["get", "name"]], gir = (z, a, b) => ["interpolate", ["linear"], ["zoom"], z, 0, z + 1.2, a, ...(b ? b : [])];
  const TURKIYE = [[25.6, 35.7], [44.9, 42.2]];
  for (let k = 0; !window.maplibregl && k < 50; k++) await new Promise((r) => setTimeout(r, 100)); // harita betiği yeniden isteniyor olabilir
  if (!window.maplibregl) uyar("Harita yüklenemedi. Listeden gezmeye devam edebilirsiniz.");
  const kose = () => ({ left: 0, right: 0, top: $("#ust").offsetHeight || 0, bottom: document.body.classList.contains("listeTam") ? 0 : $("#bul").offsetHeight || 0 });
  const bosluk = (n, ek) => Object.fromEntries(Object.entries(kose()).map(([k, v]) => [k, v + n + (ek?.[k] || 0)]));
  let harita = null;
  // Haritadaki noktalar: uydu zemininde seçilsin diye parlak dolgu, koyu kenar
  const PALET = {
    gece: { zemin: "veri/zemin.webp", arka: ["#081a2c", "#17354c"], kabristan: "#245a55", su: "#081a2c", suO: 0.86, il: "#7fd6cf", cizgi: "#a9d6dc", yolK: "#4a6d86", yolB: "#7294a8", bina: "#3b5f7a", yolAd: "#a7c2cf", yolAdH: "#122c42", yer: "#c3d8e2", yerH: "#0b2034", ilAd: "#e4eff3", ilAdH: "#0b2034", ilSay: "#ffd58a", rota: "#ff8a68", bag: "#ffd58a", bagAlt: "#0b2034", renk: RENKLER.gece, nokta: "#ffe9b8", kenar: "#0b2034", kenarO: 0.5, ad: "#fff6e3", adH: "#0a1c30", cubuk: "#081a2c", isik: [0.02, 0.44], doy: -0.5, renkD: 0, golge: "#020a12", parlak: "#9cc4e0" },
    gunduz: { zemin: "veri/zemin-acik.webp", arka: ["#74b4c6", "#eceadf"], kabristan: "#7da873", su: "#74b4c6", suO: 0.9, il: "#ffffff", cizgi: "#ffffff", yolK: "#ffffff", yolB: "#ffd88a", bina: "#e6ddcb", yolAd: "#33464f", yolAdH: "#ffffff", yer: "#ffffff", yerH: "#1d3640", ilAd: "#ffffff", ilAdH: "#1b2f38", ilSay: "#ffe08a", rota: "#e0331a", bag: "#b8620a", bagAlt: "#fff7e0", renk: { sahabe: "#078a75", evliya: "#c97400", padisah: "#c92f18", hanedan: "#a83f86", devlet: "#2459ad", makam: "#4f7a12" }, nokta: "#0c4a5c", kenar: "#ffffff", kenarO: 0.95, ad: "#ffffff", adH: "#14242e", cubuk: "#74b4c6", isik: [0.13, 1], doy: 0.16, renkD: 0, golge: "#2b2a22", parlak: "#fff6df" }
  };
  const nokta = (L) => ({ type: "FeatureCollection", features: L.map((t) => ({ type: "Feature", properties: { id: t.id, ad: t.ad, tur: t.tur, s: 3 - t.bilgi, y: t.yaklasik || 0 }, geometry: { type: "Point", coordinates: t.konum } })) });
  const noktaBoy = () => { const k = liste.length < 60 ? 1.9 : liste.length < 500 ? 1.4 : 1, b = (...a) => ["match", ["get", "s"], 0, a[0] * k, 1, a[1] * k, a[2] * k]; return ["interpolate", ["linear"], ["zoom"], 4, b(1.4, 1.2, 1), 6, b(2.9, 2.5, 2.2), 8.5, ["match", ["get", "s"], 0, 4.8 * Math.min(k, 1.3), 1, 4.4 * Math.min(k, 1.3), 4 * Math.min(k, 1.3)], 12, 6.5, 16, 8.5]; }; // az kabir kaldıysa noktalar büyür
  const noktaRenk = (P, r) => tur ? r : ["interpolate", ["linear"], ["zoom"], 7.4, P.nokta, 8.6, r];
  const stil = () => { const P = PALET[tema], renkIfade = ["match", ["get", "tur"], ...Object.entries(P.renk).flat(), P.renk.evliya]; return {
      version: 8, glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: {
        omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
        zemin: { type: "image", url: P.zemin, coordinates: [[x0, y1], [x1, y1], [x1, y0], [x0, y0]] },
        uydu: { type: "raster", tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"], tileSize: 256, minzoom: 7, maxzoom: 14, attribution: '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless 2016</a> EOX (Copernicus)' },
        yukselti: { type: "raster-dem", tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"], tileSize: 256, encoding: "terrarium", minzoom: 5, maxzoom: 13, attribution: "AWS Terrain Tiles" },
        arazi: { type: "raster-dem", tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"], tileSize: 256, encoding: "terrarium", minzoom: 5, maxzoom: 12 },
        turbeler: { type: "geojson", data: nokta(liste), tolerance: 0 },
        bag: { type: "geojson", data: { type: "FeatureCollection", features: [] } },
        rota: { type: "geojson", data: { type: "FeatureCollection", features: [] } },
        iller: { type: "geojson", data: I.iller, tolerance: 0.6 },
        cizgi: { type: "geojson", data: I.cizgi || I.iller, tolerance: 0.3 },
        ilad: { type: "geojson", data: { type: "FeatureCollection", features: I.iller.features.map((f) => ({ type: "Feature", properties: { ad: f.properties.ad, n: say.get(f.properties.ad) || 0 }, geometry: { type: "Point", coordinates: [f.properties.x, f.properties.y] } })) } }
      },
      layers: [
        { id: "arka", type: "background", paint: { "background-color": ["interpolate", ["linear"], ["zoom"], 8, P.arka[0], 10, P.arka[1]] } },
        { id: "zemin", type: "raster", source: "zemin", paint: { "raster-opacity": 1, "raster-fade-duration": 0 } },
        { id: "uydu", type: "raster", source: "uydu", minzoom: 7.6, paint: { "raster-opacity": ["interpolate", ["linear"], ["zoom"], 7.6, 0, 8.6, 1], "raster-brightness-min": P.isik[0], "raster-brightness-max": P.isik[1], "raster-saturation": P.doy, "raster-contrast": P.renkD, "raster-fade-duration": 200 } },
        { id: "kabartma", type: "hillshade", source: "yukselti", minzoom: 7.6, maxzoom: 15.5, paint: { "hillshade-exaggeration": ["interpolate", ["linear"], ["zoom"], 7.6, 0, 9, 0.34, 15, 0.16], "hillshade-shadow-color": P.golge, "hillshade-highlight-color": P.parlak, "hillshade-accent-color": P.golge } },
        { id: "sokakzemin", type: "background", minzoom: 14.2, paint: { "background-color": P.arka[1], "background-opacity": ["interpolate", ["linear"], ["zoom"], 14.2, 0, 16, 0.62] } },
        omt("kabristan", "fill", "landuse", { minzoom: 11, filter: sinif("cemetery"), paint: { "fill-color": P.kabristan, "fill-opacity": gir(11, 0.5) } }),
        omt("su", "fill", "water", { minzoom: 8, paint: { "fill-color": P.su, "fill-opacity": gir(8, P.suO) } }),
        { id: "ilyuz", type: "fill", source: "iller", maxzoom: 9, paint: { "fill-color": P.il, "fill-opacity": ["case", ["boolean", ["feature-state", "ustunde"], false], 0.16, 0] } },
        { id: "ilcizgi", type: "line", source: "cizgi", paint: { "line-color": P.cizgi, "line-opacity": ["interpolate", ["linear"], ["zoom"], 5, 0.2, 9, 0.34, 13, 0.12], "line-width": ["interpolate", ["linear"], ["zoom"], 5, 0.6, 10, 1.4] } },
        omt("yol-kucuk", "line", "transportation", { minzoom: 12.5, filter: sinif("tertiary", "minor", "service", "pedestrian", "path"), layout: { "line-cap": "round" }, paint: { "line-color": P.yolK, "line-opacity": gir(12.5, 0.55, [16, 0.95]), "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 12.5, 0.5, 18, 11] } }),
        omt("yol-buyuk", "line", "transportation", { minzoom: 8, filter: sinif("motorway", "trunk", "primary", "secondary"), layout: { "line-cap": "round" }, paint: { "line-color": P.yolB, "line-opacity": gir(8, 0.6, [15, 1]), "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 8, 0.5, 13, 2.4, 18, 16] } }),
        omt("bina", "fill-extrusion", "building", { minzoom: 14.5, paint: { "fill-extrusion-color": P.bina, "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 14.6, 0, 15.6, ["coalesce", ["get", "render_height"], 6]], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0], "fill-extrusion-opacity": gir(14.5, 0.9), "fill-extrusion-vertical-gradient": true } }),
        omt("yol-ad", "symbol", "transportation_name", { minzoom: 15, layout: { "symbol-placement": "line", "text-field": adAl, "text-font": ["Noto Sans Regular"], "text-size": 13 }, paint: { "text-color": P.yolAd, "text-halo-color": P.yolAdH, "text-halo-width": 1.4 } }),
        omt("yer-ad", "symbol", "place", { minzoom: 8.2, filter: sinif("city", "town", "suburb", "village", "quarter", "neighbourhood"), layout: { "text-field": adAl, "text-font": ["Noto Sans Regular"], "symbol-sort-key": ["coalesce", ["get", "rank"], 99], "text-size": ["match", ["get", "class"], "city", 17, "town", 14, 12.5], "text-max-width": 8 }, paint: { "text-color": P.yer, "text-halo-color": P.yerH, "text-halo-width": 1.4 } }),
        { id: "ilad", type: "symbol", source: "ilad", minzoom: 5.6, maxzoom: 8.4, layout: { "text-field": ["format", ["get", "ad"], {}, "\n", {}, ["to-string", ["get", "n"]], { "font-scale": 0.86, "text-color": P.ilSay }], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 5.6, 11.5, 8, 17], "text-padding": 4, "symbol-sort-key": ["-", 0, ["get", "n"]] }, paint: { "text-color": P.ilAd, "text-halo-color": P.ilAdH, "text-halo-width": 1.5 } },
        { id: "bagAlt", type: "line", source: "bag", layout: { "line-cap": "round" }, paint: { "line-color": P.bagAlt, "line-width": 6, "line-opacity": 0.75 } },
        { id: "bag", type: "line", source: "bag", layout: { "line-cap": "round" }, paint: { "line-color": P.bag, "line-width": 2.6 } },
        { id: "rota", type: "line", source: "rota", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": P.rota, "line-width": 3, "line-dasharray": [0.2, 2] } },
        // Uzaktan tek renk, küçük ve keskin; yaklaşınca ya da tür seçilince kendi rengini alır. Bilgisi zengin kabirler biraz büyüktür.
        { id: "nokta", type: "circle", source: "turbeler", layout: { "circle-sort-key": ["-", 0, ["get", "s"]] }, paint: { "circle-radius": noktaBoy(), "circle-color": noktaRenk(P, renkIfade), "circle-opacity": ["interpolate", ["linear"], ["zoom"], 9, 1, 11, ["case", ["==", ["get", "y"], 1], 0.15, 1]], "circle-stroke-color": ["interpolate", ["linear"], ["zoom"], 9, P.kenar, 11, ["case", ["==", ["get", "y"], 1], renkIfade, P.kenar]], "circle-stroke-opacity": ["interpolate", ["linear"], ["zoom"], 5, P.kenarO, 9, 1], "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 4, 0.5, 6, 1, 11, 2] } },
        { id: "nokta-ad", type: "symbol", source: "turbeler", minzoom: 8.4, layout: { "text-field": ["get", "ad"], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 8.4, 12, 14, 15], "text-variable-anchor": ["left", "right", "top", "bottom"], "text-radial-offset": 0.8, "text-justify": "auto", "text-max-width": 9, "symbol-sort-key": ["get", "s"] }, paint: { "text-color": P.ad, "text-halo-color": P.adH, "text-halo-width": 1.6 } }
      ]
    }; };
  try { harita = window.maplibregl && new maplibregl.Map({
    container: "harita", bounds: TURKIYE, fitBoundsOptions: { padding: bosluk(dar.matches ? 4 : 10) }, minZoom: 2.6, maxZoom: 19, maxPitch: 68, renderWorldCopies: false, fadeDuration: 120, antialias: false,
    pixelRatio: Math.min(devicePixelRatio || 1, 2), maxBounds: dar.matches ? [[x0 - 12, y0 - 17], [x1 + 12, y1 + 15]] : [[x0 - 16, y0 - 6], [x1 + 4, y1 + 5]], attributionControl: { compact: true },
    locale: { "NavigationControl.ZoomIn": "Yaklaştır", "NavigationControl.ZoomOut": "Uzaklaştır", "NavigationControl.ResetBearing": "Kuzeye çevir", "AttributionControl.ToggleAttribution": "Harita kaynakları" },
    style: stil(),
  }); } catch (e) { console.warn(e); uyar("Bu cihaz haritayı çizemiyor. Listeden gezmeye devam edebilirsiniz."); }
  window.harita = harita;
  if (harita) {
        if (!dar.matches) harita.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: true }), "top-right");
    let hataSayisi = 0; harita.on("error", (e) => { console.warn(e.error); if (++hataSayisi === 8) uyar("Haritanın bazı parçaları yüklenemiyor. Bağlantınızı kontrol edin.", 8000); });
    harita.once("style.load", () => {
      hazir = true; rotaCiz(); if (il) ileGit(il); if (secili) isaretle(secili);
    });
    harita.on("zoom", () => $("#ust").classList.toggle("yakinda", harita.getZoom() > 7.3));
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
  // Eğik bakış: gerçek yükseltiyle üç boyutlu arazi
  function egik(a) { if (!harita || !hazir) return; harita.easeTo({ pitch: a ? 58 : 0, bearing: a ? harita.getBearing() : 0, zoom: a ? Math.max(harita.getZoom(), 7.4) : harita.getZoom(), duration: sakin.matches ? 0 : 1300 }); }
  if (harita) { let arazi = false; const bak = () => { const a = harita.getPitch() > 4; $("#egik").setAttribute("aria-pressed", a); $("#egik").textContent = a ? "Düz bak" : "Eğik bak"; if (a !== arazi && hazir) { arazi = a; harita.setTerrain(a ? { source: "arazi", exaggeration: 1.35 } : null); } }; harita.on("pitch", bak); $("#egik").onclick = () => egik(harita.getPitch() < 5); }
  /* ---------- Hoca ve talebe bağları ---------- */
  let BAG = null; const halkaIsaret = [];
  const bagYukle = async () => (BAG ||= await cek("veri/baglar.json").then((B) => B.filter((b) => b.every((i) => BUL.has(i)))).catch(() => []));
  function halka(id) { const v = new Set([id]); for (let n = -1; n !== v.size; ) { n = v.size; for (const [a, b] of BAG) if (v.has(a) !== v.has(b)) v.add(a).add(b); } return BAG.filter(([a]) => v.has(a)); }
  const yay = (a, b) => { const [x, y] = [b[0] - a[0], b[1] - a[1]], o = [(a[0] + b[0]) / 2 - y * 0.16, (a[1] + b[1]) / 2 + x * 0.16]; return Array.from({ length: 33 }, (_, i) => { const t = i / 32; return [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * o[k] + t * t * b[k]); }); };
  function halkaKapat() { for (const m of halkaIsaret.splice(0)) m.remove(); $("#halka").hidden = true; document.body.classList.remove("halkaAcik"); if (harita && hazir) { harita.getSource("bag").setData({ type: "FeatureCollection", features: [] }); harita.setPaintProperty("nokta", "circle-opacity", halkaKapat.eski); } }
  const merkezi = (B) => { const n = {}; for (const b of B) for (const i of b) n[i] = (n[i] || 0) + 1; return BUL.get(Object.keys(n).sort((a, b) => n[b] - n[a])[0]); };
  function halkaEtiket() { // üst üste binen adları gizler; yakınlaştıkça açılırlar
    const dolu = []; for (const m of halkaIsaret) { const e = m.getElement(), r = e.lastElementChild.getBoundingClientRect(), n = e.firstElementChild.getBoundingClientRect(), c = dolu.some((q) => r.left < q.right + 3 && r.right > q.left - 3 && r.top < q.bottom + 2 && r.bottom > q.top - 2); e.classList.toggle("adsiz", c); if (!c) dolu.push(r); dolu.push(n); }
  }
  if (harita) harita.on("move", () => halkaIsaret.length && (cancelAnimationFrame(halkaEtiket.k), (halkaEtiket.k = requestAnimationFrame(halkaEtiket))));
  function halkaAc(id) {
    if (!harita || !hazir) return uyar("Harita henüz yükleniyor. Birazdan yeniden deneyin.", 4000);
    if ($("#halka").hidden) halkaKapat.eski = harita.getPaintProperty("nokta", "circle-opacity"); else halkaKapat();
    const B = halka(id), K = [...new Set(B.flat())].map((i) => BUL.get(i)), M = merkezi(B), alt = (t) => B.filter((b) => b[0] === t.id).map((b) => BUL.get(b[1])), kok = K.filter((t) => !B.some((b) => b[1] === t.id)), gor = new Set();
    harita.getSource("bag").setData({ type: "FeatureCollection", features: B.map(([a, b]) => ({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: yay(BUL.get(a).konum, BUL.get(b).konum) } })) }); harita.setPaintProperty("nokta", "circle-opacity", 0.16);
    const say = (t) => (t === M ? 99 : B.filter((b) => b.includes(t.id)).length); K.sort((a, b) => say(b) - say(a)).forEach((t) => { const e = Object.assign(document.createElement("button"), { type: "button", className: "halkaNokta" + (t === M ? " bas" : ""), innerHTML: `<i></i><span>${kacir(t.ad)}</span>` }); e.onclick = (o) => { o.stopPropagation(); ac(t.id); }; halkaIsaret.push(new maplibregl.Marker({ element: e, anchor: "top" , offset: [0, -7] }).setLngLat(t.konum).addTo(harita)); });
    const dal = (t) => { if (gor.has(t.id)) return `<li><button type="button" data-id="${t.id}">${kacir(t.ad)}</button></li>`; gor.add(t.id); const c = alt(t); return `<li><button type="button" data-id="${t.id}">${kacir(t.ad)}<small>${kacir(t.il)}${t.vefat ? " · " + kacir(t.vefat) : ""}</small></button>${c.length ? `<ul>${c.map(dal).join("")}</ul>` : ""}</li>`; };
    const k = $("#halka"); k.hidden = false; document.body.classList.add("halkaAcik"); k.innerHTML = `<details${dar.matches ? "" : " open"}><summary>${kacir(M.ad)} halkası</summary><p>Hocadan talebeye uzanan bağlar</p><ul>${kok.map(dal).join("")}</ul></details><button type="button" class="halkaKapat">Haritaya dön</button>`;
    k.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.id) ac(b.dataset.id); else halkaKapat(); };
    listeyi(false); requestAnimationFrame(halkaEtiket); const s = K.reduce((k, t) => k.extend(t.konum), new maplibregl.LngLatBounds()); harita.fitBounds(s, { padding: dar.matches ? { left: 50, right: 50, top: 150, bottom: 190 } : bosluk(40, { left: Math.min(200, innerWidth * 0.12), right: 400 }), maxZoom: 13, duration: sakin.matches ? 0 : 1700 });
  }
  const isaret = harita && new maplibregl.Marker({ element: Object.assign(document.createElement("div"), { className: "isaret" }) });
  function isaretle(t) { if (!harita) return; if (t) isaret.setLngLat(t.konum).addTo(harita); else isaret.remove(); }
  const git = (k, z) => harita && hazir && harita.flyTo({ center: k, zoom: z, padding: kose(), pitch: harita.getPitch(), duration: sakin.matches ? 0 : 1600, essential: false });
  function ileGit(ad) {
    if (!harita || !hazir) return; const f = I.iller.features.find((f) => f.properties.ad === ad); if (!f) return;
    let a = 99, b = 99, c = -99, d = -99; for (const p of f.geometry.coordinates) for (const [x, y] of p[0]) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
    harita.fitBounds([[a, b], [c, d]], { padding: Object.fromEntries(Object.entries(kose()).map(([k, v]) => [k, v + 24])), duration: sakin.matches ? 0 : 1400 });
  }

  /* ---------- Ziyaret defteri: yalnız bu cihazda durur ---------- */
  let gezdim = {}; try { gezdim = JSON.parse(localStorage.getItem("gezdim") || "{}") || {}; } catch {}
  const defterYaz = () => { try { localStorage.setItem("gezdim", JSON.stringify(gezdim)); } catch { uyar("Tarayıcınız kayıt tutmaya izin vermiyor. Defter bu oturumda kalır.", 6000); } };
  const bugun = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
  const gun = (s) => new Date(s + "T12:00").toLocaleDateString("tr", { day: "numeric", month: "long", year: "numeric" });

  /* ---------- Süzme ve liste ---------- */
  function suzulen() { const q = sade($("#ara").value.trim()).split(/\s+/).filter(Boolean); return T.filter((t) => (!tur || t.tur === tur) && (!il || t.il === il) && (!yy || t.yy === yy) && q.every((k) => t.ara.includes(k))); }
  const altYazi = (t) => [t.semt && t.semt !== t.il ? `${t.semt}, ${t.il}` : t.il, t.yy ? `${t.yy}. yüzyıl` : TURAD[t.tur]].join(" · ");
  function satirlar() {
    const L = liste.slice(cizilen, cizilen + 40); cizilen += L.length;
    $("#sonuclar").insertAdjacentHTML("beforeend", L.map((t) => `<li><button type="button" data-id="${t.id}">${t.resim ? `<img alt="" loading="lazy" width="76" height="58" src="${resim(t, 1)}">` : `<i>${kandil(t)}</i>`}<span><strong>${kacir(t.ad)}</strong><small>${kacir(altYazi(t))}${gezdim[t.id] ? ` <b class="gezildi">Ziyaret ettim</b>` : ""}</small></span></button></li>`).join(""));
  }
  const ara = $("#ara"), sonuclar = $("#sonuclar"); let bekleyen = 0;
  function listele() {
    const q = sade(ara.value.trim()); liste = suzulen().sort((a, b) => (q ? sade(b.ad).startsWith(q) - sade(a.ad).startsWith(q) : 0) || b.bilgi - a.bilgi || a.no - b.no); cizilen = 0; sonuclar.innerHTML = ""; sonuclar.scrollTop = sonuclar.scrollLeft = 0; satirlar(); document.body.classList.toggle("sonucYok", !liste.length); oklar();
    $("#sayi").textContent = liste.length ? `${liste.length.toLocaleString("tr")} kabir` : "Bu aramayla eşleşen türbe yok. Yazımı kısaltmayı ya da süzgeçleri kaldırmayı deneyin.";
    if (hazir) { const P = PALET[tema]; harita.getSource("turbeler").setData(nokta(liste)); harita.setPaintProperty("nokta", "circle-radius", noktaBoy()); harita.setPaintProperty("nokta", "circle-color", noktaRenk(P, ["match", ["get", "tur"], ...Object.entries(P.renk).flat(), P.renk.evliya])); } suzgecCiz();
    $("#il").value = il; $("#yy").value = yy || "";
  }
  sonuclar.addEventListener("scroll", () => { if (cizilen < liste.length && (document.body.classList.contains("listeTam") ? sonuclar.scrollTop + sonuclar.clientHeight > sonuclar.scrollHeight - 900 : sonuclar.scrollLeft + sonuclar.clientWidth > sonuclar.scrollWidth - 1500)) satirlar(); oklar(); }, { passive: true });
  function oklar() { const [a, b] = document.querySelectorAll(".kaydir"); a.hidden = sonuclar.scrollLeft < 8; b.hidden = sonuclar.scrollLeft + sonuclar.clientWidth > sonuclar.scrollWidth - 8; }
  for (const b of document.querySelectorAll(".kaydir")) b.onclick = () => sonuclar.scrollBy({ left: b.dataset.yon * sonuclar.clientWidth * 0.82, behavior: sakin.matches ? "auto" : "smooth" });
  sonuclar.addEventListener("wheel", (e) => { if (document.body.classList.contains("listeTam") || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || e.ctrlKey) return; e.preventDefault(); sonuclar.scrollLeft += e.deltaMode ? e.deltaY * 40 : e.deltaY; }, { passive: false });
  addEventListener("resize", oklar);
  sonuclar.onclick = (e) => { const b = e.target.closest("button"); if (b) ac(b.dataset.id); };
  ara.oninput = () => { clearTimeout(bekleyen); bekleyen = setTimeout(listele, 90); if (document.body.classList.contains("listeKapali")) listeyi(true); };
  ara.onkeydown = (e) => { if (e.key === "Enter" && liste[0]) { clearTimeout(bekleyen); listele(); ac(liste[0].id); } };
  ara.onfocus = () => { if (dar.matches) tamListe(true); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("listeTam") && !document.querySelector("dialog[open]")) tamListe(false); });
  $("#suzgec").innerHTML = Object.entries(TURAD).map(([k, v]) => `<button type="button" data-tur="${k}" style="--r: var(--${k})"><svg aria-hidden="true" viewBox="0 0 24 24">${SIMGE[k]}</svg><span>${v}</span> <small></small></button>`).join("");
  $("#suzgec").onclick = (e) => { const b = e.target.closest("button"); if (b) { tur = tur === b.dataset.tur ? "" : b.dataset.tur; listele(); } };
  function suzgecCiz() { // sayılar, tür dışındaki seçimlere göre
    const s = {}, eski = tur; tur = ""; for (const t of suzulen()) s[t.tur] = (s[t.tur] || 0) + 1; tur = eski;
    for (const b of document.querySelectorAll("#suzgec button")) { const n = s[b.dataset.tur] || 0; b.lastElementChild.textContent = n.toLocaleString("tr"); b.disabled = !n && tur !== b.dataset.tur; b.setAttribute("aria-pressed", tur === b.dataset.tur); }
    $("#temizle").hidden = !(tur || il || yy || ara.value.trim());
  }
  $("#temizle").onclick = () => { const i = il; il = ""; tur = ""; yy = 0; ara.value = ""; listele(); if (i) turkiye(); };
  $("#il").innerHTML = `<option value="">Bütün iller</option>` + ILLER.map(([a]) => `<option value="${a}">${a} (${say.get(a)})</option>`).join("");
  function ilSec(ad) { il = ad; listele(); if (ad) ileGit(ad); else turkiye(); }
  $("#il").onchange = (e) => ilSec(e.target.value);
  function tamListe(tam) { document.body.classList.toggle("listeTam", tam); if (tam) document.body.classList.remove("listeKapali"); const b = $("#tamAc"); b.setAttribute("aria-pressed", tam); b.textContent = tam ? "Haritaya dön" : "Tümünü gör"; if (tam) { $("#liste").inert = false; if (cizilen < 80) satirlar(); } else { ara.blur(); sonuclar.scrollTop = 0; } oklar(); }
  $("#tamAc").onclick = () => tamListe(!document.body.classList.contains("listeTam"));
  function listeyi(acik) { if (!acik && document.body.classList.contains("listeTam")) tamListe(false); document.body.classList.toggle("listeKapali", !acik); const b = $("#listeAc"); b.setAttribute("aria-expanded", acik); b.firstElementChild.textContent = acik ? "Listeyi gizle" : "Listeyi aç"; $("#liste").inert = !acik; }
  $("#listeAc").onclick = () => listeyi(document.body.classList.contains("listeKapali"));
  function turkiye() { harita && hazir && harita.fitBounds(TURKIYE, { pitch: 0, bearing: 0, padding: bosluk(dar.matches ? 4 : 10), duration: sakin.matches ? 0 : 1400 }); }
  $("#turkiye").onclick = () => { il = ""; tur = ""; yy = 0; ara.value = ""; listele(); if (document.body.classList.contains("listeTam")) tamListe(false); turkiye(); };
  $("#ust a").onclick = (e) => { e.preventDefault(); $("#turkiye").click(); };
  $("#konumum").onclick = () => {
    if (!navigator.geolocation) return uyar("Tarayıcınız konum bilgisini vermiyor.", 5000); const b = $("#konumum"); b.disabled = true; b.querySelector("span").textContent = "Konum alınıyor";
    navigator.geolocation.getCurrentPosition((p) => { b.disabled = false; b.querySelector("span").textContent = "Bana en yakın"; const k = [p.coords.longitude, p.coords.latitude], y = T.map((t) => [uzak(k, t.konum), t]).sort((a, b) => a[0] - b[0]).slice(0, 40); liste = y.map((a) => a[1]); cizilen = 0; sonuclar.innerHTML = ""; satirlar(); $("#sayi").textContent = `Size en yakın ${liste.length} kabir. En yakını ${mesafe(y[0][0])}.`; listeyi(true); git(k, 11); },
      () => { b.disabled = false; b.querySelector("span").textContent = "Bana en yakın"; uyar("Konum alınamadı. Tarayıcıda konum iznini açıp yeniden deneyin.", 6000); }, { timeout: 12000, maximumAge: 300000 });
  };

  /* ---------- Yüzyıl ---------- */
  { const n = {}; for (const t of T) n[t.yy] = (n[t.yy] || 0) + 1;
    $("#yy").innerHTML = `<option value="">Bütün yüzyıllar</option>` + Object.keys(n).map(Number).filter((y) => y >= 7).sort((a, b) => a - b).map((y) => `<option value="${y}">${y}. yüzyıl (${n[y]})</option>`).join(""); }
  $("#yy").onchange = (e) => { yy = +e.target.value || 0; listele(); };

  /* ---------- Gece ve gündüz ---------- */
  function temaYaz() { const g = tema === "gece"; document.documentElement.dataset.tema = tema; $("#tema span").textContent = $("#tema").title = g ? "Gündüz görünümüne geç" : "Gece görünümüne geç"; $("meta[name=theme-color]").content = PALET[tema].cubuk; }
  $("#tema").onclick = () => {
    tema = tema === "gece" ? "gunduz" : "gece"; Object.assign(RENK, RENKLER[tema]); try { localStorage.setItem("tema", tema); } catch {} temaYaz();
    if (!harita || !hazir) return harita?.once("style.load", haritaBoya); haritaBoya();
  };
  function haritaBoya() { // haritayı yeniden yüklemeden yalnız renkleri değiştirir
    const s = stil(); harita.getSource("zemin").updateImage({ url: s.sources.zemin.url });
    for (const k of s.layers) { for (const [a, v] of Object.entries(k.paint || {})) harita.setPaintProperty(k.id, a, v); if (k.id === "ilad") harita.setLayoutProperty("ilad", "text-field", k.layout["text-field"]); }
  }
  temaYaz();

  /* ---------- Sözler ---------- */
  // Başlığın altında dönen âyet ve hadisler. Âyet mealleri Diyanet, Yûnus 62 kullanıcının seçtiği meal.
  const NEFES = [
    ["Bilesiniz ki, Allah’ın dostlarına hiçbir korku yoktur. Onlar üzülmeyeceklerdir de.", "Yûnus sûresi, 62. âyet"],
    ["Kişi sevdiği ile beraberdir.", "Hadîs-i şerîf · Buhârî, Edeb 96; Müslim, Birr 165"],
    ["Onlar Allah’a inanmış ve O’na karşı gelmekten sakınmışlardır.", "Yûnus sûresi, 63. âyet"],
    ["Sizin en hayırlılarınız, görüldükleri zaman Allah’ı hatırlatan kimselerdir.", "Hadîs-i şerîf · İbn Mâce, Zühd 4"],
    ["Ey inananlar! Allah’tan sakının ve doğrularla beraber olun.", "Tevbe sûresi, 119. âyet"],
    ["İnanıp yararlı iş işleyenleri Rahman sevgili kılacaktır.", "Meryem sûresi, 96. âyet"],
    ["Kulum bana nâfile ibadetlerle durmadan yaklaşır, nihayet ben onu severim.", "Hadîs-i kudsî · Buhârî, Rikāk 38"],
    ["Rahman’ın kulları yeryüzünde mütevazı yürürler.", "Furkân sûresi, 63. âyetten"],
    ["Dikkat edin, kalbler ancak Allah’ı anmakla huzura kavuşur.", "Ra‘d sûresi, 28. âyetten"]
  ];
  { const n = $("#nefes"); let k = 0; const yaz = () => { [n.querySelector("blockquote").textContent, n.querySelector("figcaption").textContent] = NEFES[k++ % NEFES.length]; n.classList.add("gorun"); }; yaz(); setInterval(() => { if (document.hidden || sahneAcik || $("#kart").open) return; n.classList.remove("gorun"); setTimeout(yaz, 1100); }, 16000); }
  let SOZ = [], sozNo = 0; const sozYaz = (kap, s) => { kap.querySelector("blockquote").textContent = s.soz; kap.querySelector("figcaption, cite").textContent = (s.eser ? `${s.kim}, ${s.eser}` : s.kim) + (s.anlam ? " (anlamı)" : ""); };
  fetch("veri/sozler.json").then((r) => (r.ok ? r.json() : [])).then((L) => { SOZ = L.map((s) => [Math.random(), s]).sort((a, b) => a[0] - b[0]).map((a) => a[1]); if (!SOZ.length) return; const k = $("#soz"); harita.on("zoom", () => k.classList.toggle("yakinda", harita.getZoom() > 8.5)); const degis = () => { if (document.hidden || $("#kart").open || sahneAcik) return; k.classList.remove("gorun"); setTimeout(() => { sozYaz(k, SOZ[sozNo++ % SOZ.length]); k.classList.add("gorun"); }, 1300); }; const don = () => { degis(); const s = SOZ[sozNo % SOZ.length].soz.length; setTimeout(don, 18000 + Math.min(100, s) * 100); }; don(); }).catch(() => {});

  /* ---------- Bilgi kartı ---------- */
  const kart = $("#kart"), paragraf = (d) => d.map((p) => `<p>${kacir(p)}</p>`).join(""), bolum = (b, ic) => (ic ? `<h3>${b}</h3>${ic}` : "");
  // Etiketsiz kare kabrin kendisidir; etiketli karede etiketin kabri mi yoksa yalnız çevresini mi anlattığına bakılır.
  const kabirKaresi = (e) => !e || (!/bulunduğu|yattığı|yanındaki|giden|çeşme|levha/i.test(e) && /^(Kabri|Türbe|Kümbet|Sanduka|Mezar sanduka|Avludaki sanduka|Sokaktan türbe|Sağdaki demir)|Türbesi( içi)?$|sandukaları$/.test(e));
  const gorunum = (t) => t.gorunum || (t.y && { foto: "Türbenin sınırı haritadan, biçimi fotoğraflardan alındı. Süslemeler benzetmedir, birebir kopya değildir." + (t.y.ickay ? "" : " İçinin fotoğrafına bakılmadı; iç düzeni döneminin üslubunda bir canlandırmadır."), harita: "Türbenin yeri ve sınırı gerçektir. Fotoğrafına henüz ulaşılamadığı için yüksekliği, cephesi ve içi döneminin üslubunda bir canlandırmadır.", yok: "Yapının bugünkü görünüşü doğrulanmadı. Gördüğünüz biçim temsilîdir." }[t.y.kay]);
  const GUVEN = { yapi: ["Yeri doğrulandı", "Türbenin kendisi haritada çizili ya da iki ayrı kaynak aynı yeri gösteriyor."], bina: ["Yeri yapıyla eşleşti", "Kayıtlı nokta, haritadaki küçük bir yapının üzerine ya da hemen yanına düşüyor."], cami: ["Cami veya tekke haziresinde", "Kabir bu yapının içinde ya da bahçesindedir. Tam yerini görevliye sorabilirsiniz."], nokta: ["Tek kaynaktan alındı", "Yeri tek bir kayda dayanıyor; birkaç on metre oynayabilir. Gitmeden önce sokak görüntüsüne bakmanızı öneririz."], mezarlik: ["Kabristan biliniyor, kabir işaretli değil", "Rota sizi kabristana götürür. Kabrin yerini görevliye sormanız gerekir."], koy: ["Yalnız köyü ya da mahallesi biliniyor", "Rota sizi yerleşime götürür. Kabrin yerini oradakilere sormanız gerekir."] };
  const tel = /Android|iPhone|iPad/i.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), elma = /iPhone|iPad|Mac/i.test(navigator.userAgent);
  const rotaBag = ([lon, lat]) => ({ g: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`, a: `https://maps.apple.com/?daddr=${lat},${lon}`, y: `https://yandex.com.tr/harita/?rtext=~${lat},${lon}&rtt=auto`, s: `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}` });
  function fotolar(o, F) { // gerçek fotoğraflar: ileri, geri, bütününü gösterme ve künye
    const g = kart.querySelector(".gorsel"), im = $("#buyukResim"); let i = 0;
    g.insertAdjacentHTML("beforeend", `<p class="fotoKunye"></p><div class="fotoDug">${F.length > 1 ? `<button type="button" data-f="-1" aria-label="Önceki fotoğraf"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><span></span><button type="button" data-f="1" aria-label="Sonraki fotoğraf"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>` : ""}<button type="button" data-f="0" aria-label="Fotoğrafın tamamını göster" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>`);
    const goster = () => { const [kim, lis, lu, kay, ne] = F[i]; im.src = `veri/foto/${o.id}-${i + 1}.webp`; im.alt = ne ? `${ne} (${o.ad})` : `${o.ad}, fotoğraf ${i + 1}`; g.querySelector(".fotoKunye").innerHTML = `${ne ? `<b class="fotoNe">${kacir(ne)}</b>` : ""}Fotoğraf: <a target="_blank" rel="noopener" href="${kacir(kay)}">${kacir(kim)}</a>, ${lu ? `<a target="_blank" rel="noopener" href="${kacir(lu)}">${kacir(lis)}</a>` : kacir(lis)}`; if (F.length > 1) g.querySelector(".fotoDug span").textContent = `${i + 1} / ${F.length}`; };
    g.querySelector(".fotoDug").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const y = +b.dataset.f; if (y) { i = (i + y + F.length) % F.length; goster(); } else b.setAttribute("aria-pressed", g.classList.toggle("tamami")); };
    let x0 = null; im.onpointerdown = (e) => (x0 = e.clientX); im.onpointerup = (e) => { const f = e.clientX - x0; if (F.length > 1 && x0 !== null && Math.abs(f) > 40) { i = (i + (f < 0 ? 1 : -1) + F.length) % F.length; goster(); } x0 = null; }; im.draggable = false;
    goster();
  }
  /* Sesli anlatım: cihazın kendi Türkçe sesi; yoksa düğme hiç çıkmaz */
  const SES = window.speechSynthesis, trSes = () => { const V = SES ? SES.getVoices().filter((v) => /^tr/i.test(v.lang)) : []; return V.find((v) => /natural|online|google/i.test(v.name)) || V[0]; };
  if (SES) SES.getVoices();
  const sus = () => { if (SES) SES.cancel(); const b = $("#dinle"); if (b) { b.textContent = "Dinle"; b.setAttribute("aria-pressed", false); } };
  const okunur = (s) => s.replace(/\b(I{1,3}|IV|VI{0,3}|IX)\. (?=[A-ZÇĞİÖŞÜ])/g, (m, r) => ({ I: "Birinci ", II: "İkinci ", III: "Üçüncü ", IV: "Dördüncü ", V: "Beşinci ", VI: "Altıncı ", VII: "Yedinci ", VIII: "Sekizinci ", IX: "Dokuzuncu " })[r]).replace(/\bHz\. /g, "Hazreti ");
  function dinle(t) {
    if ($("#dinle").getAttribute("aria-pressed") === "true") return sus(); sus();
    const P = [t.tamAd || t.ad, t.ozet, ...t.hayat, ...(t.turbe.length ? ["Türbesi.", ...t.turbe] : [])].flatMap((p) => okunur(p).match(/[^.!?]+[.!?”’]*\s*/g) || []), v = trSes(); let basladi = 0;
    P.forEach((p, i) => { const s = new SpeechSynthesisUtterance(p); s.lang = "tr-TR"; if (v) s.voice = v; s.rate = 0.94; s.onstart = () => (basladi = 1); if (i === P.length - 1) s.onend = () => { if (!basladi) uyar("Bu tarayıcıda sesli okuma çalışmadı.", 4000); sus(); }; SES.speak(s); });
    $("#dinle").textContent = "Durdur"; $("#dinle").setAttribute("aria-pressed", true);
  }
  addEventListener("pagehide", () => SES && SES.cancel());
  async function kartAc(o) {
    sus();
    kart.innerHTML = `<div class="gorsel">${o.resim ? `<img id="buyukResim" alt="${kacir(o.ad)}, ${o.foto ? "fotoğraf" : "üç boyutlu canlandırma"}" src="${resim(o)}">${o.foto ? "" : `<span class="etiket">Üç boyutlu canlandırma</span>`}` : `<i>${kandil(o)}</i>`}<div><h2 id="kartAd">${kacir(o.ad)}</h2><p>${kacir(altYazi(o))}</p></div></div><div class="yazi"><p class="bekle">Bilgiler yükleniyor</p></div><button type="button" class="kapat" aria-label="Kartı kapat"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    if (!kart.open) kart.showModal(); kart.querySelector(".kapat").onclick = kapat; let t;
    try { [t] = await ayrinti(o); } catch { if (secili === o) kart.querySelector(".yazi").innerHTML = `<p>Bilgiler yüklenemedi. Bağlantınızı kontrol edip kartı yeniden açın.</p>`; return; }
    if (secili !== o) return; if (t.foto) fotolar(o, t.foto); if (!o.yaklasik) onHazirla(o, t); const b = rotaBag(t.konum), y = t.yatanlar, e = t.eserler, gv = GUVEN[t.gv || "yapi"], s = SOZ.find((s) => s.id === t.id) || SOZ.filter((s) => sade(t.ad + t.tamAd).includes(sade(s.kim).split(" ").pop()) && sade(s.kim).split(" ").every((k) => sade(`${t.ad} ${t.tamAd}`).includes(k)))[0];
    const yakin = T.filter((q) => q !== o).map((q) => [uzak(o.konum, q.konum), q]).sort((a, b) => a[0] - b[0]).slice(0, 6);
    const komsu = t.komsu && BUL.get(t.komsu), sahneId = o.yaklasik ? komsu?.id : t.id; if (sahneId) kart.querySelector(".gorsel").insertAdjacentHTML("beforeend", `<button type="button" id="gez" class="ana">${o.yaklasik ? "Bulunduğu yeri üç boyutlu gez" : "Türbeyi üç boyutlu gez"}</button>`);
    kart.querySelector(".yazi").innerHTML = `
      ${t.tamAd ? `<p class="tam">${kacir(t.tamAd)}</p>` : ""}<p class="ozet">${kacir(t.ozet)}</p>
      <dl>${t.vefat ? `<dt>Vefatı</dt><dd>${kacir(t.vefat)}</dd>` : ""}${t.yol ? `<dt>Yolu</dt><dd>${kacir(t.yol)}</dd>` : ""}<dt>Yeri</dt><dd>${kacir(t.adres ? t.adres.split(", ").filter((x, i, d) => d.indexOf(x) === i).join(", ") : altYazi(o))}</dd>${t.durum ? `<dt>Kabir</dt><dd>${kacir(t.durum)}</dd>` : ""}</dl>
      <div class="yolla"><a class="ana" target="_blank" rel="noopener" href="${elma && tel ? b.a : b.g}">Yol tarifi al</a><button type="button" id="rotaya" aria-pressed="${rota.includes(o.id)}">${rota.includes(o.id) ? "Rotamdan çıkar" : "Rotama ekle"}</button><button type="button" id="gezdimDug" aria-pressed="${!!gezdim[o.id]}">Ziyaret ettim</button>${trSes() && t.hayat.length ? `<button type="button" id="dinle" aria-pressed="false">Dinle</button>` : ""}${navigator.share ? `<button type="button" id="paylas">Paylaş</button>` : ""}</div>
      <p class="baska">Başka haritayla: <a target="_blank" rel="noopener" href="${elma && tel ? b.g : b.a}">${elma && tel ? "Google" : "Apple"}</a><a target="_blank" rel="noopener" href="${b.y}">Yandex</a><a target="_blank" rel="noopener" href="${b.s}">Sokak görüntüsü</a></p>
      <div id="gezNot"></div>
      ${(t.foto || []).some((x) => kabirKaresi(x[4])) ? "" : `<p class="fotoAra">Bu kabrin serbest izinli fotoğrafına henüz ulaşılamadı. Ziyaretçilerin çektikleri: <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.ad} ${/türbe|kümbet/i.test(o.ad) ? "" : "türbesi "}${o.semt && o.semt !== o.il ? o.semt.split(",")[0] + " " : ""}${o.il}`)}">Google Haritalar</a><a target="_blank" rel="noopener" href="https://yandex.com.tr/gorsel/search?text=${encodeURIComponent(`${o.ad} türbesi ${o.il}`)}">Yandex Görsel</a></p>`}
      ${gv ? `<p class="guven ${t.gv || "yapi"}"><strong>${gv[0]}.</strong> ${kacir(t.konumNotu || (t.tur === "makam" ? gv[1].replace("Kabir bu", "Makam bu").replace("Kabrin yerini", "Makamın yerini") : gv[1]))}</p>` : ""}
      ${t.ziyaretNotu ? `<p class="not">${kacir(t.ziyaretNotu)}</p>` : ""}
      ${s ? `<figure><blockquote>${kacir(s.soz)}</blockquote><figcaption>${kacir(s.kim)}${s.eser ? `, ${kacir(s.eser)}` : ""}</figcaption></figure>` : ""}
      ${bolum("Hayatı", paragraf(t.hayat))}<div id="gonul"></div>${bolum("Türbesi", paragraf(t.turbe))}
      ${bolum("Burada yatanlar", (y.aciklama ? `<p>${kacir(y.aciklama)}</p>` : "") + (y.liste.length ? `<ul>${y.liste.map(([a, b]) => `<li><strong>${kacir(a)}</strong> ${kacir(b)}</li>`).join("")}</ul>` : ""))}
      ${bolum("Kıssalar ve menkıbeler", t.menkibeler.length ? `<p class="kucuk">Bunlar nesilden nesile aktarılan rivayetlerdir, tarihî belge değildir.</p>${t.menkibeler.map(([a, b], i) => `<details${i ? "" : " open"}><summary>${kacir(a)}</summary><p>${kacir(b)}</p></details>`).join("")}` : t.menkibeNotu ? `<p>${kacir(t.menkibeNotu)}</p>` : "")}
      ${e ? bolum("Eserleri", (e.aciklama ? `<p>${kacir(e.aciklama)}</p>` : "") + (e.liste.length ? `<ul>${e.liste.map((x) => `<li>${kacir(x)}</li>`).join("")}</ul>` : "")) : ""}
      ${t.farklar.length ? bolum("Kaynakların ayrıldığı noktalar", paragraf(t.farklar)) : ""}
      <h3>Yakınındaki kabirler</h3><ul class="yakin">${yakin.map(([m, q]) => `<li><button type="button" data-id="${q.id}">${q.resim ? `<img alt="" loading="lazy" src="${resim(q, 1)}">` : `<i>${kandil(q)}</i>`}<strong>${kacir(q.ad)}</strong><small>${mesafe(m)}</small></button></li>`).join("")}</ul>
      ${bolum("Kaynaklar", `<ul class="kaynak">${t.kaynaklar.map(([a, u]) => (/^https?:/.test(u || "") ? `<li><a target="_blank" rel="noopener" href="${kacir(u)}">${kacir(a)}</a></li>` : `<li>${kacir(a)}</li>`)).join("") || "<li>Yeri: OpenStreetMap ve Vikiveri</li>"}</ul>`)}
      ${gorunum(t) ? `<p class="kucuk">Üç boyutlu görünüm: ${kacir(gorunum(t))} Çevredeki evlerin yeri gerçek, cepheleri temsilîdir.</p>` : ""}`;
    const notCiz = () => { const g = gezdim[o.id], k = $("#gezNot"); $("#gezdimDug").setAttribute("aria-pressed", !!g); k.innerHTML = g ? `<div class="gezNot"><label>Ziyaret günü <input type="date" value="${g.g}" max="${bugun()}"></label><label>Notum <textarea rows="2" maxlength="600" placeholder="Hatırlamak istediğiniz bir şey">${kacir(g.n || "")}</textarea></label></div>` : ""; if (g) { k.querySelector("input").onchange = (e) => { if (e.target.value) g.g = e.target.value; defterYaz(); }; k.querySelector("textarea").oninput = (e) => { g.n = e.target.value; defterYaz(); }; } };
    bagYukle().then(() => { const H = BAG.filter((b) => b[1] === o.id).map((b) => b[0]), Tl = BAG.filter((b) => b[0] === o.id).map((b) => b[1]), k = $("#gonul"); if (secili !== o || !k || !(H.length + Tl.length)) return; const s = (a, L) => (L.length ? `<p><span>${a}</span>${L.map((i) => `<button type="button" data-id="${i}">${kacir(BUL.get(i).ad)}</button>`).join("")}</p>` : "");
      k.innerHTML = `<h3>Gönül bağları</h3>${s(H.length > 1 && !H.includes("somuncu-baba") ? "Hocaları" : "Hocası", H.includes("somuncu-baba") ? ["somuncu-baba"] : H)}${s("Yetiştirdikleri", Tl)}<button type="button" class="halkaGor">Silsileyi haritada gör</button>`;
      k.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.id) return ac(b.dataset.id); kapat(); halkaAc(o.id); }; });
    notCiz(); $("#gezdimDug").onclick = () => { if (gezdim[o.id]) { if (gezdim[o.id].n && !confirm("Bu ziyaretin notu da silinecek. Defterden çıkarılsın mı?")) return; delete gezdim[o.id]; } else gezdim[o.id] = { g: bugun(), n: "" }; defterYaz(); notCiz(); listele(); };
    if ($("#gez")) $("#gez").onclick = () => (location.hash = `${o.id}/gez`);
    $("#rotaya").onclick = () => { rotaDegis(o.id); const v = rota.includes(o.id); $("#rotaya").setAttribute("aria-pressed", v); $("#rotaya").textContent = v ? "Rotamdan çıkar" : "Rotama ekle"; };
    if ($("#dinle")) $("#dinle").onclick = () => dinle(t);
    if ($("#paylas")) $("#paylas").onclick = () => navigator.share({ title: `${o.ad} | Mübarekler`, text: t.ozet, url: location.href }).catch(() => {});
    kart.querySelector(".yakin").onclick = (e) => { const b = e.target.closest("button"); if (b) ac(b.dataset.id); };
  }
  kart.addEventListener("cancel", (e) => { e.preventDefault(); kapat(); });
  kart.addEventListener("click", (e) => { if (e.target === kart) kapat(); });
  const ac = (id) => (location.hash = id), kapat = () => { sus(); history.pushState(null, "", location.pathname + location.search); adres(); };

  function adres() {
    const [id, kip] = decodeURIComponent(location.hash.slice(1)).split("/"), t = BUL.get(id) || null, once = secili; secili = t;
    document.title = t ? `${t.ad} | Mübarekler` : "Mübarekler: Türbeler Haritası"; isaretle(t);
    if (!t) { if (kart.open) kart.close(); sahnedenCik(); return; }
    if (kip === "gez" && !t.yaklasik) { sus(); if (kart.open) kart.close(); return sokagaIn(t); }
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
    k.innerHTML = `<details><summary>Ziyaret rotam <b>${L.length}</b></summary><ol>${L.map((t) => `<li><button type="button" data-id="${t.id}">${kacir(t.ad)}<small>${kacir(t.semt || t.il)}</small></button><button type="button" data-sil="${t.id}" aria-label="${kacir(t.ad)} durağını çıkar">Çıkar</button></li>`).join("")}</ol>${m ? `<p>${sure(m, L.length)}</p>` : ""}<div>${L.length > 2 ? `<button type="button" id="rotaDiz">En kısa sıraya diz</button>` : ""}<button type="button" id="rotaPay">Rotayı paylaş</button><button type="button" id="rotaSil">Rotayı temizle</button><a class="ana" target="_blank" rel="noopener" href="${u}">Rotayı haritada aç</a></div></details>`;
    k.firstElementChild.open = rotaCiz.acik ?? false; k.firstElementChild.ontoggle = (e) => (rotaCiz.acik = e.target.open);
    k.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.sil) rotaDegis(b.dataset.sil); else if (b.dataset.id) ac(b.dataset.id); else if (b.id === "rotaPay") rotaPaylas(rota); else if (b.id === "rotaSil") { if (confirm("Rotanızdaki bütün duraklar çıkarılsın mı?")) { rota = []; rotaCiz(); } } else if (b.id === "rotaDiz") { rota = kisalt(L).map((t) => t.id); rotaCiz(); } };
  }
  /* ---------- Hazır rotalar ve ziyaret defterim ---------- */
  // Kaynak: Diyanet İşleri Başkanlığı, Hadislerle İslâm, "Kabir Ziyareti" bölümü (Arapça metin ve hadis numaraları oradan)
  const ADAB = `<div class="adab"><p class="giris">“Ben size kabirleri ziyareti yasaklamıştım, artık onları ziyaret edin. Çünkü kabirleri ziyarette ölümü hatırlatma ve ibret vardır.”<small>Ebû Dâvûd, Cenâiz, 75, 77</small></p>
    <h3>Kabristana girerken verilen selâm</h3><p class="arapca" lang="ar" dir="rtl">اَلسَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ وَإِنَّا إِنْ شَاءَ اللّٰهُ لَلَاحِقُونَ أَسْأَلُ اللّٰهَ لَنَا وَلَكُمُ الْعَافِيَةَ</p>
    <p class="okunus">Es-selâmü aleyküm ehle’d-diyâri mine’l-mü’minîne ve’l-müslimîn. Ve innâ in şâallâhü le-lâhikûn. Es’elullâhe lenâ ve lekümü’l-âfiyeh.</p>
    <p>“Selâm size ey bu diyarın mümin ve Müslüman olan sakinleri! Bizler de inşallah size katılacağız. Allah’tan bize ve size afiyet dilerim.”</p><p class="kucuk">Peygamber Efendimiz’in ashâbına öğrettiği selâm. Müslim, Cenâiz, 104</p>
    <h3>Türbede</h3><ul><li>Önce selâm verilir, kabirde yatan için Allah’tan rahmet ve mağfiret dilenir.</li><li>Kur’an okunur, ölüm ve âhiret tefekkür edilir.</li><li>O zatın hayatı ve bıraktığı eserler hatırlanır, güzel hâlleri örnek alınır.</li><li>Sessiz olunur, başkasının duası bölünmez. Fotoğraf çekmeden önce izin sorulur.</li></ul>
    <h3>Kaçınılması gerekenler</h3><ul><li>Dua ve dilek yalnız Allah’a yapılır; kabirde yatandan bir şey istenmez.</li><li>Kabre doğru namaz kılınmaz.</li><li>Türbe başında kurban kesilmez.</li><li>Yüksek sesle ağıt yakılmaz.</li></ul>
    <p class="kucuk">Kaynak: Diyanet İşleri Başkanlığı, Hadislerle İslâm, “Kabir Ziyareti” bölümü. <a target="_blank" rel="noopener" href="https://webdosya.diyanet.gov.tr/ramazan/UserFiles/00000000-0000-0000-0000-000000000000/2024/3/14/4f3d7652-296b-4237-8e01-a21df1f385c2.pdf">Bölümün tamamı (PDF)</a>. Sessizlik ve fotoğraf hatırlatması bu siteye aittir.</p></div>`;
  const defter = $("#defter"); let sekme = "rota", ROTALAR = null;
  function silsileler() {
    const g = new Set(), L = []; for (const [a] of BAG) { if (g.has(a)) continue; const B = halka(a); for (const b of B) b.forEach((i) => g.add(i)); L.push(B); }
    const kart = L.map((B) => ({ M: merkezi(B), K: [...new Set(B.flat())].map((i) => BUL.get(i)) })).filter((x) => x.K.length > 2).sort((a, b) => b.K.length - a.K.length);
    return `<p class="silsileGiris">Bir gönülden ötekine uzanan yollar. Seçtiğiniz halka haritada çizilir.</p><ul class="silsileler">${kart.map(({ M, K }) => `<li><button type="button" data-halka="${M.id}">${M.resim ? `<img alt="" loading="lazy" src="${resim(M, 1)}">` : `<i>${kandil(M)}</i>`}<span><strong>${kacir(M.ad)} halkası</strong><small>${K.length} zat · ${[...new Set(K.map((t) => t.il))].slice(0, 4).map(kacir).join(", ")}</small></span></button></li>`).join("")}</ul><p class="kucuk">Yalnız sitedeki kaynaklı kayıtlarda geçen hoca ve talebe bağları gösterilir; silsilelerin tamamı değildir.</p>`;
  }
  /* Vefat günü bilinenlerden, yıl dönümü en yakın olanlar (bugün dahil) */
  const AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" ");
  function yakinVefat(n = 5, b = new Date()) {
    const bugun = new Date(b.getFullYear(), b.getMonth(), b.getDate());
    return T.flatMap((t) => { const m = /^(\d{1,2}) (\S+) (\d{3,4})(?!\d)/.exec(t.vefat || ""), a = m ? AY.indexOf(m[2]) : -1; if (a < 0) return [];
      let g = new Date(bugun.getFullYear(), a, +m[1]); if (g < bugun) g = new Date(bugun.getFullYear() + 1, a, +m[1]);
      return [{ t, kalan: Math.round((g - bugun) / 864e5), gun: `${m[1]} ${m[2]}`, yil: g.getFullYear() - m[3], v: m[3] }]; }).sort((x, y) => x.kalan - y.kalan).slice(0, n);
  }
  const vefatlar = () => { const L = yakinVefat(); return L.length ? `<h3 class="bugunler">Vefat yıl dönümü yaklaşanlar</h3><ul class="gezdiklerim">${L.map(({ t, kalan, gun, yil, v }) => `<li><button type="button" data-id="${t.id}">${t.resim ? `<img alt="" loading="lazy" src="${resim(t, 1)}">` : `<i>${kandil(t)}</i>`}<span><strong>${kacir(t.ad)}</strong><small>${kalan === 0 ? "Bugün" : kalan === 1 ? "Yarın" : gun} · vefatının ${yil}. yılı (${v}) · ${kacir(t.il)}</small></span></button></li>`).join("")}</ul>` : ""; };
  // Süre tahminleri: kuş uçuşunun 1,3 katı yol; yürüyüş saatte 4,5 km, araba 50 km; her durakta 15 dakika
  const saat = (dk) => { const y = Math.max(1, Math.round(dk / 30)) / 2; return y === 0.5 ? "yarım saat" : `${String(y).replace(".5", " buçuk")} saat`; };
  const yayan = (m) => m * 1.3 <= 8;
  const sure = (m, n) => m ? `${yayan(m) ? "Yürüyerek" : "Arabayla"} yaklaşık ${saat((m * 1.3) / (yayan(m) ? 4.5 : 50) * 60 + n * 15)} · ${mesafe(m * 1.3)} yol` : "Tek durak";
  const boyu = (L) => L.slice(1).reduce((a, t, i) => a + uzak(L[i].konum, t.konum), 0);
  const mapsRota = (L) => { const n = L.map((t) => `${t.konum[1]},${t.konum[0]}`); return `https://www.google.com/maps/dir/?api=1&destination=${n.at(-1)}${n.length > 1 ? `&waypoints=${encodeURIComponent(n.slice(0, -1).join("|"))}` : ""}&travelmode=${yayan(boyu(L)) ? "walking" : "driving"}`; };
  function kroki(L, no) { // durakların gerçek konumlarına göre küçük yol çizimi
    const o = Math.cos((L[0].konum[1] * Math.PI) / 180), X = L.map((t) => t.konum[0] * o), Y = L.map((t) => -t.konum[1]), x0 = Math.min(...X), y0 = Math.min(...Y), gx = Math.max(...X) - x0, gy = Math.max(...Y) - y0;
    const G = no ? 640 : 120, H = no ? 260 : 84, p = no ? 30 : 12, k = Math.min((G - 2 * p) / (gx || 1e-9), (H - 2 * p) / (gy || 1e-9)), N = L.map((t, i) => [G / 2 + (X[i] - x0 - gx / 2) * k, H / 2 + (Y[i] - y0 - gy / 2) * k]);
    if (no) for (let d = 0; d < 60; d++) for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j], dx = b[0] - a[0] || 0.1, dy = b[1] - a[1], u = Math.hypot(dx, dy); if (u < 27) { const f = (27 - u) / 2 / (u || 1); a[0] -= dx * f; a[1] -= dy * f; b[0] += dx * f; b[1] += dy * f; } }
    for (const n of N) { n[0] = Math.min(G - 15, Math.max(15, n[0])); n[1] = Math.min(H - 15, Math.max(15, n[1])); }
    const kutu = N.map(([x, y]) => [x - 15, y - 15, x + 15, y + 15]), etiket = no ? L.map((t, i) => { const [x, y] = N[i], g = t.ad.length * 8.3 + 6; for (const s of x >= G / 2 ? [1, -1] : [-1, 1]) { const k = s > 0 ? [x + 18, y - 9, x + 18 + g, y + 9] : [x - 18 - g, y - 9, x - 18, y + 9]; if (k[0] < 4 || k[2] > G - 4 || kutu.some((b) => k[0] < b[2] && k[2] > b[0] && k[1] < b[3] && k[3] > b[1])) continue; kutu.push(k); return `<text class="ad" x="${(x + 20 * s).toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="${s > 0 ? "start" : "end"}">${kacir(t.ad)}</text>`; } return ""; }).join("") : "";
    return `<svg class="kroki" viewBox="0 0 ${G} ${H}" role="img" aria-label="Durakların birbirine göre yeri"><polyline points="${N.map((n) => n.map((s) => s.toFixed(1)).join()).join(" ")}"/>${N.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${no ? 13 : 4}"/>${no ? `<text x="${x.toFixed(1)}" y="${(y + 4.6).toFixed(1)}">${i + 1}</text>` : ""}`).join("")}${etiket}</svg>`;
  }
  const kucukResim = (t) => (t.resim ? `<img alt="" loading="lazy" src="${resim(t, 1)}">` : `<i>${kandil(t)}</i>`);
  let acikRota = null, onIl = "", onSayi = 5;
  function rotaListesi() {
    const kartlar = ROTALAR.map((r, n) => { const L = kisalt(r.d.map((i) => BUL.get(i)).filter(Boolean)), F = L.filter((t) => t.foto).slice(0, 3), g = L.filter((t) => gezdim[t.id]).length;
      return `<li><button type="button" data-hazir="${n}"><span class="uclu">${F.map((t, i) => `<img alt="" loading="lazy" src="${resim(t, i > 0)}">`).join("")}</span><strong>${kacir(r.ad)}</strong><small>${kacir(r.yer)} · ${L.length} durak</small><small>${sure(boyu(L), L.length)}</small>${g ? `<span class="ilerle" aria-label="${L.length} durağın ${g} tanesi ziyaret edildi"><b style="width:${(100 * g) / L.length}%"></b></span>` : ""}</button></li>`; }).join("");
    const iller = [...new Set(T.filter((t) => !t.yaklasik).map((t) => t.il))].filter((i) => T.filter((t) => t.il === i && !t.yaklasik).length > 2).sort((a, b) => a.localeCompare(b, "tr"));
    return `<div class="oneri"><div><h3>Kendi şehrin için rota kur</h3><p>Şehri ve durak sayısını seç, birbirine yakın türbeleri senin için sıralayalım.</p></div><label>Şehir<select id="onIl">${iller.map((i) => `<option${i === (onIl || il || "İstanbul") ? " selected" : ""}>${kacir(i)}</option>`).join("")}</select></label><label>Durak<select id="onSayi">${[3, 5, 8, 10].map((n) => `<option${n === onSayi ? " selected" : ""}>${n}</option>`).join("")}</select></label><button type="button" class="ana" id="onKur">Rota öner</button></div>
      <h3 class="bugunler">Hazır rotalar</h3><ul class="rotaKart">${kartlar}</ul>${vefatlar()}`;
  }
  function rotaOner(sehir, n) { // tanınmış ve birbirine yakın duraklar
    const C = T.filter((t) => t.il === sehir && !t.yaklasik); let en = null;
    for (const s of [...C].sort((a, b) => b.bilgi - a.bilgi || !!b.foto - !!a.foto || a.no - b.no).slice(0, 14)) {
      const L = [s, ...C.filter((t) => t !== s && uzak(t.konum, s.konum) > 0.02).sort((a, b) => uzak(a.konum, s.konum) / (1 + a.bilgi + (a.foto ? 1 : 0)) - uzak(b.konum, s.konum) / (1 + b.bilgi + (b.foto ? 1 : 0))).slice(0, n - 1)], R = kisalt(L), p = L.reduce((a, t) => a + t.bilgi + (t.foto ? 1 : 0), 0) - Math.min(30, boyu(R)) * 0.7;
      if (!en || p > en.p) en = { p, R }; }
    return { ad: `${sehir} için önerilen rota`, yer: sehir, yazi: "Yeri doğrulanmış kayıtlardan, birbirine yakın olanlar seçildi.", d: (en?.R || []).map((t) => t.id) };
  }
  async function rotaAyrinti(r) {
    const L = kisalt(r.d.map((i) => BUL.get(i)).filter(Boolean)), D = await Promise.all(L.map((t) => ayrinti(t).then((a) => a[0]).catch(() => ({})))), K = L.find((t) => t.foto) || L[0], m = boyu(L);
    return `<button type="button" class="geri" data-geri>Bütün rotalar</button><div class="rotaUst">${K.resim ? `<img alt="${kacir(K.ad)}" src="${resim(K)}">` : ""}<div><h2>${kacir(r.ad)}</h2><p>${kacir(r.yazi)}</p><p class="olcu">${L.length} durak · ${sure(m, L.length)}</p><div class="dugmeler"><button type="button" class="ana" data-kur>Haritada göster</button><a target="_blank" rel="noopener" href="${mapsRota(L)}">Yol tarifini aç</a><button type="button" data-pay>Paylaş</button></div></div></div>
      ${L.length > 2 ? kroki(L, 1) : ""}<ol class="duraklar">${L.map((t, i) => `<li><button type="button" data-id="${t.id}">${kucukResim(t)}<span><strong>${kacir(t.ad)}</strong><small>${[t.semt || t.il, t.vefat ? `vefatı ${t.vefat}` : t.yy ? `${t.yy}. yüzyıl` : ""].filter(Boolean).map(kacir).join(" · ")}${gezdim[t.id] ? ` · <b>Ziyaret ettim</b>` : ""}</small>${D[i].ozet ? `<em>${kacir(D[i].ozet)}</em>` : ""}</span></button>${L[i + 1] ? `<p>Sonraki durak ${mesafe(uzak(t.konum, L[i + 1].konum) * 1.3)}</p>` : ""}</li>`).join("")}</ol><p class="kucuk">Süre ve yol tahminîdir; her durağa 15 dakika sayıldı. Türbelerin açık olduğu saatler değişebilir, gitmeden önce sorunuz.</p>`;
  }
  async function rotaPaylas(ids) {
    const u = `${location.origin}${location.pathname}?rota=${ids.join(",")}`;
    try { if (tel && navigator.share) return await navigator.share({ title: "Ziyaret rotası | Mübarekler", url: u }); await navigator.clipboard.writeText(u); uyar("Rotanın bağlantısı kopyalandı. İstediğiniz yere yapıştırabilirsiniz.", 4000); } catch (e) { if (e?.name !== "AbortError") prompt("Rotanın bağlantısı:", u); }
  }
  function rotaKur(ids) {
    if (rota.length && rota.some((i) => !ids.includes(i)) && !confirm("Şu anki rotanızın yerine bu rota kurulsun mu?")) return; const L = ids.map((i) => BUL.get(i)).filter(Boolean).slice(0, 10); if (!L.length) return;
    rota = L.map((t) => t.id); rotaCiz.acik = !dar.matches; rotaCiz(); if (defter.open) defter.close(); listeyi(false);
    if (harita && hazir) harita.fitBounds(L.reduce((k, t) => k.extend(t.konum), new maplibregl.LngLatBounds()), { padding: bosluk(50, dar.matches ? { bottom: 60 } : { right: 340 }), maxZoom: 15, duration: sakin.matches ? 0 : 1600 });
  }
  function gelenRota() { const s = new URLSearchParams(location.search).get("rota"), L = s ? [...new Set(s.split(","))].filter((i) => BUL.has(i)).slice(0, 10) : []; if (!L.length) return; history.replaceState(null, "", location.pathname + location.hash); acikRota = { ad: "Sizinle paylaşılan rota", yer: "", yazi: "Bu rota size gönderildi. Haritada açabilir ya da duraklara tek tek bakabilirsiniz.", d: L }; sekme = "rota"; defterCiz().then(() => defter.open || defter.showModal()); }
  const sozListesi = () => { const k = {}; for (const s of SOZ) (k[s.kim] ||= []).push(s);
    return `<h2 class="sozBas">Âyet ve hadisler</h2><div class="sozler">${NEFES.map(([a, b]) => `<figure><blockquote>${kacir(a)}</blockquote><figcaption>${kacir(b)}</figcaption></figure>`).join("")}</div><h2 class="sozBas">Gönül ehlinden</h2>${Object.entries(k).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "tr")).map(([kim, L]) => { const t = L.map((s) => BUL.get(s.id)).find(Boolean) || T.find((t) => [sade(t.ad), sade(t.tamAd)].includes(sade(kim))); return `<h3 class="kim">${kacir(kim)}${t ? ` <button type="button" data-id="${t.id}">Türbesini gör</button>` : ""}</h3><div class="sozler">${L.map((s) => `<figure><blockquote>${kacir(s.soz)}</blockquote><figcaption>${kacir(s.eser || "")}${s.anlam ? " (anlamı)" : ""}${s.kaynak?.[1] ? ` <a target="_blank" rel="noopener" href="${kacir(s.kaynak[1])}">Kaynağı</a>` : ""}</figcaption></figure>`).join("")}</div>`; }).join("")}`; };
  function defterim() {
    const G = Object.entries(gezdim).filter(([i]) => BUL.has(i)).sort((a, b) => (a[1].g < b[1].g ? 1 : -1)), ilS = new Set(G.map(([i]) => BUL.get(i).il)).size;
    return G.length ? `<p class="toplam"><b>${G.length}</b> kabir, <b>${ilS}</b> il</p><ul class="gezdiklerim">${G.map(([i, g]) => { const t = BUL.get(i); return `<li><button type="button" data-id="${i}">${kucukResim(t)}<span><strong>${kacir(t.ad)}</strong><small>${kacir(t.il)} · ${gun(g.g)}</small>${g.n ? `<em>${kacir(g.n)}</em>` : ""}</span></button></li>`; }).join("")}</ul><p class="kucuk">Defter yalnız bu cihazda durur. Tarayıcı verileri silinirse defter de silinir.</p>` : `<p class="bos">Defteriniz henüz boş. Bir türbenin kartında “Ziyaret ettim” düğmesine basınca buraya yazılır; gününü ve notunuzu da ekleyebilirsiniz.</p>`;
  }
  async function defterCiz() {
    if (!ROTALAR) ROTALAR = await cek("veri/rotalar.json").catch(() => []);
    for (const b of defter.querySelectorAll("[data-sekme]")) b.setAttribute("aria-pressed", b.dataset.sekme === sekme);
    await bagYukle(); const s = sekme, ic = s === "adab" ? ADAB : s === "silsile" ? silsileler() : s === "soz" ? sozListesi() : s === "defter" ? defterim() : acikRota ? await rotaAyrinti(acikRota) : rotaListesi();
    if (s !== sekme) return; $("#defterIc").innerHTML = ic; $("#defterIc").scrollTop = 0;
  }
  const defterAc = async (s) => { if (s) sekme = s; await defterCiz(); if (!defter.open) defter.showModal(); $("#defterIc").scrollTop = 0; };
  $("#defterAc").onclick = () => { acikRota = null; defterAc(sekme); }; $("#sozAc").onclick = () => defterAc("soz");
  defter.onchange = (e) => { if (e.target.id === "onIl") onIl = e.target.value; if (e.target.id === "onSayi") onSayi = +e.target.value; };
  defter.onclick = (e) => {
    if (e.target === defter) return defter.close(); const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("kapat")) defter.close(); else if (b.dataset.sekme) { sekme = b.dataset.sekme; acikRota = null; defterCiz(); } else if (b.dataset.halka) { defter.close(); halkaAc(b.dataset.halka); } else if (b.dataset.id) { defter.close(); ac(b.dataset.id); }
    else if (b.dataset.hazir) { acikRota = ROTALAR[b.dataset.hazir]; defterCiz(); } else if (b.id === "onKur") { onIl = $("#onIl").value; onSayi = +$("#onSayi").value; acikRota = rotaOner(onIl, onSayi); defterCiz(); }
    else if ("geri" in b.dataset) { acikRota = null; defterCiz(); } else if ("kur" in b.dataset) rotaKur(kisalt(acikRota.d.map((i) => BUL.get(i)).filter(Boolean)).map((t) => t.id)); else if ("pay" in b.dataset) rotaPaylas(acikRota.d);
  };
  function kisalt(L) { // her başlangıçtan en yakın komşu, sonra çaprazları aç
    let en = null; const boy = (R) => R.slice(1).reduce((a, t, i) => a + uzak(R[i].konum, t.konum), 0);
    for (const b of L) { let R = [b], K = L.filter((t) => t !== b); while (K.length) { const s = R.at(-1), y = K.reduce((a, t) => (uzak(s.konum, t.konum) < uzak(s.konum, a.konum) ? t : a)); R.push(y); K = K.filter((t) => t !== y); }
      for (let d = true; d; ) { d = false; for (let i = 0; i < R.length - 1; i++) for (let j = i + 1; j < R.length; j++) { const Y = [...R.slice(0, i), ...R.slice(i, j + 1).reverse(), ...R.slice(j + 1)]; if (boy(Y) < boy(R) - 1e-6) { R = Y; d = true; } } } if (!en || boy(R) < boy(en)) en = R; } return en;
  }

  /* ---------- 3D sokak sahnesi ---------- */
  let sahne = null, hafif = /[?&]hafif/.test(location.search), kopma = 0; const perde = $("#perde"), hz = $("#hazirlik");
  // Telefonda sayfa bellek yüzünden kapanırsa iz kalır; sonraki açılışta en hafif düzene geçilir
  const iz = { al: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, koy: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* gizli pencere */ } } };
  let cep = tel ? +(iz.al("mb-cep") || 1) : 0, cokme = null;
  if (iz.al("mb-gezide")) { cokme = iz.al("mb-gezide"); iz.koy("mb-gezide"); if (tel) { if (cep < 2) iz.koy("mb-cep", cep = 2); else cep = 3; } }
  addEventListener("pagehide", () => iz.koy("mb-gezide")); document.addEventListener("visibilitychange", () => iz.koy("mb-gezide", document.visibilityState === "visible" && secili && (sahneAcik || !perde.hidden) ? secili.id : null));
  function koptu() { // ekran kartı belleği yetmedi: daha hafif ayarla baştan kur, olmazsa karta dön
    const t = secili; console.info("3B görüntü kesildi, hafif ayarla yeniden kuruluyor"); iz.koy("mb-gezide");
    sahne?.yokEt(); sahne = window.sahne = null; sahnedenCik(); if (!t) return;
    if (++kopma > 2 || cep > 1) { uyar("Bu cihazın ekran kartı üç boyutlu gezinti için şu an yetmiyor. Kartlardan ve haritadan gezmeye devam edebilirsiniz.", 9000); return ac(t.id); }
    hafif = true; if (tel) iz.koy("mb-cep", cep = 2); setTimeout(() => secili === t && sokagaIn(t), 1200);
  }
  const betik = (yol, kez = 0) => new Promise((tamam, hata) => { const s = document.createElement("script"); s.src = yol + (kez ? "?" + kez : ""); s.onload = tamam; s.onerror = () => { s.remove(); kez < 2 ? setTimeout(() => betik(yol, kez + 1).then(tamam, hata), 700 * (kez + 1)) : hata(new Error(yol)); }; document.head.append(s); });
  const yineDene = async (is, kez = 0) => { try { return await is(kez); } catch (e) { if (kez > 1) throw e; await new Promise((r) => setTimeout(r, 700 * (kez + 1))); return yineDene(is, kez + 1); } }; // telefon bağlantısı bir an kopunca ziyaret düşmesin
  // Kart okunurken sahnenin dosyaları sessizce indirilir; ziyaret düğmesine basınca beklenmez. Veri tasarrufu açıksa yapılmaz.
  const onHazirla = (o, t) => { const b = navigator.connection; if (b?.saveData || /2g/.test(b?.effectiveType || "")) return; setTimeout(() => { if (secili !== o || sahneAcik) return; import("./sahne/sahne.js").then((m) => secili === o && m.asilHazirla(t).then(() => secili === o && !sahneAcik && (!tel || /wifi|ethernet/.test(b?.type || "")) && m.dokuIndir())).catch(() => {}); if (t.sahne) import("./sahne/kaydir.js").then((k) => k.sahneIndir(t.sahne)).catch(() => {}); }, 1200); };
  async function sokagaIn(o) {
    if (cep > 2 && cokme === o.id) { cokme = null; cep = 2; uyar("Üç boyutlu gezinti bu telefonu zorladı ve sayfa kapandı. Bilgi kartından devam edebilirsiniz.", 9000); return ac(o.id); } iz.koy("mb-gezide", o.id);
    perde.hidden = false; const g = perde.querySelector("img"); g.hidden = !o.resim; if (o.resim) g.src = resim(o); $("#perdeAd").textContent = o.ad; hz.textContent = "Sokak hazırlanıyor"; perde.style.setProperty("--ilerleme", "4%"); if (SOZ.length) sozYaz(perde, SOZ[sozNo++ % SOZ.length]); let adim = 0;
    try {
      const modul = yineDene((n) => import("./sahne/sahne.js" + (n ? "?" + n : ""))); modul.catch(() => {});
      const [t, D] = await ayrinti(o); modul.then((m) => secili === o && m.onYukle(t, Math.min(cep, 2))).catch(() => {}); if (t.y) t.komsu ||= Object.values(D).filter((q) => q !== t && q.y && !q.sahnesiz && q.sahne === t.sahne).map((q) => ({ ad: q.ad, y: q.y, k: [q.kay[0] - t.kay[0], q.kay[1] - t.kay[1]] })).filter((q) => { const u = Math.hypot(...q.k); return u > 2 && u < 100; });
      const [m, veri] = await Promise.all([modul, t.sahne ? yineDene((n) => import("./sahne/kaydir.js" + (n ? "?" + n : "")).then((k) => k.sahneVerisi(t))) : window.SAHNE?.[t.id] || betik(`veri/sahne/${t.id}.js`)]);
      if (secili !== o) return; $("#sahne").hidden = false;
      if (!sahne) {
        sahne = window.sahne = new m.TurbeSahnesi($("#tuval"), { hafif, cep: Math.min(cep, 2), koptu });
        sahne.donHaber = (v) => $("#don").setAttribute("aria-pressed", v);
        sahne.kipHaber = (k) => { $("#yuru").textContent = k === "yuru" ? "Yukarıdan bak" : "Sokakta yürü"; $("#sahne").classList.toggle("yuruyor", k === "yuru"); if (k === "yuru") $("#yardim").textContent = "Yürümek için W A S D veya ok tuşları, bakmak için sürükleyin. Shift ile hızlanın."; };
        $("#zaman").innerHTML = Object.entries(m.ZAMAN).map(([k, z]) => `<button type="button" data-zaman="${k}" aria-pressed="${k === sahne.an}">${z.ad}</button>`).join("");
        $("#zaman").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; sahne.vakitSecildi = true; sahne.zaman(b.dataset.zaman); };
        sahne.zamanHaber = (ad) => document.querySelectorAll("#zaman button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.zaman === ad));
        $("#don").onclick = () => sahne.don(!sahne.o.autoRotate); $("#yuru").onclick = () => sahne.yuru(sahne.kip !== "yuru");
        $("#ziyaret").onclick = () => sahne.ziyaret(); $("#zGeri").onclick = () => sahne.durak(Math.max(0, sahne.zi - 1)); $("#zIleri").onclick = () => sahne.durak(sahne.zi + 1); $("#zBitir").onclick = () => sahne.ziyaretBitir(true);
        $("#zDur").onclick = () => { sahne.zOto = !sahne.zOto; $("#zDur").textContent = sahne.zOto ? "Duraklat" : "Devam et"; };
        sahne.ziyaretHaber = (d) => { panoDurak(d);
          $("#sahne").classList.toggle("ziyarette", !!d); $("#durak").hidden = !d; $("#ziyaret").hidden = !sahne.ziyaretVar; if (!d) return;
          $("#yardim").textContent = matchMedia("(hover: none)").matches ? "Etrafa bakmak için parmağınızı sürükleyin, yürümek için düğmelere basın." : "Etrafa bakmak için sürükleyin, yürümek için W A S D tuşlarını kullanın."; requestAnimationFrame(() => { const k = $("#durak").getBoundingClientRect(); $("#sahne").style.setProperty("--kartY", `${Math.round(innerHeight - k.top)}px`); });
          $("#durakNo").textContent = `${d.i + 1} / ${d.n}`; $("#durakAd").textContent = d.ad; $("#durakYazi").textContent = d.yazi; $("#zGeri").disabled = d.i === 0; { const s = d.i === d.n - 1; $("#zIleri").textContent = s ? "Ziyareti bitir" : "İleri"; $("#zBitir").style.display = s ? "none" : ""; } $("#zDur").textContent = d.oto ? "Duraklat" : "Devam et";
        };
        document.querySelectorAll("#yon button").forEach((b) => { const y = b.dataset.yon; b.onpointerdown = (e) => { e.preventDefault(); sahne.tus[y] = 1; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => (sahne.tus[y] = 0); });
      }
      $("#sahne").classList.remove("yuruyor"); $("#yuru").textContent = "Sokakta yürü"; $("#sahneAd").textContent = o.ad;
      if (!(await sahne.ac(t, t.sahne ? veri : window.SAHNE[t.id], (m) => { hz.textContent = m + " hazırlanıyor"; perde.style.setProperty("--ilerleme", `${Math.min(96, 8 + ++adim * 11)}%`); })) || secili !== o || !location.hash.endsWith("/gez")) return;
      sahneAcik = true; document.body.classList.add("sahnede"); $("#sahne").classList.add("acik"); perde.hidden = true; harita?.stop();
    } catch (e) { console.error(e); if (secili !== o) return; uyar(/WebGL/.test(e?.message) ? "Tarayıcı üç boyutlu görüntüyü geçici olarak durdurdu. Sayfayı yenileyip yeniden deneyin." : "Üç boyutlu görünüm açılamadı. Bağlantınızı kontrol edip yeniden deneyin.", 9000); ac(o.id); }
  }
  // Film kalitesinde 360° durak: yalnız ziyarete başlanınca yüklenir
  let pano = null; const panoDurak = (d) => { if (!d && !pano) return; const s = sahne, id = secili?.id; (pano ? Promise.resolve(pano) : Promise.reject().then((m) => (pano = m))).then((m) => { if (s === sahne) m.durakta(s, id, d, tel || cep > 0); }).catch(() => {}); };
  function sahnedenCik() { pano?.kapat(true); iz.koy("mb-gezide"); sahneAcik = false; perde.hidden = true; document.body.classList.remove("sahnede"); $("#sahne").classList.remove("acik"); $("#sahne").hidden = true; sahne?.kapat(); }
  $("#sahneGeri").onclick = kapat; $("#sahneBilgi").onclick = () => secili && ac(secili.id);

  listele(); rotaCiz(); adres(); gelenRota();
})();
