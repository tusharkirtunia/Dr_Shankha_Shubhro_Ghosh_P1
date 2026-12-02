# Testimonials — Stage F5 Living Diagnostic Atmosphere

## Previous shortcomings
The F4-family effect used small layer translations and observer-driven reveal state, which made the atmosphere read as static in the browser. The MRI was also included in the scroll layer stack, reducing the intended stable-foreground/depth contrast.

## New concept
F5 uses a broad diagnostic light field over the existing halo. The existing halo remains the scroll-progress layer, while a large soft overlapping radial field responds to the same progress and to pointer position. This creates a moving ambient environment behind a stable MRI rather than animating the MRI as a floating object.

## Implementation
- Existing section-progress rAF loop remains the single scroll clock.
- Halo movement is continuous and bounded through CSS variables.
- New `::after` atmospheric field uses independent radial gradients and `translate3d` movement.
- Pointer movement writes CSS variables directly; touch pointers are ignored.
- MRI remains in its accepted wrapper and does not receive pointer movement.
- Existing card scroll-linked entrance and replayable hysteresis observer remain separate from carousel state.

## Reduced motion
Reduced-motion CSS disables halo transforms and forces entrance content visible. Pointer response is effectively removed because the atmosphere transform is disabled. Carousel behavior remains unchanged.

## Scope
Modified files:
- `src/components/home/TestimonialsSection.tsx`
- `src/app/globals.css`
- `docs/TESTIMONIAL_STAGE_F5_IMPLEMENTATION_REPORT.md`

## Verification
`npm test` and `npm run build` were run after implementation. Browser screenshot/video verification and six-viewport measurements were not completed in this run; no visual acceptance claim is made. Evidence paths remain pending under `docs/design-references/viewport-verification/stage-F5/`.

## Limitations
The browser evidence requirement remains outstanding. The implementation uses the existing native rAF fallback rather than CSS scroll-driven animation APIs to maintain compatibility with the current project and target browsers.
