# Design System Document: The Sovereign Intelligence Framework

## 1. Overview & Creative North Star
**Creative North Star: "The Obsidian Lexicon"**
In the world of high-stakes legal intelligence, clarity is not just a preference—it is a requirement. This design system departs from traditional "flat" enterprise software by adopting an editorial-first approach. We treat the interface as a digital vault: deep, layered, and authoritative. 

By leveraging intentional asymmetry and high-contrast typography scales, we move away from the "template" look. The system utilizes overlapping elements and "The Obsidian Lexicon" philosophy to ensure that data doesn't just sit on a screen; it resides within a physical, light-emitting space. We prioritize "breathing room" (generous white space) to allow complex legal data to remain digestible and premium.

---

## 2. Colors: Tonal Depth & Luminous Accents
Our palette is rooted in the "Deep Navy" spectrum, using neon accents to guide the eye toward critical intelligence.

### The Palette
- **Core Background:** `#0f131f` (Surface Dim)
- **Primary Accent:** `#31e368` (Neon Emerald) – Used for status indicators and high-priority actions.
- **Secondary Neutral:** `#bdc5e9` – Softened blue-grey for secondary metadata.
- **Tonal Tiers:** From `surface_container_lowest` (#0a0e1a) to `surface_container_highest` (#313442).

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Traditional borders create visual noise that degrades the premium feel. Boundaries must be defined solely through background color shifts or tonal transitions. To separate a navigation bar from a main view, use a transition from `surface_container_lowest` to `surface`.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **The Base:** Use `surface` for the primary application background.
- **The Vessel:** Place `surface_container_low` for major content sections.
- **The Intel:** Use `surface_container_high` for interactive elements or cards.
- **Glass & Gradient Rule:** For floating modals or "Intelligence Overlays," use semi-transparent `surface_variant` colors with a `backdrop-blur` of 20px to 40px.

---

## 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with readability.

- **Display & Headlines (Manrope):** A geometric sans-serif that feels engineered and modern. Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero metrics to establish an authoritative voice.
- **Title & Body (Inter):** The workhorse of the system. Inter provides exceptional legibility for dense legal text. 
- **Hierarchy as Signal:** Use `label-md` in all-caps with 0.05em tracking for metadata to create an "archival" feel, contrasting against the large, bold headlines.

---

## 4. Elevation & Depth: Tonal Layering
In this design system, depth is a function of light and opacity, not structural lines.

- **The Layering Principle:** Achieve lift by stacking tiers. An inner search bar should use `surface_container_highest` against a `surface_container_low` dashboard background.
- **Ambient Shadows:** Shadows are rarely used, but when necessary for "floating" action buttons, use a 40px blur with 8% opacity. The shadow color must be a tinted navy (`#000511`) rather than pure black to maintain the "Deep Navy" atmosphere.
- **The "Ghost Border" Fallback:** If accessibility requires a container edge, use the `outline_variant` token at 15% opacity. It should feel like a suggestion of an edge, not a hard stop.
- **Frosted Glass:** Apply `backdrop-filter: blur(12px)` to any element utilizing the `surface_variant` token to create the "Intelligence Vault" aesthetic.

---

## 5. Components: The Intelligence Suite

### Buttons
- **Primary:** Gradient fill (from `primary` to `on_primary_container`) with a subtle 3D inner-glow effect. No border.
- **Secondary:** Transparent background with a "Ghost Border" (`outline_variant` at 20%).
- **Tertiary:** Pure text using `primary` color, reserved for low-emphasis utility actions.

### 3D-Styled Progress Bars
Legal workflows are journeys. Progress bars should not be flat.
- **Track:** `surface_container_highest` with a subtle inner shadow.
- **Indicator:** A linear gradient of `primary` to `primary_fixed`, featuring a "light-streak" highlight to give a rounded, glass-tube appearance.

### Pill Status Indicators
- Use the `full` roundedness scale (`9999px`). 
- **Active/Safe:** Neon Emerald (#31e368) text on a 10% opacity Emerald background.
- **Warning:** `error` token text on a 10% opacity error background.

### Cards & Lists
- **Forbid Dividers:** Use `1.5rem` (md) or `2rem` (lg) vertical spacing to separate list items.
- **The Glass Card:** Use `surface_container_low` with a 60% opacity and a `backdrop-filter`. This ensures the deep navy gradients of the background bleed through the UI, creating cohesion.

### Input Fields
- Avoid "Box" inputs. Use a "Bottom-Line Only" approach or a subtle `surface_container_highest` fill with no border. The focus state is a 2px Neon Emerald glow on the bottom edge only.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use generous margins. Legal data needs "air" to be analyzed effectively.
- **Do** use Neon Emerald sparingly. It is a laser-pointer, not a paint brush.
- **Do** overlap elements (e.g., a glass card partially overlapping a headline) to create a custom, high-end editorial feel.

### Don’t:
- **Don't** use 100% opaque borders. This immediately destroys the premium "Glassmorphism" effect.
- **Don't** use pure white (#FFFFFF) for text. Use `on_surface` or `on_surface_variant` to prevent eye strain in dark mode.
- **Don't** use standard "drop shadows." If it doesn't look like ambient light hitting frosted glass, it doesn't belong in this design system.