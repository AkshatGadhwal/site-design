---
name: site-design
description: Design and build websites that look consistent and professional. Use whenever you build, redesign, restyle or review a website, landing page, storefront, menu, pricing page or any multi-page web frontend (React, Vue, Tailwind, plain HTML), and when someone says a site looks messy, inconsistent, too wordy, misaligned or "not designed". Runs a short brand interview, picks one of 12 brand personas, writes a brand brief and design tokens into the project, builds pages only from those tokens, then screenshot-checks every page against a numbered checklist.
---

# Site design

Most bad AI-built sites fail the same way: values picked by eye, too many sizes and colours, too much text, no clear next step. This skill fixes that by deciding the system first, building only inside it, and checking the rendered result.

Work through the stages in order. Skip a stage only when its output already exists in the project.

## Stage 1: Brand brief (once per project)

1. Look for `design/brand-brief.md` and `design/tokens.css` (or the project's existing theme file). If they exist, read them and go to stage 3.
2. Read what exists first: the live site or current pages, logo, photos, existing colours and fonts, the README. Only ask what you can't see.
3. Run the interview in `references/brand-brief.md` (10 questions, one or two at a time, offer a default for any blank answer). Write positioning in Dunford's order.
4. Pick one persona from `references/personas.md` using the selection steps in `references/brand-brief.md`. Optionally a second persona for voice only.
5. Write `design/brand-brief.md` from the template in `references/brand-brief.md`.

## Stage 2: Tokens (once per project)

Follow `references/tokens.md`:

- Turn the persona's ranges into exact values: colour roles with 9 to 10 HSL shades each (`scripts/shades.py`), one type scale (5 to 7 sizes), one 4/8 px spacing scale, 2 to 3 radii, 3 shadow levels, one container width and grid.
- **The project's own brand wins.** Existing logo colours, fonts and photos override persona defaults; the persona only fills gaps.
- Check every text and background pair with `scripts/contrast.py`. Body text 4.5:1, large text and UI parts 3:1. Fix failures before building.
- Write `design/tokens.css` (and the Tailwind `@theme` block if the project uses Tailwind).
- Show a one-screen preview (hero, card, button, paragraph, form field) and get the person's yes before building pages.

## Stage 3: Plan each page

Before code, write a short plan for the page:

1. The page's one job and its one primary action.
2. Sections in order, each with: headline (6 words or fewer), at most one supporting line (20 words or fewer), one button. Cut anything that doesn't serve the job.
3. Where this page sits in the main flow, and what the next step is.

## Stage 4: Build

- Use tokens only. No raw hex, px or font values in components. If you need a value that isn't a token, the system is wrong: add the token deliberately or reuse an existing one.
- Follow `references/rules.md`. Load only the sections the page needs (commerce pages: also section 12).
- Write copy in the brief's voice. Use its anti-words as a filter.
- Design every state: hover, focus, active, disabled, loading, empty, error.

## Stage 5: Screenshot check (every page, every time)

1. Run `scripts/audit.mjs <url-or-file>`. It saves screenshots at 375 px and 1280 px, a blurred "squint" view, and a JSON report of measurable problems (font sizes, colours, radii, left edges, contrast, line length, touch targets, overflow, headings, alt text).
2. Look at the screenshots yourself and go through `references/checklist.md`. Each item is pass or fail.
3. Fix failures, re-run, repeat until the checklist passes. Report which items you could not check.

If no browser is available, say so plainly and do the checklist from the code, marking visual items as unchecked.

## What to tell the person

Lead with what you built and the result of the checklist. Name any checklist item that still fails and why. Never claim it "looks great" without having seen the screenshot.
