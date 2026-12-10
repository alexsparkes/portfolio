import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const EVENT_NAME = "portfolio-theme-change";

function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {
    /* ignore storage errors */
  }
  return "system";
}

function applyThemeToDocument(theme: Theme, disableTransitions = true) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = theme === "system" ? (prefersDark ? "dark" : "light") : theme;

  let style: HTMLStyleElement | null = null;
  if (disableTransitions) {
    style = document.createElement("style");
    style.appendChild(
      document.createTextNode(
        "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
      )
    );
    document.head.appendChild(style);
  }

  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;

  if (style) {
    // Force reflow before removing transition suppressor
    void window.getComputedStyle(document.body).opacity;
    window.setTimeout(() => {
      style?.remove();
    }, 1);
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("system");

  useEffect(() => {
    const sync = () => setThemeState(getStoredTheme());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMedia = () => {
      if (getStoredTheme() === "system") {
        applyThemeToDocument("system", true);
      }
    };
    const onCustom = () => sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = getStoredTheme();
        setThemeState(next);
        applyThemeToDocument(next, true);
      }
    };

    mq.addEventListener("change", onMedia);
    window.addEventListener(EVENT_NAME, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onMedia);
      window.removeEventListener(EVENT_NAME, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    applyThemeToDocument(next, true);
    setThemeState(next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { theme, setTheme };
}
