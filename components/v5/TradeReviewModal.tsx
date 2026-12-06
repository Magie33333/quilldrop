"use client";

import { useState } from "react";
import { ArrowLeftRight, Check, X } from "lucide-react";
import { getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import { rarityLabel, t, type Card, type CardTrade } from "./model";

export default function TradeReviewModal({
  trade,
  cards,
  collection,
  lang = "cs",
  onAccept,
  onCounter,
  onDecline,
  onClose,
}: {
  trade: CardTrade;
  cards: Card[];
  collection: Record<string | number, number>;
  lang?: Language;
  onAccept: (trade: CardTrade) => Promise<void>;
  onCounter: (trade: CardTrade) => void;
  onDecline: (trade: CardTrade) => Promise<void>;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);

  const findCard = (cid: string | number) =>
    cards.find((c) => String(c.id) === String(cid) || c.uuid === String(cid));

  const missingRequested = trade.recipient_request.some((req) => {
    const matched = findCard(req.card_id);
    const owned =
      collection[req.card_id] ||
      (matched ? collection[matched.id] || (matched.uuid ? collection[matched.uuid] : 0) : 0) ||
      0;
    return owned < (req.count || 1);
  });

  const handleAction = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalFrame
      title={t(lang, `Návrh směny od: ${trade.sender_name}`, `Trade Offer from ${trade.sender_name}`)}
      maxWidth={640}
      onClose={onClose}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {trade.message && (
          <div className="q5-quote-parchment" style={{ padding: "10px 14px" }}>
            <span className="q5-latin" style={{ fontSize: 15, fontStyle: "italic" }}>
              „{trade.message}“
            </span>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
          <div className="q5-meta-box">
            <div className="q5-kicker" style={{ color: "var(--emerald)", marginBottom: 6 }}>
              {t(lang, "Dostaneš", "You Receive")} ({trade.sender_offer.length})
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {trade.sender_offer.length === 0 ? (
                <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{t(lang, "Nic", "Nothing")}</span>
              ) : (
                trade.sender_offer.map((item, i) => {
                  const card = findCard(item.card_id);
                  return (
                    <div key={`${item.card_id}-${i}`} className="q5-trade-card-row">
                      {card && (
                        <div style={{ width: 34, height: 44, borderRadius: 6, overflow: "hidden", flexShrink: 0 }}>
                          <CardArt card={card} alt={item.title} useThumb />
                        </div>
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 800 }}>
                          {card ? getCardTitle(card, lang) : item.title}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700 }}>
                          {rarityLabel(item.rarity, lang)} · {item.count}×
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="q5-meta-box">
            <div className="q5-kicker" style={{ color: "var(--wax)", marginBottom: 6 }}>
              {t(lang, "Předáš ze sbírky", "You Give")} ({trade.recipient_request.length})
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {trade.recipient_request.length === 0 ? (
                <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{t(lang, "Bez protihodnoty (dar)", "Nothing (gift)")}</span>
              ) : (
                trade.recipient_request.map((item, i) => {
                  const card = findCard(item.card_id);
                  const owned =
                    collection[item.card_id] ||
                    (card ? collection[card.id] || (card.uuid ? collection[card.uuid] : 0) : 0) ||
                    0;
                  const enough = owned >= item.count;
                  return (
                    <div key={`${item.card_id}-${i}`} className="q5-trade-card-row">
                      {card && (
                        <div style={{ width: 34, height: 44, borderRadius: 6, overflow: "hidden", flexShrink: 0 }}>
                          <CardArt card={card} alt={item.title} useThumb />
                        </div>
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 800 }}>
                          {card ? getCardTitle(card, lang) : item.title}
                        </div>
                        <div style={{ fontSize: 11, color: enough ? "var(--ink-3)" : "var(--wax)", fontWeight: 700 }}>
                          {rarityLabel(item.rarity, lang)} · {item.count}× ({t(lang, `máš ${owned}×`, `own ${owned}×`)})
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {missingRequested && (
          <div className="q5-auth-error">
            {t(
              lang,
              "Nemáš dostatek kopií některé z požadovaných karet. Můžeš poslat protinabídku nebo návrh odmítnout.",
              "You don't have enough copies of one or more requested cards. Send a counter-offer or decline."
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
          <button
            type="button"
            disabled={busy}
            className="q5-btn q5-btn-ghost q5-btn-sm"
            onClick={() => handleAction(() => onDecline(trade))}
          >
            <X size={14} /> {t(lang, "Odmítnout", "Decline")}
          </button>
          <button
            type="button"
            disabled={busy}
            className="q5-btn q5-btn-lapis q5-btn-sm"
            onClick={() => onCounter(trade)}
          >
            <ArrowLeftRight size={14} /> {t(lang, "Protinabídka", "Counter-offer")}
          </button>
          <button
            type="button"
            disabled={busy || missingRequested}
            className="q5-btn q5-btn-emerald"
            onClick={() => handleAction(() => onAccept(trade))}
          >
            <Check size={15} /> {t(lang, "Přijmout směnu (+60 XP)", "Accept Trade (+60 XP)")}
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
