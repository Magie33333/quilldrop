"use client";

import { useRef, useState } from "react";
import { ArrowLeftRight, BookMarked, Coins, ExternalLink, MapPin, ScrollText, Sparkles, ZoomIn } from "lucide-react";
import { playSoftClick } from "@/app/audio";
import {
  getCardPlace,
  getCardRarityReason,
  getCardScribe,
  getCardTitle,
  type Language,
} from "@/app/data/translations";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import {
  formatRarityReason,
  getCardSellValue,
  getCleanCardTranslation,
  rarityLabel,
  t,
  translateFeature,
  type Card,
} from "./model";

const DETAIL_ZOOMS = [1, 2, 4, 10] as const;

export default function CardDetailModal({
  card,
  lang = "cs",
  ownedCount = 1,
  isMotto = false,
  onSetMotto,
  onShowOnAtlas,
  onSellDuplicate,
  onGoToGuild,
  onLoupeMaxUsed,
  onClose,
}: {
  card: Card;
  lang?: Language;
  ownedCount?: number;
  isMotto?: boolean;
  onSetMotto?: (cardId: string | number | null) => void;
  onShowOnAtlas?: (card: Card) => void;
  onSellDuplicate?: (card: Card, quantity: number) => void;
  onGoToGuild?: () => void;
  onLoupeMaxUsed?: () => void;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState<(typeof DETAIL_ZOOMS)[number]>(1);
  const [fullPage, setFullPage] = useState(false);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const dragOriginRef = useRef<{ clientX: number; clientY: number; startX: number; startY: number } | null>(null);

  const title = getCardTitle(card, lang);
  const translation = getCleanCardTranslation(card, lang);
  const rawReason = getCardRarityReason(card, lang);
  const reason = formatRarityReason(rawReason, lang);
  const scribe = getCardScribe(card.scribe, lang);
  const place = getCardPlace(card.place, lang);

  const handleSetZoom = (z: (typeof DETAIL_ZOOMS)[number]) => {
    playSoftClick();
    setZoom(z);
    if (z === 1) setPan({ x: 0, y: 0 });
    if (z >= 10 && onLoupeMaxUsed) onLoupeMaxUsed();
  };

  return (
    <ModalFrame
      title={title}
      subtitle={`Folio #${card.id} · ${card.year ? `A.D. ${card.year}` : t(lang, "Nedatováno", "Undated")}`}
      maxWidth={800}
      onClose={onClose}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* PALEOGRAFICKÁ LUPA + NÁHLED RUKOPISU */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            className="q5-loupe-stage"
            style={{ height: 270, cursor: zoom > 1 ? "grab" : "default" }}
            onPointerDown={(e) => {
              if (zoom <= 1) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              setIsDraggingPan(true);
              dragOriginRef.current = { clientX: e.clientX, clientY: e.clientY, startX: pan.x, startY: pan.y };
            }}
            onPointerMove={(e) => {
              if (!dragOriginRef.current || zoom <= 1) return;
              const dx = e.clientX - dragOriginRef.current.clientX;
              const dy = e.clientY - dragOriginRef.current.clientY;
              const limit = 180 * zoom;
              setPan({
                x: Math.max(-limit, Math.min(limit, dragOriginRef.current.startX + dx)),
                y: Math.max(-limit, Math.min(limit, dragOriginRef.current.startY + dy)),
              });
            }}
            onPointerUp={() => {
              dragOriginRef.current = null;
              setIsDraggingPan(false);
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: "center center",
                transition: isDraggingPan ? "none" : "transform 0.22s ease",
              }}
            >
              <CardArt card={card} alt={title} disableCrop={fullPage} eager />
            </div>
            {zoom >= 10 && (
              <span className="q5-loupe-badge">10× {t(lang, "Paleografická lupa", "Paleographic Loupe")}</span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {DETAIL_ZOOMS.map((z) => (
                <button
                  key={z}
                  type="button"
                  className={`q5-chip ${zoom === z ? "active" : ""}`}
                  style={{ padding: "5px 10px", fontSize: 12 }}
                  onClick={() => handleSetZoom(z)}
                >
                  <ZoomIn size={12} /> {z}×
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`q5-chip ${fullPage ? "active" : ""}`}
              style={{ padding: "5px 11px", fontSize: 12 }}
              onClick={() => {
                playSoftClick();
                setFullPage((v) => !v);
                setPan({ x: 0, y: 0 });
              }}
            >
              <ScrollText size={12} />
              {fullPage ? t(lang, "Výřez kolofonu", "Colophon Crop") : t(lang, "Celý list rukopisu", "Full Folio")}
            </button>
          </div>
        </div>

        {/* ODZNAKY */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="q5-pill gold">
            <Sparkles size={13} /> {rarityLabel(card.rarity, lang)}
          </span>
          {ownedCount > 0 && (
            <span className="q5-pill emerald">
              {t(lang, `Ve sbírce ×${ownedCount}`, `Owned ×${ownedCount}`)}
            </span>
          )}
          {card.features?.slice(0, 3).map((feat) => (
            <span key={feat} className="q5-pill">{translateFeature(feat, lang)}</span>
          ))}
        </div>

        {/* CITACE A PŘEKLAD */}
        <div className="q5-quote-parchment">
          <div style={{ fontSize: 11.5, fontWeight: 800, color: "var(--ink-3)", marginBottom: 4 }}>
            {t(lang, "Latinský kolofon", "Latin Colophon")}
          </div>
          <p className="q5-latin" style={{ margin: 0, fontSize: 19, fontStyle: "italic", lineHeight: 1.48 }}>
            „{card.quote}“
          </p>
          {translation && (
            <p style={{ margin: "10px 0 0", fontSize: 14.5, color: "var(--ink-2)", fontWeight: 600, lineHeight: 1.5 }}>
              {translation}
            </p>
          )}
        </div>

        {/* KOMENTÁŘ KE VZÁCNOSTI */}
        {reason && (
          <div className="q5-hint-box">
            <strong>{t(lang, "Proč je vzácný: ", "Why it is rare: ")}</strong>
            {reason}
          </div>
        )}

        {/* KATALOGOVÁ DATA */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10 }}>
          <div className="q5-meta-box">
            <span className="q5-kicker">{t(lang, "Písař", "Scribe")}</span>
            <strong style={{ fontSize: 14.5, marginTop: 3 }}>{scribe}</strong>
          </div>
          <div className="q5-meta-box">
            <span className="q5-kicker">{t(lang, "Skriptorium / Místo", "Scriptorium / Place")}</span>
            <strong style={{ fontSize: 14.5, marginTop: 3 }}>{place}</strong>
          </div>
          <div className="q5-meta-box" style={{ gridColumn: "1 / -1" }}>
            <span className="q5-kicker">{t(lang, "Knihovna & fólium", "Repository & Folio")}</span>
            <strong style={{ fontSize: 14, marginTop: 3 }}>
              {card.manuscript || t(lang, "Neznámý rukopis", "Unknown manuscript")}
              {card.locus ? ` · fol. ${card.locus}` : ""}
            </strong>
          </div>
        </div>

        {/* DUPLIKÁTY KE SMĚNĚ NEBO PRODEJI */}
        {ownedCount > 1 && onSellDuplicate && (() => {
          const extraCount = ownedCount - 1;
          const unitPrice = getCardSellValue(card.rarity);
          return (
            <div className="q5-duplicate-sell-box">
              <div className="q5-duplicate-sell-head">
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <strong style={{ fontSize: 14, color: "var(--ink-1)" }}>
                    {t(lang, "Duplikáty ke směně nebo prodeji", "Duplicates to Trade or Sell")}
                  </strong>
                  <span style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.45 }}>
                    {t(
                      lang,
                      "Extra kopie můžeš směnit s ostatními v Cechu, nebo je hned prodat za zlaťáky. 1 kopie vždy zůstane ve sbírce.",
                      "Trade extra copies with players in the Guild, or sell them for gold coins. 1 copy always stays in your collection."
                    )}
                  </span>
                </div>
                <span className="q5-pill lapis">
                  {t(lang, `Máš ${ownedCount}× (${extraCount} navíc)`, `Owned ${ownedCount}× (${extraCount} extra)`)}
                </span>
              </div>

              <div className="q5-duplicate-sell-actions">
                <button
                  type="button"
                  className="q5-btn q5-btn-gold q5-btn-sm"
                  onClick={() => onSellDuplicate(card, 1)}
                >
                  <Coins size={14} /> {t(lang, `Prodat 1× (+${unitPrice})`, `Sell 1× (+${unitPrice})`)}
                </button>
                {extraCount > 1 && (
                  <button
                    type="button"
                    className="q5-btn q5-btn-ghost q5-btn-sm"
                    onClick={() => onSellDuplicate(card, extraCount)}
                  >
                    <Coins size={14} />{" "}
                    {t(
                      lang,
                      `Prodat všech ${extraCount}× (+${extraCount * unitPrice})`,
                      `Sell all ${extraCount}× (+${extraCount * unitPrice})`
                    )}
                  </button>
                )}
                {onGoToGuild && (
                  <button
                    type="button"
                    className="q5-btn q5-btn-ghost q5-btn-sm"
                    onClick={onGoToGuild}
                  >
                    <ArrowLeftRight size={14} /> {t(lang, "Směnit v Cechu", "Trade in Guild")}
                  </button>
                )}
              </div>
            </div>
          );
        })()}

        {/* AKCE */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {onShowOnAtlas && (
              <button
                type="button"
                className="q5-btn q5-btn-lapis q5-btn-sm"
                onClick={() => {
                  onClose();
                  onShowOnAtlas(card);
                }}
              >
                <MapPin size={15} /> {t(lang, "Ukázat na mapě", "Show on Map")}
              </button>
            )}
            {onSetMotto && ownedCount > 0 && (
              <button
                type="button"
                className={`q5-btn q5-btn-sm ${isMotto ? "q5-btn-gold" : "q5-btn-ghost"}`}
                onClick={() => onSetMotto(isMotto ? null : card.id)}
              >
                <BookMarked size={15} />
                {isMotto
                  ? t(lang, "Odebrat motto", "Clear Motto")
                  : t(lang, "Nastavit jako motto", "Set as Motto")}
              </button>
            )}
          </div>

          {card.sourceUrl && (
            <a
              href={card.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="q5-btn q5-btn-ghost q5-btn-sm"
              style={{ textDecoration: "none" }}
            >
              <ExternalLink size={14} /> {t(lang, "Originál v databázi FF UK", "Original Scan")}
            </a>
          )}
        </div>
      </div>
    </ModalFrame>
  );
}
