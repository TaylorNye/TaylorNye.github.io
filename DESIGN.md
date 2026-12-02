---
name: Taylor Nye, Ph.D.
description: A single typeset reading column for a microbiologist, with one pale E. coli swimming behind it.
colors:
  paper: "#fdfcfb"
  ink: "#1b1917"
  ink-2: "#5d5754"
  rule: "#e7e1de"
  accent: "#9b1b30"
  accent-ink: "#7a1325"
  accent-wash: "#f6e6e9"
  cell-fill: "rgba(246, 230, 233, 0.72)"
  cell-line: "#e6cfd4"
  cell-flagellum: "#dfc4ca"
  cell-core: "#eed9de"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.5rem + 4vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 60"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.5vw, 1.4375rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.5vw, 1.4375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
rounded:
  focus: "2px"
  button: "3px"
spacing:
  space-1: "0.5rem"
  space-2: "1rem"
  space-3: "1.5rem"
  space-4: "2.5rem"
  space-5: "4rem"
  space-6: "6.5rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0.7rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.paper}"
  link:
    textColor: "{colors.accent}"
  link-hover:
    textColor: "{colors.accent-ink}"
  button-text:
    textColor: "{colors.accent}"
    typography: "{typography.label-sm}"
    padding: "0"
  button-text-hover:
    textColor: "{colors.accent-ink}"
---

# Design System: Taylor Nye, Ph.D.

## Overview

**Creative North Star: "The Well-Set Page Under the Microscope"**

The system is the category standard on purpose: one left-aligned reading column on white paper, set the way a careful personal researcher site is set, with no navigation bar, no cards, no hero banner and no image grid. Hierarchy comes from type alone (a large optical-size serif name, a quiet sans for meta, a serif body), separated by hairline rules and generous vertical space. Ink is near-black and warm; secondary text is a warm grey.

The single memorable move is biological rather than decorative: one pale, low-contrast E. coli cell drawn on a full-viewport canvas behind the column. It swims by run-and-tumble, its peritrichous flagella bundling behind it on runs and splaying during tumbles. It borrows the crimson accent at wash strength (Gram-negative cells stain pink), so it reads as part of the paper rather than on top of it. It never competes with the text, and the page is complete without it.

Density is low and the reading measure is narrow. One crimson voice marks the two things a visitor should do: open the CV and follow links.

**Key Characteristics:**
- A single reading column (max 40rem) offset one column from the left on tablet and up, starting roughly a quarter of the viewport down.
- Source Serif 4 (self-hosted variable font with optical sizing) for everything that is read; the system sans only for meta and actions.
- One deep crimson accent, used only on links, the CV button, focus rings and text selection.
- Flat paper: no elevation shadows, no tinted surfaces, hairline rules as the only dividers.
- A canvas-drawn bacterium behind everything, pale, slow, pausable, and still under reduced motion.

## Colors

Warm white paper, warm near-black ink, and a single deep crimson that the background cell echoes at a whisper.

### Primary
- **Gram Stain Crimson** (`accent`): Links, the CV button fill, the focus outline, and Bootstrap's link and focus-ring variables. It is the only saturated color on the page.
- **Dried Crimson** (`accent-ink`): Hover and active state of every accent element, and the text color of selected text.
- **Crimson Wash** (`accent-wash`): Text-selection background, and the base of the cell fill.

### Neutral
- **Bench Paper** (`paper`): Page background, `theme-color`, and the CV button's text.
- **Lab Ink** (`ink`): Headings, body text, and the bolded job title.
- **Pencil Grey** (`ink-2`): Secondary text: the degree suffix, affiliation lines, training dates and institutions, the footer.
- **Hairline** (`rule`): The 1px rules above Research and the footer, Bootstrap's border color, and the scrollbar thumb.

### The Bacterium Palette
These four tokens exist only for the canvas motif and are read from CSS custom properties at runtime, so the cell restyles with the stylesheet.
- **Cytoplasm** (`cell-fill`): Translucent body fill, so the paper shows through.
- **Membrane** (`cell-line`): Body outline and the fringe of short type 1 pili.
- **Flagellum** (`cell-flagellum`): The seven flagellar filaments.
- **Nucleoid** (`cell-core`): The soft DNA loop inside the body.

### Named Rules
**The One Crimson Rule.** The accent marks action and nothing else: links, the CV button, focus and selection. It never colors a heading, a rule, a background panel or a decorative mark.

**The Faint Stain Rule.** The bacterium may only use the `cell-*` tokens, all within a few lightness steps of the paper. If the cell is noticeable before the name is read, it is too strong.

## Typography

**Display Font:** Source Serif 4 (with Iowan Old Style, Palatino Linotype, Georgia)
**Body Font:** Source Serif 4
**Label Font:** system-ui sans stack

**Character:** A text serif with true optical sizes does all the reading work, from a tight, large display name to a comfortable body; the system sans steps back for meta and controls so the serif stays the voice.

### Hierarchy
- **Display** (500, 2.5rem to 4.5rem fluid, line-height 1.02, -0.025em, opsz 60): The name only. The ", Ph.D." suffix drops to weight 300 in Pencil Grey.
- **Headline** (500, 1.25rem to 1.4375rem fluid, -0.01em, balanced wrap): Section heads (Research, Training).
- **Lede** (400, same size as Headline, line-height 1.5, pretty wrap): The one-sentence introduction under the name.
- **Body** (400, 1.0625rem to 1.1875rem fluid, line-height 1.6, pretty wrap): Research paragraphs and training entries. The column width keeps the measure near 65 to 75 characters.
- **Label** (sans, 1rem, line-height 1.5): Position and affiliation block (title in 600, Lab Ink), and the action row.
- **Label Small** (sans, 0.875rem, tabular figures): Training dates and the footer.

### Named Rules
**The Serif Reads, Sans Labels Rule.** Anything a visitor reads as prose or a heading is serif. The sans is reserved for meta, dates and controls; it never sets a heading.

**The Italic Species Rule.** Organism names are always italic (`<i>E.&nbsp;coli</i>`), with a non-breaking space after the genus initial.

## Layout

A Bootstrap 5 fluid container with one column: full width on phones, 10 of 12 columns offset by one at `md` (768px), 7 at `lg` (992px), 6 at `xl` (1200px), and never wider than 40rem. The column is left-aligned; the right side of the viewport is open water for the bacterium.

The page starts `clamp(4.5rem, 24vh, 15rem)` from the top (3.5rem below 40rem width). Vertical rhythm uses the six-step space scale: 1.5rem between the name and the role, 2.5rem before the lede, 6.5rem before Research and before the footer, 4rem before Training. Training is a definition list on the Bootstrap grid (dates in 3 columns, entries in 9 from `sm` up) that stacks on phones.

**The Open Water Rule.** Nothing is placed to the right of the column. That space belongs to the motif and to the reader's eye.

## Elevation & Depth

The system is flat. There are no shadows and no tinted surfaces; the paper is one plane. Depth exists only as layering: the bacterium canvas is fixed at z-index 0 with pointer events off, and the content sits above it at z-index 1 with a transparent background so the cell passes behind the words.

**The Flat Paper Rule.** Separation is made with space first and a 1px Hairline rule second. Never with a shadow, a card, or a background fill.

## Shapes

Square and quiet. The only rounding is a near-square 3px on the CV button and 2px on the focus outline. Rules are 1px solid Hairline across the column width. The one curved silhouette in the system is the bacterium's capsule (a rounded rod, radius 20% of its length), which the favicon repeats in miniature.

## Components

### Buttons
Restrained and tactile: one filled button on the page.
- **Shape:** Near-square corners (3px).
- **Primary (CV link):** Gram Stain Crimson fill and border, Bench Paper text, sans 600 at 1rem, padding 0.7rem by 1.15rem, with a 1em inline SVG document icon (1.6 stroke, round caps) before the label.
- **Hover / Active:** Fill and border shift to Dried Crimson; on press the button drops 1px.
- **Focus:** Bootstrap's focus ring, tinted from the accent at 35% opacity.
- **Text button:** The motion toggle is a Bootstrap link button with no padding that inherits the surrounding sans size and wears the same underline as a link.

### Links
- **Style:** Gram Stain Crimson text with a 1px underline offset 0.2em, the underline at 40% accent strength.
- **Hover:** Text deepens to Dried Crimson and the underline goes to full strength, over 0.2s ease.
- **Focus:** 2px solid accent outline, offset 3px, 2px radius.

### Section Rule
A section that starts a new movement of the page (Research, the footer) opens with a 1px Hairline top border and padding above its heading.

### Dated List
Training entries: sans Label Small dates in Pencil Grey with tabular figures on the left, serif entries on the right, the institution after a middle dot in Pencil Grey.

### The Swimming Cell (signature)
A canvas drawing of one E. coli cell behind the page.
- **Anatomy:** A capsule body (length 26% of the smaller viewport side, clamped 110px to 230px; radius 20% of length) with a nucleoid loop, 46 short type 1 pili, and seven peritrichous flagella anchored along both flanks. Drawn flagella first, then pili, then body, at device pixel ratio up to 2.
- **Run-and-tumble:** Runs last an exponentially distributed time (mean 7s) at 0.16 body lengths per second. During a run, random noise drives the turn *rate* (an Ornstein-Uhlenbeck process, 1.6s persistence), never the heading itself, so the path curves smoothly with no frame-to-frame tremble. Tumbles last 0.9s to 3.2s, longer for bigger turns so the peak spin rate stays gentle, and the heading eases through the turn (about 68 degrees on average) with a smootherstep curve. Speed (0.45s), flagellar bundling (0.45s to bundle, 0.2s to splay) and wave speed (0.5s) all ease exponentially between modes. The flagellar wave phase is integrated over time, so changing the wave speed never makes the waveform jump. When the cell drifts out of the central region it turns back toward the middle of the viewport.
- **Entrance:** It starts on the right, away from the column, heading left, and the canvas fades in over 1.6s on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Reduced motion:** With `prefers-reduced-motion: reduce` the cell does not animate and the fade is removed. About one second of swimming is simulated before the first paint, so the still frame shows a natural bundled pose. The setting is followed live if it changes.
- **Pause control:** A footer sentence explains the cell and offers a text button, "Pause the bacterium" or "Let it swim". It is hidden in the markup and revealed only when the script runs, so it never shows without JavaScript.
- **Hidden tab:** The animation loop stops when the document is hidden and resumes when it is visible again.

## Do's and Don'ts

### Do:
- **Do** keep every page to one left-aligned reading column no wider than 40rem.
- **Do** use the accent only for links, the CV action, focus and selection (The One Crimson Rule).
- **Do** read the bacterium's colors from the `--cell-*` custom properties, and keep them within a few lightness steps of the paper.
- **Do** give any motion a still frame under reduced motion, a visible pause control, and a stop when the tab is hidden.
- **Do** separate sections with space and 1px Hairline rules.
- **Do** set organism names in italic with a non-breaking space after the genus initial.

### Don't:
- **Don't** add nav bars, cards, hero banners or headshot grids; the column is the whole layout.
- **Don't** use elevation shadows or tinted panels; the page is flat paper (the accent-tinted focus ring is the only box-shadow).
- **Don't** set headings in the sans or color them with the accent.
- **Don't** place content to the right of the column; that is the bacterium's water.
- **Don't** make the bacterium faster, larger, darker or interactive; it must never compete with the text.
