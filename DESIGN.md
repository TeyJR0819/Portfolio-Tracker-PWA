---
name: MYR Portfolio
description: Private dark-mode financial ledger and charting workspace in Midnight Slate and Warm Bullion Gold.
colors:
  warm-bullion-gold: "#d9b26f"
  accent-ink: "#1a1408"
  midnight-slate: "#0b1018"
  vault-surface: "#121a26"
  vault-surface-raised: "#182233"
  hairline-border: "#243044"
  crisp-ivory: "#e9eef6"
  slate-muted: "#94a3b8"
  emerald-gain: "#34d399"
  coral-loss: "#f87171"
  amber-caution: "#fbbf24"
  sky-focus: "#8ab4ff"
  scrim-veil: "rgba(5, 8, 13, 0.72)"
typography:
  display:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.15rem, 0.7rem + 1.6vw, 2rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 550
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "0.5rem"
  md: "0.875rem"
  lg: "1.25rem"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  2xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.warm-bullion-gold}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.75rem"
  button-quiet-hover:
    backgroundColor: "{colors.vault-surface-raised}"
    textColor: "{colors.crisp-ivory}"
  card:
    backgroundColor: "{colors.vault-surface}"
    textColor: "{colors.crisp-ivory}"
    rounded: "{rounded.lg}"
    padding: "1rem"
  input-field:
    backgroundColor: "{colors.midnight-slate}"
    textColor: "{colors.crisp-ivory}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.75rem"
  tab-button:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    padding: "0 1rem"
    height: "2.75rem"
  fab:
    backgroundColor: "{colors.warm-bullion-gold}"
    textColor: "{colors.accent-ink}"
    width: "3.5rem"
    height: "3.5rem"
---

# Design System: MYR Portfolio

## Overview

**Creative North Star: "The Private Vault"**

MYR Portfolio is designed as a calm, low-glare personal financial instrument. Deep midnight-slate surfaces absorb screen glare during quick mobile check-ins and late-night charting sessions, while warm bullion-gold accents mark only primary actions and active states.

Every layout decision favours scanability and numerical precision over decorative flourish. Figures align cleanly in tabular columns, borders stay crisp at 1px, and surfaces remain flat at rest so real portfolio data—balances, cost basis, P&L, and candlestick price action—commands the eye immediately.

**Key Characteristics:**
- Dark-only palette anchored in Midnight Slate and Warm Bullion Gold.
- System sans-serif typography with strict tabular numerals (`tabular-nums`) for all financial values.
- Flat-by-default tonal layering with 1px hairline borders; lift and shadow reserved for hover states and floating overlays.
- Mobile-first 44px (`2.75rem`) touch targets and safe-area-aware sticky chrome.

## Colors

A restrained dark-mode palette where neutral slate layers establish hierarchy and a single warm gold accent directs action, paired with semantic gain, loss, and caution tones.

### Primary
- **Warm Bullion Gold** (`warm-bullion-gold`): Reserved for primary calls to action (Add entry button, mobile FAB), active tab underlines, pressed chart controls, filled PIN dots, and the loading bar. Paired with **Accent Ink** (`accent-ink`) for high-contrast button text.

### Neutral
- **Midnight Slate** (`midnight-slate`): Page canvas, form field wells, segmented control tracks, and fullscreen lock-screen backdrop.
- **Vault Surface** (`vault-surface`): Default card, metric tile, modal, drawer, and keypad key surface.
- **Vault Surface Raised** (`vault-surface-raised`): Hover state for quiet buttons and table rows, active segmented option fill, lead metric card gradient top, and toast/dropdown surfaces.
- **Hairline Border** (`hairline-border`): 1px structural dividers across cards, tables, sticky header/tab bars, and inputs.
- **Crisp Ivory** (`crisp-ivory`): Primary body text, headings, and tabular figures.
- **Slate Muted** (`slate-muted`): Secondary labels, table headers, inactive tabs, and helper copy.
- **Scrim Veil** (`scrim-veil`): Translucent backdrop behind drawers and centred dialogs, paired with a `6px` blur.

### Semantic
- **Emerald Gain** (`emerald-gain`): Positive P&L figures, matched sync status dot, and positive toast borders.
- **Coral Loss** (`coral-loss`): Negative P&L figures, destructive hover states, and error banners.
- **Amber Caution** (`amber-caution`): Sync warning dots and notice banners.
- **Sky Focus** (`sky-focus`): Keyboard `:focus-visible` outlines (`2px` solid, `2px` offset) and active input border highlights.

### Named Rules
**The Gold Scarcity Rule.** Warm Bullion Gold (`warm-bullion-gold`) is reserved for primary actions, active selection indicators, and focus/progress cues—never as a broad card background or decorative fill.
**The Semantic P&L Rule.** Emerald Gain and Coral Loss communicate financial direction exclusively; never repurpose them as generic brand accents.

## Typography

**Display & Body Font:** Native system sans-serif stack (`system-ui`, `-apple-system`, `'Segoe UI'`, `Roboto`, `'Helvetica Neue'`, `Arial`, `sans-serif`)

**Character:** Crisp, zero-latency native legibility tuned for dense financial tables and mobile viewports, relying on `font-variant-numeric: tabular-nums` rather than a separate monospace family.

### Hierarchy
- **Display** (650 weight, fluid `clamp(1.15rem, 0.7rem + 1.6vw, 2rem)`, `1.2` line-height, `-0.02em` tracking): Lead portfolio totals and metric card figures with `tabular-nums` and `overflow-wrap: anywhere`.
- **Headline** (600 weight, `1.25rem`, `1.25` line-height): Overlay, drawer, and lock-screen titles.
- **Title** (650 weight, `1.125rem`, `1.25` line-height, `-0.01em` tracking): App brand name in the sticky top bar.
- **Body** (400 weight, `0.9375rem`, `1.5` line-height): Default prose, table cells, and card copy. Inputs enforce `1rem` (`16px`) on mobile to prevent iOS auto-zoom.
- **Label** (550 weight, `0.8125rem`, `1.4` line-height): Metric labels, table column headers, sync status, form labels, and chart toolbar controls.

### Named Rules
**The Tabular Alignment Rule.** Every numeric metric, currency amount, quantity, and table figure must set `font-variant-numeric: tabular-nums` so columns align vertically across RM and USD toggles.
**The No-Zoom Input Rule.** Form inputs and selects stay at `1rem` (`16px`) minimum font size so iOS Safari never zooms the viewport on focus.

## Layout

Mobile-first single-column flow capped at a `75rem` (`1200px`) page width, expanding into multi-column grids at the `64rem` (`1024px`) desktop breakpoint.

- **Sticky Chrome:** A frosted top bar (`backdrop-filter: blur(14px)`, `88%` Midnight Slate) stacks brand, actions, and sync status into two rows on mobile and flattens into a single 3-column bar at `64rem`. Below it sits a horizontally scrollable sticky tab bar.
- **Metric & Panel Grids:** Metric cards sit in a 2-column grid on mobile with the lead net-worth card spanning full width (`1 / -1`), expanding to 3- or 4-column grids on desktop. Secondary views pair a `4fr` summary/form column with an `8fr` table/detail column at `64rem`.
- **Spacing Rhythm:** Driven by a 6-step scale (`0.25rem` to `2rem`), with `1rem` (`16px`) standard card padding and grid gaps on mobile, stepping up to `1.5rem` (`24px`) inline page padding on desktop and `6rem` bottom clearance for the mobile FAB.
- **Safe Areas:** Top bar, bottom drawers, fullscreen chart mode, and the mobile FAB respect `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` for notched phones.

## Elevation & Depth

Surfaces are **flat by default**, relying on tonal stepping (`midnight-slate` → `vault-surface` → `vault-surface-raised`) and `1px` `hairline-border` strokes rather than resting drop shadows. Depth appears only when an element lifts on hover or floats above the page plane.

### Shadow Vocabulary
- **Metric Hover Lift** (`box-shadow: 0 14px 34px -12px color-mix(in srgb, #d9b26f 40%, transparent)`): Paired with `translateY(-3px)` and a gold-tinted border on `.metric-card:hover`.
- **Floating Action Button** (`box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45)`): Grounds the circular mobile Add Entry button above scrolling content.
- **Toast Notification** (`box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5)`): Separates transient status feedback from the canvas.
- **Search Dropdown** (`box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.6)`): Floats Chart tab search results over the candlestick toolbar.

### Named Rules
**The Flat-By-Default Rule.** Cards, tables, and inputs sit flat at rest with a `1px` border; reserve shadows for hover feedback and floating overlays (FAB, toasts, dropdowns).

## Shapes

Controlled, rounded geometry across three radii tokens:
- **Small (`0.5rem` / `8px`):** Segmented control inner pills, search result items, and loading skeleton bars.
- **Medium (`0.875rem` / `14px`):** Buttons, form inputs, segmented tracks, notice banners, and toasts.
- **Large (`1.25rem` / `20px`):** Cards, metric tiles, keypad keys, centred dialogs, and slide-over drawers (top corners only on mobile bottom sheets; left corners only on desktop side drawers).
- **Pills & Circles (`50%` / `999px`):** Mobile FAB, sync status dots, colour swatches, PIN dots, and Chart tab watchlist chips.

## Components

Tactile, generously sized controls built around a `2.75rem` (`44px`) minimum touch target and crisp hover/active transitions (`160ms` fast, `260ms`–`280ms` panel/overlay with `cubic-bezier(0.22, 1, 0.36, 1)`).

### Buttons
- **Shape:** Medium radius (`0.875rem`), minimum `2.75rem` height and width, `550` font weight, `scale(0.97)` press feedback.
- **Primary:** Warm Bullion Gold fill with Accent Ink text, brightening toward white (`88%` mix) on hover.
- **Quiet / Icon:** Transparent resting state with Slate Muted text; fills with Vault Surface Raised and Crisp Ivory text on hover. On viewports below `64rem`, header button labels hide behind icons.
- **Mobile FAB:** `3.5rem` circle fixed bottom-right on viewports below `64rem`, hidden on desktop where the header Add Entry button appears.

### Cards / Containers
- **Corner Style:** Large radius (`1.25rem`), `1px` `hairline-border`, `1rem` internal padding.
- **Background:** Vault Surface at rest; lead metric cards use a `160deg` gradient from Vault Surface Raised to Vault Surface.
- **Hover:** Metric cards translate `-3px` vertically with a gold-tinted border and warm ambient glow.

### Inputs / Fields
- **Style:** Midnight Slate well, `1px` `hairline-border`, Medium radius (`0.875rem`), `2.75rem` height, `1rem` font size.
- **Focus:** Border shifts to Sky Focus (`sky-focus`); keyboard navigation adds a `2px` Sky Focus outline.
- **Segmented Controls:** Midnight Slate outer track with `0.25rem` padding; active option uses Vault Surface Raised (general forms) or Warm Bullion Gold (Chart tab currency/timeframe switches).

### Navigation
- **Tab Bar:** Sticky horizontal strip with `0.125rem` (`2px`) bottom indicator bar—transparent at rest, Warm Bullion Gold when `aria-selected="true"`.

### Signature Components
- **PIN Lock Keypad:** Centred `20rem` fullscreen overlay with 4 circular PIN dots (filling gold on entry, shaking horizontally in Coral Loss on error) above a 3-column grid of `1.3` aspect-ratio Large-radius keys.
- **Responsive Entry Drawer:** Slides up as a bottom sheet (`94dvh` max height) on mobile and transitions to a right-anchored full-height side panel at `48rem`.
- **Chart Tab Toolbar & Chips:** Compact `2.25rem` segmented currency/timeframe switches, `2.75rem` icon toggles (indicators, drawing tools, magnet, fullscreen), and pill-shaped holding/watchlist chips.

## Do's and Don'ts

### Do:
- **Do** enforce `font-variant-numeric: tabular-nums` on every financial value, table cell, and preview line.
- **Do** honour `prefers-reduced-motion: reduce` by collapsing all animations and transitions (implemented in `public/css/animations.css`).
- **Do** preserve `2.75rem` (`44px`) minimum touch targets and `safe-area-inset-*` padding for installed mobile PWA usage.
- **Do** use CSS custom properties from `public/css/base.css` rather than hardcoding hex values in component stylesheets.

### Don't:
- **Don't** add resting drop shadows to standard cards, tables, or form containers—keep them flat with `1px` borders.
- **Don't** introduce a second brand accent colour or use Warm Bullion Gold as a large surface background.
- **Don't** drop form input font sizes below `1rem` (`16px`), which triggers unwanted viewport zoom on iOS.
- **Don't** add build-tool-dependent CSS syntax (Tailwind utilities, Sass, CSS-in-JS); all styles must remain native CSS.
