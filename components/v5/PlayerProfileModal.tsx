"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { ArrowLeftRight, Award, Edit3, Flame, Gift, Grid3X3, LibraryBig } from "lucide-react";
import type { Language } from "@/app/data/translations";
import type { TrophyItem } from "@/app/data/trophies";
import { getLevelProgress, getTitleForLevel } from "@/app/levels";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import { fetchPlayerCards } from "./liveBackend";
import { czPlural, getCleanCardTranslation, resolveAvatarSrc, t, type Card, type LiveProfile } from "./model";

export default function PlayerProfileModal({
  player,
  isSelf,
  cards,
  trophiesCatalog,
  canSocialAct,
  lang = "cs",
  onProposeTrade,
  onSendGift,
  onEditOwnProfile,
  onClose,
}: {
  player: LiveProfile;
  isSelf: boolean;
  cards: Card[];
  trophiesCatalog: TrophyItem[];
  canSocialAct: boolean;
  lang?: Language;
  onProposeTrade: () => void;
  onSendGift: () => void;
  onEditOwnProfile?: () => void;
  onClose: () => void;
}) {
  const [playerCards, setPlayerCards] = useState<{ card_id: string; count: number }[] | null>(null);

  useEffect(() => {
    let active = true;
    fetchPlayerCards(player.id).then((rows) => {
      if (active) setPlayerCards(rows);
    });
    return () => {
      active = false;
    };
  }, [player.id]);

  const lvl = getLevelProgress(player.xp);
  const rankTitle = getTitleForLevel(lvl.level, lang, player.role);
  const uniqueOwned = playerCards ? playerCards.filter((r) => r.count > 0).length : 0;
  const totalCopies = playerCards ? playerCards.reduce((sum, r) => sum + (r.count || 0), 0) : 0;
  const earnedTrophies = trophiesCatalog.filter((tr) => (player.trophies || []).includes(tr.id));
  const mottoCard = player.motto_card_id
    ? cards.find((c) => String(c.id) === String(player.motto_card_id) || c.uuid === player.motto_card_id)
    : null;

  return (
    <ModalFrame
      title={player.display_name || player.username}
      subtitle={`@${player.username} · ${rankTitle}`}
      maxWidth={620}
      onClose={onClose}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div className="q5-profile-avatar-wrap" style={{ width: 68, height: 68 }}>
            <img src={resolveAvatarSrc(player.avatar_id)} alt={player.display_name} />
          </div>

          <div style={{ flex: 1, minWidth: 200 }}>
            <span className="q5-kicker" style={{ color: "var(--gold-dark)" }}>
              <Award size={12} /> {t(lang, `Úroveň ${lvl.level} · ${player.xp} XP`, `Level ${lvl.level} · ${player.xp} XP`)}
            </span>
            <div className="q5-progress-track" style={{ marginTop: 6 }}>
              <div className="q5-progress-fill gold" style={{ width: `${Math.max(5, lvl.percent)}%` }} />
            </div>
            {player.created_at && (
              <div style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600, marginTop: 5 }}>
                {t(lang, "Člen cechu od:", "Member since:")}{" "}
                {new Date(player.created_at).toLocaleDateString(lang === "en" ? "en-US" : "cs-CZ")}
              </div>
            )}
          </div>
        </div>

        <div className="q5-player-modal-stats">
          <div className="q5-meta-box">
            <span className="q5-kicker"><LibraryBig size={11} /> {t(lang, "Sbírka", "Collection")}</span>
            <strong>{playerCards === null ? "…" : `${uniqueOwned} (${totalCopies}×)`}</strong>
          </div>
          <div className="q5-meta-box">
            <span className="q5-kicker"><Flame size={11} /> {t(lang, "Série", "Streak")}</span>
            <strong>{player.streak} {czPlural(player.streak, "den", "dny", "dní")}</strong>
          </div>
          <div className="q5-meta-box">
            <span className="q5-kicker"><Grid3X3 size={11} /> {t(lang, "Mozaika", "Mosaic")}</span>
            <strong>{player.puzzle_progress}/16</strong>
          </div>
          <div className="q5-meta-box">
            <span className="q5-kicker">🪙 {t(lang, "Zlaťáky", "Coins")}</span>
            <strong>{player.coins}</strong>
          </div>
        </div>

        {mottoCard && (
          <div className="q5-meta-box" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 58, height: 74, borderRadius: 10, overflow: "hidden", flexShrink: 0, border: "1.5px solid var(--border-strong)" }}>
              <CardArt card={mottoCard} alt={mottoCard.title} useThumb />
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="q5-kicker">{t(lang, "Vybrané heslo písaře", "Scribe's Motto")}</div>
              <p className="q5-latin" style={{ margin: "3px 0 0", fontSize: 14, fontStyle: "italic", color: "var(--ink-1)" }}>
                „{mottoCard.quote}“
              </p>
              {getCleanCardTranslation(mottoCard, lang) && (
                <p style={{ margin: "3px 0 0", fontSize: 12, color: "var(--ink-2)" }}>
                  {getCleanCardTranslation(mottoCard, lang)}
                </p>
              )}
            </div>
          </div>
        )}

        <div>
          <div className="q5-kicker" style={{ marginBottom: 6 }}>
            {t(lang, `Získané trofeje (${earnedTrophies.length})`, `Earned Trophies (${earnedTrophies.length})`)}
          </div>
          {earnedTrophies.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13, color: "var(--ink-3)" }}>
              {t(lang, "Zatím bez odemčených trofejí.", "No trophies unlocked yet.")}
            </p>
          ) : (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {earnedTrophies.map((tr) => (
                <span key={tr.id} className="q5-pill gold" style={{ fontSize: 11.5 }}>
                  {tr.initial} · {lang === "en" ? tr.title_en : tr.title}
                </span>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end", paddingTop: 4 }}>
          {isSelf ? (
            onEditOwnProfile && (
              <button
                type="button"
                className="q5-btn q5-btn-lapis"
                onClick={() => {
                  onClose();
                  onEditOwnProfile();
                }}
              >
                <Edit3 size={15} /> {t(lang, "Upravit jméno a @přezdívku", "Edit Name & Handle")}
              </button>
            )
          ) : (
            canSocialAct && (
              <>
                <button type="button" className="q5-btn q5-btn-lapis" onClick={onProposeTrade}>
                  <ArrowLeftRight size={15} /> {t(lang, "Navrhnout směnu", "Propose Trade")}
                </button>
                <button type="button" className="q5-btn q5-btn-gold" onClick={onSendGift}>
                  <Gift size={15} /> {t(lang, "Poslat dar", "Send Gift")}
                </button>
              </>
            )
          )}
        </div>
      </div>
    </ModalFrame>
  );
}
