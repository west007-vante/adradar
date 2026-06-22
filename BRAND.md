# AdRadar — Brand Bible & Build Spec

> Read this + `assets/styles.css` before writing any page. Everything must feel like ONE product.
> Source of truth for the offer: `~/Pyerri-Vault/Ofertas/002-monitor-automatico-de-ads-de-concorrente-meta-ad-l.md`

## What it is
Single-purpose SaaS: monitor a competitor's Meta ads automatically. 1 input (a brand/page) → you get notified the moment they launch, change, or pause an ad. No 198M-ad bloat, no $149/mo. For the solo founder / dropshipper / growth hacker who runs Meta ads and has no intel team.

## Positioning
"The competitor-ad monitor for people without an intelligence team — and who don't want to pay like they have one."

## Voice
Direct, technical without being pedantic, founder-to-founder. No enterprise buzzwords. Peer tone. Confident, a little dry. English (global / indie-hacker audience).

## Naming & tagline
- Name: **AdRadar**
- Tagline: **"Know the second a competitor launches a new Meta ad."**
- Logo: radar/eye mark in `--green`. Use the inline SVG in `assets/logo.svg`.

## Visual language (already encoded in styles.css)
- Dark (`--bg #07080B`) + neon radar green (`--green #00E599`) + electric blue accent (`--blue`).
- Mono font (JetBrains Mono) for data, labels, eyebrows, numbers. Inter for everything else.
- Cards = subtle top-light gradient + 1px hairline border + deep soft shadow. Never flat gray boxes.
- Motion: `.reveal` for scroll fade-up, radar sweep on hero, `.dot-live` pulse for "live" states. Respect `prefers-reduced-motion`.
- NO stock-photo look, NO generic AI gradients, NO emoji as UI. Icons = inline SVG (stroke 1.5, `currentColor`).

## The 3 ad angles (for creatives + copy hooks) — from the card
1. **"The morning Ad Library ritual"** → *"Stop opening the Meta Ad Library by hand every morning."*
2. **"You're the last to know"** → *"Your competitor changed their offer 4 days ago. You still don't know."*
3. **"You pay $149 and use 3%"** → *"Competitor ad monitoring for $19/mo — without the 97 features you never touch."*

## Value stack (Hormozi) — show on LP
1. Auto-monitor up to 10 competitors (core)
2. Daily email digest (screenshot of every new ad)
3. Per-competitor ad history (see creative evolution)
4. Instant Slack/webhook alert (upsell tier)
5. Weekly CSV export

## Guarantee
14-day free trial, no credit card. Cancel anytime.

## Pricing (3 tiers) — from the card
| Plan | Price | Limit | Target |
|---|---|---|---|
| Starter | $19/mo | 3 competitors, daily email | indie / tester |
| Growth (most popular) | $29/mo | 10 competitors + Slack alert | dropshipper / solo founder |
| Pro | $59/mo | 25 competitors + 90-day history + webhook | small agency |

Order bump at checkout: **+ Google Ads monitoring for $9/mo**.
Upsell post-purchase: Pro. Downsell: keep Growth + Slack alerts for +$5/mo.

## HONESTY RULES (Lei Zero — non-negotiable)
- The dashboard demo uses **example/illustrative ad data**, clearly labeled. We have NOT connected the live Meta Ad Library API yet (it requires Meta identity verification at facebook.com/ads/library/api). Never imply the demo shows real captured competitor ads.
- Competitor comparison numbers (AdSpy $149, SpyFu $39–59, etc.) ARE real — from the card's verified evidence. Fine to show.
- No fake testimonials with real-looking names/photos. If we show social proof, frame it as the Reddit pain pattern (real, anonymized) or mark placeholders as "[beta]".
- No invented revenue / user counts. The product hasn't launched.

## Pages
- `index.html` — sales LP (hero, problem, mechanism, value stack, live-demo teaser, comparison, pricing, guarantee, FAQ, CTA)
- `demo.html` — interactive dashboard (add competitor → feed of detected ads → diff badges → digest preview)
- `checkout.html` — plan select + order bump + trial, real UI (no live charge)
- `roadmap.html` — product + go-to-market roadmap (30-60-90 + stack + build status)

## Components available in styles.css
`.wrap .section .sec-head` · `.btn .btn-primary .btn-ghost .btn-lg .btn-block` · `.card .card-hover` ·
`.badge .badge-green .dot .dot-live` · `.eyebrow .display .h2 .h3 .lead .grad-text .mono` ·
`.nav .nav-inner .brand .nav-links` · `.footer` · `.reveal` (add `.in` via IntersectionObserver) ·
`.grid .grid-2 .grid-3 .grid-4`.

Shared nav + footer + reveal observer: copy from `index.html` so every page matches.
