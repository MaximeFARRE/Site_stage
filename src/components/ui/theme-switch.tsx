"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "next-intl";

type Theme = "dark" | "light";

function subscribe(callback: () => void) {
  window.addEventListener("portfolio-theme-change", callback);
  return () => window.removeEventListener("portfolio-theme-change", callback);
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function ThemeSwitch() {
  const en = useLocale() === "en";
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new Event("portfolio-theme-change"));
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The selected theme remains active for the current page when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "light"}
      aria-label={en ? "Light mode" : "Mode clair"}
      title={en ? "Toggle light or dark mode" : "Changer le mode d’affichage"}
      onClick={toggleTheme}
      className="theme-switch"
    >
      <span className="theme-switch-icon" aria-hidden="true">☾</span>
      <span className="theme-switch-track" aria-hidden="true"><span className="theme-switch-thumb" /></span>
      <span className="theme-switch-icon" aria-hidden="true">☀</span>
    </button>
  );
}
