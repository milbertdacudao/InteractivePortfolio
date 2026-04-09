# Interactive Portfolio — Project Guidelines

## Project Overview
A personal interactive portfolio website built to showcase work with a distinctive, high-end aesthetic. Every design decision must be intentional, bold, and memorable — never generic.

## Tech Stack
- **Framework:** Next.js (App Router, Server Components by default)
- **Styling:** Tailwind CSS (check `package.json` for v3 vs v4 — never mix syntax)
- **Animation:** Framer Motion for UI interactions; GSAP/Three.js only for isolated full-page scroll sequences or canvas backgrounds (never mix with Framer in the same component tree)
- **Icons:** `@phosphor-icons/react` or `@radix-ui/react-icons` — standardize `strokeWidth` globally
- **State:** Local `useState`/`useReducer` for isolated UI; global state only to avoid deep prop-drilling

## Design Baseline
These values drive all design decisions (adapt dynamically per user request):
- `DESIGN_VARIANCE: 8` — asymmetric layouts, masonry, CSS Grid with fractional units, generous negative space
- `MOTION_INTENSITY: 6` — fluid CSS transitions, `animation-delay` cascades, spring physics on interactive elements
- `VISUAL_DENSITY: 4` — balanced spacing, standard web app density

## Architecture Rules

### Component Isolation
- Interactive components using state/animations MUST be extracted as `'use client'` leaf components
- Server Components render static layouts only
- CPU-heavy perpetual animations must be memoized (`React.memo`) and isolated in their own Client Components

### Dependency Verification
Before importing ANY third-party library, check `package.json`. If missing, output the install command first. Never assume a library exists.

### Tailwind Config
- **v4:** Do NOT use `tailwindcss` plugin in `postcss.config.js` — use `@tailwindcss/postcss` or the Vite plugin
- **Responsiveness:** Standardize breakpoints (`sm`, `md`, `lg`, `xl`), contain layouts with `max-w-[1400px] mx-auto` or `max-w-7xl`
- **Viewport:** NEVER use `h-screen` — always `min-h-[100dvh]`
- **Grid over Flex-Math:** Use CSS Grid (`grid grid-cols-1 md:grid-cols-3 gap-6`) instead of `w-[calc(...)]`

## Typography
- **Display/Headlines:** `text-4xl md:text-6xl tracking-tighter leading-none`
- **Body:** `text-base text-gray-600 leading-relaxed max-w-[65ch]`
- **Banned fonts:** Inter, Roboto, Arial, system fonts, Space Grotesk
- **Preferred:** `Geist`, `Outfit`, `Cabinet Grotesk`, `Satoshi` — pair a distinctive display font with a refined body font
- **Serif:** Only for creative/editorial contexts, NEVER on dashboards

## Color Rules
- Max 1 accent color, saturation < 80%
- **Banned:** Purple/blue AI gradients, neon glows, `#000000` pure black
- Use neutral bases (Zinc/Slate) with high-contrast singular accents (Emerald, Electric Blue, Deep Rose)
- Tint shadows to background hue. Use CSS variables for palette consistency
- Stick to one palette — never fluctuate between warm and cool grays

## Layout Rules
- **Banned:** Centered Hero/H1 sections — use split screen, left-aligned content, or asymmetric whitespace
- **Banned:** 3-column equal card rows — use 2-column zig-zag, asymmetric grid, or horizontal scroll
- **Mobile:** Asymmetric layouts above `md:` MUST collapse to single-column (`w-full`, `px-4`, `py-8`) below 768px
- Use cards ONLY when elevation communicates hierarchy

## Motion & Animation
- Spring physics default: `type: "spring", stiffness: 100, damping: 20` — no linear easing
- Use `layout` and `layoutId` for smooth re-ordering and shared element transitions
- Stagger reveals with `staggerChildren` or `animation-delay: calc(var(--index) * 100ms)`
- `staggerChildren` parent and children MUST be in the same Client Component tree
- Magnetic hover / continuous animations: use `useMotionValue` and `useTransform` — NEVER `useState`
- All `useEffect` animations must have strict cleanup functions

## Performance
- Grain/noise filters: only on `fixed inset-0 z-50 pointer-events-none` pseudo-elements, never on scrolling containers
- Animate exclusively via `transform` and `opacity` — never `top`, `left`, `width`, `height`
- Z-index only for systemic layers (sticky nav, modals, overlays)
- Wrap dynamic lists in `<AnimatePresence>`

## Interactive States (Mandatory)
Every component must implement:
- **Loading:** Skeleton loaders matching layout dimensions (no generic spinners)
- **Empty:** Composed empty states showing how to populate
- **Error:** Clear, inline error reporting
- **Tactile feedback:** On `:active`, use `-translate-y-[1px]` or `scale-[0.98]`

## Content Rules (Anti-Slop)
- NO emojis in code, markup, or text
- NO generic names ("John Doe"), fake round numbers ("99.99%"), or startup slop names ("Acme", "Nexus")
- NO filler copywriting ("Elevate", "Seamless", "Unleash", "Next-Gen") — use concrete verbs
- NO broken Unsplash links — use `https://picsum.photos/seed/{random_string}/800/600` or SVG placeholders
- If using `shadcn/ui`, MUST customize radii, colors, and shadows — never default state

## Visual Effects Toolkit
Apply these where contextually appropriate:
- **Liquid Glass:** `backdrop-blur` + `border-white/10` + `shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]`
- **Spotlight borders, parallax tilt cards, mesh gradient backgrounds**
- **Staggered orchestration, kinetic marquees, text scramble effects**
- **Scroll-triggered reveals** (use Framer Motion hooks, NEVER `window.addEventListener('scroll')`)

## Pre-Flight Checklist
Before finalizing any component:
- [ ] Mobile layout collapse guaranteed for high-variance designs
- [ ] Full-height sections use `min-h-[100dvh]` not `h-screen`
- [ ] `useEffect` animations have cleanup functions
- [ ] Empty, loading, and error states provided
- [ ] Cards omitted where spacing alone suffices
- [ ] Perpetual animations isolated in own Client Components
- [ ] No banned patterns (AI purple, Inter font, centered hero, 3-col cards, emojis)
