# Prime Ingredients NMN — Design System

## Inspiration
Aura.build: editorial, dark, minimal, precise. No fluff. High contrast, tight type, considered whitespace.

## Color Palette

```css
--bg-base: #0d0d0d;           /* near-black background */
--bg-surface: #141414;        /* elevated sections */
--bg-card: #1a1a1a;           /* card backgrounds */
--bg-card-hover: #1f1f1f;
--border: #2a2a2a;            /* subtle borders */
--border-accent: #c9a84c40;   /* gold-tinted border */

--text-primary: #f5f5f5;
--text-secondary: #a3a3a3;
--text-muted: #525252;

--accent: #c9a84c;            /* gold — trust, premium, warmth */
--accent-dark: #b8973e;
--accent-glow: #c9a84c20;

--success: #4ade80;
--destructive: #ef4444;
```

## Typography

- **Display**: `Cormorant Garamond` — editorial, elegant, feminine authority
- **Body**: `Inter` — clean, readable, modern
- Google Fonts: `Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600`

### Scale
- Hero: `clamp(3.5rem, 8vw, 7rem)` / Cormorant / weight 600
- H2: `clamp(2rem, 4vw, 3.5rem)` / Cormorant
- H3: `1.25rem` / Inter / weight 600
- Body: `1rem` / Inter / weight 400 / line-height 1.7
- Small: `0.875rem` / Inter
- Caption: `0.75rem` / Inter / tracking 0.1em uppercase

## Layout

- Max content width: `1200px`, centered
- Section padding: `py-24 md:py-32`
- Gutter: `px-6 md:px-12`
- Grid: 12-column, with asymmetric hero splits (60/40, 40/60)
- No predictable card grids — editorial rows, feature lists, masonry for reviews

## Backgrounds & Texture

- Gradient mesh behind hero: radial gold bloom bottom-left
- Noise texture overlay (svg filter) on hero section
- Section dividers: 1px border `#2a2a2a`
- Stats/callout sections: slightly lighter `#141414` bg
- Glassmorphism on sticky nav: `backdrop-blur-md bg-black/60 border-b border-[#2a2a2a]`

## Motion (Framer Motion)

- Hero: staggered fade-up (title → subtitle → CTA → trust badges), 0.1s stagger
- Section reveal: `whileInView` fade-up with `y: 20` offset, `once: true`
- Stat counters: count-up animation on viewport entry
- Chat panel: slide-up from bottom-right
- CTA button: subtle scale on hover `scale: 1.02`

## Components

### Buttons
- Primary: `bg-[#c9a84c] text-black font-semibold px-8 py-4 hover:bg-[#b8973e] transition-all`
- Ghost: `border border-[#2a2a2a] text-[#f5f5f5] px-8 py-4 hover:border-[#c9a84c]`
- Icon button: `p-3 rounded-full bg-[#1a1a1a] border border-[#2a2a2a]`

### Cards
- `bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6`
- Hover: `border-[#c9a84c40]`

### Badges / Pills
- `bg-[#1a1a1a] border border-[#2a2a2a] text-[#a3a3a3] text-xs px-3 py-1 rounded-full`
- Accent: `bg-[#c9a84c10] border-[#c9a84c40] text-[#c9a84c]`

### Stars
- Gold `★` glyphs, `text-[#c9a84c]`

### Dividers
- `border-t border-[#2a2a2a]`

## Anti-patterns to Avoid
- No purple gradients
- No white backgrounds with rounded card grids
- No Inter for headlines
- No cookie-cutter hero center-aligned with button below
- No busy animations — one orchestrated load, subtle scroll triggers
