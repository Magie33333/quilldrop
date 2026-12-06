"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Flame, Heart, HelpCircle, PackageOpen, Sparkles, X, XCircle, ZoomIn } from "lucide-react";
import { playCoinClink, playQuillScratch, playSoftClick, playTriumphFanfare } from "@/app/audio";
import {
  getQuestionExplanation,
  getQuestionHint,
  getQuestionIntro,
  getQuestionOptions,
  getQuestionTitle,
  getQuestionTranslation,
  type QuestionData,
} from "@/app/data/questions.generated";
import type { Language } from "@/app/data/translations";
import type { PackQuality } from "@/app/levels";
import BundleArt from "./BundleArt";
import CardArt from "./CardArt";
import ModalFrame from "./ModalFrame";
import { computeTranscriptionSimilarity, PACK_META, t, type Card, type GameKind } from "./model";

const MAX_PALEO_ATTEMPTS = 5;
const ZOOM_STEPS = [1, 2, 4, 6, 10] as const;
const CONFETTI_COLORS = ["#F0B429", "#C93B2B", "#2D8A56", "#2557A7", "#7A3B99"];

function maskFirstLetters(phrase: string): string {
  return phrase
    .split(/\s+/)
    .map((word) => (word.length <= 2 ? word : `${word[0]}${"_".repeat(Math.min(5, word.length - 1))}`))
    .join(" ");
}

export default function QuestSessionModal({
  kind,
  questions,
  cards,
  isPractice = false,
  lang = "cs",
  onComplete,
  onOpenRewardPack,
  onClose,
}: {
  kind: GameKind;
  questions: QuestionData[];
  cards: Card[];
  isPractice?: boolean;
  lang?: Language;
  onComplete: (res: {
    won: boolean;
    questionIds: string[];
    rewardPack: PackQuality;
    xp: number;
    coins: number;
    accuracy: number;
    loupeUsed10x: boolean;
    isPractice: boolean;
  }) => void;
  onOpenRewardPack?: (quality: PackQuality) => void;
  onClose: () => void;
}) {
  const isPaleoMode = kind === "paleo";
  const totalSteps = questions.length;
  const [stepIdx, setStepIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [stepResult, setStepResult] = useState<"correct" | "wrong" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [reported, setReported] = useState(false);

  // Paleo lupa
  const [transcriptInput, setTranscriptInput] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_PALEO_ATTEMPTS);
  const [lastSimilarity, setLastSimilarity] = useState<number | null>(null);
  const [showLetterHint, setShowLetterHint] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<(typeof ZOOM_STEPS)[number]>(1);
  const [loupeUsed10x, setLoupeUsed10x] = useState(false);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const dragOriginRef = useRef<{ clientX: number; clientY: number; startX: number; startY: number } | null>(null);

  const currentQ = questions[stepIdx] || questions[0];

  const linkedCard = useMemo(() => {
    if (!cards.length) return null;
    if (currentQ?.card_id) {
      const found = cards.find(
        (c) => String(c.id) === String(currentQ.card_id) || String(c.uuid) === String(currentQ.card_id)
      );
      if (found) return found;
    }
    return cards[0];
  }, [cards, currentQ]);

  const rewardPack: PackQuality = kind === "paleo" ? "masterwork" : kind === "cipher" ? "refined" : "standard";
  const baseXp = kind === "paleo" ? 110 : kind === "cipher" ? 70 : 45;
  const baseCoins = kind === "paleo" ? 50 : kind === "cipher" ? 35 : 25;

  const title = getQuestionTitle(currentQ, lang);
  const intro = getQuestionIntro(currentQ, lang);
  const rawTranslation = getQuestionTranslation(currentQ, lang);
  const translation = rawTranslation && !/připravuje|pending/i.test(rawTranslation) ? rawTranslation : "";
  const options = getQuestionOptions(currentQ, lang);
  const explanation = getQuestionExplanation(currentQ, lang);
  const hint = getQuestionHint(currentQ, lang);

  const finalizeSession = (finalCorrect: number, forceWin?: boolean) => {
    if (reported) return;
    setReported(true);
    const accuracy = Math.round((finalCorrect / Math.max(1, totalSteps)) * 100);
    const won = forceWin ?? (isPaleoMode ? finalCorrect >= 1 : finalCorrect >= Math.ceil(totalSteps * 0.66));
    const earnedXp = isPractice ? (won ? 15 : 5) : won ? baseXp : 15;
    const earnedCoins = isPractice ? (won ? 10 : 0) : won ? baseCoins : 5;

    if (won) {
      playTriumphFanfare(rewardPack === "masterwork" ? "Legendary" : rewardPack === "refined" ? "Rare" : "Common");
      if (earnedCoins > 0) playCoinClink();
      try {
        confetti({
          particleCount: 70,
          spread: 72,
          origin: { y: 0.58 },
          colors: CONFETTI_COLORS,
        });
      } catch {
        // ignore if unsupported
      }
    }

    onComplete({
      won,
      questionIds: questions.map((q) => q.id || q.quote.slice(0, 16)),
      rewardPack,
      xp: earnedXp,
      coins: earnedCoins,
      accuracy,
      loupeUsed10x,
      isPractice,
    });
    setShowCompletion(true);
  };

  const handleOptionPick = (idx: number) => {
    if (stepResult || showCompletion) return;
    playSoftClick();
    setSelectedOption(idx);
    const isCorrect = idx === currentQ.correct_index;
    setStepResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setCombo((c) => c + 1);
      playTriumphFanfare("Common");
    } else {
      setCombo(0);
      setHearts((h) => Math.max(0, h - 1));
    }
  };

  useEffect(() => {
    if (isPaleoMode || stepResult || showCompletion) return;
    const onKey = (e: KeyboardEvent) => {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < options.length) {
        handleOptionPick(idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleContinueLesson = () => {
    playSoftClick();
    if (stepIdx < totalSteps - 1) {
      setStepIdx((i) => i + 1);
      setSelectedOption(null);
      setStepResult(null);
      setShowHint(false);
    } else {
      finalizeSession(correctCount);
    }
  };

  const handleTranscriptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stepResult || !transcriptInput.trim()) return;
    playQuillScratch();
    const target = currentQ.target_transcription || currentQ.quote;
    const candidates = [target, ...(currentQ.accepted_variants || [])];
    const bestSim = Math.max(...candidates.map((cand) => computeTranscriptionSimilarity(transcriptInput, cand)));
    setLastSimilarity(bestSim);

    if (bestSim >= 82) {
      setStepResult("correct");
      setCorrectCount(1);
      playTriumphFanfare("Legendary");
      return;
    }

    const nextAttempts = attemptsLeft - 1;
    setAttemptsLeft(nextAttempts);
    setHearts((h) => Math.max(0, h - 1));
    if (nextAttempts <= 0) {
      setStepResult("wrong");
    }
  };

  const handleZoomChange = (z: (typeof ZOOM_STEPS)[number]) => {
    playSoftClick();
    setZoomLevel(z);
    if (z === 1) setPan({ x: 0, y: 0 });
    if (z >= 10) setLoupeUsed10x(true);
  };

  const modeTitle =
    kind === "mood"
      ? t(lang, "Nálada písaře", "Scribe's Mood")
      : kind === "cipher"
        ? t(lang, "Šifry a písmo", "Ciphers & Scripts")
        : t(lang, "Paleografická lupa", "Paleographic Loupe");

  const finalAccuracy = Math.round((correctCount / Math.max(1, totalSteps)) * 100);
  const sessionWon = isPaleoMode ? correctCount >= 1 : correctCount >= Math.ceil(totalSteps * 0.66);
  const packMeta = PACK_META[rewardPack];

  const hasInteracted =
    stepIdx > 0 ||
    selectedOption !== null ||
    transcriptInput.trim().length > 0 ||
    attemptsLeft < MAX_PALEO_ATTEMPTS;

  const handleRequestClose = () => {
    if (!showCompletion && !reported && !isPractice && hasInteracted) {
      const ok = window.confirm(
        t(
          lang,
          "Opravdu chceš ukončit rozehranou výzvu? Dnešní pokus bude započítán jako neúspěšný.",
          "Leave this challenge in progress? Today's attempt will count as failed."
        )
      );
      if (!ok) return;
      finalizeSession(0, false);
      onClose();
      return;
    }
    onClose();
  };

  return (
    <ModalFrame
      title={isPractice ? `${modeTitle} · ${t(lang, "Volný trénink", "Free Practice")}` : modeTitle}
      subtitle={!showCompletion ? t(lang, `Krok ${stepIdx + 1} z ${totalSteps}`, `Step ${stepIdx + 1} of ${totalSteps}`) : undefined}
      maxWidth={720}
      onClose={handleRequestClose}
    >
      {showCompletion ? (
        <motion.div
          className="q5-quest-complete"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
        >
          <div className={`q5-quest-trophy-burst ${sessionWon ? "won" : "lost"}`}>
            {sessionWon ? <Sparkles size={34} /> : <X size={34} />}
          </div>

          <h3 className="q5-h1" style={{ fontSize: 26, textAlign: "center" }}>
            {sessionWon
              ? t(lang, "Výzva splněna!", "Challenge Complete!")
              : t(lang, "Tentokrát to nevyšlo", "Not Passed This Time")}
          </h3>

          <p style={{ margin: 0, fontSize: 14.5, color: "var(--ink-2)", textAlign: "center", maxWidth: 460 }}>
            {sessionWon
              ? isPractice
                ? t(lang, "Dobrá práce! Přidali jsme ti zkušenosti do profilu.", "Nice work! XP added to your profile.")
                : t(
                    lang,
                    `Odměna: ${packMeta.labelCs} na tvůj stůl!`,
                    `Reward: ${packMeta.labelEn} added to your desk!`
                  )
              : t(lang, "Nevadí, při příštím pokusu to půjde lépe.", "No worries, you'll nail it next time.")}
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <span className="q5-pill emerald">🎯 {finalAccuracy}% {t(lang, "přesnost", "accuracy")}</span>
            <span className="q5-pill lapis">+{isPractice ? (sessionWon ? 15 : 5) : sessionWon ? baseXp : 15} XP</span>
            <span className="q5-pill gold">+{isPractice ? (sessionWon ? 10 : 0) : sessionWon ? baseCoins : 5} 🪙</span>
          </div>

          {!isPractice && sessionWon && (
            <div className="q5-reward-bundle-preview">
              <BundleArt quality={rewardPack} size="sm" lang={lang} />
              <div>
                <div className="q5-kicker" style={{ color: packMeta.accent }}>{t(lang, "Získaný balíček", "Earned Bundle")}</div>
                <div className="q5-h2" style={{ fontSize: 18 }}>
                  {lang === "en" ? packMeta.labelEn : packMeta.labelCs}
                </div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 2 }}>
                  {lang === "en" ? packMeta.guaranteeEn : packMeta.guaranteeCs}
                </div>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 4 }}>
            {!isPractice && sessionWon && onOpenRewardPack && (
              <button
                type="button"
                className="q5-btn q5-btn-wax"
                onClick={() => {
                  onClose();
                  onOpenRewardPack(rewardPack);
                }}
              >
                <PackageOpen size={17} /> {t(lang, "Rozpečetit získaný balíček", "Unseal Earned Bundle")}
              </button>
            )}
            <button type="button" className="q5-btn q5-btn-emerald" onClick={onClose}>
              {t(lang, "Zpět do hry", "Back to Game")}
            </button>
          </div>
        </motion.div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {/* DUOLINGO PROGRESS BAR */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 6, flex: 1 }}>
              {questions.map((_, i) => {
                const isDone = i < stepIdx || (i === stepIdx && stepResult === "correct");
                const isCurrent = i === stepIdx && stepResult !== "correct";
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 11,
                      borderRadius: 999,
                      background: "rgba(43, 29, 18, 0.1)",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        width: isDone ? "100%" : isCurrent ? "45%" : "0%",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      style={{
                        height: "100%",
                        background: isDone ? "var(--emerald)" : "var(--gold)",
                        borderRadius: 999,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {combo >= 2 && (
              <span className="q5-pill streak">
                <Flame size={13} fill="currentColor" /> {combo}×
              </span>
            )}

            <span className="q5-pill" style={{ color: "var(--wax)", borderColor: "rgba(201, 59, 43, 0.35)" }}>
              <Heart size={13} fill="currentColor" /> {hearts}
            </span>
          </div>

          {/* OTÁZKA */}
          <div>
            <h3 className="q5-h2" style={{ fontSize: 20 }}>{title}</h3>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--ink-2)", lineHeight: 1.48 }}>{intro}</p>
          </div>

          {!isPaleoMode ? (
            <div className="q5-quote-parchment">
              <p className="q5-latin" style={{ margin: 0, fontSize: 19, fontStyle: "italic", fontWeight: 500, lineHeight: 1.42 }}>
                „{currentQ.quote}“
              </p>
              {translation && (
                <p style={{ margin: "8px 0 0", fontSize: 13.5, color: "var(--ink-2)", fontWeight: 600 }}>
                  {translation}
                </p>
              )}
            </div>
          ) : (
            linkedCard && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  className="q5-loupe-stage"
                  style={{ height: 225, cursor: zoomLevel > 1 ? "grab" : "default" }}
                  onPointerDown={(e) => {
                    if (zoomLevel <= 1) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setIsDraggingPan(true);
                    dragOriginRef.current = { clientX: e.clientX, clientY: e.clientY, startX: pan.x, startY: pan.y };
                  }}
                  onPointerMove={(e) => {
                    if (!dragOriginRef.current || zoomLevel <= 1) return;
                    const dx = e.clientX - dragOriginRef.current.clientX;
                    const dy = e.clientY - dragOriginRef.current.clientY;
                    const limit = 160 * zoomLevel;
                    setPan({
                      x: Math.max(-limit, Math.min(limit, dragOriginRef.current.startX + dx)),
                      y: Math.max(-limit, Math.min(limit, dragOriginRef.current.startY + dy)),
                    });
                  }}
                  onPointerUp={() => {
                    dragOriginRef.current = null;
                    setIsDraggingPan(false);
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                      transformOrigin: "center center",
                      transition: isDraggingPan ? "none" : "transform 0.22s ease",
                    }}
                  >
                    <CardArt card={linkedCard} alt={title} disableCrop={zoomLevel === 1} />
                  </div>
                  {currentQ.highlight_regions?.map((reg, i) => {
                    const rw = reg.w ?? reg.width ?? 20;
                    const rh = reg.h ?? reg.height ?? 10;
                    return (
                      <div
                        key={i}
                        style={{
                          position: "absolute",
                          left: `${reg.x}%`,
                          top: `${reg.y}%`,
                          width: `${rw}%`,
                          height: `${rh}%`,
                          border: "2px dashed #F7D569",
                          borderRadius: 6,
                          boxShadow: "0 0 0 2000px rgba(24, 16, 10, 0.34)",
                          pointerEvents: "none",
                        }}
                      >
                        {reg.line_number !== undefined && (
                          <span
                            style={{
                              position: "absolute",
                              top: -18,
                              left: 0,
                              background: "#F7D569",
                              color: "#2B1D12",
                              fontSize: 10,
                              fontWeight: 900,
                              padding: "1px 5px",
                              borderRadius: 4,
                            }}
                          >
                            #{reg.line_number}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  {zoomLevel >= 10 && (
                    <span className="q5-loupe-badge">10× {t(lang, "Lupa aktivní", "Loupe active")}</span>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12.5, color: "var(--ink-2)", fontWeight: 700 }}>
                    {t(lang, `Pokusy: ${attemptsLeft}/${MAX_PALEO_ATTEMPTS}`, `Attempts: ${attemptsLeft}/${MAX_PALEO_ATTEMPTS}`)}
                    {lastSimilarity !== null && ` · ${t(lang, "Shoda", "Match")}: ${lastSimilarity}%`}
                  </span>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {ZOOM_STEPS.map((z) => (
                      <button
                        key={z}
                        type="button"
                        className={`q5-chip ${zoomLevel === z ? "active" : ""}`}
                        style={{ padding: "5px 9px", fontSize: 12 }}
                        onClick={() => handleZoomChange(z)}
                      >
                        <ZoomIn size={12} /> {z}×
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}

          {/* VOLBY */}
          {!isPaleoMode ? (
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 9 }}>
              {options.map(([icon, text], idx) => {
                const isPicked = selectedOption === idx;
                const isCorrect = idx === currentQ.correct_index;
                let stateClass = "";
                if (stepResult) {
                  if (isCorrect) stateClass = "is-correct";
                  else if (isPicked) stateClass = "is-wrong";
                }
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    disabled={Boolean(stepResult)}
                    onClick={() => handleOptionPick(idx)}
                    animate={
                      stepResult === "wrong" && isPicked
                        ? { x: [0, -7, 7, -5, 5, 0] }
                        : stepResult === "correct" && isCorrect
                          ? { scale: [1, 1.02, 1] }
                          : undefined
                    }
                    transition={{ duration: 0.3 }}
                    className={`q5-option-btn ${stateClass}`}
                  >
                    <span className="q5-option-num">{idx + 1}</span>
                    <span style={{ fontSize: 17, flexShrink: 0 }}>{icon}</span>
                    <span style={{ flex: 1 }}>{text}</span>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleTranscriptionSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                type="text"
                className="q5-input"
                value={transcriptInput}
                disabled={Boolean(stepResult)}
                onChange={(e) => setTranscriptInput(e.target.value)}
                placeholder={t(lang, "Přepiš latinská slova z pergamenu…", "Transcribe the highlighted Latin words…")}
              />
              {showLetterHint && (
                <div className="q5-hint-box">
                  <strong>{t(lang, "První písmena:", "Starting letters:")}</strong>{" "}
                  <span className="q5-latin" style={{ fontSize: 15 }}>
                    {maskFirstLetters(currentQ.target_transcription || currentQ.quote)}
                  </span>
                </div>
              )}
              {!stepResult && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button type="submit" className="q5-btn q5-btn-emerald" style={{ flex: 1 }}>
                    {t(lang, "Ověřit přepis", "Verify Transcription")}
                  </button>
                  <button
                    type="button"
                    className="q5-btn q5-btn-ghost q5-btn-sm"
                    onClick={() => setShowLetterHint((v) => !v)}
                  >
                    {t(lang, "Napovědět písmena", "Reveal letters")}
                  </button>
                </div>
              )}
            </form>
          )}

          {hint && !stepResult && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={() => setShowHint((h) => !h)}>
                <HelpCircle size={14} />
                {showHint ? t(lang, "Skrýt nápovědu", "Hide hint") : t(lang, "Nápověda", "Hint")}
              </button>
              {showHint && <span className="q5-hint-box" style={{ flex: 1 }}>{hint}</span>}
            </div>
          )}

          {stepResult && (
            <motion.div
              className={`q5-feedback-drawer ${stepResult}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flex: 1, minWidth: 220 }}>
                  {stepResult === "correct" ? (
                    <CheckCircle2 size={22} color="#1D613B" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={22} color="#8F2317" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 16 }}>
                      {stepResult === "correct"
                        ? t(lang, "Správně!", "Correct!")
                        : t(lang, "Těsně vedle.", "Not quite right.")}
                    </div>
                    {isPaleoMode && stepResult === "wrong" && currentQ.target_transcription && (
                      <div style={{ fontSize: 13.5, marginTop: 3, fontWeight: 700 }}>
                        {t(lang, "Správný přepis:", "Correct transcription:")}{" "}
                        <span className="q5-latin">{currentQ.target_transcription}</span>
                      </div>
                    )}
                    {explanation && (
                      <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.48 }}>
                        {explanation}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className={`q5-btn ${stepResult === "correct" ? "q5-btn-emerald" : "q5-btn-wax"}`}
                  onClick={() => (isPaleoMode ? finalizeSession(stepResult === "correct" ? 1 : 0, stepResult === "correct") : handleContinueLesson())}
                >
                  {stepIdx < totalSteps - 1 && !isPaleoMode
                    ? t(lang, "Pokračovat", "Continue")
                    : t(lang, "Dokončit výzvu", "Finish Challenge")}
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </ModalFrame>
  );
}
