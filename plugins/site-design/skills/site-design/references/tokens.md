# Design tokens

Decide every value once, here. Components use token names only.

## Precedence
1. The project's own brand assets (logo colours, brand fonts, photos) and anything the person says must stay.
2. The chosen persona's ranges.
3. The defaults below.

When the existing codebase already has a theme file (Tailwind `@theme`, CSS variables, a design-system package), extend it instead of creating a second one, and remove duplicate raw values from components as you touch them.

## Colour roles

Define roles, not hexes:

| Role | Use |
|---|---|
| `primary` | the one main action per section, key links |
| `on-primary` | text and icons on primary (must pass 4.5:1) |
| `accent` | small highlights only (badges, a price, one illustration) |
| `surface` / `surface-alt` | page background / alternate section band |
| `card` | card background |
| `text` / `text-muted` / `text-subtle` | primary, secondary, tertiary text (3 levels max) |
| `border` | hairlines; tinted toward the background hue, not grey |
| `success` / `warning` / `error` / `focus` | states only, never decoration |

Rules:
- Each colour gets 9 to 10 shades (50 to 900) generated in HSL by `scripts/shades.py <h> <s> <l>`: keep the hue, step lightness, raise saturation as lightness moves away from 50%. For yellows and oranges, shift hue slightly instead of only darkening.
- Greys are tinted toward the primary hue (S 5 to 15%), never pure grey or pure black.
- At most 2 main colours plus 2 secondary on any screen. Running text stays neutral.
- One colour, one meaning. Don't reuse the error red as a brand red.
- Check every pair you will actually use: `python3 scripts/contrast.py "#fg" "#bg"`. Body text 4.5:1, large text (24 px, or 18.7 px bold) and control borders and icons 3:1.
- If the brand colour is too light for white text, put dark text on it, or use a darker shade for buttons only.
- Avoid stock AI palettes (cream with terracotta, near-black with acid green) unless they are the brand.

## Type

- One or two families: a display face for big headings only, a plain sans for everything else. A third face only for code or numbers.
- 2 to 3 weights (400, 600, maybe 700). No thin weights for UI.
- One scale, 5 to 7 sizes, each step clearly different. Default (px): 12, 14, 16, 20, 28, 40, 56. Smaller on mobile: the top two steps drop to 32 and 40.
- Body 16 px or more (17 to 19 for caregiver and official personas). Inputs 16 px or more on mobile.
- Line height: 1.5 body, 1.2 to 1.3 subheads, 1.05 to 1.15 big headings. Add about 7% for Indic scripts.
- Line length 45 to 75 characters: cap text blocks with `max-width: 65ch`.
- Sizes in rem.

## Space

- One scale on a 4 px base. Default (px): 4, 8, 12, 16, 24, 32, 48, 64, 96.
- More space between groups than within them. Sections 64 to 96 px apart on desktop, 48 to 64 on mobile.
- Spacing lives on layouts (stack and grid gaps), not as margins on components.

## Layout

- One container: max width 1200 px (or the brand's), side padding 24 px (16 on mobile). Every section uses it.
- Grid: 12 columns desktop, 8 tablet, 4 mobile; 24 px gaps (16 on mobile).
- Breakpoints: 640, 1024, 1280.
- Media aspect ratios: pick 2 or 3 (e.g. 4:5 products, 1:1 tiles, 16:9 banners) and crop everything to them.

## Shape and depth

- 2 to 3 radii from the persona, e.g. small 8, card 16, full for pills. Inner radius = outer radius minus padding; a child is never rounder than its parent.
- 3 shadow levels with fixed meanings: raised card, dropdown or popover, modal. Two-part shadows (tight dark plus soft wide), tinted toward the background hue.
- One icon family, one stroke weight.

## Motion

- 150 to 250 ms for small UI changes; animate only transform and opacity; respect `prefers-reduced-motion`.

## Output: design/tokens.css

```css
:root {
  /* colour roles (fill from the persona and brand) */
  --color-primary: hsl(H S% L%);
  --color-on-primary: hsl(...);
  --color-accent: hsl(...);
  --color-surface: hsl(...);
  --color-surface-alt: hsl(...);
  --color-card: hsl(...);
  --color-text: hsl(...);
  --color-text-muted: hsl(...);
  --color-text-subtle: hsl(...);
  --color-border: hsl(...);
  --color-success: hsl(...);
  --color-error: hsl(...);
  --color-focus: hsl(...);

  /* type */
  --font-display: "<display>", system-ui, sans-serif;
  --font-body: "<body>", system-ui, sans-serif;
  --text-xs: 0.75rem;  --text-sm: 0.875rem; --text-base: 1rem;
  --text-lg: 1.25rem;  --text-xl: 1.75rem;  --text-2xl: 2.5rem; --text-3xl: 3.5rem;

  /* space */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px;
  --space-8: 32px; --space-12: 48px; --space-16: 64px; --space-24: 96px;

  /* shape */
  --radius-sm: 8px; --radius-card: 16px; --radius-full: 9999px;
  --shadow-1: 0 1px 2px hsl(H 30% 20% / .08), 0 2px 8px hsl(H 30% 20% / .06);
  --shadow-2: 0 2px 4px hsl(H 30% 20% / .10), 0 8px 24px hsl(H 30% 20% / .10);
  --shadow-3: 0 4px 8px hsl(H 30% 20% / .12), 0 16px 48px hsl(H 30% 20% / .16);

  /* layout */
  --container: 1200px;
}
```

For Tailwind v4, put the same values in `@theme { --color-primary: ...; --font-display: ...; --text-*: ...; --radius-*: ...; }` in the main CSS file, and remove Tailwind's default palette usage (`bg-red-500` and the like) from components so only brand tokens remain.
