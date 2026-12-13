# Design rules

Condensed from Refactoring UI, Don't Make Me Think, Material 3, Carbon, Apple HIG, GOV.UK, Shopify Polaris, Atlassian, Vercel's interface guidelines, NN/g, WCAG 2.2, Laws of UX and Baymard. Load the sections the page needs. Numbers here are the defaults; tokens in `design/tokens.css` win.

## 1. Process
1. Design the page's one job first; header, footer and nav after.
2. Get hierarchy right with size, weight and space before adding colour.
3. Ground the hero in the subject: show the most characteristic thing (for a cafe, the food).
4. One bold moment per page; everything else quiet.
5. Familiar beats clever. Use conventions people know (cart top right, logo links home).
6. Remove one thing before you ship. Include only what's necessary.
7. Design the nice-to-have parts last.

## 2. Layout
1. One container width and one grid for every page and section.
2. Content edges line up on grid lines; text never sits in the page padding.
3. Align to as few shared left edges as possible. Align text by baseline.
4. Group with space first, then a container, then a line.
5. Keep density even within a page.
6. Elements take only the width they need; a narrow form on a wide screen is fine.
7. Fixed aspect ratios for media; crop every image in a group to the same ratio.
8. Cards in a row are equal height with the same padding.
9. Progressive disclosure: essentials first, detail one tap deeper.
10. Order by importance: top and leading edge first.

## 3. Spacing
1. Every gap comes from the spacing scale. Nothing by eye.
2. More space between groups than within them.
3. Separate sections with space, not divider lines.
4. Start with too much white space, then remove.
5. Smaller steps on small screens.

## 4. Typography
1. Only sizes from the type scale; at most 3 sizes on one screen region.
2. One h1 per page; no skipped heading levels. Style by importance, not by tag.
3. Line length 45 to 75 characters.
4. Left-align anything longer than two lines. Centre only short headings.
5. All caps only for short labels, with 5 to 12% letter spacing.
6. Bold and italic sparingly, never together. Underline only links.
7. Curly quotes, real ellipses, tabular numbers for prices and tables.
8. No single-word last line in headings (use `text-wrap: balance`).
9. Let text wrap rather than truncate.

## 5. Colour
1. Colour means something: action, state or a brand moment. Running text is neutral.
2. The primary colour goes on the one primary control per section. With colourful photos, keep the rest of the controls quiet.
3. One colour, one meaning. State colours only for their state.
4. Never colour alone; add a label, icon or pattern.
5. No grey text on coloured backgrounds; use a tint of that background's hue.
6. Gradients only between hues within about 30°.
7. Only use the role pairs defined in tokens (primary with on-primary, and so on).

## 6. Hierarchy
1. De-emphasise secondary things rather than making the main thing louder.
2. At most 2 large elements per screen and 3 text colours (primary, muted, subtle).
3. Buttons: one solid primary, outline secondary, link-style tertiary. Destructive actions confirm instead of shouting.
4. One primary action per card or section.
5. Labels are a last resort: "12 left", not "Stock: 12".
6. Controls must look different from content.
7. No decoration without meaning: no eyebrow labels, section numbers ("01"), arrows or symbols (✦ ◈) for their own sake.

## 7. Copy
1. Cut half the words, then half again. No welcome talk.
2. Headlines 6 words or fewer; the first two words carry the meaning.
3. At most one supporting line per section, 20 words or fewer.
4. The home page says in seconds what this is and where to start.
5. Buttons say what happens: "Add to cart", "Pay ₹349", never "Submit".
6. Link text makes sense alone: "See the menu", never "Click here".
7. Same name for the same thing everywhere. Sentence case.
8. Errors and empty states say what happened and what to do next.
9. Plain words the customer uses, not internal jargon.
10. Never show internal notes, placeholders or lorem ipsum to customers.
11. Voice comes from the brand brief; check copy against its anti-words.

## 8. Navigation and flow
1. Every page answers: where am I, what can I do, what's next. If a visitor has to stop and think, fix it.
2. Trunk test: site name, page name, main sections, current location visible on any page.
3. The page title matches the link that led to it.
4. Same nav, same order, every page. Mark the current page.
5. One main path; one obvious next step per screen. Fewer menu items.
6. Always a way back (back link, cancel, undo).
7. Key items at the start or end of nav lists.
8. Same features at every screen size; rearrange, don't remove.
9. Keep mobile headers to one row; don't let chrome eat the first screen.
10. Make the last step of a flow (confirmation) clear and pleasant.

## 9. Components and states
1. Design default, hover, active, focus, disabled, loading, empty, error and success.
2. Hover, active and focus get more contrast than default, never less. Focus ring always visible.
3. Design for real data: none, one, many, very long names.
4. Clickable things look clickable.
5. Show system status: loading, saved, failed.
6. Confirm or offer undo on destructive actions.
7. A component looks and behaves the same everywhere; don't restyle buttons per page.
8. Fewer borders: separate with space, tint or shadow.
9. Avoid the generic card kit look (identical cards with soft grey shadows everywhere).

## 10. Imagery, icons, shape
1. Text over photos needs a solid band or dark gradient, or put text beside the photo.
2. Set image width and height to stop layout jumps.
3. One icon family and stroke weight; don't scale icons past about 48 px.
4. Radii and shadows only from tokens.
5. Images, not paragraphs, sell food and products.
6. Poor photos ruin a design; prefer fewer, better images.
7. Alt text on meaningful images; empty alt on decorative ones.

## 11. Responsive and accessible (the floor)
1. Mobile first, single column; reflow at 320 px with no sideways scroll.
2. Touch targets 44 x 44 px on mobile (24 x 24 absolute minimum).
3. Text contrast 4.5:1 (3:1 large); icons and control borders 3:1.
4. Text can grow to 200% without breaking.
5. Everything works by keyboard; focus never hides behind sticky headers.
6. Never disable zoom. Respect reduced motion. No autoplay without controls.
7. Form fields have visible labels (never placeholder-only); errors sit next to the field.
8. Inputs use the right keyboard (`inputmode`, `autocomplete`).
9. Respond to every action within 0.1 s; spinners appear after 150 to 300 ms and stay at least 300 ms.

## 12. Commerce and food ordering
1. Price and photo on every item card, with an Add button on the card.
2. Show every fee early (delivery, packaging, taxes). Unexpected costs are the top reason people abandon (Baymard: 54%).
3. Options (size, add-ons) on the item itself with radio buttons and checkboxes, not extra pages.
4. Let people edit items in the cart without starting over.
5. Show timing: open now, closing time, prep or delivery time.
6. Dietary marks (veg, allergens) and a one-line description per item.
7. A sticky category bar on long menus that shows the current section.
8. Sign-in only at checkout, never before browsing.
9. Plans and subscriptions: equal cards side by side with total, per-unit price, what's included, validity, one button. Say what happens after the button.
10. Offer reorder from the home page for returning customers.
