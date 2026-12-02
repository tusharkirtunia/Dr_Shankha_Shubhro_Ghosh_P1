# Testimonials Reconstruction — Stage B1 Implementation Report

## 1. Original Parent Architecture

Before B1, `TestimonialsSection.tsx:119` used:

```tsx
<div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
```

The 7-column editorial region and 5-column artwork region were vertically centered together. Because the artwork parent measured approximately 820.5 px high, the editorial region was placed at approximately y=242.5 px relative to the section top.

The section remained content-driven with `py-24 lg:py-28`; no fixed height was introduced.

## 2. Exact B1 Implementation Change

The only application change was:

```diff
- <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
+ <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
```

This retains:

- 12-column parent grid.
- Editorial `lg:col-span-7`.
- Artwork `lg:col-span-5`.
- Existing desktop gap.
- Existing outer wrapper.
- Content-driven section height.
- Existing tablet/mobile stacking and breakpoints.

It removes shared vertical centering. The editorial and artwork grid items now begin at the grid's top content line independently. No arbitrary absolute positioning was added.

## 3. Files Modified

Application source modified by B1:

```text
src/components/home/TestimonialsSection.tsx
```

No other application source file was modified by B1.

Pre-existing working-tree changes were preserved. In particular, `src/app/globals.css` and `TestimonialsSection.tsx` were already modified before B1; the only B1 source diff is the parent alignment class change above.

## 4. Git Status Before and After

### Before

The working tree already contained numerous user modifications and untracked files, including:

```text
M src/app/globals.css
M src/components/home/TestimonialsSection.tsx
M src/app/page.tsx
M src/components/layout/Header.tsx
...other pre-existing changes and untracked documentation/assets
```

### After

The same pre-existing modifications remain. B1 added no unrelated application changes. New verification artifacts were created under:

```text
docs/design-references/viewport-verification/stage-B1/
```

The B1 report itself is:

```text
docs/TESTIMONIAL_STAGE_B1_IMPLEMENTATION_REPORT.md
```

No commit or push was performed.

## 5. Verification Configuration

Both required Playwright contexts were verified before capture:

| Viewport | `innerWidth` | `innerHeight` | DPR | Zoom |
|---|---:|---:|---:|---:|
| Primary | 1536 | 864 | 1 | 1 |
| Secondary | 1672 | 941 | 1 | 1 |

No console errors or page errors were recorded during either run.

## 6. Before/After DOM Measurements

All y-values are relative to the top of `#testimonials`.

### Primary 1536×864

| Element | Stage A / before | B1 / after | Difference |
|---|---:|---:|---:|
| Section | x=0, y=0, 1536×1044.5 | x=0, y=0, 1536×1044.5 | unchanged |
| Parent grid | x=64, y=112, 1408×820.5 | x=64, y=112, 1408×820.5 | unchanged |
| Editorial | x=96, y=242.5, 720×559.5 | x=96, y=112, 720×559.5 | y −130.5 |
| Eyebrow | y=242.5, h=16 | y=112, h=16 | y −130.5 |
| Heading | y=270.5, h=66 | y=140, h=66 | y −130.5 |
| Description | y=352.5, h=56 | y=222, h=56 | y −130.5 |
| Card grid | y=440.5, 720×289.5 | y=310, 720×289.5 | y −130.5; dimensions unchanged |
| Controls | y=762, h=40 | y=631.5, h=40 | y −130.5 |
| Artwork parent | x=922.66, y=112, 549.34×820.5 | same | unchanged |
| MRI stage | x=962.66, y=128, 517.34×620 | same | unchanged |
| Gallery | x=941.33, y=772, 512×144.5 | same | unchanged |

### Secondary 1672×941

| Element | Stage A / before | B1 / after | Difference |
|---|---:|---:|---:|
| Section | x=0, y=0, 1672×1044.5 | x=0, y=0, 1672×1044.5 | unchanged |
| Parent grid | x=132, y=112, 1408×820.5 | x=132, y=112, 1408×820.5 | unchanged |
| Editorial | x=164, y=242.5, 720×559.5 | x=164, y=112, 720×559.5 | y −130.5 |
| Eyebrow | y=242.5, h=16 | y=112, h=16 | y −130.5 |
| Heading | y=270.5, h=66 | y=140, h=66 | y −130.5 |
| Description | y=352.5, h=56 | y=222, h=56 | y −130.5 |
| Card grid | y=440.5, 720×289.5 | y=310, 720×289.5 | y −130.5; dimensions unchanged |
| Controls | y=762, h=40 | y=631.5, h=40 | y −130.5 |
| Artwork parent | x=990.66, y=112, 549.34×820.5 | same | unchanged |
| MRI stage | x=1030.66, y=128, 517.34×620 | same | unchanged |
| Gallery | x=1009.33, y=772, 512×144.5 | same | unchanged |

## 7. Parent Grid and Artwork Geometry Comparison

The parent grid retained its measured geometry:

- 1536: `x=64`, `y=112`, `width=1408`, `height=820.5`; 12 tracks approximately 58.656 px with 64 px gap.
- 1672: `x=132`, `y=112`, `width=1408`, `height=820.5`; same internal dimensions.
- Artwork parent and all artwork descendants remained unchanged.

The artwork measurements were identical before and after B1:

| Artwork element | Before | After |
|---|---:|---:|
| Artwork parent | 549.34×820.5 | 549.34×820.5 |
| MRI stage | 517.34×620 | 517.34×620 |
| Gallery tray | 512×144.5 | 512×144.5 |
| Gallery columns | 152.656/152.672/152.672 | same |
| Gallery gap | 12 | 12 |
| MRI stage margin-right | −48 | −48 |

No artwork geometry changed unexpectedly.

## 8. Screenshot Inventory and PNG Metadata

All new screenshots are under:

```text
docs/design-references/viewport-verification/stage-B1/
```

| File | Actual PNG dimensions |
|---|---:|
| `testimonials-1536x864-viewport.png` | 1536×864 |
| `testimonials-1536x864-section.png` | 1536×1046 |
| `testimonials-1536x864-editorial.png` | 720×561 |
| `testimonials-1536x864-mri-stage.png` | 518×621 |
| `testimonials-1536x864-gallery.png` | 513×146 |
| `testimonials-1672x941-viewport.png` | 1672×941 |
| `testimonials-1672x941-section.png` | 1672×1045 |
| `testimonials-1672x941-editorial.png` | 720×560 |
| `testimonials-1672x941-mri-stage.png` | 518×621 |
| `testimonials-1672x941-gallery.png` | 513×145 |
| `measurements.json` | raw JSON measurements |

The element screenshot dimensions include raster rounding and are not substitutes for viewport dimensions.

## 9. Responsive Verification

B1 changed only the parent grid alignment class. The existing responsive class branches remain unchanged:

- Desktop retains the 12-column 7/5 architecture.
- Tablet/mobile stacking classes remain unchanged.
- Card visibility logic remains unchanged.
- No responsive breakpoint or browser zoom behaviour was modified.

The authoritative desktop viewports both rendered without horizontal overflow or page errors. No dedicated tablet/mobile screenshot was introduced because B1 was explicitly limited to desktop parent architecture and existing responsive classes were not changed.

## 10. Animation and Carousel Preservation

The testimonial animation was not disabled, paused, simplified, or altered for measurement. Instantaneous card transforms were recorded:

- Cards retained active scale/translation matrices.
- The untransformed grid box remained `720×289.5` with three approximately `218.67 px` columns and 32 px gaps.
- Animation keyframes, timing, delays, class, and card inline animation-delay styles were not changed.

Carousel implementation was not changed:

- Data loading unchanged.
- Grouping/order unchanged.
- Auto-advance unchanged.
- Pause/resume handlers unchanged.
- Previous/next controls unchanged.
- Dot navigation unchanged.
- Responsive visibility logic unchanged.

## 11. Build and Test Results

### Build

```text
npm run build — PASSED
```

Next.js compiled successfully, TypeScript completed successfully, and all static routes generated.

### Dependencies

No dependencies were installed or modified.

### Tests

No separate test command was run because B1's applicable verification was the production build plus browser measurements and screenshots. No test configuration was changed.

## 12. B1 Acceptance Assessment

### Passed

- 7/5 desktop grid architecture retained.
- Existing outer wrapper and desktop gap retained.
- Editorial vertical positioning is no longer vertically centered against the artwork parent's height.
- Artwork parent position and dimensions unchanged.
- MRI stage position and dimensions unchanged.
- Gallery position and dimensions unchanged.
- Section remains content-driven and expandable.
- No fixed height or clipping was introduced.
- Exact viewport dimensions, DPR, and zoom verified.
- No console/page errors recorded.
- No horizontal overflow observed at either authoritative desktop viewport.
- Animation and carousel source logic remained untouched.

### Measured consequence

Editorial content moved from y=242.5 to y=112, a 130.5 px upward movement at both desktop sizes. This is the direct consequence of independent top alignment. B1 intentionally does not tune editorial internal spacing or landmarks; that belongs to a later stage.

### Remaining limitations

- B1 does not establish final visual accuracy.
- Editorial landmarks are now independent but may require a later authorized positioning stage to match the reference.
- Cards remain approximately 289.5 px tall and are not resized in B1.
- MRI visible pixel bounds remain distinct from the measured stage/image-element bounds.
- Halo geometry was not changed or validated as part of B1.
- Tablet/mobile behaviour was preserved by source scope, but no new mobile captures were required for this desktop-only stage.

## 13. Final Confirmation

B1 is complete and stopped at the parent-layout foundation.

No B2 or later stage was implemented.

No card dimensions, editorial internal spacing, MRI/gallery geometry, halo geometry, animation, carousel, responsive breakpoints, assets, dependencies, or unrelated files were changed.
