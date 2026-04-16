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

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr');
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
