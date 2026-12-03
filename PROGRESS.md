# DopaBrain current status

Updated: 2026-12-03 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-03 Waves 89–93 (200-Lab Historic Milestone + 79 6-Lang Guides + Live Cooldown Timer + Promo)
- **Matured 7d Baseline (`2026-11-26..12-02`, Waves 49–60 READY)**: AdSense surged to **$0.52 / 7d** (`$0.074/day`, **+136%** vs `$0.22` baseline; **FR `$7.43`**, **CH `$6.75`**, **CA `$5.45`**, **KR `$2.47`**, **DE `$2.32`**, **JP `$1.19`**, **CN `$0.17` / 458 PV**). GA4: Bing `46` sess (`80%` engaged), ChatGPT `7` (`86%`), DEV.to `28 PV` (`14/sess`), sticky CTA view `385` (+77%), curated view `151` (+180%).
- **200-Lab Milestone & 6-Lang Content (`portal` `fcadea8`, `root-domain` `d8b652a`)**: Expanded **190 → 200 Browser-Private Labs (`CATALOG_COUNT=242`)** (+10 visceral impulse labs → **17 tools under one-tap `?mood=impulse`**) + **+79 deep guides (`1,665 → 1,744` blogs, `2,249` raw / `2,247` unique URLs `0` issues; 95/95 reciprocal `hreflang="zh"`)** + refreshed `6` stale `2026-09-01` URLs & verifiers.
- **UX/Conversion Engineering**: Fixed `?mood=` URL deep-linking on `wellness-lab.js` (promoted to mutation `#54`), built **12-language SVG Interactive Impulse Cool-Off Lock (`90s–15m`)** across all 17 impulse labs (`tool-calm-pacer.js`, mutation `#55`), upgraded full **12-lang native UI chrome** on all 30 flagship labs (`FR/DE/JA/ZH` `0px` QA), and surfaced `Money, Love & Scroll` + `200 Wellness Labs` in `/portal/` hero. Passed `19/19` harness, `55/55`+`26/26`+`52/52`+`11/11` mutations, `242/242` Playwright QA, live `200 OK`, IndexNow, GSC `3/3`. Review: **2026-12-10** (funnel) / **2026-12-31** (SEO).
- **Live Promo (2026-12-03)**: Published **DEV.to `#showdev`** (`...-bm7`, 10+ links), **Disquiet Makerlog #2** (`6vC22a`), **GitHub Release `v2026.12-200-labs-milestone`**, and updated Public Gist. GeekNews 7d lock lifted (user Turnstile checkbox pending). TokenLedger v10.0 (`6335a63`): 48 LLMs, 26 FinOps workspaces, 160 pages live.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-11-20)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). 30d `dopabrain.com`: **$1.73** (`6,568` PV, `2,085` imp, `55.6%` Active View). Country RPM: DE `$3.41`, FR `$3.17`, US `$1.24`.
- GA4 (28d): Organic Search `311` sess / `467` PV (`1.50` PV/sess; US `1.04`), AI Assistant `16` sess (`81%` engaged).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- 포트폴리오 비중: 신규 인터랙티브 40% : 핵심 진입면 강화 35% : SEO/인프라 25%.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Focus organic growth on core tools (Stress Check, Future Self, HSP Test, 2048 Coach, Brain Type, IQ Test, Color Blindness, White Noise, K-pop Position).
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.

## Active plan (2026-11-12) — 상세 설계: `docs/STRATEGY.md`

- **P0-P3 SEO/GEO & Funnel Foundation (완료)**: IndexNow 송출 (`200 OK`), `llms*.txt` (`658524e`), 3대 킬러앱(Stress Check/HSP/Future Self) 1080x1920 스토리 카드·도서 큐레이션, 소셜 훅(`docs/MARKETING-VIRAL-HOOKS.md`), 4,034파일 퍼널 무결점 & 119개 레지스트리 동기화.

- **Hub Indexing & Monetization (`2026-11-14`)**: EN SEO, `window.i18n`, `stress-type`/`soul-age`/`dream-fortune` UX, Cloudflare WAF/TLS `1.2`, `/portal/` 419개 허브 링크(`TRUE_INDEXABLE_ORPHAN=0`), 7개 오가닉 `.revenue-sticky-cta`, protected `attachment-style/clarity.*` & 36 suspended apps untouched.
