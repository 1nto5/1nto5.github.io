import { getTranslations } from "./index.js";

const SITE = "https://adrianantosiak.pl";

// The home page as Markdown, built from the same strings the page renders,
// so the two can never disagree. Served as /llms.txt (PL) and /en/llms.txt.
export function llmsText(locale) {
  const t = getTranslations(locale);
  const S = t.sections;
  const isEn = locale === "en";
  const list = (s) => s.items.map(([term, desc]) => `- **${term}**: ${desc}`).join("\n");
  const faq = S.faq.items.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n");

  return [
    "# Adrian Antosiak",
    `> ${t.lead} ${t.intro}`,
    `## ${S.offer.title}\n\n${list(S.offer)}`,
    `## ${S.change.title}\n\n${list(S.change)}`,
    `## ${S.scope.title}\n\n${list(S.scope)}`,
    `## ${S.process.title}\n\n${list(S.process)}`,
    `## ${S.faq.title}\n\n${faq}`,
    `## ${S.contact.title}\n\n- E-mail: ${t.email_addr}\n- ${isEn ? "Phone" : "Telefon"}: ${t.phone}\n- WWW: ${SITE}${isEn ? "/en/" : "/"}`,
    `## ${isEn ? "Other language" : "Inna wersja językowa"}\n\n- [${isEn ? "Polski" : "English"}](${SITE}${isEn ? "/llms.txt" : "/en/llms.txt"})`,
  ].join("\n\n") + "\n";
}

export const llmsResponse = (locale) =>
  new Response(llmsText(locale), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
