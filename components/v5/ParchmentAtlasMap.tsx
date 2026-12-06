"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Compass, Globe2, Landmark, Lock, Minus, Plus } from "lucide-react";
import {
  getCountryName,
  getRiverName,
  MEDIEVAL_RIVERS,
  MODERN_COUNTRIES,
} from "@/app/data/medievalMapData";
import { getPlaceCountry, getPlaceName, type ScriptoriumPlace } from "@/app/data/scriptoria";
import type { Language } from "@/app/data/translations";
import { t } from "./model";

export type AtlasEntry = {
  place: ScriptoriumPlace;
  cards: unknown[];
  owned: unknown[];
};

const VIEW_W = 1100;
const VIEW_H = 740;
const LNG_MIN = -10.5;
const LNG_MAX = 31.5;
const LAT_MIN = 36.2;
const LAT_MAX = 62.5;

function mercY(lat: number): number {
  const rad = (Math.max(-80, Math.min(80, lat)) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

const MERC_MIN = mercY(LAT_MIN);
const MERC_MAX = mercY(LAT_MAX);

function projectLatLng(lat: number, lng: number): [number, number] {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * VIEW_W;
  const y = ((MERC_MAX - mercY(lat)) / (MERC_MAX - MERC_MIN)) * VIEW_H;
  return [x, y];
}

type GeoFeature = {
  properties?: { NAME?: string };
  geometry?: {
    type?: "Polygon" | "MultiPolygon";
    coordinates?: unknown;
  };
};

type CountryPathItem = {
  name: string;
  d: string;
  isCzech: boolean;
  hasManuscripts: boolean;
};

function ringToSvgSubpath(ring: number[][]): string {
  if (!ring.length) return "";
  let d = "";
  for (let i = 0; i < ring.length; i++) {
    const [lng, lat] = ring[i];
    const [x, y] = projectLatLng(lat, lng);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

function buildFeaturePath(feature: GeoFeature): string {
  const geom = feature.geometry;
  if (!geom?.coordinates) return "";
  if (geom.type === "Polygon") {
    const polys = geom.coordinates as number[][][];
    return polys.map(ringToSvgSubpath).join(" ");
  }
  if (geom.type === "MultiPolygon") {
    const multi = geom.coordinates as number[][][][];
    return multi.map((poly) => poly.map(ringToSvgSubpath).join(" ")).join(" ");
  }
  return "";
}

function clampCamera(cx: number, cy: number, zoom: number): { cx: number; cy: number; zoom: number } {
  const z = Math.max(1.0, Math.min(5.5, zoom));
  const halfW = VIEW_W / (2 * z);
  const halfH = VIEW_H / (2 * z);
  return {
    cx: Math.max(halfW * 0.65, Math.min(VIEW_W - halfW * 0.65, cx)),
    cy: Math.max(halfH * 0.65, Math.min(VIEW_H - halfH * 0.65, cy)),
    zoom: z,
  };
}

export default function ParchmentAtlasMap({
  entries,
  selectedPlace,
  onSelectPlace,
  lang = "cs",
}: {
  entries: AtlasEntry[];
  selectedPlace: ScriptoriumPlace | null;
  onSelectPlace: (place: ScriptoriumPlace) => void;
  lang?: Language;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [countryPaths, setCountryPaths] = useState<CountryPathItem[]>([]);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);
  const [hoveredRiver, setHoveredRiver] = useState<string | null>(null);

  const initialFocus = useMemo(() => {
    const [px, py] = projectLatLng(49.75, 15.1);
    return clampCamera(px, py, 2.05);
  }, []);

  const [camera, setCamera] = useState(initialFocus);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origCx: number;
    origCy: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/data/europe.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((geo: { features?: GeoFeature[] } | null) => {
        if (!active || !geo?.features) return;
        const mapped: CountryPathItem[] = [];
        for (const f of geo.features) {
          const name = f.properties?.NAME || "";
          if (!name) continue;
          const d = buildFeaturePath(f);
          if (!d) continue;
          const info = MODERN_COUNTRIES[name];
          mapped.push({
            name,
            d,
            isCzech: name === "Czech Republic",
            hasManuscripts: Boolean(info?.hasManuscripts),
          });
        }
        setCountryPaths(mapped);
      })
      .catch(() => {
        // Fallback na prázdné obrysy při nedostupnosti GeoJSON
      });
    return () => {
      active = false;
    };
  }, []);

  const riverPaths = useMemo(
    () =>
      MEDIEVAL_RIVERS.map((river) => {
        const pts = river.coords
          .map(([lat, lng], idx) => {
            const [x, y] = projectLatLng(lat, lng);
            return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ");
        return { river, d: pts };
      }),
    []
  );

  // Neinvazivní přiblížení kolečkem myši (bez scrollování celé stránky)
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.18 : 0.85;
      setCamera((prev) => clampCamera(prev.cx, prev.cy, prev.zoom * factor));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const focusPlace = (place: ScriptoriumPlace) => {
    const [px, py] = projectLatLng(place.lat, place.lng);
    setCamera((prev) => clampCamera(px, py, Math.max(prev.zoom, 2.35)));
  };

  const presetBohemia = () => {
    const [px, py] = projectLatLng(49.75, 15.15);
    setCamera(clampCamera(px, py, 3.25));
  };

  const presetCentral = () => {
    const [px, py] = projectLatLng(49.55, 14.8);
    setCamera(clampCamera(px, py, 1.95));
  };

  const presetEurope = () => {
    const [px, py] = projectLatLng(50.3, 13.0);
    setCamera(clampCamera(px, py, 1.05));
  };

  const vw = VIEW_W / camera.zoom;
  const vh = VIEW_H / camera.zoom;
  const vx = camera.cx - vw / 2;
  const vy = camera.cy - vh / 2;
  const markerScale = 1 / Math.pow(camera.zoom, 0.72);

  const sortedMarkers = useMemo(() => {
    return [...entries].sort((a, b) => {
      const aSel = selectedPlace?.id === a.place.id ? 1 : 0;
      const bSel = selectedPlace?.id === b.place.id ? 1 : 0;
      if (aSel !== bSel) return aSel - bSel;
      const aOwn = a.owned.length > 0 ? 1 : 0;
      const bOwn = b.owned.length > 0 ? 1 : 0;
      return aOwn - bOwn;
    });
  }, [entries, selectedPlace]);

  const hoveredEntry = hoveredPlaceId ? entries.find((e) => e.place.id === hoveredPlaceId) || null : null;
  const activeCountryInfo = hoveredCountry ? MODERN_COUNTRIES[hoveredCountry] : undefined;

  return (
    <div className="q5-portolan-wrap">
      <svg
        ref={svgRef}
        viewBox={`${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`}
        className="q5-portolan-svg"
        role="img"
        aria-label={t(lang, "Historický atlas Evropy a střední Evropy", "Historical Portolan Atlas of Europe")}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("[data-map-pin='true']")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            origCx: camera.cx,
            origCy: camera.cy,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current || !svgRef.current) return;
          const rect = svgRef.current.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          const dxPx = e.clientX - dragRef.current.startX;
          const dyPx = e.clientY - dragRef.current.startY;
          if (Math.abs(dxPx) > 3 || Math.abs(dyPx) > 3) dragRef.current.moved = true;
          const dxWorld = (dxPx / rect.width) * vw;
          const dyWorld = (dyPx / rect.height) * vh;
          setCamera((prev) =>
            clampCamera(dragRef.current!.origCx - dxWorld, dragRef.current!.origCy - dyWorld, prev.zoom)
          );
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
      >
        <defs>
          <radialGradient id="q5OceanGrad" cx="48%" cy="46%" r="65%">
            <stop offset="0%" stopColor="#EFE4CE" />
            <stop offset="100%" stopColor="#DFCEAF" />
          </radialGradient>
          <pattern id="q5RhumbGrid" width="110" height="110" patternUnits="userSpaceOnUse">
            <path d="M 110 0 L 0 0 0 110" fill="none" stroke="rgba(139, 102, 58, 0.08)" strokeWidth="1" />
            <path d="M 0 0 L 110 110 M 110 0 L 0 110" fill="none" stroke="rgba(139, 102, 58, 0.045)" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* Pergamenové moře + rumbová síť */}
        <rect x={-400} y={-400} width={VIEW_W + 800} height={VIEW_H + 800} fill="url(#q5OceanGrad)" />
        <rect x={0} y={0} width={VIEW_W} height={VIEW_H} fill="url(#q5RhumbGrid)" />

        {/* Obrysy evropských zemí z europe.json */}
        <g>
          {countryPaths.map((cp) => {
            const isHovered = hoveredCountry === cp.name;
            const fill = isHovered
              ? "#FBE3AE"
              : cp.isCzech
                ? "#ECD19E"
                : cp.hasManuscripts
                  ? "#F6E9CE"
                  : "#FAF4E7";
            const stroke = isHovered ? "#8F5A0C" : cp.isCzech ? "#9A6732" : "#BD9F74";
            return (
              <path
                key={cp.name}
                d={cp.d}
                fill={fill}
                stroke={stroke}
                strokeWidth={(cp.isCzech ? 1.55 : 0.85) / Math.sqrt(camera.zoom)}
                strokeLinejoin="round"
                onMouseEnter={() => setHoveredCountry(cp.name)}
                onMouseLeave={() => setHoveredCountry((c) => (c === cp.name ? null : c))}
              />
            );
          })}
        </g>

        {/* Historické řeky */}
        <g>
          {riverPaths.map(({ river, d }) => {
            const isHovered = hoveredRiver === river.id;
            return (
              <path
                key={river.id}
                d={d}
                fill="none"
                stroke={isHovered ? "#1D4D82" : "#5680A6"}
                strokeOpacity={isHovered ? 0.92 : 0.65}
                strokeWidth={(river.id === "vltava" || river.id === "labe" ? 2.1 : 1.55) / Math.sqrt(camera.zoom)}
                strokeLinecap="round"
                strokeLinejoin="round"
                onMouseEnter={() => setHoveredRiver(river.id)}
                onMouseLeave={() => setHoveredRiver((r) => (r === river.id ? null : r))}
              />
            );
          })}
        </g>

        {/* Piny skriptorií / knihoven */}
        <g>
          {sortedMarkers.map((entry) => {
            const { place, cards, owned } = entry;
            const [x, y] = projectLatLng(place.lat, place.lng);
            const hasOwned = owned.length > 0;
            const isSelected = selectedPlace?.id === place.id;
            const isHovered = hoveredPlaceId === place.id;
            const label = getPlaceName(place, lang).split(" (")[0];
            const showLabel = isSelected || isHovered || (hasOwned && camera.zoom >= 4.0);

            const circleFill = isSelected
              ? "#C93B2B"
              : hasOwned
                ? "#214585"
                : "#EFE4D0";
            const circleStroke = isSelected ? "#FCE5B2" : hasOwned ? "#D9941A" : "#9E8466";
            const textColor = isSelected || hasOwned ? "#FFFDF7" : "#6D563E";

            return (
              <g
                key={place.id}
                data-map-pin="true"
                transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${markerScale.toFixed(3)})`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoveredPlaceId(place.id)}
                onMouseLeave={() => setHoveredPlaceId((id) => (id === place.id ? null : id))}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPlace(place);
                  focusPlace(place);
                }}
              >
                {isSelected && (
                  <circle r={20} fill="rgba(201, 59, 43, 0.2)" stroke="#C93B2B" strokeWidth={1.5} />
                )}
                <circle
                  r={isSelected ? 13 : hasOwned ? 11.5 : 9.5}
                  fill={circleFill}
                  stroke={circleStroke}
                  strokeWidth={isSelected ? 2.5 : 2}
                />
                {hasOwned ? (
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textColor}
                    fontSize={10.5}
                    fontWeight={900}
                    fontFamily="var(--font-v5-display), sans-serif"
                  >
                    {owned.length}
                  </text>
                ) : (
                  <circle r={3} fill="#9E8466" />
                )}

                {showLabel && (() => {
                  const fullLabel = `${label} (${owned.length}/${cards.length})`;
                  const pillW = Math.max(54, fullLabel.length * 6.2 + 18);
                  return (
                    <g transform="translate(0, -19)">
                      <rect
                        x={-pillW / 2}
                        y={-11}
                        width={pillW}
                        height={18}
                        rx={9}
                        fill="#2B1D12"
                        fillOpacity={0.92}
                        stroke="#D9941A"
                        strokeWidth={1}
                      />
                      <text
                        textAnchor="middle"
                        y={1}
                        fill="#FFF8EC"
                        fontSize={10}
                        fontWeight={800}
                        fontFamily="var(--font-v5-display), sans-serif"
                      >
                        {fullLabel}
                      </text>
                    </g>
                  );
                })()}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Kartuše vlevo nahoře */}
      <div className="q5-atlas-cartouche">
        <Compass size={15} color="#8F5A0C" />
        <div>
          <div style={{ fontWeight: 900, fontSize: 12, letterSpacing: "0.06em" }}>ORBIS SCRIPTORIORUM</div>
          <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>
            {hoveredRiver
              ? getRiverName(MEDIEVAL_RIVERS.find((r) => r.id === hoveredRiver)!, lang)
              : hoveredCountry
                ? getCountryName(activeCountryInfo, hoveredCountry, lang)
                : t(lang, "Tažením posuň · Kolečkem přibliž", "Drag to pan · Scroll to zoom")}
          </div>
        </div>
      </div>

      {/* Ovládání mapy vpravo nahoře */}
      <div className="q5-atlas-controls">
        <button
          type="button"
          className="q5-atlas-ctrl-btn"
          onClick={() => setCamera((p) => clampCamera(p.cx, p.cy, p.zoom * 1.28))}
          aria-label={t(lang, "Přiblížit mapu", "Zoom in")}
          title={t(lang, "Přiblížit", "Zoom in")}
        >
          <Plus size={15} />
        </button>
        <button
          type="button"
          className="q5-atlas-ctrl-btn"
          onClick={() => setCamera((p) => clampCamera(p.cx, p.cy, p.zoom * 0.78))}
          aria-label={t(lang, "Oddálit mapu", "Zoom out")}
          title={t(lang, "Oddálit", "Zoom out")}
        >
          <Minus size={15} />
        </button>
        <button
          type="button"
          className="q5-atlas-ctrl-btn is-label"
          onClick={presetBohemia}
          title={t(lang, "České země", "Bohemia")}
        >
          <Landmark size={13} /> {t(lang, "Čechy", "Bohemia")}
        </button>
        <button
          type="button"
          className="q5-atlas-ctrl-btn is-label"
          onClick={presetCentral}
          title={t(lang, "Střední Evropa", "Central Europe")}
        >
          {t(lang, "Střed", "Central")}
        </button>
        <button
          type="button"
          className="q5-atlas-ctrl-btn is-label"
          onClick={presetEurope}
          title={t(lang, "Celá Evropa", "Europe")}
        >
          <Globe2 size={13} /> {t(lang, "Evropa", "Europe")}
        </button>
      </div>

      {/* Spodní stavový štítek vybrané / najeté lokality */}
      {(hoveredEntry || selectedPlace) && (
        <div className="q5-atlas-status">
          {hoveredEntry ? (
            <>
              {hoveredEntry.owned.length === 0 && <Lock size={12} color="var(--ink-3)" />}
              <strong>{getPlaceName(hoveredEntry.place, lang)}</strong>
              <span>({getPlaceCountry(hoveredEntry.place, lang)})</span>
              <span className="q5-pill" style={{ padding: "2px 8px", fontSize: 11 }}>
                {hoveredEntry.owned.length}/{hoveredEntry.cards.length}
              </span>
            </>
          ) : (
            selectedPlace && (
              <>
                <strong>{getPlaceName(selectedPlace, lang)}</strong>
                <span>({getPlaceCountry(selectedPlace, lang)})</span>
                <span>
                  {selectedPlace.lat.toFixed(2)}°N, {selectedPlace.lng.toFixed(2)}°E
                </span>
              </>
            )
          )}
        </div>
      )}
    </div>
  );
}
