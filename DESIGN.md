# Design System Document

## 1. Overview & Creative North Star
**Creative North Star: The Monolithic Gallery**

This design system is engineered to function not as a website, but as a high-end architectural monograph. It adopts a philosophy of "Structural Silence," where the UI recedes entirely to allow the architectural photography to communicate form, scale, and light. 

Unlike standard web layouts that rely on symmetrical containers and heavy borders, this system utilizes **intentional asymmetry** and **expansive whitespace** to create a sense of physical space. By using radical "0px" roundedness and a monochrome palette, we evoke the brutalist honesty of raw concrete and the precision of a blueprint. The digital experience should feel like walking through an empty, sun-lit gallery: quiet, authoritative, and meticulously curated.

---

## 2. Colors
The palette is a disciplined study in grayscale, designed to provide maximum contrast for full-color photography.

### Palette Strategy
- **Primary & Neutrals:** We rely on `primary` (#000000) for all semantic content and `surface` (#f9f9f9) for the environment. The focus is on the interplay between deep blacks and high-key whites.
- **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning or containment. Boundaries between content blocks must be established through shifts in tonal value (e.g., transitioning from `surface` to `surface-container-low`) or through the sheer use of whitespace.
- **Surface Hierarchy & Nesting:** Depth is achieved by "stacking" paper-like layers. Place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` (#f3f3f4) background to create a subtle, tactile lift.
- **The "Glass & Gradient" Rule:** For persistent floating elements (like a sticky navigation bar during scroll), use a semi-transparent `surface` color with a `backdrop-blur`. This ensures the architectural imagery "bleeds" through the UI, maintaining the connection between the viewer and the work.
- **Signature Textures:** Avoid flat grey buttons. Use a subtle gradient from `primary` (#000000) to `primary-container` (#3b3b3b) on hover to provide a metallic, high-end finish.

---

## 3. Typography
Typography is treated as a structural element. Using **Inter**, we leverage weight and casing to establish a rigid hierarchy.

- **Display & Headlines (`display-lg` to `headline-sm`):** Must be set in **ALL CAPS** with a slight letter-spacing increase (+0.05em). This mimics the "BIG" architectural branding and conveys an immovable, monumental presence.
- **Titles (`title-lg` to `title-sm`):** Used for project names. These should be high-contrast (Black `on-surface`) and left-aligned to anchor the asymmetrical imagery.
- **Body (`body-lg` to `body-sm`):** Reserved for architectural descriptions. Use `on-surface-variant` (#474747) to soften the reading experience and differentiate narrative text from structural labels.
- **Labels (`label-md` to `label-sm`):** All-caps, small-scale text for metadata (e.g., LOCATION, YEAR). These function as the "annotations" on a technical drawing.

---

## 4. Elevation & Depth
In this system, "Elevation" is a measure of light and tone, not drop shadows.

- **The Layering Principle:** Treat the screen as a series of stacked sheets. A project card does not "float" with a shadow; it sits on a slightly darker `surface-container` to define its edge.
- **Ambient Shadows:** Shadows are a last resort. If a floating menu requires separation, use an "Ambient Shadow": Blur 40px, Spread 0, Opacity 4% using the `on-surface` color. It should feel like a soft glow of natural light, not a digital effect.
- **The "Ghost Border" Fallback:** If a UI element (like a search input) risks disappearing, use a "Ghost Border": `outline-variant` (#c6c6c6) at 20% opacity. 
- **0px Radius:** All elements—buttons, cards, and images—must maintain a `0px` border radius. Sharp corners reflect the precision of architectural angles.

---

## 5. Components

### Navigation Bar
- **Style:** Clean, high-set, and right-aligned or centered. 
- **Typography:** `label-md`, All Caps.
- **Interaction:** On hover, a 1px `primary` underline appears, or the opacity shifts from 60% to 100%. No backgrounds.

### Image Cards (The Portfolio Grid)
- **Structure:** Large-scale imagery paired with `title-sm` text.
- **Alignment:** Text must be left-aligned, positioned either directly below or to the immediate left of the image to create asymmetrical tension.
- **Hover:** A subtle scale-up of the image (1.02x) or a transition to a slightly higher `surface-dim` overlay.

### Buttons
- **Primary:** Solid `primary` (#000000) background, `on-primary` (#e2e2e2) text. All caps. 0px radius.
- **Secondary:** `ghost` style. `outline-variant` at 20% opacity with `primary` text.
- **Tertiary:** Text-only with an arrow glyph (→).

### Input Fields
- **Style:** Underline only. No enclosing boxes.
- **States:** Focus state shifts the underline color from `outline-variant` to `primary` (#000000).

### Architecture-Specific Components
- **Project Metadata List:** A vertical list of project specs (Location, Size, Status) using `label-sm` in `primary-fixed-dim` (#474747). No dividers; use 16px vertical spacing.
- **Image Comparison Slider:** A minimalist tool to show "Before/After" or "Sketch/Built" with a single 1px vertical `primary` line as the handle.

---

## 6. Do's and Don'ts

### Do:
- **Embrace the Asymmetrical Grid:** Allow images to break the 12-column grid. Let a landscape photo span 8 columns while the description occupies the remaining 4 with significant padding.
- **Prioritize "Breath":** If a section feels crowded, double the whitespace. The space between projects is as important as the projects themselves.
- **Use High-Contrast Typography:** Pair a massive `display-lg` project number with a tiny `body-sm` description.

### Don't:
- **Never use Rounded Corners:** Even a 2px radius destroys the architectural "built" aesthetic. Keep it at 0px.
- **Avoid Dividers:** Do not use horizontal lines to separate list items. Use 24px or 32px of vertical space instead.
- **No Heavy Shadows:** Avoid "Material Design" style floating cards. If it doesn't look like a physical sheet of paper, it's too heavy.
- **No Vibrant Colors:** The only colors permitted are those found within the project photography. The UI must remain strictly monochrome.