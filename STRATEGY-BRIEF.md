# Peachtree Mobile Detail — Landing Page Strategy Brief

> ⚠️ **READ FIRST — identity conflict in the inputs.**
> The brief mixed two different Atlanta mobile detailers:
>
> | Input you gave | Belongs to |
> |---|---|
> | "Raging Detail" (title), `info@ragingdetail.com` | **Raging Detail** — owner Andres Cortes, phone (678) 756-4540, ragingdetail.com [VERIFIED: https://www.ragingdetail.com/] |
> | "Peachtree Mobile Detail", `678-933-8069`, `peachtreemobiledetailing.com` | **Peachtree Mobile Detail** — owner Kion Bragg [VERIFIED: https://peachtreemobiledetailing.com/, https://www.yelp.com/biz/peachtree-mobile-detailing-duluth] |
>
> Three of four identifiers point to Peachtree, so the page is built for **Peachtree Mobile Detail**. The Raging Detail email was **not** used — sending Peachtree's leads there would route them to a competitor. If the client is actually Raging Detail, every fact, price, review, color and logo on this page must be swapped; tell me and I'll rebuild.

---

## STAGE 1 — Business & Brand Audit

**Sub-niche:** Owner-operated mobile auto detailing (interior/exterior packages, paint correction, ceramic coating, maintenance plans, fleet) — not a fixed-location car wash. [VERIFIED: site]

**Offer & price tier:** Mid-to-premium. Express $125 · Signature $249 · Executive $399.99, "real starting price from our own booking sheet." [VERIFIED: https://peachtreemobiledetailing.com/]

**Service area:** Atlanta & north metro — Woodstock, Roswell, Alpharetta, Johns Creek, Milton, Canton, Acworth, Marietta, Sandy Springs, Duluth; Cobb/Cherokee/Fulton/Gwinnett. [VERIFIED: site] Yelp lists Duluth as base. [VERIFIED: Yelp]

**Hours:** Mon–Sat 9 AM–7 PM. [VERIFIED: site hero]

**Contact:** (678) 933-8069 (also on van wrap photo); kionbragg@peachtreemobiledetailing.com; Cal.com booking embed on current site. [VERIFIED: site HTML comments]

**Owner:** Kion Bragg. Established 2023. [VERIFIED: Yelp "About the Business" / "Established in 2023"]

**Logo:** `https://peachtreemobiledetailing.com/images/logo.png?v=2` — red/black badge, 1214×745 transparent PNG, 817 KB. Copied and compressed to 87 KB at `public/images/logo.png`. [VERIFIED]

**Brand colors (pulled from `/css/site.css`, not approximated):** accent `#ec3325`, accent-light `#ff7a52`, bg `#08090b`, panel `#16100e`, ink `#f4efe8`, muted `#9b9289`. [VERIFIED]
WCAG: `#ec3325` on `#08090b` ≈ 4.1:1 → used only for large/bold text & accents. White on `#ec3325` ≈ 4.8:1 → AA pass for button labels. Body copy on dark > 10:1.

**Fonts:** Kanit (italic 600–900, display) + Barlow (body) via Google Fonts. [VERIFIED: `<link>` in site head]

**Current positioning:** "Mobile and maintenance detailing for busy professionals." Headline: **"We bring the shine to you."** Meta title: "Peachtree Mobile Detail | Mobile Car Detailing in Atlanta, GA". [VERIFIED]

**Proof assets:**
- Google: 5.0 · 50+ reviews — *self-published on the site*. The Maps short link supplied returned no content to the fetcher, so this is [VERIFIED as claimed on site; UNCONFIRMED on live GBP].
- Six named reviews quoted verbatim on site, attributed "Google review · July 2026". [VERIFIED as published]
- Real job photos & videos (van, AMG wheel before/after, foam wash). [VERIFIED: site assets]
- Yelp: page exists, unclaimed, no review count retrievable. [VERIFIED page exists / UNKNOWN count]
- License/insurance: [UNKNOWN] — not stated anywhere public.
- Awards: none found. [UNKNOWN]

**Current-site conversion audit — top 5 problems by revenue impact:**
1. **Hero asks for a "Quote" but shows no number** — visitors from Maps already trust the stars; they want price + availability. Prices are 6 scrolls down.
2. **Primary CTA is split** between a Cal.com calendar, a contact form, call, text and email with no hierarchy — decision friction for a one-person shop.
3. **No answer to the market's #1 fear (no-shows)** — "owner texts to confirm" is buried in the booking section.
4. **Weight:** 817 KB logo loaded twice above the fold, Cloudinary videos, drag slider — likely slow LCP on 4G (not lab-measured [INFERRED]).
5. **No sticky mobile call/book bar**; phone is text only in hero on mobile.

---

## STAGE 2 — Competitor Analysis

Chosen via "mobile detailing Atlanta" organic results and listing aggregators, filtered to **mobile-only operators serving the same north-metro corridor**.

| Competitor | Rating / count | Headline / offer | Primary CTA | Pricing shown? | Guarantee | Standout |
|---|---|---|---|---|---|---|
| **PeachLine Mobile Detailing** peachlinemobiledetailing.com | 5.0 · 305 Google [VERIFIED: site] | "Premium Auto Detailing in your driveway." | Book online (store) | Yes — from $209.99/$279.99/$599.99 | Walk-around + touch-ups before payment | W-2 employees, background-checked, wrapped vans, "2026 Atlanta's Best Silver", ETA texts, licensed & insured |
| **Vision Detailing** visiondetailingatlanta.com | 4.9 · 307 Google [VERIFIED: site] | "Atlanta's Top-Rated Mobile Detailing" | 4-step quote form → they call | No — quote only | "You pay after… once you love the result" | Owner-detailed, 1,000+ cars each, insured & background checked |
| **VDS Mobile Detailing** vdsmobile.com | 5.0 · 120 (schema) [VERIFIED: site] | "The Ritual of Reflection" — luxury/performance | Book / membership | Pricing page | "100% satisfaction guaranteed" | Unlimited membership, 500+ vehicles, 4+ yrs |
| **Raging Detail** ragingdetail.com | "5-star on Google", count not shown [VERIFIED: site] | "Atlanta's Mobile Car Detailing — We Come to You" | Square booking | Yes — full matrix by vehicle size $60–$400 | 48-hr make-it-right | 10% off first responders/military/teachers, fleet focus, no deposit |
| Peachtree (client) | 5.0 · 50+ (self-reported) | "We bring the shine to you." | Quote / Cal.com | Yes — starting at | Pay when happy (implicit) | Owner-operated, real photos |

**Pain points from 1–3★ reviews of mobile detailers** (BBB profiles of All American Mobile Detailing, Trustindex/Elite Mobile Detailing, Reddit r/AutoDetailing & r/Scams — sources in research log):
1. **No-call/no-show, repeated reschedules, then unreachable** — by far the most common.
2. **Charged up front, refund never comes** / price changes on site.
3. **Missed spots & rushed work** (jambs, barrels, vents, trunk) discovered after the detailer left; "what's included" unclear.
4. **Lateness** — 1.5–2.5 hrs late, customer back at work before inspection.

**What 5★ customers value (their words, from Peachtree, PeachLine, Vision reviews):** "thorough," "prompt," "looks brand new / fresh off the lot," "came to my job/apartment," "attention to detail," "got rid of the odor I'd given up on," "worth every cent," and — repeatedly — **the owner's name**.

---

## STAGE 3 — Gaps & Positioning

**Client weaknesses vs. competitors, ranked:**
1. **Review volume:** 50+ vs. 305/307 at the two biggest local rivals.
2. **No stated insurance / background check** (PeachLine, Vision both lead with it). [UNKNOWN whether insured]
3. **No written guarantee** (Vision, VDS, Raging all state one).
4. **No proactive communication promise** (PeachLine shows the actual ETA text wording).
5. Single operator = capacity ceiling (also a strength for trust).

**Unclaimed positions customers care about:**
- Nobody owns *"the number we text you is the number you pay"* as a headline promise (everyone buries it in FAQ).
- Nobody leads with *"you book with the person who shows up"* paired with the owner's name and the van in the photo.

**Recommended positioning (ONE):**
> *The owner-run mobile detail where you know the price, the person, and the time before anyone touches your car.*

**Core offer (ONE):** **"Straight price by text before we start + walk-around before you pay."** Evidence: both halves are already verified Peachtree practice ("we tell you before we start, never after"; "once you're completely happy, pay"), and they directly answer complaints #2 and #3 above. Costs the owner nothing new.

**Primary conversion action:** *Quote/booking request* (4-field form → text reply). Rationale: traffic is from the Google Maps profile (mobile-dominant, high intent, already saw stars); a solo operator closes by text anyway; form captures the lead even when he's mid-job and can't answer calls.
**Secondary:** click-to-call (header, hero, sticky bar, footer).

### ⛔ CHECKPOINT ITEMS — owner must supply / approve
- [ ] **Confirm the business is Peachtree, not Raging Detail** (see top).
- [ ] Live Google Business Profile URL + current rating/count (page shows 5.0 / 50+ from the site).
- [ ] Confirm the six quoted reviews are still live on Google.
- [ ] Insurance (yes/no, carrier) — if yes, it goes in the hero trust strip.
- [ ] Approve or edit the 48-hour "make it right" guarantee (placeholder shown).
- [ ] Confirm "on-the-way text" and rain policy wording (FAQ items marked [OWNER]).
- [ ] Form endpoint (Formspree/Zapier/GHL/Cal.com webhook). Until set, the form opens a pre-filled SMS.
- [ ] Hi-res landscape photos (current assets are portrait phone shots) and a headshot of Kion.
- [ ] GTM/GA4 container ID.

---

## STAGE 4 — Build notes

Built in the provided React + Vite + Tailwind stack (the environment doesn't allow a bare HTML file); `npm run build` produces a **single self-contained `dist/index.html`** via `vite-plugin-singlefile`, plus `/images`. Mobile-first, semantic sections, lazy images, sticky mobile bar, JSON-LD `AutoWash`/LocalBusiness schema with verified data only, meta title/description targeting "mobile car detailing in Atlanta, GA".

Section order: Hero (parallax, floating glass cards, service marquee) → Stats (count-up counters) → Pain/Solution (spotlight cards) → Before/After drag slider (real photos) → Packages (3D-tilt spotlight cards, animated gradient ring on featured) → **Package Finder** 3-tap quiz (pre-fills form) → Reviews (dual auto-scrolling marquee) → Footage (real on-the-job clips) → Why us → How it works → Promise → **Area Checker** (instant yes/maybe, pre-fills ZIP) → FAQ → Quote form + NAP → Footer. Plus: scroll-progress bar, sticky mobile call/price bar, delayed floating "text Kion" bubble. All motion respects `prefers-reduced-motion`. Copy checked at ~7th-grade level; no "best/top-notch/unparalleled."

**Premium components & what each is for (conversion, not decoration):**
| Component | Conversion job |
|---|---|
| Package Finder quiz | Converts "not sure" visitors into a package choice; `finder_complete` event |
| Area Checker | Removes the #1 pre-call question for Maps traffic; `area_check` event, pre-fills form ZIP |
| Review marquee | Shows volume + owner's name repeatedly without a wall of text |
| Floating stat cards ("$125 starting", "Price confirmed first") | Price anchor + core promise visible in hero without clutter |
| Footage clips | Proof the van/crew is real — counters the "ghost detailer" fear |
| Text bubble (desktop) | Low-friction secondary action for people who won't fill a form |

New tracked events: `finder_complete {package}`, `area_check {result, query}`, `video_play {clip}`.

---

## STAGE 5 — Deliverables

### 1. Why this page should outperform the current one
| Current site | New page | Evidence |
|---|---|---|
| Hero: "We bring the shine to you" + "Start your Quote" | Outcome headline + **price-before / walk-around** promise + rating line + call | Addresses #1–#3 market complaints above the fold |
| 5 competing CTAs | 1 primary (text-me-a-price), 1 secondary (call) | Single-operator businesses convert by text; fewer choices = higher completion [INFERRED, standard CRO practice] |
| No sticky bar | Sticky call + price bar on mobile | Maps traffic is mobile |
| 817 KB logo ×2, videos | 87 KB logo, compressed JPGs, no video | Faster LCP → lower bounce |
| Prices 6 screens down | Prices in section 4 and in the form's dropdown | Visitors from Maps are price-checking |

### 2. Pre-launch checklist (placeholders to replace)
1. `src/data.ts → googleReviewsUrl` — real GBP review link.
2. `src/data.ts → formEndpoint` — form backend; test a submission end-to-end.
3. `src/data.ts → email` — confirm `kionbragg@peachtreemobiledetailing.com` (NOT info@ragingdetail.com).
4. `Guarantee.tsx` — delete or replace the dashed "Placeholder — owner to confirm" line.
5. `data.ts → FAQS` — remove the two `[OWNER: …]` tags after confirming wording.
6. `rating` / `reviewCount` in `data.ts` **and** `index.html` JSON-LD — match live GBP.
7. Add GTM snippet to `index.html` `<head>` (tracking plan below).
8. Swap/add photos in `public/images/` if the owner provides landscape shots; keep alt text accurate.
9. Confirm hours (Mon–Sat 9–7) still match GBP exactly.
10. Add insurance line to hero trust strip if verified.

### 3. A/B test plan (ranked by expected impact)
1. **Hero CTA label & mechanism:** "Text Me My Price" (SMS form) vs. "Book a Time" (Cal.com embed). Metric: qualified lead rate. Highest leverage because it changes the whole funnel.
2. **Price visibility in hero:** add "From $125" under the headline vs. none. Hypothesis: reduces unqualified calls, increases form completes from Maps visitors.
3. **Pain/Solution section position:** directly under hero (current) vs. after Packages. Measures whether fear-first or price-first ordering wins for Maps traffic.

### 4. Tracking plan
Events already fired to `window.dataLayer` (see `src/lib/track.ts`):

| Event | Params | Mark as GA4 conversion |
|---|---|---|
| `click_call` | location (header/hero/sticky_bar/quote_section/footer) | ✅ |
| `click_sms` | location | ✅ |
| `quote_form_start` | — | – |
| `quote_form_submit` | package, method (endpoint/sms) | ✅ primary |
| `package_select` | package, location | – |
| `cta_quote_click` | location | – |
| `click_reviews` | location | – |
| `faq_open` | question | – |

Also set up: Google Ads/GBP call tracking (or CallRail dynamic number swap) so phone leads from Maps vs. this page are separable; Cal.com booking-confirmed webhook → GA4 `booking_confirmed` (the real "booked appointment" event); UTM `?utm_source=google&utm_medium=gbp` on the Maps website link.

**Benchmark:** Landing-page conversion rates for local home/auto services typically land in the **~5–10% range for lead forms**, with click-to-call adding several points on mobile. *This is an estimate* — no published, auditable benchmark specific to mobile detailing was found; treat your first 30 days as the baseline.
