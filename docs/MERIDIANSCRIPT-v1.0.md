# MeridianScript v1.0

A small interpreted research language built for Meridian. Python-like syntax, vectorized dated series, and direct plotting. It runs entirely in the browser. It is neither Python nor a PineScript-compatible implementation.

```text
# A real-data yield-curve indicator
def smooth_curve(short, long, length):
    return sma(long - short, length)

n = input("Lookback", 20)
curve = smooth_curve(fred("DGS2"), fred("DGS10"), n)
plot(curve, "Smoothed 10Y–2Y curve", "#246cdb")
if last(curve) < 0:
    print("Latest curve is inverted")
else:
    print("Latest curve is not inverted")
```

## Syntax

Numbers, strings, `True`, `False`, `None`, lists, assignment, optional `let`, user functions (`def` and `return`), `if` / `else`, and `for` over lists or bounded `range`. Use spaces for indentation; `#` starts a comment. Functions have positional parameters. Lists, strings, and series support scalar integer indexing, including negative indexes.

Operators: `+ - * / // % **`, `== != < <= > >=`, `and or not`. Exponentiation is right-associative. Division by zero and nonfinite numeric results produce missing values. Scalars broadcast over series. Two series align by **exact date intersection**, preserving missing observations. No silent forward filling or automatic frequency conversion. `if` requires a scalar; use `where` for per-observation selection.

## Data and plotting

- `fred("UNRATE")`: included or user-imported economic series.
- `stock("AAPL", "close")`: included stock history; fields are open, high, low, close, volume. The studio lists its available stock symbols. These are actual daily bars, not live quotes. Arbitrary tickers are not automatically fetched by script.
- `plot(series, title, "#246cdb")`: up to 12 plots.
- `print(...)`: up to 100 console lines.
- `input(label, default)`: a named editable default in source code. The studio generates editable input forms for literal input declarations. Overrides are typed and remain separate from source code.

## Series functions

`sma(x,n)`, `ema(x,n)`, `stdev(x,n)`, `highest(x,n)`, `lowest(x,n)`, `lag(x,n=1)`, `change(x,n=1)`, `pct_change(x,n=1)`, `zscore(x,n=20)`, `rebase(x,base=100)`, `corr(a,b,n=20)`.

Lookbacks count observations. Missing values interrupt rolling windows. Standard deviation uses sample variance. EMA starts from an N-observation simple mean and resets at gaps. Correlation is Pearson correlation over N exact-date pairs. `pct_change` returns percentages; a zero prior value yields missing. `rebase` uses the first nonmissing value in the full source; chart scaling can independently rebase the visible window. A zero base yields missing.

`resample(x, "month"|"quarter"|"year", "last"|"mean"|"sum")` groups actual source rows. Each bucket is dated at its last actual observation, without fabricating month-end observations. Missing values are excluded from aggregation; an all-missing bucket stays missing. This means independently resampled sources may still have different exact dates.

`where(condition, yes, no)`, `clip(x,lo,hi)`, `min(a,b)`, `max(a,b)`, `abs(x)`, `sqrt(x)`, `log(x)`, `exp(x)`, `round(x,n=0)`. Math functions broadcast over series. `min/max` take two element-wise arguments. Invalid square roots/logarithms stay missing.

`len(x)`, `last(x)`, `range(start,end,step)` or `range(end)`, `sum(x)`, `mean(x)`. `last(series)` preserves a missing final value. `mean/sum` of a series exclude missing observations; this differs from rolling windows. Empty mean is missing; empty sum is zero.

## Execution and persistence

Scripts run in a disposable Web Worker. The interpreter exposes no network, DOM, filesystem, object/member access, JavaScript execution, `eval`, imports, packages, classes, `while`, order entry, or trading execution. Limits: 64 KB code, 40,000 observations per series, 10,000 range iterations, 24 function call levels, 30 nested blocks, 1.5 million counted evaluation/rolling work, and a five-second worker timeout. The Stop button terminates the worker. Errors retain the previous successful plots and include source line numbers when available.

Export/import `.meridian` scripts and research project JSON. Projects preserve settings, typed script input values, selected series, imported CSV observations, source code, and domain-anchored annotations. Run the script after restoring a project to regenerate derived plots. Browser storage is best-effort; export a backup. Drawing coordinates are tied to the chart's scale, transform, series selection, and panel. They hide in incompatible views and reappear when those settings are restored.

## Data limitations

The curated library contains 68 applicable FRED series; it does not contain the entire FRED catalog. Any valid FRED CSV with a date column and up to 12 numeric series columns can be imported. Original units for custom series must be verified on FRED; unknown units are labeled as user supplied. Current FRED downloads are revised latest-vintage data, not historical release-time vintages. Observation dates are period labels, not publication dates. This is an analysis studio, not an ALFRED-aware strategy backtester.

FRED's authenticated API is not used. Public CSVs are collected at build time without keys. Browser requests to FRED CSV endpoints can be CORS-blocked; manual CSV import or updated static snapshots provide new data. No proxy is used. CNBC news uses direct public RSS when browser-compatible; feeds can lag, omit companies, or fail. Headlines retain their publication timestamps and are never substituted for prices or rating inputs.

## Research-desk integration and editor tools

`screen(condition)` emits a scalar Boolean screening result; `symbol()` returns the supplied current symbol. In custom stock screens, `stock("CURRENT", "close")` reads the candidate’s real loaded history. Conditions run in bounded workers with progress, cancellation and explicit missing-history exclusions. Saved screens do not invent financial inputs.

The studio editor provides syntax coloring, Ctrl+Space completion, four-space Tab indentation, typed input forms, a statement-level execution trace (at most 200 records), error-line navigation, twenty local versions, comparisons and a forty-indicator local library. Export scripts and the library for portability. Tracing is opt-in and does not grant the interpreter network or browser access. Scalar None equality can identify unavailable final observations; per-observation missing series values still propagate through comparisons.
