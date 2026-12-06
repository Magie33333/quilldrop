"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import type { Language } from "@/app/data/translations";
import { supabase } from "@/lib/supabase";
import ModalFrame from "./ModalFrame";
import { t } from "./model";

export default function ChangePasswordModal({
  lang = "cs",
  forced = false,
  onSuccess,
  onClose,
}: {
  lang?: Language;
  forced?: boolean;
  onSuccess: () => void;
  onClose: () => void;
}) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (newPassword.length < 6) {
      setErrorMsg(t(lang, "Nové heslo musí mít alespoň 6 znaků.", "New password must be at least 6 characters."));
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg(t(lang, "Zadaná hesla se neshodují.", "Passwords do not match."));
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
        data: { must_change_password: false },
      });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      onSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalFrame
      title={t(lang, "Změna hesla", "Change Password")}
      subtitle={
        forced
          ? t(lang, "Pro zabezpečení účtu si prosím nastavte vlastní nové heslo.", "Please set a new personal password to secure your account.")
          : undefined
      }
      maxWidth={430}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {errorMsg && <div className="q5-auth-error">{errorMsg}</div>}

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span className="q5-kicker">
            <KeyRound size={11} /> {t(lang, "Nové heslo", "New Password")}
          </span>
          <input
            type="password"
            required
            className="q5-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder={t(lang, "Minimálně 6 znaků", "At least 6 characters")}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span className="q5-kicker">{t(lang, "Potvrzení hesla", "Confirm Password")}</span>
          <input
            type="password"
            required
            className="q5-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
          {!forced && (
            <button type="button" className="q5-btn q5-btn-ghost q5-btn-sm" onClick={onClose}>
              {t(lang, "Zrušit", "Cancel")}
            </button>
          )}
          <button type="submit" disabled={loading} className="q5-btn q5-btn-emerald">
            {loading ? t(lang, "Ukládám…", "Saving…") : t(lang, "Uložit nové heslo", "Save New Password")}
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}
