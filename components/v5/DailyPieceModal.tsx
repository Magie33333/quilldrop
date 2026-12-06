"use client";

import { Flame, Sparkles } from "lucide-react";
import type { IlluminationMosaicItem } from "@/app/data/illuminations";
import type { Language } from "@/app/data/translations";
import IlluminationMosaic4x4 from "./IlluminationMosaic4x4";
import ModalFrame from "./ModalFrame";
import { czPlural, t } from "./model";

export default function DailyPieceModal({
  lang = "cs",
  streak,
  puzzle,
  gallery,
  illuminations,
  onClose,
}: {
  lang?: Language;
  streak: number;
  puzzle: number;
  gallery: string[];
  illuminations?: IlluminationMosaicItem[];
  onClose: () => void;
}) {
  const isCycleComplete = puzzle === 0 || puzzle >= 16;

  return (
    <ModalFrame
      title={t(lang, "Denní zápis do skriptoria", "Daily Scriptorium Login")}
      subtitle={t(lang, "Za každé denní přihlášení se odkryje jeden čtverec iluminace.", "Each daily login uncovers one tile of the active illumination.")}
      maxWidth={480}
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

        <IlluminationMosaic4x4
          pieces={puzzle === 0 ? 16 : puzzle}
          streak={streak}
          gallery={gallery}
          illuminations={illuminations}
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
