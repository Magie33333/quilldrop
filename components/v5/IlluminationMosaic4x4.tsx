"use client";
/* eslint-disable @next/next/no-img-element */

import {
  DEFAULT_ILLUMINATIONS,
  getActiveIllumination,
  getIlluminationCentury,
  getIlluminationOrigin,
  getIlluminationTitle,
  type IlluminationMosaicItem,
} from "@/app/data/illuminations";
import type { Language } from "@/app/data/translations";
import { t } from "./model";
import { RewardStrip } from "./RewardPills";

export default function IlluminationMosaic4x4({
  pieces,
  streak,
  gallery = [],
  illuminations = DEFAULT_ILLUMINATIONS,
  forcedIllumination = null,
  lang = "cs",
  embedded = false,
  compact = false,
  onOpenGallery,
}: {
  pieces: number;
  streak: number;
  gallery?: string[];
  illuminations?: IlluminationMosaicItem[];
  forcedIllumination?: IlluminationMosaicItem | null;
  lang?: Language;
  embedded?: boolean;
  compact?: boolean;
  onOpenGallery?: () => void;
}) {
  const catalog = illuminations.length > 0 ? illuminations : DEFAULT_ILLUMINATIONS;
  const illum = forcedIllumination || getActiveIllumination(streak, catalog, gallery);
  const title = getIlluminationTitle(illum, lang);
  const origin = getIlluminationOrigin(illum, lang);
  const century = getIlluminationCentury(illum, lang);
  const revealed = Math.max(0, Math.min(16, pieces));
  const pct = Math.round((revealed / 16) * 100);

  const content = (
    <>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--plum)" }}>
            {compact
              ? t(lang, `4×4 Iluminace · Cyklus ${illum.cycle}/12`, `4×4 Illumination · Cycle ${illum.cycle}/12`)
              : t(lang, `Iluminace 4×4 · Cyklus ${illum.cycle}/12`, `4×4 Illumination · Cycle ${illum.cycle}/12`)}
          </span>
          <h3 className="q5-h2" style={{ marginTop: 2, fontSize: compact ? 15.5 : 16.5 }}>{title}</h3>
          {!compact && (
            <div style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
              {origin} · {century}
            </div>
          )}
        </div>
        <span className="q5-pill gold" style={{ padding: "4px 9px", fontSize: 12, flexShrink: 0 }}>{revealed}/16</span>
      </div>

      {/* Striktně čtvercová 4×4 mozaika (aspect-ratio: 1 / 1) */}
      <div
        className={`q5-mosaic-frame ${compact ? "is-compact" : ""}`}
        aria-label={t(lang, `Mozaika 4×4: ${revealed} ze 16 dílků`, `4×4 mosaic: ${revealed} of 16 pieces`)}
      >
        <img src={illum.source} alt={title} className="q5-mosaic-img" />
        <div className="q5-mosaic-grid">
          {Array.from({ length: 16 }).map((_, i) => {
            const isRevealed = i < revealed;
            const isJustRevealed = i === revealed - 1;
            const isNext = i === revealed;
            return (
              <div
                key={i}
                className={`q5-mosaic-tile ${isRevealed ? "is-revealed" : isNext ? "is-next" : "is-locked"} ${isJustRevealed ? "is-fresh" : ""}`}
              >
                {!isRevealed && <span>{i + 1}</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="q5-progress-track">
        <div className="q5-progress-fill plum" style={{ width: `${pct}%` }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-3)" }}>
            16/16:
          </span>
          <RewardStrip xp={illum.rewardXp || 200} pack={illum.rewardPack} size="xs" lang={lang} />
        </div>
        {onOpenGallery && (
          <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onOpenGallery}>
            {t(lang, "Galerie", "Gallery")}
          </button>
        )}
      </div>

      <span style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 600 }}>
        {t(
          lang,
          "1 dílek denně · vynechání dne bez ochrany mozaiku smaže",
          "1 tile daily · missing a day without shield resets mosaic"
        )}
      </span>
    </>
  );

  if (embedded) {
    return <div className="q5-mosaic-card q5-mosaic-embedded">{content}</div>;
  }

  return <section className="q5-card-surface q5-mosaic-card">{content}</section>;
}
