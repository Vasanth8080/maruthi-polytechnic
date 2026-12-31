# Maruthi Polytechnic: colour system

This is the approved photographic Manrope reference direction, refined without changing its layout or content. Keep the deep technical blue-teal ink and restrained sage action; cool blue-grey surfaces support photos, curriculum and outcomes. Do not turn the crest into a new accent palette or repeat the other institutes' colour systems. The photographic colours stay natural.

## Semantic roles

| Role | Hex | Use |
|---|---|---|
| Ink | `#142D32` | Main text and dark footer ground |
| Technical teal | `#183F41` | Main dark action, selected control, restrained dark areas |
| Headings | `#183B3E` | Headings on white and fog |
| Supporting text | `#526665` | Captions and secondary text on white/fog |
| Body/link teal | `#345A51` / `#28564B` | Secondary text and underlined links |
| White | `#FFFFFF` | Main page ground and text on dark surfaces |
| Cool fog | `#EEF4F5` / `#EAF1F3` | Quiet supporting surfaces and bento cards; not text |
| Muted aqua tint | `#E3EEF1` | Information panels and gentle gradient with `#F4F7F8` |
| Sage | `#D5E9B8` | Primary action, selected-state outline, compact labels; always dark ink on light sage |
| Sage hover | `#CDE7B1` | Press/hover for primary action |
| Control boundary | `#718A8E` | Visible outlines for controls, not decorative text |
| Focus blue | `#205A77` | Visible keyboard focus ring against light surfaces; sage on dark hero/footer |
| Fine rule | `#DCE6E8` | Decorative section separators, never relied upon alone for identifying a control |
| Hero gradient | `#4B7285` → `#335E69` → `#183C3B` | The approved blue-green photographic composition, with an additional left overlay supporting readable text; right photo stays natural |

Error and pending status retain the existing text labels, not colour alone. Selection uses a distinct inset border; dropdown hover includes underline, current navigation keeps its active underline, and controls keep visible focus outlines. On mobile, scroll padding accounts for the fixed action bar so keyboard focus and anchor navigation can remain visible.

## Contrast measurements

Using the WCAG relative-luminance formula:

| Foreground / background | Ratio |
|---|---:|
| Ink / white | 14.47:1 |
| Technical teal / sage | 8.86:1 |
| Caption / cool fog | 5.48:1 |
| Link / cool fog | 7.49:1 |
| New control boundary / cool fog | 3.30:1 |
| Old control boundary #8CA09A / white | 2.76:1 (replaced) |
| Focus blue / cool fog | 6.77:1 |

Actual desktop hero at 1366px, conservatively sampling rendered background across the text rectangle with text made transparent (location excludes the decorative dot):

| Text area | Before minimum | After minimum |
|---|---:|---:|
| Location text area | 2.98:1 | 5.86:1 |
| White headline box | 2.37:1 | 4.96:1 |
| Sage headline box | 3.30:1 | 5.10:1 |
| Body text box | 4.81:1 | 6.57:1 |
| Photo-label small text box | 5.05:1 | 7.76:1 |

Intermediate screens required a stronger scrim than desktop: five sampled widths (768, 945, 1024, 1150, 1199) have conservative minima of 6.21:1 for the location, 6.63:1 for the white headline, 5.33:1 for the sage headline and 6.58:1 for the body. The mobile text area remains on a solid dark field.

WCAG 2.2 requires 4.5:1 for normal text, 3:1 for large text and meaningful non-text boundaries. A mathematical token check is not sufficient for a photo/gradient overlay: inspect the rendered composition, including narrow viewports. Avoid colour-only interactive state indicators. Automated accessibility tests are helpful but do not replace manual keyboard and visual inspection.

## Current guidance and restrained trend reference

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — contrast, non-text contrast, colour-independent indication and visible unobscured keyboard focus.
- [Material Design 3 colour roles](https://m3.material.io/styles/color/the-color-system/) — explicit foreground, surface, action and boundary roles.
- [Vercel design guidelines](https://vercel.com/design/guidelines) — legible interactive states and keyboard feedback.
- [Adobe design trends 2027](https://www.adobe.com/in/express/learn/blog/design-trends-2027) — intentional human-centred design; authentic campus photos remain the hero.
- [Pantone 2027 Aqua Splash](https://www.pantone.com/articles/press-releases/pantone-announces-color-of-the-year-2027-aqua-splash) and [Coloro key colours](https://coloro.com/key-colors) — directional cool/aqua/blue inspiration only, used in subtle support surfaces and focus; not a literal branded trend colour.

Baseline and refined versions were each checked at 390px and 1366px on all 30 routed pages; the final 404 was also checked at both widths. No automated WCAG A/AA violations were found in those scans. Manual tests verified dropdown underline/contrast, visible 3px focus rings in the mobile drawer and admission fields, and selection outlines. No new marketing claim, layout, photograph or logo was introduced.
