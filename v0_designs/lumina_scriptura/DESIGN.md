# Design System Strategy: The Sacred Living Room

## 1. Overview & Creative North Star
The creative North Star for this design system is **"The Sacred Living Room."** 

We are moving away from the "utility-first" aesthetic of traditional Bible apps—which often feel like digital spreadsheets—and toward a high-end, editorial experience that feels like a physical, illuminated manuscript sitting on a bespoke wooden lectern. 

To break the "template" look, this system utilizes **Intentional Asymmetry**. Scripture should not always be centered; use the `16 (5.5rem)` spacing token to create generous, breathable margins that allow the text to "float" like poetry. We lean into **Tonal Depth** rather than structural lines, using layered surfaces to guide the eye through prayer and study without the cognitive load of a rigid grid.

---

## 2. Colors & Surface Philosophy

The palette transitions from the deep, meditative Indigo of the night to the warm Gold of divine light.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts. 
- A scripture card (`surface_container_low`) should sit on the main `surface` background. 
- Distinguish between a commentary section and the main text by shifting from `surface_container` to `surface_container_high`.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, semi-translucent layers. 
- **Base Layer:** `surface` (#10141a)
- **Primary Content Blocks:** `surface_container` (#1c2026)
- **Elevated Interactions (Modals/Popovers):** `surface_container_highest` (#31353c)

### The "Glass & Gold" Rule
For floating action buttons or navigation bars, use **Glassmorphism**. Apply a backdrop-blur (12px–20px) to the `surface_container_low` color at 80% opacity. This ensures the rich, spiritual imagery in the background bleeds through, softening the interface. Use `secondary` (#e9c176) sparingly for "Gold" accents—only for moments of high spiritual significance (e.g., a highlighted verse or a "Word of the Day").

---

## 3. Typography: Editorial Authority

The hierarchy is a conversation between the timeless (`notoSerif`) and the functional (`inter`).

- **Scripture & Revelation (`display-lg` to `headline-sm`):** Use `notoSerif`. This is for the Word. It should feel authoritative yet graceful. Increase letter-spacing slightly (0.02em) for `display` levels to enhance the "fine-press" feel.
- **Navigation & Metadata (`title-lg` to `label-sm`):** Use `inter`. This is the "UI layer." It remains invisible, clean, and utilitarian, ensuring the user’s focus returns to the scripture.
- **The "High-Contrast" Scale:** Pair a `display-md` serif heading with a `label-md` sans-serif sub-header in `on_surface_variant` (#c6c5d4) for a sophisticated, magazine-style layout.

---

## 4. Elevation & Depth: Tonal Layering

We reject traditional drop shadows in favor of **Natural Ambient Light**.

- **The Layering Principle:** To lift a "Verse of the Day" card, place a `surface_container_highest` element over a `surface` background. The color shift provides enough contrast to signify importance without visual clutter.
- **Ambient Shadows:** For elements that truly "float" (like a prayer timer), use a shadow with a blur of `32px` at 6% opacity, tinted with `primary` (#bcc2ff). This creates a "glow" rather than a "shadow."
- **The "Ghost Border" Fallback:** If a divider is mandatory for accessibility, use `outline_variant` (#454652) at **15% opacity**. Anything more is too aggressive for this serene environment.

---

## 5. Components

### Buttons
- **Primary:** `primary` (#bcc2ff) container with `on_primary` (#152383) text. Use `xl` (1.5rem) roundedness to create a soft, pill-like shape.
- **Secondary (The Gold Standard):** `secondary_container` background with `on_secondary_container` text. Reserved for "Donate" or "Premium" features.
- **Tertiary:** No background. `primary` text. Used for "Cancel" or "Back" to keep the focus on the primary action.

### Cards & Lists
**Strict Rule:** No dividers. Separate list items using `spacing-3` (1rem) of vertical white space. 
- Use `surface_container_low` for the card background.
- Apply a `16px` (1rem) corner radius (token `lg`).
- **Nesting:** A "Note" regarding a verse should be a `surface_container_high` card nested inside a `surface_container` section.

### The "Meditation" Input Field
- **Default State:** `surface_container_highest` background with a subtle `outline_variant` (20% opacity).
- **Active/Focus State:** The border transitions to `secondary` (Gold) with a soft outer glow (4px blur). This signals that the act of writing a reflection is a "golden" moment.

### Additional Components: The "Illuminated" Verse
A special component for sharing scripture. It uses a `secondary_fixed` background with a high-quality nature image overlay at 20% opacity, featuring `display-sm` typography.

---

## 6. Do's and Don'ts

### Do
- **Do** use asymmetrical margins. A 40/60 split for text vs. imagery feels more "spiritual" than a 50/50 split.
- **Do** use "Breathing Room." If in doubt, increase the spacing token by one level (e.g., from `spacing-6` to `spacing-8`).
- **Do** use `primary_container` for subtle backgrounds of large content areas to keep the "Deep Indigo" feel.

### Don't
- **Don't** use pure black (#000000). Always use `surface` (#10141a) to maintain depth.
- **Don't** use 100% opaque borders. They break the "Sacred Living Room" flow.
- **Don't** use "Inter" for scripture. It strips the text of its historical and spiritual weight.
- **Don't** use harsh, fast transitions. All hover/active states should have a minimum `300ms` ease-in-out duration to mimic a calm, meditative pace.