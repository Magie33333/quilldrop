"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function ModalFrame({
  title,
  subtitle,
  maxWidth = 720,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  maxWidth?: number;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="q5-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16 }}
    >
      <motion.div
        className="q5-modal-card"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      >
        <div className="q5-modal-head">
          <div>
            <h2 className="q5-h2" style={{ fontSize: 19 }}>{title}</h2>
            {subtitle && (
              <div style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 600, marginTop: 2 }}>
                {subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            className="q5-btn q5-btn-ghost q5-btn-sm"
            onClick={onClose}
            aria-label="Zavřít"
            style={{ padding: "7px 10px" }}
          >
            <X size={16} />
          </button>
        </div>
        <div className="q5-modal-body">{children}</div>
      </motion.div>
    </motion.div>
  );
}
