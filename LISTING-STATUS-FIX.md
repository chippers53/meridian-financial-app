# Stock-price listing and coverage repair

December 3, 2026 · Personal portfolio and education only. Not investment advice.

The first three failed checks were GM, CBOE and AES. The ongoing sweep later found BKH, CGABL, VAL, NWE and BIPC. The exported diagnostic receipts identified missing provider symbols rather than HTTP/network failures.

| Instrument | Finding and application behavior | Primary evidence |
|---|---|---|
| GM | Listing transferred from NYSE to Nasdaq on November 17. Requests now use `NASDAQ:GM`; the ticker and issuer are unchanged. | [GM investor release](https://investors.gm.com/news-releases/news-release-details/gm-announces-transfer-stock-exchange-listing-nasdaq) |
| CBOE | The captured exchange was Cboe. The adapter incorrectly treated it as AMEX. Requests now use the provider's actual `CBOE:CBOE` listing. | [Provider symbol catalog](https://scanner.tradingview.com/america/scan) |
| AES | The December 2 take-private closed and common stock ceased public trading. The app shows an explicit inactive-listing explanation, not a fabricated new price or a broken network check. | [AES completion notice](https://www.aes.com/energy-insights/aes-announces-completion-acquisition-consortium-led-global-infrastructure-partners) |
| BKH / NWE | The merger created Bright Horizon Energy. HZN began trading November 16; NWE converted at 0.98 HZN shares. Archived instruments are not silently substituted with HZN prices. | [Issuer filing](https://ir.blackhillscorp.com/node/31961/ixbrl-viewer), [NorthWestern filing](https://www.sec.gov/Archives/edgar/data/1993004/000199300426000072/nwe-20261113.htm) |
| VAL | The December 1 acquisition ended VAL trading; each VAL share converted into 15.235 RIG shares. RIG is a distinct instrument. | [Transocean completion notice](https://transocean.gcs-web.com/news-releases/news-release-details/transocean-closes-valaris-acquisition-creating-worlds-premier) |
| BIPC | The November 19 simplification exchanged the old securities into BIP Inc. The old BIPC view is conservatively limited to observations before the transaction, rather than mixing successor data. | [Corporate structure filing](https://www.sec.gov/Archives/edgar/data/2155396/000110465926131209/tm2629882d2_ex99-1.htm) |
| CGABL | The directory entry is Carlyle's listed subordinated note, not its common stock. No active matching equity-feed quote was returned. This is explicitly classified as source coverage unavailable, not a delisting claim or a successful stock download. | [Issuer SEC filing](https://www.sec.gov/Archives/edgar/data/1527166/000152716626000053/cg-20260930.htm), [provider catalog](https://scanner.tradingview.com/america/scan) |

When a requested provider symbol is missing, the browser now checks the provider's own catalog for an exact ticker, USD currency, active primary stock/fund listing, and matching normalized issuer name. A unique match repairs the mapping and is cached for the session. Ambiguous identities and uncovered instruments are not replaced by unrelated companies. HTTP, network and malformed-price errors remain actual failures and retain backoff; they are not relabeled as coverage gaps.

The data-source page now lists every unresolved symbol with its reason and source, provides an explicit retry control, and separates current request failures from inactive/uncovered instruments and historical failed-attempt counts. Saved failures are prioritized for a real recheck on launch. Expected unavailable coverage is rechecked in subsequent four-hour New York slots rather than hammered every 15 seconds.

Inactive instruments retain their source archives, but their current quote/change is unavailable and the historical analysis view stops before the documented listing event. Default current research-map ratings exclude these archived instruments. No merger conversion or acquisition consideration is shown as a market price. These listing-event annotations do not create a historical point-in-time index membership dataset.

The direct source, browser-only operation, no-key/no-proxy design, 15-second active checks and four-hour background schedule remain unchanged. Recent scanner bars still require the existing continuity and missing-session checks before extending long-term history. A valid current quote may update while an older chart remains held at its actual source date.
