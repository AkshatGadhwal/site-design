# site-design

A Claude skill for designing and building websites that look consistent and lead the visitor to one clear action.

## What it does
1. Asks 10 short brand questions and picks one of 12 brand personas.
2. Turns the persona into exact design tokens (HSL colour scales, type scale, spacing, radius). Your project's own brand tokens always win.
3. Plans each page around one job and one primary action.
4. Builds only with those tokens, following a numbered rule set.
5. Screenshots each page and checks it against a 27-point checklist (contrast, tap sizes, font-size count, alignment, alt text and more).

## Install

**Claude Code (plugin):**
```
/plugin marketplace add AkshatGadhwal/site-design
/plugin install site-design@site-design
```

**Claude Code (manual):** copy `plugins/site-design/skills/site-design/` to `~/.claude/skills/site-design/`.

**claude.ai:** zip the `plugins/site-design/skills/site-design/` folder and upload it in Settings under Skills.

## Needs
- Python 3 for `scripts/contrast.py` and `scripts/shades.py`.
- Node with `npm i playwright` for `scripts/audit.mjs` (set `CHROME_PATH` to use a local Chromium).

## Layout
```
.claude-plugin/marketplace.json        marketplace entry
plugins/site-design/
  .claude-plugin/plugin.json           plugin manifest
  skills/site-design/
    SKILL.md                           the skill
    references/                        rules, personas, checklist, tokens, brand brief
    scripts/                           contrast, shade and screenshot-audit helpers
```

## Licence
MIT, see LICENSE.
