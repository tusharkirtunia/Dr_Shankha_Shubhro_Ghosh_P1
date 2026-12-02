# Testimonials — F4.2 Persistent Cinematic Scroll Animation

## 1. Root cause
The previous observer disconnected after the first intersection and permanently kept `isVisible` true, so the entrance could not replay. Artwork motion was also based on a clipped artwork wrapper and applied several small transforms, rather than a section-progress timeline; the MRI therefore appeared effectively static.

## 2. Animation architecture
A repeatable IntersectionObserver controls editorial/card entrance. A separate passive scroll listener, throttled with requestAnimationFrame, controls four independent artwork layers: halo, artwork composition, MRI foreground, and gallery. Carousel state and navigation remain separate.

## 3. Scroll-progress implementation
Progress is derived from the Testimonials section bounds and viewport height, clamped to 0–1. It reverses naturally on upward scroll and does not alter layout or section height.

## 4. Layer movement
- Halo: approximately 40px total range.
- Artwork composition: approximately 16px total range.
- MRI: approximately 20px total range plus a subtle 1.00–1.025–1.00 scale progression.
- Gallery: approximately 12px total range.
All use GPU-friendly transforms.

## 5. Card replay trigger/reset
The observer enters at 20% visibility and resets at 5% or below, providing hysteresis so normal reading does not repeatedly restart the sequence. On re-entry, the same coordinated editorial/card transitions run again.

## 6. Three-cycle replay test
Not completed with browser evidence in this run. No visual verification claim is made.

## 7. Carousel regression
Carousel implementation was not changed. Four groups, controls, auto-advance, pause behavior, keyboard interaction, active-card state, and card geometry remain intact.

## 8. Reduced motion
Reduced-motion users bypass the observer animation and receive visible content immediately. Scroll-driven transforms are disabled through CSS and carousel functionality remains available.

## 9. Responsive results
No responsive geometry or breakpoints were modified. Browser verification across 390×844, 768×900, 820×900, 1024×900, 1536×864, and 1672×941 remains pending.

## 10. Performance
The scroll handler is passive, coalesced with requestAnimationFrame, updates CSS custom properties directly, and animates transform only. No React state is updated per scroll event.

## 11. Modified files
- `src/components/home/TestimonialsSection.tsx`
- `src/app/globals.css`
- `docs/TESTIMONIAL_STAGE_F4_2_IMPLEMENTATION_REPORT.md`

## 12. Build/test results
- `npm test`: passed, 8/8 tests.
- `npm run build`: passed successfully.

## 13. Remaining limitations
The required browser screenshots, reverse-scroll evidence, three replay cycles, measurements file, and animation video were not captured in this run because browser automation was not available during implementation.
