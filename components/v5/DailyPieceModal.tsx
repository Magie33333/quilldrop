"use client";

import { AlertTriangle, Flame, Shield, Sparkles } from "lucide-react";
import { getIlluminationTitle, type IlluminationMosaicItem } from "@/app/data/illuminations";
import type { Language } from "@/app/data/translations";
import IlluminationMosaic4x4 from "./IlluminationMosaic4x4";
import ModalFrame from "./ModalFrame";
import { RewardStrip } from "./RewardPills";
import { czPlural, t, type DailyRolloverOutcome } from "./model";

export default function DailyPieceModal({
  lang = "cs",
  streak,
  puzzle,
  gallery,
  illuminations,
  rollover = null,
  onClose,
}: {
  lang?: Language;
  streak: number;
  puzzle: number;
  gallery: string[];
  illuminations?: IlluminationMosaicItem[];
  rollover?: DailyRolloverOutcome | null;
  onClose: () => void;
}) {
  const completedIllum = rollover?.completedIllumination || null;
  const isCycleComplete = Boolean(completedIllum) || puzzle === 0 || puzzle >= 16;
  const wasBroken = rollover?.kind === "broken" && (rollover.previousPuzzle > 1 || rollover.previousStreak > 1);
  const wasShielded = rollover?.kind === "shielded";
  const displayPieces = completedIllum ? 16 : puzzle === 0 ? 16 : puzzle;

  return (
    <ModalFrame
      title={t(lang, "Denní zápis do skriptoria", "Daily Scriptorium Login")}
      subtitle={t(
        lang,
        "Za každé denní přihlášení se odkryje jeden čtverec iluminace.",
        "Each daily login uncovers one tile of the active illumination."
      )}
      maxWidth={490}
      onClose={onClose}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <span className="q5-pill streak">
            <Flame size={14} fill="currentColor" />{" "}
            {t(lang, `Série: ${streak} ${czPlural(streak, "den", "dny", "dní")}`, `Streak: ${streak} ${streak === 1 ? "day" : "days"}`)}
          </span>
          {isCycleComplete && (
            <span className="q5-pill emerald">
              <Sparkles size={13} /> {t(lang, "Iluminace dokončena!", "Illumination Complete!")}
            </span>
          )}
        </div>

        {wasBroken && rollover && (
          <div className="q5-rollover-banner is-broken">
            <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>
                {t(
                  lang,
                  `Série přerušena (${rollover.missedDays} ${czPlural(rollover.missedDays, "vynechaný den", "vynechané dny", "vynechaných dní")})`,
                  `Streak broken (${rollover.missedDays} missed ${rollover.missedDays === 1 ? "day" : "days"})`
                )}
              </strong>
              <p>
                {t(
                  lang,
                  `Nedokončená iluminace (${rollover.previousPuzzle}/16) byla vynulována. Dnes začínáš novou řadu na 1/16 — již dokončená díla v Galerii ti zůstávají.`,
                  `Your unfinished illumination (${rollover.previousPuzzle}/16) was reset. Today opens tile 1/16 anew—completed artworks in your Gallery remain safe.`
                )}
              </p>
            </div>
          </div>
        )}

        {wasShielded && rollover && (
          <div className="q5-rollover-banner is-shielded">
            <Shield size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>
                {t(lang, "Ochrana série zachránila tvoji iluminaci!", "Streak Shield protected your illumination!")}
              </strong>
              <p>
                {t(
                  lang,
                  `Spotřebována ochrana (${rollover.shieldsUsed}×) za vynechaný den — postup 4×4 pokračuje dál.`,
                  `Used ${rollover.shieldsUsed}× shield for the missed day—your 4×4 progress continues uninterrupted.`
                )}
              </p>
            </div>
          </div>
        )}

        {completedIllum && (
          <div className="q5-rollover-banner is-complete">
            <Sparkles size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>
                {t(lang, "Mistrovské dílo dokončeno:", "Masterwork completed:")}{" "}
                {getIlluminationTitle(completedIllum, lang)}
              </strong>
              <p>
                {t(
                  lang,
                  "Uloženo do Galerie — nová odměna připsána na účet:",
                  "Added to Gallery — reward credited to your account:"
                )}
              </p>
              <div style={{ marginTop: 6 }}>
                <RewardStrip xp={completedIllum.rewardXp || 200} pack={completedIllum.rewardPack} size="sm" lang={lang} />
              </div>
            </div>
          </div>
        )}

        <IlluminationMosaic4x4
          pieces={displayPieces}
          streak={streak}
          gallery={gallery}
          illuminations={illuminations}
          forcedIllumination={completedIllum}
          lang={lang}
          embedded
        />

        <button type="button" className="q5-btn q5-btn-emerald" onClick={onClose}>
          {t(lang, "Pokračovat do hry", "Continue to Game")}
        </button>
      </div>
    </ModalFrame>
  );
}
