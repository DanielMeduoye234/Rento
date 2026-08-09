---
name: RENTO
description: A cinematic room-first platform for exceptional short-stay homes
colors:
  night: "#050505"
  charcoal: "#111111"
  porcelain: "#ffffff"
  mist: "#d9d9d9"
  copper: "#c7763e"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.75rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "4px"
  md: "10px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  room-control:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: RENTO

## 1. Overview

**Creative North Star: "The Private Viewing"**

RENTO feels like entering a remarkable home with an architect who knows when to speak and when to let the space take over. Photography is full-bleed, controls are spatial and concise, and motion describes a physical transition rather than decorating the page.

The system rejects generic AI landing-page grammar, neon technology aesthetics, decorative glass-card stacks, fake 3D geometry presented as a finished property, repetitive feature grids, and inflated luxury copy.

**Key Characteristics:**

- Real property photography as the primary material
- Near-black navigation surfaces with a restrained copper location cue
- Compact, legible spatial controls
- Square-to-soft corners, never inflated card radii
- One composed transition between rooms

## 2. Colors

The palette borrows from an evening property viewing: blackened architecture, clean white type, and one warm material cue.

### Primary

- **Porcelain Light** (#ffffff): Primary actions and high-priority text.
- **Architectural Copper** (#c7763e): Active room position and focus accents, used sparingly.

### Neutral

- **Night Structure** (#050505): Page background and deep overlays.
- **Charcoal Surface** (#111111): Room controls and navigation surfaces.
- **Coastal Mist** (#d9d9d9): Secondary text and inactive controls.

**The Property Leads Rule.** Interface color must never compete with the room photography.

## 3. Typography

**Display Font:** Archivo (with Arial fallback)
**Body Font:** Manrope (with Arial fallback)

**Character:** Firm architectural headings paired with calm, highly legible descriptive text.

### Hierarchy

- **Display** (700, clamp(3rem, 7vw, 5.75rem), 0.94): Hero statements only.
- **Headline** (700, clamp(2rem, 4vw, 3.75rem), 1): Section titles.
- **Title** (650, 1.25rem, 1.2): Room and property names.
- **Body** (400, 1rem, 1.65): Descriptions capped at 68ch.
- **Label** (650, 0.75rem, 0.04em): Brief control labels in sentence case.

**The Plain Language Rule.** Copy names the actual room, material, view, or action. It does not perform luxury.

## 4. Elevation

The system is flat by default. Depth comes from photography, tonal overlays, and interface placement. A tight shadow may separate floating tour controls from a bright image, but cards do not receive decorative ambient shadows.

### Shadow Vocabulary

- **Tour control** (`0 6px 8px rgba(0,0,0,0.28)`): Floating controls over photography only.

**The Structural Depth Rule.** Elevation communicates controls above the tour, never prestige.

## 5. Components

### Buttons

- **Shape:** Full pill for compact actions; 10px for full-width booking actions.
- **Primary:** Porcelain background, night text, 12px by 24px padding.
- **Hover / Focus:** Small luminance shift and a visible 2px focus outline.
- **Secondary:** Transparent dark fill with one low-contrast border.

### Chips

- **Style:** Compact room-type text with a quiet charcoal surface.
- **State:** The active room uses copper, plus text and position changes that do not rely on color alone.

### Cards / Containers

- **Corner Style:** 10px maximum for tour surfaces and listing cards.
- **Background:** Solid or near-solid charcoal; translucency only where a control must sit over a photo.
- **Shadow Strategy:** Flat except for floating tour controls.
- **Border:** One subtle full border, never a colored side stripe.
- **Internal Padding:** 16px or 24px.

### Inputs / Fields

- **Style:** Dark solid field, 10px radius, high-contrast text.
- **Focus:** 2px porcelain or copper outline.
- **Error / Disabled:** Error copy is explicit; disabled actions remain legible.

### Navigation

Navigation is compact, solid, and predictable. Active location is conveyed by wording and a copper marker, with a complete keyboard and mobile treatment.

### Room Journey

The hero uses exactly four arrival steps. The full tour exposes every room, its neighboring destinations, a current-room counter, and a real photograph beneath the navigable spatial layer.

## 6. Do's and Don'ts

### Do:

- **Do** use verified real property photography for every room.
- **Do** preserve keyboard, touch, reduced-motion, and non-WebGL navigation.
- **Do** keep body copy at or above a 4.5:1 contrast ratio.
- **Do** use four steps only for the hero arrival journey and expose all rooms in the full tour.

### Don't:

- **Don't** use generic AI landing-page grammar or repetitive feature grids.
- **Don't** use neon technology aesthetics or decorative glass-card stacks.
- **Don't** present fake 3D geometry as a finished property.
- **Don't** use inflated luxury copy that the listing cannot support.
- **Don't** use gradient text, colored side stripes, or card radii above 16px.
