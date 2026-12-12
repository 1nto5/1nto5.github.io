# adrianantosiak.pl

Personal site for Adrian Antosiak. One screen, text only, Polish + English. Astro 5 static site, Tailwind CSS 4, bun. No client framework: do not reintroduce one for text.

- The whole page is `src/components/Home.astro`; head and SEO `src/layouts/Base.astro`; tokens, fonts and themes `src/styles/global.css`.
- Design, motion, themes and image assets: `docs/design.md`. Read it before changing anything visual.
- Deployment, domain, DNS, email and Search Console: `docs/domain.md`; one-off setup lessons: `docs/setup-history.md`.
- A push to `main` deploys https://adrianantosiak.pl through GitHub Actions.

## Content scope (decided, do not widen)

- The site is a **minimal one-screen text page**: name, the services line, email, phone, and a quiet status line at the bottom where each word asks a short question and gets a few services as the answer. Nothing else. It deliberately does **not** name technologies, show projects, prices, process, availability or social proof.
- **Do not reintroduce** the removed layer: the AI / applications / websites sections, the pinned scrollytelling scenes and their canvases, the particle backdrop and its old scroll-scrubbed A.A monogram, the full-screen A.A intro canvas and the staggered entry reveal (removed 2026-12-12 at Adrian's request; load is static apart from the small in-place A.A cue on the wordmark, see `docs/design.md`), the fixed pill navbar with scroll-spy, the service chips, the contact card, the `#prerender` no-JS fallback. All of it is in git history (last commit before the cut) if it is ever wanted back; it is not to come back by drift.
- The services line carries the positioning: PL `aplikacje / AI / www` / EN `apps / AI / web`, built from `scope` in the i18n files (`key`, `word`, `question`, `phrases`; same shape in PL and EN).
- **Status line** (Adrian picked it on 2026-12-12 from mockups, first "variant B - status bar", a `~/oferta/<area> $` path prompt, then the same day "variant F - question to the agent", which replaced the path prompt; it is an exception to the old "areas named, nothing described" rule): above the privacy link sits a quiet `> ` with the muted beam cursor. Hovering or focusing a word of the services line types a short plain question after the `> ` (PL `jakie aplikacje?` / `co robisz z AI?` / `a strony?`, EN `what kind of apps?` / `what do you do with AI?` / `and websites?`, in ink) and then, indented on the line below in `ink-2`, the answer: the phrases (PL `aplikacje webowe · narzędzia wewnętrzne · integracje`, `automatyzacje · asystenci AI · szkolenia`, `strony firmowe · landing page`; EN the same in English), the accent beam following the text. Leaving returns it to idle; the word keeps its inverse-video block. Phone: a tap on a word sets it, a second tap or a tap anywhere else returns to idle. It must not look like a typeable input or a chat widget: no box, no send button, no bubbles. The main block (name, services line, email, phone) never changes or moves. The questions stay short and plain, and the phrases are short, general service names, not promises: no more areas, no longer phrases, no prices, clients, numbers, timelines or guarantees, and nothing that is not offered (no shops). Every pair is server-rendered text, so with no JS or under `prefers-reduced-motion` all three show as a short transcript (question, answer, question, answer...), with no animation. Details in `docs/design.md`.
- The one exception is the **end card**: the page does not scroll, so a scroll attempt (wheel down, swipe up, ArrowDown / PageDown / End / Space) swaps the copy block in `main` for a title card in the same spot - `Koniec.` / `The End.` in the wordmark's size with the accent period, one short line (`end_l`: `Napisz lub zadzwoń.` / `Write or call.`), and the same two contact links. Header and footer do not move. Scroll up, ArrowUp / PageUp / Home or Escape swap back at once, and the home copy paints back in (`.aa-again` under `#aa-home.is-back`). The card opens with `.aa-iris`, a circle growing out of the block, and its lines paint in with `.aa-rise`. A 700 ms lock stops one wheel gesture from toggling twice. The status line goes back to idle when the card opens. It is a joke about the page ending, not a second page: no new copy goes on it.
- Adding anything to the page means it stops fitting one viewport. That is the test: the page must not scroll at 1440x900 or at 390x844, including the static form with every question and answer showing (it also fits 320x640).

## Location / positioning

- Adrian is based in Szczytno, but **the site intentionally does not surface location, role labels, or local-SEO signals.** Do not reintroduce "freelancer", "niezależny konsultant" / "independent consultant", "Szczytno", "Warmia-Mazury" / "Warmia-Masuria", "Polska" / "Poland", or year/EST. stamps in visible UI, `<title>`, `<meta name="description">`, JSON-LD, OG image, or privacy text unless explicitly asked.

## Conventions

- Site is bilingual (PL/EN) via `src/i18n/pl.json` + `src/i18n/en.json`. When editing user-facing strings, update both locales.
- Typography: hyphens only (`-`); never em dash (U+2014) or en dash (U+2013) in UI strings, comments, or docs.
- Git interactions (commit messages, branch names, PR titles/descriptions) in English.
- Before every push, confirm `bun run build` succeeds locally - the deploy action repeats the build, but catching errors here saves a failed Actions run.
