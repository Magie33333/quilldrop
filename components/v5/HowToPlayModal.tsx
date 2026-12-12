"use client";
/* eslint-disable @next/next/no-img-element */

import { BookOpen, Coins, Grid3X3, Sparkles } from "lucide-react";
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
        "Vyřeš krátké výzvy (Nálada písaře, Šifry a písmo) nebo Paleografickou lupu s 10× přiblížením. Za výhru dostaneš XP, zlaťáky i vzácnější balíčky.",
        "Complete short challenges or the 10× Paleographic Loupe to earn XP, gold coins, and rarer card bundles."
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
            src="/illuminations/claricia-initial-q.jpg"
            alt={t(lang, "Claricia v iniciále ‚Q‘", "Claricia in Initial 'Q'")}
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
              "Všechny sběratelské karty vycházejí ze skutečných středověkých rukopisů v katalogu FF UK a evropských knihoven.",
              "All collector cards come from authentic medieval manuscripts in Charles University (FF UK) and European archives."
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

        <div className="q5-howto-economy">
          <div className="q5-howto-eco-col">
            <div className="q5-howto-eco-head xp">
              <Sparkles size={14} /> {t(lang, "Za co získáš XP (úrovně)", "How you earn XP (levels)")}
            </div>
            <ul>
              <li>{t(lang, "Rozpečetění balíčku: +25 XP", "Unseal a bundle: +25 XP")}</li>
              <li>{t(lang, "Výzvy & lupa: +45 / +70 / +110 XP", "Challenges & loupe: +45 / +70 / +110 XP")}</li>
              <li>{t(lang, "Denní kvíz (5 faktů): +30 XP (+10 XP za pokus)", "Daily 5-fact quiz: +30 XP (+10 XP try)")}</li>
              <li>{t(lang, "Denní truhla (3 cíle): +40 XP", "Daily chest (3 goals): +40 XP")}</li>
              <li>{t(lang, "Trofeje, Cech (směny/dary) a 16/16 iluminace", "Trophies, Guild trades/gifts & 16/16 mosaic")}</li>
            </ul>
            <p className="q5-howto-eco-note">
              {t(lang, "Každá nová úroveň ti zdarma přidá +1 Královský kodex.", "Every level-up awards a free Royal Codex.")}
            </p>
          </div>

          <div className="q5-howto-eco-col">
            <div className="q5-howto-eco-head coins">
              <Coins size={14} /> {t(lang, "Za co získáš zlaťáky", "How you earn gold coins")}
            </div>
            <ul>
              <li>{t(lang, "Prodej duplikátů ve Sbírce: +15 až +180 dle vzácnosti (nebo směna v Cechu)", "Sell extra duplicates in Collection: +15 to +180 by rarity (or trade in Guild)")}</li>
              <li>{t(lang, "Denní truhla (3 cíle): +50", "Daily chest (3 goals): +50")}</li>
              <li>{t(lang, "Denní kvíz (5 faktů): +45 + balíček", "Daily 5-fact quiz: +45 + bundle")}</li>
              <li>{t(lang, "Výzvy & lupa: +25 / +35 / +50 (trénink +10)", "Challenges & loupe: +25 / +35 / +50 (practice +10)")}</li>
            </ul>
            <p className="q5-howto-eco-note">
              {t(lang, "Zlaťáky utratíš ve Stacionáři za balíčky a ochranné štíty.", "Spend coins in the Stationer on bundles and shields.")}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4 }}>
          <button type="button" className="q5-btn q5-btn-emerald" onClick={onClose}>
            {t(lang, "Rozumím", "Got It")}
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
