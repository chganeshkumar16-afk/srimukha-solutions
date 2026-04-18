# Design Brief — Srimukha Solutions

**Purpose & Emotional State:** Premium web design agency platform. Users experience confidence, aspiration, and clarity about high-end digital services.

**Tone & Aesthetic:** Luxury minimalism with surgical precision. Deep Navy dominance with Electric Cyan as a rare, deliberate accent. Glassmorphic surfaces layered for depth. Smooth entrance animations tell a story of craftsmanship.

**Visual Differentiation:** Glassmorphism + Electric Cyan on Deep Navy is uncommon, signals premium design craft and technical sophistication.

## Color Palette (OKLCH)

| Token | Light | Dark | Semantic |
|-------|-------|------|----------|
| **Primary (Deep Navy)** | 0.20 0 270 | 0.20 0 270 | Dominant backgrounds, hero sections |
| **Secondary (Slate Grey)** | 0.35 0 270 | 0.35 0 270 | Layered surfaces, dividers |
| **Accent (Electric Cyan)** | 0.60 0.20 200 | 0.65 0.22 200 | CTAs, highlights, interactive states |
| **Background (Light/Dark)** | 0.98 0 0 / 0.12 0 270 | Neutral surfaces, contrast pairs |
| **Foreground** | 0.12 0 270 / 0.95 0 0 | Text on all backgrounds |
| **Muted (Slate)** | 0.92 0 0 / 0.28 0 270 | Secondary text, disabled states |
| **Border** | 0.88 0 0 / 0.24 0 270 | Subtle dividers, card edges |

## Typography

| Layer | Font | Weight | Scale | Usage |
|-------|------|--------|-------|-------|
| **Display** | DM Sans | 700–900 | 3.5rem–5rem | Hero headline "Digital Solutions for Global Ambitions" |
| **Body** | DM Sans | 400–600 | 1rem–1.25rem | Section copy, card text, forms |
| **Mono** | Geist Mono | 400–500 | 0.875rem | Code snippets, technical detail, timestamps |

## Structural Zones

| Zone | Background | Border | Elevation | Treatment |
|------|------------|--------|-----------|-----------|
| **Header (Sticky)** | `glass` (glassmorphic, `backdrop-blur-lg`) | `border-white/20 dark:border-white/10` | High | Floats above content with subtle shadow |
| **Hero Section** | `bg-primary dark:bg-primary` | None | — | Full bleed, centered content, fade-in animation |
| **Portfolio Cards** | `bg-card` | `border-border` | Medium | `rounded-sm` (6px), `shadow-glass` on hover |
| **Solution Path** | `bg-background/50` | Alternating `bg-secondary/10` sections | Low | Vertical layout, step numbering |
| **Testimonials** | `glass-muted` | Subtle | Medium | Carousel, Electric Cyan accents on quotes |
| **Footer** | `bg-primary` | `border-t border-border` | Low | Left-aligned, muted text |

## Spacing & Rhythm

- **Base unit:** 0.5rem (8px scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px)
- **Density:** Generous padding in cards (24px), tighter in forms (16px)
- **Grid:** 12-column layout, mobile-first (`sm:`, `md:`, `lg:` breakpoints)

## Component Patterns

| Component | State | Treatment |
|-----------|-------|-----------|
| **Buttons (CTA)** | Default | `bg-accent text-primary`, rounded-sm, `transition-smooth` |
| **Buttons (CTA)** | Hover | `opacity-90`, slight scale lift |
| **Buttons (Secondary)** | Default | `border-2 border-accent text-accent` |
| **Form Inputs** | Focus | `border-accent ring-1 ring-accent/50` |
| **Portfolio Grid** | Hover | Card scales 1.02, image brightens, overlay appears |
| **Testimonial Carousel** | Active | Electric Cyan quote accent, smooth fade transition |
| **Admin Panel** | Read-only | Darker muted backgrounds, `opacity-75` |

## Motion & Animation

- **Entrance:** Fade + slide-up (600ms easing) on hero, portfolio cards, testimonials
- **Hover:** Smooth scale (1.02) and opacity (0.9) on interactive elements
- **Carousel:** Smooth fade transitions between slides (400ms)
- **Floating detail:** Subtle float animation (3s loop) on decorative elements
- **Stagger:** 100ms delay between card entrances in portfolio grid

## Constraints & Guardrails

- No rainbow palettes — Navy + Cyan only, white accents
- Glassmorphism only on header and testimonial cards; avoid overuse
- Electric Cyan reserved for CTAs and active states — never on backgrounds
- All text remains high-contrast (AA+ WCAG) in both modes
- Animations are subtle, not bouncy — easing function: `cubic-bezier(0.4, 0, 0.2, 1)`
- Responsive breakpoints: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`

## Signature Detail

Glassmorphic sticky header with Electric Cyan underline accent that brightens on scroll. Hero headline fades in with a subtle text-glow effect on "Digital Solutions" phrase. Portfolio cards reveal a Cyan accent border on hover. This combination creates a premium, recognizable visual identity.
