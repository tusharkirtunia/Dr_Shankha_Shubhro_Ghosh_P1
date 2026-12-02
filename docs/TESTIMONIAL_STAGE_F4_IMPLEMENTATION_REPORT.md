# Testimonials — Stage F4 Motion Refinement

## 1. Existing animation architecture
`TestimonialsSection` uses one native `IntersectionObserver` on `#testimonials`, with a 15% threshold and disconnect-on-first-entry behavior. Editorial content, cards, MRI and gallery use conditional opacity/translate transitions. Cards also retain the existing `testimonialWave` keyframe; carousel movement remains state-driven through `position` and is unchanged. The halo is a separate stationary SVG layer.

## 2. Changes made
- Preserved the existing once-only observer and carousel behavior.
- Replaced the previous MRI floating/parallax treatment with a dedicated halo-only parallax layer.
- Added a bounded requestAnimationFrame-throttled scroll response using `transform` only; the halo moves by at most approximately 20px while the MRI remains anchored.
- Removed the continuous MRI float, scale change, and foreground parallax so the transparent MRI remains visually stable.
- Kept the gallery independent and retained its existing rise/fade entrance.

## 3. Entrance sequence and timings
Existing accepted timings remain: eyebrow 450ms; heading 550ms with 100ms delay; description 450ms with 200ms delay; cards 500ms with 120ms stagger; MRI 850ms with 300ms delay; gallery 550ms with 500ms delay. The observer remains single-play and the undefined-observer fallback remains visible.

## 4. MRI foreground protection
The sagittal MRI remains in its existing size and position. Its entrance wrapper is separate from the halo wrapper, and it has no continuous float, rotation, fade, or noticeable scale animation.

## 5. Background parallax
Implemented with a lightweight passive scroll listener and `requestAnimationFrame`. The bounded response is approximately ±20px on the halo only, based on the artwork region's viewport-relative center, and uses `translate3d`; no layout properties or React state updates occur per scroll event.

## 6. Gallery entrance
The existing gallery tray remains independently positioned and uses its accepted opacity/rise transition. Thumbnail order, sources, dimensions, glass styling and accent lines are unchanged.

## 7. Reduced motion
Reduced-motion users receive immediate section visibility, no MRI float, no parallax, and existing global transition/animation reduction. Carousel functionality remains available.

## 8. Carousel regression results
No carousel groups, content, active-card logic, navigation, auto-advance, pause behavior, or card dimensions were modified. The new artwork wrappers are outside the editorial carousel.

## 9. Responsive verification
The implementation uses only transforms and preserves existing responsive geometry. Target viewports: 390×844, 768×900, 820×900, 1024×900, 1536×864, and 1672×941. Browser screenshot capture was not available in this run; visual verification should be performed with the existing F3.1 viewport harness.

## 10. Exact modified files
- `src/components/home/TestimonialsSection.tsx`
- `src/app/globals.css`
- `docs/TESTIMONIAL_STAGE_F4_IMPLEMENTATION_REPORT.md`

## 11. Build and test results
Pending final execution of `npm test` and `npm run build`.

## 12. Remaining limitations
No video evidence was captured. Existing F3/F3.1 evidence remains the layout baseline; F4 evidence should be captured with the project's available browser tooling when available.
