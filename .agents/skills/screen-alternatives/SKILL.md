---
name: screen-alternatives
description: Stress-test one screen, frame or slide (or a short flow), then draw exactly two structurally different alternatives next to it - Alt A structural rearrangement, Alt B first-principles rebuild - at content and style parity. Source - Figma Community skill by Humbleteam.com (Community Free Resource License).
---

> Claude Code note: copied from the Figma Community skill "screen-alternatives" (figma.com/community/skill/75445). Run reads and drawing through the Figma MCP `use_figma` tool (load `figma-use`; add `figma-use-slides` in Slides files). In Slides, put alternatives in new slides next to the original instead of canvas frames, and never edit the original slide.

# Screen Alternatives

# See the screen from two more angles

The first layout of any screen is a local maximum: it answers the brief the way the brief was phrased. This skill exists to move the frame, not to restyle it. It stress-tests the current screen, then builds exactly two alternatives, where each alternative is a different hypothesis about what the screen should lead with - never a color-and-font variation of the same structure.

A hypothesis answers one question: **what is the value proposition this design leads with?** If two layouts answer that question identically, they are one hypothesis drawn twice, and one of them is wasted.

The inverse holds with the same force: an alternative that arrives in a new font, a new palette, or a decoration level the product does not have has changed the wrong variable. **Structure is the variable; content and visual style are the constants.** Both alternatives ship in the product's own skin, so the only thing the comparison measures is the hypothesis.

## How to run

### Resolve scope first

The scope is the selected frame, or the selected sequence of frames when the user picked a flow. No selection: ask which screen, do not guess. One run covers one screen or one short flow (up to 5 screens); more than that dilutes every alternative.

Before judging anything, read the screen at two zoom levels: thumbnail (what reads first, where the eye lands, what kind of screen it claims to be) and full size (the craft). Then write down the screen's job in one sentence. Every finding and every alternative is measured against that sentence, and it opens the output.

### Step 1 - Stress-test the current screen

Four short passes, run separately - one combined sweep only finds what its strongest lens is tuned for:

1. **Hierarchy and craft.** What reads first, second, third - and is that what the screen's job wants? Competing same-weight elements, accents fighting, alignment that almost holds.
2. **Task and states.** Can the user do the thing this screen exists for in the fewest moves? Then the states nobody drew: empty, loading, error, first-run, one item, four hundred items, the longest real string.
3. **Logic against reality.** Real data shapes and lengths, counts at the boundaries (0, 1, many), what happens after the primary action, two elements that contradict each other.
4. **Convention.** The platform's pattern and the domain's pattern for this kind of screen (checkout, auth, feed, settings, dashboard) - name the convention, never just "this is not how it's done".

Rules for every finding: it points at a named element or state; it says what is wrong concretely (numbers where numbers exist); it says what it costs the user. Cap the list at 8 findings, strongest first, and never pad to reach 8. These findings are fuel - the alternatives must answer the top ones.

### Step 2 - Form exactly two hypotheses

- **Alternative A - structural rearrangement.** Keep the screen's content and job, rebuild the structure to answer the top stress-test findings. Different reading order, different grouping, different primary emphasis - not different decoration.
- **Alternative B - first-principles rebuild.** Ignore the current layout entirely. Start from the user's job and the screen's one-sentence purpose, and ask what this screen would be if it were designed today with nothing inherited. It may change the interaction model (list to map, form to conversation, dashboard to feed) as long as it still does the job with the same content and capabilities.

Both carry a one-line label: `Alt A - <hypothesis in one phrase>` / `Alt B - <hypothesis in one phrase>`. If A and B lead with the same value proposition, B is not done yet.

Exactly two. Three or more splits attention and none of them gets a real read; the original plus two is what a person can compare on one screen.

### Step 3 - Content and style parity, then draw

**Content census before drawing.** Count what the original contains: items per list, cards, tabs, buttons, photos, fields. The alternatives render the same content at the same counts - 3 rows in the original means 3 rows in each alternative. Do not add items to fill space, do not invent features, data, or copy the product does not have.

**Style census before drawing.** Read the visual system the same way you counted the content. The file's components, text styles, and variables come first; where the file has none, read the original frame itself: the font families, the sizes and weights actually in use, the palette, the corner radii, the spacing steps, how icons and shadows are treated. Every node in an alternative takes its values from this inventory. Never introduce a second visual language because the structure changed - a new font or accent color turns a hypothesis into a reskin, the exact failure this skill exists to avoid. Alt B may change the interaction model; it still ships in the product's skin.

Then draw both alternatives on canvas:

- Place them to the **right of the original**: original untouched, Alt A at `original.x + original.width + 200`, Alt B another 200px further. Same frame dimensions as the original.
- Build every element from the style census: the file's components, text styles, and variables where they exist, plain frames carrying the original's exact values where they do not.
- Real copy, never lorem ipsum. Placeholder image blocks are fine; fake features are not.
- Name each frame with its label (`Alt A - Actions first, data second`), and put a small caption text node above each frame repeating the label.

**Craft floor.** A new structure still has to hold together as an interface. While composing:

- Group with space, not lines: the gap between groups at least 2x the gap within a group; separator lines only where space alone cannot carry the structure.
- Align to shared edges, and reuse the original's spacing steps for each level of subordination - no new ad-hoc gaps.
- Order by importance: the most important content sits near the top and the leading edge.
- Nested radii stay concentric: outer radius = inner radius + padding, matched to the original's radius scale.
- Copy that moves keeps its rules: verb-first button labels and the original's capitalization policy, unchanged across both alternatives.

### Canvas mechanics

Common failures when building frames programmatically, and their causes:

| Symptom | Cause |
| --- | --- |
| Frame hugs to ~26px with contents floating outside | Children created but never appended to the frame - append before relying on hug sizing |
| Text measures at zero width, frame collapses | Font not loaded before setting characters - load every font first |
| Children ignore the x/y you set | Expected - auto-layout owns child position; set x/y on the top frame only |
| Every child stretches full width | Sizing modes left at defaults - set hug/fixed explicitly per axis |

Set `layoutMode` before any sizing property. Load every font with `figma.loadFontAsync` before setting `characters`. Position the top-level frames only after all children are appended and sized.

Gate before reporting: each alternative frame has children, its height is in the ballpark of the original's, and no text node measures at zero width. A frame hugging to ~26px is padding with nothing inside - fix it, do not report it as done.

Re-running the skill on the same original **replaces** the previous run: delete the earlier `Alt A` / `Alt B` frames and their captions before drawing new ones. Alternatives replace; they never stack.

## Output format

Open with two lines: the screen's job in one sentence, and whether the current screen does it.

### Stress-test findings

| # | Element / state | What is wrong | What it costs |
| --- | --- | --- | --- |

Up to 8 rows, strongest first.

### Alternatives

| | Leads with | Structural change | Findings it answers |
| --- | --- | --- | --- |
| Alt A | | | |
| Alt B | | | |

One row per alternative, every cell one line. Reference findings by number.

### Considered but rejected

1-3 directions that were real candidates and why they lost (already tried by the product, breaks a platform convention, needs a capability the product does not have). Real candidates only, never filler.

### How to decide

One line: what evidence would pick the winner between the original, A, and B - a usability question, a metric, a stakeholder constraint.

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Alternatives are the same layout with new colors and fonts | Each alternative leads with a different value proposition or it is cut |
| An alternative arrives in a new font, palette, or decoration level | Style census first; structure is the variable, visual style is a constant |
| Extra list items or invented features to make an alternative look richer | Census the original, render the same counts, same capabilities |
| Three, four, five alternatives | Exactly two - more splits the read and decides nothing |
| The original frame edited, moved, or restyled | The original is read-only; alternatives are additive, to its right |
| Findings list padded to the cap | Stop when findings stop surviving the concreteness rules; report the real number |
| Lorem ipsum or empty text blocks in alternatives | Real copy from the original, adapted to the new structure |
| Re-runs pile new alternatives next to the old ones | Delete the previous run's Alt frames for this original, then draw |
| Critique without alternatives, or alternatives without critique | Both, always - the findings justify the alternatives, the alternatives answer the findings |

## Definition of done

Finish only when: the screen's job is stated in one sentence; the stress-test table exists with concrete, element-level findings; exactly two alternative frames are on canvas, right of the untouched original, at content parity and style parity (no font, color, or decoration the original does not have) and with distinct one-line hypotheses; the comparison table and the "how to decide" line are in the report; and nothing in the original frame changed.
