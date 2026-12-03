# Direct browser stock-price updates

December 3, 2026 · personal portfolio and educational use only. Not investment advice.

The stock updater now uses TradingView's public daily scanner directly from the browser. The previous Stock Analysis history route did not return a CORS permission header for the GitHub Pages origin, even though it returned HTTP 200 outside a browser. It is no longer the live application's stock-price transport. No proxy, API key, visitor login, local data collector or application backend is involved.

Active stocks (including the six initial instruments) check every 15 seconds while the app is open. The captured company universe is queued at launch and every four hours from midnight in New York. Paced batches avoid a request per stock; unknown or missing symbols are reported individually. The source commonly reports `delayed_streaming_900`, meaning a 15-minute-delayed feed. Exact last-trade time and maximum latency are not supplied. The daily session-start timestamp, observed session date and download time are shown separately. A successful check after market close need not change the price.

The scanner supplies up to three recent daily OHLCV sessions and a completed-week OHLC anchor. These are real source observations. Earlier included and saved history is retained. New sessions enter chart history only when shared closes or the completed-week OHLC anchor match within 1%, with no intervening trading-session gap. Split adjustments are not independently certified. If continuity cannot be verified, the latest quote still updates but historical charts and ratings retain their actual dates and the reason is disclosed. Missing days are never fabricated. This source cannot backfill an arbitrary long absence; compatible real history can be imported through the existing tools.

Quote receipts and safely extended histories are saved in browser storage. Saving is throttled rather than postponed until a full-universe sweep ends. The saved quote survives a failed later request. Custom CSV workspaces remain independent and paused; live quotes do not override imported values or historical research cutoffs. Local HTML, the local launcher and the website contain the same adapter. The browser and provider still determine whether a request is permitted; failures and backoff remain visible.

Regression checks cover real captured rows, source identity/currency, timestamps and delay modes, invalid/future/duplicate observations, safe completed-week continuity, missing-session and split/basis rejection, isolated missing symbols, batching, rate limits, quote-only updates, repeat checks and saved-history integration. Live-origin verification is recorded in `PRICE-UPDATE-QA.json` after deployment.

Primary source: https://scanner.tradingview.com/america/scan · field metadata: https://scanner.tradingview.com/america/metainfo · provider: https://www.tradingview.com/
