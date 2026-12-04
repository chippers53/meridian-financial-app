# Meridian · Financial Research

[Open the live dashboard](https://chippers53.github.io/meridian-financial-app/) · [Download the portable app](https://github.com/chippers53/meridian-financial-app/releases/download/v1.0.2-listings/Meridian-Standalone-Listing-Fix.zip) · [Project guide](project/Meridian-Project-Guide.pdf)

A personal portfolio and educational application built with HTML, CSS and JavaScript. The app runs in the browser without visitor API keys, a Python runtime, paid hosting or an application backend. GitHub Pages serves static files only. Data collection and local persistence run in the browser while it is open.

## What to explore

- S&P 500 market-cap treemap; sector zoom; daily-change and research-rating modes.
- Actual price, volume, performance, drawdown and risk comparisons, plus 84 selectable analytics.
- NYSE, Nasdaq, S&P 500 and Dow directories with captured real histories and honest coverage messages.
- Economic series, drawings and a local MeridianScript strategy/indicator lab.
- Stock-specific news/social samples and analyst targets where public browser-compatible sources are available.
- Local Ideas/forecast file exchange; illustrative examples are excluded from consensus.

## Important limitations

**Personal portfolio and education only. Not investment advice.** Ratings and hypothetical backtests are not validated forecasts or recommendations. Source dates differ; histories and economic data can be delayed, revised or incomplete. Polling every 15 seconds does not guarantee real-time observations or a maximum 15-minute delay. No unsupported social-platform access, forward-filled missing values or synthetic market history is represented as real data. Historical cap-weighted reconstructions use captured current caps/rosters and disclose survivorship and coverage limitations. Some private-use statement sources are disabled on public websites.

Use Data & Sources and the in-app explanations for the exact source, cadence and gaps. Browser storage belongs to the current origin/profile; export backups. No shared live community service is implied.

## Run and inspect

The current website is in docs/. Serve that directory with any static server, or use the live link. Use the portable standalone release for double-click use. Source and calculation engines are readable at the repository root and in source/.

For a reproducible development copy, install Node 22+, run node tools/restore-baseline.mjs, then npm ci for development-only tests. Run node --max-old-space-size=6144 build-history-archive.mjs to regenerate the full standalone baseline, node --max-old-space-size=6144 build-release.mjs, and node prepare-website.mjs. The delivered application itself needs no Node installation.

The reviewed baseline contains public source observations only. Personal imports, browser databases, stored credentials, private backups and machine-specific working folders are excluded. No scheduled cloud collector is enabled. Font licensing and provider/source disclosures are retained.

## Verified browser stock updates · December 3, 2026

The deployed app now fetches daily OHLCV directly from TradingView’s public scanner using CORS and no credentials, key, proxy or application backend. The GitHub Pages app extended real histories for all six starter instruments, repeated automatic checks, and restored saved history after reload. An observed run reached 159 successful checks and 91 extended histories with no failed checks. The desktop edition was also verified.

Active instruments check every 15 seconds while open; broader captured-universe checks use paced four-hour New York queues. The source reports a 15-minute-delayed feed; exact trade time and maximum latency are unavailable. Recent daily bars extend history only after continuity and missing-session checks. A quote can update while older chart history remains held and explicitly dated. This is not an unlimited historical backfill API. See [price-update methodology](PRICE-UPDATES.md) and [live verification](docs/PRICE-UPDATE-QA.json).

The 675-check full suite and seven additional focused checks passed. Final price, release and navigation checks were repeated after the last changes. All six compared local edition pairs match. The earlier public-price failure is resolved by the replacement transport.

## Listing repair verification — December 3, 2026

GM now uses its Nasdaq listing; Cboe uses CBOE:CBOE. AES no longer has a current public quote and retains its dated history with an issuer-sourced explanation. Exact ticker and issuer matching resolves changed listings; ambiguous identities and missing coverage remain explicit. Network errors remain failures with backoff and retry controls.

All 35 test suites / 694 checks passed, with six edition pairs matching. A live-browser export recorded 5,573 successful receipts, zero current request failures and 97 explicitly inactive/uncovered instruments. These are coverage results, not a guarantee of universal or real-time access. See [repair evidence](LISTING-STATUS-FIX.md) and [verification report](docs/LISTING-STATUS-QA.json).
