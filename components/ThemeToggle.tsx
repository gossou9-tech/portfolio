"use client";

import { useSyncExternalStore } from "react";
import Icon from "@/components/Icon";

type Theme = "dark" | "light";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerTheme(): Theme {
  return "dark";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);

  function toggleTheme() {
    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);
  }

  return (
    <button
      id="theme-toggle"
      className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
      onClick={toggleTheme}
      aria-label="Changer le thème"
    >
      <Icon name={theme === "dark" ? "light-mode" : "dark-mode"} className="text-sm" />
    </button>
  );
}
