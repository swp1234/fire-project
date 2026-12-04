# Data Decision Baseline

This file keeps only evidence that still changes a product, traffic, or release decision. Full release narratives remain in Git history and child repositories; raw responses and console output belong in ignored reports.

## Current account state — 2026-11-15 KST

- Goal: `$1.40` / 7 complete days (`$0.20/day`) interim, scaling toward `$1.00/day`.
- Observed baseline (`dopabrain.com`, 30d AdSense): **$1.62 / 30d** (`11,418` PV MTD **$0.53**), recent 7d **$0.22** (`~$0.031/day`).
- Country RPM signal: DE `$3.70`, BE `$2.82`, FR `$2.62`, US `$1.82`, SG `$0.00` (`3,963 PV` Direct bot scan).
- GA4 (28d): `7,407` page_view (`1,151` ad_impression, `115` content_sticky_cta_view, `89` content_cta_click), Organic Search `268` (`1.57` PV/session).
- Account constraints: AdSense PIN hold is user-acknowledged/in-progress — do **not** re-warn or ask; focus only on human traffic quality and conversion telemetry.

## Measurement rules

- Exclude deployment day and incomplete KST days from comparisons.
- **No premature ROI/effect checks**: NEVER evaluate or declare success/failure of monetization, CRO, or SEO edits within hours or `<7` complete KST days after deployment. Wait at least **7 full KST days (`+ >=20` qualified views)** for CTA/telemetry/affiliate changes, and **14–28 full days** for indexing, hub linking, `hreflang`, and AdSense RPM trends before drawing conclusions.
- Exclude `127.0.0.1` test traffic, Singapore desktop Direct scan traffic, and the 2026-08-06 spike from demand, engagement, and monetization decisions.
- Ignore synthetic `page_engage`, client-authored ad-impression events, hidden-surface views, fabricated proof, and action events whose current source cannot emit them.
- Keep a route when it has credible Organic acquisition or a real qualified action. Retire only when a working action event remains at zero and acquisition has no credible signal after full maturation.

## Active monetization tracking & maturation gates

| Deployed | Workstream & scope | Pre-change baseline | Primary tracking metrics | Earliest review |
|---|---|---|---|---|
| 2026-11-12..15 | Foundation batches (`92ac7ff`, `6190733`, `e96b663`, `cce1392`): `127.0.0.1` AdSense block, Cloudflare SG WAF, story cards/books, 419 hub links, `root-domain` i18n, 27 organic sticky CTAs | `7d $0.22`, `127.0.0.1 4,191 PV`, SG `4,053 PV` | Zero `127.0.0.1` PV (verified 0), SG drop (-76%), CTA/curated telemetry & GSC SEO | `2026-11-22` (funnel) / `2026-12-13` (SEO) |
| 2026-11-19 | 1,080 blog curated/sticky/preconnect + 611 quick-checks + 255 PNG OGs, `ad-loader.js` spam guard, 404 recovery, 29 active apps 12-locale `#nextStepCard`, 16 GA4 fixes (`266ebf6`, `d032e9b`) | 28d Org `316` sess (`1.47` PV/sess), `aocr.org` `149` bot sess | `curated_resource_click`, `blog_quick_check_interact`, `content_sticky_cta_view`, Organic PV/sess | `2026-11-26` (funnel) / `2026-12-17` (SEO) |
| 2026-11-21 | Waves 1–36 (`5cc3dd3`, `b96e621`, `a49d24b`): Fixed 71 `127.0.0.1` glob leaks, 40-tool Wellness Lab (`CATALOG_COUNT=82`), `1,197` blogs, 285 bridges + 290 funnels, 12-lang affiliate localizer | `11-14..20`: `$0.40`, `127.0.0.1` `720 PV`, `curated_view=4` | Zero `127.0.0.1` PV, `curated_resource_view/click`, `wellness_lab_tool_click`, Discover & Organic PV/sess | `2026-11-28` (funnel) / `2026-12-19` (SEO) |
| 2026-11-22 | Waves 37–48 (`11e712d`, `031fb6b`, +11 apps): 50-Tool Lab (`#labSearch`, mood chips, Calm Pacer, Next-Lab Chain), `1,111` Quick-Checks, `#bmMidJump`, 100% `x-default`, GSC 328-URL + IndexNow | `11-15..21`: `$0.41/7d` (+86%, FR `$4.23`), SG `-76%`, `sticky_view=151` | `blog_mid_tool_cta_view/click`, `wellness_pacer_start/complete`, Bing/GSC clicks | `2026-11-29` (funnel) / `2026-12-20` (SEO) |
| 2026-11-25 | Waves 49–60 (`27f528a`, `11c2384`, +40 apps): 100% blog/tool monetization, **80-Tool Wellness Lab** (`CATALOG_COUNT=122`), 33 EN/DE/FR guides, 38-app `?lang=` bridge sync, GSC `1,667` URLs | `11-22..23`: `127.0.0.1=0`; daily RPM `$0.61–$0.76`; Mobile `$1.06` | `blog_tool_bridge_click`, `curated_resource_click`, Tier-1 EN/DE/FR organic sessions | `2026-12-02` (funnel) / `2026-12-23` (SEO) |
| 2026-11-28 | Waves 61–84 + Figma 2026 Unified UI (`150258a`, `c3711e2`, +13 apps): **170-Tool Lab** (`CATALOG_COUNT=212`), `1,570` blogs (`2,045` URLs), Midnight Slate theme on 15 repos, DEV.to+Disquiet | `11-21..27`: sticky_view `217` (+48%), curated_view `54` (+116%), `$0.06/day` | `blog_tool_bridge_click`, `wellness_lab_tool_click`, UTM referral & Bing/GSC clicks | `2026-12-05` (funnel) / `2026-12-26` (SEO) |
| 2026-11-30 | Waves 85–88 (`bd4ebb6`, `d9bef76`, `635cfcc`): **190-Tool Lab** (+13 2026→2027 `year2027` +7 Visceral Impulse `impulse` labs, `CATALOG_COUNT=232`) + **+95 deep EN/KO/JA/DE/FR guides** (`1,665` blogs, `2,160` URLs `0` issues), 12 stale 90d dates refreshed, DEV.to + Disquiet + GH Gist + GH Release live | `11-22..29`: Bing `49` sess, ChatGPT `5`, Google `3` (GSC `1` indexed / `1,810` unindexed; 0 crawl blocks) | `utm_campaign=trends_2026_2027` & `visceral_190` referrals, `wellness_lab_mood_chip`, Bing/Naver/Google index lift | `2026-12-07` (funnel) / `2026-12-28` (SEO) |
| 2026-12-03 | Waves 89–95 (`63534ea`, `d8b652a`): **200-Lab Milestone** (+10 visceral labs → 17 `?mood=impulse`, `CATALOG_COUNT=242`), **+79 6-lang guides** (`1,744` blogs, `2,249` URLs `0` issues, 95/95 `hreflang=zh`), `?mood=` deep-link fix, **17-lab 12-lang SVG cooldown (`90s–15m`)**, **30/30 flagship labs full native 6-lang**, DEV.to (`...-bm7`) + Disquiet (`6vC22a`) | `11-26..12-02` (matured): **`$0.52/7d`** (+136%; FR `$7.43`, CA `$5.45`, KR `$2.47`, DE `$2.32`, CN 458 PV), Bing `46` (`80%` eng), sticky `385`, curated `151` | `impulse_cooldown_start/complete`, `utm_campaign=milestone_200_impulse`, ZH/FR/KR/DE RPM | `2026-12-10` (funnel) / `2026-12-31` (SEO) |
| 2026-12-04 | Waves 96–98 (`a6d4f96`, `cdf8e49`): **210-Lab Milestone** (+10 visceral 6-lang labs → **27 `?mood=impulse` & 27 SVG cooldowns**, `CATALOG_COUNT=252`), **+60 6-lang guides** (`1,804` blogs, `2,319` URLs `0` issues), **15s Instant Triage Strip**, Quick-Check `role="checkbox"` fix, **8 top GA4 core & ZH-funnel labs native FR/DE/JA/ZH** (`grounding-exercise` + 50px overflow fix, `dopamine-detox-protocol`, `avoidant-attachment-thaw-lab`, `guilt-vs-responsibility-filter`), GH Release `v2026.12-210-labs-impulse-suite` | `11-20..12-03` GA4: `grounding-exercise` 32 PV, `zh/avoidant-attachment` 27 PV, `dopamine-detox` 20 PV, `zh/trauma-bonding` 369s avg | `wellness_instant_triage_click`, `blog_quick_check_interact`, FR/DE/ZH engagement & RPM | `2026-12-11` (funnel) / `2027-01-01` (SEO) |

## Portfolio decisions still in force

| Area | Current decision | Evidence or condition |
|---|---|---|
| Home | Keep Stress Check, HSP Test and 2048 Coach primary; focused picks secondary | Portfolio reset preserved the strongest valid search/action paths |
| Crawl | Keep the submitted inventory small, unique, canonical and reachable | Large sitemap expansion produced little non-brand search value |
| Blog | Preserve the 175-page focused indexable cohort; leave low-signal inventory `noindex,follow` | The cohort retained about 90% of observed Organic blog sessions |
| Games | Keep playable routes but suspend ad rewards/manual units during restriction | Game actions can be valid; ad exchange and adjacent-click risk cannot |
| Reflections | Keep only disclosed scoring, visible limits, private stage telemetry and focused next actions | Unsupported ratings, percentiles, diagnoses and capability claims are not performance assets |
| Retirements | Word Scramble, MBTI Career, Seollal, Brainrot, Delulu, Hail Mary, Luck Meter, Sleep Animal, Rizz Score and Red Flag stay retired | Their qualified action/search evidence did not justify the stale experiences |

## Measured paths awaiting enough post-release evidence

| Path | Baseline and next comparison |
|---|---|
| HSP → Sensory Reset | Use actual 50%-visible CTA exposure → click → generate; old hidden result views are invalid. Wait for 20 qualified views; first click-user diagnostic is 8%. |
| Palworld settings | Existing utility gained 15 Organic landings but only one copy/preset user; compare generator → copy after 20 qualified users. |
| Routine Planner | Two credible Organic sessions in 56 days survived scan exclusion; compare source-attributed view → plan/timer/complete after 20 qualified users. |
| Future Self | Preserve the guide and auto-start destination; compare content view → CTA view/click → start → complete after 20 qualified CTA views. |
| Doomscrolling → Stress Check | Preserve the US-oriented guide; compare qualified reset view/use and Stress Check click after 20 views. |
| K-pop guide → roster/test | Preserve the valid path, but exclude all pre-reset fake proof/ad-lock events. |
| Odyssey/Spider-Man article | Existing URL had 4 page-view users, 2 Direct landings, 1 qualified choice view, 0 selections, 0 Organic landings in 2026-08-29~09-04. Improve the existing URL only after restriction; do not create a duplicate. |

## Invalid-traffic containment program — 2026-09-03 onward

- Root/shared surfaces and focused products keep either one Auto Ads loader or an explicit dated suspension marker with zero ad code. Manual units, direct pushes, paid-impression guesses and ad-for-result exchanges are forbidden; `0 critical / 14 high` baseline preserved across suspended apps (`2048`, `brain-type`, `color-personality`, etc.).

## Verification baseline

- Full release harness `146` steps (`131` package `verify:*` / `session:*`, `121` disk `verify-*.js`), zero synthetic/paid-impression tolerance, GitHub Pages build verification required per child repo.
