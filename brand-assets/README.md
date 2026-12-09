# Elor Lighting - Brand Assets

Master logo kit for **Elor Lighting**. SVG is the source of truth. Keep this
folder as the canonical reference.

The wordmark, stacked lockup, and cluster emblem are the official artwork
supplied as SVG (December 2026). Do not regenerate them from
`logo-src/build-logo.py`; that script produced the previous Cormorant stand-in.

## The mark - "The Crystal Cluster"

The O of ELOR is not drawn, it is suspended. A scatter of crystal drops holds
the shape of the letter the way a chandelier holds the shape of a circle.

## Files

### `svg/` (vector master, use these wherever possible)
| File | Use |
|---|---|
| `elor-logo-horizontal-on-dark.svg` | Wordmark, white, for dark backgrounds |
| `elor-logo-horizontal-on-light.svg` | Wordmark, black, for light backgrounds |
| `elor-logo-horizontal-gold.svg` | Wordmark, gold `#F3CA7F` |
| `elor-logo-stacked-on-dark.svg` | Wordmark + Lighting Pvt. Ltd., white |
| `elor-logo-stacked-on-light.svg` | Wordmark + Lighting Pvt. Ltd., black |
| `elor-logo-stacked-gold.svg` | Wordmark + Lighting Pvt. Ltd., gold |
| `elor-emblem-on-dark.svg` | Cluster alone, white |
| `elor-emblem-on-light.svg` | Cluster alone, black |
| `elor-emblem-gold.svg` | Cluster alone, gold |
| `elor-app-icon.svg` | Rounded-square app icon (obsidian bg baked in) |

Site copies live in `public/brand/` (`logo-wordmark.svg`, `logo-wordmark-dark.svg`,
`logo-wordmark-gold.svg`, `logo-stacked.svg`, `logo-stacked-dark.svg`,
`logo-stacked-gold.svg`, `logo-mark.svg`). The nav and footer render the
horizontal wordmark inline via `components/ui/Wordmark.tsx` so it can inherit
`currentColor` (pearl on the hero, ink after scroll).

### `png/` (raster exports)

PNG exports in this folder are from the previous generated wordmark. Re-export
from the official SVGs before using a raster file in print or social.

## Colour

| Token | Hex | Use |
|---|---|---|
| Official gold | `#F3CA7F` | Supplied wordmark gold |
| White | `#FFFFFF` | Wordmark on dark |
| Black | `#000000` | Wordmark on light |

## Usage rules

- **One colour throughout.** Letters and cluster always share a colour.
- **Clear space:** keep at least the diameter of the cluster clear on all sides.
- **Minimum size:** do not set the horizontal wordmark below 24px tall on screen.
  Below that, use the emblem.
- **Favicons** use `elor-app-icon.svg` / the favicon PNGs. The scattered cluster
  turns to mush in a 16px browser tab.
- **Do not:** stretch, rotate, outline, add shadows or glows, or place the
  on-dark wordmark on light (and vice versa).
