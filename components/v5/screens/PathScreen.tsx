"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Check, ChevronDown, Dumbbell, Eye, Flame, Gift, KeyRound, PackageOpen, RefreshCw, Shield, Sparkles, Store, Trophy } from "lucide-react";
import { DEFAULT_CURIOS, getCurioCategory, getCurioSource, getCurioText, getCurioTitle, type Curio } from "@/app/data/curios";
import type { IlluminationMosaicItem } from "@/app/data/illuminations";
import type { Language } from "@/app/data/translations";
import { DEFAULT_TROPHIES, getTrophyProgress, type TrophyItem } from "@/app/data/trophies";
import type { PackQuality } from "@/app/levels";
import BundleArt from "../BundleArt";
import IlluminationMosaic4x4 from "../IlluminationMosaic4x4";
import { RewardBadge, RewardStrip } from "../RewardPills";
import { czPlural, MAX_DAILY_FREE_PACKS, MAX_DAILY_GAMES, PACK_META, t, type Card, type GameKind, type V5State } from "../model";

const TIERS: PackQuality[] = ["standard", "refined", "masterwork"];

export default function PathScreen({
  state,
  cards = [],
  trophiesCatalog = DEFAULT_TROPHIES,
  unlockedTrophiesCount,
  curio,
  illuminations,
  totalCuriosCount = DEFAULT_CURIOS.length,
  onOpenPack,
  onGoToPacks,
  onPlayQuest,
  onClaimDailyChest,
  onNextCurio,
  onStartCurioQuiz,
  curioQuizDoneToday = false,
  curioQuizWonToday = false,
  onGoToGallery,
  onGoToTrophies,
}: {
  state: V5State;
  cards?: Card[];
  trophiesCatalog?: TrophyItem[];
  unlockedTrophiesCount?: number;
  curio: Curio;
  illuminations?: IlluminationMosaicItem[];
  totalCuriosCount?: number;
  onOpenPack: (quality: PackQuality, source: "daily" | "bonus") => void;
  onGoToPacks: () => void;
  onPlayQuest: (kind: GameKind, practice?: boolean) => void;
  onClaimDailyChest: () => void;
  onNextCurio: () => void;
  onStartCurioQuiz: () => void;
  curioQuizDoneToday?: boolean;
  curioQuizWonToday?: boolean;
  onGoToGallery: () => void;
  onGoToTrophies?: () => void;
}) {
  const lang: Language = state.lang;
  const [curioExpanded, setCurioExpanded] = useState(false);

  const bonusCounts: Record<PackQuality, number> = {
    standard: state.bonusPacks.filter((p) => p === "standard").length,
    refined: state.bonusPacks.filter((p) => p === "refined").length,
    masterwork: state.bonusPacks.filter((p) => p === "masterwork").length,
  };
  const countForTier = (tier: PackQuality) =>
    tier === "standard" ? state.dailyPacksLeft + bonusCounts.standard : bonusCounts[tier];

  const [selectedTier, setSelectedTier] = useState<PackQuality>(() => {
    if (state.dailyPacksLeft > 0) return "standard";
    if (bonusCounts.masterwork > 0) return "masterwork";
    if (bonusCounts.refined > 0) return "refined";
    return "standard";
  });

  const effectiveTier: PackQuality =
    countForTier(selectedTier) > 0
      ? selectedTier
      : TIERS.find((tier) => countForTier(tier) > 0) ?? selectedTier;

  const effectiveCount = countForTier(effectiveTier);
  const effectiveSource: "daily" | "bonus" =
    effectiveTier === "standard" && state.dailyPacksLeft > 0 ? "daily" : "bonus";
  const effectiveMeta = PACK_META[effectiveTier];

  const goals = [
    { done: state.dailyGoals.openedPack, label: t(lang, "Otevři balíček", "Open bundle") },
    { done: state.dailyGoals.playedQuest, label: t(lang, "Splň výzvu", "Finish challenge") },
    { done: state.dailyGoals.inspectedCard, label: t(lang, "Prohlédni kartu", "Inspect card") },
  ];
  const goalsDoneCount = goals.filter((g) => g.done).length;
  const canClaimChest = goalsDoneCount === 3 && !state.dailyGoals.claimedDailyChest;

  const unlockedSet = new Set(state.trophies || []);
  const nextTrophies = trophiesCatalog
    .filter((tr) => !tr.secret && !unlockedSet.has(tr.id))
    .map((tr) => ({ tr, progress: getTrophyProgress(tr, state, cards) }))
    .sort((a, b) => b.progress.percent - a.progress.percent)
    .slice(0, 2);

  const activities: {
    kind: GameKind;
    tone: "gold" | "lapis" | "plum";
    icon: typeof Sparkles;
    title: string;
    diff: string;
    shortDesc: string;
    rewardPack: PackQuality;
    rewardXp: number;
    rewardCoins: number;
  }[] = [
    {
      kind: "mood",
      tone: "gold",
      icon: Sparkles,
      title: t(lang, "Nálada písaře", "Scribe's Mood"),
      diff: t(lang, "Snadná", "Easy"),
      shortDesc: t(lang, "Urči tón kolofonu", "Identify colophon tone"),
      rewardPack: "standard",
      rewardXp: 45,
      rewardCoins: 25,
    },
    {
      kind: "cipher",
      tone: "lapis",
      icon: KeyRound,
      title: t(lang, "Šifry a písmo", "Ciphers & Scripts"),
      diff: t(lang, "Pokročilá", "Medium"),
      shortDesc: t(lang, "Šifry a původ písma", "Ciphers & script origin"),
      rewardPack: "refined",
      rewardXp: 70,
      rewardCoins: 35,
    },
    {
      kind: "paleo",
      tone: "plum",
      icon: Eye,
      title: t(lang, "Paleografická lupa", "Paleographic Loupe"),
      diff: t(lang, "Expertní", "Hard"),
      shortDesc: t(lang, "Přepis pod 10× lupou", "10× loupe transcription"),
      rewardPack: "masterwork",
      rewardXp: 110,
      rewardCoins: 50,
    },
  ];

  return (
    <div className="q5-home-layout">
      {/* HLAVNÍ HERNÍ SLOUPEC */}
      <div className="q5-home-main">
        {/* ZÓNA 1: PŘEHLEDNÝ STŮL S BALÍČKEM */}
        <section className="q5-desk-hero">
          <div className="q5-desk-head">
            <h1 className="q5-h1" style={{ fontSize: 21 }}>
              {t(lang, "Tvůj stůl", "Your Desk")}
            </h1>
            <span className={`q5-pill ${state.dailyPacksLeft > 0 ? "emerald" : ""}`}>
              {t(
                lang,
                `Zdarma dnes ${state.dailyPacksLeft}/${MAX_DAILY_FREE_PACKS}`,
                `Free today ${state.dailyPacksLeft}/${MAX_DAILY_FREE_PACKS}`
              )}
            </span>
          </div>

          <div className="q5-desk-segmented" role="tablist" aria-label={t(lang, "Druhy balíčků", "Bundle tiers")}>
            {TIERS.map((tier) => {
              const meta = PACK_META[tier];
              const count = countForTier(tier);
              const isSelected = effectiveTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`q5-seg-btn ${isSelected ? "active" : ""}`}
                  onClick={() => setSelectedTier(tier)}
                >
                  <span>{lang === "en" ? meta.labelEn : meta.labelCs}</span>
                  <span className={`q5-seg-count ${count > 0 ? "has-stock" : ""}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="q5-desk-body">
            <motion.button
              type="button"
              className="q5-desk-pedestal"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              onClick={() => {
                if (effectiveCount > 0) {
                  onOpenPack(effectiveTier, effectiveSource);
                } else {
                  onGoToPacks();
                }
              }}
              aria-label={lang === "en" ? effectiveMeta.labelEn : effectiveMeta.labelCs}
            >
              <BundleArt quality={effectiveTier} size="md" lang={lang} />
            </motion.button>

            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                  <h2 className="q5-h2" style={{ fontSize: 21 }}>
                    {lang === "en" ? effectiveMeta.labelEn : effectiveMeta.labelCs}
                  </h2>
                  <span className="q5-latin" style={{ fontSize: 13, fontStyle: "italic", color: effectiveMeta.accent, fontWeight: 700 }}>
                    {effectiveMeta.latinName}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap", marginTop: 6, fontSize: 12.5, color: "var(--ink-2)", fontWeight: 600 }}>
                  <span>{lang === "en" ? effectiveMeta.guaranteeEn : effectiveMeta.guaranteeCs}</span>
                  <span>·</span>
                  <RewardBadge kind="xp" amount={25} size="xs" lang={lang} />
                </div>
              </div>

              {effectiveCount > 0 ? (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 2 }}>
                  <button
                    type="button"
                    className="q5-btn q5-btn-wax"
                    onClick={() => onOpenPack(effectiveTier, effectiveSource)}
                  >
                    <PackageOpen size={17} /> {t(lang, "Rozpečetit balíček", "Unseal Bundle")}
                  </button>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--ink-3)" }}>
                    {t(
                      lang,
                      `${effectiveCount}× připraveno`,
                      `${effectiveCount}× ready`
                    )}
                  </span>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 2 }}>
                  <button type="button" className="q5-btn q5-btn-gold" onClick={onGoToPacks}>
                    <Store size={16} /> {t(lang, "Do Stacionáře", "Visit Stationer")}
                  </button>
                  <span style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 600 }}>
                    {t(lang, "Další získáš ve výzvách níže.", "Earn more in challenges below.")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ZÓNA 2: ČISTÉ ŘÁDKOVÉ VÝZVY (BEZ PŘETÉKAJÍCÍCH ŠIPEK A DVOJITÝCH TEXTŮ) */}
        <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <h2 className="q5-h2" style={{ fontSize: 18.5 }}>
              {t(lang, "Výzvy", "Challenges")}
            </h2>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span className={`q5-pill ${state.gamesLeft > 0 ? "lapis" : ""}`} style={{ fontSize: 12, padding: "4px 10px" }}>
                {state.gamesLeft}/{MAX_DAILY_GAMES} {t(lang, "pokusy", "tries")}
              </span>
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                onClick={() => onPlayQuest("cipher", true)}
              >
                <Dumbbell size={13} /> {t(lang, "Trénink", "Practice")}
              </button>
            </div>
          </div>

          <div className="q5-activity-list">
            {activities.map((act) => {
              const Icon = act.icon;
              const isPractice = state.gamesLeft <= 0;
              return (
                <button
                  key={act.kind}
                  type="button"
                  className={`q5-activity-row tone-${act.tone}`}
                  onClick={() => onPlayQuest(act.kind, isPractice)}
                >
                  <div className="q5-activity-row-left">
                    <div className={`q5-activity-icon tone-${act.tone}`} style={{ width: 38, height: 38, borderRadius: 11 }}>
                      <Icon size={18} strokeWidth={2.4} />
                    </div>
                    <div className="q5-activity-row-text">
                      <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
                        <span className="q5-h2" style={{ fontSize: 15.5 }}>{act.title}</span>
                        <span className="q5-activity-diff">{act.diff}</span>
                      </div>
                      <span className="q5-activity-row-sub">{act.shortDesc}</span>
                    </div>
                  </div>

                  <div className="q5-activity-row-right">
                    {isPractice ? (
                      <RewardStrip xp={15} coins={10} size="xs" lang={lang} />
                    ) : (
                      <RewardStrip pack={act.rewardPack} coins={act.rewardCoins} xp={act.rewardXp} size="xs" lang={lang} />
                    )}
                    <ArrowRight size={16} className="q5-activity-arrow" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ZÓNA 3: KOMPAKTNÍ ZAJÍMAVOST DNE + DENNÍ KVÍZ */}
        <section className="q5-card-surface q5-curio-strip">
          <div className="q5-curio-head">
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, flex: 1 }}>
              <BookOpen size={15} color="var(--gold-dark)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, fontWeight: 800, color: "var(--gold-dark)", whiteSpace: "nowrap" }}>
                {t(lang, "Zajímavost dne", "Daily Curio")}
              </span>
              <span style={{ color: "var(--ink-3)" }}>·</span>
              <strong style={{ fontSize: 13.5, color: "var(--ink-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {getCurioTitle(curio, lang)}
              </strong>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                onClick={() => setCurioExpanded((v) => !v)}
              >
                {curioExpanded ? t(lang, "Skrýt", "Hide") : t(lang, "Číst", "Read")}
                <ChevronDown
                  size={13}
                  style={{
                    transform: curioExpanded ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.16s ease",
                  }}
                />
              </button>
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onNextCurio}>
                <RefreshCw size={12} /> {t(lang, "Další", "Next")}
              </button>
            </div>
          </div>

          {curioExpanded && (
            <div style={{ paddingTop: 10, borderTop: "1px dashed var(--q5-border)", marginTop: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--gold-dark)" }}>
                  {getCurioCategory(curio, lang)}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-3)" }}>
                  {state.curiosUnlocked.length}/{totalCuriosCount}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.52 }}>
                {getCurioText(curio, lang)}
              </p>
              {getCurioSource(curio, lang) && (
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 600, marginTop: 4 }}>
                  {getCurioSource(curio, lang)}
                </div>
              )}
            </div>
          )}

          <div className="q5-curio-quiz-bar">
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0 }}>
              <strong style={{ fontSize: 12.5, color: "var(--ink-1)" }}>
                {t(lang, "Denní kvíz (5 faktů)", "Daily Quiz (5 facts)")}
              </strong>
              <RewardStrip pack="standard" coins={45} xp={30} size="xs" lang={lang} />
            </div>
            {curioQuizDoneToday ? (
              <span className={`q5-pill ${curioQuizWonToday ? "emerald" : ""}`} style={{ fontSize: 12, padding: "5px 11px" }}>
                {curioQuizWonToday
                  ? t(lang, "Dnešní kvíz splněn ✓", "Daily Quiz Won ✓")
                  : t(lang, "Dnešní kvíz hotov", "Daily Quiz Done")}
              </span>
            ) : (
              <button
                type="button"
                className="q5-btn q5-btn-emerald q5-btn-sm"
                onClick={onStartCurioQuiz}
              >
                {t(lang, "Spustit kvíz", "Start Quiz")} <ArrowRight size={14} />
              </button>
            )}
          </div>
        </section>
      </div>

      {/* PRAVÝ POSTRANNÍ SLOUPEC: KOMPAKTNÍ SÉRIE + 4×4 ILUMINACE + DENNÍ CÍLE */}
      <aside className="q5-home-side">
        <section className="q5-card-surface q5-daily-login-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Flame size={18} color="#D96B18" fill="#D96B18" />
              <h3 className="q5-h2" style={{ fontSize: 16 }}>
                {t(
                  lang,
                  `Série: ${state.streak} ${czPlural(state.streak, "den", "dny", "dní")}`,
                  `Streak: ${state.streak} ${state.streak === 1 ? "day" : "days"}`
                )}
              </h3>
            </div>
            {state.streakShields > 0 && (
              <span className="q5-pill lapis" style={{ padding: "3px 9px", fontSize: 11.5 }} title={t(lang, "Ochrana série aktivní", "Streak shield ready")}>
                <Shield size={12} /> {state.streakShields}×
              </span>
            )}
          </div>

          <div className="q5-side-divider" />

          <IlluminationMosaic4x4
            embedded
            compact
            pieces={state.puzzle}
            streak={state.streak}
            gallery={state.gallery}
            illuminations={illuminations}
            lang={lang}
            onOpenGallery={onGoToGallery}
          />
        </section>

        <section className="q5-card-surface q5-goals-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div className="q5-goals-avatar">
                <img src="/illuminations/claricia-initial-q.jpg" alt={t(lang, "Claricia v iniciále ‚Q‘", "Claricia in Initial 'Q'")} />
              </div>
              <h3 className="q5-h2" style={{ fontSize: 16 }}>
                {t(lang, "Denní cíle", "Daily Goals")}
              </h3>
            </div>
            <span className={`q5-pill ${goalsDoneCount === 3 ? "emerald" : ""}`} style={{ padding: "3px 9px", fontSize: 12 }}>
              {goalsDoneCount}/3
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {goals.map((g) => (
              <div key={g.label} className={`q5-goal-row ${g.done ? "is-done" : ""}`}>
                <span className="q5-goal-check">{g.done ? <Check size={11} strokeWidth={3} /> : null}</span>
                <span>{g.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-3)" }}>
              {t(lang, "Truhla:", "Chest:")}
            </span>
            <RewardStrip coins={50} xp={40} size="xs" lang={lang} />
          </div>

          <motion.button
            type="button"
            whileHover={canClaimChest ? { scale: 1.02 } : undefined}
            whileTap={canClaimChest ? { scale: 0.97 } : undefined}
            className={`q5-btn q5-btn-sm ${
              state.dailyGoals.claimedDailyChest
                ? "q5-btn-ghost"
                : canClaimChest
                  ? "q5-btn-gold q5-pulse-glow"
                  : "q5-btn-ghost"
            }`}
            style={{ width: "100%" }}
            disabled={!canClaimChest}
            onClick={onClaimDailyChest}
          >
            <Gift size={14} />
            {state.dailyGoals.claimedDailyChest
              ? t(lang, "Truhla vyzvednuta ✓", "Chest Claimed ✓")
              : canClaimChest
                ? t(lang, "Otevřít Denní truhlu", "Claim Daily Chest")
                : t(lang, "Denní truhla (splň 3/3)", "Daily Chest (3/3 needed)")}
          </motion.button>
        </section>

        {/* DALŠÍ ÚSPĚCHY NA DOSAH */}
        <section className="q5-card-surface q5-next-trophies-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
              <span className="q5-mini-medallion" aria-hidden="true">
                <img src="/v5/hud-trophy.jpg" alt="" />
              </span>
              <h3 className="q5-h2" style={{ fontSize: 15.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {t(lang, "Úspěchy na dosah", "Next Achievements")}
              </h3>
            </div>
            <span className="q5-pill gold" style={{ padding: "3px 9px", fontSize: 11.5 }}>
              {unlockedTrophiesCount ?? state.trophies.filter((id) => trophiesCatalog.some((tr) => tr.id === id)).length}/{trophiesCatalog.length}
            </span>
          </div>

          {nextTrophies.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {nextTrophies.map(({ tr, progress }) => (
                <div key={tr.id} className="q5-mini-trophy-row">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                    <strong style={{ fontSize: 12.5, color: "var(--ink-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {tr.initial} {lang === "en" ? tr.title_en : tr.title}
                    </strong>
                    <span style={{ fontSize: 11, fontWeight: 800, color: "var(--ink-3)", flexShrink: 0 }}>
                      {progress.target > 1 ? `${progress.current}/${progress.target}` : `${progress.percent}%`}
                    </span>
                  </div>
                  <div className="q5-trophy-progress-track" style={{ height: 5 }}>
                    <div
                      className="q5-trophy-progress-fill"
                      style={{ width: `${Math.max(progress.percent > 0 ? 5 : 0, progress.percent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)" }}>
              {t(lang, "Všechny veřejné úspěchy máš odemčené!", "Every public achievement unlocked!")}
            </p>
          )}

          {onGoToTrophies && (
            <button
              type="button"
              className="q5-btn q5-btn-ghost q5-btn-sm"
              style={{ width: "100%" }}
              onClick={onGoToTrophies}
            >
              <Trophy size={14} /> {t(lang, "Otevřít všechny úspěchy", "View All Achievements")} <ArrowRight size={13} />
            </button>
          )}
        </section>
      </aside>
    </div>
  );
}
