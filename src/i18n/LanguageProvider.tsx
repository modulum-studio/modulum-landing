"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Lang } from "./dictionary";

interface LanguageContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
}

const STORAGE_KEY = "modulum-lang";
const LanguageContext = createContext<LanguageContextValue | null>(null);

// Para URLs con idioma propio: se renderizan ya en ese idioma y cambiarlo lleva a la URL alternativa.
export interface FixedLanguage {
  lang: Lang;
  alternate: string;
}

export function LanguageProvider({ children, fixed }: { children: ReactNode; fixed?: FixedLanguage }) {
  const [lang, setLangState] = useState<Lang>(fixed?.lang ?? "en");

  useEffect(() => {
    if (fixed) return;
    let initial: Lang = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") initial = saved;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(initial);
  }, [fixed]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    if (!fixed) setLangState(next);
    else if (next !== fixed.lang) window.location.assign(fixed.alternate);
  }, [fixed]);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
