import React, { createContext, useContext, useState } from 'react';
import { Lang } from '../data/music';

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: 'fr',
  setLang: () => {},
});

function detectLang(): Lang {
  // Browser/RN locale string, e.g. "fr-FR", "en-US", "mg", "ko-KR"
  const raw =
    (typeof navigator !== 'undefined' &&
      (navigator.language || (navigator as any).userLanguage)) ||
    '';
  const locale = raw.toLowerCase();
  if (locale.startsWith('mg') || locale.startsWith('mlg')) return 'mg';
  if (locale.startsWith('ko') || locale.startsWith('kr')) return 'kr';
  if (locale.startsWith('fr')) return 'fr';
  // default to English for all other locales
  return 'en';
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLang);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/** Utilitaire : extrait la valeur d'un objet multilingue */
export function gt(obj: Record<string, string>, lang: Lang): string {
  return obj[lang] ?? obj['en'] ?? '';
}
