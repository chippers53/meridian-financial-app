# Meridian · Financial Research

[Open the live dashboard](https://chippers53.github.io/meridian-financial-app/) · [Download the portable app](https://github.com/chippers53/meridian-financial-app/releases/download/v1.0.0-atlas/Meridian-Standalone.zip) · [Project guide](project/Meridian-Project-Guide.pdf)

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

## Final public-origin check

The deployed Pages app loaded in Chrome without script errors. Source receipts showed successful index, market-cap and analyst observations. Direct stock-price requests returned `Failed to fetch` during the final check; the app retained its dated real baseline, displayed failures and scheduled backoff. This release does not guarantee an available live price feed. The Windows standalone launcher opened its local dashboard successfully. All six compared edition pairs matched.
