---
name: better-interface
description: "Builds and reviews Cedar visual quality on rendered surfaces. Use when building or reviewing Cedar visual quality on a rendered surface: layout, typography, color tokens, UI polish."
---

# Cedar Interface Review

This skill reviews a Cedar component, Storybook page, or flow across layout, typography, color and UI polish (surfaces, shadows, icons, motion). It returns one ranked report with findings ordered by severity.

This is one self-contained reference with four internal sections:

- **Layout** — grouping, alignment, responsive structure, RTL
- **Typography** — type scale, spacing, wrapping, punctuation
- **Color** — contrast, semantic tokens, palettes
- **UI polish** — surfaces, shadows, icons, motion

Accessibility, WCAG criteria and interface copy are reviewed by `better-accessibility` (its
Semantics and keyboard and Interface copy sections). When a finding is really an accessibility
or copy failure, hand it to that skill rather than writing a duplicate finding here. Conversely,
do not report keyboard, ARIA, labelling or wording failures from the sections below.

## When to use

Use this skill when:
- Reviewing a new Cedar component before merging
- Reviewing a significant refactor of an existing component
- Conducting a design review of Storybook pages
- Reviewing a user flow across multiple components
- Before a release to catch regressions

## Review process

1. **Identify the scope** — component, page, or flow to review
2. **Walk the four internal sections in order** — Layout, Typography, Color and UI polish; use each
   section's rules and "Before you finish" table as the checklist
3. **Aggregate findings** — collect findings from every section in the shared finding shape
4. **Deduplicate** — merge findings that address the same root cause
5. **Rank by severity** — HIGH, MEDIUM, LOW
6. **Generate report** — one unified report with actionable recommendations

## Severity escalation

The following escalation triggers automatically elevate findings to HIGH:

**Accessibility (`better-accessibility`, Semantics and keyboard):**
- Missing accessible name on an interactive element
- Missing focus indicator
- Pointer interaction with no keyboard path
- Motion that ignores prefers-reduced-motion
- Content loss at 320px or 200% zoom
- Meaning carried by color alone

**Typography (this skill):**
- Text unreadable at 320px or 200% zoom
- Truncated content with no way back to full value

**UI polish (this skill):**
- Keyframe toggle that cannot reverse
- Hover state stuck on touch
- Motion that ignores prefers-reduced-motion
- State change carried by motion alone

**Layout (this skill):**
- Content clipped at 320px or 200% zoom
- Truncated content with no way to full value
- Content past scroll edge with no visible cue

**Interface copy (`better-accessibility`, Interface copy):**
- Error that names no way to recover
- Destructive action with neither confirmation nor undo

**Color (this skill):**
- Text contrast below 4.5:1
- UI boundary contrast below 3:1

## Layout

This section sets grouping, alignment, spacing and responsive structure for Cedar components. It
then stress-tests that structure by resizing it, translating it and mirroring it for RTL.

Write every fix in Cedar's styling system. The numbers below apply only where Cedar has no spacing
scale or density system; otherwise use its tokens. A finding needs a failure you can show, such as
a clip, an overlap, a broken mirror or a misread group.

Hit areas and focus behavior belong to `better-accessibility`. Radius, shadows and animation are in
the UI polish section of this skill. Line length, text spacing and truncation mechanics are in the
Typography section of this skill. The words themselves are in the Interface copy section of
`better-accessibility`.

### Group with space, not lines

Space groups first, background shapes second, separator lines last and only where space alone can't
carry the structure. The gap between groups is at least 2× the gap within one, so `8px` inside a
group means `16px` or more between groups.

### Keep controls distinct from content

Give every interactive element a background shape, a border, an underline or a consistent placement
zone such as a toolbar. A control styled like the static text beside it does not read as a control.

### Align to shared edges

Pick a small set of alignment edges and put everything on them. Use one project spacing step per
level of nesting, where `16px` is a useful default.

### Logical properties for anything that mirrors

Write direction-dependent layout as leading and trailing: `margin-inline-start`,
`padding-inline-end`, `inset-inline-start`, `text-align: start`. Reserve physical left and right for
physical geometry such as safe-area insets.

### Order by importance

The most important content sits near the top and the leading edge. Within a row, identifying
content leads and metadata and actions trail. Visual order matches DOM order, so never move content
out of source sequence with `order`, `row-reverse` or grid placement.

### One primary action per view

Give each view one primary action. Put secondary actions behind a menu once there are more than 3.
Prefer a short view that links deeper over one long view that shows everything at the top level.

### Hint at hidden content

Every piece of off-screen or collapsed content needs a visible cue. Use the project's established
cue, let the next item peek `16–32px` past the scroll edge or show a disclosure control.

A truncated value the user needs has a way to the full text: an expand control, a detail view or a
tooltip that is also keyboard-reachable.

### Borderless controls need more clearance

Without an established density system, start with `12px` between adjacent bordered or filled
controls. Leave `24px` between the visible glyphs of borderless text and icon controls, counting
each button's own padding.

### Inset buttons from the edges

In content layouts, keep full-width buttons inside the layout margins, starting near `16px` inline on
mobile. Edge-to-edge actions work when they follow established platform chrome and stay
distinguishable from system UI.

### Content bleeds, controls float

Backgrounds and media extend to the viewport edges. Controls and text stay inside the layout margins
and safe areas.

Content scrolls beneath sticky chrome. Set `scroll-padding-block-start` to the sticky header's
height, so anchored targets and focused elements never land under it.

### Hold structure until it breaks

Breakpoints come from the content, not device presets. Keep the expanded layout until it stops
fitting, then collapse. Prefer container queries for component-level adaptation, and test the
smallest and largest supported sizes first.

### Plan for growth and clipping

Translated strings grow, and short ones grow proportionally more, so a one-word button label is the
riskiest thing on the screen. Size text containers with `max-width` and `min-height`, never a fixed
width or height, and let rows wrap.

Never park a critical action where resizing, zoom or scrolling clips it. Keep it in the normal flow
or in stable chrome.

### Before you finish — Layout

| Detection pattern | Fix |
| --- | --- |
| `grid-template-columns: … 1fr` or a flex child holding long text, overflowing its track | `minmax(0, 1fr)` on the track, `min-width: 0` on the flex child |
| `width: 100vw` | `width: 100%`; `100vw` includes the scrollbar |
| `height: 100vh` on a full-height mobile pane | `100dvh`, so the browser toolbar never covers the bottom |
| `height:` with a fixed length on a box holding text | `min-height`, or `max-height` with `overflow-y: auto` |
| `@media (max-width: …)` inside a reusable component | `@container` on the component's parent |
| Sticky header with no `scroll-padding-block-start` | Set it to the header height |

### Reporting — Layout

**Severity.** `HIGH` blocks content or an action at a supported viewport. Clipping or overlap at
320px width or 200% zoom is always `HIGH`, as is truncated content with no way to the full value.
`MEDIUM` harms hierarchy, reading order or adaptability. `LOW` is isolated alignment or spacing
polish.

**Verification.** Without a browser, check logical properties in place of physical ones, container
and media queries against the supported viewport list and DOM order against visual order. With one,
check every supported width, 320px, 200% zoom and the RTL mirror. Report every check you could not
run as `Not verified`.

**Format, verdict, and empty runs.** Use the shared [reporting contract](../../REPORTING-CONTRACT.md)
and the finding shape in `schemas/ruling.schema.json` (`severity`, `domain`, `location`, `before`,
`after`, `why`, `criterion`). Order by severity, one row per root cause listing every location; open
with the intent of the surface before the ruling. `BLOCK` when any `HIGH` remains, otherwise
`APPROVE`. With nothing to report in this section, state "No actionable layout findings" and report
verification. Never `APPROVE` coverage you did not inspect.

## Typography

This section sets and reviews how text renders in Cedar components, from the type scale and spacing
to font loading, wrapping and punctuation. It writes every fix in Cedar's styling system.

The words belong to the Interface copy section of `better-accessibility`, semantic heading
structure to its Semantics and keyboard section, and spatial RTL layout to the Layout section of
this skill. Measure contrast with the Color section of this skill; whether it passes is
`better-accessibility`'s call.

### Measured, not preferred

Some values here are exact. Unitless line-height, weight `400` or heavier below `18px`, a 60–75
character measure, `16px` inputs on iOS and `tabular-nums` on changing values are findings when
missed.

Letter-spacing, pairing and scale ratios are heuristics. Report them only where they break the
project's own scale. Never propose a new typeface, paid or free, unless the task asks for a type
change.

### Fewer fonts, sizes and weights

Rarely use more than three fonts; marketing pages can carry more than apps. Weight and size carry
hierarchy, so each extra one dilutes it. Pair for contrast. A serif headline over a sans body reads
as deliberate, two near-identical sans-serifs read as a mistake.

Below `18px`, use weight `400` or heavier. Weights `100`–`300` belong at `28px` and up, checked
against the background even there.

### Load the faces the design uses

Browsers synthesize a weight or style the family doesn't ship, distorting the face. Load every face
the design uses. Disable synthesis only after verifying the fallback stack, and only the unwanted
mode.

### Properties over raw tags

When a CSS property exists, use it. `font-weight: 650`, not `font-variation-settings: "wght" 650`.
`font-variant-numeric: tabular-nums`, not `font-feature-settings: "tnum" 1`. Properties keep working
when a non-variable fallback renders.

Leave `font-optical-sizing` at its default `auto`. Hard-code `"opsz"` only when the design
deliberately decouples optical size from font size.

### Use a type scale with semantic names

Define a small set of sizes and deviate from it as little as possible. Pair each size with its
line-height and weight, so a role is one decision instead of three.

Solo, default names like `text-sm` are fine when the usage rules are clear. On a team, name sizes by
use (`text-body-sm`) so the rules survive other people.

### Heading sizes descend with level

Map heading levels to descending steps of the scale, so a subordinate heading never overpowers its
parent. Deep levels may share a size where the scale runs out of steps, as long as weight or
letter-spacing keeps them distinct.

### Line-height by role

Display text `1.1`, headings `1.2`–`1.3`, body copy `1.5`–`1.6`. Use unitless values so line-height
scales with the font size.

Tight line-height is for short text. Anything that wraps to three or more lines needs at least
`1.4`, even in a height-constrained row.

### Letter-spacing by size

Headings at `24px` and up take `-0.01em` to `-0.02em`. Uppercase labels at `14px` or smaller take
`0.05em`. Body copy stays at `0`. Use `em` so tracking scales with the size.

### Cap the measure

Cap long-form text at 60–75 characters per line. Any unit works, as long as a cap exists and the
line length lands in range.

### Wrap deliberately

- `text-wrap: balance` evens out headings and short descriptions. Never on paragraphs.
- `text-wrap: pretty` keeps a lone word off the last line. Safe on any paragraph, long-form included.
- `overflow-wrap: break-word` where a long word, link or ID could escape the container.
- `white-space: nowrap` on labels and badges where a line break looks broken.

Keep interface text at `text-align: start`. `justify` belongs only in specific editorial layouts.

### Tabular numbers on changing values

Apply `font-variant-numeric: tabular-nums` to timers, counters, prices and numeric table columns,
so every digit keeps one width and nothing shifts. Leave figures in prose proportional.

### Truncate with a way back

For one line, `overflow: hidden`, `text-overflow: ellipsis` and `white-space: nowrap`. For several,
`display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 3` and
`overflow: hidden`.

A truncated value needs a way back to the full text — see the Layout section of this skill for the
expand control, detail view or keyboard-reachable tooltip.

### Natural case, typographic punctuation

Store text in natural case and set case with `text-transform`, so a redesign never means rewriting
copy.

Rendered text uses typographic characters, never their keyboard stand-ins. Curly quotes, en dashes,
the ellipsis character and non-breaking spaces are in the substitution table. Code keeps straight
quotes.

### Underlines from the font

Set `text-underline-position: from-font` and `text-decoration-thickness: from-font`, or tune
`text-underline-offset` and thickness by hand.

Color is the only part of a real underline that animates reliably. Any other underline animation
needs a separate element.

### Inputs at 16px on mobile

iOS Safari zooms the whole page when an input's text is smaller than `16px`. Two fixes hold `16px`
and look different:

- Size the input up on mobile (`text-base sm:text-sm`). Changes how it looks on small screens.
- Keep `font-size: 16px` and render the intended size with `transform: scale()`. Identical at every
  viewport, more code to maintain.

### Size floors

Start long-form body text at `16px`, the browser default. Move off it only for a reason you can
name.

UI text can go smaller. Start inputs and menus at `14px` and captions at `13px`, and rarely go
below `12px`. Set `font-size` in `rem` so the reader's browser font size still applies.

### Font smoothing on the root

Apply `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` once on the
root, never per component.

### Language and bidi behavior

Set `lang` so browsers and assistive technology pick the right quotes, hyphenation and
pronunciation. Set `dir` on the document and wherever direction changes. Wrap a mixed-direction
value in `<bdi>`.

### Trim text boxes in tight containers

In buttons and badges, the space a font reserves above and below its letters makes text sit low.
`text-box: trim-both cap alphabetic` trims it as a progressive enhancement.

### Decorative text in CSS, not images

Build drop caps, gradient text, outlines and text shadows in CSS so the text stays selectable and
searchable.

### Keep useful text selectable

Keep text selectable by default. `::selection` can carry brand into the reading experience, as long
as the selected combination stays legible.

`user-select: none` belongs on a draggable or gesture-driven surface where accidental selection
interferes. Never across the interface and never because a button label can be highlighted.

### Before you finish — Typography

| Pattern | Fix |
| --- | --- |
| `font-weight` value with no matching weight in the loaded `@font-face` files | Load that face or use a weight the family ships |
| `font-synthesis: none` on body or interface text | Remove it; set only the unwanted longhand |
| `font-variation-settings: "wght"` or `"opsz"` | `font-weight`; drop `"opsz"` |
| `font-feature-settings: "tnum"` or `"zero"` | `font-variant-numeric: tabular-nums` or `slashed-zero` |
| `line-height` in `px` or `rem` | A unitless value |
| `leading-none` or `leading-tight` on a description or card body | `1.4` or more |
| `letter-spacing` in `px` | The same value in `em` |
| Body `font-size` in `px` | `rem` |
| Weight `100`–`300` on text under `18px` | `400` or heavier |
| `text-wrap: balance` on a paragraph | `text-wrap: pretty` |
| `text-align: justify` in application UI | `text-align: start` |
| `-webkit-line-clamp` without `display: -webkit-box` | Add `display: -webkit-box` and `-webkit-box-orient: vertical` |
| A timer, counter, price or numeric column without `tabular-nums` | `font-variant-numeric: tabular-nums` |
| `...`, `--` or a hyphenated range in rendered strings | `…`, an em dash or an en dash |
| `<input>` with `text-sm` or `14px` and no mobile override | One of the **Inputs at 16px on mobile** fixes |
| `-webkit-font-smoothing` or `antialiased` inside a component | Move it to the root |
| Mixed-direction value such as a name, number or URL without `<bdi>` or `dir` | Wrap it in `<bdi>` |
| `user-select: none` or `select-none` on a layout root or text container | Remove it; keep it only on a drag or gesture surface |

### Reporting — Typography

**Severity.** `HIGH` makes text unreadable, truncates content with no way back to it or clips text at
320px width or 200% zoom. `MEDIUM` breaks the type system or the visual heading hierarchy. `LOW` is
isolated polish.

**Verification.** Without a browser, check declared size and weight per heading level, descending
within each semantic section. Check declared line-height, units and measure. Check truncation rules
against realistic string lengths. With one, compare computed values, then resize the viewport with
real content to catch wrapping, lone last-line words and truncation. Report every check you could
not run as `Not verified`.

**Format, verdict, and empty runs.** Use the shared [reporting contract](../../REPORTING-CONTRACT.md)
and the finding shape in `schemas/ruling.schema.json` (`severity`, `domain`, `location`, `before`,
`after`, `why`, `criterion`). Order by severity, one row per root cause listing every location; open
with the intent of the surface before the ruling. `BLOCK` when any `HIGH` remains, otherwise
`APPROVE`. With nothing to report in this section, state "No actionable typography findings" and
report verification. Never `APPROVE` coverage you did not inspect.

## Color

This section builds and checks color systems for Cedar components. It generates palettes, names
semantic tokens, converts between formats (OKLCH, HSL, RGB), and measures contrast against WCAG 2.2
requirements.

Contrast measurement is described here. Whether a pair passes is `better-accessibility`'s call.
Text sizing is in the Typography section of this skill. UI polish and shadows are in the UI polish
section of this skill.

### Use OKLCH for color manipulation

OKLCH is the preferred color space for Cedar token generation. It provides perceptual uniformity and
better control over lightness, chroma, and hue. Convert to other formats (HSL, RGB) only for browser
compatibility or legacy support.

### Semantic token naming

Cedar uses a semantic token naming system following the pattern:
`--cdr-{foundation}-{role}-{identity}-{expression}`. Examples:
- `--cdr-color-surface-neutral`
- `--cdr-color-text-brand`
- `--cdr-color-border-warning`

Never use arbitrary palette names like "blue-500" or "red-600" in component code. Use semantic
tokens that map to design intent.

### Contrast requirements

| Criterion | Applies to | Minimum |
| --- | --- | --- |
| 1.4.3 AA | Text | 4.5:1 |
| 1.4.3 AA | Large text, at least `24px` or `18.67px` bold | 3:1 |
| 1.4.11 AA | UI component boundaries, states and meaningful graphics | 3:1 |

Inactive controls and logos are exempt. Measure the rendered pair, not the token values in
isolation. `better-accessibility` decides which criterion applies.

### Color palettes

Cedar's color palettes are generated from design tokens. When creating or modifying palettes:

1. Start with the design intent (neutral, brand, warning, success, etc.)
2. Generate a scale of lightness values for each intent
3. Ensure sufficient contrast between adjacent steps
4. Test against both light and dark surface backgrounds

### Dark mode support

Cedar supports dark mode through semantic tokens. Dark mode is not a simple color inversion - it's a
separate palette with adjusted lightness and chroma values. When adding dark mode support:

1. Create dark mode variants of semantic tokens
2. Ensure contrast ratios meet WCAG AA in both modes
3. Test component rendering in both light and dark contexts
4. Maintain visual hierarchy across modes

### Color system structure

Cedar's color system follows this hierarchy:
1. **Reference palette**: Raw color values (for the generator only)
2. **System tokens**: Surface inks, shadows, radii, type roles
3. **Control tokens**: Each control's states (hover, pressed, focus, disabled)

Components read system and control tokens only. Never reference reference palette values directly in
component code.

### Before you finish — Color

| Detection pattern | Fix |
| --- | --- |
| Hardcoded hex values in component CSS | Replace with semantic token reference |
| `--cdr-palette-*` in component code | Use semantic tokens instead |
| Contrast below 4.5:1 for body text | Adjust lightness or chroma of either color |
| Contrast below 3:1 for UI boundaries | Adjust to meet 1.4.11 AA requirement |
| Missing dark mode token for a light mode token | Create corresponding dark mode variant |

### Reporting — Color

**Severity.** `HIGH` makes content unreadable or fails WCAG AA contrast requirements. `MEDIUM`
breaks the color system or creates inconsistent color usage. `LOW` is isolated color polish.

**Verification.** Without a browser: check token naming follows semantic pattern, verify contrast
calculations for declared color pairs. With one: measure computed contrast ratios in the browser's
dev tools, test in both light and dark modes. Report every check you could not run as `Not verified`.

**Format, verdict, and empty runs.** Use the shared [reporting contract](../../REPORTING-CONTRACT.md)
and the finding shape in `schemas/ruling.schema.json` (`severity`, `domain`, `location`, `before`,
`after`, `why`, `criterion`). Order by severity, one row per root cause listing every location; open
with the intent of the surface before the ruling. `BLOCK` when any `HIGH` remains, otherwise
`APPROVE`. With nothing to report in this section, state "No actionable color findings" and report
verification. Never `APPROVE` coverage you did not inspect.

## UI polish

This section holds the visual polish for surfaces, icons and motion for Cedar components, with the
exact value each detail takes. It applies once the underlying interaction is sound, and a polish
finding never outranks a broken interaction.

### Exact values, optional polish

The values below are exact, not ranges to approximate. `cubic-bezier(0.2, 0, 0, 1)` is not
`cubic-bezier(0.4, 0, 0.2, 1)`, and `0.96` is not `0.95`. The optical nudges and the concentric
padding cutoff are the exceptions. They are starting points, judged by eye.

Keep Cedar's component library, tokens and density, and match its motion language wherever no rule
here gives a value. A deliberate and consistent project convention is a preference and not a
finding.

Text wrapping, font rendering, tabular numbers and text spacing are in the Typography section of
this skill. Hit areas, keyboard support, ARIA and the reduced-motion requirement belong to
`better-accessibility`. Grouping, section spacing, breakpoints and spatial RTL are in the Layout
section of this skill. Color tokens and contrast measurement are in the Color section of this skill.

### Outer radius equals inner radius plus padding

Where nested surfaces share a visible, even inset, the outer radius is the inner radius plus the
padding plus any border width. Past `24px` of padding, or where the padding is deliberately
asymmetric, treat the layers as separate surfaces and keep each one's radius token.

### Align optically where geometry looks off

Where geometric centering looks off, nudge by eye. Give a button `2px` less padding on its icon side,
shift a play triangle toward its point and fix asymmetric glyphs in the SVG itself.

### Shadows for elevation, borders for structure

Where a border exists only to create depth, replace it with layered transparent `box-shadow` values.
Keep borders on dividers, separators, table cells and selected states. Keep them on form inputs too,
whose boundary needs 3:1 non-text contrast under `better-accessibility`. Focus rings belong to
`better-accessibility` as well.

Forced-colors mode removes every `box-shadow`. Keep `border: 1px solid transparent` under a shadow
ring so that mode still draws an edge.

### Outline images in pure black or white

Give content images a `1px` outline inset by `1px`. Use `oklch(0 0 0 / 0.1)` in light mode and
`oklch(1 0 0 / 0.1)` in dark. Never use a palette near-black, a tinted neutral or the accent color.
Skip transparent artwork such as logos and illustrations.

### Transitions, not keyframes, for interactive state

Drive interactive state changes with CSS transitions or a motion library's springs, which retarget
when the user reverses mid-flight. Keyframes run a fixed timeline and cannot reverse, so reserve
them for sequences that run once.

### Press scales to 0.96

A pressed button scales to `0.96` over `150ms` with `ease-out`, and a disabled one never scales. Give
the button an opt-out where the motion would distract, through the component's existing variant API
or a `static` prop.

### High-frequency interactions respond instantly

Keystrokes, row hovers and tab switches get instant feedback, or a transition of `150ms` or less on
`opacity` or `background-color`. Reserve expressive motion for infrequent moments such as a view's
first load, a success state or an empty state.

Every animated state change also leaves a static cue in the form of a color, icon or label. Motion is
never the only feedback channel.

### Gate motion behind the reduced-motion preference

The reduced-motion requirement belongs to `better-accessibility`, and no recipe here ships without
it. Run movement, scale and blur only under `prefers-reduced-motion: no-preference`. Under reduced
motion, replace them with an opacity cross-fade rather than removing the element instantly.

### Stagger infrequent entrances by 100ms

Where sequence communicates hierarchy in a staged entrance, split the content into semantic chunks
such as title, description and actions. Stagger them `100ms` apart, each entering with opacity,
`4px` of blur and `12px` of `translateY` over `300ms` with `ease-out`. Never stagger routine
interactions.

### Exits are shorter and smaller than enters

Exit with opacity, `4px` of blur and a fixed `-12px` `translateY` over `150ms` with `ease-out`,
never the full container height. Slide fully out only where the destination carries meaning, such as
a drawer closing. Remove the element instantly where motion adds no information.

### Skip state animations on first render

Set `initial={false}` on an animation wrapper that wraps a state swap, so the default state does not
animate in on mount. Never set it around an intentional entrance such as a staggered hero.

### Cross-fade contextual icons with exact values

Where an icon swaps on an infrequent state change, such as play to pause or copy to copied,
cross-fade it. Scale runs `0.25` to `1`, opacity `0` to `1` and blur `4px` to `0px`. With a motion
library, use `{ type: "spring", duration: 0.3, bounce: 0 }`, and bounce is always `0`. Without one,
keep both icons in the DOM and cross-fade over `300ms` with `cubic-bezier(0.2, 0, 0, 1)`.

A tab's icon swap and the actions a row reveals on hover fall under **High-frequency interactions
respond instantly**.

### Suppress transitions on theme switch

Disable every transition for the theme swap, force a style flush and restore transitions after the
next frame. Otherwise every color transition fires at once and the switch smears.

### Transition only what changes

Name the exact properties, as in `transition-property: scale, opacity`, and never `all`.

### Name the animated property in will-change

Add `will-change` only after you see first-frame stutter, and name the property you animate: `scale`
for `scale`, `transform` for `transform`. Limit it to transform properties, `opacity` and `filter`,
and never use `all`.

### Hover effects only on hover-capable pointers

Put hover-only styling behind `@media (hover: hover)`. On touch, `:hover` latches after a tap and
reads as a stuck selected state. Where a control draws its own pressed state, set
`-webkit-tap-highlight-color: transparent` so the default gray flash does not double it.

### Contain scroll inside overlays

Give scrollable dialogs, drawers, menus and side panels `overscroll-behavior: contain`, so scrolling
past their end never scrolls the page behind.

### Match icon stroke to text weight

An icon's rendered stroke tracks the weight of the text beside it, from `1.5px` at 400 to `2.5px` at
700. Use one icon library per surface.

### One SVG, recolored per state

Icons use `currentColor` and take hover, selected and disabled states from CSS color and opacity,
never from separate assets. Outline is the default variant, and fill marks the active state. Under
`dir="rtl"`, mirror only icons whose meaning follows reading direction.

### Before you finish — UI polish

| Detection | Fix |
| --- | --- |
| Padded parent and child with the same `rounded-*` or `border-radius` | Add the padding to the outer radius |
| `box-shadow: 0 0 0 1px` ring with no `border` beside it | `border: 1px solid transparent` |
| `outline-slate-*`, `outline-zinc-*` or a hex outline color on `img` | `outline-black/10` and `dark:outline-white/10` |
| `transition-all` or `transition: all` | Name the changing properties |
| `animation:` set on `:hover`, `.open` or another toggled class | A transition on the same properties |
| `active:scale-95`, `scale-90` or whileTap below `0.96` | `0.96` |
| `:active` scale with no `:disabled` exclusion | `enabled:active:` or `:not(:disabled):active` |
| `bounce:` set to anything but `0` | `bounce: 0` |
| `opacity: 0` in a base rule that only an `animation` reveals | Hidden state in the `from` keyframe, `animation-fill-mode: both` |
| `translate`, `scale`, `filter` or motion animation with no `prefers-reduced-motion` guard | Gate it and cross-fade opacity under reduced motion |
| Color transitions plus a theme toggle with no disable override | The theme-switch suppression recipe |
| `will-change: all`, or `will-change` on an element that never animates | Name the animated property or delete it |
| `fill="#..."` or `stroke="#..."` inside an icon SVG | `currentColor` |
| Plain-CSS `:hover` outside `@media (hover: hover)` | Wrap it in the query |
| `overflow: auto` or `overflow-y-auto` on a dialog, drawer or menu with no `overscroll-behavior` | `overscroll-behavior: contain` |

### Reporting — UI polish

**Severity.** `HIGH` breaks an interaction, as a keyframe toggle that cannot reverse or a hover state
stuck on touch does. Motion that ignores `prefers-reduced-motion` and a state change carried by
motion alone are `HIGH` on sight. `MEDIUM` is a visible inconsistency in surfaces, icons or motion.
`LOW` is isolated polish.

**Verification.** Without a browser, read every state the component defines from the code, such as
hover, pressed, selected, loading and empty, with its durations and easings. With one, walk each
state and replay motion at 10% speed in the browser's Animations panel. Report every check you could
not run as `Not verified`.

**Format, verdict, and empty runs.** Use the shared [reporting contract](../../REPORTING-CONTRACT.md)
and the finding shape in `schemas/ruling.schema.json` (`severity`, `domain`, `location`, `before`,
`after`, `why`, `criterion`). Order by severity, one row per root cause listing every location; open
with the intent of the surface before the ruling. `BLOCK` when any `HIGH` remains, otherwise
`APPROVE`. With nothing to report in this section, state "No actionable UI-polish findings" and
report verification. Never `APPROVE` coverage you did not inspect.

## Reporting

Produce **one** unified report using the shared [reporting contract](../../REPORTING-CONTRACT.md)
and the finding shape in `schemas/ruling.schema.json`: `severity`, `domain`, `location`, `before`,
`after`, `why`, `criterion`. Every section emits that shape; deduplicate by root cause and merge
every location for the same cause into one row. Findings from `better-accessibility` are collected
into the same report; do not restate them here.

```markdown
# Cedar Interface Review: [Component/Page Name]

## Summary
[Intent of the surface first, then the ruling and rationale]

## Findings
[One table ordered HIGH → MEDIUM → LOW, using the shared finding shape]

## Verification
[What was checked and what could not be verified — mirror `not-verified`]

## Recommendation
[APPROVE / REWORK / BLOCK with rationale]
```

Open with the intent of the surface, not a punctuation or styling note. A report that starts with
presentation findings is incomplete. When no section has anything to report, state "No actionable
interface findings" and report verification; when reporting a single section, use that section's
empty-run string from its Reporting subsection above. Never `APPROVE` coverage you did not inspect.

## Verification checklist

Report what was actually checked:
- Browser rendering at supported viewports
- Keyboard navigation through the component
- Screen reader announcements (if tested)
- Contrast measurements
- Responsive behavior
- Motion with prefers-reduced-motion

Mark any checks that could not be performed as "Not verified".

## Recommendation criteria

- **APPROVE**: No HIGH findings, MEDIUM findings are documented as work to do
- **REWORK**: HIGH findings exist but are fixable with clear remediation
- **BLOCK**: Critical accessibility violation or systemic failure that cannot be fixed in scope

## Integration with Cedar workflow

This skill integrates with Cedar's existing gates:
- Run before merging component changes; findings are advisory input to the QA gate
- This skill never creates backlog candidates and never closes work. A human (or the `pm`
  skill at a human's request) decides whether a finding warrants a candidate, using the
  canonical write path in root `AGENTS.md`
- Findings do not bypass review or the hard gates; `work-on` sets `done` only after the engineer merges
