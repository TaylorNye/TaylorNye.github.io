---
name: Taylor Nye, Ph.D.
description: A well-set reading column split across four quiet tabs for a microbiologist, with one pale E. coli swimming behind it.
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
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.4vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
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
  wordmark:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.3vw, 1.1875rem)"
    fontWeight: 500
    letterSpacing: "-0.005em"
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
  year:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
rounded:
  focus: "2px"
  button: "3px"
  image: "3px"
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
  wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
    padding: "0 0 0.6rem"
  tab:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    padding: "0.6rem 0"
  tab-hover:
    textColor: "{colors.accent}"
  tab-active:
    textColor: "{colors.ink}"
  highlight-link:
    textColor: "{colors.ink}"
  highlight-link-hover:
    textColor: "{colors.accent-ink}"
  doi-link:
    textColor: "{colors.accent}"
    typography: "{typography.label-sm}"
  headshot:
    backgroundColor: "{colors.accent-wash}"
    rounded: "{rounded.image}"
    width: "13rem"
---

# Design System: Taylor Nye, Ph.D.

## Overview

**Creative North Star: "The Well-Set Page Under the Microscope"**

The system is the category standard on purpose: a centered page on white paper with text kept to a narrow reading measure, set the way a careful personal researcher site is set, and split across four tabs like a lab site (Welcome, Research, Publications, About Me). The only chrome is a quiet masthead across the page: a serif wordmark on the left, sans underline tabs on the right, a hairline below. There are no cards, no hero banners and no image grids; one near-square headshot appears on About Me only. Hierarchy comes from type alone (a large optical-size serif name or page title, a quiet sans for meta, a serif body), separated by hairline rules and generous vertical space. Ink is near-black and warm; secondary text is a warm grey.

The single memorable move is biological rather than decorative: one pale, low-contrast E. coli cell drawn on a full-viewport canvas behind the page. It swims by run-and-tumble, its peritrichous flagella bundling behind it on runs and splaying during tumbles. It borrows the crimson accent at wash strength (Gram-negative cells stain pink), so it reads as part of the paper rather than on top of it. It never competes with the text, and the page is complete without it.

Density is low and the reading measure is narrow. One crimson voice marks the things a visitor should do (open the CV, follow links) and where they are (the current tab's underline).

**Key Characteristics:**
- One centered page (Bootstrap `.container`, max 70rem) with the masthead spanning it. Text keeps a 42rem reading measure; from `lg` up, sections split into a 13rem side column (section heading, year label or headshot) and the text column beside it.
- Four tabs, one masthead: serif wordmark, sans underline tabs, 1px Hairline below, never wider than the column.
- Source Serif 4 (self-hosted variable font with optical sizing) for everything that is read; the system sans only for meta and actions.
- One deep crimson accent, used only on links, the CV button, the active tab's underline, focus rings and text selection.
- Flat paper: no elevation shadows, no tinted surfaces, hairline rules as the only dividers.
- A canvas-drawn bacterium behind everything, pale, slow, pausable, and still under reduced motion.

## Colors

Warm white paper, warm near-black ink, and a single deep crimson that the background cell echoes at a whisper.

### Primary
- **Gram Stain Crimson** (`accent`): Links, DOI links, the CV button fill, tab hover text, the active tab's 2px underline, the focus outline, and Bootstrap's link and focus-ring variables. It is the only saturated color on the page.
- **Dried Crimson** (`accent-ink`): Hover and active state of every accent element, and the text color of selected text.
- **Crimson Wash** (`accent-wash`): Text-selection background, the headshot's placeholder fill while the image loads, and the base of the cell fill.

### Neutral
- **Bench Paper** (`paper`): Page background, `theme-color`, the CV button's text, and the skip link's background.
- **Lab Ink** (`ink`): Headings, body text, the wordmark, the active tab, the Welcome highlight links, and the bolded job title.
- **Pencil Grey** (`ink-2`): Secondary text: the degree suffix, affiliation lines, inactive tabs, dated-list dates and places, highlight dates, publication year labels, numerals and key, the footer.
- **Hairline** (`rule`): The 1px rule under the masthead, above ruled sections and the footer, Bootstrap's border color, and the scrollbar thumb.

### The Bacterium Palette
These four tokens exist only for the canvas motif and are read from CSS custom properties at runtime, so the cell restyles with the stylesheet.
- **Cytoplasm** (`cell-fill`): Translucent body fill, so the paper shows through.
- **Membrane** (`cell-line`): Body outline and the fringe of short type 1 pili.
- **Flagellum** (`cell-flagellum`): The seven flagellar filaments.
- **Nucleoid** (`cell-core`): The soft DNA loop inside the body.

### Named Rules
**The One Crimson Rule.** The accent marks action and place and nothing else: links, the CV button, the active tab's underline (and its 40% hover underline), focus and selection. It never colors a heading, a rule, a background panel or a decorative mark.

**The Faint Stain Rule.** The bacterium may only use the `cell-*` tokens, all within a few lightness steps of the paper. If the cell is noticeable before the name is read, it is too strong.

## Typography

**Display Font:** Source Serif 4 (with Iowan Old Style, Palatino Linotype, Georgia)
**Body Font:** Source Serif 4
**Label Font:** system-ui sans stack

**Character:** A text serif with true optical sizes does all the reading work, from a tight, large display name to a comfortable body; the system sans steps back for meta and controls so the serif stays the voice.

### Hierarchy
- **Display** (500, 2.5rem to 4.5rem fluid, line-height 1.02, -0.025em, opsz 60): The name on Welcome only. The ", Ph.D." suffix drops to weight 300 in Pencil Grey.
- **Title** (500, 2.125rem to 3.25rem fluid, line-height 1.05, -0.02em, opsz 60): The page title on each inner page (Research, Publications, About Me), 4rem below the masthead.
- **Headline** (500, 1.25rem to 1.4375rem fluid, -0.01em, balanced wrap): Section heads (Funding, Training, Selected honors, Mentorship, and the prose sections of Research).
- **Lede** (400, same size as Headline, line-height 1.5, pretty wrap): The one-sentence introduction under the name, and the research statement under the Research title.
- **Body** (400, 1.0625rem to 1.1875rem fluid, line-height 1.6, pretty wrap): Prose, bio, dated-list entries, publication entries and highlight dates. The 42rem measure keeps lines near 65 to 75 characters.
- **Wordmark** (serif 500 at body size, -0.005em): "Taylor Nye" in the masthead; the ", Ph.D." suffix in weight 400 Pencil Grey.
- **Label** (sans, 1rem, line-height 1.5): Tabs, the position and affiliation block (title in 600, Lab Ink), and the action row.
- **Label Small** (sans, 0.875rem, tabular figures): Dated-list dates, publication numerals, the publications key, DOI links, the skip link and the footer.
- **Year** (sans 600, 0.875rem, tabular figures, Pencil Grey): Publication year labels. Dates are sans, so a year label is the one heading the sans sets.

### Named Rules
**The Serif Reads, Sans Labels Rule.** Anything a visitor reads as prose or a heading is serif. The sans is reserved for meta, dates, tabs and controls; it never sets a heading, with one deliberate exception: a heading that is only a date (the publication years) is a date, so it is sans.

**The Italic Species Rule.** Organism names are always italic, with a non-breaking space after an abbreviated genus initial, so "E. coli" never breaks between the E and the coli.

**The Unbroken Name Rule.** Hyphenated surnames and chemical names (Flores-Mireles, 2-pyridone) use a non-breaking hyphen, and author initials are joined to surnames with a non-breaking space.

## Layout

A Bootstrap 5 `.container` centered in the window and capped at 70rem (`--page-max`). The masthead and the hairline rules span the full page width. Running text (intro, ledes, prose paragraphs, the publications key) is capped at a 42rem measure (`--measure`). From `lg` (992px) up, every `.split` section is a two-column grid: a 13rem side column (`--side`) holding the section heading, the publication year or the About Me headshot, a 4rem gap, then the content column. Below `lg` the side column stacks above the content. On Welcome the Recent highlights list is a Bootstrap `row-cols-md-3` grid, three across from `md`.

The page starts 2.5rem from the top (1rem below 40rem width) with the masthead. On Welcome the intro block sits `clamp(2.5rem, 8vh, 4rem)` below it (2.5rem on phones); on inner pages the Title sits 4rem below it, followed 1.5rem later by the lede, or 2.5rem later by the About Me profile row. Vertical rhythm uses the six-step space scale: 1.5rem between the name and the role, 2.5rem before the lede and the bio, 6.5rem before the footer. A ruled section opens 4rem down with a Hairline and 2.5rem of padding; an unruled section opens 4rem down; publication years are 2.5rem apart.

Dated lists sit on the Bootstrap grid (dates in 3 columns, entries in 9 from `sm` up) and stack on phones. On phones the tabs wrap under the wordmark (gap 1.1rem); below 24rem the gap is 0.75rem and the tab size 0.875rem. Publication numerals hang 2.25rem into the gap beside the year column from `lg` up and sit inside the column below it. On About Me the headshot fills the 13rem side column, with the title, role block and bio beside it; below `lg` the photo stacks above the title.

**The Measure Rule.** The page is wide, but text never is: no running paragraph exceeds the 42rem measure, and extra width goes to the side column and to margins the bacterium can swim through, never to longer lines.

## Elevation & Depth

The system is flat. There are no shadows and no tinted surfaces; the paper is one plane. Depth exists only as layering: the bacterium canvas is fixed at z-index 0 with pointer events off, and the content sits above it at z-index 1 with a transparent background so the cell passes behind the words.

**The Flat Paper Rule.** Separation is made with space first and a 1px Hairline rule second. Never with a shadow, a card, or a background fill.

## Shapes

Square and quiet. The only rounding is a near-square 3px on the CV button and the headshot, and 2px on the focus outline. The headshot is cropped square (1:1, object-fit cover). Rules are 1px solid Hairline across the page width; the active tab's 2px crimson underline sits over the masthead's hairline. The one curved silhouette in the system is the bacterium's capsule (a rounded rod, radius 20% of its length), which the favicon repeats in miniature.

## Components

### Buttons
Restrained and tactile: one filled button on the page.
- **Shape:** Near-square corners (3px).
- **Primary (CV link):** Gram Stain Crimson fill and border, Bench Paper text, sans 600 at 1rem, padding 0.7rem by 1.15rem, with a 1em inline SVG document icon (1.6 stroke, round caps) before the label.
- **Hover / Active:** Fill and border shift to Dried Crimson; on press the button drops 1px.
- **Focus:** Bootstrap's focus ring, tinted from the accent at 35% opacity.
- **Text button:** The motion toggle is a Bootstrap link button with no padding that inherits the surrounding sans size and wears the same underline as a link.

### Navigation (Masthead)
One quiet masthead on every page, spanning the centered page.
- **Wordmark:** Serif "Taylor Nye" at body size, weight 500, Lab Ink, no underline, with ", Ph.D." in weight 400 Pencil Grey; links home and does not change color on hover.
- **Tabs:** Bootstrap underline nav in the sans at 1rem, Pencil Grey, 0.6rem vertical padding, 1.5rem gap, right-aligned and baseline-aligned with the wordmark. Hover turns the text Gram Stain Crimson and shows a 2px underline at 40% accent; color and underline ease over 0.2s.
- **Active:** The current tab is Lab Ink, weight 500, with a 2px Gram Stain Crimson underline that overlaps the masthead's 1px Hairline, and carries `aria-current="page"`.
- **Mobile:** The tabs drop under the wordmark, left-aligned; see Layout for the narrow gaps.
- **Skip link:** A sans Label Small "Skip to content" link on paper, off-screen until focused.

### Links
- **Style:** Gram Stain Crimson text with a 1px underline offset 0.2em, the underline at 40% accent strength.
- **Hover:** Text deepens to Dried Crimson and the underline goes to full strength, over 0.2s ease.
- **Focus:** 2px solid accent outline, offset 3px, 2px radius.

- **Highlight link:** On Welcome's Recent highlights, each item opens with a small Pencil Grey sans label (year · venue or "Award"), then a sentence whose link is Lab Ink, weight 600, marked only by the soft underline; hover deepens to Dried Crimson.
- **DOI link:** Sans Label Small in Gram Stain Crimson, breaking anywhere so long DOIs never overflow.

### Section Rule
A section that starts a new movement of the page (Welcome's Recent highlights, Training, the footer) opens with a 1px Hairline top border 4rem down and 2.5rem of padding above its heading. Sections that continue a movement (Research prose, Funding, Honors, Mentorship) use space alone, 4rem.

### Dated List
The shared list for Funding, Training, Selected honors and Mentorship: sans Label Small dates in Pencil Grey with tabular figures on the left, serif entries on the right, the place or detail after a middle dot in Pencil Grey. Rows are 0.6rem apart.

### Publication List
Publications grouped by year, newest first, one reversed numbered list per year so the count runs continuously from 19 down.
- **Key:** One sans Label Small line in Pencil Grey under the title explaining the marks.
- **Year:** The Year style, 1rem above its list; years are 2.5rem apart.
- **Numerals:** Sans Label Small, Pencil Grey, tabular, hanging in the margin from `md` up.
- **Entry:** Body serif. Taylor's name is weight 600; mentees are underlined (1px, offset 0.18em); the paper title is Lab Ink; the journal is an italic citation; the status ("Accepted.") is Pencil Grey; the DOI link closes the entry. Entries are 1.5rem apart.

### Profile (About Me)
The one image in the system: a square headshot in a 13rem column, 3px corners, a Crimson Wash placeholder while it loads, served as WebP with a JPEG fallback at 640px. Beside it, bottom-aligned, the sans role block (name in 600 Lab Ink, then title, department, institution and the email link). It stacks on phones with the image capped at 13rem.

### Footer
A Hairline-topped sans Label Small row in Pencil Grey on every page: the CV (PDF) and email links on one side, the motion note and its pause button on the other, wrapping as needed.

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
- **Do** keep running text to the 42rem measure inside the centered 70rem page, with headings, years and the headshot in the side column from `lg` up.
- **Do** use the accent only for links, the CV action, the active tab's underline, focus and selection (The One Crimson Rule).
- **Do** open every inner page with a serif Title, and keep the Display size for the name on Welcome.
- **Do** use the shared dated list for anything keyed by a date, and set dates in the sans with tabular figures.
- **Do** read the bacterium's colors from the `--cell-*` custom properties, and keep them within a few lightness steps of the paper.
- **Do** give any motion a still frame under reduced motion, a visible pause control, and a stop when the tab is hidden.
- **Do** separate sections with space and 1px Hairline rules.
- **Do** set organism names in italic with a non-breaking space after the genus initial, and keep hyphenated names on one line with non-breaking hyphens.

### Don't:
- **Don't** add a second navigation, a full-width bar, a dropdown or icons to the masthead; one quiet row of tabs is the whole chrome.
- **Don't** add cards, hero banners or image grids; the one image is the headshot on About Me.
- **Don't** use elevation shadows or tinted panels; the page is flat paper (the accent-tinted focus ring is the only box-shadow).
- **Don't** set headings in the sans (date-only year labels excepted) or color them with the accent.
- **Don't** stretch running text past the 42rem measure to fill the wide page; give the width to the side column and the margins.
- **Don't** make the bacterium faster, larger, darker or interactive; it must never compete with the text.
