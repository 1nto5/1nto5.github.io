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

// The share card (og.png / og-en.png, scripts/generate-assets.mjs) shows the
// wordmark, the services line with "AI" active, the AI phrases on the status
// line and the domain; its alt text says the same, from the same strings.
function ogAlt(t) {
  const ai = t.scope.find((s) => s.key === "ai");
  return `Adrian Antosiak - ${t.scope.map((s) => s.word).join(" / ")} - ${ai.phrases.join(", ")} - adrianantosiak.pl`;
}

export function getMeta(locale, page = "home") {
  const isEn = locale === "en";
  const t = DICT[isEn ? "en" : "pl"];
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
      ogImageAlt: ogAlt(t),
    };
  }

  return {
    ...localeBase,
    title: "Adrian Antosiak",
    // One short factual line built from the three areas of `scope` (the
    // services line and its status-line phrases), in the i18n files.
    description: t.description,
    ogImageAlt: ogAlt(t),
  };
}
