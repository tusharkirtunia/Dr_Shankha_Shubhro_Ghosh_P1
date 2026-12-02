# Testimonials Reconstruction — Stage B2 Implementation Report

## 1. Files Changed

Only the authorised application file was changed:

```text
src/components/home/TestimonialsSection.tsx
```

No other source file, CSS file, asset, package file, dependency, animation, carousel, or unrelated user modification was changed.

## 2. Exact Implementation Change

The B1 editorial class was changed from:

```tsx
lg:col-span-7 min-w-0 flex max-w-[720px] flex-col lg:ml-8
```

to:

```tsx
lg:col-span-7 min-w-0 flex max-w-[720px] flex-col lg:ml-8 lg:mt-28
```

This adds a normal-flow desktop-only `margin-top: 112px` to the editorial column. It does not use transforms, absolute positioning, negative margins, fixed section height, artificial spacers, or clipping.

The parent grid remains `items-start`, preserving B1's independent editorial/artwork alignment. All existing internal editorial margins remain unchanged.

## 3. Before/After Editorial Coordinates

All coordinates are relative to the top of `#testimonials`.

### 1536×864

| Element | B1 before | B2 after | Difference |
|---|---:|---:|---:|
| Editorial column | x=96, y=112, 720×559.5 | x=96, y=224, 720×559.5 | y +112 |
| Eyebrow | y=112, h=16 | y=224, h=16 | +112 |
| Heading | y=140, h=66 | y=252, h=66 | +112 |
| Description | y=222, h=56 | y=334, h=56 | +112 |
| Card grid | y=310, 720×289.5 | y=422, 720×289.5 | +112 |
| Controls | y=631.5, h=40 | y=743.5, h=40 | +112 |

### 1672×941

| Element | B1 before | B2 after | Difference |
|---|---:|---:|---:|
| Editorial column | x=164, y=112, 720×559.5 | x=164, y=224, 720×559.5 | y +112 |
| Eyebrow | y=112, h=16 | y=224, h=16 | +112 |
| Heading | y=140, h=66 | y=252, h=66 | +112 |
| Description | y=222, h=56 | y=334, h=56 | +112 |
| Card grid | y=310, 720×289.5 | y=422, 720×289.5 | +112 |
| Controls | y=631.5, h=40 | y=743.5, h=40 | +112 |

The initial eyebrow target was approximately y=224, so the B2 target was met exactly at both desktop viewports. The heading target band was also met at y=252. The description is at y=334, inside the requested 325–355 band. The card grid is at y=422, inside the requested 405–445 band.

The controls are at y=743.5. Their relationship to the grid remains exactly 32 px after the grid bottom; they are outside the earlier 650–700 target band because the protected card grid remains 289.5 px high. This is expected and is not changed in B2.

## 4. Internal Editorial Spacing

Internal spacing did not change.

At both viewports:

| Relationship | Measured B2 value |
|---|---:|
| Eyebrow bottom → heading top | 12 px |
| Heading bottom → description top | 16 px |
| Description bottom → card grid top | 32 px |
| Card grid bottom → controls top | 32 px |

The B2 change moved the editorial column as a coherent unit. It did not independently reposition heading, description, cards, or controls.

## 5. Artwork Geometry Comparison

Artwork measurements were unchanged from B1 at both viewports.

| Element | B1 | B2 | Result |
|---|---:|---:|---|
| Artwork parent, 1536 | x=922.66, y=112, 549.34×820.5 | same | unchanged |
| MRI stage, 1536 | x=962.66, y=128, 517.34×620 | same | unchanged |
| Gallery, 1536 | x=941.33, y=772, 512×144.5 | same | unchanged |
| Artwork parent, 1672 | x=990.66, y=112, 549.34×820.5 | same | unchanged |
| MRI stage, 1672 | x=1030.66, y=128, 517.34×620 | same | unchanged |
| Gallery, 1672 | x=1009.33, y=772, 512×144.5 | same | unchanged |

The artwork remains at the B1 vertical position and dimensions. No MRI, gallery, halo, image source, image containment, thumbnail, or artwork alignment rule was modified.

## 6. Browser Verification

The existing system-level Playwright installation was used without installing dependencies.

| Viewport | `innerWidth` | `innerHeight` | DPR | Zoom |
|---|---:|---:|---:|---:|
| Primary | 1536 | 864 | 1 | 1 |
| Secondary | 1672 | 941 | 1 | 1 |

No browser console errors or page errors were recorded. No horizontal overflow was detected (`document.documentElement.scrollWidth <= innerWidth`) at either viewport.

No unexpected vertical clipping was observed. The section remains content-driven at 1044.5 px high.

## 7. Screenshot Inventory and PNG Metadata

New evidence was written under:

```text
docs/design-references/viewport-verification/stage-B2/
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
| `measurements.json` | raw DOM measurement record |

The section screenshots are complete element captures; the viewport screenshots are viewport captures. PNG dimensions were verified with `file`, not inferred from filenames.

## 8. Animation and Carousel Preservation

The animation was not disabled, paused, modified, or bypassed. Instantaneous transforms were recorded for all three cards. The untransformed card grid remained the primary layout measurement:

```text
720×289.5
three columns ≈218.67 px
32 px gap
```

The following were unchanged:

- Keyframes.
- Animation duration and timing.
- Animation delays.
- Transform behaviour.
- Card animation class.
- Carousel data and content.
- Grouping and order.
- Auto-advance.
- Pause/resume handlers.
- Previous/next controls.
- Dot navigation.
- Responsive visibility.
- Keyboard and focus behaviour.
- Reduced-motion handling.

## 9. Responsive Verification

The B2 class is desktop-specific (`lg:mt-28`). Existing tablet/mobile layout branches and responsive visibility logic were not modified. The two authoritative desktop viewports rendered correctly without overflow.

No application responsive breakpoint was changed. No mobile/tablet source behaviour was altered.

## 10. Build and Test Results

### Build

```text
npm run build — PASSED
```

Next.js compilation, TypeScript checking, page-data collection, and static route generation completed successfully.

### Tests

The initial attempted command `npm test -- --runInBand` was rejected because Vitest does not support the Jest-only `--runInBand` option. No source or configuration change resulted from that failed invocation.

The applicable test command was then run correctly:

```text
npm test — PASSED
```

Result: 1 test file passed, 8 tests passed.

The test output included expected stderr from the malformed-storage test fixture; the suite passed.

## 11. Target Deviation and Explanation

B2 achieved the requested initial editorial target:

- Eyebrow: y=224, within 215–245 and exactly at the approximate target.
- Heading: y=252, within 243–273.
- Description: y=334, within 325–355.
- Card grid: y=422, within 405–445.

Controls remain at y=743.5 rather than 650–700. This is mathematically required by the unchanged card grid:

```text
card grid top 422
+ grid height 289.5
+ margin-top 32
= controls top 743.5
```

Changing this in B2 would require card outer/internal geometry changes, which are explicitly out of scope. The 32 px card-grid-to-controls relationship remains correct.

## 12. B2 Acceptance Assessment

### Passed

- Editorial positioning is independently controlled from artwork.
- Existing 7/5 parent architecture retained.
- Existing artwork position and geometry unchanged.
- Editorial x-position and width unchanged.
- Existing internal editorial spacing preserved.
- Eyebrow, heading, description, and card grid fall within target bands.
- Section remains content-driven and expandable.
- No fixed height, clipping, transform positioning, negative margin, or artificial spacer introduced.
- Exact viewport, DPR, and zoom verified.
- No console/page errors.
- No horizontal overflow.
- Build passed.
- Test suite passed.
- Animation and carousel implementation untouched.

### Remaining limitations

- B2 does not resize cards or reduce their height.
- B2 does not modify MRI/gallery geometry.
- B2 does not reconstruct the halo.
- B2 does not establish final visual accuracy.
- Controls remain lower than the earlier broad target band because the protected card grid remains tall.
- Individual card bounding boxes remain affected by the protected animation transforms.

## 13. Completion and Stop Condition

B2 is complete and stopped at editorial vertical positioning.

No card geometry, card internals, MRI/gallery sizing, halo reconstruction, or visual polish was implemented.

No commit or push was performed.
