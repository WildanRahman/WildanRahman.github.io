---
name: Wildan Rahman (v2, lusion light)
description: A website builder's calling card that opens like a studio reel, in daylight.
colors:
  ultramarine: "#1B2FD8"
  ultramarine-deep: "#1424A8"
  ultramarine-soft: "#6C82FF"
  ink: "#0E0F13"
  ink-muted: "#565B69"
  mist-ground: "#F2F3F7"
  stage-grey: "#E3E6EE"
  stage-hi: "#EEF0F5"
  stage-lo: "#D7DBE5"
  hairline: "#D3D7E1"
  pill-stroke: "#BFC4D0"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(3rem, 7.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.9vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.9vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, .97rem + .18vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  caption:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  counter:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(4.25rem, 10vw, 8rem)"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  stage: "clamp(16px, 1.6vw, 24px)"
  shot: "clamp(6px, .8vw, 12px)"
  pill: "999px"
spacing:
  edge: "clamp(12px, 1.7vw, 26px)"
  inset: "clamp(20px, 3.3vw, 56px)"
  gutter: "24px"
  section: "clamp(120px, 15vw, 220px)"
components:
  button-primary:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    typography: "{typography.label}"
    height: "54px"
    padding: "0 26px"
  button-primary-hover:
    backgroundColor: "{colors.ultramarine-deep}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 18px"
  button-ink-hover:
    backgroundColor: "{colors.ultramarine}"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "54px"
    padding: "0 26px"
  button-white-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-line:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "46px"
    padding: "0 20px"
  tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 13px"
  stage:
    backgroundColor: "{colors.stage-grey}"
    rounded: "{rounded.stage}"
    padding: "{spacing.inset}"
  visit-chip:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "112px"
---

# Design System: Wildan Rahman (v2, lusion light)

## Overview

**Creative North Star: "The Daylight Reel"**

The site opens the way a studio reel opens, but in daylight. A grey counter rolls from 000 to 100 against a thin bar; the bar folds into "hi", the screen floods ultramarine, and "hi" zooms through the screen like a launch animation, opening onto a rounded hero stage where a pile of glossy plastic web parts (chevrons, toggles, cursors, browser windows, radio buttons, keycaps) drops in and moves away from the pointer. After that first act the page goes quiet: cool mist ground, near-black ink type set big and tight, hairline rules, and the client work presented on trays in each client's own colour.

Density is low and the type does the structural work. Every section sits on one text column edge (page edge plus stage inset), large headings run at -0.04em, and secondary copy drops to a cool grey ink. Depth and spectacle live in exactly two places: the 3D stage and the screenshot trays. Everything else is flat.

This world replaces v1 (light editorial, see `../DESIGN.md`) on the user's explicit request for a lusion.co feel made light. It is light only: dark mode was removed on purpose, and the dark WebGL-studio default is the named anti-reference.

**Key Characteristics:**
- Light only: mist ground, soft-grey stages, ink type; no dark theme.
- One accent, ultramarine, on every action and on part of the 3D pile.
- Archivo 400-800, display set at 800 with -0.04em tracking.
- Rounded stages (16-24px) as the only containers; everything else is ruled lists.
- Glossy 3D web parts are the only ornament; client colour appears only on that client's tray.
- Motion is staged: one loader act, then single-use reveals tied to content.

## Colors

A cool, nearly colourless daylight palette carried by one saturated ultramarine; the only other colour on the page belongs to the clients.

### Primary
- **Ultramarine** (#1B2FD8): every action. WhatsApp pill, the Visit-site chip, live-site links in facts, focus rings, text selection, caret, the hover state of the ink pill, the loader's full-screen flood behind the white "hi". On the 3D pile the same hue is used as a lit plastic (#2541FF material, read as this ultramarine after tone mapping) on roughly a quarter to a third of the parts.
- **Deep Ultramarine** (#1424A8): hover and pressed for ultramarine fills and links.
- **Soft Ultramarine** (#6C82FF): the small status dot inside the ink pill only.

### Neutral
- **Ink** (#0E0F13): all primary text, the ink pill, the loader bar before the fold, strong top rules on lists, ink plastic parts.
- **Muted Ink** (#565B69): secondary copy, the trade line under the name, list keys, captions, colophon.
- **Mist Ground** (#F2F3F7): page background, theme colour, dock glass base.
- **Stage Grey** (#E3E6EE), **Stage Highlight** (#EEF0F5), **Stage Shade** (#D7DBE5): the three stops of the stage's off-centre radial gradient, and the loader's flat fill.
- **Hairline** (#D3D7E1): row dividers in lists, the dock's top edge.
- **Pill Stroke** (#BFC4D0): outline pills; tags use a close sibling (#C5CAD5).
- **White** (#FFFFFF): white pill, text on ultramarine and ink, screenshot backing, white plastic parts.

### Client tray colours (per project, not system colours)
Each project tray carries its client's colour as a 155deg two-stop gradient set inline (`--tray`, `--tray-2`): Playcastle yellow (#F6CF4A to #F0BE1C), Nest purple (#8E6BFF to #6B45F2). A new project brings its own pair from the client's brand.

### Named Rules
**The One Action Colour Rule.** If it can be clicked toward a conversation or a live site, it is ultramarine (or ink that turns ultramarine on hover). Ultramarine never decorates static text.

**The Client's Own Colour Rule.** Client colour appears only on that client's tray, behind that client's screenshots. It never leaks into type, buttons, or the stage.

## Typography

**Display Font:** Archivo (self-hosted variable, latin subset, weights 400-800), with system-ui, -apple-system, Segoe UI fallback
**Body Font:** Archivo, same file
**Label/Mono Font:** none; the loader counter is Archivo with tabular numerals

**Character:** One grotesque across the whole range. Weight and tracking carry the hierarchy: 800 and -0.04em for the name, 400 at body size for reading.

### Hierarchy
- **Display** (800, clamp(3rem, 7.6vw, 6rem), 0.9): the name on the hero stage and the About hero; the contact heading runs the same weight at clamp(2.75rem, 7.8vw, 6rem). On phones the name scales to clamp(3.25rem, 16.5vw, 5.25rem) at 0.88.
- **Headline** (700, clamp(2.5rem, 6.2vw, 5.25rem), 0.92): section heads ("Selected work", "What I do"). Project titles use 700 at clamp(2rem, 4.2vw, 3.6rem).
- **Statement** (500, clamp(1.875rem, 3.9vw, 3.5rem), 1.1, max 22ch, balanced): the one big sentence after the hero.
- **Title** (600, clamp(1.5rem, 2.9vw, 2.5rem), 1.02): capability rows.
- **Trade line** (400, clamp(1.375rem, 2.9vw, 2.5rem), muted ink): the role under the name, a light-weight echo of the display.
- **Body** (400, ~16-17px, 1.55, 46-52ch): project descriptions, About prose (prose runs larger at up to 1.25rem).
- **Label** (600, 15px, -0.01em): pills, chip, nav (nav at 500).
- **Caption** (400, 13px, muted ink): list keys, tags (500), colophon, strip.
- **Counter** (500, clamp(4.25rem, 10vw, 8rem), tabular numerals): loader odometer only.

### Named Rules
**The Negative Tracking Rule.** Anything 24px and up is tracked negative (-0.025em to -0.04em); the larger, the tighter. Body stays at normal tracking.

**The No Uppercase Rule.** There are no uppercase labels, eyebrows or kickers. Section heads stand alone; small text is sentence case in muted ink.

## Layout

One shell, one text column. The page edge (`--edge`, 12-26px) frames full-width stages; the stage inset (`--inset`, 20-56px) is added to it to get the single column edge every text block aligns to, so copy inside the stage and copy on the ground line up vertically. Shell max-width is 1720px.

Content blocks use a 12-column grid with 24px column gaps: statement 9 + 3, project meta title 5 + body at column 7, capability rows 6 + 5. Trays break out of the shell by the inset on both sides so they align with the hero stage's outer edges.

The header is a three-part strip (wordmark, two-line proposition, nav with ink pill). The hero stage fills the viewport less header and a 52px strip below it, clamped 540-1040px. Vertical rhythm between sections is generous (104-230px), between projects 80-160px.

Breakpoints: 64rem collapses side columns; 52rem is the phone switch (proposition hidden, stage still image swaps to the phone render, trays go 4:5 with the phone screenshot only, the fixed bottom dock with WhatsApp and Email appears); 33rem drops the Work nav link and stacks fact rows.

## Elevation & Depth

Flat by default. The page, lists, header and pills carry no shadows; depth comes from two sources only. The hero stage gets depth from its radial gradient and the real-time 3D scene (glossy clearcoat plastic, ACES tone mapping, soft contact darkening). The work trays get depth from screenshots floating on the client colour with long, soft, negative-spread drop shadows.

### Shadow Vocabulary
- **Floating desktop shot** (`box-shadow: 0 2px 4px rgba(14,15,19,.08), 0 34px 70px -28px rgba(14,15,19,.45)`): the laptop-width screenshot on a tray.
- **Floating phone shot** (`box-shadow: 0 2px 4px rgba(14,15,19,.1), 0 40px 80px -24px rgba(14,15,19,.5)`): the phone screenshot, slightly deeper so it reads in front.
- **Dock glass** (`backdrop-filter: saturate(1.4) blur(12px)` over rgba(242,243,247,.92)): phone dock only.

### Named Rules
**The Two Stages Rule.** Only the hero stage and the work trays have depth. If a new surface wants a shadow, it is either a screenshot on a tray or it stays flat.

## Shapes

Two corner families. Containers (hero stage, About hero, trays) share one radius, clamp(16px, 1.6vw, 24px). Interactive elements are full pills (999px): buttons, tags, dock buttons, nav hover areas; the Visit chip is a 112px circle. Screenshots get small device-like corners (6-12px desktop, 10-26px phone).

Lists are built from rules, not boxes: a 1px ink top rule opens a list, 1px hairline rules separate rows. The 3D parts follow the same vocabulary: stadiums, rounded rectangles, and circles, extruded with bevels.

## Components

### Buttons
Tactile pills that confirm a press with a slight shrink (scale .97).
- **Shape:** full pill (999px); 40px compact, 54px large (50px on phones), 46px outline.
- **Primary (ultramarine):** WhatsApp, white label with a line icon, darkens to deep ultramarine on hover.
- **Ink:** header "Let's talk", ink with a soft-ultramarine dot; turns ultramarine on hover, dot turns white.
- **White:** Email next to WhatsApp on the stage; inverts to ink on hover.
- **Outline:** 1px pill stroke, ink text, arrow nudges 3px right on hover while the pill fills ink.
- **Focus:** 2px ultramarine outline, 3px offset, everywhere.

### Tags
Caption-size pills with a 1px grey stroke and ink text (Design, Build, Launch). Static, not clickable.

### Project tray (signature)
A 16:9 rounded container (4:5 on phones) in the client's colour gradient holding a desktop screenshot left and a phone screenshot right, the whole tray linking to the live site. On hover the shots lift slightly and a 112px ultramarine "Visit site" circle follows the pointer; on keyboard focus it centres. On reveal the tray opens from an inset clip while the shots settle from 1.07 scale. On phones the desktop shot and chip are dropped and the phone shot sits centred at half width.

### Fact and capability lists
Ruled rows: muted caption key, ink value; live-site values are ultramarine links with a 1px underline at 3px offset. Capability rows pair a 600 title with muted body on the 12-column grid.

### Contact channels
Full-width ruled rows (key, large value, diagonal arrow). The whole row turns ultramarine on hover; the value slides 8px right and the arrow moves up-right.

### Navigation
Header: wordmark (700) left, proposition centre, text links (500) that turn ultramarine on hover, ink pill right. Phones: a fixed bottom dock (WhatsApp ultramarine, Email white with hairline stroke, 48px pills) on mist glass, hidden during the loader.

### Hero stage and pile (signature)
A full-width rounded stage with a radial grey gradient. The 3D pile (32 parts, 20 on small screens; white, ink and ultramarine glossy plastic) sits right on desktop and top on phones, bleeding off the edges. Parts rest facing the camera; the pointer repels them, a click bursts them. The name and action buttons occupy a hard keep-out box no part may enter, so ink type never sits over ink plastic. The render loop sleeps once the pile is still. Without WebGL or JS, or before it boots, a still rendered from the same scene shows instead (desktop and phone crops), and must be re-rendered whenever the scene changes.

### Loader (signature)
A full-screen stage-grey sheet (an SVG veil) with a 10px bar centred and a rolling three-digit odometer bottom-left on the text column. The counter is capped by real load progress (font, library, scene), with a minimum duration (2.7s first visit, 1.1s on return in the session). At 100 the bar's four strokes fold into a blocky lowercase "hi" in ink. The veil then floods ultramarine with "hi" in white, and the X-style launch follows: "hi" becomes a cut-out window in the veil, takes a small breath in, and zooms toward the viewer with an accelerating ease until the visitor passes through the stem of the "i" onto the page. The pile starts dropping and the header rises in as the zoom begins. Reduced motion skips the fold and zoom and fades. A 10s failsafe never leaves the page hidden.

## Do's and Don'ts

### Do:
- **Do** align every text block to the single column edge (`--edge` + `--inset`), inside stages and on the ground alike.
- **Do** put ultramarine (#1B2FD8) on every action and nowhere decorative.
- **Do** show client work as real screenshots of the live site on a tray in that client's colour, with a provenance sidecar beside every shipped raster.
- **Do** keep the 3D pile limited to the web-part vocabulary (chevrons, toggles, cursors, browser windows, radios, keycaps) in white, ink and ultramarine plastic.
- **Do** keep the name's box a hard keep-out zone for the 3D parts.
- **Do** honour reduced motion: pre-settled pile, no fold, reveals shown immediately.
- **Do** keep the site runnable from file:// (vendored classic-script three.js, no bundler) and let the render loop sleep when still.
- **Do** use clamp() for every display size and the stage radius so the system scales without breakpoints.

### Don't:
- **Don't** add a dark mode or a dark stage; this world is light only.
- **Don't** add uppercase eyebrows, kickers or numbered section labels above headings.
- **Don't** add shadows to anything other than screenshots on trays.
- **Don't** use client colours outside their own tray.
- **Don't** add ornament beyond the 3D web parts: no gradients on type, no decorative icons, no illustration.
- **Don't** let the loader run on fake time alone; it is capped by real progress and must never block the page past 10s.
