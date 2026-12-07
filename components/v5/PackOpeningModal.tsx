"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeftRight, ArrowRight, FastForward, Flame, PackageOpen, Sparkles, X } from "lucide-react";
import { playParchmentFlip, playSealCrack, playSoftClick, playTriumphFanfare } from "@/app/audio";
import { getCardTitle, type Language } from "@/app/data/translations";
import type { PackQuality } from "@/app/levels";
import CollectorCard from "./CollectorCard";
import { RewardStrip } from "./RewardPills";
import WaxSealQ from "./WaxSealQ";
import {
  czPlural,
  getCleanCardTranslation,
  LOCAL_COLOPHON_IDS,
  PACK_META,
  RARITY_ORDER,
  rarityLabel,
  t,
  type Card,
  type Rarity,
  type RolledSlot,
} from "./model";

const CONFETTI_COLORS = ["#F0B429", "#C93B2B", "#2D8A56", "#2557A7", "#7A3B99"];

const BUNDLE_ART_SRC: Record<PackQuality, string> = {
  standard: "/v5/bundle-charter.jpg",
  refined: "/v5/bundle-fascicle.jpg",
  masterwork: "/v5/bundle-codex.jpg",
};

const BG_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${6 + ((i * 19) % 88)}%`,
  top: `${14 + ((i * 23) % 72)}%`,
  delay: `${((i * 0.37) % 3.4).toFixed(2)}s`,
  size: `${10 + (i % 4) * 3}px`,
}));

const UNIFORM_FLIP_DELAY_MS = 220;

const PERMS_3: readonly [number, number, number][] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

type CardFlipState = "hidden" | "charging" | "revealed";

function TableFlipCard3D({
  slot,
  slotIndex,
  flipState,
  allRevealed,
  lang,
  onFlipRequest,
  onFocusOrInspect,
}: {
  slot: RolledSlot;
  slotIndex: number;
  flipState: CardFlipState;
  allRevealed: boolean;
  lang: Language;
  onFlipRequest: (idx: number, origin?: { x: number; y: number }) => void;
  onFocusOrInspect: (idx: number, slot: RolledSlot) => void;
}) {
  const cardElRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springPx = useSpring(px, { stiffness: 300, damping: 24 });
  const springPy = useSpring(py, { stiffness: 300, damping: 24 });
  const tiltY = useTransform(springPx, [0, 1], [-8, 8]);
  const tiltX = useTransform(springPy, [0, 1], [8, -8]);

  const rarity = slot.card.rarity;
  const rClass = `r-${rarity.toLowerCase()}`;
  const isRevealed = flipState === "revealed";
  const isCharging = flipState === "charging";
  const isRarePlus = ["Rare", "Epic", "Legendary", "Unique"].includes(rarity);
  const isEpicPlus = ["Epic", "Legendary", "Unique"].includes(rarity);
  const isLegendaryPlus = rarity === "Legendary" || rarity === "Unique";

  const handleActivate = () => {
    if (flipState === "charging") return;
    if (flipState === "hidden") {
      let origin: { x: number; y: number } | undefined;
      if (cardElRef.current && window.innerWidth > 0 && window.innerHeight > 0) {
        const rect = cardElRef.current.getBoundingClientRect();
        origin = {
          x: Math.min(0.92, Math.max(0.08, (rect.left + rect.width / 2) / window.innerWidth)),
          y: Math.min(0.85, Math.max(0.15, (rect.top + rect.height / 2) / window.innerHeight)),
        };
      }
      onFlipRequest(slotIndex, origin);
    } else {
      onFocusOrInspect(slotIndex, slot);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isRevealed || e.pointerType === "touch" || !cardElRef.current) return;
    const rect = cardElRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    px.set(nx);
    py.set(ny);
    cardElRef.current.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
    cardElRef.current.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const slotPosClass = slotIndex === 0 ? "slot-left" : slotIndex === 2 ? "slot-right" : "slot-center";

  return (
    <div className={`q5-table-slot ${slotPosClass} ${isRevealed ? "is-revealed-slot" : ""}`}>
      {/* LOKALIZOVANÉ EFEKTY ZA KAŽDOU KARTOU */}
      {isRevealed && (
        <div className={`q5-slot-fx q5-aura-${rarity.toLowerCase()}`} aria-hidden="true">
          <div className="q5-slot-fx-glow" />
          {isRarePlus && <div className="q5-slot-rays" />}
          {isRarePlus && <div className="q5-slot-shockwave" />}
          {isEpicPlus && <div className="q5-slot-shockwave delay-1" />}
          {isLegendaryPlus && <div className="q5-slot-shockwave delay-2" />}
          {isLegendaryPlus && (
            <div className="q5-slot-orbit">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} style={{ "--angle": `${i * 60}deg` } as React.CSSProperties}>
                  ✦
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <motion.div
        ref={cardElRef}
        className={`q5-table-card ${isRevealed ? rClass : ""} ${flipState === "hidden" ? "is-hidden" : ""} ${isCharging ? "is-tension" : ""} ${isRevealed ? "is-revealed" : ""}`}
        data-slot-index={slotIndex}
        data-flip-state={flipState}
        initial={{ opacity: 0, y: 24, scale: 0.86 }}
        animate={
          isCharging
            ? { opacity: 1, y: 0, scale: 1.05, x: [0, -3, 3, -2, 2, 0] }
            : { opacity: 1, y: 0, scale: 1, x: 0 }
        }
        transition={
          isCharging
            ? { x: { duration: 0.22, repeat: Infinity, ease: "linear" }, default: { type: "spring", stiffness: 360, damping: 24 } }
            : { type: "spring", stiffness: 360, damping: 26, delay: isRevealed ? 0 : slotIndex * 0.06 }
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleActivate}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleActivate();
          }
        }}
        aria-label={
          isRevealed
            ? allRevealed
              ? `${getCardTitle(slot.card, lang)} — ${t(lang, "Zobrazit detail", "View details")}`
              : `${getCardTitle(slot.card, lang)} (${rarityLabel(rarity, lang)})`
            : t(lang, `Otočit kartu ${slotIndex + 1}`, `Flip card ${slotIndex + 1}`)
        }
      >
        <motion.div
          className="q5-flip-inner"
          initial={{ rotateY: 180, scale: 1 }}
          animate={{
            rotateY: isRevealed ? 0 : 180,
            scale: isRevealed ? [1.05, 1.09, 1] : isCharging ? 1.04 : 1,
          }}
          transition={{
            rotateY: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.48, times: [0, 0.45, 1] },
          }}
          style={isRevealed ? { rotateX: tiltX, rotateY: tiltY } : undefined}
        >
          {/* RUB KARTY (180deg) */}
          <div className="q5-flip-face q5-flip-back">
            <div className={`q5-tcg-frame ${isCharging ? "is-charging" : ""}`}>
              <div className="q5-cardback-surface">
                <span className="q5-cardback-corner tl" aria-hidden="true" />
                <span className="q5-cardback-corner tr" aria-hidden="true" />
                <span className="q5-cardback-corner bl" aria-hidden="true" />
                <span className="q5-cardback-corner br" aria-hidden="true" />
                <WaxSealQ size={76} />
                <span className="q5-cardback-label">
                  {isCharging ? t(lang, "Otevírání…", "Opening…") : t(lang, "Otočit", "Flip")}
                </span>
              </div>
            </div>
          </div>

          {/* LÍC KARTY (0deg) */}
          <div className="q5-flip-face q5-flip-front">
            <CollectorCard
              card={slot.card}
              lang={lang}
              badge={slot.isNew ? "new" : undefined}
              flatForReveal
            />
            {isRevealed && <div className="q5-card-sheen" aria-hidden="true" />}
          </div>
        </motion.div>
      </motion.div>

      {/* PEVNÝ REZERVOVANÝ POPIS POD KARTOU */}
      <div className="q5-slot-caption">
        {isRevealed ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}
          >
            {slot.isNew ? (
              <span className="q5-pill emerald q5-slot-mini-pill">
                ✦ {t(lang, "Nová", "New")}
              </span>
            ) : (
              <span className="q5-pill lapis q5-slot-mini-pill">
                <ArrowLeftRight size={11} /> {t(lang, "Duplikát · ke směně", "Duplicate · tradable")}
              </span>
            )}
          </motion.div>
        ) : (
          <span className="q5-slot-hint-label">
            {t(lang, `Karta ${slotIndex + 1}`, `Card ${slotIndex + 1}`)}
          </span>
        )}
      </div>
    </div>
  );
}

export default function PackOpeningModal({
  quality,
  slots,
  lang = "cs",
  hasMorePacks = false,
  onSealBroken,
  onOpenAnother,
  onFinish,
  onCancel,
  onInspect,
}: {
  quality: PackQuality;
  slots: RolledSlot[];
  lang?: Language;
  hasMorePacks?: boolean;
  onSealBroken: () => void;
  onOpenAnother?: () => void;
  onFinish: () => void;
  onCancel: () => void;
  onInspect: (card: Card) => void;
}) {
  // Deterministické promíchání pořadí 3 karet podle jejich ID, aby nejvzácnější nebyla vždy vpravo
  const displaySlots = useMemo(() => {
    if (slots.length !== 3) return slots;
    const key = slots.map((s) => String(s.card.id)).join("-");
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    const perm = PERMS_3[hash % PERMS_3.length];
    return [slots[perm[0]], slots[perm[1]], slots[perm[2]]];
  }, [slots]);

  const [stage, setStage] = useState<"sealed" | "burst" | "table">("sealed");
  const [cutPct, setCutPct] = useState(0);
  const [dragging, setDragging] = useState(false);

  const [cardStates, setCardStates] = useState<CardFlipState[]>(() => displaySlots.map(() => "hidden"));
  const [lastRevealedIdx, setLastRevealedIdx] = useState<number | null>(null);
  const [flashKey, setFlashKey] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const stageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardTimersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const cascadeTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rafRef = useRef<number | null>(null);
  const committedRef = useRef(false);
  const cardStatesRef = useRef<CardFlipState[]>(cardStates);
  useEffect(() => {
    cardStatesRef.current = cardStates;
  }, [cardStates]);

  // Preload všech obrázků balíčku hned po otevření
  useEffect(() => {
    const urls: string[] = [];
    for (const s of displaySlots) {
      const idStr = String(s.card.id);
      if (LOCAL_COLOPHON_IDS.has(idStr)) {
        urls.push(`/thumbs/colophons/${idStr}.jpg`, `/colophons/${idStr}.jpg`);
      }
      if (s.card.imageUrl) urls.push(s.card.imageUrl);
      if (s.card.remoteImageUrl) urls.push(s.card.remoteImageUrl);
    }
    for (const src of urls) {
      const img = new Image();
      img.src = src;
    }
    const cardTimers = cardTimersRef.current;
    return () => {
      if (stageTimerRef.current) clearTimeout(stageTimerRef.current);
      cardTimers.forEach((id) => clearTimeout(id));
      cardTimers.clear();
      cascadeTimersRef.current.forEach((id) => clearTimeout(id));
      cascadeTimersRef.current = [];
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [displaySlots]);

  const fireCardConfetti = useCallback((rarity: Rarity, origin?: { x: number; y: number }) => {
    const pos = origin ?? { x: 0.5, y: 0.48 };
    try {
      if (rarity === "Legendary" || rarity === "Unique") {
        confetti({ particleCount: 54, angle: 62, spread: 64, origin: { x: Math.max(0.12, pos.x - 0.14), y: pos.y }, colors: CONFETTI_COLORS });
        confetti({ particleCount: 54, angle: 118, spread: 64, origin: { x: Math.min(0.88, pos.x + 0.14), y: pos.y }, colors: CONFETTI_COLORS });
      } else if (rarity === "Epic") {
        confetti({ particleCount: 62, spread: 80, origin: pos, colors: CONFETTI_COLORS });
      } else if (rarity === "Rare") {
        confetti({ particleCount: 38, spread: 66, origin: pos, colors: CONFETTI_COLORS });
      }
    } catch {
      // ignore in restricted environments
    }
  }, []);

  const commitBreakNow = useCallback(() => {
    if (committedRef.current) return;
    committedRef.current = true;
    setCutPct(100);
    setDragging(false);
    setStage("burst");
    setFlashKey((k) => k + 1);
    playSealCrack();
    onSealBroken();

    try {
      confetti({
        particleCount: 28,
        spread: 360,
        startVelocity: 22,
        ticks: 55,
        scalar: 0.85,
        origin: { x: 0.5, y: 0.48 },
        colors: CONFETTI_COLORS,
      });
    } catch {
      // ignore
    }

    stageTimerRef.current = setTimeout(() => {
      setStage("table");
    }, 660);
  }, [onSealBroken]);

  const animateSealSweepAndBreak = useCallback(() => {
    if (committedRef.current || rafRef.current) return;
    const startPct = cutPct;
    const startTime = performance.now();
    const duration = 180;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setCutPct(Math.round(startPct + (100 - startPct) * p));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        commitBreakNow();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [commitBreakNow, cutPct]);

  const updateCutFromPointer = (clientX: number) => {
    if (!trackRef.current || committedRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.min(100, Math.max(0, Math.round(((clientX - rect.left) / rect.width) * 100)));
    setCutPct(pct);
    if (pct >= 78) {
      commitBreakNow();
    }
  };

  const handleFlipSlot = useCallback(
    (idx: number, origin?: { x: number; y: number }, fastDelay?: number) => {
      const targetSlot = displaySlots[idx];
      if (!targetSlot) return;
      if (cardStatesRef.current[idx] !== "hidden") return;

      playParchmentFlip(0.3);
      setCardStates((prev) => prev.map((st, i) => (i === idx ? "charging" : st)));

      const delayMs = fastDelay ?? UNIFORM_FLIP_DELAY_MS;
      const tid = setTimeout(() => {
        cardTimersRef.current.delete(idx);
        setCardStates((prev) => prev.map((st, i) => (i === idx ? "revealed" : st)));
        setLastRevealedIdx(idx);
        setFlashKey((k) => k + 1);
        playTriumphFanfare(targetSlot.card.rarity);
        fireCardConfetti(targetSlot.card.rarity, origin);
      }, delayMs);

      cardTimersRef.current.set(idx, tid);
    },
    [displaySlots, fireCardConfetti]
  );

  const handleRevealAll = () => {
    playSoftClick();
    let step = 0;
    displaySlots.forEach((_, idx) => {
      if (cardStatesRef.current[idx] === "hidden") {
        const delay = step * 180;
        step += 1;
        const tid = setTimeout(() => {
          const fallbackOrigin = { x: 0.28 + idx * 0.22, y: 0.48 };
          handleFlipSlot(idx, fallbackOrigin, 160);
        }, delay);
        cascadeTimersRef.current.push(tid);
      }
    });
  };

  const revealedCount = cardStates.filter((st) => st === "revealed").length;
  const allRevealed = revealedCount === displaySlots.length;
  const remainingCount = displaySlots.length - revealedCount;

  const handleFocusOrInspect = (idx: number, slot: RolledSlot) => {
    playSoftClick();
    if (allRevealed) {
      onInspect(slot.card);
    } else {
      setLastRevealedIdx(idx);
    }
  };

  // Ambientní aura pozadí reaguje až po otočení karty lícem (nikdy předem)
  const activeAuraRarity = useMemo<Rarity | null>(() => {
    let best: Rarity | null = null;
    displaySlots.forEach((s, i) => {
      if (cardStates[i] === "revealed") {
        if (!best || RARITY_ORDER[s.card.rarity] > RARITY_ORDER[best]) {
          best = s.card.rarity;
        }
      }
    });
    return best;
  }, [cardStates, displaySlots]);

  const auraClass =
    stage === "burst"
      ? "q5-aura-legendary"
      : stage === "table" && activeAuraRarity
        ? `q5-aura-${activeAuraRarity.toLowerCase()}`
        : `tier-${quality}`;

  const packMeta = PACK_META[quality];
  const bundleImgSrc = BUNDLE_ART_SRC[quality];
  const newCount = displaySlots.filter((s) => s.isNew).length;
  const dupCount = displaySlots.length - newCount;
  const lastRevealedSlot = lastRevealedIdx !== null ? displaySlots[lastRevealedIdx] : null;
  const lastTranslation = lastRevealedSlot ? getCleanCardTranslation(lastRevealedSlot.card, lang) : "";

  return (
    <div
      className={`q5-reveal-stage ${auraClass}`}
      role="dialog"
      aria-modal="true"
      aria-label={lang === "en" ? packMeta.labelEn : packMeta.labelCs}
    >
      {/* AMBIENTNÍ POZADÍ */}
      <div className="q5-particle-field" aria-hidden="true">
        {BG_PARTICLES.map((p, i) => (
          <i key={i} style={{ left: p.left, top: p.top, animationDelay: p.delay, fontSize: p.size }}>
            ✦
          </i>
        ))}
      </div>

      {flashKey > 0 && <div key={flashKey} className="q5-reveal-flash" aria-hidden="true" />}

      {/* ŘÁDEK 1: HORNÍ LIŠTA */}
      <div className="q5-reveal-topbar">
        <span className="q5-reveal-badge">
          <Sparkles size={13} color="#F7D569" />
          {lang === "en" ? packMeta.labelEn : packMeta.labelCs}
        </span>

        {stage === "table" ? (
          <div className="q5-step-pills" aria-label={t(lang, `Otočeno ${revealedCount} ze ${displaySlots.length}`, `Flipped ${revealedCount} of ${displaySlots.length}`)}>
            {cardStates.map((st, i) => (
              <span
                key={i}
                className={`q5-step-pill ${st === "revealed" ? "is-done" : st === "charging" ? "is-current" : ""}`}
              />
            ))}
          </div>
        ) : (
          <span />
        )}

        <div>
          {stage === "table" && !allRevealed && (
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={handleRevealAll}>
              <FastForward size={14} /> {t(lang, "Odhalit vše", "Reveal all")}
            </button>
          )}
          {stage === "sealed" && (
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onCancel} aria-label="Zavřít">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* ŘÁDEK 2: STŘEDOVÉ JEVIŠTĚ */}
      <div className="q5-stage-center">
        {/* FÁZE 1: ZAPEČETĚNÝ BALÍČEK */}
        {stage === "sealed" && (
          <motion.div
            className="q5-sealed-wrap"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
          >
            <div style={{ textAlign: "center" }}>
              <div className="q5-kicker" style={{ justifyContent: "center", color: "#F7D569" }}>
                <Flame size={14} /> {t(lang, "Rozpečetění", "Unsealing")}
              </div>
              <h2 className="q5-display" style={{ fontSize: 28, fontWeight: 900, margin: "4px 0 2px", color: "#FFFFFF" }}>
                {lang === "en" ? packMeta.labelEn : packMeta.labelCs}
              </h2>
            </div>

            <motion.button
              type="button"
              className={`q5-unseal-pedestal tier-${quality}`}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={animateSealSweepAndBreak}
              aria-label={t(lang, "Rozlomit voskovou pečeť", "Break Wax Seal")}
            >
              <img src={bundleImgSrc} alt={packMeta.labelCs} className="q5-unseal-img" />
              <div className="q5-unseal-beam" style={{ width: `${cutPct}%` }} aria-hidden="true" />
              <span className="q5-bundle-badge">{t(lang, "3 karty", "3 cards")}</span>
            </motion.button>

            <div
              ref={trackRef}
              className="q5-swipe-track"
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateCutFromPointer(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updateCutFromPointer(e.clientX);
              }}
              onPointerUp={() => {
                setDragging(false);
                if (cutPct >= 62 || (cutPct > 0 && cutPct < 16)) {
                  animateSealSweepAndBreak();
                } else {
                  setCutPct(0);
                }
              }}
            >
              <div className="q5-swipe-fill" style={{ width: `${cutPct}%` }} />
              <div
                className="q5-swipe-thumb"
                style={{ left: `calc(${Math.min(92, Math.max(8, cutPct))}% - 20px)` }}
                aria-hidden="true"
              >
                <WaxSealQ size={30} />
              </div>
              <span className="q5-swipe-text">
                {cutPct > 8 ? `${cutPct}%` : t(lang, "Přejeď po pečeti →", "Swipe seal →")}
              </span>
            </div>
          </motion.div>
        )}

        {/* FÁZE 2: ROZTRŽENÍ BALÍČKU & VÝHOZ 3 KARET NA STŮL */}
        {stage === "burst" && (
          <div className="q5-stage-fx" aria-hidden="true">
            <div className="q5-burst-shockwave" />
            <div className="q5-burst-flare" />

            <motion.div
              className="q5-split-half"
              style={{ clipPath: "inset(0 0 50% 0)" }}
              initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
              animate={{ y: -74, x: -14, rotate: -7, opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={bundleImgSrc} alt="" className="q5-unseal-img" />
            </motion.div>

            <motion.div
              className="q5-split-half"
              style={{ clipPath: "inset(50% 0 0 0)" }}
              initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
              animate={{ y: 74, x: 14, rotate: 7, opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={bundleImgSrc} alt="" className="q5-unseal-img" />
            </motion.div>

            {[-1, 0, 1].map((offset, idx) => (
              <motion.div
                key={idx}
                className="q5-burst-mini-card"
                initial={{ scale: 0.35, opacity: 0, x: 0, y: 12, rotate: 0 }}
                animate={{
                  scale: 1,
                  opacity: [0, 1, 1],
                  x: offset * 108,
                  y: 0,
                  rotate: offset * 4,
                }}
                transition={{ duration: 0.56, delay: 0.1 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="q5-tcg-frame" style={{ padding: 5 }}>
                  <div className="q5-cardback-surface">
                    <WaxSealQ size={52} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* FÁZE 3: 3 KARTY VEDLE SEBE — HRÁČ OTÁČÍ LIBOVOLNÉ POŘADÍ */}
        {stage === "table" && (
          <div className="q5-table-wrap">
            <div className="q5-table-row">
              {displaySlots.map((slot, idx) => (
                <TableFlipCard3D
                  key={`${slot.card.id}-${idx}`}
                  slot={slot}
                  slotIndex={idx}
                  flipState={cardStates[idx]}
                  allRevealed={allRevealed}
                  lang={lang}
                  onFlipRequest={(i, origin) => handleFlipSlot(i, origin)}
                  onFocusOrInspect={handleFocusOrInspect}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ŘÁDEK 3: STABILNÍ SPODNÍ PÁS */}
      <div className="q5-stage-footer">
        {stage === "sealed" && (
          <>
            <p style={{ margin: 0, fontSize: 13.5, color: "#E6D5B8", fontWeight: 600, textAlign: "center" }}>
              {lang === "en" ? packMeta.guaranteeEn : packMeta.guaranteeCs}
            </p>
            <button type="button" className="q5-btn q5-btn-wax" onClick={animateSealSweepAndBreak}>
              <Sparkles size={17} /> {t(lang, "Rozlomit voskovou pečeť", "Break Wax Seal")}
            </button>
          </>
        )}

        {stage === "burst" && (
          <p style={{ margin: 0, fontSize: 14.5, color: "#F7D569", fontWeight: 800 }}>
            {t(lang, "Pečeť prolomena…", "Seal broken…")}
          </p>
        )}

        {stage === "table" && (
          <AnimatePresence mode="wait">
            {allRevealed ? (
              <motion.div
                key="footer-complete"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, textAlign: "center" }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <p style={{ margin: 0, fontSize: 14, color: "#FFF4D4", fontWeight: 800 }}>
                    {dupCount > 0
                      ? t(
                          lang,
                          `Uloženo do sbírky · ${newCount} ${czPlural(newCount, "nová", "nové", "nových")} · ${dupCount} ${czPlural(dupCount, "duplikát ke směně", "duplikáty ke směně", "duplikátů ke směně")}`,
                          `Saved to Collection · ${newCount} new · ${dupCount} tradable ${dupCount === 1 ? "duplicate" : "duplicates"}`
                        )
                      : t(
                          lang,
                          `Uloženo do sbírky · ${newCount} ${czPlural(newCount, "nová karta", "nové karty", "nových karet")}`,
                          `Saved to Collection · ${newCount} new`
                        )}
                  </p>
                  <RewardStrip xp={25} size="sm" tone="dark" lang={lang} />
                  <span style={{ fontSize: 12, color: "#E2D1B3", fontWeight: 600 }}>
                    {dupCount > 0
                      ? t(
                          lang,
                          "Duplikáty můžeš vyměnit v Cechu nebo prodat za zlaťáky ve Sbírce.",
                          "Trade duplicates in the Guild or sell extras for coins in Collection."
                        )
                      : t(lang, "Klepnutím na libovolnou kartu otevřeš její detail a 10× lupu", "Tap any card to inspect its folio & 10× loupe")}
                  </span>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
                  {hasMorePacks && onOpenAnother && (
                    <button type="button" className="q5-btn q5-btn-gold" onClick={onOpenAnother}>
                      <PackageOpen size={17} /> {t(lang, "Otevřít další balíček", "Open Another Bundle")}
                    </button>
                  )}
                  <button
                    type="button"
                    className="q5-btn q5-btn-emerald"
                    onClick={() => {
                      playSoftClick();
                      onFinish();
                    }}
                  >
                    {t(lang, "Zpět do hry", "Back to Game")} <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ) : revealedCount === 0 ? (
              <motion.div
                key="footer-prompt"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, textAlign: "center" }}
              >
                <p style={{ margin: 0, fontSize: 14, color: "#FFF4D4", fontWeight: 800 }}>
                  {t(lang, "Klepni na libovolnou kartu a otoč ji v pořadí podle sebe", "Tap any card to flip them in any order you like")}
                </p>
                <span className="q5-pill gold" style={{ fontSize: 12 }}>
                  0 {t(lang, "ze 3 otočeno", "of 3 flipped")}
                </span>
              </motion.div>
            ) : (
              lastRevealedSlot && (
                <motion.div
                  key={`footer-slot-${lastRevealedIdx}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, maxWidth: 520, textAlign: "center" }}
                >
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap", justifyContent: "center", alignItems: "center" }}>
                    <span
                      className="q5-pill"
                      style={{
                        background: "rgba(43, 29, 18, 0.9)",
                        color: "#F7D569",
                        borderColor: "rgba(247, 213, 105, 0.45)",
                      }}
                    >
                      {rarityLabel(lastRevealedSlot.card.rarity, lang)}
                    </span>
                    <strong style={{ fontSize: 14, color: "#FFFFFF" }}>
                      {getCardTitle(lastRevealedSlot.card, lang)}
                    </strong>
                    {lastRevealedSlot.isNew ? (
                      <span className="q5-pill emerald">✦ {t(lang, "Nová", "New")}</span>
                    ) : (
                      <span className="q5-pill lapis">
                        <ArrowLeftRight size={12} /> {t(lang, "Duplikát · ke směně či prodeji", "Duplicate · trade or sell")}
                      </span>
                    )}
                  </div>

                  {lastTranslation && <p className="q5-reveal-translation">{lastTranslation}</p>}

                  <span style={{ fontSize: 12.5, color: "#E6D5B8", fontWeight: 700 }}>
                    {t(
                      lang,
                      `Otoč ještě ${remainingCount} ${czPlural(remainingCount, "kartu", "karty", "karet")}`,
                      `Flip ${remainingCount} more ${remainingCount === 1 ? "card" : "cards"}`
                    )}
                  </span>
                </motion.div>
              )
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
