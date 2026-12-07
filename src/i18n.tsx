import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";
export type Localized = { es: string; en: string };

type LangContext = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: Localized) => string;
};

const STORAGE_KEY = "lang";

const Context = createContext<LangContext | null>(null);

function initialLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: language just won't persist */
    }
  }, [lang]);

  const t = (text: Localized) => text[lang];

  return <Context.Provider value={{ lang, setLang, t }}>{children}</Context.Provider>;
}

export function useLang() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
