# Maruthi Polytechnic colour guide

The selected Blueprint palette: one flood colour, one golden partner, cool neutrals. The flood colour fills whole
sections edge to edge, with white text on it, so the site is recognised by its
blue before anyone reads a word. The values live in `src/styles/global.css`
(`:root`). The homepage and all inner pages share these roles through both the current
and legacy token names.

## The palette

| Colour | Hex | Token | Allowed for | Not allowed for |
| --- | --- | --- | --- | --- |
| Blueprint blue | `#123e70` | `--crest` | Flood bands, edge to edge. Links, numbers, step circles and outline buttons on paper or white. | Small fills such as stripes or thin bars sitting on another colour. Gradients. Text on gold. |
| Blueprint blue, hover | `#0d3159` | `--crest-hover` | The hover state of Blueprint blue buttons. | Anything else. |
| Blueprint gold | `#f4b942` | `--gold` | Primary buttons, the AICTE fact card, seat badges, dots on blue bands, link underlines. | Text or icons on paper or white (1.8:1, unreadable). Backgrounds of whole sections. |
| Gold, hover | `#ffd06a` | `--gold-hover` | The hover state of gold buttons. | Anything else. |
| Night | `#101b2c` | `--night` | Headings and text on paper, white, photo sky and gold. Text on gold buttons. | Large flood bands where Blueprint blue is specified; matching deep-ink footer and campus remain. |
| Slate | `#384650` | `--slate` | Body text and captions on paper and white. | Text on Blueprint blue. |
| Paper | `#f2f5f7` | `--paper` | Light section grounds. | Text. |
| Bronze link | `#875000` | `--blueprint` | Text and link accents on cool paper or white, legacy accent role. | Text on blue or dark backgrounds. |
| White | `#ffffff` | `--on-crest` | Text on Blueprint blue; cards and light section grounds. | |
| Soft white | `#dce9f5` | `--on-crest-2` | Sublines and captions on Blueprint blue. | Headings. |
| Photo sky | `#d8e6f2` | `--crest-sky` | Photo frames only (the frame behind the students, empty photo boxes). | Section grounds, cards, text. |

WhatsApp green (`#0f7a3e`) is not part of the palette. It stays on the
WhatsApp button and nowhere else.

### Where the colours come from

- **Blueprint blue** is the user-selected institutional Blueprint navy, paired with the existing
  crest; the original logo remains unchanged.
- **Blueprint gold** is the selected gold partner, harmonising with the crest’s wheat. It is also the colour of
  the "Ask about a seat" button in the header, so the whole site shares it.
- The students' grey coats and the yellow tripod in the opening photo sit well
  on both colours, which is why that photo leads.

## Measured contrast

WCAG 2.2: 4.5:1 is AA for body text, 7:1 is AAA, 3:1 is enough for large text
and for buttons and focus rings.

| Pair | Ratio | Pass |
| --- | --- | --- |
| White on Blueprint blue | 10.8:1 | AAA |
| Soft white on Blueprint blue | 8.7:1 | AAA |
| Gold on Blueprint blue | 6.1:1 | AA (dots, underlines, focus ring) |
| Blueprint blue on paper | 9.8:1 | AAA |
| Blueprint blue on white | 10.8:1 | AAA |
| Blueprint blue on photo sky | 8.5:1 | AAA |
| Night on paper | 15.8:1 | AAA |
| Night on white | 17.3:1 | AAA |
| Night on gold | 9.8:1 | AAA |
| Night on photo sky | 13.6:1 | AAA |
| Slate on paper | 8.9:1 | AAA |
| Slate on white | 9.7:1 | AAA |
| Bronze link on paper | 6.0:1 | AA |
| Focus blue on paper | 9.8:1 | AA |
| White on WhatsApp green | 5.4:1 | AA |
| Gold on paper | 1.6:1 | Fails: never use gold as text on light grounds |

## Rules

1. **Never more than two colours in one section.** A flood band is Blueprint blue
   with gold. A light section is paper or white with blue or bronze text,
   and gold as a filled badge or decorative underline. No third accent, and no gradients.
2. **Flood whole bands, edge to edge.** Blueprint blue is a background for a
   whole section, not a stripe or a box inside one. On the home page the
   opening and the hiring row, the campus, and the WhatsApp question are
   flooded; the rest sit on paper or white. Keep a light section between
   two flood bands so the page has a rhythm.
3. **Photos sit in big rounded frames.** On a flood band, a photo gets a
   frame with corners of about 1.5 to 1.75rem. Cut-out photos stand in a photo
   sky frame and may rise out of its top. Where cards meet a frame, cut a
   notch in the frame for them so the pieces lock together.
4. **One primary button per screen.** The primary button is a gold pill with
   night text. The secondary is a white outline pill on Blueprint blue, or a
   Blueprint blue outline pill on light grounds.
5. **Focus rings follow the ground:** gold on Blueprint blue, Blueprint blue on light
   grounds.
