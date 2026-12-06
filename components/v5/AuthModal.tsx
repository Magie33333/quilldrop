"use client";

import { useState } from "react";
import { KeyRound, LogIn, Mail, UserPlus, UserRound } from "lucide-react";
import type { Language } from "@/app/data/translations";
import { generateSafeUsername } from "@/app/security";
import { supabase } from "@/lib/supabase";
import ModalFrame from "./ModalFrame";
import QuilldropLogo from "./QuilldropLogo";
import { t } from "./model";

export default function AuthModal({
  lang = "cs",
  initialMode = "login",
  onSuccess,
  onContinueAsGuest,
  onToggleLang,
}: {
  lang?: Language;
  initialMode?: "login" | "register";
  onSuccess: (mustChangePassword: boolean) => void;
  onContinueAsGuest: () => void;
  onToggleLang?: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMsg(t(lang, "Vyplňte e-mail i heslo.", "Please enter email and password."));
      return;
    }

    if (mode === "register" && password.length < 6) {
      setErrorMsg(t(lang, "Heslo musí mít alespoň 6 znaků.", "Password must be at least 6 characters."));
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) {
          if (error.message.includes("Email not confirmed")) {
            setErrorMsg(
              t(
                lang,
                "E-mail ještě nebyl potvrzen. Zkontrolujte prosím schránku a klikněte na ověřovací odkaz.",
                "Email not verified yet. Please check your inbox and confirm your address."
              )
            );
          } else if (error.message.includes("Invalid login credentials")) {
            setErrorMsg(t(lang, "Neplatný e-mail nebo heslo.", "Invalid email or password."));
          } else {
            setErrorMsg(error.message);
          }
          return;
        }

        const mustChange = Boolean(data.user?.user_metadata?.must_change_password);
        onSuccess(mustChange);
      } else {
        const cleanName = displayName.trim() || cleanEmail.split("@")[0] || t(lang, "Písař", "Scribe");
        const safeUsername = generateSafeUsername(cleanName, cleanEmail);

        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              display_name: cleanName,
              full_name: cleanName,
              username: safeUsername,
            },
            emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
          },
        });

        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes("already registered") || msg.includes("already exists") || msg.includes("duplicate")) {
            setErrorMsg(
              t(
                lang,
                "Účet s tímto e-mailem již existuje. Přihlaste se prosím.",
                "An account with this email already exists. Please sign in."
              )
            );
            setMode("login");
          } else {
            setErrorMsg(error.message);
          }
          return;
        }

        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setErrorMsg(
            t(
              lang,
              "Účet s tímto e-mailem již existuje. Přihlaste se prosím.",
              "An account with this email already exists. Please sign in."
            )
          );
          setMode("login");
          return;
        }

        if (data.session) {
          onSuccess(false);
        } else {
          setSuccessMsg(
            t(
              lang,
              "Registrace byla úspěšná! Potvrďte prosím odkaz zaslaný na váš e-mail a poté se přihlaste.",
              "Registration successful! Please confirm the link sent to your email before signing in."
            )
          );
          setMode("login");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
        },
      });
      if (error) setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalFrame
      title={mode === "login" ? t(lang, "Vstup do skriptoria", "Enter the Scriptorium") : t(lang, "Nový zápis písaře", "Create Scribe Account")}
      maxWidth={470}
      onClose={onContinueAsGuest}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <QuilldropLogo />
          {onToggleLang && (
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onToggleLang}>
              {lang.toUpperCase()}
            </button>
          )}
        </div>

        <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.48 }}>
          {t(
            lang,
            "Přihlaste se pro synchronizaci sbírky kolofonů, postup v mozaice, žebříček cechu a směnu karet s ostatními hráči.",
            "Sign in to sync your colophon collection, daily illumination progress, guild leaderboard, and player trading."
          )}
        </p>

        <div className="q5-auth-tabs">
          <button
            type="button"
            className={`q5-btn q5-btn-sm ${mode === "login" ? "q5-btn-lapis" : "q5-btn-ghost"}`}
            onClick={() => {
              setMode("login");
              setErrorMsg("");
              setSuccessMsg("");
            }}
          >
            <LogIn size={14} /> {t(lang, "Přihlásit se", "Sign In")}
          </button>
          <button
            type="button"
            className={`q5-btn q5-btn-sm ${mode === "register" ? "q5-btn-lapis" : "q5-btn-ghost"}`}
            onClick={() => {
              setMode("register");
              setErrorMsg("");
              setSuccessMsg("");
            }}
          >
            <UserPlus size={14} /> {t(lang, "Registrovat se", "Register")}
          </button>
        </div>

        {errorMsg && <div className="q5-auth-error">{errorMsg}</div>}
        {successMsg && <div className="q5-auth-success">{successMsg}</div>}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {mode === "register" && (
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="q5-kicker">{t(lang, "Jméno písaře", "Scribe Name")}</span>
              <input
                type="text"
                className="q5-input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t(lang, "např. Václav z Prahy", "e.g. Wenceslas of Prague")}
                maxLength={32}
              />
            </label>
          )}

          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="q5-kicker">
              <Mail size={11} /> {t(lang, "E-mail", "Email")}
            </span>
            <input
              type="email"
              required
              className="q5-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="pisar@skriptorium.cz"
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="q5-kicker">
              <KeyRound size={11} /> {t(lang, "Heslo", "Password")}
            </span>
            <input
              type="password"
              required
              className="q5-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "register" ? t(lang, "Minimálně 6 znaků", "At least 6 characters") : "••••••••"}
            />
          </label>

          <button type="submit" disabled={loading} className="q5-btn q5-btn-emerald" style={{ marginTop: 4 }}>
            {loading
              ? t(lang, "Ověřuji pečeť…", "Verifying seal…")
              : mode === "login"
                ? t(lang, "Vstoupit do hry", "Enter Game")
                : t(lang, "Vytvořit účet písaře", "Create Scribe Account")}
          </button>
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink-3)", fontSize: 12, fontWeight: 700 }}>
          <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
          <span>{t(lang, "nebo", "or")}</span>
          <span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button
            type="button"
            disabled={loading}
            className="q5-btn q5-btn-ghost"
            onClick={handleGoogleSignIn}
          >
            {t(lang, "Pokračovat přes Google", "Continue with Google")}
          </button>

          <button
            type="button"
            disabled={loading}
            className="q5-btn q5-btn-ghost q5-btn-sm"
            onClick={onContinueAsGuest}
          >
            <UserRound size={14} /> {t(lang, "Pokračovat jako host (pouze lokálně)", "Continue as Guest (Local Only)")}
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
