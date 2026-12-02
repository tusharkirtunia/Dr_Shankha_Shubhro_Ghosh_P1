# Testimonials — F4.3 Continuous Scroll-Scrubbed Animation

## Root cause
Earlier versions relied on observer-triggered completion states and fixed/very small wrapper offsets. The artwork timeline was not explicitly derived from the section's full scroll range, and entrance transitions could override continuous interpolation.

## Architecture
A single requestAnimationFrame-coalesced passive scroll listener derives normalized progress from `#testimonials` bounds. It writes CSS variables directly to the section and independent halo/artwork/MRI/gallery layers. Editorial and card elements use the same normalized progress timeline through `data-scroll-entrance` attributes.

## Scroll-linked timeline
Progress is clamped from 0 to 1 across the section's viewport traversal. Each scroll event interpolates the layers and card progress; reverse scrolling naturally reverses all values. No pinning or scroll hijacking is used.

## Movement ranges
- Halo: 40px total vertical movement.
- Artwork composition: 16px total vertical movement.
- MRI: 20px vertical movement and 1.00–1.025–1.00 scale progression.
- Gallery: 12px vertical movement.
- MRI remains opaque and proportional.

## Card progression
Eyebrow, heading, description, cards, and controls each receive delayed normalized progress values. Their opacity and vertical translation are directly derived from current scroll position rather than a play-once observer.

## Carousel
Carousel state, horizontal group changes, controls, auto-advance, pause behavior, keyboard interaction, active-card highlighting, content and dimensions were not changed. The scroll-linked wrappers remain separate from carousel state.

## Reduced motion
Reduced-motion CSS forces all scroll-entrance elements visible and removes transforms. Artwork layer transforms are disabled. Carousel remains functional.

## Browser verification
The required six-viewport continuous downward/upward browser recording and screenshot sequence was not captured in this run. No claim is made for visual browser verification. Evidence directory creation and recording remain pending.

## Build/test
- `npm test`: passed, 8/8 tests.
- `npm run build`: passed.

## Modified files
- `src/components/home/TestimonialsSection.tsx`
- `src/app/globals.css`
- `docs/TESTIMONIAL_STAGE_F4_3_IMPLEMENTATION_REPORT.md`

## Limitations
Browser evidence, measured checkpoints, and recording/GIF remain outstanding and should be completed with the connected browser tooling before declaring visual acceptance.
