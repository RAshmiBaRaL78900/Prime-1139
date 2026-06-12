# Design Research — Prime Ingredients NMN

## What We Studied
- Samsara Luxury Wellness Retreat (Aura PRO, 910 remixes) — dark editorial, cinematic full-bleed photography, near-black bg, warm cream type, serif display + grotesque body
- Heva Wellness (Aura PRO, 206 remixes) — warm off-white, editorial grid, subtle texture, large serif headlines
- Somatic Sanctuary (Aura PRO, 748 remixes) — earth tones, hand-crafted feel, generous white space
- DoNotAge.org — real NMN brand, clean + scientific, beige/cream palette, bold serif headings, social proof UGC
- Elysium Health — dark navy science-first premium supplement brand

## Key Premium Design Patterns (What's Missing From Current Site)

### Typography
- HUGE display headlines 80–120px, thin or regular weight (not bold)
- Editorial CAPS label text for section tags (10-11px, spaced 0.3em)
- Serif display font (Playfair Display, Cormorant, or Marcellus) at massive scale
- Clean grotesque body (Inter, DM Sans)
- Mix font sizes dramatically — some headlines take up 40% of viewport

### Layout
- Full-viewport sections — 100vh hero, no cramping
- Asymmetric grid — text left, product visual massive on right, or center editorial
- GENEROUS white space — 120-200px padding between sections
- Sticky navbar that transitions from transparent to filled on scroll
- Horizontal scroll or marquee for social proof
- Pinned/sticky product section with scroll-triggered side content

### Visual Identity
- Background: NOT #0d0d0d (too flat/tech). Use:
  - Deep warm black: #080705
  - Warm charcoal: #111009
  - Cream for contrast sections: #f5f0e8
- Accent gold: Keep #c9a84c but use MORE sparingly — small details only
- Text: Warm white #f5f0e8, not cold #e5e7eb
- Dividers: Thin 1px warm-tone lines

### Hero Section
- Full screen (100vh) 
- Large cinematic product shot fills right 60% of screen
- Headline is 4-5 words, massive serif, spans multiple lines
- Small editorial label above headline: "CELLULAR LONGEVITY · EST. 2024"
- Below headline: 1 sentence max, subdued
- One CTA button — outlined, not filled
- Subtle gradient overlay on image

### Sections That Convert
1. Social proof marquee (logo strip / review quotes scrolling)
2. "As featured in" row
3. 3-step how it works (numbered, editorial)
4. Ingredient deep-dive with floating molecule visual
5. Before/After feeling timeline (day 7, day 30, day 90)
6. Video testimonial section
7. Comparison table (we did this — keep)
8. Doctor/science credibility section
9. Guarantee + badge row

### Motion & Interaction
- Elements fade-up on scroll (already have this)
- Number counters animate on scroll
- Horizontal marquee for reviews or press
- Hero image subtle parallax
- Product bottle 3D-ish glow on hover

### What Makes Current Site Look "AI-Generated"
- Everything is centered and symmetrical — premium is asymmetric
- Gold color used everywhere — should be accent only
- Cards look like generic UI components
- Hero is too busy with too much text
- Section backgrounds are all the same dark color — need contrast breaks
- Typography lacks dramatic scale contrast
- No photography feel — need lifestyle imagery placeholders
- Buttons are all filled — premium uses outlined/ghost CTAs more

## New Design System

```
Colors:
  bg-primary:    #07060a  (deep warm near-black, slightly purple-tinted luxury)
  bg-secondary:  #0f0e12  (cards, elevated surfaces)
  bg-cream:      #f2ede3  (contrast sections, breaks monotony)
  text-primary:  #f0ebe0  (warm white)
  text-muted:    #8a8478  (labels, captions)
  gold:          #b8954a  (accent ONLY — sparingly)
  gold-light:    #d4aa5a  (hover states)
  border:        rgba(240,235,224,0.08)

Typography:
  display: 'Playfair Display', serif  (headlines)
  body:    'DM Sans', sans-serif      (everything else)
  
  Hero headline:  96-120px, weight 400 (not bold!)
  Section heads:  56-72px, weight 400
  Label caps:     11px, weight 500, letter-spacing 0.25em
  Body:           17px, line-height 1.75
  
Spacing:
  Section padding: 140px 0
  Container max-width: 1200px
  Asymmetric margins used throughout
```
