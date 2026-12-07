"use client";

import { Coins, PackageOpen, Sparkles } from "lucide-react";
import type { Language } from "@/app/data/translations";
import type { PackQuality } from "@/app/levels";
import { czPlural, PACK_META, t } from "./model";

export type RewardBadgeSize = "xs" | "sm" | "md";
export type RewardBadgeTone = "light" | "dark";

export function formatCoinsLabel(amount: number, lang: Language = "cs", compact = false): string {
  if (compact) return `+${amount}`;
  if (lang === "en") return `+${amount} ${amount === 1 ? "coin" : "coins"}`;
  return `+${amount} ${czPlural(amount, "zlaťák", "zlaťáky", "zlaťáků")}`;
}

export function RewardBadge({
  kind,
  amount = 0,
  packQuality = "standard",
  packCount = 1,
  size = "sm",
  tone = "light",
  lang = "cs",
}: {
  kind: "xp" | "coins" | "pack";
  amount?: number;
  packQuality?: PackQuality;
  packCount?: number;
  size?: RewardBadgeSize;
  tone?: RewardBadgeTone;
  lang?: Language;
}) {
  const iconSize = size === "xs" ? 11.5 : size === "md" ? 15 : 13;
  const darkClass = tone === "dark" ? "is-dark" : "";

  if (kind === "xp") {
    if (amount <= 0) return null;
    return (
      <span className={`q5-rwd xp size-${size} ${darkClass}`}>
        <Sparkles size={iconSize} />
        <span>+{amount} XP</span>
      </span>
    );
  }

  if (kind === "coins") {
    if (amount <= 0) return null;
    return (
      <span
        className={`q5-rwd coins size-${size} ${darkClass}`}
        title={lang === "en" ? `${amount} gold coins` : `${amount} cechovních zlaťáků`}
      >
        <Coins size={iconSize} />
        <span>{formatCoinsLabel(amount, lang, size === "xs")}</span>
      </span>
    );
  }

  const meta = PACK_META[packQuality];
  const label = lang === "en" ? meta.labelEn : meta.labelCs;
  return (
    <span className={`q5-rwd pack tier-${packQuality} size-${size} ${darkClass}`}>
      <PackageOpen size={iconSize} />
      <span>+{packCount} {label}</span>
    </span>
  );
}

export function RewardStrip({
  xp,
  coins,
  pack,
  packCount = 1,
  size = "sm",
  tone = "light",
  lang = "cs",
  className = "",
}: {
  xp?: number;
  coins?: number;
  pack?: PackQuality;
  packCount?: number;
  size?: RewardBadgeSize;
  tone?: RewardBadgeTone;
  lang?: Language;
  className?: string;
}) {
  const hasPack = Boolean(pack && packCount > 0);
  const hasCoins = Boolean(coins && coins > 0);
  const hasXp = Boolean(xp && xp > 0);
  if (!hasPack && !hasCoins && !hasXp) return null;

  return (
    <div className={`q5-rwd-strip ${className}`.trim()}>
      {hasPack && pack && (
        <RewardBadge kind="pack" packQuality={pack} packCount={packCount} size={size} tone={tone} lang={lang} />
      )}
      {hasCoins && coins && (
        <RewardBadge kind="coins" amount={coins} size={size} tone={tone} lang={lang} />
      )}
      {hasXp && xp && (
        <RewardBadge kind="xp" amount={xp} size={size} tone={tone} lang={lang} />
      )}
    </div>
  );
}
