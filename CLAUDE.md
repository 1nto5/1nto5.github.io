# adrianantosiak.pl

Personal site for Adrian Antosiak. One screen, text only, Polish + English. Astro 5 static site, Tailwind CSS 4, bun. No client framework: do not reintroduce one for text.

- The whole page is `src/components/Home.astro`; head and SEO `src/layouts/Base.astro`; tokens, fonts and themes `src/styles/global.css`.
- Design, motion, themes and image assets: `docs/design.md`. Read it before changing anything visual.
- Deployment, domain, DNS, email and Search Console: `docs/domain.md`; one-off setup lessons: `docs/setup-history.md`.
- A push to `main` deploys https://adrianantosiak.pl through GitHub Actions.

## Content scope (decided, do not widen)

- The site is a **minimal one-screen text page**: name, the services line, a few short scope lines behind it, email, phone. Nothing else. It deliberately does **not** name technologies, show projects, prices, process, availability or social proof.
- **Do not reintroduce** the removed layer: the AI / applications / websites sections, the pinned scrollytelling scenes and their canvases, the particle backdrop and its old scroll-scrubbed A.A monogram, the full-screen A.A intro canvas and the staggered entry reveal (removed 2026-12-12 at Adrian's request; load is static apart from the small in-place A.A cue on the wordmark, see `docs/design.md`), the fixed pill navbar with scroll-spy, the service chips, the contact card, the `#prerender` no-JS fallback. All of it is in git history (last commit before the cut) if it is ever wanted back; it is not to come back by drift.
- The services line carries the positioning: PL `aplikacje / AI / www` / EN `apps / AI / web`, built from `scope` in the i18n files (`key`, `word`, `lines`).
- **Scope lines** (added 2026-12-12 at Adrian's explicit request, an exception to the old "areas named, nothing described" rule and to the ban on service chips above): each word has 2-3 lines of at most ~5-6 plain words behind it, shown as quiet hints, not sections. Desktop: hover or keyboard focus on a word paints that area's lines in under the line; leaving restores the calm state. Phone: each swipe up steps calm -> apps -> AI -> web -> end card, swipe down steps back; a tap on a word toggles it. The lines are server-rendered lists, so with no JS or under `prefers-reduced-motion` all of them show plainly under their labels. Space for the tallest list is reserved, so the contact block never moves. Keep it to those three short lists: no more areas, no longer lines, no prices, clients, numbers, timelines or guarantees. Details in `docs/design.md`.
- The one exception is the **end card**: the page does not scroll, so a scroll attempt (wheel down, ArrowDown / PageDown / End / Space; on touch, the swipe up after the last scope area) swaps the copy block in `main` for a title card in the same spot - `Koniec.` / `The End.` in the wordmark's size with the accent period, one short line (`end_l`: `Napisz lub zadzwoń.` / `Write or call.`), and the same two contact links. Header and footer do not move. Scroll up, ArrowUp / PageUp / Home or Escape swap back at once, and the home copy paints back in (`.aa-again` under `#aa-home.is-back`). The card opens with `.aa-iris`, a circle growing out of the block, and its lines paint in with `.aa-rise`. A 700 ms lock stops one wheel gesture from toggling twice; on touch each gesture counts once. It is a joke about the page ending, not a second page: no new copy goes on it.
- Adding anything to the page means it stops fitting one viewport. That is the test: the page must not scroll at 1440x900 or at 390x844, including the static form with every scope line showing.

## Location / positioning

- Adrian is based in Szczytno, but **the site intentionally does not surface location, role labels, or local-SEO signals.** Do not reintroduce "freelancer", "niezależny konsultant" / "independent consultant", "Szczytno", "Warmia-Mazury" / "Warmia-Masuria", "Polska" / "Poland", or year/EST. stamps in visible UI, `<title>`, `<meta name="description">`, JSON-LD, OG image, or privacy text unless explicitly asked.

## Conventions

- Site is bilingual (PL/EN) via `src/i18n/pl.json` + `src/i18n/en.json`. When editing user-facing strings, update both locales.
- Typography: hyphens only (`-`); never em dash (U+2014) or en dash (U+2013) in UI strings, comments, or docs.
- Git interactions (commit messages, branch names, PR titles/descriptions) in English.
- Before every push, confirm `bun run build` succeeds locally - the deploy action repeats the build, but catching errors here saves a failed Actions run.
