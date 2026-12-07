"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Coins, Search } from "lucide-react";
import { getCardPlace, getCardTitle, type Language } from "@/app/data/translations";
import CollectorCard from "../CollectorCard";
import { RewardBadge } from "../RewardPills";
import {
  czPlural,
  getExtraDuplicatesSummary,
  getOwnedCardCount,
  RARITY_ORDER,
  rarityLabel,
  t,
  type Card,
  type Rarity,
} from "../model";

type OwnershipFilter = "all" | "owned" | "missing" | "duplicates";
type EraFilter = "all" | "early" | "hus" | "late" | "modern";
type SortKind = "owned-first" | "rarity-desc" | "year-asc" | "title";

const RARITIES: Rarity[] = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Unique"];
const PAGE_STEP = 48;

export default function CodexScreen({
  cards,
  collection,
  lang = "cs",
  onSelectCard,
  onSellDuplicate,
  onSellAllDuplicates,
  onGoToGuild,
}: {
  cards: Card[];
  collection: Record<string | number, number>;
  lang?: Language;
  onSelectCard: (card: Card) => void;
  onSellDuplicate?: (card: Card, quantity: number) => void;
  onSellAllDuplicates?: (targetCards?: Card[]) => void;
  onGoToGuild?: () => void;
}) {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState<Rarity | "All">("All");
  const [ownership, setOwnership] = useState<OwnershipFilter>("all");
  const [era, setEra] = useState<EraFilter>("all");
  const [sortBy, setSortBy] = useState<SortKind>("owned-first");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_STEP);

  const visibleCards = useMemo(
    () =>
      cards.filter(
        (c) =>
          c.status === "published" ||
          !c.status ||
          getOwnedCardCount(collection, c) > 0
      ),
    [cards, collection]
  );

  const uniqueOwnedCount = useMemo(
    () => visibleCards.filter((c) => getOwnedCardCount(collection, c) > 0).length,
    [visibleCards, collection]
  );

  const dupSummary = useMemo(
    () => getExtraDuplicatesSummary(visibleCards, collection),
    [visibleCards, collection]
  );

  const rarityCounts = useMemo(() => {
    const out: Record<Rarity, { owned: number; total: number }> = {
      Common: { owned: 0, total: 0 },
      Uncommon: { owned: 0, total: 0 },
      Rare: { owned: 0, total: 0 },
      Epic: { owned: 0, total: 0 },
      Legendary: { owned: 0, total: 0 },
      Unique: { owned: 0, total: 0 },
    };
    for (const c of visibleCards) {
      out[c.rarity].total += 1;
      if (getOwnedCardCount(collection, c) > 0) out[c.rarity].owned += 1;
    }
    return out;
  }, [visibleCards, collection]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = visibleCards.filter((c) => {
      const cnt = getOwnedCardCount(collection, c);
      if (ownership === "owned" && cnt <= 0) return false;
      if (ownership === "missing" && cnt > 0) return false;
      if (ownership === "duplicates" && cnt <= 1) return false;
      if (rarityFilter !== "All" && c.rarity !== rarityFilter) return false;
      if (era === "early" && (!c.year || c.year > 1400)) return false;
      if (era === "hus" && (!c.year || c.year <= 1400 || c.year > 1450)) return false;
      if (era === "late" && (!c.year || c.year <= 1450 || c.year > 1500)) return false;
      if (era === "modern" && (!c.year || c.year <= 1500)) return false;

      if (!q) return true;
      const hay = `${getCardTitle(c, lang)} ${c.quote} ${c.scribe} ${getCardPlace(c.place, lang)} ${c.manuscript} ${c.id}`.toLowerCase();
      return hay.includes(q);
    });

    return list.sort((a, b) => {
      const aOwned = getOwnedCardCount(collection, a) > 0 ? 1 : 0;
      const bOwned = getOwnedCardCount(collection, b) > 0 ? 1 : 0;
      if (sortBy === "owned-first") {
        if (bOwned !== aOwned) return bOwned - aOwned;
        return RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity];
      }
      if (sortBy === "rarity-desc") {
        return RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity];
      }
      if (sortBy === "year-asc") {
        return (a.year || 9999) - (b.year || 9999);
      }
      return getCardTitle(a, lang).localeCompare(getCardTitle(b, lang), lang);
    });
  }, [visibleCards, collection, ownership, rarityFilter, era, search, sortBy, lang]);

  const displayed = filtered.slice(0, visibleLimit);
  const progressPct = Math.round((uniqueOwnedCount / Math.max(1, visibleCards.length)) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* HLAVIČKA KODEXU A PROGRES */}
      <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <h1 className="q5-h1">{t(lang, "Sbírka kolofonů", "Colophons Collection")}</h1>
          <span className="q5-pill emerald">
            {uniqueOwnedCount} / {visibleCards.length} ({progressPct}%)
          </span>
        </div>

        <div className="q5-progress-track">
          <div className="q5-progress-fill emerald" style={{ width: `${Math.max(4, progressPct)}%` }} />
        </div>

        {/* KLIKATELNÉ RARITY PILLS */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className={`q5-chip ${rarityFilter === "All" ? "active" : ""}`}
            onClick={() => {
              setRarityFilter("All");
              setVisibleLimit(PAGE_STEP);
            }}
          >
            {t(lang, "Všechny vzácnosti", "All Rarities")} ({uniqueOwnedCount}/{visibleCards.length})
          </button>
          {RARITIES.map((r) => (
            <button
              key={r}
              type="button"
              className={`q5-chip ${rarityFilter === r ? "active" : ""}`}
              onClick={() => {
                setRarityFilter(rarityFilter === r ? "All" : r);
                setVisibleLimit(PAGE_STEP);
              }}
            >
              {rarityLabel(r, lang)} {rarityCounts[r].owned}/{rarityCounts[r].total}
            </button>
          ))}
        </div>
      </section>

      {/* VYHLEDÁVÁNÍ A FILTRY */}
      <div className="q5-codex-controls">
        <div className="q5-search-wrap">
          <Search size={16} color="var(--ink-3)" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleLimit(PAGE_STEP);
            }}
            placeholder={t(lang, "Hledat citát, písaře, město nebo signaturu…", "Search quote, scribe, city, or folio…")}
            className="q5-search-input"
          />
        </div>

        <select
          value={era}
          onChange={(e) => {
            setEra(e.target.value as EraFilter);
            setVisibleLimit(PAGE_STEP);
          }}
          className="q5-select"
          aria-label={t(lang, "Období", "Era")}
        >
          <option value="all">{t(lang, "Všechna období", "All Eras")}</option>
          <option value="early">{t(lang, "Do roku 1400", "Up to 1400")}</option>
          <option value="hus">1401 – 1450</option>
          <option value="late">1451 – 1500</option>
          <option value="modern">{t(lang, "Po roce 1500", "After 1500")}</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKind)}
          className="q5-select"
          aria-label={t(lang, "Řazení", "Sort")}
        >
          <option value="owned-first">{t(lang, "Nejdřív objevené", "Discovered First")}</option>
          <option value="rarity-desc">{t(lang, "Podle vzácnosti", "By Rarity")}</option>
          <option value="year-asc">{t(lang, "Od nejstarších", "Oldest First")}</option>
          <option value="title">{t(lang, "Podle názvu A–Z", "Title A–Z")}</option>
        </select>
      </div>

      {/* VLASTNICTVÍ CHIPS */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <div className="q5-chip-scroller">
          {(
            [
              ["all", t(lang, "Vše", "All")],
              ["owned", t(lang, "Vlastněné", "Owned")],
              ["missing", t(lang, "Neobjevené", "Undiscovered")],
              [
                "duplicates",
                dupSummary.duplicateCardCount > 0
                  ? `${t(lang, "Duplikáty", "Duplicates")} (${dupSummary.duplicateCardCount})`
                  : t(lang, "Duplikáty", "Duplicates"),
              ],
            ] as [OwnershipFilter, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`q5-chip ${ownership === key ? "active" : ""}`}
              onClick={() => {
                setOwnership(key);
                setVisibleLimit(PAGE_STEP);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <span style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 700 }}>
          {t(lang, `Zobrazeno ${displayed.length} z ${filtered.length} karet`, `Showing ${displayed.length} of ${filtered.length} cards`)}
        </span>
      </div>

      {/* LIŠTA DUPLIKÁTŮ KE SMĚNĚ NEBO PRODEJI */}
      {dupSummary.extraCopiesCount > 0 && (
        <section className="q5-duplicates-bar" aria-label={t(lang, "Správa duplikátů", "Duplicate management")}>
          <div className="q5-duplicates-bar-info">
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 14, color: "var(--ink-1)" }}>
                {t(
                  lang,
                  `${dupSummary.extraCopiesCount} ${czPlural(dupSummary.extraCopiesCount, "karta", "karty", "karet")} navíc ke směně nebo prodeji`,
                  `${dupSummary.extraCopiesCount} extra ${dupSummary.extraCopiesCount === 1 ? "copy" : "copies"} to trade or sell`
                )}
              </strong>
              <RewardBadge kind="coins" amount={dupSummary.totalSellCoins} size="sm" lang={lang} />
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.45 }}>
              {onSellDuplicate
                ? t(
                    lang,
                    "Klepnutím na kartu můžeš prodat 1 kopii, nebo prodej všechny navíc jedním klikem (1× z každé zůstane).",
                    "Open a card to sell 1 copy, or sell all extras below (1× of every card stays)."
                  )
                : t(
                    lang,
                    "Extra kopie můžeš vyměnit v Cechu nebo prodat za zlaťáky (1× z každé zůstane).",
                    "Trade extras in the Guild or sell them for coins (1× of each stays)."
                  )}
            </p>
          </div>

          <div className="q5-duplicates-bar-actions">
            {ownership !== "duplicates" && (
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                onClick={() => {
                  setOwnership("duplicates");
                  setVisibleLimit(PAGE_STEP);
                }}
              >
                {t(lang, "Zobrazit duplikáty", "Show Duplicates")}
              </button>
            )}
            {onGoToGuild && (
              <button
                type="button"
                className="q5-btn q5-btn-lapis q5-btn-sm"
                onClick={onGoToGuild}
              >
                <ArrowLeftRight size={14} /> {t(lang, "Vyměnit v Cechu", "Trade in Guild")}
              </button>
            )}
            {onSellAllDuplicates && (
              <button
                type="button"
                className="q5-btn q5-btn-gold q5-btn-sm"
                onClick={() => onSellAllDuplicates(visibleCards)}
              >
                <Coins size={14} /> {t(lang, "Prodat všechny duplikáty", "Sell All Duplicates")}
              </button>
            )}
          </div>
        </section>
      )}

      {/* MŘÍŽKA KARET */}
      {displayed.length === 0 ? (
        <div className="q5-card-surface" style={{ textAlign: "center", padding: "36px 20px" }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--ink-2)" }}>
            {ownership === "duplicates" && dupSummary.extraCopiesCount === 0
              ? t(
                  lang,
                  "Momentálně nemáš žádné duplikáty navíc — všechny vlastněné karty máš po 1 kopii.",
                  "You have no extra duplicates right now — you own 1 copy of each discovered card."
                )
              : t(lang, "Žádná karta neodpovídá zvoleným filtrům.", "No cards match the current filters.")}
          </p>
        </div>
      ) : (
        <div className="q5-cards-grid">
          {displayed.map((card) => {
            const count = getOwnedCardCount(collection, card);
            const locked = count <= 0;
            return (
              <CollectorCard
                key={card.id}
                card={card}
                lang={lang}
                owned={count}
                locked={locked}
                onClick={() => !locked && onSelectCard(card)}
              />
            );
          })}
        </div>
      )}

      {visibleLimit < filtered.length && (
        <div style={{ display: "flex", justifyContent: "center", gap: 10, paddingTop: 6 }}>
          <button
            type="button"
            className="q5-btn q5-btn-ghost"
            onClick={() => setVisibleLimit((n) => n + PAGE_STEP)}
          >
            {t(lang, `Načíst dalších ${Math.min(PAGE_STEP, filtered.length - visibleLimit)} karet`, `Load ${Math.min(PAGE_STEP, filtered.length - visibleLimit)} more`)}
          </button>
          <button
            type="button"
            className="q5-btn q5-btn-gold"
            onClick={() => setVisibleLimit(filtered.length)}
          >
            {t(lang, `Zobrazit všech ${filtered.length}`, `Show all ${filtered.length}`)}
          </button>
        </div>
      )}
    </div>
  );
}
