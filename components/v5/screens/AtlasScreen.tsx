"use client";

import { useMemo, useState } from "react";
import { BookOpen, Landmark } from "lucide-react";
import RealLeafletMap from "@/app/components/RealLeafletMap";
import {
  getPlaceCountry,
  getPlaceDescription,
  getPlaceName,
  getPlaceRegion,
  getPlaceRepository,
  getScriptoriaWithCards,
  type ScriptoriumPlace,
} from "@/app/data/scriptoria";
import { getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "../CardArt";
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
  const scriptoriaData = useMemo(
    () => getScriptoriaWithCards(cards, collection),
    [cards, collection]
  );

  const [selectedId, setSelectedId] = useState<string>(
    () => initialPlaceId || scriptoriaData[0]?.place.id || ""
  );

  const activeEntry =
    scriptoriaData.find((s) => s.place.id === selectedId) || scriptoriaData[0] || null;

  const discoveredPlaces = scriptoriaData.filter((s) => s.owned.length > 0).length;

  const handleSelectPlace = (place: ScriptoriumPlace) => {
    setSelectedId(place.id);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* HLAVIČKA ATLASU */}
      <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <h1 className="q5-h1">{t(lang, "Mapa skriptorií", "Scriptoria Map")}</h1>
          <span className="q5-pill emerald">
            {discoveredPlaces} / {scriptoriaData.length} {t(lang, "míst objeveno", "sites discovered")}
          </span>
        </div>

        {/* RYCHLÉ CHIPS MĚST */}
        <div className="q5-chip-scroller">
          {scriptoriaData.map((item) => {
            const isSelected = activeEntry?.place.id === item.place.id;
            return (
              <button
                key={item.place.id}
                type="button"
                className={`q5-chip ${isSelected ? "active" : ""}`}
                onClick={() => handleSelectPlace(item.place)}
              >
                <span>{getPlaceName(item.place, lang)}</span>
                <span style={{ opacity: 0.72, fontSize: 11 }}>
                  {item.owned.length}/{item.cards.length}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* INTERAKTIVNÍ LEAFLET MAPA S OPRAVENÝM SEPIOVÝM KONTRASTEM */}
      <div className="q5-map-frame">
        <RealLeafletMap
          scriptoria={scriptoriaData}
          selectedPlace={activeEntry?.place || null}
          onSelectPlace={handleSelectPlace}
          lang={lang}
        />
      </div>

      {/* DETAIL VYBRANÉHO SKRIPTORIA A JEHO KARTY */}
      {activeEntry && (
        <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <span className="q5-kicker" style={{ color: "var(--gold-dark)" }}>
                {getPlaceRegion(activeEntry.place, lang)} · {getPlaceCountry(activeEntry.place, lang)}
              </span>
              <h2 className="q5-h2" style={{ fontSize: 21, marginTop: 2 }}>
                {getPlaceName(activeEntry.place, lang)}
              </h2>
            </div>

            <span className="q5-pill lapis">
              {t(
                lang,
                `Vlastníš ${activeEntry.owned.length} z ${activeEntry.cards.length} karet`,
                `Owned ${activeEntry.owned.length} of ${activeEntry.cards.length} cards`
              )}
            </span>
          </div>

          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55 }}>
            {getPlaceDescription(activeEntry.place, lang)}
          </p>

          <div className="q5-hint-box" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Landmark size={16} color="var(--gold-dark)" style={{ flexShrink: 0 }} />
            <span>
              <strong>{t(lang, "Dnešní uložení:", "Modern repository:")}</strong>{" "}
              {getPlaceRepository(activeEntry.place, lang)}
            </span>
          </div>

          {/* SEZNAM KARET Z TOHOTO MÍSTA */}
          <div>
            <div className="q5-kicker" style={{ marginBottom: 8 }}>
              <BookOpen size={12} /> {t(lang, "Dochované kolofony z tohoto místa", "Colophons from this location")}
            </div>

            {activeEntry.cards.length === 0 ? (
              <p style={{ margin: 0, fontSize: 13, color: "var(--ink-3)" }}>
                {t(lang, "V aktuální sadě není evidován žádný samostatný kolofon.", "No standalone colophon indexed in this snapshot.")}
              </p>
            ) : (
              <div className="q5-atlas-cards-row">
                {activeEntry.cards.slice(0, 8).map((c) => {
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
                          {rarityLabel(card.rarity, lang)} · {card.year ? `A.D. ${card.year}` : `#${card.id}`}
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
  );
}
