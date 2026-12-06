"use client";
/* eslint-disable @next/next/no-img-element */

import type { User } from "@supabase/supabase-js";
import { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Award,
  CalendarPlus,
  Check,
  Edit3,
  ExternalLink,
  Flame,
  Gift,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  Languages,
  LogIn,
  LogOut,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  Trophy,
  User as UserIcon,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  DEFAULT_ILLUMINATIONS,
  getIlluminationCentury,
  getIlluminationDescription,
  getIlluminationOrigin,
  getIlluminationTitle,
  type IlluminationMosaicItem,
} from "@/app/data/illuminations";
import type { Language } from "@/app/data/translations";
import {
  DEFAULT_TROPHIES,
  DEFAULT_TROPHY_CATEGORIES,
  TROPHY_DIFFICULTY_META,
  type TrophyCategoryItem,
  type TrophyItem,
} from "@/app/data/trophies";
import { getLevelProgress, getTitleForLevel } from "@/app/levels";
import {
  resolveAvatarSrc,
  t,
  type Card,
  type CardGift,
  type CardTrade,
  type LiveProfile,
  type V5State,
} from "../model";

export type GuildSubTab = "overview" | "trophies" | "gallery" | "league";
type LeaderboardSort = "xp" | "streak" | "puzzle" | "name";

export default function GuildScreen({
  state,
  cards,
  illuminations = DEFAULT_ILLUMINATIONS,
  trophiesCatalog = DEFAULT_TROPHIES,
  trophyCategories = DEFAULT_TROPHY_CATEGORIES,
  leaderboard,
  currentUser,
  currentProfile,
  pendingTrades,
  pendingGifts,
  soundOn,
  initialSubTab = "overview",
  onChangeGuestName,
  onUpdateIdentity,
  onSelectAvatar,
  onToggleSound,
  onToggleLang,
  onOpenHowToPlay,
  onOpenAuth,
  onLogout,
  onOpenChangePassword,
  onDeleteAccount,
  onInspectPlayer,
  onProposeTrade,
  onSendGift,
  onReviewTrade,
  onAcceptGift,
  onDeclineGift,
  onSimulateNextDay,
  onResetV5,
}: {
  state: V5State;
  cards: Card[];
  illuminations?: IlluminationMosaicItem[];
  trophiesCatalog?: TrophyItem[];
  trophyCategories?: TrophyCategoryItem[];
  leaderboard: LiveProfile[];
  currentUser: User | null;
  currentProfile: LiveProfile | null;
  pendingTrades: CardTrade[];
  pendingGifts: CardGift[];
  soundOn: boolean;
  initialSubTab?: GuildSubTab;
  onChangeGuestName: (name: string) => void;
  onUpdateIdentity: (displayName: string, username: string) => Promise<{ ok: boolean; error?: string }>;
  onSelectAvatar: (src: string) => void;
  onToggleSound: () => void;
  onToggleLang: () => void;
  onOpenHowToPlay: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenChangePassword: () => void;
  onDeleteAccount: () => Promise<void>;
  onInspectPlayer: (player: LiveProfile) => void;
  onProposeTrade: (player: LiveProfile) => void;
  onSendGift: (player: LiveProfile) => void;
  onReviewTrade: (trade: CardTrade) => void;
  onAcceptGift: (gift: CardGift) => Promise<void>;
  onDeclineGift: (gift: CardGift) => Promise<void>;
  onSimulateNextDay: () => void;
  onResetV5: () => void;
}) {
  const lang: Language = state.lang;
  const [subTab, setSubTab] = useState<GuildSubTab>(initialSubTab);
  const [trophyCategory, setTrophyCategory] = useState<string>("all");
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [nameDraft, setNameDraft] = useState(currentProfile?.display_name || state.scribeName);
  const [usernameDraft, setUsernameDraft] = useState(currentProfile?.username || "");
  const [identityError, setIdentityError] = useState("");
  const [identitySaving, setIdentitySaving] = useState(false);
  const [leagueSearch, setLeagueSearch] = useState("");
  const [leagueSort, setLeagueSort] = useState<LeaderboardSort>("xp");

  const isAdmin = currentProfile?.role === "admin";
  const isStaff = currentProfile?.role === "admin" || currentProfile?.role === "editor";
  const displayName = currentProfile?.display_name || state.scribeName;
  const lvl = getLevelProgress(state.xp);
  const rankTitle = getTitleForLevel(lvl.level, lang, currentProfile?.role);
  const uniqueOwned = Object.keys(state.collection).filter((k) => (state.collection[k] || 0) > 0).length;
  const mottoCard = state.mottoCardId
    ? cards.find((c) => String(c.id) === String(state.mottoCardId) || c.uuid === state.mottoCardId)
    : null;

  const avatarChoices = useMemo(() => {
    const base = [
      { id: "/illumination-rabbit.png", label: t(lang, "Učený zajíc", "Learned Hare") },
    ];
    for (const illum of illuminations) {
      if (state.gallery.includes(illum.id)) {
        base.push({ id: illum.source, label: getIlluminationTitle(illum, lang) });
      }
    }
    return base;
  }, [illuminations, state.gallery, lang]);

  const filteredTrophies = trophiesCatalog.filter(
    (tr) => trophyCategory === "all" || tr.category === trophyCategory
  );

  const rankedRows = useMemo(() => {
    const baseList = leaderboard.map((p) => {
      if (currentUser && p.id === currentUser.id) {
        return {
          ...p,
          display_name: displayName,
          xp: Math.max(p.xp, state.xp),
          streak: state.streak,
          puzzle_progress: state.puzzle,
          avatar_id: state.avatarArt || p.avatar_id || "/illumination-rabbit.png",
          isSelf: true,
        };
      }
      return { ...p, isSelf: false };
    });

    if (currentUser && !baseList.some((p) => p.id === currentUser.id)) {
      baseList.push({
        id: currentUser.id,
        username: currentProfile?.username || "scribe",
        display_name: displayName,
        xp: state.xp,
        coins: state.coins,
        streak: state.streak,
        puzzle_progress: state.puzzle,
        avatar_id: state.avatarArt || "/illumination-rabbit.png",
        role: currentProfile?.role || "player",
        motto_card_id: state.mottoCardId ? String(state.mottoCardId) : null,
        trophies: state.trophies,
        isSelf: true,
      });
    }

    const q = leagueSearch.trim().toLowerCase();
    const filtered = q
      ? baseList.filter(
          (r) =>
            (r.display_name || "").toLowerCase().includes(q) ||
            (r.username || "").toLowerCase().includes(q)
        )
      : baseList;

    return [...filtered].sort((a, b) => {
      if (leagueSort === "streak") return b.streak - a.streak || b.xp - a.xp;
      if (leagueSort === "puzzle") return b.puzzle_progress - a.puzzle_progress || b.xp - a.xp;
      if (leagueSort === "name") return (a.display_name || "").localeCompare(b.display_name || "", lang);
      return b.xp - a.xp || b.streak - a.streak;
    });
  }, [
    leaderboard,
    currentUser,
    currentProfile,
    displayName,
    state.xp,
    state.streak,
    state.puzzle,
    state.coins,
    state.avatarArt,
    state.mottoCardId,
    state.trophies,
    leagueSearch,
    leagueSort,
    lang,
  ]);

  const handleIdentitySave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIdentityError("");

    if (!currentUser) {
      if (nameDraft.trim()) onChangeGuestName(nameDraft.trim());
      setEditingIdentity(false);
      return;
    }

    setIdentitySaving(true);
    try {
      const res = await onUpdateIdentity(nameDraft, usernameDraft);
      if (!res.ok) {
        setIdentityError(res.error || t(lang, "Nepodařilo se uložit změny.", "Could not save changes."));
        return;
      }
      setEditingIdentity(false);
    } finally {
      setIdentitySaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* PŘÍCHOZÍ SMĚNY A DARY */}
      {pendingTrades.length > 0 && (
        <section className="q5-social-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ArrowLeftRight size={20} color="var(--gold-dark)" />
            <div>
              <div style={{ fontWeight: 900, fontSize: 15 }}>
                {t(
                  lang,
                  `Máš ${pendingTrades.length} nevyřízený návrh směny od ${pendingTrades[0].sender_name}`,
                  `Incoming trade offer from ${pendingTrades[0].sender_name} (${pendingTrades.length})`
                )}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)" }}>
                {t(lang, "Nabízí karty ze svého skriptoria.", "Inspect the offer and respond.")}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="q5-btn q5-btn-lapis q5-btn-sm"
            onClick={() => onReviewTrade(pendingTrades[0])}
          >
            {t(lang, "Zobrazit nabídku", "Inspect Offer")}
          </button>
        </section>
      )}

      {pendingGifts.length > 0 && (
        <section className="q5-social-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gift size={20} color="var(--wax)" />
            <div>
              <div style={{ fontWeight: 900, fontSize: 15 }}>
                {t(
                  lang,
                  `Dar od ${pendingGifts[0].sender_name}: ${pendingGifts[0].card_title}`,
                  `Gift from ${pendingGifts[0].sender_name}: ${pendingGifts[0].card_title}`
                )}
              </div>
              {pendingGifts[0].message && (
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", fontStyle: "italic" }}>
                  „{pendingGifts[0].message}“
                </div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="q5-btn q5-btn-ghost q5-btn-sm"
              onClick={() => onDeclineGift(pendingGifts[0])}
            >
              <X size={13} /> {t(lang, "Odmítnout", "Decline")}
            </button>
            <button
              type="button"
              className="q5-btn q5-btn-emerald q5-btn-sm"
              onClick={() => onAcceptGift(pendingGifts[0])}
            >
              <Check size={14} /> {t(lang, "Přijmout dar (+50 XP)", "Accept Gift (+50 XP)")}
            </button>
          </div>
        </section>
      )}

      {/* PROFILOVÝ BANNER PÍSAŘE */}
      <section className="q5-card-surface q5-profile-hero">
        <div className="q5-profile-avatar-wrap">
          <img src={resolveAvatarSrc(state.avatarArt, illuminations)} alt={displayName} />
        </div>

        <div style={{ flex: 1, minWidth: 220 }}>
          <span className="q5-kicker" style={{ color: "var(--gold-dark)" }}>
            <Award size={13} /> {t(lang, `Úroveň ${lvl.level} · ${rankTitle}`, `Level ${lvl.level} · ${rankTitle}`)}
          </span>

          {!editingIdentity ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 2 }}>
              <h1 className="q5-h1">{displayName}</h1>
              {currentProfile?.username && (
                <span className="q5-pill" style={{ fontSize: 12 }}>@{currentProfile.username}</span>
              )}
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                style={{ padding: "5px 9px" }}
                aria-label={t(lang, "Upravit jméno", "Edit name")}
                onClick={() => {
                  setNameDraft(displayName);
                  setUsernameDraft(currentProfile?.username || "");
                  setIdentityError("");
                  setEditingIdentity(true);
                }}
              >
                <Edit3 size={13} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleIdentitySave} style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
              {identityError && <div className="q5-auth-error">{identityError}</div>}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <input
                  type="text"
                  className="q5-input"
                  value={nameDraft}
                  maxLength={32}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder={t(lang, "Jméno písaře", "Display name")}
                  style={{ maxWidth: 210, padding: "7px 11px" }}
                />
                {currentUser && (
                  <input
                    type="text"
                    className="q5-input"
                    value={usernameDraft}
                    maxLength={30}
                    onChange={(e) => setUsernameDraft(e.target.value)}
                    placeholder="@username"
                    style={{ maxWidth: 180, padding: "7px 11px" }}
                  />
                )}
                <button type="submit" disabled={identitySaving} className="q5-btn q5-btn-emerald q5-btn-sm">
                  <Check size={14} /> {t(lang, "Uložit", "Save")}
                </button>
                <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={() => setEditingIdentity(false)}>
                  {t(lang, "Zrušit", "Cancel")}
                </button>
              </div>
            </form>
          )}

          {mottoCard && (
            <p className="q5-latin" style={{ margin: "4px 0 0", fontSize: 13.5, fontStyle: "italic", color: "var(--ink-2)" }}>
              „{mottoCard.quote}“
            </p>
          )}

          <div style={{ marginTop: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 800, color: "var(--ink-2)", marginBottom: 4 }}>
              <span>{state.xp} XP</span>
              <span>
                {lvl.currentXpInLevel}/{lvl.xpNeededForNextLevel} XP ({lvl.percent}%)
              </span>
            </div>
            <div className="q5-progress-track">
              <div className="q5-progress-fill gold" style={{ width: `${Math.max(4, lvl.percent)}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* PŘEPÍNAČ PODKARET CECHU */}
      <div className="q5-chip-scroller">
        {(
          [
            ["overview", t(lang, "Přehled & Účet", "Overview & Account")],
            ["trophies", `${t(lang, "Trofeje", "Trophies")} (${state.trophies.length}/${trophiesCatalog.length})`],
            ["gallery", `${t(lang, "Galerie 12 cyklů", "12-Cycle Gallery")} (${state.gallery.length}/${illuminations.length})`],
            ["league", `${t(lang, "Žebříček", "Leaderboard")} (${rankedRows.length})`],
          ] as [GuildSubTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`q5-chip ${subTab === id ? "active" : ""}`}
            onClick={() => setSubTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. PŘEHLED */}
      {subTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="q5-stats-grid">
            <div className="q5-meta-box">
              <span className="q5-kicker">{t(lang, "Sbírka kolofonů", "Colophons Owned")}</span>
              <strong style={{ fontSize: 22 }}>{uniqueOwned} / {cards.length}</strong>
            </div>
            <div className="q5-meta-box">
              <span className="q5-kicker">{t(lang, "Denní série", "Daily Streak")}</span>
              <strong style={{ fontSize: 22 }}>{state.streak} 🔥</strong>
            </div>
            <div className="q5-meta-box">
              <span className="q5-kicker">{t(lang, "Otevřených svazků", "Bundles Opened")}</span>
              <strong style={{ fontSize: 22 }}>{state.packsOpened}</strong>
            </div>
            <div className="q5-meta-box">
              <span className="q5-kicker">{t(lang, "Splněných výprav", "Quests Completed")}</span>
              <strong style={{ fontSize: 22 }}>{state.gamesPlayed}</strong>
            </div>
          </div>

          {/* ÚČET & ZABEZPEČENÍ */}
          <section className="q5-card-surface q5-account-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <h2 className="q5-h2" style={{ fontSize: 17.5 }}>
                <Shield size={16} color="var(--lapis)" style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                {t(lang, "Účet písaře", "Scribe Account")}
              </h2>
              {currentUser ? (
                <span className="q5-pill emerald" style={{ fontSize: 11.5 }}>
                  {currentUser.email}
                </span>
              ) : (
                <span className="q5-pill gold" style={{ fontSize: 11.5 }}>
                  {t(lang, "Lokální režim hosta", "Local Guest Mode")}
                </span>
              )}
            </div>

            {currentUser ? (
              <>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="q5-btn q5-btn-ghost q5-btn-sm"
                    onClick={() => {
                      setNameDraft(displayName);
                      setUsernameDraft(currentProfile?.username || "");
                      setIdentityError("");
                      setEditingIdentity(true);
                    }}
                  >
                    <Edit3 size={14} /> {t(lang, "Upravit jméno a @přezdívku", "Edit Name & Handle")}
                  </button>
                  <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onOpenChangePassword}>
                    <KeyRound size={14} /> {t(lang, "Změnit heslo", "Change Password")}
                  </button>
                  {isStaff && (
                    /* eslint-disable-next-line @next/next/no-html-link-for-pages */
                    <a href="/admin" className="q5-btn q5-btn-lapis q5-btn-sm" style={{ textDecoration: "none" }}>
                      <ExternalLink size={14} /> {t(lang, "Vstoupit do Studia", "Enter Admin Studio")}
                    </a>
                  )}
                  <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onLogout}>
                    <LogOut size={14} /> {t(lang, "Odhlásit se", "Sign Out")}
                  </button>
                </div>

                <div className="q5-danger-zone">
                  <span style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 600 }}>
                    {t(lang, "Nevratné odstranění účtu, sbírky i zpráv (GDPR).", "Permanently delete account, cards, and profile data.")}
                  </span>
                  <button type="button" className="q5-btn q5-btn-wax q5-btn-sm" onClick={onDeleteAccount}>
                    <Trash2 size={14} /> {t(lang, "Smazat účet", "Delete Account")}
                  </button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", maxWidth: 480, lineHeight: 1.48 }}>
                  {t(
                    lang,
                    "Hraješ jako host. Přihlas se pro uložení sbírky do cloudu, soutěžení v žebříčku a směnu karet s ostatními.",
                    "Playing in guest mode. Sign in to sync progress to the cloud, join the leaderboard, and trade cards."
                  )}
                </p>
                <button type="button" className="q5-btn q5-btn-emerald q5-btn-sm" onClick={onOpenAuth}>
                  <LogIn size={14} /> {t(lang, "Přihlásit se / Registrovat", "Sign In / Register")}
                </button>
              </div>
            )}
          </section>

          {/* ERB PROFILU */}
          <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <h2 className="q5-h2" style={{ fontSize: 17.5 }}>{t(lang, "Erb profilu", "Profile Emblem")}</h2>
              <span style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
                {t(lang, "Dokonči 16denní mozaiku pro další iluminace.", "Complete 16-day mosaics to unlock new emblems.")}
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {avatarChoices.map((av) => {
                const isSelected = resolveAvatarSrc(state.avatarArt, illuminations) === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    className={`q5-avatar-choice ${isSelected ? "active" : ""}`}
                    onClick={() => onSelectAvatar(av.id)}
                  >
                    <img src={av.id} alt={av.label} />
                    <span>{av.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* PŘEDVOLBY */}
          <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 className="q5-h2" style={{ fontSize: 17.5 }}>{t(lang, "Předvolby", "Preferences")}</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onToggleSound}>
                {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                {soundOn ? t(lang, "Zvuky zapnuty", "Sound On") : t(lang, "Zvuky ztlumeny", "Sound Muted")}
              </button>
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onToggleLang}>
                <Languages size={15} /> {lang === "cs" ? "Jazyk: Čeština" : "Language: English"}
              </button>
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onOpenHowToPlay}>
                <HelpCircle size={15} /> {t(lang, "Jak se hraje", "How to Play")}
              </button>
            </div>

            {isAdmin && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", paddingTop: 10, borderTop: "1.5px dashed var(--border-subtle)" }}>
                <span style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 700 }}>
                  {t(lang, "Nástroje správce skriptoria", "Admin Dev Controls")}
                </span>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button type="button" className="q5-btn q5-btn-lapis q5-btn-sm" onClick={onSimulateNextDay}>
                    <CalendarPlus size={15} /> {t(lang, "+1 den", "+1 Day")}
                  </button>
                  <button type="button" className="q5-btn q5-btn-wax q5-btn-sm" onClick={onResetV5}>
                    <RotateCcw size={15} /> {t(lang, "Resetovat postup", "Reset Progress")}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 2. TROFEJE */}
      {subTab === "trophies" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="q5-chip-scroller">
            <button
              type="button"
              className={`q5-chip ${trophyCategory === "all" ? "active" : ""}`}
              onClick={() => setTrophyCategory("all")}
            >
              {t(lang, "Všechny", "All")} ({trophiesCatalog.length})
            </button>
            {trophyCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`q5-chip ${trophyCategory === cat.id ? "active" : ""}`}
                onClick={() => setTrophyCategory(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{lang === "en" ? cat.label_en : cat.label_cs}</span>
              </button>
            ))}
          </div>

          <div className="q5-trophies-grid">
            {filteredTrophies.map((tr) => {
              const unlocked = state.trophies.includes(tr.id);
              const meta = TROPHY_DIFFICULTY_META[tr.difficulty];
              return (
                <div key={tr.id} className={`q5-card-surface q5-trophy-card ${unlocked ? "is-unlocked" : "is-locked"}`}>
                  <div className="q5-trophy-initial" style={{ background: unlocked ? meta.color : "rgba(43, 29, 18, 0.14)", color: unlocked ? "#FFFFFF" : "var(--ink-3)" }}>
                    {tr.initial}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" }}>
                      <h3 className="q5-h2" style={{ fontSize: 15.5 }}>{lang === "en" ? tr.title_en : tr.title}</h3>
                      <span className={`q5-pill ${unlocked ? "emerald" : ""}`} style={{ fontSize: 11 }}>
                        +{tr.xp} XP
                      </span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-2)", lineHeight: 1.42 }}>
                      {lang === "en" ? tr.text_en : tr.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. GALERIE 12 ILUMINACÍ */}
      {subTab === "gallery" && (
        <div className="q5-gallery-grid">
          {illuminations.map((illum) => {
            const done = state.gallery.includes(illum.id);
            const title = getIlluminationTitle(illum, lang);
            return (
              <div key={illum.id} className={`q5-card-surface q5-gallery-card ${done ? "is-done" : ""}`}>
                <div className="q5-gallery-thumb">
                  <img src={illum.source} alt={title} style={{ opacity: done ? 1 : 0.45, filter: done ? "none" : "grayscale(0.7)" }} />
                  <span className="q5-gallery-cycle">
                    {done ? `✓ ${t(lang, "Dokončeno", "Complete")}` : t(lang, `Cyklus ${illum.cycle}`, `Cycle ${illum.cycle}`)}
                  </span>
                </div>
                <div>
                  <h3 className="q5-h2" style={{ fontSize: 16 }}>{title}</h3>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 700, marginTop: 2 }}>
                    {getIlluminationOrigin(illum, lang)} · {getIlluminationCentury(illum, lang)}
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.45 }}>
                    {getIlluminationDescription(illum, lang)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. ŽEBŘÍČEK HRÁČŮ A SMĚNA */}
      {subTab === "league" && (
        <section className="q5-card-surface" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <h2 className="q5-h2" style={{ fontSize: 18.5 }}>
              <Trophy size={18} color="#D9941A" style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
              {t(lang, "Cechovní žebříček", "Guild Leaderboard")}
            </h2>
            <span className="q5-pill gold">
              {rankedRows.length} {t(lang, "písařů", "scribes")}
            </span>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <div className="q5-search-wrap" style={{ flex: 1, minWidth: 180 }}>
              <Search size={14} color="var(--ink-3)" />
              <input
                type="text"
                className="q5-search-input"
                value={leagueSearch}
                onChange={(e) => setLeagueSearch(e.target.value)}
                placeholder={t(lang, "Hledat písaře nebo @přezdívku…", "Search scribe or @handle…")}
              />
            </div>

            <select
              className="q5-select"
              value={leagueSort}
              onChange={(e) => setLeagueSort(e.target.value as LeaderboardSort)}
              aria-label={t(lang, "Řadit podle", "Sort by")}
            >
              <option value="xp">{t(lang, "Řadit: XP", "Sort: XP")}</option>
              <option value="streak">{t(lang, "Řadit: Série", "Sort: Streak")}</option>
              <option value="puzzle">{t(lang, "Řadit: Mozaika", "Sort: Mosaic")}</option>
              <option value="name">{t(lang, "Řadit: Jméno", "Sort: Name")}</option>
            </select>
          </div>

          {rankedRows.length === 0 ? (
            <div className="q5-meta-box" style={{ textAlign: "center", padding: 20 }}>
              {t(lang, "Žádní písaři neodpovídají vyhledávání.", "No scribes match this filter.")}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {rankedRows.map((row, idx) => (
                <div key={row.id} className={`q5-league-row ${row.isSelf ? "is-self" : ""}`}>
                  <span className="q5-league-rank">
                    {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}.`}
                  </span>
                  <img
                    src={resolveAvatarSrc(row.avatar_id, illuminations)}
                    alt={row.display_name || row.username}
                    className="q5-league-avatar"
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ fontWeight: 800, fontSize: 14.5 }}>
                        {row.display_name || row.username}
                      </span>
                      {row.isSelf && (
                        <span className="q5-pill emerald" style={{ fontSize: 10.5, padding: "2px 7px" }}>
                          {t(lang, "Ty", "You")}
                        </span>
                      )}
                      {row.role === "admin" && (
                        <span className="q5-pill gold" style={{ fontSize: 10.5, padding: "2px 7px" }}>
                          👑
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
                      @{row.username} · {t(lang, `Úroveň ${getLevelProgress(row.xp).level}`, `Level ${getLevelProgress(row.xp).level}`)} ·{" "}
                      <Flame size={11} style={{ display: "inline", verticalAlign: "middle" }} /> {row.streak} · {row.puzzle_progress}/16
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span className="q5-pill lapis">{row.xp} XP</span>
                    <button
                      type="button"
                      className="q5-btn q5-btn-ghost q5-btn-sm"
                      onClick={() => onInspectPlayer(row)}
                      title={t(lang, "Profil hráče", "View profile")}
                    >
                      <UserIcon size={13} />
                    </button>
                    {currentUser && !row.isSelf && (
                      <>
                        <button
                          type="button"
                          className="q5-btn q5-btn-lapis q5-btn-sm"
                          onClick={() => onProposeTrade(row)}
                          title={t(lang, "Navrhnout směnu", "Propose Trade")}
                        >
                          <ArrowLeftRight size={13} />
                        </button>
                        <button
                          type="button"
                          className="q5-btn q5-btn-gold q5-btn-sm"
                          onClick={() => onSendGift(row)}
                          title={t(lang, "Poslat dar", "Send Gift")}
                        >
                          <Gift size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TICHÝ ODKAZ NA KONCI PROFILU */}
      <div style={{ textAlign: "center", paddingTop: 4 }}>
        <span style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
          <ImageIcon size={12} style={{ display: "inline", verticalAlign: "text-bottom", marginRight: 4 }} />
          {t(lang, "Všechny prameny z katalogu FF UK", "All sources indexed from FF UK")}
        </span>
      </div>
    </div>
  );
}
