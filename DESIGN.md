# DESIGN.md · OPAL Scales

Direction: precision-hardware, industrial calm. Confident blue surfaces, clean white cards, one sharp red accent for action. Think instrument panel, not storefront.

## Palette
| Token | Hex | Use |
|---|---|---|
| royal-800 | #0B2A7A | Dominant brand colour: header, hero, footer, headings on light |
| royal-900 | #071C52 | Deep backgrounds, hover on dark |
| royal-100 | #D9E2F6 | Soft tints, borders on blue |
| opal-red | #E3141B | CTA buttons only (Get a Quote, WhatsApp, Call) |
| opal-red-dark | #B80F15 | CTA hover |
| opal-yellow | #FFD400 | Badges only (trust markers, "Govt. approved") |
| opal-gold | #C9A227 | Hairline accents, sparingly |
| opal-mist | #F4F6FA | Page background |
| opal-ink | #0E1726 | Body text |
| opal-muted | #5B6779 | Secondary text (AA on white and mist) |

Rules: red is never used for decoration. Yellow and gold appear only as badges or hairlines. Text on royal-800 must be white or opal-yellow.

## Type
- Display: Sora 600–800 (headings, numbers, trust figures)
- Body and UI: Inter 400–600
- Scale: 14 / 16 / 18 / 20 / 24 / 32 / 40 / 56 px. Headings use tight tracking (-0.02em). Body line-height 1.6.

## Layout
- Container: max 1200px, 16px gutter on mobile, 24px on tablet, 32px on desktop.
- Section rhythm: 80px vertical on desktop, 56px on mobile.
- One idea per section. Equal card heights in grids.
- Corners: 12px cards, 10px buttons, 999px pills for badges.

## Components
- **Buttons**: 44px minimum height. Primary = opal-red fill, white text. Secondary = white fill with royal border on light, or outlined white on dark.
- **Cards**: white, 1px line border, `shadow-card`. Hover lifts 4px with `shadow-lift` (motion only if reduced-motion is off).
- **Navbar**: royal-800, sticky, sheet menu under 1024px. Active link shows a yellow underline.
- **Trust strip**: four figures on a white band with yellow badges.
- **Focus**: 3px outline in opal-yellow with 2px offset. Never removed.

## Motion
- Entrances: 12px rise, 500ms, ease-out. Once per section.
- Hover: 200ms transform and shadow only.
- `prefers-reduced-motion`: all motion off. 3D hero shows the static fallback.

## Accessibility
- All text pairs meet WCAG AA (4.5:1 body, 3:1 large).
- Tap targets 44 × 44px minimum.
- No horizontal scroll at 360px.

## Imagery
- Product photos are placeholders until the client supplies real photos. Each sits in `/public/images/products/`. A neutral placeholder panel shows if a file is missing.

## Revision 2: cinematic home
Diagnosis of the earlier home page: flat blue fields with no depth, the same card treatment on every section, a 3D hero that read as a toy, and a nav that never changed. Decisions:

- **Hero**: full-bleed scroll-scrubbed frame sequence (GSAP ScrollTrigger, pinned 250vh stage). Desktop copy sits in a left column, mobile copy in the bottom 40% over a gradient scrim. Headline visible on load (not hidden until scroll, so it paints for LCP). Trust chips slide in over the final 30% of scroll as the display lights up.
- **Nav**: transparent over the hero on `/`, a blurred glass bar after 24px of scroll. Logo reduced to the mark and wordmark (the letter-spaced sub-label is gone).
- **Dark sections**: royal-900 with a film-grain overlay (inline SVG noise) and 1px white/10 hairlines. No flat empty blue fields.
- **Type**: display headings at 60–84px with -0.035em tracking. Eyebrows are sentence-case yellow labels rather than spaced caps.
- **Product grid**: bento. Large tiles for Concrete Weighbridges and Platform Scales, then the four families.
- **Stats**: 31 years and 1-year warranty count up on scroll. ISO and Govt. approved are shown as text, not numbers.
- **Motion**: every scroll and reveal effect is disabled under prefers-reduced-motion. Reduced motion, Save-Data and 2g connections get the poster image.
- **Frames**: the source sets are 96 JPEG frames each (desktop 1280×720, mobile 1080×1920), in `public/hero/`. WebP was not possible without an encoder on this machine.

## Revision 3: legibility and polish
- **Headings on dark surfaces**: headings read their colour from `--heading` (default royal blue). Any dark section must carry the `on-dark` class, which sets it to white. A global heading colour previously overrode white text on dark sections and made headings invisible (Home bento, About hero).
- **One authored motion moment**: the hero. Headline lines rise out of masks on load (CSS, no JS), the rest fades up in sequence, then the frames scrub with scroll. Everything else is quiet feedback: bento cursor-light, nudging arrows, a count-up. No identical fade-and-rise on every section.
- **Hover**: tiles and rows stay still; a child (arrow, image, light) carries the motion, so the pointer target never moves.
- **No kickers on Home**: section headings carry themselves. Industries and "Why OPAL" are hairline lists, not repeated icon cards.
- **Browser surfaces themed**: selection (yellow on royal), thin scrollbar, red caret.
- **Easing**: exponential ease-out only. No bounce.

## Revision 4: mobile
- **Nav sheet**: lives outside `<header>`. A `backdrop-filter` on an ancestor becomes the containing block for `position: fixed` children, which collapsed the sheet to the header's height. Never nest fixed overlays inside a blurred bar. The header turns solid while the sheet is open.
- **Mobile hero**: frames fit to width and pin to the top, so the whole scale stays above the copy. Desktop keeps the full-bleed crop. Buttons share one row and the trust chips are compact so the copy block stays short.
