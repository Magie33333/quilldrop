"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

export default function WaxSealQ({
  size = 72,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 84 84"
        width={size}
        height={size}
        className={`q5-wax-seal-svg ${className}`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="v5-seal-fallback-q" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#E65D49" />
            <stop offset="70%" stopColor="#9E2116" />
            <stop offset="100%" stopColor="#4F0E08" />
          </radialGradient>
        </defs>
        <path
          d="M42 5 C49 4 55 9 61 11 C68 13 74 20 73 28 C78 35 79 44 74 51 C76 59 69 66 62 69 C56 76 47 79 40 75 C32 78 22 74 18 67 C10 62 7 54 10 46 C6 39 8 29 14 23 C16 15 24 10 33 10 C36 7 39 5 42 5 Z"
          fill="url(#v5-seal-fallback-q)"
          stroke="#4A1009"
          strokeWidth="2.2"
        />
        <circle cx="42" cy="42" r="22" fill="none" stroke="rgba(247, 213, 105, 0.65)" strokeWidth="1.6" />
        <text x="42" y="50" textAnchor="middle" fill="#FFF4D4" fontSize="24" fontWeight="700" fontFamily="Georgia, serif">
          Q
        </text>
      </svg>
    );
  }

  return (
    <img
      src="/v5/wax-seal-q.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`q5-wax-seal-img ${className}`}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}
