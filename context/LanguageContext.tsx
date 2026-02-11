import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Language, TranslationKey, translations } from "../i18n/translations";

type LanguageContextValue = {
  language: Language | null;
  setLanguage: (lang: Language) => void;
  isReady: boolean;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
};

const fallbackTranslate = (key: TranslationKey, params?: Record<string, string | number>) => {
  let phrase = translations.en[key] ?? key;
  if (params) {
    Object.entries(params).forEach(([paramKey, value]) => {
      phrase = phrase.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(value));
    });
  }
  return phrase;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => undefined,
  isReady: true,
  t: fallbackTranslate,
});

const STORAGE_KEY = "@myorigins/language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then(stored => {
        if (!isMounted) return;
        if (stored === "en" || stored === "hi" || stored === "ta") {
          setLanguageState(stored);
        }
      })
      .finally(() => {
        if (isMounted) setIsReady(true);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem(STORAGE_KEY, lang).catch(() => undefined);
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      const lang = language ?? "en";
      const table = translations[lang] ?? translations.en;
      let phrase = table[key] ?? translations.en[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([paramKey, value]) => {
          phrase = phrase.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(value));
        });
      }
      return phrase;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isReady,
      t,
    }),
    [language, setLanguage, isReady, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useT() {
  const ctx = useContext(LanguageContext);
  return ctx?.t ?? fallbackTranslate;
}
