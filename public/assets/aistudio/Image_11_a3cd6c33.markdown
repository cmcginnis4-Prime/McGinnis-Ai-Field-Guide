---
name: Field Specimen
colors:
  surface: '#f0fcf8'
  surface-dim: '#d0ddd9'
  surface-bright: '#f0fcf8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eaf6f3'
  surface-container: '#e4f1ed'
  surface-container-high: '#deebe7'
  surface-container-highest: '#d9e5e2'
  on-surface: '#131e1c'
  on-surface-variant: '#3f4946'
  inverse-surface: '#273330'
  inverse-on-surface: '#e7f3f0'
  outline: '#6f7976'
  outline-variant: '#bec9c5'
  surface-tint: '#0e6a5b'
  primary: '#005145'
  on-primary: '#ffffff'
  primary-container: '#0f6b5c'
  on-primary-container: '#99e8d5'
  inverse-primary: '#86d5c3'
  secondary: '#53615e'
  on-secondary: '#ffffff'
  secondary-container: '#d7e6e2'
  on-secondary-container: '#596764'
  tertiary: '#8a1c1a'
  on-tertiary: '#ffffff'
  tertiary-container: '#ab342f'
  on-tertiary-container: '#ffcdc8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a2f2de'
  primary-fixed-dim: '#86d5c3'
  on-primary-fixed: '#00201a'
  on-primary-fixed-variant: '#005144'
  secondary-fixed: '#d7e6e2'
  secondary-fixed-dim: '#bbcac6'
  on-secondary-fixed: '#111e1c'
  on-secondary-fixed-variant: '#3c4947'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ac'
  on-tertiary-fixed: '#410003'
  on-tertiary-fixed-variant: '#8a1b1a'
  background: '#f0fcf8'
  on-background: '#131e1c'
  surface-variant: '#d9e5e2'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-lg-bold:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-md-bold:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-caps-md:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-caps-sm:
    fontFamily: Space Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-sm: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system synthesizes the purposeful documentation of a field research notebook with the exactness of precision lab instrumentation. The aesthetic is austere, objective, and authoritative. It strips away ornamental noise—rejecting skeuomorphic textures, soft shadows, decorative illustration, and gradients—in favor of structural discipline, clear typographic hierarchy, and deliberate hairline boundaries.

The interface serves scientists, engineers, researchers, and technical practitioners who demand absolute clarity and efficient data consumption. The visual tone evokes calibrated physical tools: measured, clinical, highly organized, and uncompromisingly legible.

## Colors

The palette is strictly flat, composed of clinical cool slates, technical deep forest teals, and high-contrast structural tones.

### Canvas & Structural Backgrounds
- **Background (`#F7F9F9`)**: The global base canvas. A pale, desaturated slate that avoids clinical glare while maintaining sterile clarity.
- **Subtle Fill (`#ECF1F1`)**: Utilized for secondary table fills, inactive containers, segmented controls, and nested blocks.
- **Dark Band Canvas (`#16211F`)**: Deep ink tone reserved for high-priority status bars, instrumentation telemetry bands, and system-level summaries.

### Lines & Dividers
- **Hairlines and Borders (`#D3DDDE`)**: Uniform 1px delineation across cards, column separators, horizontal section breaks, and data tables. Never apply blur, glow, or drop shadow to strokes.

### Typography & Content
- **Text Primary (`#16211F`)**: Primary titles, critical data metrics, and high-readability body copy.
- **Secondary Text (`#4A5A57`)**: Explanatory notes, supporting copy, and table cell content.
- **Meta Text (`#6E7D7A`)**: Unselected states, column headers, helper labels, and timestamp metadata.
- **Dark Band Text (`#E6EDEC`)**: High-contrast body and readouts across dark canvas regions.
- **Dark Band Label (`#6FD1BD`)**: Mint readout for labels, technical tags, and active operational states within dark bands.

### Accent & Alert
- **Accent Primary (`#0F6B5C`)**: Interactive actions, active toggles, highlighted states, and metric indicators.
- **Accent Subtle (`#DEEDE9`)**: Background wash for active states, badges, selected rows, and pill highlights.
- **Accent Text (`#0B5448`)**: High-legibility text paired over `#DEEDE9` backgrounds.
- **Danger Foreground (`#A8322D`)** & **Danger Background (`#F6E4E2`)**: Explicit error, caution, threshold breach, and destructive actions.

## Typography

Typographic hierarchy rests entirely on contrast between geometric proportions and calibrated monospaced metadata.

- **Primary Typeface (`Space Grotesk`)**: Strictly limited to font weights `400` (Regular) and `600` (Semi-Bold). No additional weights are permitted. Used for all titles, section headlines, interactive buttons, and long-form narrative data.
- **Metadata Typeface (`Space Mono`)**: Used for all functional markers, index keys, telemetry tags, table column descriptors, and status chips. Always formatted in uppercase with a standard tracking of `0.08em`. The minimum size is strictly enforced at `11px`.
- No serif typefaces, expressive italics, or script treatments may be introduced.

## Layout & Spacing

The layout is built upon a rigid, scientific grid marked by sharp, edge-to-edge hairlines.

### Grid & Canvas Structure
- **Desktop (1024px and above)**: 12-column grid with a `margin` of `2rem` (32px) and `gutter` of `1.5rem` (24px). Edge-to-edge horizontal and vertical 1px hairlines (`#D3DDDE`) divide layout columns and functional instrument panels.
- **Tablet (768px – 1023px)**: 8-column grid with `1.5rem` outer margins and `1rem` gutters. Collapsible side rails tuck into segmented horizontal toolbars.
- **Mobile (below 768px)**: 4-column grid with `1rem` margins and `1rem` gutters. Side panels stack linearly, separated by full-bleed 1px `#D3DDDE` hairlines.

### Spacing Tokens
- `space-xs` (4px): Micro-gaps between status badges, mono tags, and inline key-value pairs.
- `space-sm` (8px): Internal control padding and input element gaps.
- `space-md` (16px): Standard container padding, list item vertical spacing, and structural offsets.
- `space-lg` (24px): Card interior padding, panel separation, and section header margins.
- `space-xl` (40px): Major section separations and field observation groupings.

## Elevation & Depth

This system is completely flat. Elevation is communicated strictly through surface color juxtaposition, perimeter boxing, and 1px `#D3DDDE` hairlines.

- **Zero Shadows**: No dropshadows, box-shadows, ambient glows, or inner bevels exist.
- **Zero Gradients**: Every surface is a solid, untextured hex value.
- **Structural Planarity**: Depth is achieved by placing a `#ECF1F1` container directly over the `#F7F9F9` background, bound by a 1px `#D3DDDE` stroke.
- **Dark Inversion**: High-priority modules utilize `#16211F` to create immediate focal gravity against pale layouts without changing the z-index model.

## Shapes

The geometry balances surgical precision with technical durability.

- **Cards & Primary Modules**: Fixed border radius of `12px` (`0.75rem`), framed with a solid 1px `#D3DDDE` hairline.
- **Inputs & Standard Buttons**: Normalized to `6px` radius to maintain a functional instrument feel without appearing harsh or hyper-rounded.
- **Status Pills & Chips**: Fixed at `4px` or `9999px` purely for tag segmentation; decorative pill buttons are forbidden.
- **Dividers & Structural Rules**: Exactly 1px thickness without rounded caps, extending flush to adjoining container borders.

## Components

### Buttons
- **Primary**: Solid background `#0F6B5C`, text `#F7F9F9`, font `Space Grotesk` (600), radius `6px`, padding `10px 18px`. No shadow. Hover: `#0B5448`.
- **Secondary**: Solid background `#ECF1F1`, border 1px solid `#D3DDDE`, text `#16211F`, font `Space Grotesk` (600), radius `6px`.
- **Destructive**: Solid background `#F6E4E2`, text `#A8322D`, border 1px solid `#A8322D`.
- **Dark Band Action**: Background `#6FD1BD`, text `#16211F`, font `Space Grotesk` (600).

### Cards & Data Panels
- Background `#F7F9F9` (or `#ECF1F1` for recessed panels).
- Border: 1px solid `#D3DDDE`. Radius: `12px`.
- Padding: `24px` (`space-lg`).
- Header integration: Optional header row separated from card body by a full-width 1px `#D3DDDE` hairline running edge-to-edge inside the container.

### Chips & Badges
- Font: `Space Mono` regular, `11px`, all caps, `0.08em` letter spacing.
- **Standard**: Background `#ECF1F1`, text `#4A5A57`, border 1px solid `#D3DDDE`, padding `2px 8px`, radius `4px`.
- **Active / Accent**: Background `#DEEDE9`, text `#0B5448`, border 1px solid `#0F6B5C`.
- **Caution / Alert**: Background `#F6E4E2`, text `#A8322D`, border 1px solid `#A8322D`.

### Input Fields
- Background: `#F7F9F9`.
- Border: 1px solid `#D3DDDE`.
- Border Radius: `6px`.
- Padding: `10px 12px`.
- Typography: `Space Grotesk` (400) for entered values; label placed above in `Space Mono` (11px, caps, `#6E7D7A`).
- Focus state: Border switches to 1px solid `#0F6B5C`. No outer glow or halo.

### Checkboxes & Radios
- Box/Circle dimensions: `16px x 16px`.
- Inactive: Background `#F7F9F9`, border 1px solid `#D3DDDE`.
- Active: Background `#0F6B5C`, border 1px solid `#0F6B5C`, fill glyph in pure `#F7F9F9`.
- Radio: Same states, centered solid 6px dot upon activation.

### Data Tables & Specimen Lists
- Outer wrap framed by a 1px `#D3DDDE` border.
- Header row: `#ECF1F1` background, text `#6E7D7A` in `Space Mono` (11px caps), separated by a 1px `#D3DDDE` bottom stroke.
- Data rows: `#F7F9F9` alternating with subtle row hover of `#ECF1F1`.
- Row dividers: 1px solid `#D3DDDE`. Vertical hairlines between columns are required for dense readouts.

### Telemetry / Dark Bands
- Background: `#16211F`.
- Text: `#E6EDEC` (`Space Grotesk`).
- Metadata & Field Markers: `#6FD1BD` (`Space Mono`).
- Border: 1px solid `#4A5A57`. Used for high-priority operational bars and continuous parameter displays.