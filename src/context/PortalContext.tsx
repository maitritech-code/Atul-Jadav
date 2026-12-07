"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/lib/types";

interface PortalContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const LANG_KEY = "atuljadav_portal_lang";
const BOOKMARKS_KEY = "atuljadav_portal_bookmarks";

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("gu");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "gu") {
        setLangState(savedLang);
      }
      const savedBookmarks = window.localStorage.getItem(BOOKMARKS_KEY);
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        if (Array.isArray(parsed)) {
          setBookmarks(parsed.filter((x) => typeof x === "string"));
        }
      }
    } catch {
      // Ignore storage access failures in restricted environments
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore
    }
  };

  const toggleLang = () => setLang(lang === "gu" ? "en" : "gu");

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [slug, ...prev];
      try {
        window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const isBookmarked = (slug: string) => bookmarks.includes(slug);

  return (
    <PortalContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        bookmarks,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used inside PortalProvider");
  }
  return ctx;
}
