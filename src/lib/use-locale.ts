"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/data/portfolio-content";

const STORAGE_KEY = "portfolio:locale";
const CHANGE_EVENT = "portfolio:locale-change";

const readLocale = (): Locale => {
  const searchLang = new URLSearchParams(window.location.search).get("lang");
  if (searchLang === "pt" || searchLang === "en") {
    return searchLang;
  }
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt";
};

const subscribe = (callback: () => void) => {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

/**
 * Locale shared by every page. The server always renders "pt"; the client then
 * picks up ?lang= or the saved preference without a hydration mismatch.
 */
export function useLocale() {
  const locale = useSyncExternalStore(subscribe, readLocale, () => "pt" as Locale);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url);
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  return [locale, setLocale] as const;
}
