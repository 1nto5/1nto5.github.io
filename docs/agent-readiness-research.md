# Agent readiness: market and topic research

Gathered on 2026-11-29 to rebuild the site around one service. Most sources are vendor blogs and secondary coverage; figures are a snapshot, not settled fact. Re-check before quoting any of it on the page.

## What the market asks for

- Polish buyers search for `widoczność w AI`, `audyt widoczności w AI`, `pozycjonowanie w AI`, `GEO`, `AEO`. The pain is phrased as "I ask ChatGPT about my industry and it names the competition" (artursmolicki.com/audyt-widocznosci-w-ai).
- Polish offers are almost all citation audits (what the models say). Few cover the technical side: whether an agent can enter, read and act. That gap is the positioning.
- Offers are packaged as audit -> prioritized list -> implementation -> repeat measurement (artursmolicki.com, webtures.com/ai-agent-readiness). Audits are often free or cheap as a funnel; published Polish prices range from 0 to about 5000 zł net. Abroad: audit 2500-5000 USD, MCP server build from 2500 to 15000+ USD (tylerewillis.com, appunite.com).
- Demand signals: Adobe (July 2026, US) - 42% of consumers have used AI assistants for shopping; AI-referred retail traffic still under 1% of the total but growing and converting better. Poland: Delante (November 2026) scored the 15 largest electronics stores 33/100 on agent readiness; Fundacja Polska Bezgotówkowa (August 2026) - 55% of Poles would use an AI shopping assistant.

## What the field consists of

Cloudflare's Agent Readiness score (blog.cloudflare.com/agent-readiness, isitagentready.com) is the closest thing to a shared checklist:

- Discoverability: robots.txt, sitemap, Link headers.
- Content: Markdown on `Accept: text/markdown`, content readable without JavaScript.
- Bot access: AI bot rules, `Content-Signal: ai-train=..., search=..., ai-input=...` in robots.txt, Web Bot Auth.
- Protocol discovery: API catalog (RFC 9727), OAuth discovery, MCP server card, A2A agent card, Agent Skills, WebMCP.
- Commerce: x402, UCP, ACP - checked, not scored.
- Adoption in the top 200k domains: robots.txt 78%, Content Signals 4%, Markdown negotiation 3.9%, MCP server cards and API catalogs under 15 sites.

State of the individual standards:

- llms.txt: widely published on developer sites, rarely fetched by search and answer crawlers; Google's AI search guidance says such files are not needed for AI Overviews or AI Mode. Used mainly by coding agents.
- Structured data: Google says no special markup is required for AI features, but keep it for rich results.
- WebMCP: origin trial in Chrome and Edge, off by default, API moved from `navigator.modelContext` to `document.modelContext`. Not production ground yet.
- Commerce: UCP (Google, Shopify) has the most momentum; ACP (OpenAI, Stripe) narrowed to discovery after Instant Checkout was retired; AP2 (payment mandates) moved to the FIDO Alliance. Large merchants integrate several in parallel.

## What this means for the page

- Lead with the buyer's words (`agenci AI`, `widoczność w AI`), name GEO / AEO once for search.
- Sell the layers in the order they pay off: access, readability, visibility in answers, action, internal agents.
- Say plainly that llms.txt alone does little: it is true, and it separates the offer from the file-selling ones.
- No statistics on the page: they age within months.
