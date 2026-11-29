import pl from "./pl.json";
import en from "./en.json";

const DICT = { pl, en };

export function getTranslations(locale) {
  return DICT[locale] ?? DICT.pl;
}

export const LOCALES = ["pl", "en"];
export const DEFAULT_LOCALE = "pl";

const PAGE_PATHS = {
  home: { pl: "/", en: "/en/" },
  privacy: { pl: "/prywatnosc/", en: "/en/privacy/" },
};

export function getMeta(locale, page = "home") {
  const isEn = locale === "en";
  const paths = PAGE_PATHS[page] ?? PAGE_PATHS.home;
  const localeBase = {
    lang: isEn ? "en" : "pl",
    htmlLang: isEn ? "en-US" : "pl-PL",
    ogLocale: isEn ? "en_US" : "pl_PL",
    ogLocaleAlternate: isEn ? "pl_PL" : "en_US",
    path: isEn ? paths.en : paths.pl,
    altPaths: paths,
  };

  if (page === "privacy") {
    return {
      ...localeBase,
      title: isEn
        ? "Privacy Policy - Adrian Antosiak"
        : "Polityka prywatności - Adrian Antosiak",
      description: isEn
        ? "How personal data is handled on adrianantosiak.pl. No tracking, no analytics, no advertising cookies."
        : "Jak przetwarzane są dane osobowe w serwisie adrianantosiak.pl. Bez śledzenia, bez analityki, bez cookies reklamowych.",
      ogImageAlt: isEn
        ? "Adrian Antosiak - Privacy Policy"
        : "Adrian Antosiak - Polityka prywatności",
    };
  }

  return {
    ...localeBase,
    title: isEn
      ? "Adrian Antosiak - getting businesses ready for AI agents"
      : "Adrian Antosiak - przygotowanie firm na agentów AI",
    description: isEn
      ? "Audit and implementation of AI agent readiness: access for AI bots, readable content and data, visibility in ChatGPT, Gemini and Perplexity answers, MCP and commerce protocols."
      : "Audyt i wdrożenie gotowości na agentów AI: dostęp dla botów AI, czytelna treść i dane, widoczność w odpowiedziach ChatGPT, Gemini i Perplexity, MCP i protokoły zakupowe.",
    ogImageAlt: isEn
      ? "Adrian Antosiak - businesses ready for AI agents"
      : "Adrian Antosiak - firmy gotowe na agentów AI",
    llmsPath: isEn ? "/en/llms.txt" : "/llms.txt",
  };
}
