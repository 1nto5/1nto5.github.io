# adrianantosiak.pl

Personal site for Adrian Antosiak. One scrolling page that offers one service - getting businesses ready for AI agents -, text only, Polish + English. Astro 5 static site, Tailwind CSS 4, bun. No client framework: do not reintroduce one for text.

- The whole page is `src/components/Home.astro`; intro `src/components/Intro.astro`; head and SEO `src/layouts/Base.astro`; tokens, fonts and themes `src/styles/global.css`.
- Design, motion, themes and image assets: `docs/design.md`. Read it before changing anything visual.
- Deployment, domain, DNS, email and Search Console: `docs/domain.md`; one-off setup lessons: `docs/setup-history.md`.
- A push to `main` deploys https://adrianantosiak.pl through GitHub Actions.

## Content scope (decided 2026-11-29 at Adrian's request, replaces the one-screen page)

- The site sells **one narrow service: getting businesses ready for AI agents** (agent readiness / AI visibility). One page per locale, plain text, in this order: opening screen (wordmark, `lead`, `intro`, contact links), then numbered sections `change`, `scope`, `process`, `faq`, `contact`. All copy lives in `sections` in the i18n files.
- **No invented facts about Adrian**: no clients, case studies, numbers, years of experience, prices, timelines or guarantees unless he supplies them. Market statistics stay off the page too; the claims that are there (Google's position on llms.txt, search bots rarely fetching it) come from the research in `docs/agent-readiness-research.md` - re-check them there before rewording.
- Keep it one service. Do not drift back to a general "apps / AI / web" studio page, and do not bring back the old removed layer (pinned scrollytelling scenes and canvases, particle backdrop, pill navbar with scroll-spy, service chips, contact card, `#prerender` fallback) or the end card that hijacked scroll. The page scrolls normally now.
- **The site must pass its own pitch.** Everything is server-rendered text with no JS needed to read it; `robots.txt` carries a `Content-Signal` line and welcomes AI bots; `/llms.txt` and `/en/llms.txt` are the page as Markdown, generated from the same i18n strings (`src/i18n/llms.js`) and linked with `rel="alternate" type="text/markdown"`; JSON-LD carries `Service` with an offer catalog and `FAQPage`, built from the same strings. Change the copy in the i18n files and all three follow.
- Contact stays `mailto:` and `tel:` only: no form, no analytics, or the privacy policy stops being true.

## Location / positioning

- Adrian is based in Szczytno, but **the site intentionally does not surface location, role labels, or local-SEO signals.** Do not reintroduce "freelancer", "niezależny konsultant" / "independent consultant", "Szczytno", "Warmia-Mazury" / "Warmia-Masuria", "Polska" / "Poland", or year/EST. stamps in visible UI, `<title>`, `<meta name="description">`, JSON-LD, OG image, or privacy text unless explicitly asked.

## Conventions

- Site is bilingual (PL/EN) via `src/i18n/pl.json` + `src/i18n/en.json`. When editing user-facing strings, update both locales.
- Typography: hyphens only (`-`); never em dash (U+2014) or en dash (U+2013) in UI strings, comments, or docs.
- Git interactions (commit messages, branch names, PR titles/descriptions) in English.
- Before every push, confirm `bun run build` succeeds locally - the deploy action repeats the build, but catching errors here saves a failed Actions run.
