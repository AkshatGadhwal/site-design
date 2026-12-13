# Brand brief: interview, positioning, persona choice

## Interview (10 questions)

Ask in plain words, one or two at a time. Skip any the existing site or files already answer. Questions 1 to 5 settle positioning; 6 to 10 settle persona.

| # | Question | Decides |
|---|---|---|
| 1 | What do you sell, and to whom? Describe your best customer in one sentence. | Best-fit customer |
| 2 | If you didn't exist, what would that customer do instead? | Competitive alternatives |
| 3 | What do you do that those alternatives don't? | Differentiator the hero leads with |
| 4 | What is the one thing a visitor should do on the site? | Primary action and flow |
| 5 | Name two or three competitors or lookalike sites. | Persona to avoid copying |
| 6 | Three words you want people to use about you, and one you never want to hear. | Aaker dimension, anti-words |
| 7 | If your brand were a person at a party, who would they be? | Archetype, without jargon |
| 8 | More formal or casual? Serious or funny? Calm or excited? | Tone sliders |
| 9 | Which colours, logo, fonts or photos must stay? | Fixed tokens |
| 10 | Who are your customers by age, city and language? Anything to avoid culturally? | Colour and language checks, reading level |

Rules:
- After question 8, show two or three sample headlines in different tones and let the person pick. People judge tone better than they describe it.
- If an answer is blank, propose your pick and say why in one line. Never block on it.

## Positioning (Dunford's order)

Write these five lines, in this order:
1. **Alternatives:** what customers use instead, including doing nothing.
2. **Difference:** what this business has that those don't.
3. **Value:** why the difference matters to the customer.
4. **Best-fit customer:** who cares most about that value.
5. **Category:** what they think they're buying.

The homepage hero comes from it: name the category, lead with the value of the difference, speak to the best-fit customer.

## Choosing the persona

Score on Aaker's five dimensions: sincerity (honest, wholesome, cheerful), excitement (daring, spirited, imaginative), competence (reliable, intelligent, successful), sophistication (upper class, charming), ruggedness (outdoorsy, tough). Then place the brand on the four tone sliders. Then pick the closest card in `personas.md`.

When two or three cards fit, settle it in this order and stop when one wins:
1. **What's at stake for the visitor?** Money, health, safety or legal status: move toward caregiver, expert or official cards. Trust explained about half of willingness to recommend in NN/g's tone study; friendliness added little, and playful tone lowered trust for insurance.
2. **What can the product prove?** A daring voice on an ordinary product reads as fake. Match the company's real culture.
3. **What do competitors look like?** If the nearest rivals share a persona, pick the neighbouring one to stand out.
4. **What do the three words map to?** Use the Aaker facets above.
5. **Still tied?** The card closer on the tone sliders wins.

Second persona rules:
- The primary persona owns visuals (palette, type, shape, imagery). The second may only shift voice and add one accent colour or illustration style.
- Never pair opposites on one slider (premium and playful looks undecided).
- Change persona only when the business changes direction, never per page.

Tone always shifts by situation, whatever the persona: errors and payment steps are plain and calm, confirmations are quiet, celebrations are brief, no jokes near prices or errors.

## Evidence guard

- Solid: Aaker's five dimensions; trust beats friendliness; casual and moderately enthusiastic tone works in most industries; red links to excitement and blue to competence (Labrecque and Milne).
- Folklore: fixed "colour X means Y" charts and archetype-to-colour charts. Never cite them as fact. Colour meaning depends on context and culture, so ask (question 10) instead of assuming.

## Template: design/brand-brief.md

```markdown
# Brand brief: <name>

## Positioning
- Alternatives: ...
- Difference: ...
- Value: ...
- Best-fit customer: ...
- Category: ...

## Persona
Primary: <card> because <one line>. Voice accent: <card or none>.
Aaker: <dimension(s)>. Tone: formal-casual <1-5> / serious-funny <1-5> / respectful-irreverent <1-5> / matter-of-fact-enthusiastic <1-5>

## Story
<one sentence the whole site tells>

## Voice
- Do: ...
- Don't (anti-words): ...
- Words we use / words we never use: ...

## Fixed brand assets
Logo, colours, fonts, photos that must stay.

## Sample lines
- Hero: ...
- Card: ...
- Empty state: ...
- Error: ...

## Open questions
Anything still unconfirmed.
```
