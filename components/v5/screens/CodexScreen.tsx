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

const RARITY_PLURAL_CS: Record<Rarity, string> = {
  Common: "Běžné",
  Uncommon: "Neobvyklé",
  Rare: "Vzácné",
  Epic: "Epické",
  Legendary: "Legendární",
  Unique: "Unikátní",
};

function rarityPluralLabel(rarity: Rarity, lang: Language): string {
  return lang === "en" ? rarityLabel(rarity, "en") : RARITY_PLURAL_CS[rarity];
}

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
  onSellAllDuplicates?: (targetCards?: Card[], scopeLabel?: string) => boolean | void;
  onGoToGuild?: () => void;
}) {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState<Rarity | "All">("All");
  const [selectedSellRarities, setSelectedSellRarities] = useState<Rarity[]>([]);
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

  const dupByRarity = useMemo(() => {
    const map = {} as Record<Rarity, { duplicateCardCount: number; extraCopiesCount: number; totalSellCoins: number }>;
    for (const r of RARITIES) {
      map[r] = getExtraDuplicatesSummary(
        visibleCards.filter((c) => c.rarity === r),
        collection
      );
    }
    return map;
  }, [visibleCards, collection]);

  const availableDupRarities = useMemo(
    () => RARITIES.filter((r) => dupByRarity[r].extraCopiesCount > 0),
    [dupByRarity]
  );

  const sellTargetCards = useMemo(
    () =>
      selectedSellRarities.length === 0
        ? visibleCards
        : visibleCards.filter((c) => selectedSellRarities.includes(c.rarity)),
    [visibleCards, selectedSellRarities]
  );

  const activeSellSummary = useMemo(
    () => getExtraDuplicatesSummary(sellTargetCards, collection),
    [sellTargetCards, collection]
  );

  const sellScopeLabel = useMemo(() => {
    if (selectedSellRarities.length === 0) return undefined;
    return RARITIES.filter((r) => selectedSellRarities.includes(r))
      .map((r) => rarityPluralLabel(r, lang))
      .join(", ");
  }, [selectedSellRarities, lang]);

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
      if (ownership === "duplicates" && selectedSellRarities.length > 0) {
        if (!selectedSellRarities.includes(c.rarity)) return false;
      } else if (rarityFilter !== "All" && c.rarity !== rarityFilter) {
        return false;
      }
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
  }, [visibleCards, collection, ownership, rarityFilter, selectedSellRarities, era, search, sortBy, lang]);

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

        {/* BAREVNÁ ŠKÁLA A FILTR VZÁCNOSTI (OD BĚŽNÉ PO UNIKÁTNÍ) */}
        <div className="q5-rarity-scale-wrap">
          <div className="q5-rarity-scale-head">
            <span className="q5-kicker" style={{ fontSize: 11 }}>
              {t(lang, "Vzácnost karet (od běžné po unikátní)", "Rarity Order (Common → Unique)")}
            </span>
            <button
              type="button"
              className={`q5-chip ${rarityFilter === "All" ? "active" : ""}`}
              style={{ padding: "4px 11px", fontSize: 12 }}
              onClick={() => {
                setRarityFilter("All");
                setSelectedSellRarities([]);
                setVisibleLimit(PAGE_STEP);
              }}
            >
              {t(lang, "Všechny vzácnosti", "All Rarities")} ({uniqueOwnedCount}/{visibleCards.length})
            </button>
          </div>

          <div className="q5-rarity-ladder" role="group" aria-label={t(lang, "Pořadí vzácnosti karet", "Card rarity order")}>
            {RARITIES.map((r, idx) => {
              const isSelected = rarityFilter === r;
              const rSlug = r.toLowerCase();
              return (
                <div key={r} className="q5-rarity-step">
                  <button
                    type="button"
                    className={`q5-rarity-pill r-${rSlug} ${isSelected ? "active" : ""}`}
                    onClick={() => {
                      const nextRarity = isSelected ? "All" : r;
                      setRarityFilter(nextRarity);
                      setSelectedSellRarities(nextRarity === "All" ? [] : [nextRarity]);
                      setVisibleLimit(PAGE_STEP);
                    }}
                  >
                    <span className={`q5-rarity-dot r-${rSlug}`} aria-hidden="true" />
                    <span>{rarityLabel(r, lang)}</span>
                    <span className="q5-rarity-count">
                      {rarityCounts[r].owned}/{rarityCounts[r].total}
                    </span>
                  </button>
                  {idx < RARITIES.length - 1 && (
                    <span className="q5-rarity-arrow" aria-hidden="true">›</span>
                  )}
                </div>
              );
            })}
          </div>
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
          <div className="q5-duplicates-bar-top">
            <div className="q5-duplicates-bar-info">
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <strong style={{ fontSize: 14, color: "var(--ink-1)" }}>
                  {selectedSellRarities.length === 0
                    ? t(
                        lang,
                        `${dupSummary.extraCopiesCount} ${czPlural(dupSummary.extraCopiesCount, "karta", "karty", "karet")} navíc ke směně nebo prodeji`,
                        `${dupSummary.extraCopiesCount} extra ${dupSummary.extraCopiesCount === 1 ? "copy" : "copies"} to trade or sell`
                      )
                    : t(
                        lang,
                        `${activeSellSummary.extraCopiesCount} ${czPlural(activeSellSummary.extraCopiesCount, "karta", "karty", "karet")} k prodeji (${sellScopeLabel})`,
                        `${activeSellSummary.extraCopiesCount} extra ${activeSellSummary.extraCopiesCount === 1 ? "copy" : "copies"} to sell (${sellScopeLabel})`
                      )}
                </strong>
                {activeSellSummary.totalSellCoins > 0 && (
                  <RewardBadge kind="coins" amount={activeSellSummary.totalSellCoins} size="sm" lang={lang} />
                )}
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.45 }}>
                {onSellDuplicate
                  ? t(
                      lang,
                      "Vyber níže vzácnosti k prodeji (třeba jen Běžné) nebo prodej vše. Od každé karty ti vždy zůstane 1×.",
                      "Filter rarities below to sell selectively, or sell all extras. 1× of every card always stays."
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
                  disabled={activeSellSummary.extraCopiesCount <= 0}
                  onClick={() => {
                    const sold = onSellAllDuplicates(sellTargetCards, sellScopeLabel);
                    if (sold) {
                      setSelectedSellRarities([]);
                      setRarityFilter("All");
                    }
                  }}
                >
                  <Coins size={14} />{" "}
                  {activeSellSummary.extraCopiesCount <= 0
                    ? t(lang, "Žádné duplikáty v tomto filtru", "No duplicates in filter")
                    : selectedSellRarities.length === 0
                      ? t(lang, `Prodat všechny (${activeSellSummary.extraCopiesCount}×)`, `Sell All (${activeSellSummary.extraCopiesCount}×)`)
                      : selectedSellRarities.length === 1
                        ? t(
                            lang,
                            `Prodat ${rarityPluralLabel(selectedSellRarities[0], lang)} (${activeSellSummary.extraCopiesCount}×)`,
                            `Sell ${rarityPluralLabel(selectedSellRarities[0], lang)} (${activeSellSummary.extraCopiesCount}×)`
                          )
                        : t(lang, `Prodat vybrané (${activeSellSummary.extraCopiesCount}×)`, `Sell Selected (${activeSellSummary.extraCopiesCount}×)`)}
                </button>
              )}
            </div>
          </div>

          {availableDupRarities.length > 0 && (
            <div className="q5-dup-filter-row" role="group" aria-label={t(lang, "Filtr prodeje duplikátů podle vzácnosti", "Filter duplicate sale by rarity")}>
              <span className="q5-dup-filter-label">{t(lang, "Filtrovat prodej:", "Filter sale:")}</span>
              <button
                type="button"
                className={`q5-chip q5-dup-filter-chip ${selectedSellRarities.length === 0 ? "active" : ""}`}
                onClick={() => {
                  setSelectedSellRarities([]);
                  setRarityFilter("All");
                  setVisibleLimit(PAGE_STEP);
                }}
              >
                {t(lang, "Všechny", "All")} ({dupSummary.extraCopiesCount}×)
              </button>
              {availableDupRarities.map((r) => {
                const info = dupByRarity[r];
                const isSelected = selectedSellRarities.includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    className={`q5-chip q5-dup-filter-chip ${isSelected ? "active" : ""}`}
                    onClick={() => {
                      const next = isSelected
                        ? selectedSellRarities.filter((item) => item !== r)
                        : [...selectedSellRarities, r];
                      setSelectedSellRarities(next);
                      setRarityFilter(next.length === 1 ? next[0] : "All");
                      setVisibleLimit(PAGE_STEP);
                    }}
                  >
                    <span className={`q5-rarity-dot r-${r.toLowerCase()}`} aria-hidden="true" />{" "}
                    {rarityPluralLabel(r, lang)} ({info.extraCopiesCount}× · +{info.totalSellCoins})
                  </button>
                );
              })}
            </div>
          )}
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
