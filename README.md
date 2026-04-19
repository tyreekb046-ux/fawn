# Fawn — IVF Companion MVP

**"The hard part isn't the shots. It's everything else."**

A working MVP of an affordable IVF companion service for couples navigating fertility treatment.

## Pricing (affordable on purpose)

| Plan | Price |
|---|---|
| Solo | **$19/mo** |
| Couple ⭐ | **$29/mo** |
| Full Journey | **$49/mo** |
| Couple Annual | **$290/yr** (save $58) |

Much cheaper than $199–$499/mo originally scoped. Because IVF couples are already spending $15K–$50K per cycle.

## Running the app

1. Open `index.html` in any browser.
2. Demo data auto-loads (couple Jessica + Michael, 28 days of active stim cycle data).
3. Use the nav to explore.

No server. No build. Data in `localStorage`.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Marketing landing with affordable pricing tiers |
| `signup.html` | Couple onboarding (primary + partner fields) |
| `today.html` | Daily check-in (cycle day, meds, injections, bloating, mood, partner, OHSS flags) |
| `dashboard.html` | Trend view + insights + weekly lesson |
| `report.html` | Printable cycle report for RE visits |

## What makes this IVF-specific

- **Cycle day tracker** (day 1–40+ of the cycle)
- **Full med checklist** (Gonal-F, Menopur, Cetrotide, Ganirelix, Lupron, trigger, progesterone, etc.)
- **Injection site rotation** (left/right abdomen/thigh + "none today")
- **OHSS warning flags** (6 clinical indicators that escalate if 2+ selected)
- **Partner mode** (his mood, whether he showed up today)
- **RE clinic report** (formatted for providers, not patients)
- **12 weeks of honest IVF content** (real language, not forum-speak)

## Brand & design

- **Name:** Fawn — hopeful without being saccharine
- **Palette:** Soft sage + blush + warm coral on ivory — warm, couple-friendly, not hyper-feminine
- **Tagline:** "The hard part isn't the shots. It's everything else."
- **Typography:** Fraunces (serif, emotional warmth) + Inter (body, clarity)

Different palette than Ember (plum/rose) to visually separate the two brands, even though both run on the same tech pattern.

## Content library

All 12 weeks of content in `js/content.js`. Written in the voice of someone who's been through it — honest, direct, no toxic positivity. Real advice on:

- What meds actually do
- OHSS signs that need a clinic call
- The two-week wait
- When it doesn't work
- Partner's role
- Money conversations
- Pushing back at your clinic
- Who to tell and who not to
- Protecting the marriage under stress
- Three-month reflection

## What's NOT in the MVP (production to-do)

1. **Real SMS** — Twilio scheduled daily sends
2. **Stripe subscriptions** — Checkout + Customer Portal
3. **Auth** — Magic link login (Supabase Auth)
4. **Email delivery** — Resend for cycle reports
5. **Real database** — Supabase
6. **Partner independent login** — right now couple shares one dashboard; production needs separate auth for partner
7. **Cycle transitions** — auto-move between stim → retrieval → transfer → TWW stages
8. **Pregnancy continuation tier** — current build ends at cycle; Full Journey adds post-positive-beta content

Budget for production build: ~$3,000 one-time + $90/mo infrastructure.

## Acquisition playbook

**Free channels (best for this niche):**
1. **Reddit r/IVF (200K+), r/InfertilityBabies, r/TryingForABaby** — daily presence, valuable comments
2. **Instagram fertility accounts** — micro-influencer partnerships ($100–$500 per post)
3. **Fertility podcast guest appearances** (Fertility Friday, IVF Uplift)
4. **Facebook groups** (Waiting for Baby Bird, Fertility Network)

**Paid channels:**
5. **Meta ads to "IVF" interest + women 30–42** (CPM $8–12, conversion 2–4%)
6. **Google Ads** — search intent terms like "ivf support app," "tracking ivf meds," "what to expect during stims"

## Revenue model

- Average blended MRR per subscriber: ~$32
- 9-month average retention (IVF journey length)
- CAC target: <$80

At **500 couples × $32 = $16K/mo MRR.**
At **2,000 couples × $32 = $64K/mo MRR.**
At **5,000 couples × $32 = $160K/mo MRR.**

## When you're ready to launch

Say **"upgrade Fawn to production"** and I'll:
1. Migrate to Supabase
2. Add Twilio scheduled SMS
3. Add Stripe subscriptions
4. Add magic-link auth
5. Deploy to Vercel with custom domain

Until then, this MVP is your demo and your design proof.
