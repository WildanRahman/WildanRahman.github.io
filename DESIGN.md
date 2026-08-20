---
name: Wildan Rahman
description: A near-white studio page where hierarchy is weight and size alone, every division is a hairline, and the only colour is the one you click.
colors:
  paper: "#FCFCFA"
  ink: "#111110"
  ink-2: "#56564E"
  rule: "#DEDDD5"
  rule-2: "#EFEEE8"
  accent: "#1B2FD8"
  accent-deep: "#1424A8"
  on-accent: "#FCFCFA"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 10.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6.5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.042em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1rem + 0.95vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.36
    letterSpacing: "-0.017em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.18vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0.01em"
rounded:
  control: "2px"
  frame: "3px"
spacing:
  shell: "clamp(1.25rem, 5vw, 5.5rem)"
  step: "clamp(4.5rem, 11vw, 9rem)"
  step-in: "clamp(1.5rem, 3vw, 2.25rem)"
  max: "84rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.35rem"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.35rem"
  stage:
    backgroundColor: "{colors.rule-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
  stage-open:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.8rem"
  dock-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.8rem"
---

# Design System: Wildan Rahman

## Overview

**Creative North Star: "The Lit Workbench"**

A near-white sheet under even light, with the work itself laid on it and running. Nothing on this page decorates the work: no cards, no shadow, no texture, no illustration. The page is a ground, a set of hairlines, and one blue that means *press this*. Everything that could have been ornament was spent instead on type size, weight contrast, and the space above a heading.

Density is deliberately uneven, and that unevenness is the composition. The work section breathes at 144px above each heading; the capability list directly below it runs tight at roughly 21px per row. The page reads as a studio's own site: large type with real art direction, a strict left grid, and generous space rationed rather than sprayed.

The system refuses the category's icon-card triptych and refuses expressive world-building. It also refuses images: there is not one screenshot on this page. Where a portfolio would show a picture of a site, this one shows the site, live, at a real viewport width. That refusal is the argument the page makes, and it is the system's load-bearing rule.

**Key Characteristics:**
- Near-white ground, near-black ink, one ultramarine spent only on action
- Hierarchy from weight (400-800) and size alone — no case changes, no width axis, no colour coding
- Every division is a 1px hairline; zero `box-shadow` in the entire artifact
- Live scaled iframes of the real client sites in place of screenshots
- Negative tracking that tightens as type grows (-0.017em lead to -0.045em display)
- Browser chrome — selection, caret, scrollbar, focus ring — themed from the same palette

## Colors

A warm-neutral paper-and-ink palette with a single cold accent; the whole page is three greys and one blue.

### Primary
- **Hard Ultramarine** (`{colors.accent}`): The action colour. Primary button fill, project links, channel-row hover, `::selection`, `caret-color`, `accent-color`, the focus ring, and the mobile dock's WhatsApp button. Nowhere else.
- **Ultramarine Deep** (`{colors.accent-deep}`): The hovered state of the primary button only. It darkens the fill without shifting hue.

### Neutral
- **Warm Paper** (`{colors.paper}`): The page ground, and the text colour sitting on accent fills. There is no second surface colour — this system has no "card background".
- **Near-Black Ink** (`{colors.ink}`): All primary text, the live-frame chip fill, the rule that opens the contact section, and the border a live frame raises to on hover.
- **Muted Ink** (`{colors.ink-2}`): The secondary voice — the trade line under the name, project descriptions, fact keys, captions, colophon, contact-row icon strokes, and the scrollbar thumb on hover.
- **Hairline** (`{colors.rule}`): Structural divisions — section rules, project separators, ghost-button and frame borders, the resting link underline, the resting contact-row arrow.
- **Hairline Faint** (`{colors.rule-2}`): Sub-divisions inside a list (fact rows, capability rows), the scrollbar track, and the resting ground of a live frame before it loads.

### Named Rules
**The Action-Only Rule.** Ultramarine appears exclusively on things that do something: a button, a link to live work, a hovered channel, a focus ring, a text selection. It is never a heading colour, never a background panel, never an underline for emphasis. If a proposed use of the accent has no click target under it, it is wrong.

**The Two-Greys Rule.** Text is either full ink or muted ink. There is no third text tone and no opacity-faded text; secondary voice is a colour token, not `opacity`.

## Typography

**Display Font:** Archivo (self-hosted variable woff2, weights 400-800, `font-display: swap`)
**Body Font:** Archivo — the same face at the same optical settings
**Label/Mono Font:** none

**Character:** One grotesk doing everything, drawn tight. Large sizes are set at 0.92 line-height with aggressive negative tracking so headings read as a single dense mass; body relaxes to 1.55 and normal tracking. The whole personality of the type is the jump between 400 and 800 in the same family.

### Hierarchy

The rendered ladder at 1440px is **13 / 17 / 22 / 28 / 40 / 48 / 60 / 72 / 96**. Four steps are carried as tokens (13, 17, 22, 28); the five larger steps are produced by viewport clamps. The ratio between steps is roughly 1.28.

- **Display** (800, `{typography.display}`, 0.92): The name, once, at the top. The largest type on the page by a wide margin, left-aligned on the grid.
- **Trade line** (400, `clamp(1.5rem, 5.2vw, 3rem)`, 1.02, muted ink): The occupation, set as a block inside the H1 at roughly half the name's size. The weight drop from 800 to 400 does the demotion; the colour drop confirms it.
- **Headline** (700, `{typography.headline}`, 0.92): Project names — the second-largest thing on the page.
- **Contact call** (700, `clamp(2.25rem, 8vw, 4.5rem)`): The closing invitation, sized between headline and display so the page ends near its peak.
- **Title** (700, `{typography.title}`, 0.92): Section headings.
- **Subtitle** (600, 22px, 1.15): Capability names in the left column of the capability list.
- **Lead** (400, `{typography.lead}`, 1.36): The hero proposition at a 26ch measure; the contact lead at 38ch in muted ink.
- **Body** (400, `{typography.body}`, 1.55): Descriptions and fact values. Prose measures cap at 34ch (default lede), 46ch (project description), 56ch (capability copy).
- **Label** (400, `{typography.label}`, +0.01em): Frame captions, fact keys, colophon. The only place tracking goes positive.

### Named Rules
**The No-Width-Axis Rule.** The served Archivo file carries no usable `wdth` axis — measured at 2.7% total spread across 62-125, i.e. inert. Every `font-variation-settings:'wdth'` was removed from the build. Hierarchy in this system is carried by **weight and size only**. Do not reintroduce a width axis; it would ship a declaration that renders nothing.

**The Tighten-As-You-Grow Rule.** Tracking runs negative and gets more negative with size: body normal, lead -0.017em, section headings -0.035em, project names -0.042em, display -0.045em. New large type joins the ramp rather than sitting at default.

**The One-Case Rule.** Type is sentence case throughout. Emphasis is a weight change, never a case change.

## Layout

A single left-aligned column on a strict grid. The shell caps at `{spacing.max}` (84rem), centres itself, and pads inline with `{spacing.shell}` — a clamp running from 20px on a phone to 88px on a wide desktop, so side margin grows with the viewport instead of stepping.

**The spacing rhythm is asymmetric, and that asymmetry is the system.** Above a section heading: `{spacing.step}` (measured 144px at desktop). Below it: `{spacing.step-in}` (36px). Four to one, so a heading sits with its content rather than floating between blocks. Within-section rhythm is per-component clamps; these two are the only global rhythm tokens.

**Breakpoints actually used** (all in `rem`, so they respect text zoom):
- **52rem** — the structural break. Exhibits go two-up, the project head splits into a 1.15fr / 1fr two-column, the mobile dock disappears, and the 1280px desktop stage is revealed. Below it that stage is `display:none` and is never fetched.
- **44rem** — the fact list goes two-column and the capability list splits into a 15rem heading column plus body.
- **33rem** — the secondary nav destination drops. Never "Work".
- **32rem** — fact key and value stop sharing a line and stack.

**The container is broken exactly once**, on the lead exhibit, and the break sizes from a JS-set `--vw` holding `documentElement.clientWidth`, not `100vw`. `100vw` includes the scrollbar, which would shove the page's one grid-breaking element off centre by the scrollbar's width. Any future full-bleed element uses `--vw` with a `100vw` fallback.

### Named Rules
**The 4:1 Heading Rule.** Space above a section heading is four times the space below it (144/36 at desktop). A heading belongs to what follows it.

**The One Break Rule.** At most one element per page leaves the measure. Full-bleed is an accent, and like the accent colour it stops being one when repeated.

## Elevation & Depth

**This system has no shadows.** There is not a single `box-shadow` in the artifact, and none may be added. Depth is entirely hairline and tone: a 1px `{colors.rule}` border separates, a 1px `{colors.rule-2}` border sub-divides, and a `{colors.rule-2}` fill marks a surface that is waiting (an unloaded frame). The contact section opens on a full-ink 1px rule — the only heavier division on the page, and it is heavier by colour, not by width.

State is expressed by border colour and by revealing a chip, never by lift. A hovered live frame raises its border from hairline to ink; nothing translates on Z.

### Named Rules
**The Hairline Rule.** Every division is 1px. If a boundary needs more presence it darkens (`rule` to `rule-2` to `ink`); it never thickens and it never casts.

**The No-Card Rule.** There is no card. Content is separated by rules and space, not by boxed surfaces. A proposed component that needs a filled, bordered, padded box to make sense is out of world.

## Shapes

Effectively square. Two radii exist and both are sub-perceptual: `{rounded.control}` (2px) on buttons, the dock, the live-frame chip and the focus ring; `{rounded.frame}` (3px) on the live frames themselves. They take the raw edge off a filled rectangle; they are not meant to read as rounding.

The form language is rectangular and horizontal: full-width rules, full-width list rows, a two-column grid that is a split rather than a set of tiles. Icons are inline SVG line drawings on a 24px box at 1.7 stroke weight (2.2-2.4 for the small diagonal arrows), stroked in `currentColor` so they inherit whatever the text does. No icon fonts, no glyph characters, no filled icon shapes apart from the WhatsApp bubble's interior.

## Components

### Buttons
- **Shape:** Effectively square (2px radius), inline-flex with a 0.6rem gap to its icon, padded 0.85rem by 1.35rem.
- **Primary:** Ultramarine fill, paper text, weight 600 at 17px, -0.012em. Reserved for the single most wanted action (WhatsApp).
- **Ghost:** Hairline border, ink text, no fill. The second action (Email).
- **Hover / Focus:** Primary darkens to `{colors.accent-deep}`; ghost's border darkens to ink. Both transition background, border and colour at 160ms ease. Focus is the global 2px ultramarine ring at 3px offset.
- **Rule:** Both actions are set at full weight and full size. The second action is demoted only by losing its fill, never by shrinking or greying.

### Navigation
- **Masthead:** Baseline-aligned wordmark (700, 17px) against three text destinations (muted ink, 17px, no underline). Hover goes ultramarine. Hit areas are padded to 44px and pulled back with negative margin so the optics do not change.
- **Mobile dock:** Fixed to the bottom below 52rem — paper ground, hairline top border, `env(safe-area-inset-bottom)` respected, two equal columns. WhatsApp carries the accent fill; Email is a hairline ghost. The colophon reserves 6rem of bottom padding to clear it, dropping to 3rem above 52rem.

### Lists (facts and capabilities)
- **Style:** Bordered top, rows separated by a faint hairline, no fill, no bullets. The fact list is a fixed 9.5rem muted key against a fluid value; the capability list is a 15rem heading column against 56ch of body.
- **Density:** Fact rows at 0.9rem block padding, capability rows at 1.05-1.35rem — deliberately tight against the generosity of the work section above.
- **Narrow:** Below 32rem the fact key stacks above its value, since a fixed key column strangles the value on a phone line.

### Live Frame (signature component)
The page's central device and its whole argument. Each exhibit is an anchor wrapping a non-interactive `iframe` of the real client site, loaded at a real viewport width (1280 or 390) and CSS-scaled to fit its container, so the visitor watches the actual site rather than a picture of it.

- **Resting state:** A faint-hairline ground carrying a legible standing invitation (the domain, then "Open the live site"). This is also the only state a visitor without JavaScript ever sees — a real link, never a spinner.
- **Mounting:** IntersectionObserver at a 200px root margin, with a 1.6s safety-net reveal and a `visibilitychange` handler, so a backgrounded tab can never leave the work invisible. A load failure rewrites the invitation to explain itself rather than leaving an empty box.
- **States:** Two, both authored. At rest, hairline border. On hover or `:focus-visible`, the border goes ink and the "Open live site" chip (ink fill, paper text, 13px/600) fades and slides in from 4px below.
- **Responsive:** The 1280 stage is `display:none` below 52rem and is never fetched — at that width a desktop page scales to about 0.26 and is a smear. The 390 stage is the one that reads on a phone.
- **Motion:** The iframe fades in over 700ms on the shared ease once loaded; `prefers-reduced-motion` removes the fade.

### Reveal
Content rises 14px and fades in over 750ms on the shared ease. The hidden state is scoped behind an `html.js` class, so content is never invisible when the script does not run, and it is disabled entirely under `prefers-reduced-motion`.

### Browser surfaces
Selection, caret, form accent colour, the scrollbar (12px, faint-hairline track, warm grey thumb with a 3px track-coloured inset ring, darkening to muted ink on hover) and the focus ring are all themed from the palette. The browser's own chrome is treated as part of the page.

## Do's and Don'ts

### Do:
- **Do** spend `{colors.accent}` only on something clickable — button, live-work link, hovered channel, focus ring, selection.
- **Do** carry hierarchy with weight (400-800) and size alone, on the 13/17/22/28/40/48/60/72/96 ladder.
- **Do** separate with a 1px hairline, and darken it (`rule` to `rule-2` to `ink`) when a boundary needs weight.
- **Do** hold the 4:1 rhythm: `{spacing.step}` above a section heading, `{spacing.step-in}` below it.
- **Do** show live work rather than pictures of work; if an exhibit cannot be live, it is a link, not an image.
- **Do** size any full-bleed element from `--vw` with a `100vw` fallback, so the scrollbar cannot decentre it.
- **Do** gate reveal animations behind `html.js` and give every JS-driven element a legible resting state.
- **Do** pad small hit targets to 44px and pull them back with negative margin so the optics are unchanged.
- **Do** inline icons as 24px-box SVG stroked in `currentColor`.

### Don't:
- **Don't** add a `box-shadow`. There are none in this system, and depth is not the mechanism it uses.
- **Don't** introduce a card — a filled, bordered, padded box holding content.
- **Don't** reintroduce a `wdth` axis or any `font-variation-settings` beyond weight; the served font has no usable width axis.
- **Don't** use the accent as a heading colour, a background panel, or decoration of any kind.
- **Don't** add a third text tone or fade text with `opacity`; the secondary voice is `{colors.ink-2}`.
- **Don't** put a screenshot on this surface.
- **Don't** break the measure more than once per page.
- **Don't** use `100vw` for full-bleed; it counts the scrollbar.
- **Don't** load an exhibit that a media query has hidden — a phone should never fetch a frame it will not show.
- **Don't** reach for uppercase, letterspaced small caps, or a second typeface to create emphasis. Change the weight.
