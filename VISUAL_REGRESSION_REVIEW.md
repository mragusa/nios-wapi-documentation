# Visual Regression Review

<!-- markdownlint-disable MD013 -->

Generated after `npm run check:visual -- --update-snapshots`.

| Field | Value |
| --- | --- |
| Generated | 2026-09-03T04:13:23Z |
| Commit | `84945b3` |
| Browser project | `chromium-desktop` |
| Viewport | 1440 x 900 |
| Tests | 14 passed, 0 failed |
| Themes | Light and dark |
| Disposition | Baselines created and passing |

## Pages Covered

| Page | Light Baseline | Dark Baseline |
| --- | --- | --- |
| `/` | `home-light-chromium-desktop-darwin.png` | `home-dark-chromium-desktop-darwin.png` |
| `/getting-started/methods/` | `methods-light-chromium-desktop-darwin.png` | `methods-dark-chromium-desktop-darwin.png` |
| `/reference/objects/` | `object-index-light-chromium-desktop-darwin.png` | `object-index-dark-chromium-desktop-darwin.png` |
| `/reference/objects/record-a/` | `record-a-light-chromium-desktop-darwin.png` | `record-a-dark-chromium-desktop-darwin.png` |
| `/reference/structs/` | `structures-light-chromium-desktop-darwin.png` | `structures-dark-chromium-desktop-darwin.png` |
| `/workflows/networks/` | `network-workflow-light-chromium-desktop-darwin.png` | `network-workflow-dark-chromium-desktop-darwin.png` |
| `/openapi/` | `openapi-shell-light-chromium-desktop-darwin.png` | `openapi-shell-dark-chromium-desktop-darwin.png` |

## Evidence Files

- `new/tests/visual/snapshots.spec.mjs`
- `new/tests/visual/snapshots.spec.mjs-snapshots/`
- `VISUAL_REGRESSION_REVIEW.md`

## Usage

Run `cd new && npm run check:visual` to compare the current generated site against the committed baselines. When a visual change is intentional, review the screenshot diff and refresh the baselines with `cd new && npm run check:visual -- --update-snapshots`.
