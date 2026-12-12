import { getTranslations, getMeta } from "./index.js";

const SITE = "https://adrianantosiak.pl";

// The home page as Markdown for AI agents, built from the same strings the
// page renders (scope, email, phone), so the two can never disagree. Served
// as /llms.txt (PL) and /en/llms.txt, linked from the head of each home page
// with rel="alternate" type="text/markdown".
export function llmsText(locale) {
  const isEn = locale === "en";
  const t = getTranslations(locale);
  const other = getTranslations(isEn ? "pl" : "en");
  const meta = getMeta(locale);
  const privacy = getMeta(locale, "privacy");
  const and = isEn ? "and" : "i";
  const tel = t.phone.replace(/\s/g, "");

  // One sentence: each area word with its phrases in brackets.
  const parts = t.scope.map((s) => `${s.word} (${s.phrases.join(", ")})`);
  const sentence = `${parts.slice(0, -1).join(", ")} ${and} ${parts[parts.length - 1]}.`;
  const lead = sentence.charAt(0).toUpperCase() + sentence.slice(1);

  return (
    [
      "# Adrian Antosiak",
      `> ${lead}`,
      `## ${t.scope.map((s) => s.word).join(" / ")}\n\n` +
        t.scope.map((s) => `- ${s.word}: ${s.phrases.join(", ")}`).join("\n"),
      `## ${isEn ? "Contact" : "Kontakt"}\n\n` +
        [
          `- E-mail: [${t.email_addr}](mailto:${t.email_addr})`,
          `- ${isEn ? "Phone" : "Telefon"}: [${t.phone}](tel:${tel})`,
          `- ${isEn ? "Website" : "Strona"}: ${SITE}${meta.path}`,
        ].join("\n"),
      `## ${isEn ? "More" : "Więcej"}\n\n` +
        [
          `- [${other.langName}](${SITE}${isEn ? "/llms.txt" : "/en/llms.txt"})`,
          `- [${t.privacy_l}](${SITE}${privacy.path})`,
        ].join("\n"),
    ].join("\n\n") + "\n"
  );
}

export const llmsResponse = (locale) =>
  new Response(llmsText(locale), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
