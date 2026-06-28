"use client";

import { useRouter } from "next/navigation";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  DEFAULT_LANGUAGE,
  isSiteLanguage,
  SITE_LANGUAGE_COOKIE,
  SITE_LANGUAGE_STORAGE_KEY,
} from "@/utils/language";
import type { SiteLanguage } from "@/utils/language";

type LanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  isPending: boolean;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readCookieLanguage() {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${SITE_LANGUAGE_COOKIE}=`));
  const value = cookie?.split("=")[1];

  return isSiteLanguage(value) ? value : undefined;
}

function persistLanguage(language: SiteLanguage) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${SITE_LANGUAGE_COOKIE}=${language}; path=/; max-age=${maxAge}; SameSite=Lax`;
  localStorage.setItem(SITE_LANGUAGE_STORAGE_KEY, language);
  document.documentElement.lang = language;
}

export function LanguageProvider({
  children,
  initialLanguage = DEFAULT_LANGUAGE,
}: {
  children: React.ReactNode;
  initialLanguage?: SiteLanguage;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [language, setLanguageState] = useState<SiteLanguage>(initialLanguage);

  useEffect(() => {
    const storedLanguage = localStorage.getItem(SITE_LANGUAGE_STORAGE_KEY);
    const preferredLanguage = readCookieLanguage() || storedLanguage;

    if (isSiteLanguage(preferredLanguage) && preferredLanguage !== language) {
      setLanguageState(preferredLanguage);
      persistLanguage(preferredLanguage);
      startTransition(() => router.refresh());
      return;
    }

    persistLanguage(language);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isPending,
      setLanguage: (nextLanguage) => {
        if (nextLanguage === language) return;

        setLanguageState(nextLanguage);
        persistLanguage(nextLanguage);
        startTransition(() => router.refresh());
      },
    }),
    [isPending, language, router],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
