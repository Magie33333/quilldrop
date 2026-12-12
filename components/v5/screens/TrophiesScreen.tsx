"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { CheckCircle2, Lock, Sparkles, Trophy } from "lucide-react";
import type { Language } from "@/app/data/translations";
import {
  DEFAULT_TROPHIES,
  DEFAULT_TROPHY_CATEGORIES,
  getTrophyProgress,
  TROPHY_DIFFICULTY_META,
  type TrophyCategoryItem,
  type TrophyItem,
} from "@/app/data/trophies";
import { RewardBadge } from "../RewardPills";
import { t, type Card, type V5State } from "../model";

type TrophyStatusFilter = "all" | "unlocked" | "in_progress" | "secret";

export default function TrophiesScreen({
  state,
  cards,
  trophiesCatalog = DEFAULT_TROPHIES,
  trophyCategories = DEFAULT_TROPHY_CATEGORIES,
  embedded = false,
}: {
  state: V5State;
  cards: Card[];
  trophiesCatalog?: TrophyItem[];
  trophyCategories?: TrophyCategoryItem[];
  embedded?: boolean;
}) {
  const lang: Language = state.lang;
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<TrophyStatusFilter>("all");

  const unlockedSet = useMemo(() => new Set(state.trophies || []), [state.trophies]);

  const catImageById = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of trophyCategories) {
      if (c.image_url) map.set(c.id, c.image_url);
    }
    return map;
  }, [trophyCategories]);

  const summary = useMemo(() => {
    let unlockedCount = 0;
    let earnedXp = 0;
    let earnedCoins = 0;
    let secretTotal = 0;
    let secretUnlocked = 0;

    for (const tr of trophiesCatalog) {
      const done = unlockedSet.has(tr.id);
      if (tr.secret) {
        secretTotal += 1;
        if (done) secretUnlocked += 1;
      }
      if (done) {
        unlockedCount += 1;
        earnedXp += tr.xp || 0;
        earnedCoins += tr.coins || 0;
      }
    }

    const total = Math.max(1, trophiesCatalog.length);
    const percent = Math.round((unlockedCount / total) * 100);
    return {
      unlockedCount,
      total: trophiesCatalog.length,
      percent,
      earnedXp,
      earnedCoins,
      secretTotal,
      secretUnlocked,
    };
  }, [trophiesCatalog, unlockedSet]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, { unlocked: number; total: number }>();
    for (const cat of trophyCategories) {
      map.set(cat.id, { unlocked: 0, total: 0 });
    }
    for (const tr of trophiesCatalog) {
      const cur = map.get(tr.category) || { unlocked: 0, total: 0 };
      cur.total += 1;
      if (unlockedSet.has(tr.id)) cur.unlocked += 1;
      map.set(tr.category, cur);
    }
    return map;
  }, [trophyCategories, trophiesCatalog, unlockedSet]);

  const enriched = useMemo(() => {
    return trophiesCatalog.map((tr) => {
      const unlocked = unlockedSet.has(tr.id);
      const progress = getTrophyProgress(tr, state, cards);
      return { tr, unlocked, progress };
    });
  }, [trophiesCatalog, unlockedSet, state, cards]);

  const filtered = useMemo(() => {
    const list = enriched.filter(({ tr, unlocked }) => {
      if (categoryFilter !== "all" && tr.category !== categoryFilter) return false;
      if (statusFilter === "unlocked" && !unlocked) return false;
      if (statusFilter === "in_progress" && unlocked) return false;
      if (statusFilter === "secret" && !tr.secret) return false;
      return true;
    });

    if (statusFilter === "in_progress") {
      return [...list].sort((a, b) => {
        if (a.tr.secret !== b.tr.secret) return a.tr.secret ? 1 : -1;
        return b.progress.percent - a.progress.percent;
      });
    }

    return [...list].sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      if (!a.unlocked && !b.unlocked && a.tr.secret !== b.tr.secret) {
        return a.tr.secret ? 1 : -1;
      }
      return b.progress.percent - a.progress.percent;
    });
  }, [enriched, categoryFilter, statusFilter]);

  const activeCategory = trophyCategories.find((c) => c.id === categoryFilter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* HLAVNÍ PŘEHLED ÚSPĚCHŮ */}
      {!embedded && (
        <section className="q5-card-surface q5-trophies-hero">
          <div className="q5-trophies-hero-emblem">
            <img src="/v5/hud-trophy.jpg" alt={t(lang, "Síň úspěchů", "Hall of Achievements")} />
          </div>

          <div style={{ flex: 1, minWidth: 220, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <div>
                <span className="q5-kicker" style={{ color: "var(--gold-dark)" }}>
                  <Trophy size={12} /> {t(lang, "Kronika zásluh skriptoria", "Scriptorium Chronicle of Feats")}
                </span>
                <h1 className="q5-h1" style={{ marginTop: 2 }}>
                  {t(lang, "Úspěchy a trofeje", "Achievements & Trophies")}
                </h1>
              </div>

              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="q5-pill emerald">
                  {summary.unlockedCount} / {summary.total} ({summary.percent}%)
                </span>
                {summary.earnedXp > 0 && (
                  <RewardBadge kind="xp" amount={summary.earnedXp} size="xs" lang={lang} />
                )}
                {summary.earnedCoins > 0 && (
                  <RewardBadge kind="coins" amount={summary.earnedCoins} size="xs" lang={lang} />
                )}
              </div>
            </div>

            <div className="q5-progress-track">
              <div className="q5-progress-fill gold" style={{ width: `${Math.max(4, summary.percent)}%` }} />
            </div>

            <p style={{ margin: 0, fontSize: 13, color: "var(--ink-2)", lineHeight: 1.45 }}>
              {t(
                lang,
                `Odemkni úspěchy za sbírání kolofonů, paleografické výzvy, denní sérii i skryté písařské šprýmy. Tajné úspěchy: ${summary.secretUnlocked}/${summary.secretTotal}.`,
                `Earn achievements for collecting colophons, mastering challenges, maintaining streaks, and finding hidden quirks. Secret feats: ${summary.secretUnlocked}/${summary.secretTotal}.`
              )}
            </p>
          </div>
        </section>
      )}

      {/* KATEGORIE S VLASTNÍMI ILUMINOVANÝMI MEDAILONKY */}
      <section className="q5-trophy-cats-grid" aria-label={t(lang, "Kategorie úspěchů", "Achievement categories")}>
        <button
          type="button"
          className={`q5-trophy-cat-card ${categoryFilter === "all" ? "active" : ""}`}
          onClick={() => setCategoryFilter("all")}
        >
          <div className="q5-trophy-cat-medallion">
            <img src="/v5/hud-trophy.jpg" alt="" />
          </div>
          <div className="q5-trophy-cat-meta">
            <strong>{t(lang, "Všechny kategorie", "All Categories")}</strong>
            <span>{summary.unlockedCount}/{summary.total}</span>
          </div>
        </button>

        {trophyCategories.map((cat) => {
          const counts = categoryCounts.get(cat.id) || { unlocked: 0, total: 0 };
          if (counts.total === 0) return null;
          return (
            <button
              key={cat.id}
              type="button"
              className={`q5-trophy-cat-card ${categoryFilter === cat.id ? "active" : ""}`}
              onClick={() => setCategoryFilter(categoryFilter === cat.id ? "all" : cat.id)}
            >
              <div className="q5-trophy-cat-medallion">
                {cat.image_url ? (
                  <img src={cat.image_url} alt="" />
                ) : (
                  <span style={{ fontSize: 20 }}>{cat.icon}</span>
                )}
              </div>
              <div className="q5-trophy-cat-meta">
                <strong>{lang === "en" ? cat.label_en : cat.label_cs}</strong>
                <span>{counts.unlocked}/{counts.total}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* FILTR STAVU A POPISEK KATEGORIE */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <div className="q5-chip-wrap">
          {(
            [
              ["all", t(lang, "Vše", "All")],
              ["in_progress", t(lang, "Rozpracované", "In Progress")],
              ["unlocked", `${t(lang, "Odemčené", "Unlocked")} (${summary.unlockedCount})`],
              ["secret", `🗝️ ${t(lang, "Tajné", "Secret")} (${summary.secretTotal})`],
            ] as [TrophyStatusFilter, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`q5-chip ${statusFilter === id ? "active" : ""}`}
              onClick={() => setStatusFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {activeCategory && (
          <span style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 700 }}>
            {lang === "en" ? activeCategory.description_en : activeCategory.description_cs}
          </span>
        )}
      </div>

      {/* MŘÍŽKA ÚSPĚCHŮ */}
      {filtered.length === 0 ? (
        <div className="q5-card-surface" style={{ textAlign: "center", padding: "30px 18px" }}>
          <p style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--ink-2)" }}>
            {t(lang, "Tomuto filtru zatím neodpovídají žádné úspěchy.", "No achievements match this filter yet.")}
          </p>
        </div>
      ) : (
        <div className="q5-trophies-grid">
          {filtered.map(({ tr, unlocked, progress }) => {
            const meta = TROPHY_DIFFICULTY_META[tr.difficulty];
            const isMaskedSecret = Boolean(tr.secret && !unlocked);
            const medallionSrc = tr.image_url || catImageById.get(tr.category);
            const earnedIso = state.trophyTimestamps?.[tr.id];

            return (
              <div
                key={tr.id}
                className={`q5-card-surface q5-trophy-card ${unlocked ? "is-unlocked" : "is-locked"} ${isMaskedSecret ? "is-secret-locked" : ""}`}
              >
                <div className={`q5-trophy-medallion ${unlocked ? "is-unlocked" : ""}`}>
                  {isMaskedSecret ? (
                    <span className="q5-trophy-secret-lock" aria-hidden="true">
                      <Lock size={19} />
                    </span>
                  ) : medallionSrc ? (
                    <img src={medallionSrc} alt="" />
                  ) : (
                    <span style={{ fontSize: 22 }}>{tr.initial}</span>
                  )}
                  <span className="q5-trophy-corner-emoji" aria-hidden="true">
                    {isMaskedSecret ? "?" : tr.initial}
                  </span>
                </div>

                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                    <div style={{ minWidth: 0 }}>
                      <h3 className="q5-h2" style={{ fontSize: 15.5, display: "flex", alignItems: "center", gap: 6 }}>
                        {isMaskedSecret ? t(lang, "Tajný úspěch ???", "Secret Feat ???") : (lang === "en" ? tr.title_en : tr.title)}
                        {unlocked && <CheckCircle2 size={15} color="#236B42" style={{ flexShrink: 0 }} />}
                      </h3>
                      <span
                        className="q5-trophy-diff-tag"
                        style={{ color: meta.color, background: meta.bg, borderColor: meta.border }}
                      >
                        {lang === "en" ? meta.label_en : meta.label_cs}
                        {tr.secret && (unlocked || isMaskedSecret) ? ` · ${t(lang, "Tajný", "Secret")}` : ""}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
                      <RewardBadge kind="xp" amount={tr.xp} size="xs" lang={lang} />
                      {tr.coins ? <RewardBadge kind="coins" amount={tr.coins} size="xs" lang={lang} /> : null}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 13, color: "var(--ink-2)", lineHeight: 1.44 }}>
                    {isMaskedSecret
                      ? t(
                          lang,
                          "Skrytá výzva skriptoria — její podmínku odhalíš při objevování hry.",
                          "Hidden scriptorium feat — its condition reveals itself as you explore."
                        )
                      : (lang === "en" ? tr.text_en : tr.text)}
                  </p>

                  {!isMaskedSecret && (
                    <div className="q5-trophy-progress-row">
                      <div className="q5-trophy-progress-track">
                        <div
                          className={`q5-trophy-progress-fill ${unlocked ? "is-done" : ""}`}
                          style={{ width: `${Math.max(unlocked ? 100 : progress.percent > 0 ? 4 : 0, progress.percent)}%` }}
                        />
                      </div>
                      <span className="q5-trophy-progress-label">
                        {unlocked
                          ? earnedIso
                            ? `✓ ${new Date(earnedIso).toLocaleDateString(lang === "en" ? "en-US" : "cs-CZ")}`
                            : `✓ ${t(lang, "Splněno", "Unlocked")}`
                          : progress.target > 1
                            ? `${progress.current} / ${progress.target}`
                            : `${progress.percent}%`}
                      </span>
                    </div>
                  )}

                  {isMaskedSecret && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "var(--ink-3)", fontWeight: 700 }}>
                      <Sparkles size={12} /> {t(lang, "Odemkne se automaticky po splnění tajné akce", "Unlocks automatically upon discovering the secret")}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
