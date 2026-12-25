# Design: Laylah's Closet

Clueless-era fashion nostalgia meets a modern editorial scrapbook. Playful on the welcome screen, practical in the closet.

## Color

| Name | Hex | Use |
|---|---|---|
| Forest | `#244638` | Primary buttons, headings, selected states |
| Sage | `#8FA68E` | Borders, illustration, decorative fills |
| Pistachio | `#DDE8D5` | Cards, chips, quiet backgrounds |
| Cream | `#FAF6ED` | Main background |
| Dusty pink | `#E9B9BD` | Accents: tape, bows, badges |
| Charcoal | `#242822` | Body text |

Sage (about 2.4:1) and pink (about 1.6:1) are too faint for text or essential icons on cream. Use forest (about 9.7:1) or charcoal. On sage, use charcoal, because small forest text falls just short of 4.5:1.

## Type

| Role | Style |
|---|---|
| Headings | DM Serif Display |
| Accents | Shadows Into Light Two; a few words only, never instructions or controls |
| Body and controls | DM Sans, 16px by default |

All three use the SIL Open Font License, which allows embedding. Files and licenses are in `assets/fonts/`.

## Components

- **Cards:** rounded corners, cream or pistachio, light borders.
- **Scrapbook details:** tape, paper edges, slight rotation. Keep them off the closet grid so photos stay easy to scan.
- **Illustrations:** original or properly licensed. No film stills, logos or characters.
- **Labels:** "Demo" and "Sample" use words, not color alone.

## Screens

- **Tabs:** Closet, Match, Build, Saved.
- **Welcome:** personal Christmas greeting with one clear button into the closet.
- **Closet:** heading, scrolling categories, filters, three-column grid, add button.
- **Every data screen** has loading, empty and error states.

## Accessibility

- Text contrast is at least 4.5:1.
- Touch targets are at least 44 by 44 points.
- Buttons and images have meaningful labels; decoration is hidden from screen readers.
- Respect the reduced-motion setting.
- Check layouts at 360px wide and with enlarged text.

Light mode only for the MVP.
