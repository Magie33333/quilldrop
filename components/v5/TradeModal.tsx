"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Minus, Plus, Search, Send } from "lucide-react";
import { getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import { rarityLabel, RARITY_ORDER, t, type Card, type LiveProfile, type Rarity, type TradeItem } from "./model";

export default function TradeModal({
  recipient,
  cards,
  collection,
  initialOffer = [],
  initialRequest = [],
  parentTradeId,
  lang = "cs",
  onSubmit,
  onClose,
}: {
  recipient: LiveProfile;
  cards: Card[];
  collection: Record<string | number, number>;
  initialOffer?: TradeItem[];
  initialRequest?: TradeItem[];
  parentTradeId?: string;
  lang?: Language;
  onSubmit: (offer: TradeItem[], request: TradeItem[], message: string, parentTradeId?: string) => Promise<void>;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"offer" | "request">("offer");
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState<Rarity | "All">("All");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [offerMap, setOfferMap] = useState<Record<string, number>>(() => {
    const out: Record<string, number> = {};
    for (const item of initialOffer) {
      out[String(item.card_id)] = item.count;
    }
    return out;
  });

  const [requestMap, setRequestMap] = useState<Record<string, number>>(() => {
    const out: Record<string, number> = {};
    for (const item of initialRequest) {
      out[String(item.card_id)] = item.count;
    }
    return out;
  });

  const getOwnedCount = (c: Card) => collection[c.id] || (c.uuid ? collection[c.uuid] : 0) || 0;

  const visibleCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    const pool =
      tab === "offer"
        ? cards.filter((c) => getOwnedCount(c) > 0)
        : cards.filter((c) => c.status === "published" || !c.status);

    return pool
      .filter((c) => {
        if (rarityFilter !== "All" && c.rarity !== rarityFilter) return false;
        if (!q) return true;
        return `${getCardTitle(c, lang)} ${c.scribe} ${c.quote} ${c.id}`.toLowerCase().includes(q);
      })
      .sort((a, b) => RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity]);
  }, [cards, tab, rarityFilter, search, lang, collection]);

  const toTradeItems = (countMap: Record<string, number>): TradeItem[] => {
    const items: TradeItem[] = [];
    for (const [key, cnt] of Object.entries(countMap)) {
      if (!cnt || cnt <= 0) continue;
      const card = cards.find((c) => String(c.id) === key || c.uuid === key);
      if (!card) continue;
      items.push({
        card_id: card.uuid || card.id,
        title: getCardTitle(card, lang),
        rarity: card.rarity,
        count: cnt,
        crop_x: card.crop_x,
        crop_y: card.crop_y,
        crop_w: card.crop_w,
        crop_h: card.crop_h,
        imageUrl: card.imageUrl,
      });
    }
    return items;
  };

  const offerItems = toTradeItems(offerMap);
  const requestItems = toTradeItems(requestMap);

  const adjustCount = (c: Card, delta: number) => {
    const key = String(c.id);
    if (tab === "offer") {
      const maxOwned = getOwnedCount(c);
      setOfferMap((prev) => {
        const next = Math.max(0, Math.min(maxOwned, (prev[key] || 0) + delta));
        if (next === 0) {
          const rest = { ...prev };
          delete rest[key];
          return rest;
        }
        return { ...prev, [key]: next };
      });
    } else {
      setRequestMap((prev) => {
        const next = Math.max(0, Math.min(5, (prev[key] || 0) + delta));
        if (next === 0) {
          const rest = { ...prev };
          delete rest[key];
          return rest;
        }
        return { ...prev, [key]: next };
      });
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerItems.length && !requestItems.length) return;
    setSubmitting(true);
    try {
      await onSubmit(offerItems, requestItems, message, parentTradeId);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalFrame
      title={
        parentTradeId
          ? t(lang, `Protinabídka pro: ${recipient.display_name}`, `Counter-offer for ${recipient.display_name}`)
          : t(lang, `Směna karet s: ${recipient.display_name}`, `Trade with ${recipient.display_name}`)
      }
      subtitle={`@${recipient.username}`}
      maxWidth={740}
      onClose={onClose}
    >
      <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="q5-auth-tabs">
          <button
            type="button"
            className={`q5-btn q5-btn-sm ${tab === "offer" ? "q5-btn-lapis" : "q5-btn-ghost"}`}
            onClick={() => setTab("offer")}
          >
            {t(lang, `Nabízím (${offerItems.reduce((s, x) => s + x.count, 0)})`, `Offer (${offerItems.reduce((s, x) => s + x.count, 0)})`)}
          </button>
          <button
            type="button"
            className={`q5-btn q5-btn-sm ${tab === "request" ? "q5-btn-lapis" : "q5-btn-ghost"}`}
            onClick={() => setTab("request")}
          >
            {t(lang, `Žádám (${requestItems.reduce((s, x) => s + x.count, 0)})`, `Request (${requestItems.reduce((s, x) => s + x.count, 0)})`)}
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <div className="q5-search-wrap" style={{ flex: 1, minWidth: 180 }}>
            <Search size={14} color="var(--ink-3)" />
            <input
              type="text"
              className="q5-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(lang, "Hledat kolofon…", "Search colophons…")}
            />
          </div>
          <select
            className="q5-select"
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value as Rarity | "All")}
          >
            <option value="All">{t(lang, "Všechny vzácnosti", "All Rarities")}</option>
            {(["Common", "Uncommon", "Rare", "Epic", "Legendary", "Unique"] as Rarity[]).map((r) => (
              <option key={r} value={r}>{rarityLabel(r, lang)}</option>
            ))}
          </select>
        </div>

        {visibleCards.length === 0 ? (
          <div className="q5-meta-box" style={{ textAlign: "center", padding: 20 }}>
            {tab === "offer"
              ? t(lang, "Zatím nevlastníš žádné odpovídající karty k nabídce.", "No matching owned cards to offer.")
              : t(lang, "Žádné karty neodpovídají filtru.", "No cards match this filter.")}
          </div>
        ) : (
          <div className="q5-trade-grid">
            {visibleCards.slice(0, 60).map((c) => {
              const key = String(c.id);
              const altKey = c.uuid ? String(c.uuid) : key;
              const current =
                tab === "offer"
                  ? offerMap[key] || offerMap[altKey] || 0
                  : requestMap[key] || requestMap[altKey] || 0;
              const maxAllowed = tab === "offer" ? getOwnedCount(c) : 5;

              return (
                <div key={c.id} className={`q5-trade-card-row ${current > 0 ? "is-selected" : ""}`}>
                  <div style={{ width: 38, height: 50, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                    <CardArt card={c} alt={getCardTitle(c, lang)} useThumb />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {getCardTitle(c, lang)}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700 }}>
                      {rarityLabel(c.rarity, lang)}
                      {tab === "offer" ? ` · ${maxAllowed}×` : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <button
                      type="button"
                      className="q5-btn q5-btn-ghost q5-btn-sm"
                      style={{ padding: "4px 6px" }}
                      disabled={current <= 0}
                      onClick={() => adjustCount(c, -1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: 12.5, fontWeight: 900, minWidth: 16, textAlign: "center" }}>{current}</span>
                    <button
                      type="button"
                      className="q5-btn q5-btn-ghost q5-btn-sm"
                      style={{ padding: "4px 6px" }}
                      disabled={current >= maxAllowed}
                      onClick={() => adjustCount(c, 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span className="q5-kicker">{t(lang, "Vzkaz na pergamenu (volitelné)", "Parchment note (optional)")}</span>
          <input
            type="text"
            className="q5-input"
            maxLength={140}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t(lang, "Např. Rád vyměním za český kolofon…", "e.g. Happy to trade for a Bohemian folio…")}
          />
        </label>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", paddingTop: 4 }}>
          <span style={{ fontSize: 12.5, color: "var(--ink-2)", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>
            <ArrowLeftRight size={13} style={{ flexShrink: 0 }} />
            {t(
              lang,
              `Nabídka: ${offerItems.length} druhů · Požadavek: ${requestItems.length} druhů`,
              `Offering: ${offerItems.length} kinds · Requesting: ${requestItems.length} kinds`
            )}
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onClose}>
              {t(lang, "Zrušit", "Cancel")}
            </button>
            <button
              type="submit"
              disabled={submitting || (offerItems.length === 0 && requestItems.length === 0)}
              className="q5-btn q5-btn-emerald"
            >
              <Send size={14} /> {t(lang, "Odeslat návrh (+15 XP)", "Send Proposal (+15 XP)")}
            </button>
          </div>
        </div>
      </form>
    </ModalFrame>
  );
}
