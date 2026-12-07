"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Coins, HelpCircle, PackageOpen, Sparkles, XCircle } from "lucide-react";
import {
  drawCurioQuizQuestion,
  getCurioCategory,
  getCurioSource,
  getCurioText,
  getCurioTitle,
  type Curio,
  type DrawnCurioQuiz,
} from "@/app/data/curios";
import type { Language } from "@/app/data/translations";
import ModalFrame from "./ModalFrame";
import { t } from "./model";

const LETTERS = ["A", "B", "C", "D"] as const;

export default function CurioQuizModal({
  curios,
  lang = "cs",
  onCurioRead,
  onComplete,
  onClose,
}: {
  curios: Curio[];
  lang?: Language;
  onCurioRead: (curioId: string) => void;
  onComplete: (res: { won: boolean; curioId: string; questionId: string; aborted?: boolean }) => void;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<"reading" | "quiz" | "result">("reading");
  const [stepIndex, setStepIndex] = useState(0);
  const [drawnQuiz, setDrawnQuiz] = useState<DrawnCurioQuiz | null>(null);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);

  const reportedReadRef = useRef<Set<string>>(new Set());
  const committedResultRef = useRef(false);
  const onCurioReadRef = useRef(onCurioRead);

  useEffect(() => {
    onCurioReadRef.current = onCurioRead;
  }, [onCurioRead]);

  const activeCurio = curios[Math.min(stepIndex, Math.max(0, curios.length - 1))];

  useEffect(() => {
    if (phase !== "reading" || !activeCurio?.id) return;
    if (reportedReadRef.current.has(activeCurio.id)) return;
    reportedReadRef.current.add(activeCurio.id);
    onCurioReadRef.current(activeCurio.id);
  }, [phase, activeCurio?.id]);

  const handleStartQuiz = () => {
    const drawn = drawCurioQuizQuestion(curios, lang);
    if (!drawn) {
      onClose();
      return;
    }
    setDrawnQuiz(drawn);
    setPickedIndex(null);
    setPhase("quiz");
  };

  const handleChooseOption = (idx: number) => {
    if (!drawnQuiz || pickedIndex !== null || committedResultRef.current) return;
    setPickedIndex(idx);
    committedResultRef.current = true;
    const won = idx === drawnQuiz.correctIndex;
    setPhase("result");
    onComplete({
      won,
      curioId: drawnQuiz.curio.id,
      questionId: drawnQuiz.questionId,
    });
  };

  const handleRequestClose = () => {
    if (phase === "quiz" && pickedIndex === null && !committedResultRef.current && drawnQuiz) {
      const confirmed = window.confirm(
        t(
          lang,
          "Opravdu chceš kvíz ze zajímavostí předčasně ukončit? Dnešní pokus o odměnu tím propadne.",
          "Are you sure you want to quit the curiosity quiz early? Today's reward attempt will be forfeited."
        )
      );
      if (!confirmed) return;
      committedResultRef.current = true;
      onComplete({
        won: false,
        curioId: drawnQuiz.curio.id,
        questionId: drawnQuiz.questionId,
        aborted: true,
      });
    }
    onClose();
  };

  const subtitle =
    phase === "reading"
      ? t(
          lang,
          `Přečti si ${curios.length} vybraných faktů a pak odpověz na 1 kontrolní otázku.`,
          `Read these ${curios.length} curated facts, then answer 1 quiz question.`
        )
      : phase === "quiz"
        ? t(lang, "Otázka z právě přečtené pětice zajímavostí.", "Question drawn from the 5 facts you just read.")
        : t(lang, "Vyhodnocení dnešního čtení.", "Today's reading result.");

  const won = phase === "result" && drawnQuiz && pickedIndex === drawnQuiz.correctIndex;

  return (
    <ModalFrame
      title={t(lang, "Denní čtení ze skriptoria", "Daily Scriptorium Reading")}
      subtitle={subtitle}
      maxWidth={560}
      onClose={handleRequestClose}
    >
      {phase === "reading" && activeCurio && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Krokovač 1/5 .. 5/5 */}
          <div className="q5-curio-stepper" aria-label={t(lang, "Průběh čtení", "Reading progress")}>
            {curios.map((item, idx) => {
              const isCurrent = idx === stepIndex;
              const isDone = idx < stepIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`q5-curio-step-pill ${isCurrent ? "is-current" : isDone ? "is-done" : ""}`}
                  onClick={() => setStepIndex(idx)}
                >
                  <span>{idx + 1}</span>
                </button>
              );
            })}
            <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 800, color: "var(--ink-3)" }}>
              {stepIndex + 1} / {curios.length}
            </span>
          </div>

          {/* Karta jedné zajímavosti */}
          <article className="q5-curio-folio">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <span className="q5-pill gold" style={{ padding: "3px 10px", fontSize: 11.5 }}>
                <BookOpen size={12} /> {getCurioCategory(activeCurio, lang)}
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-3)" }}>
                {t(lang, `Zajímavost ${stepIndex + 1} z ${curios.length}`, `Fact ${stepIndex + 1} of ${curios.length}`)}
              </span>
            </div>

            <h3 className="q5-h2" style={{ fontSize: 19, marginTop: 10 }}>
              {getCurioTitle(activeCurio, lang)}
            </h3>

            <p style={{ margin: "8px 0 0", fontSize: 14.5, color: "var(--ink-1)", lineHeight: 1.62 }}>
              {getCurioText(activeCurio, lang)}
            </p>

            {getCurioSource(activeCurio, lang) && (
              <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed var(--q5-border)", fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
                {getCurioSource(activeCurio, lang)}
              </div>
            )}
          </article>

          {/* Odměna náhled + navigace */}
          <div className="q5-hint-box" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 12.5 }}>
            <span>
              {t(lang, "Odměna za správnou odpověď:", "Reward for correct answer:")}
            </span>
            <strong style={{ color: "var(--gold-dark)" }}>
              +45 🪙 · +1 {t(lang, "Písařská složka", "Scribal Quire")} · +30 XP
            </strong>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <button
              type="button"
              className="q5-btn q5-btn-ghost"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={15} /> {t(lang, "Předchozí", "Previous")}
            </button>

            {stepIndex < curios.length - 1 ? (
              <button
                type="button"
                className="q5-btn q5-btn-gold"
                onClick={() => setStepIndex((i) => Math.min(curios.length - 1, i + 1))}
              >
                {t(lang, "Další zajímavost", "Next Fact")} <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="q5-btn q5-btn-emerald"
                onClick={handleStartQuiz}
              >
                <HelpCircle size={16} /> {t(lang, "Spustit kvízovou otázku", "Start Quiz Question")} <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      )}

      {(phase === "quiz" || phase === "result") && drawnQuiz && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="q5-curio-folio">
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
              <Sparkles size={14} color="var(--gold-dark)" />
              <span style={{ fontSize: 11.5, fontWeight: 800, color: "var(--gold-dark)" }}>
                {t(lang, "Otázka ze skriptoria", "Scriptorium Question")}
              </span>
            </div>
            <h3 className="q5-h2" style={{ fontSize: 18, lineHeight: 1.4 }}>
              {drawnQuiz.prompt}
            </h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {drawnQuiz.options.map((opt, idx) => {
              const isSelected = pickedIndex === idx;
              const isCorrectOption = idx === drawnQuiz.correctIndex;
              const showStatus = phase === "result";
              const stateClass = showStatus
                ? isCorrectOption
                  ? "is-correct"
                  : isSelected
                    ? "is-wrong"
                    : "is-dimmed"
                : "";

              return (
                <button
                  key={`${drawnQuiz.questionId}-${idx}`}
                  type="button"
                  disabled={showStatus}
                  className={`q5-quiz-option ${stateClass}`}
                  onClick={() => handleChooseOption(idx)}
                >
                  <span className="q5-quiz-letter">{LETTERS[idx]}</span>
                  <span style={{ flex: 1, textAlign: "left" }}>{opt}</span>
                  {showStatus && isCorrectOption && (
                    <CheckCircle2 size={18} color="#267347" style={{ flexShrink: 0 }} />
                  )}
                  {showStatus && isSelected && !isCorrectOption && (
                    <XCircle size={18} color="#C93B2B" style={{ flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>

          {phase === "result" && (
            <>
              <div className={`q5-rollover-banner ${won ? "is-complete" : "is-broken"}`}>
                {won ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <strong>
                    {won
                      ? t(lang, "Výborně! Správná odpověď.", "Well done! Correct answer.")
                      : t(lang, "Tentokrát to nevyšlo.", "Not quite this time.")}
                  </strong>
                  <p style={{ marginTop: 4 }}>{drawnQuiz.explanation}</p>
                  <div style={{ fontSize: 11.5, marginTop: 5, opacity: 0.85, fontWeight: 700 }}>
                    {t(lang, "Zdroj faktu:", "Source fact:")} {getCurioTitle(drawnQuiz.curio, lang)}
                  </div>
                </div>
              </div>

              <div className="q5-hint-box" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                {won ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800, color: "#1F5D3A" }}>
                    <Coins size={15} /> +45 🪙 · <PackageOpen size={15} /> +1 {t(lang, "Písařská složka", "Scribal Quire")} · +30 XP
                  </span>
                ) : (
                  <span style={{ fontWeight: 800, color: "var(--ink-2)" }}>
                    {t(lang, "Získal jsi alespoň +10 XP za pečlivé čtení.", "Earned +10 XP for careful reading.")}
                  </span>
                )}
                <button type="button" className="q5-btn q5-btn-gold" onClick={onClose}>
                  {t(lang, "Zpět na stůl", "Back to Desk")}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </ModalFrame>
  );
}
