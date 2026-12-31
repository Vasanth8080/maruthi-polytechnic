# Maruthi Polytechnic colour guide

One flood colour, one partner, a few neutrals. The flood colour fills whole
sections edge to edge, with white text on it, so the site is recognised by its
blue before anyone reads a word. The values live in `src/styles/global.css`
(`:root`). The home page uses them now; the other pages still use the older
tokens and should move over page by page.

## The palette

| Colour | Hex | Token | Allowed for | Not allowed for |
| --- | --- | --- | --- | --- |
| Crest blue | `#183f96` | `--crest` | Flood bands, edge to edge. Links, numbers, step circles and outline buttons on paper or white. | Small fills such as stripes or thin bars sitting on another colour. Gradients. Text on gold. |
| Crest blue, pressed | `#13347d` | `--crest-hover` | The hover state of crest blue buttons. | Anything else. |
| Wheat gold | `#f4a51c` | `--gold` | Primary buttons, the AICTE fact card, seat badges, dots on blue bands, link underlines. | Text or icons on paper or white (1.9:1, unreadable). Backgrounds of whole sections. |
| Gold, pressed | `#ffbb45` | `--gold-hover` | The hover state of gold buttons. | Anything else. |
| Night | `#0e1a33` | `--night` | Headings and text on paper, white, crest sky and gold. Text on gold buttons. | Large dark backgrounds (the footer keeps its own graphite). |
| Slate | `#39414a` | `--slate` | Body text and captions on paper and white. | Text on crest blue. |
| Paper | `#f5f5f2` | `--paper` | Light section grounds. | Text. |
| White | `#ffffff` | `--on-crest` | Text on crest blue; cards and light section grounds. | |
| Soft white | `#dbe3f4` | `--on-crest-2` | Sublines and captions on crest blue. | Headings. |
| Crest sky | `#d6e0f5` | `--crest-sky` | Photo frames only (the frame behind the students, empty photo boxes). | Section grounds, cards, text. |

WhatsApp green (`#0f7a3e`) is not part of the palette. It stays on the
WhatsApp button and nowhere else.

### Where the colours come from

- **Crest blue** is the blue of the Polytechnic crest (`#204481` in the logo
  file), made a little brighter so it holds on screens.
- **Wheat gold** is the crest's gold wheat, brightened. It is also the colour of
  the "Ask about a seat" button in the header, so the whole site shares it.
- The students' grey coats and the yellow tripod in the opening photo sit well
  on both colours, which is why that photo leads.

## Measured contrast

WCAG 2.2: 4.5:1 is AA for body text, 7:1 is AAA, 3:1 is enough for large text
and for buttons and focus rings.

| Pair | Ratio | Pass |
| --- | --- | --- |
| White on crest blue | 9.6:1 | AAA |
| Soft white on crest blue | 7.4:1 | AAA |
| Gold on crest blue | 4.7:1 | AA (dots, underlines, focus ring) |
| Crest blue on paper | 8.8:1 | AAA |
| Crest blue on white | 9.6:1 | AAA |
| Crest blue on crest sky | 7.2:1 | AAA |
| Night on paper | 15.8:1 | AAA |
| Night on white | 17.3:1 | AAA |
| Night on gold | 8.4:1 | AAA |
| Night on crest sky | 13.6:1 | AAA |
| Slate on paper | 9.5:1 | AAA |
| Slate on white | 10.4:1 | AAA |
| White on WhatsApp green | 5.4:1 | AA |
| Gold on paper | 1.9:1 | Fails: never use gold as text on light grounds |

## Rules

1. **Never more than two colours in one section.** A flood band is crest blue
   with gold. A light section is paper or white with crest blue and gold as
   ink and badges. No third accent, and no gradients.
2. **Flood whole bands, edge to edge.** Crest blue is a background for a
   whole section, not a stripe or a box inside one. On the home page the
   opening and the hiring row, the campus, and the WhatsApp question are
   flooded; the rest sit on paper or white. Keep a light section between
   two flood bands so the page has a rhythm.
3. **Photos sit in big rounded frames.** On a flood band, a photo gets a
   frame with corners of about 1.5 to 1.75rem. Cut-out photos stand in a crest
   sky frame and may rise out of its top. Where cards meet a frame, cut a
   notch in the frame for them so the pieces lock together.
4. **One primary button per screen.** The primary button is a gold pill with
   night text. The secondary is a white outline pill on crest blue, or a
   crest blue outline pill on light grounds.
5. **Focus rings follow the ground:** gold on crest blue, crest blue on light
   grounds.
