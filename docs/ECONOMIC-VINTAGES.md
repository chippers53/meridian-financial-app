# Verified economic vintage seed and import guidance

This package contains three real BLS archived Employment Situation releases for UNRATE, with 18 explicitly printed seasonally adjusted headline unemployment-rate observations. It is a small, incomplete vintage seed, not synthetic example data, not a complete history, and not an ALFRED export. No keys, accounts, proxy, Python runtime or browser scraper are needed to read the included files.

## Files

- economic-vintage-seed.json: parent-requested schema 1 with series.UNRATE.vintages, each containing release date, source, rows and coverage.
- bls-vintage-observations.csv: the same real observations in canonical long-form import layout.
- vintage-verification.json: digest, counts, and differences against Meridian's separately dated current FRED UNRATE capture.

## Exact evidence

All values use Table A-1, TOTAL, Unemployment rate, only the Seasonally adjusted columns. The first three numeric columns of each table are NOT seasonally adjusted and were excluded.

- 2020-05-08: https://www.bls.gov/news.release/archives/empsit_05082020.htm — SA columns Apr 2019, Dec 2019, Jan/Feb/Mar/Apr 2020; values 3.6, 3.5, 3.6, 3.5, 4.4, 14.7.
- 2020-06-05: https://www.bls.gov/news.release/archives/empsit_06052020.htm — SA columns May 2019, Jan/Feb/Mar/Apr/May 2020; values 3.6, 3.6, 3.5, 4.4, 14.7, 13.3.
- 2020-07-02: https://www.bls.gov/news.release/archives/empsit_07022020.htm — SA columns Jun 2019, Feb/Mar/Apr/May/Jun 2020; values 3.7, 3.5, 4.4, 14.7, 13.3, 11.1.

The original releases were at 08:30 EDT (12:30 UTC). The pages carry a September 23, 2020 reissue notice, but explicitly state that the headline official unemployment rate was not affected by those occupation-classification corrections. Preserve this archive qualification in the app.

The newest month of each release was its first release; earlier month values are the values printed in that release, not automatically their first release values. Missing months must remain absent. Overlapping values between these three releases do not change. Differences against the current FRED capture are genuine revision examples, not evidence of an intermediate revision date.

Meridian's current captured FRED series (retrieved 2026-11-19T01:40:12.312Z) has Dec 2019 3.6, Apr 2020 14.8, May 2020 13.2 and Jun 2020 11.0. Do not overwrite the old release values with these revised numbers, or describe today's capture as available in 2020.

## ALFRED official manual route

- Form: https://alfred.stlouisfed.org/series/downloaddata?seid=UNRATE
- GDP form: https://alfred.stlouisfed.org/series/downloaddata?seid=GDPC1
- Download options: https://alfred.stlouisfed.org/help/downloaddata

The form allows users to enter historical vintage dates, an observation range, output format and file format. The official help describes ZIP-compressed Excel or tab-delimited text. Download and extract the text file locally, then import or normalize it; a standalone app must not assume browser-native ZIP/XLSX reading if it does not bundle that capability.

## Import adapter guidance

1. Canonical long form: series,vintage_date,observation_date,value,provider,source_url. This package includes an actual-data CSV in that layout.
2. Native ALFRED observations-by-vintage, all observations: first column = observation date, subsequent columns = selected vintage dates. Each nonmissing cell becomes an observation for that explicit vintage date. Require known series ID/unit from accompanying metadata; do not infer units from numbers.
3. Native ALFRED observations-by-real-time-period: observation date, value, realtime_start_date, realtime_end_date. For a requested cutoff select only intervals containing the cutoff; a dot/end-missing value means the interval is still current, not an unknown zero value. Overlapping inconsistent intervals must be flagged.
4. ALFRED initial-release-only output has an observation date, value and initial realtime start. Preserve its initial-release semantics; it does not supply every later full vintage.
5. The new-and-revised-observations-only output is incremental. Do NOT treat it as a complete snapshot. Either reconstruct it with a verified preceding complete vintage and explicit continuity, or store it as partial revision evidence. Missing cells in this output mean no new/revised value, not zero.

Validate date strings strictly; reject observation dates after vintage dates, impossible dates, nonfinite values, duplicate conflicting series/vintage/observation rows, oversized files and missing series IDs. Preserve missing markers such as dot/blank/NA as missing. Keep user imports labeled unverified unless their provenance is independently checked. Observation month is not release date. Prefer explicit publishedAt for intraday cutoffs; otherwise label the as-of selection as end-of-day, not a verified release time.

## Retrieval limitation

Direct HTTP attempts to the official ALFRED graph CSV and series page timed out in this environment, and the web fetcher could not obtain the graph CSV. The vintage-date parameter could therefore NOT be tested or verified. No direct ALFRED download, CORS compatibility, full ALFRED coverage or automatic vintage refresh is claimed. The BLS archived pages were successfully read through the web tool and exact table cells were checked. No CUA, account, key or proxy was used.
