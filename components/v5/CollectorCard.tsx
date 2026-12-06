"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Lock, MapPin, Sparkles } from "lucide-react";
import { getCardPlace, getCardTitle, type Language } from "@/app/data/translations";
import CardArt from "./CardArt";
import { rarityLabel, type Card } from "./model";
import WaxSealQ from "./WaxSealQ";

export default function CollectorCard({
  card,
  lang = "cs",
  owned = 0,
  locked = false,
  badge,
  interactive = true,
  flipped = false,
  flatForReveal = false,
  onClick,
  className = "",
}: {
  card: Card;
  lang?: Language;
  owned?: number;
  locked?: boolean;
  badge?: "new";
  interactive?: boolean;
  flipped?: boolean;
  flatForReveal?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rClass = `r-${card.rarity.toLowerCase()}`;
  const title = getCardTitle(card, lang);
  const place = getCardPlace(card.place, lang);
  const isShowingBack = locked || flipped;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springPx = useSpring(px, { stiffness: 320, damping: 26 });
  const springPy = useSpring(py, { stiffness: 320, damping: 26 });
  const rotateY = useTransform(springPx, [0, 1], [-9, 9]);
  const rotateX = useTransform(springPy, [0, 1], [9, -9]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!interactive || e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    px.set(nx);
    py.set(ny);
    const el = cardRef.current;
    el.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
    el.classList.add("is-tilting");
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    if (!cardRef.current) return;
    const el = cardRef.current;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.classList.remove("is-tilting");
  };

  const frontFaceContent = (
    <div className="q5-tcg-frame">
      <span className="q5-tcg-mount tl" aria-hidden="true" />
      <span className="q5-tcg-mount tr" aria-hidden="true" />
      <span className="q5-tcg-mount bl" aria-hidden="true" />
      <span className="q5-tcg-mount br" aria-hidden="true" />

      <div className="q5-tcg-surface">
        <div className="q5-tcg-rubric-bar">
          <span className="q5-tcg-rarity-rubric">
            <span>❖</span>
            {rarityLabel(card.rarity, lang)}
          </span>
          <span className="q5-tcg-year">{card.year ? `A.D. ${card.year}` : "—"}</span>
        </div>

        <div className="q5-tcg-art-box">
          {!locked && <CardArt card={card} alt={title} eager useThumb />}
          {!locked && badge === "new" && (
            <span className="q5-tcg-new">{lang === "en" ? "NEW" : "NOVÁ"}</span>
          )}
        </div>

        <div className="q5-tcg-body">
          <h4 className="q5-tcg-title">{title}</h4>
          <p className="q5-tcg-quote">
            <span className="q5-pilcrow" aria-hidden="true">¶</span>
            „{card.quote}“
          </p>
          <div className="q5-tcg-meta">
            <span className="q5-tcg-place">
              <MapPin size={10} />
              <span>{place}</span>
            </span>
            <span>#{card.id}</span>
          </div>
        </div>

        {!locked && owned > 1 && <span className="q5-tcg-dup">×{owned}</span>}
        <div className="q5-tcg-holo" aria-hidden="true" />
        <div className="q5-tcg-glare" aria-hidden="true" />
      </div>
    </div>
  );

  if (flatForReveal) {
    return (
      <div
        className={`q5-tcg ${rClass} in-reveal-face ${className}`}
        aria-label={`${title} (${card.rarity})`}
      >
        {frontFaceContent}
      </div>
    );
  }

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={interactive ? { y: -3, scale: 1.015 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      style={interactive && !isShowingBack ? { rotateX, rotateY } : undefined}
      className={`q5-tcg ${rClass} ${locked ? "is-locked" : ""} ${isShowingBack ? "is-flipped" : ""} ${className}`}
      aria-label={
        locked
          ? `${rarityLabel(card.rarity, lang)} (${lang === "en" ? "Undiscovered" : "Neobjeveno"})`
          : `${title} (${card.rarity})`
      }
    >
      <div className="q5-tcg-inner">
        {/* LÍC: Kožená vazba, mosazné rohy a ručně linkovaný pergamen */}
        <div className="q5-tcg-face">
          {frontFaceContent}
        </div>

        {/* RUB */}
        <div className="q5-tcg-face q5-tcg-back">
          <div className="q5-tcg-frame">
            {locked ? (
              <div className="q5-slot-locked-surface">
                <span className="q5-slot-corner tl" aria-hidden="true">❖</span>
                <span className="q5-slot-corner tr" aria-hidden="true">❖</span>
                <span className="q5-slot-corner bl" aria-hidden="true">❖</span>
                <span className="q5-slot-corner br" aria-hidden="true">❖</span>
                <div className="q5-slot-locked-crest">
                  <Lock size={19} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-v5-serif), Georgia, serif",
                    fontSize: 12,
                    fontWeight: 700,
                    textAlign: "center",
                    color: "#7D5E3C",
                  }}
                >
                  {rarityLabel(card.rarity, lang)}
                </span>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: "#9C7E5A" }}>
                  #{card.id}
                </span>
              </div>
            ) : (
              <div className="q5-cardback-surface">
                <span className="q5-cardback-corner tl" aria-hidden="true" />
                <span className="q5-cardback-corner tr" aria-hidden="true" />
                <span className="q5-cardback-corner bl" aria-hidden="true" />
                <span className="q5-cardback-corner br" aria-hidden="true" />
                <WaxSealQ size={68} />
                <span
                  style={{
                    fontFamily: "var(--font-v5-serif), Georgia, serif",
                    fontSize: 12.5,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#FDE68A",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Sparkles size={12} color="#F7D569" />
                  {rarityLabel(card.rarity, lang)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.button>
  );
}
