# Atlas 09 comparison and revision

Reference: 09-atlas-cards.png, four 752 × 452 page images. Live desktop comparison: 1504 × 904, displayed at half size beside each reference page.

## Differences confirmed before this revision

| Area | Previous implementation | Correction applied |
|---|---|---|
| Type | Small system text; 14px navigation and 18px brand | Locally embedded condensed font, 17px navigation, 26px brand and 38px page titles |
| Surfaces | Broad light blue gradients | Dark navy surfaces, subtle highlights and restrained borders |
| Overview | Main map began at y=363; 666px tall at the comparison viewport | Controls moved into a real menu; history settings/provenance moved below; chart area and side cards rebalanced |
| Heatmap | Pale tiles, small sector labels, black ticker text | Dark tinted emerald/scarlet tiles, larger white ticker/sector labels; source weights and limits unchanged |
| Stock page | Tall quote block and a separate scrolling study row | Compare controls/chips moved into a menu; study selector shares the timeframe row |
| Chart sizing | Fixed 250-unit plot stretched into cards of other heights | Drawing coordinates now follow the actual card height; source values unchanged |
| Economics | Several control rows above a large chart | One selector row, display/tools menu, wide chart and observation/context cards |
| Strategy Lab | Project forms and tools before the editor; empty results panel | Toolbar menus, editor beside actual example results, metrics and saved/example list |
| Embedded pages | Second action header and internal iframe scrolling | Tool actions moved into page menus; frame height follows document content |

## Verification status

The full 31-suite run passed all 659 checks. After the final typography and chart-coordinate changes, the 27 page/learning checks, 42 market/interface checks and 11 navigation checks passed again. Local edition hashes match across all six compared file pairs.

- The main source and embedded scripts compile.
- The index-label observer regression passes: repeated calls do not keep mutating the labels.
- Chart-height regression passes: axes, dates and crosshair geometry follow card height without changing values.
- The default ten-year AAPL strategy runs on 2,514 actual observations with causal next-open execution and explicit hypothetical-result limitations.
- Final Chrome verification completed December 2, 2026 (New York). All 12 routes were exercised on desktop and at 390px mobile width without horizontal page overflow. The four-page comparison was reopened against the original reference; functional data and controls remain deliberately different from illustrative mockup content.
- The reviewed public release is published at https://chippers53.github.io/meridian-financial-app/ with source at https://github.com/chippers53/meridian-financial-app. Personal browser data and imports are excluded.

The comparison HTML opens the actual Website copy beside the original reference, with page buttons for Overview, Stock Analysis, Economics and Strategy Lab. Values in the mockup are illustrative; the application retains real dated data and honest missing-data notices.
