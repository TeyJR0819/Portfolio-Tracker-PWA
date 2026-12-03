# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user:** Private, single-owner individual investor managing a personal multi-broker portfolio valued in Malaysian Ringgit (MYR).
- **Primary situation:** Quick mobile check-ins on the go (installed PWA on phone) paired with occasional desktop sessions for deeper charting, technical analysis, and ledger reconciliation.
- **Core job:** Track total net worth and asset allocation in MYR (or USD), verify that broker balances match the personal ledger, log manual cash/MMF/stock/crypto entries, and analyse holdings on interactive candlestick charts.

## Product Purpose

MYR Portfolio is a private, mobile-first investment portfolio dashboard that consolidates holdings across local and international brokers into a single MYR-denominated view. Success means:
- Glanceable, accurate net-worth, cost-basis, and realised/unrealised P&L tracking in MYR and USD.
- Seamless reconciliation between automated read-only broker syncs (Luno, Pionex, IBKR) and the personal transaction ledger.
- Fast, reliable technical analysis on the Chart tab with persistent per-asset, per-currency drawings and indicators.

## Positioning

A zero-build, single-owner static PWA backed by Cloudflare Workers and owner-locked Supabase RLS, where every asset is normalised to MYR (with an instant RM/USD header toggle), broker trades from Luno and Pionex automatically feed the weighted-average-cost ledger, and chart drawings are persisted per asset and currency without third-party portfolio SaaS lock-in.

## Operating Context

- **Views / Tabs:** Seven primary tabs — Summary, Cash, Stocks, MMF, Crypto, Chart, and Transactions — plus a first-run Setup Wizard, device PIN lock screen, and Supabase sign-in screen.
- **Brokers & Accounts:** Luno, Pionex (including USDT cash & Earn balances, excluding bot strategies), Moomoo (stocks & MMF), Webull, IBKR (Flex Query positions & cash), and Bank.
- **Data & Sync Ritual:** Cloudflare Worker cron jobs read broker balances every 15 minutes (Pionex hourly, IBKR every 6 hours) and import new Luno/Pionex trades into the Supabase `transactions` and `portfolio` tables; the Summary tab's Broker Check card flags matches, differences, or missing entries.
- **Charting Workflow:** TradingView Lightweight Charts with Yahoo Finance and CoinGecko candle/search endpoints (`/api/candles`, `/api/chart-search`), timeframe switching (1m–1W), indicators (Volume, RSI, SMA, EMA, Bollinger Bands, MACD), drawing tools with magnet snap, watchlist pinning, and average-cost reference lines.
- **Deployment & Local Dev:** Served as static assets from `public/` with `/api/*` handled by `src/worker.js` via `npx wrangler dev` locally and `npx wrangler deploy` on Cloudflare Workers.

## Capabilities and Constraints

- **Confirmed Functionality:**
  - RM / USD header currency toggle (separate from the Chart tab's own USD / MYR candle conversion toggle).
  - Live MYR price fetching (120s cache, fallback to last known price, then average cost) via CoinGecko (crypto) and Yahoo Finance / optional Finnhub (stocks & FX).
  - Unified "Add entry" drawer supporting buys, sells, transfers, cash/MMF entries, fees, and notes with weighted-average cost and realised P&L calculation.
  - CSV export, offline app shell (`public/sw.js`), and device-local PIN lock (`public/js/ui/lock-screen.js`).
- **Technical & Security Constraints:**
  - No build step (vanilla ES modules in `public/js/`, plain CSS in `public/css/`, CDN-pinned Chart.js, Supabase JS, and Lightweight Charts with SRI hashes).
  - Strict Content Security Policy in `public/index.html` (`default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; ...`).
  - Zero secrets in the repository; Supabase anon key and user PIN hash live in browser storage, while broker keys and `SUPABASE_SERVICE_KEY` live only in Cloudflare Worker secrets.
  - Owner-only access enforced by Supabase Row Level Security (`auth.uid()`) and Cloudflare Access.
- **Codebase Conventions:**
  - British English spelling (`realised` matching `realised_pl`).
  - Kebab-case filenames and CSS classes; camelCase functions/variables; UPPER_SNAKE_CASE constants; snake_case only at the `public/js/services/database.js` boundary.
  - Unit tests run via `npm test` (`node --test`).

## Brand Commitments

- **Name:** `MYR Portfolio` (short name `Portfolio` in `public/manifest.json`).
- **Tone & Copy:** Concise, factual, British English (`realised`).
- **Visual Assets:** Existing SVG and PNG app icons under `public/assets/icons/` (`icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`).
- **Theme:** Dark-mode PWA (`#0b1018` theme/background colour in `public/manifest.json` and `public/index.html`).

## Evidence on Hand

- **Application & Worker Code:** `public/index.html`, `public/css/`, `public/js/`, `src/worker.js`, `src/brokers/`, `src/ledger-sync.js`.
- **Database Schema:** `sql/` scripts and `README.md` schema documentation (`portfolio`, `transactions`, `broker_balances`, `broker_trades`, chart state).
- **Visual Assets:** App icons in `public/assets/icons/`.
- **Absences:** No marketing copy, public testimonials, user benchmarks, or multi-user onboarding flows exist; future work must not fabricate public-facing product claims or external user evidence.

## Product Principles

1. **Glanceable MYR Truth First:** Every view should surface net worth, allocation, P&L, and broker-sync discrepancies cleanly on a mobile screen without visual clutter.
2. **Charting Rigour on Demand:** The Chart tab must support serious technical analysis (multi-pane indicators, persistent currency-aware drawings, magnet snapping) without slowing down daily check-ins.
3. **Zero-Friction Ledger Integrity:** Automated broker syncs and manual entries must reconcile transparently, never silently overwriting or fabricating cost basis.
4. **Zero-Build Simplicity & Security:** Preserve the vanilla static PWA + Cloudflare Worker + Supabase RLS architecture and strict CSP without introducing unnecessary build tooling or client-side secret exposure.
