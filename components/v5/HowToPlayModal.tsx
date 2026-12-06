"use client";
/* eslint-disable @next/next/no-img-element */

import { BookOpen, Grid3X3, Sparkles } from "lucide-react";
import type { Language } from "@/app/data/translations";
import ModalFrame from "./ModalFrame";
import { t } from "./model";

export default function HowToPlayModal({
  lang = "cs",
  onClose,
}: {
  lang?: Language;
  onClose: () => void;
}) {
  const steps = [
    {
      icon: Sparkles,
      color: "#C93B2B",
      title: t(lang, "1. Rozpečeť balíček karet", "1. Unseal a Card Bundle"),
      body: t(
        lang,
        "Každý den máš zdarma dvě Písařské složky. Zlomením pečeti získáš 3 autentické středověké kolofony z českých i evropských rukopisů.",
        "Open two free Scribal Quires every day. Break the seal to uncover 3 authentic medieval colophons."
      ),
    },
    {
      icon: BookOpen,
      color: "#2557A7",
      title: t(lang, "2. Splň denní výzvy", "2. Complete Daily Challenges"),
      body: t(
        lang,
        "Vyřeš krátké 3krokové lekce (Nálada písaře, Šifry a písmo) nebo Paleografickou lupu s 10× přiblížením. Za výhru dostaneš XP, zlaťáky a další balíčky.",
        "Play quick 3-step lessons or the 10× Paleographic Loupe to earn XP, coins, and rarer card bundles."
      ),
    },
    {
      icon: Grid3X3,
      color: "#7A3B99",
      title: t(lang, "3. Odkrývej iluminaci a mapu", "3. Uncover Illuminations & Map"),
      body: t(
        lang,
        "Za každé denní přihlášení se odkryje jeden čtverec vzácné 4×4 iluminace (12 historických děl) a v Univerzitním stacionáři dokoupíš pomůcky i balíčky.",
        "Each daily login uncovers one tile of the 4×4 illumination across 12 historical cycles."
      ),
    },
  ];

  return (
    <ModalFrame
      title={t(lang, "Jak se hraje", "How to Play")}
      maxWidth={540}
      onClose={onClose}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: 13,
            borderRadius: 18,
            background: "var(--surface-soft)",
            border: "2px solid var(--border-subtle)",
          }}
        >
          <img
            src="/illumination-rabbit.png"
            alt={t(lang, "Učený zajíc", "Learned Hare")}
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid var(--gold)",
              flexShrink: 0,
            }}
          />
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.48, fontWeight: 600 }}>
            {t(
              lang,
              "Všech 201 karet vychází ze skutečných středověkých rukopisů v katalogu FF UK a evropských knihoven.",
              "All 201 cards are based on real medieval manuscripts from European archives."
            )}
          </p>
        </div>

        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              style={{
                display: "flex",
                gap: 12,
                padding: 13,
                borderRadius: 16,
                background: "var(--surface)",
                border: "2px solid var(--border-subtle)",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: s.color,
                  color: "#FFFFFF",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={20} />
              </div>
              <div>
                <h3 className="q5-h2" style={{ fontSize: 15.5 }}>{s.title}</h3>
                <p style={{ margin: "3px 0 0", fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.48 }}>
                  {s.body}
                </p>
              </div>
            </div>
          );
        })}

        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4 }}>
          <button type="button" className="q5-btn q5-btn-emerald" onClick={onClose}>
            {t(lang, "Rozumím", "Got It")}
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
