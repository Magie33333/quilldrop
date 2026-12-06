"use client";

import { useMemo, useState } from "react";
import { Gift, Send } from "lucide-react";
import { getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import { rarityLabel, t, type Card, type LiveProfile } from "./model";

export default function GiftModal({
  recipient,
  cards,
  collection,
  lang = "cs",
  onSubmit,
  onClose,
}: {
  recipient: LiveProfile;
  cards: Card[];
  collection: Record<string | number, number>;
  lang?: Language;
  onSubmit: (card: Card, message: string) => Promise<void>;
  onClose: () => void;
}) {
  const duplicateCards = useMemo(
    () => cards.filter((c) => (collection[c.id] || (c.uuid ? collection[c.uuid] : 0) || 0) > 1),
    [cards, collection]
  );

  const [selectedId, setSelectedId] = useState<string>(() =>
    duplicateCards[0] ? String(duplicateCards[0].id) : ""
  );
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const selectedCard = duplicateCards.find((c) => String(c.id) === selectedId) || duplicateCards[0] || null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard) return;
    setSending(true);
    try {
      await onSubmit(selectedCard, message);
    } finally {
      setSending(false);
    }
  };

  return (
    <ModalFrame
      title={t(lang, `Poslat dar písaři: ${recipient.display_name}`, `Send Gift to ${recipient.display_name}`)}
      subtitle={`@${recipient.username}`}
      maxWidth={540}
      onClose={onClose}
    >
      {duplicateCards.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, textAlign: "center", padding: "10px 4px" }}>
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-2)" }}>
            {t(
              lang,
              "Darovat můžeš jen duplicitní karty (když vlastníš 2 a více kopií téže karty).",
              "You can only gift duplicate cards (2+ copies owned)."
            )}
          </p>
          <button type="button" className="q5-btn q5-btn-ghost" onClick={onClose}>
            {t(lang, "Zavřít", "Close")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="q5-trade-grid">
            {duplicateCards.map((c) => {
              const cnt = collection[c.id] || (c.uuid ? collection[c.uuid] : 0) || 0;
              const isSelected = selectedCard && String(selectedCard.id) === String(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`q5-trade-card-row ${isSelected ? "is-selected" : ""}`}
                  style={{ cursor: "pointer", textAlign: "left" }}
                  onClick={() => setSelectedId(String(c.id))}
                >
                  <div style={{ width: 38, height: 50, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                    <CardArt card={c} alt={getCardTitle(c, lang)} useThumb />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {getCardTitle(c, lang)}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700 }}>
                      {rarityLabel(c.rarity, lang)} · {cnt}×
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="q5-kicker">{t(lang, "Vzkaz k daru (volitelné)", "Gift note (optional)")}</span>
            <input
              type="text"
              className="q5-input"
              maxLength={140}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(lang, "Dar z našeho skriptoria!", "A gift from our scriptorium!")}
            />
          </label>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onClose}>
              {t(lang, "Zrušit", "Cancel")}
            </button>
            <button type="submit" disabled={sending || !selectedCard} className="q5-btn q5-btn-gold">
              <Gift size={14} /> <Send size={13} /> {t(lang, "Poslat dar (+30 XP)", "Send Gift (+30 XP)")}
            </button>
          </div>
        </form>
      )}
    </ModalFrame>
  );
}
