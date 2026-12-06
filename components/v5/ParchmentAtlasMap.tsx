"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { Compass, Crosshair, Globe2, Landmark, Lock, Minus, Plus } from "lucide-react";
import type {
  GeoJSONSource,
  LngLatBoundsLike,
  Map as MapLibreMap,
  Marker as MapLibreMarker,
  StyleSpecification,
} from "maplibre-gl";
import { getPlaceCountry, getPlaceName, type ScriptoriumPlace } from "@/app/data/scriptoria";
import type { Language } from "@/app/data/translations";
import { t } from "./model";

export type AtlasEntry = {
  place: ScriptoriumPlace;
  cards: unknown[];
  owned: unknown[];
};

type RegionPreset = "bohemia" | "central" | "europe";

// Čechy a Morava — výchozí zaměření (90 % rukopisů pochází odsud)
const BOHEMIA_BOUNDS: [[number, number], [number, number]] = [
  [11.85, 48.35],
  [18.95, 51.15],
];

const CENTRAL_EUROPE_BOUNDS: [[number, number], [number, number]] = [
  [8.2, 46.2],
  [20.5, 52.8],
];

const EUROPE_BOUNDS: [[number, number], [number, number]] = [
  [-2.5, 40.5],
  [22.0, 60.5],
];

function buildParchmentMapStyle(lang: Language): StyleSpecification {
  const nameExpr: unknown =
    lang === "cs"
      ? ["coalesce", ["get", "name:cs"], ["get", "name:latin"], ["get", "name"]]
      : ["coalesce", ["get", "name:en"], ["get", "name:latin"], ["get", "name"]];

  return {
    version: 8,
    name: "Quilldrop Sunlit Parchment Atlas",
    sources: {
      "shaded-relief": {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        maxzoom: 13,
        attribution: "Relief © Esri",
      },
      openmaptiles: {
        type: "vector",
        url: "https://tiles.openfreemap.org/planet",
        attribution: "© OpenFreeMap © OpenStreetMap",
      },
      "czech-crown": {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [],
        },
      },
    },
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    layers: [
      {
        id: "parchment-bg",
        type: "background",
        paint: {
          "background-color": "#EFE3CB",
        },
      },
      {
        id: "relief-raster",
        type: "raster",
        source: "shaded-relief",
        paint: {
          "raster-opacity": 0.42,
          "raster-saturation": -0.82,
          "raster-contrast": 0.14,
          "raster-brightness-min": 0.22,
          "raster-brightness-max": 0.96,
        },
      },
      {
        id: "landcover-wood",
        type: "fill",
        source: "openmaptiles",
        "source-layer": "landcover",
        minzoom: 5,
        filter: ["==", ["get", "class"], "wood"],
        paint: {
          "fill-color": "#D7CEAE",
          "fill-opacity": 0.34,
        },
      },
      {
        id: "czech-crown-fill",
        type: "fill",
        source: "czech-crown",
        paint: {
          "fill-color": "#E8C57B",
          "fill-opacity": 0.16,
        },
      },
      {
        id: "water",
        type: "fill",
        source: "openmaptiles",
        "source-layer": "water",
        filter: ["!=", ["get", "brunnel"], "tunnel"],
        paint: {
          "fill-color": "#BFD3DB",
          "fill-opacity": 0.88,
          "fill-outline-color": "#8AA7B3",
        },
      },
      {
        id: "waterway-river",
        type: "line",
        source: "openmaptiles",
        "source-layer": "waterway",
        filter: ["in", ["get", "class"], ["literal", ["river", "canal"]]],
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "#6B93AB",
          "line-opacity": 0.85,
          "line-width": ["interpolate", ["linear"], ["zoom"], 4, 0.9, 8, 1.9, 11, 2.7],
        },
      },
      {
        id: "waterway-stream",
        type: "line",
        source: "openmaptiles",
        "source-layer": "waterway",
        minzoom: 9,
        filter: ["==", ["get", "class"], "stream"],
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "#7B9FB4",
          "line-opacity": 0.52,
          "line-width": ["interpolate", ["linear"], ["zoom"], 9, 0.7, 12, 1.3],
        },
      },
      {
        id: "boundary-regional",
        type: "line",
        source: "openmaptiles",
        "source-layer": "boundary",
        minzoom: 6,
        filter: [
          "all",
          ["==", ["typeof", ["get", "admin_level"]], "number"],
          [">=", ["get", "admin_level"], 4],
          ["<=", ["get", "admin_level"], 6],
          ["!=", ["get", "maritime"], 1],
          ["!=", ["get", "disputed"], 1],
        ],
        paint: {
          "line-color": "#B4956B",
          "line-opacity": 0.4,
          "line-width": 0.85,
          "line-dasharray": [3, 2],
        },
      },
      {
        id: "boundary-country",
        type: "line",
        source: "openmaptiles",
        "source-layer": "boundary",
        filter: [
          "all",
          ["==", ["get", "admin_level"], 2],
          ["!=", ["get", "maritime"], 1],
          ["!=", ["get", "disputed"], 1],
        ],
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "#967349",
          "line-opacity": 0.72,
          "line-width": ["interpolate", ["linear"], ["zoom"], 3, 0.9, 7, 1.35, 10, 1.9],
        },
      },
      {
        id: "czech-crown-border",
        type: "line",
        source: "czech-crown",
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": "#8E5B24",
          "line-opacity": 0.82,
          "line-width": ["interpolate", ["linear"], ["zoom"], 4, 1.35, 7, 1.9, 10, 2.5],
        },
      },
      {
        id: "waterway-label",
        type: "symbol",
        source: "openmaptiles",
        "source-layer": "waterway",
        minzoom: 7.2,
        filter: ["all", ["in", ["get", "class"], ["literal", ["river", "canal"]]], ["has", "name"]],
        layout: {
          "symbol-placement": "line",
          "text-field": nameExpr as never,
          "text-font": ["Noto Sans Italic"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 7, 10, 10, 12],
          "text-letter-spacing": 0.08,
        },
        paint: {
          "text-color": "#466E88",
          "text-halo-color": "rgba(245, 236, 216, 0.9)",
          "text-halo-width": 1.6,
        },
      },
      {
        id: "water-name-label",
        type: "symbol",
        source: "openmaptiles",
        "source-layer": "water_name",
        minzoom: 5.5,
        filter: ["has", "name"],
        layout: {
          "text-field": nameExpr as never,
          "text-font": ["Noto Sans Italic"],
          "text-size": 10.5,
          "text-letter-spacing": 0.08,
        },
        paint: {
          "text-color": "#466E88",
          "text-halo-color": "rgba(245, 236, 216, 0.88)",
          "text-halo-width": 1.5,
        },
      },
      {
        id: "mountain-peak-label",
        type: "symbol",
        source: "openmaptiles",
        "source-layer": "mountain_peak",
        minzoom: 7.8,
        filter: ["has", "name"],
        layout: {
          "text-field": nameExpr as never,
          "text-font": ["Noto Sans Italic"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 7.8, 9.5, 11, 11.5],
          "text-optional": true,
        },
        paint: {
          "text-color": "#7B5F40",
          "text-halo-color": "rgba(245, 236, 216, 0.85)",
          "text-halo-width": 1.4,
        },
      },
      {
        id: "country-label",
        type: "symbol",
        source: "openmaptiles",
        "source-layer": "place",
        minzoom: 3,
        maxzoom: 7.4,
        filter: ["==", ["get", "class"], "country"],
        layout: {
          "text-field": nameExpr as never,
          "text-font": ["Noto Sans Bold"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 3.5, 10, 6.5, 13],
          "text-transform": "uppercase",
          "text-letter-spacing": 0.14,
          "text-padding": 8,
        },
        paint: {
          "text-color": "#7A5B39",
          "text-halo-color": "rgba(245, 236, 216, 0.92)",
          "text-halo-width": 1.8,
        },
      },
      {
        id: "city-context-label",
        type: "symbol",
        source: "openmaptiles",
        "source-layer": "place",
        minzoom: 6.2,
        filter: ["==", ["get", "class"], "city"],
        layout: {
          "text-field": nameExpr as never,
          "text-font": ["Noto Sans Regular"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 6.2, 10, 9.5, 12],
          "text-padding": 10,
          "text-optional": true,
        },
        paint: {
          "text-color": "rgba(110, 85, 59, 0.78)",
          "text-halo-color": "rgba(245, 236, 216, 0.9)",
          "text-halo-width": 1.5,
        },
      },
    ],
  };
}

function getIdealFocusZoom(place: ScriptoriumPlace): number {
  const inCentralBohemiaMoravia =
    place.lat >= 48.4 && place.lat <= 51.1 && place.lng >= 12.0 && place.lng <= 18.9;
  return inCentralBohemiaMoravia ? 8.3 : 6.4;
}

export default function ParchmentAtlasMap({
  entries,
  selectedPlace,
  focusTick = 0,
  initialFocusId = null,
  onSelectPlace,
  lang = "cs",
}: {
  entries: AtlasEntry[];
  selectedPlace: ScriptoriumPlace | null;
  focusTick?: number;
  initialFocusId?: string | null;
  onSelectPlace: (place: ScriptoriumPlace) => void;
  lang?: Language;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<MapLibreMarker[]>([]);
  const czechFeatureRef = useRef<GeoJSON.FeatureCollection | null>(null);

  const onSelectRef = useRef(onSelectPlace);
  useEffect(() => {
    onSelectRef.current = onSelectPlace;
  }, [onSelectPlace]);

  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<RegionPreset | null>(() =>
    initialFocusId ? null : "bohemia"
  );
  const [mapReady, setMapReady] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const fitPreset = (preset: RegionPreset, animate = true) => {
    const map = mapRef.current;
    if (!map) return;
    const bounds: LngLatBoundsLike =
      preset === "bohemia"
        ? BOHEMIA_BOUNDS
        : preset === "central"
          ? CENTRAL_EUROPE_BOUNDS
          : EUROPE_BOUNDS;
    setActivePreset(preset);
    map.fitBounds(bounds, {
      padding: { top: 54, bottom: 48, left: 36, right: 36 },
      duration: animate ? 650 : 0,
      maxZoom: preset === "bohemia" ? 8.2 : 6.5,
    });
  };

  const flyToPlace = (place: ScriptoriumPlace, minZoom?: number) => {
    const map = mapRef.current;
    if (!map) return;
    const targetZoom = Math.max(map.getZoom(), minZoom ?? getIdealFocusZoom(place));
    setActivePreset(null);
    map.flyTo({
      center: [place.lng, place.lat],
      zoom: targetZoom,
      duration: 620,
      essential: true,
    });
  };

  // Inicializace MapLibre GL mapy (odolné vůči StrictMode a pádům při kliknutí)
  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    async function initMap() {
      try {
        const mod = await import("maplibre-gl");
        const maplibregl =
          (mod as unknown as { default?: typeof mod }).default ?? mod;
        if (cancelled || !containerRef.current) return;

        if (typeof maplibregl.setWorkerUrl === "function") {
          maplibregl.setWorkerUrl("/vendor/maplibre-gl-worker.mjs");
        }

        const map = new maplibregl.Map({
          container: containerRef.current,
          style: buildParchmentMapStyle(lang),
          bounds: BOHEMIA_BOUNDS,
          fitBoundsOptions: {
            padding: { top: 54, bottom: 48, left: 36, right: 36 },
            maxZoom: 8.2,
          },
          minZoom: 3.2,
          maxZoom: 12.5,
          maxBounds: [
            [-20, 32],
            [35, 66],
          ],
          dragRotate: false,
          pitchWithRotate: false,
          attributionControl: false,
        });

        map.touchZoomRotate.disableRotation();
        map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

        map.on("dragstart", () => setActivePreset(null));

        const applyCzechBoundary = () => {
          const src = map.getSource("czech-crown") as GeoJSONSource | undefined;
          if (src && czechFeatureRef.current) {
            src.setData(czechFeatureRef.current);
          }
        };

        map.on("load", () => {
          if (cancelled) return;
          applyCzechBoundary();
          if (initialFocusId) {
            const target = entries.find((e) => e.place.id === initialFocusId)?.place;
            if (target) {
              map.jumpTo({
                center: [target.lng, target.lat],
                zoom: getIdealFocusZoom(target),
              });
            }
          }
          setMapReady(true);
        });

        fetch("/data/europe.json")
          .then((r) => (r.ok ? r.json() : null))
          .then((geo: { features?: Array<{ properties?: { NAME?: string }; geometry?: unknown }> } | null) => {
            if (cancelled || !geo?.features) return;
            const cz = geo.features.find((f) => f.properties?.NAME === "Czech Republic");
            if (!cz) return;
            czechFeatureRef.current = {
              type: "FeatureCollection",
              features: [cz as GeoJSON.Feature],
            };
            applyCzechBoundary();
          })
          .catch(() => {
            // Volitelná zvýrazněná hranice Čech — mapa funguje i bez ní
          });

        resizeObserver = new ResizeObserver(() => {
          if (!cancelled) {
            try {
              map.resize();
            } catch {
              // ignore during teardown
            }
          }
        });
        resizeObserver.observe(containerRef.current);

        mapRef.current = map;
      } catch {
        if (!cancelled) setWebglError(true);
      }
    }

    initMap();

    return () => {
      cancelled = true;
      setMapReady(false);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {
          // ignore cleanup failure
        }
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Vykreslení a synchronizace iluminovaných značek (bez restartu mapy)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    let active = true;

    import("maplibre-gl").then((mod) => {
      if (!active || !mapRef.current) return;
      const maplibregl =
        (mod as unknown as { default?: typeof mod }).default ?? mod;

      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      const sorted = [...entries].sort((a, b) => {
        const aSel = selectedPlace?.id === a.place.id ? 1 : 0;
        const bSel = selectedPlace?.id === b.place.id ? 1 : 0;
        if (aSel !== bSel) return aSel - bSel;
        const aOwn = a.owned.length > 0 ? 1 : 0;
        const bOwn = b.owned.length > 0 ? 1 : 0;
        return aOwn - bOwn;
      });

      for (const entry of sorted) {
        const { place, cards, owned } = entry;
        const hasOwned = owned.length > 0;
        const isSelected = selectedPlace?.id === place.id;
        const shortLabel = getPlaceName(place, lang).split(" (")[0];

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = [
          "q5-ml-pin",
          isSelected ? "is-selected" : hasOwned ? "is-owned" : "is-locked",
        ].join(" ");
        btn.setAttribute(
          "aria-label",
          `${shortLabel} (${owned.length}/${cards.length})`
        );
        btn.style.zIndex = isSelected ? "30" : hasOwned ? "15" : "5";

        const badge = document.createElement("span");
        badge.className = "q5-ml-pin-core";
        if (hasOwned) {
          badge.textContent = String(owned.length);
        } else {
          const dot = document.createElement("span");
          dot.className = "q5-ml-pin-dot";
          badge.appendChild(dot);
        }
        btn.appendChild(badge);

        const pill = document.createElement("span");
        pill.className = "q5-ml-pin-label";
        pill.textContent = `${shortLabel} · ${owned.length}/${cards.length}`;
        btn.appendChild(pill);

        btn.addEventListener("mouseenter", () => {
          btn.style.zIndex = "40";
          setHoveredPlaceId(place.id);
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.zIndex = isSelected ? "30" : hasOwned ? "15" : "5";
          setHoveredPlaceId((prev) => (prev === place.id ? null : prev));
        });
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          onSelectRef.current(place);
          flyToPlace(place);
        });

        const marker = new maplibregl.Marker({
          element: btn,
          anchor: "center",
        })
          .setLngLat([place.lng, place.lat])
          .addTo(map);

        markersRef.current.push(marker);
      }
    });

    return () => {
      active = false;
    };
  }, [entries, selectedPlace, lang, mapReady]);

  // Plynulé přiblížení při kliknutí na chip lokality v horní liště
  useEffect(() => {
    if (!mapReady || focusTick === 0 || !selectedPlace) return;
    flyToPlace(selectedPlace);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusTick, mapReady]);

  const hoveredEntry = hoveredPlaceId
    ? entries.find((e) => e.place.id === hoveredPlaceId) || null
    : null;
  const activeDisplayPlace = hoveredEntry?.place || selectedPlace;
  const activeDisplayEntry = hoveredEntry || (selectedPlace ? entries.find((e) => e.place.id === selectedPlace.id) || null : null);

  if (webglError) {
    return (
      <div
        className="q5-atlas-fallback"
        style={{
          height: "100%",
          display: "grid",
          placeItems: "center",
          padding: 24,
          textAlign: "center",
          background: "#EFE3CB",
          color: "var(--ink-1)",
        }}
      >
        <div>
          <Compass size={28} color="#8F5A0C" style={{ margin: "0 auto 8px" }} />
          <p style={{ margin: 0, fontWeight: 800 }}>
            {t(lang, "Interaktivní mapa vyžaduje podporu WebGL v prohlížeči.", "Interactive map requires WebGL support in your browser.")}
          </p>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ink-2)" }}>
            {t(lang, "Lokality můžeš přepínat pomocí tlačítek nad mapou.", "You can still browse all scriptoria using the buttons above.")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="q5-portolan-wrap">
      <div ref={containerRef} className="q5-maplibre-canvas" />

      {/* Jemný pergamenový okrajový stín pro vsazení do kodexu */}
      <div className="q5-map-vignette" aria-hidden="true" />

      {/* Horní levý panel předvoleb záběru */}
      <div className="q5-atlas-presets">
        <button
          type="button"
          className={`q5-atlas-ctrl-btn is-label ${activePreset === "bohemia" ? "is-active" : ""}`}
          onClick={() => fitPreset("bohemia")}
          title={t(lang, "Zaměřit České země", "Focus Bohemia & Moravia")}
        >
          <Landmark size={13} /> {t(lang, "České země", "Bohemia")}
        </button>
        <button
          type="button"
          className={`q5-atlas-ctrl-btn is-label ${activePreset === "central" ? "is-active" : ""}`}
          onClick={() => fitPreset("central")}
          title={t(lang, "Střední Evropa", "Central Europe")}
        >
          {t(lang, "Střední Evropa", "Central Europe")}
        </button>
        <button
          type="button"
          className={`q5-atlas-ctrl-btn is-label ${activePreset === "europe" ? "is-active" : ""}`}
          onClick={() => fitPreset("europe")}
          title={t(lang, "Celá Evropa", "All Europe")}
        >
          <Globe2 size={13} /> {t(lang, "Evropa", "Europe")}
        </button>
      </div>

      {/* Horní pravé ovládání přiblížení */}
      <div className="q5-atlas-controls">
        {selectedPlace && (
          <button
            type="button"
            className="q5-atlas-ctrl-btn"
            onClick={() => flyToPlace(selectedPlace)}
            aria-label={t(lang, "Zaměřit vybranou lokalitu", "Focus selected place")}
            title={t(lang, "Zaměřit vybrané", "Focus selected")}
          >
            <Crosshair size={14} />
          </button>
        )}
        <button
          type="button"
          className="q5-atlas-ctrl-btn"
          onClick={() => mapRef.current?.zoomIn({ duration: 280 })}
          aria-label={t(lang, "Přiblížit mapu", "Zoom in")}
          title={t(lang, "Přiblížit", "Zoom in")}
        >
          <Plus size={15} />
        </button>
        <button
          type="button"
          className="q5-atlas-ctrl-btn"
          onClick={() => mapRef.current?.zoomOut({ duration: 280 })}
          aria-label={t(lang, "Oddálit mapu", "Zoom out")}
          title={t(lang, "Oddálit", "Zoom out")}
        >
          <Minus size={15} />
        </button>
      </div>

      {/* Spodní stavový štítek vybrané / najeté lokality */}
      {activeDisplayPlace && (
        <div className="q5-atlas-status">
          {activeDisplayEntry && activeDisplayEntry.owned.length === 0 && (
            <Lock size={12} color="var(--ink-3)" />
          )}
          <strong>{getPlaceName(activeDisplayPlace, lang).split(" (")[0]}</strong>
          <span style={{ color: "var(--ink-2)" }}>
            {getPlaceCountry(activeDisplayPlace, lang)}
          </span>
          {activeDisplayEntry && (
            <span className="q5-pill" style={{ padding: "2px 8px", fontSize: 11 }}>
              {activeDisplayEntry.owned.length}/{activeDisplayEntry.cards.length}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
