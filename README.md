# CU Boulder × Metropolis — Quarto reveal.js template

A reveal.js Quarto port of the `cubeamer` (Metropolis) Beamer template:
light slides, dark title & closing slides, CU **gold** (`#CFB87C`) accents,
Hanken Grotesk / Fira Mono type, a slim black footer band, and interactive
R code cells (webR via [quarto-live](https://github.com/r-wasm/quarto-live))
with a run spinner and Jupyter-style "✓ 569ms · just now" timing.

## Use as a template

Push this repository to GitHub, then anyone (including future you) can
scaffold a new talk with:

```bash
quarto use template <github-user>/<repo-name>
```

Quarto copies everything — `template.qmd` (renamed after your new directory),
the theme, the footer/spinner/carousel includes, the bundled quarto-live
extension, and `img/` — so the new deck renders immediately.

## Files

| File | Purpose |
|---|---|
| `template.qmd` | Scaffold copied by `quarto use template` |
| `cu-boulder-template.qmd` | The working example deck — same content |
| `cu-boulder.scss` | The theme. All CU colors live at the top |
| `cu-webr-status.html` | Run spinner + "✓ 569ms · just now" chip for webR cells |
| `cu-section-carousel.html` | Outline picker-wheel on section divider slides |
| `export-pdf.mjs` | One-command PDF export (`node export-pdf.mjs`) |
| `_extensions/r-wasm/live/` | quarto-live (webR) — bundled dependency |
| `img/` | Footer logo and figures |

## Render

```bash
quarto preview cu-boulder-template.qmd        # live preview in browser
quarto render  cu-boulder-template.qmd        # → HTML deck
quarto render  cu-boulder-template.qmd --to pdf   # PDF (requires Chrome/Chromium)
```

Note: open the deck via `quarto preview` (or any local web server), not by
double-clicking the HTML file — browsers block quarto-live's module scripts
on `file://` URLs.

**PDF export** — after rendering, run:

```bash
node export-pdf.mjs                # → cu-boulder-template.pdf
node export-pdf.mjs my-talk.html   # any rendered deck in this directory
```

(Requires Playwright once: `npm install playwright && npx playwright install chromium`.)

Manual alternative: open the deck in Chrome with `?print-pdf` **before** the
`#` in the URL (e.g. `…/deck.html?print-pdf`, not `…#/slide?print-pdf`), then
print with margins **None** and **Background graphics** checked — without
that checkbox the black band, dividers, and gold accents disappear.

Slides, dark dividers, columns, and code all print faithfully; the *outputs*
of interactive webR/Pyodide cells don't (they exist only in a live browser
session), so for handouts consider a static figure next to any cell whose
result matters.

## Slide recipes

- **Section divider (with outline carousel):** `# My Section {.section}`
- **Content slide:** `## My slide title`
- **Closing / Q&A:** `# Thank You {.standout background-color="#000000"}`
- **Two columns:** standard Quarto `:::: {.columns}` / `::: {.column width="60%"}`.
- **Blue question card** (don't use a `####` heading inside — it breaks reveal):
  ```
  ::: {.cublock}
  ::: {.cublock-title}
  What about a question to the audience?
  :::

  ::: {.fragment}
  Followed by the answer.
  :::
  :::
  ```
- **Interactive R cell, code beside output:**
  ````
  ::: {.webr-split}
  ```{webr}
  plot(rnorm(100))
  ```
  :::
  ````
  Omit the `.webr-split` wrapper for the stacked (code above output) layout.

## Options

- **No Outline slide:** set `toc: false` in the YAML (or delete the
  `toc:` / `toc-title:` / `toc-depth:` lines). The section carousel still
  works — it falls back to scanning the section title slides.
- **Keep a section out of the outline & carousel:** `# Backup {.unlisted}`
  (the Appendix in the example shows this).
- **Footer text / logo / page numbers:** `footer:`, `logo:`, and
  `slide-number:` in the YAML.
- **Colors, fonts, footer geometry:** the variables at the top of
  `cu-boulder.scss` (`$cu-*`, `$footer-h`, `$progress-h`).

> Note: vanilla reveal.js can't show the *live section name* in the footer the
> way Beamer does, so the footer here is a fixed string (`footer:` in the YAML).
> Everything else — gold progress bar, fraction page numbers, section pages,
> standout, blocks — maps directly.
# quarto-presentation-cu-template
# siam-july-2026
