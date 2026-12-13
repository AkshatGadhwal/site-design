# Screenshot checklist

Run `node scripts/audit.mjs <url-or-html-file> [out-dir]` first. It writes `desktop.png` (1280 px), `mobile.png` (375 px), `squint.png` (blurred mobile view) and `audit.json`. "Auto" items read from `audit.json`; "Look" items need you to look at the screenshots. Every item is pass or fail. Fix and re-run until all pass; report any item you couldn't check.

## System (auto)
1. **Font sizes:** distinct sizes on the page are all in the token scale; 7 or fewer. (`fontSizes`)
2. **Font families:** 2 or fewer, plus one monospace if code is shown. (`fontFamilies`)
3. **Colours:** distinct text and background colours are all token colours; no stray near-duplicates. (`colors`)
4. **Radii:** 3 or fewer distinct corner radii, excluding 0 and full. (`radii`)
5. **Left edges:** h1 and h2 headings start on 2 or fewer left edges at desktop width. (`leftEdges`)
6. **Container:** every section uses the same container width (1 value). (`containerWidths`)

## Accessibility floor (auto)
7. **Contrast:** no text below 4.5:1 (3:1 for large text). (`contrastFails`)
8. **Line length:** no paragraph wider than about 80 characters. (`longLines`)
9. **Touch targets:** no link or button under 44 x 44 px on mobile, except inline links in a sentence. (`smallTargets`)
10. **Reflow:** no horizontal scroll at 375 px. (`horizontalOverflow`)
11. **Headings:** exactly one h1, no skipped levels. (`headings`)
12. **Images:** every `img` has an alt attribute. (`imagesWithoutAlt`)

## Hierarchy (look)
13. **Squint test:** in `squint.png`, the most important element and the primary button still stand out first.
14. **One primary action** per section, in the primary colour; secondary actions are visibly quieter.
15. **At most 2 large elements** on the first screen.
16. **The hero shows the product** (real photo of the thing sold), not an abstract graphic.

## Copy (look, and read the DOM text)
17. **Headlines** 6 words or fewer; supporting lines 20 words or fewer; at most one per section.
18. **No decoration without meaning:** no section numbers, eyebrow labels, ✦ ◈ → symbols for their own sake.
19. **Buttons** say what happens. No "Submit", "Click here", "Learn more" without an object.
20. **No internal text:** no staff notes, placeholders, lorem ipsum, "TODO", admin hints.
21. **Voice:** copy matches the brand brief's tone and avoids its anti-words.

## Layout and flow (look)
22. **Alignment:** cards in a row are equal height; images in a group share one aspect ratio; edges line up.
23. **Mobile first screen:** header is one row; the first screen at 375 px shows what this is and the primary action.
24. **Where am I / what next:** page title matches the nav item; current nav item is marked; the next step is obvious.
25. **Commerce pages:** every item shows photo, price and Add; fees, timing and dietary marks are visible before checkout.

## States (look, by interacting or reading the code)
26. **Focus ring** visible on every interactive element; hover and active states have more contrast than default.
27. **Empty, loading and error states** exist and say what to do next.
