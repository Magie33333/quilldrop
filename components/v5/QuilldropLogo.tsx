"use client";
/* eslint-disable @next/next/no-img-element */

export default function QuilldropLogo({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className={`q5-logo ${compact ? "is-compact" : ""}`}>
      <img
        src="/v5/quilldrop-q-initial.png"
        alt="Q"
        className="q5-logo-initial"
      />
      <span className="q5-logo-wordmark">
        <span className="q5-logo-lapis">uill</span>
        <span className="q5-logo-gold">drop</span>
      </span>
    </div>
  );
}
