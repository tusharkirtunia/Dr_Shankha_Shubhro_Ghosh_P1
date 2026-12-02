# Testimonials Reconstruction — Stage B6 Implementation Report

## 1. Files Changed

Only the authorised file was modified:

```text
src/components/home/TestimonialsSection.tsx
```

No global CSS, assets, image sources, MRI/gallery geometry, header, carousel, animation, package configuration, dependencies, or unrelated files were changed.

## 2. Previous Halo Implementation

The B5 baseline used a full-section SVG wrapper with:

```text
SVG class: -right-[22%] top-1/2 h-[125%] w-[112%] -translate-y-1/2
viewBox: 0 0 1400 1000
preserveAspectRatio: none
outer ellipse: cx=850 cy=500 rx=760 ry=610
inner ellipse: cx=510 cy=475 rx=570 ry=470
```

The outer gradient placed deep teal at its centre and faded through teal/mint across a very large, non-uniformly stretched field. The prior forensic conclusion was that this produced an overly broad central turquoise field.

## 3. Exact B6 SVG Geometry Changes

The SVG class changed to:

```tsx
absolute right-[-8%] top-1/2 h-[112%] w-[78%] -translate-y-1/2
```

`preserveAspectRatio` changed from `none` to:

```text
xMidYMid meet
```

Ellipse geometry changed to:

```text
outer: cx=1080 cy=500 rx=520 ry=560
inner: cx=720 cy=500 rx=520 ry=470
```

This reduces the broad field, moves the deep focal geometry toward the right artwork region, and preserves ellipse proportions instead of stretching the SVG independently in both axes.

## 4. Gradient and Colour Changes

The outer gradient changed from a centre around `cx=66%`/`r=66%` to a right-biased `cx=78%`/`r=62%`:

- Deep teal remains at the focal centre.
- Teal opacity is restrained.
- Mint transition opacity is reduced.
- Transparent fade occurs earlier.

The light gradient changed from a strong left-centred illumination to a restrained `cx=20%`, lower-opacity transition:

- Pale mint opacity reduced from approximately `.78` to `.34` at the centre.
- Mid-transition opacity reduced from `.32` to `.18`.
- No new CSS glow or global style was added.

## 5. Verified B6 Geometry

The content geometry remained unchanged from B5.

### 1536×864

| Element | B5/B6 |
|---|---:|
| Section | 1536×997.5 |
| Editorial | x=96, y=224, 720×481.5 |
| Card grid | x=96, y=422, 700×211.5 |
| Controls | x=96, y=665.5, 720×40 |
| Artwork parent | x=922.66, y=112, 549.34×773.5 |
| MRI stage | x=982.33, y=128, 430×610 |
| Gallery | x=1007.33, y=762, 380×107.5 |

### 1672×941

| Element | B5/B6 |
|---|---:|
| Section | 1672×997.5 |
| Editorial | x=164, y=224, 720×481.5 |
| Card grid | x=164, y=422, 700×211.5 |
| Controls | x=164, y=665.5, 720×40 |
| Artwork parent | x=990.66, y=112, 549.34×773.5 |
| MRI stage | x=1050.33, y=128, 430×610 |
| Gallery | x=1075.33, y=762, 380×107.5 |

No content or artwork DOM geometry changed in B6.

## 6. Halo DOM Geometry

The new SVG was measured at both desktop viewports:

| Viewport | SVG x | SVG relative y | SVG width | SVG height | Aspect mode |
|---|---:|---:|---:|---:|---|
| 1536×864 | 460.80 | −59.84 | 1198.08 | 1117.19 | xMidYMid meet |
| 1672×941 | 501.59 | −59.84 | 1304.16 | 1117.19 | xMidYMid meet |

The SVG is still clipped by the existing section decorative wrapper and section `overflow-hidden`. The negative relative y is the expected result of the 112% height plus vertical centering; it does not change content geometry.

## 7. Rendered Visual Analysis

### Desktop

Compared with B5 captures and the approved reference:

- The deep teal focal region is more right-biased.
- The broad central turquoise field is reduced.
- The left editorial region retains substantially more pale/off-white space.
- The transition into teal is softer and less uniformly saturated.
- The SVG preserves ellipse proportions through `xMidYMid meet` rather than independently stretching the viewBox.
- The halo remains behind the MRI/gallery and does not create a rectangular panel.

These are rendered-pixel observations from the B6 screenshots. They are visual judgments, not DOM facts. Exact colour-region agreement with the approved raster remains unverified.

### Reference comparison limitations

The approved reference is a 1672×941 composition with no encoded DOM section boundary. The B6 section element is approximately 997.5 px high. Therefore direct section-height equivalence is not claimed. Comparison is based on visible colour distribution, artwork relationship, and viewport composition.

## 8. Responsive Visual Analysis

B6 was verified at:

- 390×844
- 768×900
- 820×900
- 1024×900
- 1536×864
- 1672×941

The halo scales using the same SVG rules and remains inside the section's clipping wrapper. No new halo-specific document overflow was observed.

Known existing limitations remain:

- At 768, the 26 px document overflow remains from the Header Contact control identified in B4.1.
- At 1024, the B5 MRI stage remains wider than its artwork parent; B6 did not alter it.
- Mobile/tablet halo screenshots are evidence captures, not a claim that the final responsive visual is approved.

## 9. Screenshot Paths and PNG Metadata

New evidence is under:

```text
docs/design-references/viewport-verification/stage-B6/
```

Desktop metadata:

| Capture | 1536 | 1672 |
|---|---:|---:|
| Viewport | 1536×864 | 1672×941 |
| Complete section | 1536×999 | 1672×998 |
| Halo element | 1199×1119 | 1305×1118 |
| Editorial | 720×483 | 720×482 |
| Card grid | 700×213 | 700×212 |
| Artwork | 550×775 | 550×774 |
| MRI | 431×611 | 431×611 |
| Gallery | 381×109 | 381×108 |

Responsive viewport, section, halo, editorial, card grid, artwork, MRI, and gallery captures were also created for 390, 768, 820, and 1024 widths. Actual PNG dimensions were verified with `file`.

Raw measurement data is stored at:

```text
docs/design-references/viewport-verification/stage-B6/measurements.json
```

## 10. Regression Checks

### Passed

- Editorial geometry unchanged.
- Card geometry unchanged.
- Carousel unchanged.
- Animation unchanged.
- MRI stage and image geometry unchanged from B5.
- Gallery geometry unchanged from B5.
- Image assets unchanged.
- No new horizontal overflow.
- No unexpected vertical clipping.
- No content obscuration detected in the tested captures.
- No console errors.
- No page errors.
- `npm run build` passed.
- `npm test` passed: 1 file, 8 tests.

### Known overflow

The 768 px document overflow remains at 26 px. It was not increased by B6 and remains attributed to the Header Contact control, as established in B4.1. Header changes were outside scope.

## 11. Build and Test Results

```text
npm run build — PASSED
npm test — PASSED
```

Test result:

```text
1 test file passed
8 tests passed
```

Expected malformed-storage stderr appeared during the test run; all tests passed. No dependencies were installed or modified.

## 12. Remaining Limitations

1. Exact pixel-level comparison against the approved reference has not been performed; no image-diff dependency was installed.
2. The reference section boundary remains unknown.
3. Actual visible MRI anatomy bounds remain unsegmented.
4. The 1024 MRI/artwork-parent relationship remains a B5 limitation.
5. The 768 Header overflow remains a separate known issue.
6. Halo success is based on rendered screenshot inspection and geometry evidence, not a formal colour-region tolerance test.

## 13. Completion Assessment

B6 completed the authorised background/halo reconstruction:

- The oversized non-uniform halo was replaced with a smaller, right-biased, proportion-preserving elliptical composition.
- Gradient opacity and focal placement were restrained.
- Editorial, card, MRI, gallery, animation, carousel, responsive source behaviour, and section flow were preserved.
- Both authoritative desktop viewports and all requested responsive control viewports were captured and verified.

No MRI visible-bound correction, gallery resizing, Header correction, editorial changes, card changes, or general visual polish was started. No commit or push was performed.
