"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { motion } from "framer-motion";
import type { Language } from "@/app/data/translations";
import type { PackQuality } from "@/app/levels";
import { PACK_META, t } from "./model";

const BUNDLE_ART_SRC: Record<PackQuality, string> = {
  standard: "/v5/bundle-charter.jpg",
  refined: "/v5/bundle-fascicle.jpg",
  masterwork: "/v5/bundle-codex.jpg",
};

export default function BundleArt({
  quality,
  size = "md",
  lang = "cs",
  torn = false,
  className = "",
}: {
  quality: PackQuality;
  size?: "sm" | "md" | "lg";
  lang?: Language;
  torn?: boolean;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = PACK_META[quality];
  const label = lang === "en" ? meta.labelEn : meta.labelCs;

  return (
    <div className={`q5-bundle tier-${quality} size-${size} ${torn ? "is-torn" : ""} ${className}`} aria-label={label}>
      <div className="q5-bundle-aura" aria-hidden="true" />
      <motion.div
        className="q5-bundle-card"
        whileHover={{ y: -5, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        animate={torn ? { scale: 1.06 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
      >
        {!imgFailed ? (
          <img
            src={BUNDLE_ART_SRC[quality]}
            alt={label}
            className="q5-bundle-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="q5-bundle-fallback">
            <span>📜</span>
          </div>
        )}

        {torn && <div className="q5-bundle-split-glow" aria-hidden="true" />}

        <span className="q5-bundle-badge">
          {t(lang, "3 karty", "3 cards")}
        </span>
      </motion.div>
    </div>
  );
}
