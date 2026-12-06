"use client";

import { useMemo, useState } from "react";
import { Archive, BookOpen, Compass, Landmark } from "lucide-react";
import {
  getPlaceCountry,
  getPlaceDescription,
  getPlaceName,
  getPlaceRegion,
  getPlaceRepository,
  getScriptoriaByMode,
  type MapGroupingMode,
  type ScriptoriumPlace,
} from "@/app/data/scriptoria";
import { getCardPlace, getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "../CardArt";
import ParchmentAtlasMap from "../ParchmentAtlasMap";
import { rarityLabel, t, type Card } from "../model";

export default function AtlasScreen({
  cards,
  collection,
  initialPlaceId,
  lang = "cs",
  onSelectCard,
}: {
  cards: Card[];
  collection: Record<string | number, number>;
  initialPlaceId?: string | null;
  lang?: Language;
  onSelectCard: (card: Card) => void;
}) {
  const [mode, setMode] = useState<MapGroupingMode>("repository");
  const [showAllCards, setShowAllCards] = useState(false);
  const [focusTick, setFocusTick] = useState(0);

  const { entries: scriptoriaData, unlocalizedCount } = useMemo(
    () => getScriptoriaByMode(cards, collection, mode),
    [cards, collection, mode]
  );

  const [selectedId, setSelectedId] = useState<string>(
    () => initialPlaceId || scriptoriaData[0]?.place.id || ""
  );
  const [prevInitialPlaceId, setPrevInitialPlaceId] = useState(initialPlaceId);

  if (initialPlaceId !== prevInitialPlaceId) {
    setPrevInitialPlaceId(initialPlaceId);
    if (initialPlaceId) {
      setSelectedId(initialPlaceId);
      setShowAllCards(false);
      setFocusTick((n) => n + 1);
    }
  }

  const activeEntry =
    scriptoriaData.find((s) => s.place.id === selectedId) || scriptoriaData[0] || null;

  const discoveredPlaces = scriptoriaData.filter((s) => s.owned.length > 0).length;

  const handleSelectFromMap = (place: ScriptoriumPlace) => {
    setSelectedId(place.id);
    setShowAllCards(false);
  };

  const handleSelectFromChip = (place: ScriptoriumPlace) => {
    setSelectedId(place.id);
    setShowAllCards(false);
    setFocusTick((n) => n + 1);
  };

  const handleModeChange = (nextMode: MapGroupingMode) => {
    setMode(nextMode);
    setShowAllCards(false);
  };

  const displayedCards = showAllCards
    ? activeEntry?.cards || []
    : (activeEntry?.cards || []).slice(0, 12);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* HLAVIČKA ATLASU + REŽIMY + RYCHLÉ CHIPS */}
      <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 className="q5-h1">{t(lang, "Mapa skriptorií a archivů", "Scriptoria & Archives Map")}</h1>
            <p style={{ margin: "3px 0 0", fontSize: 13, color: "var(--ink-2)" }}>
              {mode === "repository"
                ? t(lang, "Kde jsou dochované rukopisy fyzicky uloženy dnes.", "Where the surviving manuscripts are preserved today.")
                : t(lang, "Kde jednotlivé rukopisy historicky vznikly (pouze prokázané lokality).", "Where manuscripts were written (documented localities only).")}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="q5-pill emerald">
              {discoveredPlaces} / {scriptoriaData.length} {t(lang, "objeveno", "discovered")}
            </span>
          </div>
        </div>

        {/* PŘEPÍNAČ REŽIMU MAPY: DNEŠNÍ ULOŽENÍ vs MÍSTO VZNIKU */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <div className="q5-desk-segmented" style={{ maxWidth: 440 }}>
            <button
              type="button"
              className={`q5-seg-btn ${mode === "repository" ? "active" : ""}`}
              onClick={() => handleModeChange("repository")}
            >
              <Archive size={14} /> {t(lang, "Dnešní uložení", "Current Archive")}
            </button>
            <button
              type="button"
              className={`q5-seg-btn ${mode === "origin" ? "active" : ""}`}
              onClick={() => handleModeChange("origin")}
            >
              <Compass size={14} /> {t(lang, "Místo vzniku", "Medieval Origin")}
            </button>
          </div>

          {mode === "origin" && unlocalizedCount > 0 && (
            <span
              className="q5-pill"
              style={{
                fontSize: 11.5,
                whiteSpace: "normal",
                lineHeight: 1.35,
                textAlign: "left",
                maxWidth: "100%",
              }}
            >
              {t(
                lang,
                `${unlocalizedCount} rukopisů má pouze obecné nebo neznámé místo vzniku`,
                `${unlocalizedCount} manuscripts have only broad/unknown provenance`
              )}
            </span>
          )}
        </div>

        {/* RYCHLÉ CHIPS LOKALIT */}
        <div className="q5-chip-scroller">
          {scriptoriaData.map((item) => {
            const isSelected = activeEntry?.place.id === item.place.id;
            return (
              <button
                key={item.place.id}
                type="button"
                className={`q5-chip ${isSelected ? "active" : ""}`}
                onClick={() => handleSelectFromChip(item.place)}
              >
                <span>{getPlaceName(item.place, lang).split(" (")[0]}</span>
                <span style={{ opacity: 0.72, fontSize: 11 }}>
                  {item.owned.length}/{item.cards.length}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* DĚLENÝ ATELIÉR: INTERAKTIVNÍ MAPA VLEVO + DETAIL SKRIPTORIA VPRAVO */}
      <div className="q5-atlas-layout">
        <div className="q5-map-frame">
          <ParchmentAtlasMap
            entries={scriptoriaData}
            selectedPlace={activeEntry?.place || null}
            focusTick={focusTick}
            initialFocusId={initialPlaceId || null}
            onSelectPlace={handleSelectFromMap}
            lang={lang}
          />
        </div>

        {activeEntry && (
          <section className="q5-card-surface q5-atlas-inspector">
            <div className="q5-atlas-inspector-head">
              <div>
                <span className="q5-kicker" style={{ color: "var(--gold-dark)" }}>
                  {getPlaceRegion(activeEntry.place, lang)} · {getPlaceCountry(activeEntry.place, lang)}
                </span>
                <h2 className="q5-h2" style={{ fontSize: 20, marginTop: 2 }}>
                  {getPlaceName(activeEntry.place, lang)}
                </h2>
              </div>

              <span className="q5-pill lapis">
                {t(
                  lang,
                  `Vlastníš ${activeEntry.owned.length} / ${activeEntry.cards.length}`,
                  `Owned ${activeEntry.owned.length} / ${activeEntry.cards.length}`
                )}
              </span>
            </div>

            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
              {getPlaceDescription(activeEntry.place, lang)}
            </p>

            <div className="q5-hint-box" style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13 }}>
              <Landmark size={15} color="var(--gold-dark)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>{t(lang, "Instituce / uložení:", "Repository:")}</strong>{" "}
                {getPlaceRepository(activeEntry.place, lang)}
              </span>
            </div>

            <div className="q5-atlas-inspector-cards">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <span className="q5-kicker">
                  <BookOpen size={12} /> {t(lang, "Dochované kolofony", "Colophons here")} ({activeEntry.cards.length})
                </span>
                {activeEntry.cards.length > 12 && (
                  <button
                    type="button"
                    className="q5-btn q5-btn-ghost q5-btn-sm"
                    onClick={() => setShowAllCards((v) => !v)}
                  >
                    {showAllCards
                      ? t(lang, "Zobrazit méně", "Show fewer")
                      : t(lang, `Zobrazit vše (${activeEntry.cards.length})`, `Show all (${activeEntry.cards.length})`)}
                  </button>
                )}
              </div>

              {activeEntry.cards.length === 0 ? (
                <p style={{ margin: 0, fontSize: 13, color: "var(--ink-3)" }}>
                  {t(lang, "V aktuální sadě není evidován žádný samostatný kolofon.", "No standalone colophon indexed in this snapshot.")}
                </p>
              ) : (
                <div className="q5-atlas-cards-row">
                  {displayedCards.map((c) => {
                    const card = c as Card;
                    const owned = (collection[card.id] || 0) > 0;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        className={`q5-atlas-mini-card ${owned ? "is-owned" : "is-locked"}`}
                        onClick={() => owned && onSelectCard(card)}
                      >
                        <div className="q5-atlas-mini-art">
                          {owned ? <CardArt card={card} alt={getCardTitle(card, lang)} eager useThumb /> : <span>🔒</span>}
                        </div>
                        <div style={{ minWidth: 0, textAlign: "left" }}>
                          <div className="q5-atlas-mini-title">
                            {owned ? getCardTitle(card, lang) : t(lang, "Neobjevený kolofon", "Undiscovered Colophon")}
                          </div>
                          <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 700 }}>
                            {rarityLabel(card.rarity, lang)} ·{" "}
                            {mode === "repository"
                              ? getCardPlace(card.place, lang)
                              : card.year
                                ? `A.D. ${card.year}`
                                : `#${card.id}`}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
