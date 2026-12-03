CURRENT DIRECT STOCK-PRICE UPDATE — DECEMBER 3, 2026
The browser-only updater now uses TradingView’s CORS-enabled daily scanner.
Active stocks check every 15 seconds; the universe checks in four-hour NY slots.
Source session dates, reported delay, download times and continuity holds are
explicit. Earlier history is retained; missing sessions are never invented.
See PRICE-UPDATES.md and PRICE-UPDATE-QA.json for the current implementation.
This supersedes earlier Stock Analysis transport and price-feed-failure notes.

ATLAS 09 MATCHED-CANVAS REVISION — 29 NOVEMBER 2026
The reference and live app were compared at the same 1504 × 904 desktop canvas.
This revision replaces the prior small type and light blue card treatment with
larger condensed typography, restrained dark surfaces, consistent line icons,
a compact map header and tool menus, and better chart/card proportions.
The font and its full license are embedded locally; no web-font request is needed.
Overview controls and provenance are retained below or in explicit menus. The
map preserves actual constituent/cap weights, sector zoom and stock navigation.
Stock Analysis has a compact quote header, a study selector, real volume bars,
numeric research ratings and actual FY fundamentals. Settings remain accessible.
Economics has a single selector row, a wide chart, observation cards and context.
Strategy Lab has code beside a real hypothetical ten-year example, results and
local saved/example projects. Buy-and-hold is labeled a price-only reference.
The label-observer loop found in QA is fixed and has a regression check.
Final Chrome verification completed December 2, 2026 (New York). All 12 routes
were exercised on desktop and at 390px mobile width with no page overflow.
Company search, heatmap mode switching, chart inspection, economics and actual
strategy results were checked. The 31-suite run passed all 659 checks.
This supersedes earlier layout dimensions and chart-tab descriptions.

ATLAS 09 STRUCTURAL REBUILD — 29 NOVEMBER 2026
This release replaces the three active theme modules with one application
composition and one maintained Atlas design system. Older component mechanics
remain isolated in a lower CSS layer. This supersedes earlier layout dimensions.
The desktop shell uses a 240px rail, a 64px app bar, a bounded 1560px workspace,
16px card spacing, readable navigation, and proportioned summary cards.
Overview has a cap map beside compact Fear & Greed, breadth and sector-relative
cards. Stock Analysis has a company quote header, study tabs, real eligible volume,
compact numeric category scores and current-window key figures. Full analytics
and source limitations remain accessible in expandable sections.
Economics and Strategy Lab use rebuilt HTML templates. Economics has a wide chart,
actual observation cards and side-by-side context/latest-source panels. The lab
places the editor beside real results and saved local experiments.
All 12 routes were checked in Chrome at desktop and 390px mobile width. Company
search opened AAPL; an example ran on 11,583 real source bars. Ideas examples were
loaded and excluded from forecast consensus; mobile routing and the news drawer
worked. No page-level horizontal overflow was found. Empty/missing values remain
explicitly unavailable. Emerald #00D26A and scarlet #FF3B30 are preserved.
Data collection remains browser-only, key-free and direct-source. Existing source
licensing, delays, stale-data warnings and local-only statement restrictions apply.
Local copies are updated; no GitHub publication is part of this rebuild.

ATLAS 09 LAYOUT REFINEMENT — 29 NOVEMBER 2026
The layout now follows mockup 09 structurally: a single 56px app bar, compact
180px grouped rail, a concise heading and common 12px card gaps / 11px corners.
Index cards include sparklines of real last-35-observation closes (or fewer when
history is shorter), not generated examples. Their trend can differ from day change.
Full source dates remain inspectable. Positive emerald and negative scarlet remain.
Stock Analysis defaults to one visible selected study; its tabs and All charts
expose all selected studies. Actual eligible category scores and current-window
figures appear beside the chart. Detailed ratings remain below. Header search opens
the selected company's analysis; comparisons use the explicit Compare control.
Economics uses a wide chart canvas with an expandable series picker and drawing
tools. Strategy Lab places code and real results side by side, stacking on mobile.
News remains available through the News drawer. Refresh, pause, imports, exports,
historical lens and layout reset are in My workspace. Disclaimers stay at page top.
Standalone HTML export resets the live layout wrappers before reinitialization.
This is a local UI release across all three editions. No GitHub publication.
Data-source, timing, licensing and eligibility limits in the guide still apply.

ATLAS CARDS UI RELEASE — 29 NOVEMBER 2026
Selected direction: option 09, Atlas Cards. Shared navy cards, softer spacing,
concise page titles and consistent controls across all research pages. Positive
emerald #00D26A and negative scarlet #FF3B30 remain unchanged.

Desktop navigation is grouped in one sidebar. Smaller screens use an accessible
page selector. Header search finds captured listings and opens stock analysis,
with arrow-key / Enter selection, Escape dismissal and explicit empty results.
Major index summaries appear above the market-cap map. Full historical index,
exchange and sector charts remain below. The map retains sector zoom and filters.
Personal-use / education / not-investment-advice notice remains at the top of each
page; full disclosures expand on demand. Dated-data status stays visible, with
details for source failures and freshness. Historical coverage is in Data & Sources.
This is a local release; no GitHub push or public deployment was performed.
Existing key-free source restrictions, eligible rating rules, storage and update
schedules are unchanged. Browser-open collection only; no background closed-app feed.

MIDNIGHT OBSERVATORY RELEASE — 28 NOVEMBER 2026
The entire app now uses Midnight Observatory, including embedded research pages.
Bright emerald #00D26A and scarlet #FF3B30 retain their positive/negative meaning.
Source, storage and update controls are grouped under Data & Sources. Side rails
hide on narrower screens; data/workspace actions and the historical lens collapse.

CURRENT AUTOMATIC SOURCE CAPABILITIES (supersedes older source descriptions)
S&P 500 and Nasdaq Composite daily closes, plus sampled Dow closes, update from
History of Market with linked attribution (numeric data CC BY 4.0). Dow observations
are sampled, recently weekly. Missing OHLCV values are never fabricated. Index
close comparisons can be newer than OHLC-dependent studies. NYSE Composite still
uses its dated baseline; no verified new browser feed is connected for it.
https://historyofmarket.com/license/

Annual, quarterly and TTM income statements, balance sheets and cash flows update
from Quotelinks on PRIVATE LOCAL origins only. Its terms prohibit public apps from
offering this data to others, even for free. Therefore the public website disables
this adapter and retains its dated SEC baseline. No full-statements public-browser
source has been verified and licensed for this release. 39 fields are validated;
missing values stay missing. Derived and approximate fields are identified.
https://www.quotelinks.com/tos.html

Analyst consensus updates from US Markets Today with attribution: count, average,
median, low/high and source date where supplied. NVDA returned HTTP 200 with CORS
in Chrome; AAPL timed out. Outages retain clearly dated previous captures. Coverage
is not guaranteed for all tickers. Expired opinions are excluded from current ratings.
https://usmarketstoday.com/docs

The browser fetches, validates, calculates and saves observations in IndexedDB.
No visitor keys, proxy, collection backend or Alpaca. Index manifests are checked
every 15 seconds while open; unchanged datasets are not downloaded again. Statements
and analyst captures use four-hour New York slots with paced queues and backoff.
An open browser is required; reopening catches up. Download and source dates are
distinct. New financial revisions become eligible on first observation, not backdated.
Daily/sampled publication is not a real-time or guaranteed 15-minute service.
Local and hosted origins have separate storage. Export backups before clearing it.

Personal portfolio and education only. Not investment advice. Ratings, forecasts,
sentiment and experimental associations are uncertain and are not recommendations.

BROWSER-ONLY COLLECTION UPDATE — 28 NOVEMBER 2026
The browser handles direct downloads, calculations, scheduling and local storage.
Read BROWSER-DATA-GUIDE.txt for the new company-news, Mastodon.social, quarterly
financial and Treasury adapters, verified sources and explicit remaining limits.
No data collector, proxy or new repository was created.

MERIDIAN — REAL-DATA PERSONAL RESEARCH DASHBOARD

NYSE: 2173 of 2173 captured stocks have valid real histories; 2167 have finite overall ratings. 0 insufficient source histories, 6 loaded histories without sufficient rating inputs. Nasdaq: 3431 of 3440 histories, 3404 finite ratings. 5673 total included instrument histories.

OPEN LOCALLY
For automatic stock/ETF updates, double-click Desktop/Meridian.exe or its app icon. It serves the app only on your computer and opens the browser; no data proxy or development runtime. Directly opening the HTML remains an offline fallback because the verified price source rejects file origins. Included data works offline. Long-term histories save automatically in browser storage where available. Open Long-term price storage & automatic updates to inspect progress, export/import saved history backups, or configure your published static data website for automatic local updates.

OPEN ON THE WEB
Upload Website contents following FREE-HOSTING.txt. The app automatically caches histories on opening and checks for newer published snapshots every 15 seconds. Changed histories add/correct dated rows while retaining compatible earlier local history. No visitor key, account, backend or runtime is required.

REAL-TIME LIMIT
Stock Analysis daily OHLCV is now verified directly from a normal browser origin; active stocks check on launch and every 15 seconds, with paced full-universe sweeps each four-hour New York slot. See AUTOMATIC-UPDATES.txt for latency and remaining blocked categories. The current verified sources deliver dated daily observations. Direct browser Yahoo intraday, Nasdaq and Stooq checks failed; no proxy or keys were added. Polling is not a live quote stream. The separate optional publisher workflow has not been deployed here. Source dates and stale warnings remain visible.

322 automated checks passed. See TEST-REPORT.txt, NYSE-COVERAGE.csv, NASDAQ-COVERAGE.csv and FUNCTION-AVAILABILITY.txt for exact capabilities, coverage and remaining limits. Personal use and engineering portfolio; historical research signals are not investment recommendations.

2026-11-17 ECONOMIC RESEARCH STUDIO / MERIDIANSCRIPT v1.0
Right panel: direct key-free CNBC market/economy RSS checked each minute on an active page; source publication/check dates and failures shown. Company headline matching is incomplete and dated company-news samples may supplement it. Direct headlines do not change the four-hour research-rating publication schedule.
Economic studio: economic-lab.html, 68 real FRED histories (315598 source rows), selectable charts, native/indexed/%/log scales, transforms, timeframes, separate/overlay panels, domain-anchored trend lines/levels/rectangles/text, keyboard point placement, undo/redo, SVG export, local projects, script and CSV import/export. Click Economic studio in the desktop app to open its embedded self-contained copy; a separate HTML is also supplied. Download studio makes another self-contained file.
MeridianScript v1.0 is an original interpreted research language, with Python-like functions/loops/conditions and vector series/math/plotting; resource limits and worker termination protect the UI. No JavaScript eval, network or page access is exposed by the interpreter. See MERIDIANSCRIPT-v1.0.md.
FRED public CSV collection needs no provider key but actual direct browser reads failed CORS verification. New economic observations require CSV import or a newer published static snapshot. Existing histories remain available offline. The complete FRED catalog is linked, not copied; custom CSVs extend the 68-series library. Revised macro data cannot support publication-aware backtesting. No host or scheduled publisher was deployed.
377 automated checks passed across 19 suites; Chrome real-data plots, news, annotations, CSV validation, project roundtrip and phone layout checked. Desktop file launch remains unverified.

2026-11-17 LOCAL RESEARCH DESK RELEASE
All ten research workflows are now included: watchlists, advanced/coded screens, local alerts/history, BLS/FOMC/Nasdaq calendar, holdings analysis/rebalancing, company financial research, linked saved workspaces, future-hidden price replay, research notebook, and enhanced MeridianScript editor. See RESEARCH-DESK-GUIDE.txt for limits and CSV formats. New runtime dependencies: none. Provider keys/accounts: none. Publication: local only.
413 automated checks across 20 suites passed. Chrome tests covered numeric and coded screens, nonduplicate alerts, actual calendar events, portfolio and rebalance calculations, company data, workspace restore/linked pins, replay, notebook chart capture, typed script inputs/debug trace, completion/library, research backup review/restore, persistence and 390px layouts. Direct desktop double-click remains unverified; this release does not claim that check passed.
Personal holdings/notes/imports remain local browser data and are not embedded in public release snapshots. Local alerts cannot run after the app closes. Portfolio history reconstructs current quantities without dividends or actual trading cash flows. Missing data stays unavailable.
