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
