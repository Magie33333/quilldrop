"use client";
/* eslint-disable @next/next/no-img-element */

import type { User } from "@supabase/supabase-js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Compass,
  ExternalLink,
  HelpCircle,
  Languages,
  LibraryBig,
  LogIn,
  LogOut,
  MapPinned,
  PackageOpen,
  Shield,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import "@/app/v5/v5.css";
import {
  isSoundEnabled,
  playCoinClink,
  playParchmentFlip,
  playSealCrack,
  playSoftClick,
  playTriumphFanfare,
  setSoundEnabled,
} from "@/app/audio";
import { DEFAULT_CURIOS, mergeCuriosWithDefaults, pickDailyCurioQuizSet, type Curio } from "@/app/data/curios";
import {
  DEFAULT_ILLUMINATIONS,
  getIlluminationTitle,
  getStoredIlluminations,
  type IlluminationMosaicItem,
} from "@/app/data/illuminations";
import { DEFAULT_QUESTIONS, type QuestionData } from "@/app/data/questions.generated";
import { getScriptoriumForCard } from "@/app/data/scriptoria";
import { getCardTitle } from "@/app/data/translations";
import {
  DEFAULT_TROPHIES,
  DEFAULT_TROPHY_CATEGORIES,
  getStoredTrophies,
  getStoredTrophyCategories,
  type TrophyCategoryItem,
  type TrophyItem,
} from "@/app/data/trophies";
import { getDailyStationerStock, getLevelProgress, STATIONER_PRICES, type PackQuality } from "@/app/levels";
import { getSecureDate, syncServerTime } from "@/app/security";
import { supabase } from "@/lib/supabase";
import AuthModal from "./AuthModal";
import CardDetailModal from "./CardDetailModal";
import ChangePasswordModal from "./ChangePasswordModal";
import CurioQuizModal from "./CurioQuizModal";
import DailyPieceModal from "./DailyPieceModal";
import GiftModal from "./GiftModal";
import HowToPlayModal from "./HowToPlayModal";
import PackOpeningModal from "./PackOpeningModal";
import PlayerProfileModal from "./PlayerProfileModal";
import QuestSessionModal from "./QuestSessionModal";
import QuilldropLogo from "./QuilldropLogo";
import { formatCoinsLabel, RewardStrip } from "./RewardPills";
import TradeModal from "./TradeModal";
import TradeReviewModal from "./TradeReviewModal";
import {
  deleteUserAccount,
  fetchIncomingSocial,
  fetchLeaderboardProfiles,
  fetchLiveCards,
  fetchLiveQuestions,
  hasSeenDailyPopupToday,
  loadCloudUserData,
  loadLocalSignedState,
  markDailyPopupSeenToday,
  saveLocalSignedState,
  sendCardGift,
  sendCardTrade,
  syncStateToSupabase,
  updateCardGiftStatus,
  updateCardTradeStatus,
  updateProfileIdentity,
} from "./liveBackend";
import {
  advanceMosaic,
  applyDailyRolloverDetailed,
  buildQuestSession,
  createEmptyPlayerState,
  createGuestState,
  DEFAULT_AVATAR_SRC,
  DEFAULT_V5_STATS,
  evaluateNewTrophies,
  getCardSellValue,
  getExtraDuplicatesSummary,
  getLocalIsoDate,
  getOwnedCardCount,
  mapGeneratedCards,
  PACK_META,
  resolveCollectionKey,
  rollPackCards,
  STATIONER_UTILITIES,
  t,
  type Card,
  type CardGift,
  type CardTrade,
  type DailyRolloverOutcome,
  type GameKind,
  type LiveProfile,
  type RolledSlot,
  type StationerUtilityId,
  type Tab,
  type TradeItem,
  type V5State,
  type V5Stats,
} from "./model";
import AtlasScreen from "./screens/AtlasScreen";
import BundlesScreen from "./screens/BundlesScreen";
import CodexScreen from "./screens/CodexScreen";
import GuildScreen, { type GuildSubTab } from "./screens/GuildScreen";
import PathScreen from "./screens/PathScreen";
import TrophiesScreen from "./screens/TrophiesScreen";

const CONFETTI_COLORS = ["#F0B429", "#C93B2B", "#2D8A56", "#2557A7", "#7A3B99"];

const DESKTOP_NAV_ITEMS: { id: Tab; cs: string; en: string; icon: typeof Compass }[] = [
  { id: "home", cs: "Hrát", en: "Play", icon: Compass },
  { id: "packs", cs: "Balíčky", en: "Bundles", icon: PackageOpen },
  { id: "album", cs: "Sbírka", en: "Collection", icon: LibraryBig },
  { id: "trophies", cs: "Úspěchy", en: "Achievements", icon: Trophy },
  { id: "map", cs: "Mapa", en: "Map", icon: MapPinned },
  { id: "profile", cs: "Profil", en: "Profile", icon: Award },
];

const MOBILE_NAV_ITEMS: { id: Tab; cs: string; en: string; icon: typeof Compass }[] = [
  { id: "home", cs: "Hrát", en: "Play", icon: Compass },
  { id: "packs", cs: "Balíčky", en: "Bundles", icon: PackageOpen },
  { id: "album", cs: "Sbírka", en: "Collection", icon: LibraryBig },
  { id: "map", cs: "Mapa", en: "Map", icon: MapPinned },
  { id: "profile", cs: "Profil", en: "Profile", icon: Award },
];

function mergeStatsWithTime(prevStats: Partial<V5Stats> | undefined): V5Stats {
  const now = new Date();
  const h = now.getHours();
  const d = now.getDay();
  return {
    ...DEFAULT_V5_STATS,
    ...(prevStats || {}),
    morningScribe: Boolean(prevStats?.morningScribe) || (h >= 5 && h < 8),
    sundayScribe: Boolean(prevStats?.sundayScribe) || d === 0,
  };
}

export default function QuilldropApp() {
  const initialStaticCards = useMemo(() => mapGeneratedCards(), []);
  const [allCards, setAllCards] = useState<Card[]>(initialStaticCards);
  const [questionsBank, setQuestionsBank] = useState<QuestionData[]>(DEFAULT_QUESTIONS);
  const [curiosCatalog, setCuriosCatalog] = useState<Curio[]>(DEFAULT_CURIOS);
  const [illuminations, setIlluminations] = useState<IlluminationMosaicItem[]>(DEFAULT_ILLUMINATIONS);
  const [trophiesCatalog, setTrophiesCatalog] = useState<TrophyItem[]>(DEFAULT_TROPHIES);
  const [trophyCategories, setTrophyCategories] = useState<TrophyCategoryItem[]>(DEFAULT_TROPHY_CATEGORIES);

  const [state, setState] = useState<V5State>(() => createGuestState(initialStaticCards, "", { deterministic: true }));
  const [hydrated, setHydrated] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentProfile, setCurrentProfile] = useState<LiveProfile | null>(null);
  const [leaderboard, setLeaderboard] = useState<LiveProfile[]>([]);
  const [pendingTrades, setPendingTrades] = useState<CardTrade[]>([]);
  const [pendingGifts, setPendingGifts] = useState<CardGift[]>([]);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [changePasswordState, setChangePasswordState] = useState<{ open: boolean; forced: boolean }>({
    open: false,
    forced: false,
  });
  const [showDailyPopup, setShowDailyPopup] = useState(false);
  const [dailyRolloverOutcome, setDailyRolloverOutcome] = useState<DailyRolloverOutcome | null>(null);
  const [curioQuizSet, setCurioQuizSet] = useState<Curio[] | null>(null);

  const [tab, setTab] = useState<Tab>("home");
  const [guildSubTab, setGuildSubTab] = useState<GuildSubTab>("overview");
  const [soundOn, setSoundOn] = useState(true);
  const [toast, setToast] = useState("");
  const [rewardBanner, setRewardBanner] = useState<{
    id: number;
    title: string;
    subtitle?: string;
    xp?: number;
    coins?: number;
    pack?: PackQuality;
    packCount?: number;
    tone?: "gold" | "emerald" | "lapis";
  } | null>(null);
  const [hudDelta, setHudDelta] = useState<{
    id: number;
    xp?: number;
    coins?: number;
    packs?: number;
  } | null>(null);
  const rewardAnimIdRef = useRef(0);
  const [showHowTo, setShowHowTo] = useState(false);
  const [inspectedCard, setInspectedCard] = useState<Card | null>(null);
  const [atlasFocusPlaceId, setAtlasFocusPlaceId] = useState<string | null>(null);

  const [inspectingPlayer, setInspectingPlayer] = useState<LiveProfile | null>(null);
  const [tradeModalState, setTradeModalState] = useState<{
    recipient: LiveProfile;
    initialOffer?: TradeItem[];
    initialRequest?: TradeItem[];
    parentTradeId?: string;
  } | null>(null);
  const [reviewingTrade, setReviewingTrade] = useState<CardTrade | null>(null);
  const [giftRecipient, setGiftRecipient] = useState<LiveProfile | null>(null);

  const packSessionIdRef = useRef(0);
  const committedSessionIdRef = useRef<number | null>(null);
  const [packSession, setPackSession] = useState<{
    sessionId: number;
    quality: PackQuality;
    source: "daily" | "bonus";
    slots: RolledSlot[];
  } | null>(null);

  const [questSession, setQuestSession] = useState<{
    kind: GameKind;
    questions: QuestionData[];
    isPractice: boolean;
  } | null>(null);

  const allCardsRef = useRef<Card[]>(allCards);
  const illuminationsRef = useRef<IlluminationMosaicItem[]>(illuminations);
  const currentUserRef = useRef<User | null>(null);
  const cloudUuidsRef = useRef<Set<string>>(new Set());
  const guestDismissedAuthRef = useRef(false);
  const dismissedPasswordNoticeRef = useRef(false);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateRef = useRef<V5State>(state);
  const lastVisibilitySyncRef = useRef<number>(0);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    allCardsRef.current = allCards;
  }, [allCards]);

  useEffect(() => {
    illuminationsRef.current = illuminations;
  }, [illuminations]);

  useEffect(() => {
    currentUserRef.current = currentUser;
  }, [currentUser]);

  const flushCloudSync = useCallback(async (snapshot: V5State, userOverride?: User | null) => {
    const user = userOverride !== undefined ? userOverride : currentUserRef.current;
    saveLocalSignedState(snapshot, user?.id);
    if (user?.id) {
      await syncStateToSupabase(user.id, snapshot, allCardsRef.current, cloudUuidsRef.current);
    }
  }, []);

  const hydrateCloudSession = useCallback(
    async (user: User, cardsList: Card[]) => {
      const todayStr = getSecureDate() || getLocalIsoDate();
      const cloud = await loadCloudUserData(user, cardsList, todayStr, illuminationsRef.current);
      cloudUuidsRef.current = cloud.cloudUuids;
      setCurrentProfile(cloud.profile);
      setPendingTrades(cloud.pendingTrades);
      setPendingGifts(cloud.pendingGifts);
      setDailyRolloverOutcome(cloud.rollover);
      setState(cloud.mergedState);
      saveLocalSignedState(cloud.mergedState, user.id);

      if (cloud.rollover.kind !== "same-day") {
        await syncStateToSupabase(user.id, cloud.mergedState, cardsList, cloud.cloudUuids);
      }

      const profiles = await fetchLeaderboardProfiles();
      if (profiles.length > 0) setLeaderboard(profiles);
    },
    []
  );

  // Hlavní boot sekvence: časový server, lokální katalogy, Supabase auth, živé karty a otázky
  useEffect(() => {
    document.body.classList.add("qv5-active");
    let mounted = true;

    const boot = async () => {
      setSoundOn(isSoundEnabled());

      const storedIllums = getStoredIlluminations();
      const storedTrophies = getStoredTrophies();
      const storedCategories = getStoredTrophyCategories();
      let storedCurios = DEFAULT_CURIOS;
      try {
        const rawCurios = localStorage.getItem("quilldrop-curios");
        if (rawCurios) {
          const parsedCurios = JSON.parse(rawCurios);
          if (Array.isArray(parsedCurios) && parsedCurios.length > 0) {
            storedCurios = mergeCuriosWithDefaults(parsedCurios as Curio[]);
          }
        }
      } catch {
        // Ignorovat neplatné curios
      }

      if (!mounted) return;
      setIlluminations(storedIllums);
      illuminationsRef.current = storedIllums;
      setTrophiesCatalog(storedTrophies);
      setTrophyCategories(storedCategories);
      setCuriosCatalog(storedCurios);

      await syncServerTime();
      if (!mounted) return;

      const todayStr = getSecureDate() || getLocalIsoDate();

      // Paralelní načtení živých karet, otázek a stávající Auth relace
      const [liveCardsRes, sessionRes, profilesRes] = await Promise.all([
        fetchLiveCards(),
        supabase.auth.getSession(),
        fetchLeaderboardProfiles(),
      ]);
      if (!mounted) return;

      let combinedCards = liveCardsRes.cards;
      const liveQRes = await fetchLiveQuestions(combinedCards);
      if (!mounted) return;

      if (liveQRes.extraCards.length > 0) {
        const existingUuids = new Set(combinedCards.map((c) => c.uuid).filter(Boolean));
        const dedupedExtra = liveQRes.extraCards.filter((c) => c.uuid && !existingUuids.has(c.uuid));
        if (dedupedExtra.length > 0) {
          combinedCards = [...combinedCards, ...dedupedExtra];
        }
      }

      allCardsRef.current = combinedCards;
      setAllCards(combinedCards);
      setQuestionsBank(liveQRes.questions);
      if (profilesRes.length > 0) setLeaderboard(profilesRes);

      const sessionUser = sessionRes.data.session?.user || null;
      if (sessionUser) {
        setCurrentUser(sessionUser);
        currentUserRef.current = sessionUser;
        setShowAuthModal(false);
        await hydrateCloudSession(sessionUser, combinedCards);
        if (sessionUser.user_metadata?.must_change_password && !dismissedPasswordNoticeRef.current) {
          setChangePasswordState({ open: true, forced: true });
        }
      } else {
        setCurrentUser(null);
        currentUserRef.current = null;
        setCurrentProfile(null);
        const guestLoaded = loadLocalSignedState(undefined, combinedCards, todayStr, storedIllums);
        setDailyRolloverOutcome(guestLoaded.rollover);
        setState(guestLoaded.state);
        if (!guestDismissedAuthRef.current) {
          setShowAuthModal(true);
        }
      }

      if (mounted) {
        setAuthChecking(false);
        setHydrated(true);
      }
    };

    void boot();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT" || !session?.user) {
        setCurrentUser(null);
        currentUserRef.current = null;
        setCurrentProfile(null);
        setPendingTrades([]);
        setPendingGifts([]);
        cloudUuidsRef.current.clear();
        const todayStr = getSecureDate() || getLocalIsoDate();
        const guestLoaded = loadLocalSignedState(
          undefined,
          allCardsRef.current,
          todayStr,
          illuminationsRef.current
        );
        setDailyRolloverOutcome(guestLoaded.rollover);
        setState(guestLoaded.state);
        if (event === "SIGNED_OUT") {
          setShowAuthModal(true);
        }
        return;
      }

      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        setCurrentUser(session.user);
        currentUserRef.current = session.user;
        setShowAuthModal(false);
        await hydrateCloudSession(session.user, allCardsRef.current);
        if (session.user.user_metadata?.must_change_password && !dismissedPasswordNoticeRef.current) {
          setChangePasswordState({ open: true, forced: true });
        }
      }
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
      document.body.classList.remove("qv5-active");
    };
  }, [hydrateCloudSession]);

  // Lokální podpis + debounced synchronizace se Supabase
  useEffect(() => {
    if (!hydrated) return;
    saveLocalSignedState(state, currentUser?.id);

    if (currentUser?.id) {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        void syncStateToSupabase(currentUser.id, state, allCardsRef.current, cloudUuidsRef.current);
      }, 1000);
    }

    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [state, hydrated, currentUser]);

  // Kontrola přechodu dne při návratu do otevřené záložky (půlnoc / další den)
  useEffect(() => {
    if (!hydrated) return;
    const onVisibility = async () => {
      if (document.visibilityState !== "visible") return;
      const nowMs = Date.now();
      if (nowMs - lastVisibilitySyncRef.current < 60_000) return;
      lastVisibilitySyncRef.current = nowMs;

      await syncServerTime(true);
      const todayStr = getSecureDate() || getLocalIsoDate();
      const prevSnapshot = stateRef.current;
      if (!prevSnapshot.lastDate || prevSnapshot.lastDate === todayStr) return;

      const outcome = applyDailyRolloverDetailed(prevSnapshot, todayStr, illuminationsRef.current);
      if (outcome.kind === "same-day") return;

      setDailyRolloverOutcome(outcome);
      setState(outcome.nextState);
      void flushCloudSync(outcome.nextState);
      if (outcome.nextState.hasSeenTutorial) {
        setShowDailyPopup(true);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [hydrated, flushCloudSync]);

  // Denní popup iluminace a první tutoriál po přihlášení
  useEffect(() => {
    if (!hydrated || authChecking || showAuthModal || changePasswordState.open) return;
    if (currentUser && !state.hasSeenTutorial) {
      const raf = requestAnimationFrame(() => setShowHowTo(true));
      return () => cancelAnimationFrame(raf);
    }
    const todayStr = getSecureDate() || getLocalIsoDate();
    if (
      !showHowTo &&
      state.hasSeenTutorial &&
      !hasSeenDailyPopupToday(currentUser?.id, todayStr) &&
      state.lastDailyPopupDate !== todayStr
    ) {
      const raf = requestAnimationFrame(() => setShowDailyPopup(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [
    hydrated,
    authChecking,
    showAuthModal,
    changePasswordState.open,
    showHowTo,
    currentUser,
    state.hasSeenTutorial,
    state.lastDailyPopupDate,
  ]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 3400);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!rewardBanner) return;
    const timer = setTimeout(() => setRewardBanner(null), 3800);
    return () => clearTimeout(timer);
  }, [rewardBanner]);

  useEffect(() => {
    if (!hudDelta) return;
    const timer = setTimeout(() => setHudDelta(null), 2200);
    return () => clearTimeout(timer);
  }, [hudDelta]);

  const validTrophyIdSet = useMemo(() => new Set(trophiesCatalog.map((tr) => tr.id)), [trophiesCatalog]);
  const unlockedTrophiesCount = useMemo(
    () => (state.trophies || []).filter((id) => validTrophyIdSet.has(id)).length,
    [state.trophies, validTrophyIdSet]
  );

  // Jednorázová tichá synchronizace starších trofejí (v3 -> v4) s aktuálním katalogem po načtení karet
  const reconciledTrophiesRef = useRef(false);
  useEffect(() => {
    if (!hydrated || allCards.length === 0 || reconciledTrophiesRef.current) return;
    reconciledTrophiesRef.current = true;
    setState((prev) => {
      const pruned = (prev.trophies || []).filter((id) => validTrophyIdSet.has(id));
      const { unlocked, nextTrophies, nextTimestamps, bonusXp, bonusCoins } = evaluateNewTrophies(
        { ...prev, trophies: pruned },
        allCards,
        undefined,
        trophiesCatalog
      );
      if (pruned.length === (prev.trophies || []).length && unlocked.length === 0) {
        return prev;
      }
      const next: V5State = {
        ...prev,
        xp: prev.xp + bonusXp,
        coins: prev.coins + bonusCoins,
        trophies: nextTrophies,
        trophyTimestamps: nextTimestamps,
      };
      void flushCloudSync(next);
      return next;
    });
  }, [hydrated, allCards, trophiesCatalog, validTrophyIdSet, flushCloudSync]);

  const lang = state.lang;
  const totalPacksAvailable = state.dailyPacksLeft + state.bonusPacks.length;
  const pendingSocialCount = pendingTrades.length + pendingGifts.length;
  const currentCurio =
    curiosCatalog[state.curioIndex % Math.max(1, curiosCatalog.length)] || DEFAULT_CURIOS[0];
  const levelInfo = getLevelProgress(state.xp);
  const isAdmin = currentProfile?.role === "admin";
  const isStaff = currentProfile?.role === "admin" || currentProfile?.role === "editor";

  const switchTab = (next: Tab) => {
    playSoftClick();
    setTab(next);
    if (next === "map" && !state.stats?.visitedMap) {
      setState((prev) => ({
        ...prev,
        stats: { ...DEFAULT_V5_STATS, ...(prev.stats || {}), visitedMap: true },
      }));
    }
    if (next === "profile" && currentUser?.id) {
      void Promise.all([fetchLeaderboardProfiles(), fetchIncomingSocial(currentUser.id)]).then(
        ([profiles, social]) => {
          if (profiles.length > 0) setLeaderboard(profiles);
          setPendingTrades(social.trades);
          setPendingGifts(social.gifts);
        }
      );
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const commitStateWithTrophies = (
    producer: (prev: V5State) => V5State,
    extraContext?: { loupeMaxUsed?: boolean; gameMode?: string; accuracy?: number; packQuality?: string },
    explicitToast?: string,
    flushImmediately = false,
    rewardMeta?: {
      title?: string;
      subtitle?: string;
      pack?: PackQuality;
      packCount?: number;
      tone?: "gold" | "emerald" | "lapis";
      isPurchase?: boolean;
    }
  ) => {
    let computedSnapshot: V5State | null = null;
    let pendingToastMsg = "";
    let pendingFanfareRarity: "Legendary" | "Epic" | null = null;
    let pendingDeltaXp = 0;
    let pendingDeltaCoins = 0;
    let pendingDeltaPacks = 0;
    let pendingPackQuality: PackQuality | undefined;
    let pendingBannerTitle = "";
    let pendingBannerSubtitle = "";
    let pendingBannerTone: "gold" | "emerald" | "lapis" = rewardMeta?.tone || "gold";

    setState((prev) => {
      const next = producer(prev);
      const { unlocked, nextTrophies, nextTimestamps, bonusXp, bonusCoins } = evaluateNewTrophies(
        next,
        allCards,
        extraContext,
        trophiesCatalog
      );
      const prevLevel = getLevelProgress(prev.xp).level;
      const finalXp = next.xp + bonusXp;
      const finalCoins = next.coins + bonusCoins;
      const finalLevel = getLevelProgress(finalXp).level;
      const levelUps = Math.max(0, finalLevel - prevLevel);
      const finalBonusPacks = [...next.bonusPacks];
      if (levelUps > 0) {
        for (let i = 0; i < levelUps; i++) {
          finalBonusPacks.push("masterwork");
        }
      }

      pendingDeltaXp = Math.max(0, finalXp - prev.xp);
      pendingDeltaCoins = Math.max(0, finalCoins - prev.coins);
      const addedPacks = finalBonusPacks.length - prev.bonusPacks.length;
      pendingDeltaPacks = !rewardMeta?.isPurchase && addedPacks > 0 ? addedPacks : 0;

      if (unlocked.length > 0) {
        const firstT = unlocked[0];
        pendingFanfareRarity = "Legendary";
        pendingBannerTitle = `🏆 ${t(next.lang, "Nový úspěch", "Achievement Unlocked")}: ${next.lang === "en" ? firstT.title_en : firstT.title}`;
        pendingBannerSubtitle = rewardMeta?.title || "";
        pendingBannerTone = "emerald";
        pendingPackQuality = levelUps > 0 ? "masterwork" : rewardMeta?.pack;
      } else if (levelUps > 0) {
        pendingFanfareRarity = "Epic";
        pendingBannerTitle = `⭐ ${t(next.lang, `Nová úroveň ${finalLevel}!`, `Reached Level ${finalLevel}!`)}`;
        pendingBannerSubtitle = rewardMeta?.title || t(next.lang, "Odměna: Královský kodex zdarma", "Reward: Free Royal Codex");
        pendingBannerTone = "lapis";
        pendingPackQuality = "masterwork";
      } else if (rewardMeta?.title) {
        pendingBannerTitle = rewardMeta.title;
        pendingBannerSubtitle = rewardMeta.subtitle || "";
        pendingPackQuality = rewardMeta.pack || (pendingDeltaPacks > 0 ? finalBonusPacks[finalBonusPacks.length - 1] : undefined);
      } else if (!rewardMeta?.isPurchase && (pendingDeltaXp > 0 || pendingDeltaCoins > 0 || pendingDeltaPacks > 0)) {
        pendingBannerTitle = t(next.lang, "Odměna připsána!", "Reward Earned!");
        pendingPackQuality = rewardMeta?.pack || (pendingDeltaPacks > 0 ? finalBonusPacks[finalBonusPacks.length - 1] : undefined);
      } else if (explicitToast) {
        pendingToastMsg = explicitToast;
      }

      computedSnapshot = {
        ...next,
        xp: finalXp,
        coins: finalCoins,
        trophies: nextTrophies,
        trophyTimestamps: nextTimestamps,
        bonusPacks: finalBonusPacks,
      };
      return computedSnapshot;
    });

    queueMicrotask(() => {
      if (pendingFanfareRarity) playTriumphFanfare(pendingFanfareRarity);
      if (pendingDeltaXp > 0 || pendingDeltaCoins > 0 || pendingDeltaPacks > 0) {
        rewardAnimIdRef.current += 1;
        const animId = rewardAnimIdRef.current;
        setHudDelta({
          id: animId,
          xp: pendingDeltaXp || undefined,
          coins: pendingDeltaCoins || undefined,
          packs: pendingDeltaPacks || undefined,
        });
        if (pendingBannerTitle) {
          setRewardBanner({
            id: animId,
            title: pendingBannerTitle,
            subtitle: pendingBannerSubtitle || undefined,
            xp: pendingDeltaXp || undefined,
            coins: pendingDeltaCoins || undefined,
            pack: pendingPackQuality,
            packCount: rewardMeta?.packCount || (pendingDeltaPacks > 0 ? pendingDeltaPacks : undefined),
            tone: pendingBannerTone,
          });
        }
      } else if (pendingBannerTitle) {
        rewardAnimIdRef.current += 1;
        setRewardBanner({
          id: rewardAnimIdRef.current,
          title: pendingBannerTitle,
          subtitle: pendingBannerSubtitle || undefined,
          tone: pendingBannerTone,
        });
      } else if (pendingToastMsg) {
        setToast(pendingToastMsg);
      }
      if (flushImmediately && computedSnapshot) void flushCloudSync(computedSnapshot);
    });
  };

  const handleOpenPack = (quality: PackQuality, source: "daily" | "bonus") => {
    const slots = rollPackCards(allCards, quality, state.collection);
    if (!slots.length) return;
    playSoftClick();
    packSessionIdRef.current += 1;
    setPackSession({
      sessionId: packSessionIdRef.current,
      quality,
      source,
      slots,
    });
  };

  const handleCommitPackSession = (
    sessionId: number,
    quality: PackQuality,
    source: "daily" | "bonus",
    slots: RolledSlot[]
  ) => {
    if (committedSessionIdRef.current === sessionId) return;
    committedSessionIdRef.current = sessionId;

    const newCardsCount = slots.filter((s) => s.isNew).length;
    const dupCount = slots.filter((s) => !s.isNew).length;

    commitStateWithTrophies(
      (prev) => {
        const nextCollection = { ...prev.collection };
        for (const s of slots) {
          const key = resolveCollectionKey(nextCollection, s.card);
          nextCollection[key] = (nextCollection[key] || 0) + 1;
        }
        const nextBonus = [...prev.bonusPacks];
        let nextDaily = prev.dailyPacksLeft;
        if (source === "daily" && nextDaily > 0) {
          nextDaily -= 1;
        } else {
          const idx = nextBonus.indexOf(quality);
          if (idx >= 0) nextBonus.splice(idx, 1);
          else if (nextDaily > 0) nextDaily -= 1;
        }
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          packsOpened: prev.packsOpened + 1,
          xp: prev.xp + 25,
          dailyPacksLeft: nextDaily,
          bonusPacks: nextBonus,
          collection: nextCollection,
          dailyGoals: { ...prev.dailyGoals, openedPack: true },
          stats: {
            ...baseStats,
            standardOpened: baseStats.standardOpened + (quality === "standard" ? 1 : 0),
            refinedOpened: baseStats.refinedOpened + (quality === "refined" ? 1 : 0),
            masterworkOpened: baseStats.masterworkOpened + (quality === "masterwork" ? 1 : 0),
            allDupPacks: baseStats.allDupPacks + (newCardsCount === 0 && slots.length >= 3 ? 1 : 0),
          },
        };
      },
      { packQuality: quality },
      undefined,
      true,
      {
        title: t(lang, "Balíček rozpečetěn!", "Bundle Unsealed!"),
        subtitle:
          dupCount > 0
            ? t(
                lang,
                `${newCardsCount} nových · ${dupCount} duplikátů do sbírky (ke směně či prodeji)`,
                `${newCardsCount} new · ${dupCount} duplicates kept (trade or sell)`
              )
            : t(lang, `${newCardsCount} nových kolofonů do sbírky`, `${newCardsCount} new colophons added`),
        tone: "gold",
      }
    );
  };

  const handleSellDuplicateCard = (card: Card, quantity = 1) => {
    const current = getOwnedCardCount(state.collection, card);
    const maxSellable = Math.max(0, current - 1);
    const qty = Math.min(Math.max(1, Math.floor(quantity)), maxSellable);
    if (qty <= 0) return;

    const unitPrice = getCardSellValue(card.rarity);
    playCoinClink();
    const cardTitle = getCardTitle(card, lang);

    commitStateWithTrophies(
      (prev) => {
        const key = resolveCollectionKey(prev.collection, card);
        const cur = prev.collection[key] || 0;
        const safeQty = Math.min(qty, Math.max(0, cur - 1));
        if (safeQty <= 0) return prev;
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          coins: prev.coins + safeQty * unitPrice,
          collection: {
            ...prev.collection,
            [key]: cur - safeQty,
          },
          stats: {
            ...baseStats,
            duplicatesSold: baseStats.duplicatesSold + safeQty,
          },
        };
      },
      undefined,
      undefined,
      true,
      {
        title: t(lang, "Duplikát prodán!", "Duplicate Sold!"),
        subtitle: t(
          lang,
          `${qty}× ${cardTitle} · 1 kopie zůstává ve sbírce`,
          `${qty}× ${cardTitle} · 1 copy kept in collection`
        ),
        tone: "gold",
      }
    );
  };

  const handleSellAllDuplicates = (targetCards?: Card[], scopeLabel?: string): boolean => {
    const pool = targetCards && targetCards.length > 0 ? targetCards : allCards;
    const summary = getExtraDuplicatesSummary(pool, state.collection);
    if (summary.extraCopiesCount <= 0) return false;

    const scopeSuffix = scopeLabel ? ` (${scopeLabel})` : "";
    const confirmed = window.confirm(
      t(
        lang,
        scopeLabel
          ? `Opravdu chceš prodat ${summary.extraCopiesCount} přebytečných duplikátů${scopeSuffix} za +${summary.totalSellCoins} zlaťáků?\n\nOd každé karty ti zůstane 1 kopie ve sbírce. Prodané duplikáty už nepůjde vyměnit v Cechu.`
          : `Opravdu chceš prodat všech ${summary.extraCopiesCount} přebytečných duplikátů za +${summary.totalSellCoins} zlaťáků?\n\nOd každé karty ti zůstane 1 kopie ve sbírce. Prodané duplikáty už nepůjde vyměnit v Cechu.`,
        scopeLabel
          ? `Sell ${summary.extraCopiesCount} extra duplicates${scopeSuffix} for +${summary.totalSellCoins} gold coins?\n\n1 copy of every card stays in your collection. Sold duplicates can no longer be traded in the Guild.`
          : `Sell all ${summary.extraCopiesCount} extra duplicates for +${summary.totalSellCoins} gold coins?\n\n1 copy of every card stays in your collection. Sold duplicates can no longer be traded in the Guild.`
      )
    );
    if (!confirmed) return false;

    playCoinClink();
    commitStateWithTrophies(
      (prev) => {
        const nextCollection = { ...prev.collection };
        const seen = new Set<string>();
        let earned = 0;
        let soldQty = 0;

        for (const c of pool) {
          const dedupeKey = String(c.id);
          if (seen.has(dedupeKey)) continue;
          seen.add(dedupeKey);

          const key = resolveCollectionKey(nextCollection, c);
          const cur = nextCollection[key] || 0;
          const extra = Math.max(0, cur - 1);
          if (extra > 0) {
            nextCollection[key] = 1;
            earned += extra * getCardSellValue(c.rarity);
            soldQty += extra;
          }
        }

        if (earned <= 0) return prev;
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          coins: prev.coins + earned,
          collection: nextCollection,
          stats: {
            ...baseStats,
            duplicatesSold: baseStats.duplicatesSold + soldQty,
          },
        };
      },
      undefined,
      undefined,
      true,
      {
        title: t(lang, "Duplikáty prodány!", "Duplicates Sold!"),
        subtitle: t(
          lang,
          `${summary.extraCopiesCount} karet navíc${scopeSuffix} proměněno na zlaťáky (1× z každé zůstalo)`,
          `${summary.extraCopiesCount} extra copies${scopeSuffix} sold (1× of each kept)`
        ),
        tone: "gold",
      }
    );
    return true;
  };

  const handleOpenBestPack = () => {
    if (state.bonusPacks.includes("masterwork")) {
      handleOpenPack("masterwork", "bonus");
    } else if (state.bonusPacks.includes("refined")) {
      handleOpenPack("refined", "bonus");
    } else if (state.dailyPacksLeft > 0) {
      handleOpenPack("standard", "daily");
    } else if (state.bonusPacks.includes("standard")) {
      handleOpenPack("standard", "bonus");
    } else {
      switchTab("packs");
    }
  };

  const handleBuyFromStationer = (tier: PackQuality) => {
    const price = STATIONER_PRICES[tier];
    const stock = getDailyStationerStock(state.lastDate);
    const remaining = Math.max(0, stock[tier] - (state.marketPurchases[tier] || 0));
    if (remaining <= 0 || state.coins < price) return;

    playSealCrack();
    playCoinClink();
    const meta = PACK_META[tier];
    commitStateWithTrophies(
      (prev) => {
        const nextCoins = prev.coins - price;
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          coins: nextCoins,
          bonusPacks: [...prev.bonusPacks, tier],
          marketPurchases: {
            ...prev.marketPurchases,
            [tier]: (prev.marketPurchases[tier] || 0) + 1,
          },
          stats: {
            ...baseStats,
            wentBrokeAtStationer: baseStats.wentBrokeAtStationer || nextCoins < 10,
          },
        };
      },
      undefined,
      t(
        lang,
        `Koupen balíček ${meta.labelCs} (-${price} zlaťáků) na tvůj stůl.`,
        `Bought ${meta.labelEn} (-${price} coins).`
      ),
      true,
      { isPurchase: true }
    );
  };

  const handleBuyUtility = (id: StationerUtilityId) => {
    const item = STATIONER_UTILITIES.find((u) => u.id === id);
    if (!item || state.coins < item.price) return;
    if (id === "mosaic-tile" && state.dailyMosaicBoostBought) return;

    playCoinClink();
    if (id === "mosaic-tile") {
      playTriumphFanfare("Rare");
      try {
        confetti({ particleCount: 55, spread: 68, origin: { y: 0.6 }, colors: CONFETTI_COLORS });
      } catch {
        // ignore
      }
    }

    commitStateWithTrophies(
      (prev) => {
        const nextCoins = prev.coins - item.price;
        const baseStats = mergeStatsWithTime(prev.stats);
        const spent: V5State = {
          ...prev,
          coins: nextCoins,
          stats: {
            ...baseStats,
            wentBrokeAtStationer: baseStats.wentBrokeAtStationer || nextCoins < 10,
          },
        };
        if (id === "streak-shield") {
          return { ...spent, streakShields: (prev.streakShields || 0) + 1 };
        }
        if (id === "extra-quest") {
          return { ...spent, gamesLeft: prev.gamesLeft + 1 };
        }
        const { nextState, completedIllumination } = advanceMosaic(
          {
            ...spent,
            dailyMosaicBoostBought: true,
          },
          illuminations
        );
        if (completedIllumination) {
          setToast(
            `🖼️ ${t(prev.lang, "Iluminace dokončena", "Illumination Complete")}: ${getIlluminationTitle(completedIllumination, prev.lang)}!`
          );
        }
        return nextState;
      },
      undefined,
      t(
        lang,
        `Zakoupeno: ${item.labelCs} (-${item.price} zlaťáků).`,
        `Purchased: ${item.labelEn} (-${item.price} coins).`
      ),
      true,
      { isPurchase: true }
    );
  };

  const handlePlayQuest = (kind: GameKind, isPractice = false) => {
    playSoftClick();
    const sessionQuestions = buildQuestSession(
      kind,
      allCards,
      state.completedQuestionsToday,
      lang,
      questionsBank
    );
    setQuestSession({ kind, questions: sessionQuestions, isPractice });
  };

  const handleCompleteQuest = (res: {
    won: boolean;
    questionIds: string[];
    rewardPack: PackQuality;
    xp: number;
    coins: number;
    accuracy: number;
    loupeUsed10x: boolean;
    usedHint: boolean;
    isPractice: boolean;
  }) => {
    const activeKind = questSession?.kind;
    commitStateWithTrophies(
      (prev) => {
        const nextCompleted = Array.from(new Set([...prev.completedQuestionsToday, ...res.questionIds]));
        const nextHistory = res.isPractice
          ? prev.dailyGamesHistory
          : [...prev.dailyGamesHistory, (res.won ? "success" : "fail") as "success" | "fail"];
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          xp: prev.xp + res.xp,
          coins: prev.coins + res.coins,
          gamesPlayed: prev.gamesPlayed + 1,
          gamesLeft: res.isPractice ? prev.gamesLeft : Math.max(0, prev.gamesLeft - 1),
          dailyGamesHistory: nextHistory,
          completedQuestionsToday: nextCompleted,
          bonusPacks: !res.isPractice && res.won ? [...prev.bonusPacks, res.rewardPack] : prev.bonusPacks,
          loupeMaxUsed: prev.loupeMaxUsed || res.loupeUsed10x,
          dailyGoals: { ...prev.dailyGoals, playedQuest: true },
          stats: {
            ...baseStats,
            moodWins: baseStats.moodWins + (res.won && activeKind === "mood" ? 1 : 0),
            cipherWins: baseStats.cipherWins + (res.won && activeKind === "cipher" ? 1 : 0),
            paleoWins: baseStats.paleoWins + (res.won && activeKind === "paleo" ? 1 : 0),
            practiceWins: baseStats.practiceWins + (res.won && res.isPractice ? 1 : 0),
            noHintStreak: res.won && !res.usedHint ? baseStats.noHintStreak + 1 : res.won ? 0 : 0,
            hintWrongCount: baseStats.hintWrongCount + (!res.won && res.usedHint ? 1 : 0),
          },
        };
      },
      {
        gameMode: activeKind,
        accuracy: res.accuracy,
        loupeMaxUsed: res.loupeUsed10x,
      },
      undefined,
      true,
      {
        title: res.won
          ? res.isPractice
            ? t(lang, "Trénink dokončen!", "Practice Complete!")
            : t(lang, "Výzva splněna!", "Challenge Complete!")
          : t(lang, "Odměna za snahu", "Effort Rewarded"),
        pack: !res.isPractice && res.won ? res.rewardPack : undefined,
        tone: res.won ? "emerald" : "lapis",
      }
    );
  };

  const handleClaimDailyChest = () => {
    if (
      !state.dailyGoals.openedPack ||
      !state.dailyGoals.playedQuest ||
      !state.dailyGoals.inspectedCard ||
      state.dailyGoals.claimedDailyChest
    ) {
      return;
    }
    playTriumphFanfare("Rare");
    playCoinClink();
    try {
      confetti({ particleCount: 65, spread: 70, origin: { y: 0.45 }, colors: CONFETTI_COLORS });
    } catch {
      // ignore
    }
    commitStateWithTrophies(
      (prev) => {
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          coins: prev.coins + 50,
          xp: prev.xp + 40,
          dailyGoals: { ...prev.dailyGoals, claimedDailyChest: true },
          stats: {
            ...baseStats,
            dailyChestsClaimed: baseStats.dailyChestsClaimed + 1,
          },
        };
      },
      undefined,
      undefined,
      true,
      {
        title: t(lang, "Denní truhla otevřena!", "Daily Chest Claimed!"),
        subtitle: t(lang, "Všechny 3 dnešní cíle splněny", "All 3 daily goals completed"),
        tone: "gold",
      }
    );
  };

  const handleInspectCard = (card: Card) => {
    playSoftClick();
    setInspectedCard(card);
    if (!state.dailyGoals.inspectedCard) {
      setState((prev) => ({
        ...prev,
        dailyGoals: { ...prev.dailyGoals, inspectedCard: true },
      }));
    }
  };

  const handleNextCurio = () => {
    playSoftClick();
    const len = Math.max(1, curiosCatalog.length);
    const nextIdx = (state.curioIndex + 1) % len;
    const curioId = curiosCatalog[nextIdx]?.id || "";
    commitStateWithTrophies((prev) => ({
      ...prev,
      curioIndex: nextIdx,
      curiosUnlocked:
        curioId && !prev.curiosUnlocked.includes(curioId)
          ? [...prev.curiosUnlocked, curioId]
          : prev.curiosUnlocked,
    }));
  };

  const todayDateForQuiz = hydrated ? (getSecureDate() || getLocalIsoDate()) : "";
  const curioQuizDoneToday = Boolean(todayDateForQuiz) && state.dailyCurioQuizDate === todayDateForQuiz;
  const curioQuizWonToday = curioQuizDoneToday && state.dailyCurioQuizWon;

  const handleStartCurioQuiz = () => {
    const todayStr = getSecureDate() || getLocalIsoDate();
    if (state.dailyCurioQuizDate === todayStr) return;
    playSoftClick();
    const picked = pickDailyCurioQuizSet(
      curiosCatalog,
      state.recentCurioQuizIds,
      state.dailyCurioQuizSetIds
    );
    const pickedIds = picked.map((c) => c.id);
    setState((prev) => {
      if (
        prev.dailyCurioQuizSetIds.length === pickedIds.length &&
        prev.dailyCurioQuizSetIds.every((id, i) => id === pickedIds[i])
      ) {
        return prev;
      }
      const next = { ...prev, dailyCurioQuizSetIds: pickedIds };
      void flushCloudSync(next);
      return next;
    });
    setCurioQuizSet(picked);
  };

  const handleMarkCurioRead = (curioId: string) => {
    if (!curioId) return;
    setState((prev) => {
      if (prev.curiosUnlocked.includes(curioId)) return prev;
      return {
        ...prev,
        curiosUnlocked: [...prev.curiosUnlocked, curioId],
      };
    });
  };

  const handleCompleteCurioQuiz = (res: {
    won: boolean;
    curioId: string;
    questionId: string;
    aborted?: boolean;
  }) => {
    const todayStr = getSecureDate() || getLocalIsoDate();
    const setIds = curioQuizSet ? curioQuizSet.map((c) => c.id) : state.dailyCurioQuizSetIds;
    if (res.won) {
      playCoinClink();
      playTriumphFanfare("Rare");
      try {
        confetti({ particleCount: 65, spread: 70, origin: { y: 0.6 }, colors: CONFETTI_COLORS });
      } catch {
        // ignore
      }
    } else {
      playSoftClick();
    }

    commitStateWithTrophies(
      (prev) => {
        const mergedUnlocked = new Set([...prev.curiosUnlocked, ...setIds]);
        const nextRecent = Array.from(new Set([...setIds, ...prev.recentCurioQuizIds])).slice(0, 12);
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          dailyCurioQuizDate: todayStr,
          dailyCurioQuizWon: res.won,
          dailyCurioQuizSetIds: [],
          recentCurioQuizIds: nextRecent,
          curiosUnlocked: Array.from(mergedUnlocked),
          coins: res.won ? prev.coins + 45 : prev.coins,
          xp: res.won ? prev.xp + 30 : res.aborted ? prev.xp : prev.xp + 10,
          bonusPacks: res.won ? [...prev.bonusPacks, "standard"] : prev.bonusPacks,
          stats: {
            ...baseStats,
            curioQuizzesWon: baseStats.curioQuizzesWon + (res.won ? 1 : 0),
          },
        };
      },
      undefined,
      res.aborted
        ? t(lang, "Dnešní kvíz ze zajímavostí byl ukončen.", "Today's curiosity quiz ended.")
        : undefined,
      true,
      res.aborted
        ? undefined
        : {
            title: res.won
              ? t(lang, "Denní kvíz splněn!", "Daily Quiz Solved!")
              : t(lang, "Odměna za čtení", "Reading Reward"),
            pack: res.won ? "standard" : undefined,
            tone: res.won ? "emerald" : "lapis",
          }
    );
  };

  const handleShowOnAtlas = (card: Card) => {
    const found = getScriptoriumForCard(card);
    if (found) setAtlasFocusPlaceId(found.id);
    switchTab("map");
  };

  const handleCloseHowTo = () => {
    if (!state.hasSeenTutorial) {
      playTriumphFanfare("Rare");
      commitStateWithTrophies(
        (prev) => ({
          ...prev,
          hasSeenTutorial: true,
          seenIntro: true,
          xp: prev.xp + 50,
        }),
        undefined,
        undefined,
        true,
        {
          title: t(lang, "Průvodce dokončen!", "Guide Complete!"),
          tone: "lapis",
        }
      );
    }
    setShowHowTo(false);
  };

  const handleCloseDailyPopup = () => {
    const todayStr = getSecureDate() || getLocalIsoDate();
    markDailyPopupSeenToday(currentUser?.id, todayStr);
    playParchmentFlip();
    setShowDailyPopup(false);
    setState((prev) => {
      const next = { ...prev, lastDailyPopupDate: todayStr };
      void flushCloudSync(next);
      return next;
    });
  };

  // Sociální akce: směny, dary, úprava profilu, smazání účtu
  const handleUpdateIdentity = async (displayName: string, username: string) => {
    if (!currentUser) return { ok: false, error: t(lang, "Nejsi přihlášen.", "Not signed in.") };
    const res = await updateProfileIdentity(currentUser.id, displayName, username);
    if (res.ok && res.displayName && res.username) {
      setCurrentProfile((prev) =>
        prev ? { ...prev, display_name: res.displayName!, username: res.username! } : prev
      );
      setState((prev) => ({ ...prev, scribeName: res.displayName! }));
      const profiles = await fetchLeaderboardProfiles();
      if (profiles.length > 0) setLeaderboard(profiles);
      setToast(t(lang, "Profil písaře byl aktualizován.", "Scribe profile updated."));
    }
    return res;
  };

  const handleLogout = async () => {
    playSoftClick();
    await supabase.auth.signOut();
    guestDismissedAuthRef.current = false;
  };

  const handleDeleteAccount = async () => {
    if (!currentUser) return;
    const confirmed = window.confirm(
      t(
        lang,
        "Opravdu chceš trvale smazat celý svůj účet včetně sbírky karet? Tuto akci nelze vrátit.",
        "Permanently delete your account and card collection? This cannot be undone."
      )
    );
    if (!confirmed) return;

    const res = await deleteUserAccount(currentUser.id);
    if (!res.ok) {
      setToast(res.error || t(lang, "Účet se nepodařilo smazat.", "Failed to delete account."));
      return;
    }
    setCurrentUser(null);
    setCurrentProfile(null);
    setPendingTrades([]);
    setPendingGifts([]);
    setState(createGuestState(allCards));
    setShowAuthModal(true);
    setToast(t(lang, "Účet byl trvale odstraněn.", "Account permanently deleted."));
  };

  const handleSendGift = async (card: Card, message: string) => {
    if (!currentUser || !giftRecipient) return;
    const myName = currentProfile?.display_name || state.scribeName;
    const res = await sendCardGift({
      senderId: currentUser.id,
      senderName: myName,
      recipientId: giftRecipient.id,
      recipientName: giftRecipient.display_name || giftRecipient.username,
      card,
      message,
    });
    if (!res.ok) {
      setToast(res.error || t(lang, "Dar se nepodařilo odeslat.", "Could not send gift."));
      return;
    }

    playParchmentFlip();
    const partnerKey = giftRecipient.id;
    const canEarnSocialXp = !state.dailyTradedPartners.includes(partnerKey);

    commitStateWithTrophies(
      (prev) => {
        const nextCollection = { ...prev.collection };
        const key = nextCollection[card.id] !== undefined ? card.id : card.uuid || card.id;
        nextCollection[key] = Math.max(0, (nextCollection[key] || 1) - 1);
        if (nextCollection[key] === 0) delete nextCollection[key];
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          collection: nextCollection,
          xp: prev.xp + (canEarnSocialXp ? 30 : 0),
          dailyTradedPartners: canEarnSocialXp
            ? [...prev.dailyTradedPartners, partnerKey]
            : prev.dailyTradedPartners,
          stats: {
            ...baseStats,
            giftsAndTradesTotal: baseStats.giftsAndTradesTotal + 1,
          },
        };
      },
      undefined,
      canEarnSocialXp
        ? t(lang, "Dar odeslán! (+30 XP)", "Gift sent! (+30 XP)")
        : t(lang, "Dar odeslán!", "Gift sent!"),
      true
    );
    setGiftRecipient(null);
  };

  const handleAcceptGift = async (gift: CardGift) => {
    const res = await updateCardGiftStatus(gift.id, "accepted");
    if (!res.ok) {
      setToast(res.error || t(lang, "Chyba při přijetí daru.", "Failed to accept gift."));
      return;
    }

    playTriumphFanfare(gift.card_rarity || "Rare");
    const partnerKey = gift.sender_id || gift.sender_name;
    const canEarnSocialXp = !state.dailyTradedPartners.includes(partnerKey);
    const matchedCard = allCards.find((c) => c.uuid === gift.card_id || String(c.id) === String(gift.card_id));
    const targetKey = matchedCard ? matchedCard.id : gift.card_id;

    setPendingGifts((prev) => prev.filter((g) => g.id !== gift.id));
    commitStateWithTrophies(
      (prev) => {
        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          collection: {
            ...prev.collection,
            [targetKey]: (prev.collection[targetKey] || 0) + 1,
          },
          xp: prev.xp + (canEarnSocialXp ? 50 : 0),
          dailyTradedPartners: canEarnSocialXp
            ? [...prev.dailyTradedPartners, partnerKey]
            : prev.dailyTradedPartners,
          stats: {
            ...baseStats,
            giftsAndTradesTotal: baseStats.giftsAndTradesTotal + 1,
          },
        };
      },
      undefined,
      t(
        lang,
        `Dar přijat: ${gift.card_title}${canEarnSocialXp ? " (+50 XP)" : ""}!`,
        `Gift accepted: ${gift.card_title}${canEarnSocialXp ? " (+50 XP)" : ""}!`
      ),
      true
    );
  };

  const handleDeclineGift = async (gift: CardGift) => {
    await updateCardGiftStatus(gift.id, "declined");
    setPendingGifts((prev) => prev.filter((g) => g.id !== gift.id));
    setToast(t(lang, "Dar odmítnut.", "Gift declined."));
  };

  const handleSendTrade = async (
    offer: TradeItem[],
    request: TradeItem[],
    message: string,
    parentTradeId?: string
  ) => {
    if (!currentUser || !tradeModalState) return;
    const recipient = tradeModalState.recipient;
    const myName = currentProfile?.display_name || state.scribeName;

    const res = await sendCardTrade({
      senderId: currentUser.id,
      senderName: myName,
      recipientId: recipient.id,
      recipientName: recipient.display_name || recipient.username,
      senderOffer: offer,
      recipientRequest: request,
      message,
      parentTradeId,
    });
    if (!res.ok) {
      setToast(res.error || t(lang, "Směnu se nepodařilo odeslat.", "Could not send trade."));
      return;
    }

    if (parentTradeId) {
      setPendingTrades((prev) => prev.filter((tr) => tr.id !== parentTradeId));
    }
    playParchmentFlip();
    const partnerKey = recipient.id;
    const canEarnSocialXp = !state.dailyTradedPartners.includes(partnerKey);

    commitStateWithTrophies(
      (prev) => ({
        ...prev,
        xp: prev.xp + (canEarnSocialXp ? 15 : 0),
        dailyTradedPartners: canEarnSocialXp
          ? [...prev.dailyTradedPartners, partnerKey]
          : prev.dailyTradedPartners,
      }),
      undefined,
      t(
        lang,
        `Návrh směny odeslán${canEarnSocialXp ? " (+15 XP)" : ""}!`,
        `Trade proposal sent${canEarnSocialXp ? " (+15 XP)" : ""}!`
      ),
      true
    );
    setTradeModalState(null);
  };

  const handleAcceptTrade = async (trade: CardTrade) => {
    const res = await updateCardTradeStatus(trade.id, "accepted");
    if (!res.ok) {
      setToast(res.error || t(lang, "Směnu se nepodařilo dokončit.", "Could not complete trade."));
      return;
    }

    playTriumphFanfare("Rare");
    setPendingTrades((prev) => prev.filter((tr) => tr.id !== trade.id));
    const partnerKey = trade.sender_id || trade.sender_name;
    const canEarnSocialXp = !state.dailyTradedPartners.includes(partnerKey);

    commitStateWithTrophies(
      (prev) => {
        const nextCollection = { ...prev.collection };
        const resolveKey = (cid: string | number) => {
          const matched = allCards.find((c) => c.uuid === String(cid) || String(c.id) === String(cid));
          return matched ? matched.id : cid;
        };

        for (const req of trade.recipient_request) {
          const k = resolveKey(req.card_id);
          const nextCnt = Math.max(0, (nextCollection[k] || 0) - (req.count || 1));
          if (nextCnt === 0) delete nextCollection[k];
          else nextCollection[k] = nextCnt;
        }
        for (const off of trade.sender_offer) {
          const k = resolveKey(off.card_id);
          nextCollection[k] = (nextCollection[k] || 0) + (off.count || 1);
        }

        const baseStats = mergeStatsWithTime(prev.stats);
        return {
          ...prev,
          collection: nextCollection,
          xp: prev.xp + (canEarnSocialXp ? 60 : 0),
          dailyTradedPartners: canEarnSocialXp
            ? [...prev.dailyTradedPartners, partnerKey]
            : prev.dailyTradedPartners,
          stats: {
            ...baseStats,
            giftsAndTradesTotal: baseStats.giftsAndTradesTotal + 1,
          },
        };
      },
      undefined,
      t(
        lang,
        `Směna s ${trade.sender_name} přijata${canEarnSocialXp ? " (+60 XP)" : ""}!`,
        `Trade with ${trade.sender_name} accepted${canEarnSocialXp ? " (+60 XP)" : ""}!`
      ),
      true
    );
    setReviewingTrade(null);
  };

  const handleDeclineTrade = async (trade: CardTrade) => {
    await updateCardTradeStatus(trade.id, "declined");
    setPendingTrades((prev) => prev.filter((tr) => tr.id !== trade.id));
    setReviewingTrade(null);
    setToast(t(lang, "Směna odmítnuta.", "Trade declined."));
  };

  const handleCounterTrade = (trade: CardTrade) => {
    const recipientProfile: LiveProfile =
      leaderboard.find((p) => p.id === trade.sender_id) || {
        id: trade.sender_id,
        username: trade.sender_name.toLowerCase().replace(/\s+/g, "_"),
        display_name: trade.sender_name,
        xp: 0,
        coins: 0,
        streak: 1,
        puzzle_progress: 1,
        avatar_id: DEFAULT_AVATAR_SRC,
        role: "player",
      };
    setReviewingTrade(null);
    setTradeModalState({
      recipient: recipientProfile,
      initialOffer: trade.recipient_request,
      initialRequest: trade.sender_offer,
      parentTradeId: trade.id,
    });
  };

  // Správcovské testovací funkce (pouze role admin)
  const handleSimulateNextDay = () => {
    if (!isAdmin) return;
    playSealCrack();
    commitStateWithTrophies(
      (prev) => {
        const nextStreak = prev.streak + 1;
        const { nextState, completedIllumination } = advanceMosaic(
          {
            ...prev,
            streak: nextStreak,
            dailyPacksLeft: 2,
            gamesLeft: 3,
            dailyGamesHistory: [],
            completedQuestionsToday: [],
            dailyTradedPartners: [],
            marketPurchases: { standard: 0, refined: 0, masterwork: 0 },
            dailyGoals: {
              openedPack: false,
              playedQuest: false,
              inspectedCard: false,
              claimedDailyChest: false,
            },
          },
          illuminations
        );
        if (completedIllumination) {
          setToast(
            `🎉 ${t(prev.lang, "Dokončen cyklus", "Cycle Completed")}: ${getIlluminationTitle(completedIllumination, prev.lang)}`
          );
        }
        return nextState;
      },
      undefined,
      t(lang, "🌅 Další den simulován! Obnoveny balíčky i výzvy.", "🌅 Next day simulated! Bundles & quests refreshed."),
      true
    );
  };

  const handleResetProgress = () => {
    if (!isAdmin) return;
    playSoftClick();
    const fresh = currentUser ? createEmptyPlayerState() : createGuestState(allCards);
    setState(fresh);
    void flushCloudSync(fresh);
    setToast(t(fresh.lang, "Postup obnoven do výchozího stavu.", "Progress reset to default."));
  };

  return (
    <div className="q5-root">
      <div className="q5-shell">
        {/* LEVÝ NAVIGAČNÍ SLOUPEC (DESKTOP) */}
        <aside className="q5-sidebar">
          <div className="q5-brand">
            <QuilldropLogo />
          </div>

          <nav className="q5-side-nav" aria-label={t(lang, "Hlavní navigace", "Main Navigation")}>
            {DESKTOP_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`q5-nav-btn ${isActive ? "active" : ""}`}
                  onClick={() => switchTab(item.id)}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Icon size={20} strokeWidth={2.3} />
                    <span>{lang === "en" ? item.en : item.cs}</span>
                  </span>
                  {item.id === "packs" && totalPacksAvailable > 0 && (
                    <span className="q5-nav-badge">{totalPacksAvailable}</span>
                  )}
                  {item.id === "trophies" && (
                    <span className="q5-nav-badge gold">
                      {unlockedTrophiesCount}/{trophiesCatalog.length}
                    </span>
                  )}
                  {item.id === "profile" && pendingSocialCount > 0 && (
                    <span className="q5-nav-badge">{pendingSocialCount}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="q5-side-footer">
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                style={{ flex: 1 }}
                onClick={() => {
                  const next = !soundOn;
                  setSoundOn(next);
                  setSoundEnabled(next);
                  if (next) playSoftClick();
                }}
                aria-label={t(lang, "Přepnout zvuk", "Toggle Sound")}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                {soundOn ? "Audio" : "Mute"}
              </button>
              <button
                type="button"
                className="q5-btn q5-btn-ghost q5-btn-sm"
                style={{ flex: 1 }}
                onClick={() => {
                  playSoftClick();
                  setState((p) => ({ ...p, lang: p.lang === "cs" ? "en" : "cs" }));
                }}
              >
                <Languages size={14} /> {lang.toUpperCase()}
              </button>
            </div>

            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={() => setShowHowTo(true)}>
              <HelpCircle size={14} /> {t(lang, "Jak hrát", "How to Play")}
            </button>

            {isStaff && (
              /* eslint-disable-next-line @next/next/no-html-link-for-pages */
              <a href="/admin" className="q5-btn q5-btn-lapis q5-btn-sm" style={{ textDecoration: "none" }}>
                <ExternalLink size={14} /> {t(lang, "Admin Studio", "Admin Studio")}
              </a>
            )}

            {currentUser ? (
              <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={handleLogout}>
                <LogOut size={14} /> {t(lang, "Odhlásit se", "Sign Out")}
              </button>
            ) : (
              <button type="button" className="q5-btn q5-btn-emerald q5-btn-sm" onClick={() => setShowAuthModal(true)}>
                <LogIn size={14} /> {t(lang, "Přihlásit se", "Sign In")}
              </button>
            )}
          </div>
        </aside>

        {/* HLAVNÍ OBSAH + HORNÍ HUD */}
        <div className="q5-main-col">
          <header className="q5-topbar">
            <div className="q5-topbar-logo">
              <QuilldropLogo compact />
            </div>

            <div className="q5-hud-pills">
              <button
                type="button"
                className="q5-hud-chip tone-streak"
                title={t(lang, "Denní série a 4×4 iluminace", "Daily Streak & 4×4 Illumination")}
                onClick={() => switchTab("home")}
              >
                <span className="q5-hud-medallion-frame" aria-hidden="true">
                  <img src="/v5/hud-flame.jpg" alt="" className="q5-hud-medallion-img" />
                </span>
                <span className="q5-hud-val-col">
                  <span className="q5-hud-lbl">{t(lang, "Série", "Streak")}</span>
                  <span className="q5-hud-num">
                    {state.streak}
                    {state.streakShields > 0 && (
                      <Shield size={11} color="#2557A7" style={{ marginLeft: 3, flexShrink: 0 }} />
                    )}
                  </span>
                </span>
              </button>

              <div className="q5-hud-pill-wrap">
                <button
                  type="button"
                  className={`q5-hud-chip tone-gold ${hudDelta?.coins ? "is-reward-pop" : ""}`}
                  title={t(lang, "Cechovní zlaťáky", "Guild Coins")}
                  onClick={() => switchTab("packs")}
                >
                  <span className="q5-hud-medallion-frame" aria-hidden="true">
                    <img src="/v5/hud-coin.jpg" alt="" className="q5-hud-medallion-img" />
                  </span>
                  <span className="q5-hud-val-col">
                    <span className="q5-hud-lbl">{t(lang, "Zlaťáky", "Coins")}</span>
                    <span className="q5-hud-num">{state.coins}</span>
                  </span>
                </button>
                {hudDelta?.coins ? (
                  <span key={`c-${hudDelta.id}`} className="q5-hud-float is-coins">
                    {formatCoinsLabel(hudDelta.coins, lang, true)}
                  </span>
                ) : null}
              </div>

              <div className="q5-hud-pill-wrap">
                <button
                  type="button"
                  className={`q5-hud-chip tone-lapis ${hudDelta?.xp ? "is-reward-pop" : ""}`}
                  title={t(lang, "Úroveň a zkušenosti písaře", "Scribe Level & XP")}
                  onClick={() => {
                    setGuildSubTab("overview");
                    switchTab("profile");
                  }}
                >
                  <span className="q5-hud-medallion-frame" aria-hidden="true">
                    <img src="/v5/hud-quill.jpg" alt="" className="q5-hud-medallion-img" />
                  </span>
                  <span className="q5-hud-val-col">
                    <span className="q5-hud-lbl">{t(lang, "Úroveň", "Level")}</span>
                    <span className="q5-hud-num">
                      Lv.{levelInfo.level}
                      <span className="q5-hud-xp-text"> · {state.xp} XP</span>
                    </span>
                    <span className="q5-hud-xp-bar" aria-hidden="true">
                      <span style={{ width: `${Math.max(8, levelInfo.percent)}%` }} />
                    </span>
                  </span>
                </button>
                {hudDelta?.xp ? (
                  <span key={`x-${hudDelta.id}`} className="q5-hud-float is-xp">
                    +{hudDelta.xp} XP
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                className={`q5-hud-chip tone-emerald ${tab === "trophies" ? "is-active" : ""}`}
                title={t(lang, "Otevřít síň úspěchů", "Open Achievements Hall")}
                onClick={() => switchTab("trophies")}
              >
                <span className="q5-hud-medallion-frame" aria-hidden="true">
                  <img src="/v5/hud-trophy.jpg" alt="" className="q5-hud-medallion-img" />
                </span>
                <span className="q5-hud-val-col">
                  <span className="q5-hud-lbl">{t(lang, "Úspěchy", "Trophies")}</span>
                  <span className="q5-hud-num">{unlockedTrophiesCount}/{trophiesCatalog.length}</span>
                </span>
              </button>

              <div className="q5-hud-pill-wrap">
                <button
                  type="button"
                  className={`q5-hud-chip tone-wax ${totalPacksAvailable > 0 ? "has-stock" : ""} ${hudDelta?.packs ? "is-reward-pop" : ""}`}
                  title={t(lang, "Balíčky k rozpečetění", "Bundles ready to unseal")}
                  onClick={() => switchTab("packs")}
                >
                  <span className="q5-hud-medallion-frame" aria-hidden="true">
                    <img src="/v5/hud-bundle.jpg" alt="" className="q5-hud-medallion-img" />
                  </span>
                  <span className="q5-hud-val-col">
                    <span className="q5-hud-lbl">{t(lang, "Balíčky", "Bundles")}</span>
                    <span className="q5-hud-num">{totalPacksAvailable}×</span>
                  </span>
                </button>
                {hudDelta?.packs ? (
                  <span key={`p-${hudDelta.id}`} className="q5-hud-float is-pack">
                    +{hudDelta.packs}
                  </span>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              className="q5-btn q5-btn-ghost q5-btn-sm q5-topbar-help-btn"
              onClick={() => setShowHowTo(true)}
              aria-label={t(lang, "Návod", "Guide")}
            >
              <HelpCircle size={15} />
            </button>
          </header>

          <main className="q5-main-pad">
            <motion.div
              key={tab}
              initial={{ opacity: 0.85, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
            >
              {tab === "home" && (
                <PathScreen
                  state={state}
                  cards={allCards}
                  trophiesCatalog={trophiesCatalog}
                  unlockedTrophiesCount={unlockedTrophiesCount}
                  curio={currentCurio}
                  illuminations={illuminations}
                  totalCuriosCount={curiosCatalog.length}
                  onOpenPack={handleOpenPack}
                  onGoToPacks={() => switchTab("packs")}
                  onPlayQuest={handlePlayQuest}
                  onClaimDailyChest={handleClaimDailyChest}
                  onNextCurio={handleNextCurio}
                  onStartCurioQuiz={handleStartCurioQuiz}
                  curioQuizDoneToday={curioQuizDoneToday}
                  curioQuizWonToday={curioQuizWonToday}
                  onGoToGallery={() => {
                    setGuildSubTab("gallery");
                    switchTab("profile");
                  }}
                  onGoToTrophies={() => switchTab("trophies")}
                />
              )}

              {tab === "packs" && (
                <BundlesScreen
                  state={state}
                  onOpenPack={handleOpenPack}
                  onBuyPack={handleBuyFromStationer}
                  onBuyUtility={handleBuyUtility}
                  onGoToPath={() => switchTab("home")}
                />
              )}

              {tab === "album" && (
                <CodexScreen
                  cards={allCards}
                  collection={state.collection}
                  lang={lang}
                  onSelectCard={handleInspectCard}
                  onSellDuplicate={handleSellDuplicateCard}
                  onSellAllDuplicates={handleSellAllDuplicates}
                  onGoToGuild={() => {
                    setGuildSubTab("league");
                    switchTab("profile");
                  }}
                />
              )}

              {tab === "trophies" && (
                <TrophiesScreen
                  state={state}
                  cards={allCards}
                  trophiesCatalog={trophiesCatalog}
                  trophyCategories={trophyCategories}
                />
              )}

              {tab === "map" && (
                <AtlasScreen
                  cards={allCards}
                  collection={state.collection}
                  initialPlaceId={atlasFocusPlaceId}
                  lang={lang}
                  onSelectCard={handleInspectCard}
                />
              )}

              {tab === "profile" && (
                <GuildScreen
                  key={`${guildSubTab}-${currentUser?.id || "guest"}`}
                  state={state}
                  cards={allCards}
                  illuminations={illuminations}
                  trophiesCatalog={trophiesCatalog}
                  trophyCategories={trophyCategories}
                  leaderboard={leaderboard}
                  currentUser={currentUser}
                  currentProfile={currentProfile}
                  pendingTrades={pendingTrades}
                  pendingGifts={pendingGifts}
                  soundOn={soundOn}
                  initialSubTab={guildSubTab}
                  onChangeGuestName={(name) => setState((p) => ({ ...p, scribeName: name }))}
                  onUpdateIdentity={handleUpdateIdentity}
                  onSelectAvatar={(src) => {
                    playSoftClick();
                    setState((p) => {
                      const next = { ...p, avatarArt: src };
                      void flushCloudSync(next);
                      return next;
                    });
                  }}
                  onToggleSound={() => {
                    const next = !soundOn;
                    setSoundOn(next);
                    setSoundEnabled(next);
                    if (next) playSoftClick();
                  }}
                  onToggleLang={() => {
                    playSoftClick();
                    setState((p) => ({ ...p, lang: p.lang === "cs" ? "en" : "cs" }));
                  }}
                  onOpenHowToPlay={() => setShowHowTo(true)}
                  onOpenAuth={() => setShowAuthModal(true)}
                  onLogout={handleLogout}
                  onOpenChangePassword={() => setChangePasswordState({ open: true, forced: false })}
                  onDeleteAccount={handleDeleteAccount}
                  onInspectPlayer={(p) => setInspectingPlayer(p)}
                  onProposeTrade={(p) => setTradeModalState({ recipient: p })}
                  onSendGift={(p) => setGiftRecipient(p)}
                  onReviewTrade={(tr) => setReviewingTrade(tr)}
                  onAcceptGift={handleAcceptGift}
                  onDeclineGift={handleDeclineGift}
                  onSimulateNextDay={handleSimulateNextDay}
                  onResetV5={handleResetProgress}
                />
              )}
            </motion.div>
          </main>
        </div>
      </div>

      {/* SPODNÍ NAVIGACE PRO TELEFONY */}
      <nav className="q5-bottom-nav" aria-label={t(lang, "Mobilní navigace", "Mobile Navigation")}>
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`q5-bottom-btn ${isActive ? "active" : ""}`}
              onClick={() => switchTab(item.id)}
            >
              <Icon size={20} strokeWidth={2.2} />
              <span>{lang === "en" ? item.en : item.cs}</span>
              {item.id === "packs" && totalPacksAvailable > 0 && (
                <span className="q5-bottom-badge">{totalPacksAvailable}</span>
              )}
              {item.id === "profile" && pendingSocialCount > 0 && (
                <span className="q5-bottom-badge">{pendingSocialCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* MODÁLY */}
      {showAuthModal && (
        <AuthModal
          lang={lang}
          onSuccess={(mustChange) => {
            setShowAuthModal(false);
            if (mustChange) {
              setChangePasswordState({ open: true, forced: true });
            }
          }}
          onContinueAsGuest={() => {
            guestDismissedAuthRef.current = true;
            setShowAuthModal(false);
          }}
          onToggleLang={() => setState((p) => ({ ...p, lang: p.lang === "cs" ? "en" : "cs" }))}
        />
      )}

      {changePasswordState.open && (
        <ChangePasswordModal
          lang={lang}
          forced={changePasswordState.forced}
          onSuccess={() => {
            dismissedPasswordNoticeRef.current = true;
            setChangePasswordState({ open: false, forced: false });
            setToast(t(lang, "Heslo bylo bezpečně změněno!", "Password updated safely!"));
          }}
          onClose={() => {
            dismissedPasswordNoticeRef.current = true;
            setChangePasswordState({ open: false, forced: false });
          }}
        />
      )}

      {showDailyPopup && (
        <DailyPieceModal
          lang={lang}
          streak={state.streak}
          puzzle={state.puzzle}
          gallery={state.gallery}
          illuminations={illuminations}
          rollover={dailyRolloverOutcome}
          onClose={handleCloseDailyPopup}
        />
      )}

      {curioQuizSet && (
        <CurioQuizModal
          curios={curioQuizSet}
          lang={lang}
          onCurioRead={handleMarkCurioRead}
          onComplete={handleCompleteCurioQuiz}
          onClose={() => setCurioQuizSet(null)}
        />
      )}

      {packSession && (
        <PackOpeningModal
          key={packSession.sessionId}
          quality={packSession.quality}
          slots={packSession.slots}
          lang={lang}
          hasMorePacks={totalPacksAvailable > 0}
          onSealBroken={() =>
            handleCommitPackSession(
              packSession.sessionId,
              packSession.quality,
              packSession.source,
              packSession.slots
            )
          }
          onOpenAnother={handleOpenBestPack}
          onFinish={() => setPackSession(null)}
          onCancel={() => setPackSession(null)}
          onInspect={(c) => {
            setPackSession(null);
            handleInspectCard(c);
          }}
        />
      )}

      {questSession && (
        <QuestSessionModal
          kind={questSession.kind}
          questions={questSession.questions}
          cards={allCards}
          isPractice={questSession.isPractice}
          lang={lang}
          onComplete={handleCompleteQuest}
          onOpenRewardPack={(q) => handleOpenPack(q, "bonus")}
          onClose={() => setQuestSession(null)}
        />
      )}

      {inspectedCard && (
        <CardDetailModal
          card={inspectedCard}
          lang={lang}
          ownedCount={getOwnedCardCount(state.collection, inspectedCard)}
          isMotto={
            String(state.mottoCardId) === String(inspectedCard.id) ||
            (inspectedCard.uuid !== undefined && String(state.mottoCardId) === String(inspectedCard.uuid))
          }
          onSellDuplicate={handleSellDuplicateCard}
          onGoToGuild={() => {
            setInspectedCard(null);
            setGuildSubTab("league");
            switchTab("profile");
          }}
          onSetMotto={(id) => {
            playSoftClick();
            commitStateWithTrophies(
              (p) => ({ ...p, mottoCardId: id }),
              undefined,
              id ? t(lang, "Motto uloženo na profilovou kartu!", "Scribe motto saved!") : t(lang, "Motto odebráno.", "Motto cleared."),
              true
            );
          }}
          onShowOnAtlas={handleShowOnAtlas}
          onLoupeMaxUsed={() => {
            if (!state.loupeMaxUsed) {
              commitStateWithTrophies((p) => ({ ...p, loupeMaxUsed: true }), { loupeMaxUsed: true }, undefined, true);
            }
          }}
          onClose={() => setInspectedCard(null)}
        />
      )}

      {inspectingPlayer && (
        <PlayerProfileModal
          player={inspectingPlayer}
          isSelf={Boolean(currentUser && inspectingPlayer.id === currentUser.id)}
          cards={allCards}
          trophiesCatalog={trophiesCatalog}
          canSocialAct={Boolean(currentUser)}
          lang={lang}
          onProposeTrade={() => {
            const target = inspectingPlayer;
            setInspectingPlayer(null);
            setTradeModalState({ recipient: target });
          }}
          onSendGift={() => {
            const target = inspectingPlayer;
            setInspectingPlayer(null);
            setGiftRecipient(target);
          }}
          onClose={() => setInspectingPlayer(null)}
        />
      )}

      {tradeModalState && (
        <TradeModal
          recipient={tradeModalState.recipient}
          cards={allCards}
          collection={state.collection}
          initialOffer={tradeModalState.initialOffer}
          initialRequest={tradeModalState.initialRequest}
          parentTradeId={tradeModalState.parentTradeId}
          lang={lang}
          onSubmit={handleSendTrade}
          onClose={() => setTradeModalState(null)}
        />
      )}

      {reviewingTrade && (
        <TradeReviewModal
          trade={reviewingTrade}
          cards={allCards}
          collection={state.collection}
          lang={lang}
          onAccept={handleAcceptTrade}
          onCounter={handleCounterTrade}
          onDecline={handleDeclineTrade}
          onClose={() => setReviewingTrade(null)}
        />
      )}

      {giftRecipient && (
        <GiftModal
          recipient={giftRecipient}
          cards={allCards}
          collection={state.collection}
          lang={lang}
          onSubmit={handleSendGift}
          onClose={() => setGiftRecipient(null)}
        />
      )}

      {showHowTo && <HowToPlayModal lang={lang} onClose={handleCloseHowTo} />}

      <AnimatePresence>
        {rewardBanner && (
          <motion.div
            key={rewardBanner.id}
            className={`q5-reward-toast tone-${rewardBanner.tone || "gold"}`}
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <div className="q5-reward-toast-head">
              <strong>{rewardBanner.title}</strong>
              {rewardBanner.subtitle && <span>{rewardBanner.subtitle}</span>}
            </div>
            <RewardStrip
              xp={rewardBanner.xp}
              coins={rewardBanner.coins}
              pack={rewardBanner.pack}
              packCount={rewardBanner.packCount}
              size="sm"
              tone="dark"
              lang={lang}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className={`q5-toast ${packSession || questSession || inspectedCard ? "is-top" : ""}`}>
          {toast}
        </div>
      )}
    </div>
  );
}
