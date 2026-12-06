"use client";

import { Coins, Compass, Grid3X3, Shield, Sparkles, Store, Zap } from "lucide-react";
import type { Language } from "@/app/data/translations";
import { getDailyStationerStock, STATIONER_PRICES, type PackQuality } from "@/app/levels";
import BundleArt from "../BundleArt";
import { PACK_META, STATIONER_UTILITIES, t, type StationerUtilityId, type V5State } from "../model";

export default function BundlesScreen({
  state,
  onOpenPack,
  onBuyPack,
  onBuyUtility,
  onGoToPath,
}: {
  state: V5State;
  onOpenPack: (quality: PackQuality, source: "daily" | "bonus") => void;
  onBuyPack: (quality: PackQuality) => void;
  onBuyUtility: (id: StationerUtilityId) => void;
  onGoToPath: () => void;
}) {
  const lang: Language = state.lang;
  const tiers: PackQuality[] = ["standard", "refined", "masterwork"];
  const dailyStock = getDailyStationerStock(state.lastDate);

  const countForTier = (tier: PackQuality) => {
    const bonus = state.bonusPacks.filter((p) => p === tier).length;
    return tier === "standard" ? state.dailyPacksLeft + bonus : bonus;
  };

  const utilityIcons: Record<StationerUtilityId, typeof Shield> = {
    "streak-shield": Shield,
    "extra-quest": Zap,
    "mosaic-tile": Grid3X3,
  };

  const utilityAccents: Record<StationerUtilityId, string> = {
    "streak-shield": "var(--lapis)",
    "extra-quest": "var(--emerald)",
    "mosaic-tile": "var(--plum)",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      {/* ZÓNA 1: SJEDNOCENÉ BALÍČKY KARET + RYCHLÝ NÁKUP ZE STACIONÁŘE */}
      <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h1 className="q5-h1">{t(lang, "Balíčky karet", "Card Bundles")}</h1>
            <p style={{ margin: "3px 0 0", fontSize: 13.5, color: "var(--ink-2)" }}>
              {t(lang, "Rozpečeť balíčky ze stolu nebo dokup další z denní nabídky stacionáře.", "Unseal bundles you own or buy today's stock from the Stationer.")}
            </p>
          </div>
          <span className="q5-pill gold">
            <Coins size={14} /> {state.coins} {t(lang, "zlaťáků", "coins")}
          </span>
        </div>

        <div className="q5-bundles-grid">
          {tiers.map((tier) => {
            const meta = PACK_META[tier];
            const available = countForTier(tier);
            const canOpenDaily = tier === "standard" && state.dailyPacksLeft > 0;
            const source: "daily" | "bonus" = canOpenDaily ? "daily" : "bonus";

            const price = STATIONER_PRICES[tier];
            const stockTotal = dailyStock[tier];
            const bought = state.marketPurchases[tier] || 0;
            const stockRemaining = Math.max(0, stockTotal - bought);
            const canAfford = state.coins >= price;

            return (
              <div key={tier} className={`q5-bundle-shelf-card tier-${tier}`}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: meta.accent }}>
                    {meta.latinName} ·{" "}
                    {stockTotal === 0
                      ? t(lang, "dnes není", "not today")
                      : t(lang, `sklad ${stockRemaining}/${stockTotal}`, `stock ${stockRemaining}/${stockTotal}`)}
                  </span>
                  <span className={`q5-pill ${available > 0 ? "emerald" : ""}`}>
                    {available > 0 ? t(lang, `Máš ${available}×`, `${available} ready`) : t(lang, "0 ks", "0 left")}
                  </span>
                </div>

                <BundleArt quality={tier} size="md" lang={lang} />

                <div style={{ textAlign: "center" }}>
                  <h2 className="q5-h2" style={{ fontSize: 19 }}>{lang === "en" ? meta.labelEn : meta.labelCs}</h2>
                  <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-2)", lineHeight: 1.45 }}>
                    {lang === "en" ? meta.descEn : meta.descCs}
                  </p>
                </div>

                <span className="q5-pill lapis" style={{ fontSize: 11.5 }}>
                  ✦ {lang === "en" ? meta.guaranteeEn : meta.guaranteeCs}
                </span>

                <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%", marginTop: "auto" }}>
                  {available > 0 ? (
                    <button
                      type="button"
                      className="q5-btn q5-btn-wax"
                      style={{ width: "100%" }}
                      onClick={() => onOpenPack(tier, source)}
                    >
                      <Sparkles size={16} /> {t(lang, "Rozpečetit", "Unseal")}
                    </button>
                  ) : stockRemaining > 0 && canAfford ? (
                    <button
                      type="button"
                      className="q5-btn q5-btn-gold"
                      style={{ width: "100%" }}
                      onClick={() => onBuyPack(tier)}
                    >
                      <Coins size={15} /> {t(lang, `Koupit za ${price} 🪙`, `Buy for ${price} 🪙`)}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="q5-btn q5-btn-ghost"
                      style={{ width: "100%" }}
                      onClick={onGoToPath}
                    >
                      <Compass size={15} /> {t(lang, "Získat ve výzvě", "Earn in Challenges")}
                    </button>
                  )}

                  {available > 0 && (
                    <button
                      type="button"
                      className="q5-btn q5-btn-ghost q5-btn-sm"
                      disabled={stockRemaining <= 0 || !canAfford}
                      style={{ width: "100%" }}
                      onClick={() => onBuyPack(tier)}
                    >
                      <Coins size={13} />
                      {stockRemaining <= 0
                        ? t(lang, "Ve stacionáři vyprodáno", "Sold out today")
                        : !canAfford
                          ? t(lang, `Dokoupit (${price} 🪙)`, `Buy another (${price} 🪙)`)
                          : t(lang, `Dokoupit za ${price} 🪙`, `Buy extra (${price} 🪙)`)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ZÓNA 2: UNIVERZITNÍ STACIONÁŘ — POMŮCKY (DUOLINGO SHOP STYL) */}
      <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h2 className="q5-h2" style={{ fontSize: 21, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Store size={20} color="var(--lapis)" />
              {t(lang, "Univerzitní stacionář · Pomůcky", "University Stationer · Utilities")}
            </h2>
            <p style={{ margin: "3px 0 0", fontSize: 13, color: "var(--ink-2)" }}>
              {t(lang, "Pomůcky za nasbírané zlaťáky: ochrana série, pokusy navíc a dílky iluminace.", "Spend earned gold coins on streak protection, extra attempts, or mosaic reveals.")}
            </p>
          </div>
        </div>

        <div className="q5-utility-grid">
          {STATIONER_UTILITIES.map((util) => {
            const Icon = utilityIcons[util.id];
            const accent = utilityAccents[util.id];
            const canAfford = state.coins >= util.price;
            const boughtMosaic = util.id === "mosaic-tile" && state.dailyMosaicBoostBought;
            const disabled = !canAfford || boughtMosaic;

            return (
              <div key={util.id} className="q5-card-surface q5-utility-card">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div className="q5-utility-icon" style={{ background: accent }}>
                    <Icon size={22} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 className="q5-h2" style={{ fontSize: 16.5 }}>
                      {lang === "en" ? util.labelEn : util.labelCs}
                    </h3>
                    {util.id === "streak-shield" && (
                      <span className="q5-pill lapis" style={{ fontSize: 11, marginTop: 3 }}>
                        {t(lang, `Vlastníš: ${state.streakShields}×`, `Owned: ${state.streakShields}×`)}
                      </span>
                    )}
                    {util.id === "extra-quest" && (
                      <span className="q5-pill emerald" style={{ fontSize: 11, marginTop: 3 }}>
                        {t(lang, `Dnes pokusů: ${state.gamesLeft}`, `Today's tries: ${state.gamesLeft}`)}
                      </span>
                    )}
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: 13, color: "var(--ink-2)", lineHeight: 1.46, flex: 1 }}>
                  {lang === "en" ? util.descEn : util.descCs}
                </p>

                <button
                  type="button"
                  className={`q5-btn ${!disabled ? "q5-btn-gold" : "q5-btn-ghost"}`}
                  disabled={disabled}
                  onClick={() => onBuyUtility(util.id)}
                  style={{ width: "100%" }}
                >
                  <Coins size={15} />
                  {boughtMosaic
                    ? t(lang, "Dnes již zakoupeno ✓", "Bought Today ✓")
                    : !canAfford
                      ? t(lang, `Chybí ${util.price - state.coins} 🪙 (${util.price} 🪙)`, `Need ${util.price} 🪙`)
                      : t(lang, `Koupit za ${util.price} 🪙`, `Buy for ${util.price} 🪙`)}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
