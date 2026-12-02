# Testimonials Reconstruction — Stage B4 Implementation Report

## 1. Files Changed

Only the authorised file was modified:

```text
src/components/home/TestimonialsSection.tsx
```

No other source file, CSS, asset, package configuration, dependency, animation, carousel, or content was modified.

## 2. Exact Internal Styling Changes

The active local `TestimonialCard` classes changed as follows:

```diff
- relative min-h-[250px] rounded-[24px] bg-white p-7 sm:p-8 shadow-sm
+ relative min-h-0 rounded-[20px] bg-white p-5 shadow-sm
```

```diff
- text-5xl leading-7
+ text-4xl leading-6
```

```diff
- mt-3 text-[13.5px] leading-6
+ mt-2 text-[13.5px] leading-5
```

```diff
- mt-4 ... pt-3.5
+ mt-3 ... pt-2.5
```

These changes affect only outer card minimum sizing, padding, corner radius, quote glyph scale/line box, body text vertical rhythm, and attribution spacing. Testimonial wording, attribution, avatar, card order, highlighted third-card identity, animation, and carousel logic were preserved.

## 3. Content-Fit Analysis

The three active desktop testimonials are:

1. “The imaging procedure was explained clearly, with helpful instructions before the appointment.”
2. “Courteous communication made the diagnostic visit feel calm and well organised.”
3. “The staff paid careful attention and answered questions in a patient-friendly way.”

At the B3 desktop card width of 220 px, the new content box is approximately 178 px wide after 20 px padding and borders. Body text remains 13.5 px with a 20 px line-height.

At 1536, measured body text heights were approximately:

| Card | Body height | Approx. lines at 20 px line-height |
|---|---:|---:|
| 1 | 79.75 px | 4 |
| 2 | 79.55 px | 4 |
| 3 | 79.31 px | 4 |

Attribution blocks were approximately 43.1–43.4 px high, including the 10 px top padding and 32 px avatar. Quote glyph bounds were approximately 15×24 px in the rendered font box, with the CSS font size reduced to 36 px.

Approximate natural vertical budget per card:

```text
20 top padding
≈24 quote row
8 quote-to-body margin
≈80 body text
12 body-to-attribution margin
≈43 attribution block
20 bottom padding
--------------------------------
≈207 px plus borders/rounding
```

This explains the measured grid height of approximately 211.5 px. The cards cannot naturally reach the provisional 155–180 px target while retaining the current wording, attribution, avatar, readable text, and non-clipped layout. The selected result is content-driven rather than fixed-height.

## 4. Before/After Card Dimensions

### Primary 1536×864

| Geometry | B3 | B4 |
|---|---:|---:|
| Card grid | 700×289.5 | 700×211.5 |
| Untransformed card track | 220 px wide | 220 px wide |
| Gap | 20 px | 20 px |
| Card 1 instantaneous | ~219.4×288.7 | ~219.3×210.8 |
| Card 2 instantaneous | ~218.9×288.0 | ~218.8×210.3 |
| Card 3 instantaneous | ~218.3×287.2 | ~218.1×209.7 |

### Secondary 1672×941

| Geometry | B3 | B4 |
|---|---:|---:|
| Card grid | 700×289.5 | 700×211.5 |
| Untransformed card track | 220 px wide | 220 px wide |
| Gap | 20 px | 20 px |
| Card 1 instantaneous | ~219.5×288.8 | ~219.4×210.9 |
| Card 2 instantaneous | ~219.0×288.0 | ~218.9×210.4 |
| Card 3 instantaneous | ~218.4×287.2 | ~218.3×209.8 |

Individual boxes include the protected animation's instantaneous scale/translation. The grid box is the primary outer-layout measurement.

## 5. Before/After Internal Geometry

At 1536, representative B4 measurements were:

| Internal element | B3 observation | B4 measured |
|---|---:|---:|
| Card padding | 32 px | 20 px |
| Quote CSS size | 48 px | 36 px |
| Quote line-height | 28 px | 24 px |
| Body margin-top | 12 px | 8 px |
| Body font size | 13.5 px | 13.5 px |
| Body line-height | 24 px | 20 px |
| Attribution margin-top | 16 px | 12 px |
| Attribution top padding | 14 px | 10 px |
| Avatar | 32×32 px | 32×32 px |
| Card minimum height | 250 px | 0 (`min-h-0`) |
| Radius | 24 px | 20 px |

The body text remains readable at 13.5 px and all content remains present. No overflow clipping or line clamping was added.

## 6. Controls Position

The controls remain in normal flow and moved upward automatically with the shorter card row:

| Viewport | B3 controls y | B4 controls y | Change |
|---|---:|---:|---:|
| 1536×864 | 743.5 | 665.5 | −78 |
| 1672×941 | 743.5 | 665.5 | −78 |

The grid-to-controls margin remains 32 px. Controls were not independently positioned.

## 7. Editorial and Artwork Geometry

Editorial x-position, width, and upper landmarks remained unchanged:

| Element | 1536 B4 | 1672 B4 |
|---|---:|---:|
| Editorial | x=96, y=224, 720×481.5 | x=164, y=224, 720×481.5 |
| Card grid | x=96, y=422, 700×211.5 | x=164, y=422, 700×211.5 |
| Controls | x=96, y=665.5, 720×40 | x=164, y=665.5, 720×40 |

Artwork remained identical to B3:

| Element | 1536 | 1672 |
|---|---:|---:|
| Artwork parent | x=922.66, y=112, 549.34×820.5 | x=990.66, y=112, 549.34×820.5 |
| MRI stage | x=962.66, y=128, 517.34×620 | x=1030.66, y=128, 517.34×620 |
| Gallery | x=941.33, y=772, 512×144.5 | x=1009.33, y=772, 512×144.5 |

Section height remained 1044.5 px because the artwork stack still controls the section's content height.

## 8. Responsive Verification

The B4 internal card changes apply across the existing card styles, while outer responsive structure remains unchanged.

Verified additional viewports:

| Viewport | Card mode | Grid/card geometry | Overflow |
|---|---|---|---|
| 768×900 | two cards | grid 672×189.5; tracks 324 px; cards approximately 189 px high | `scrollWidth > innerWidth` reported true; existing responsive overflow requires follow-up |
| 390×844 | one card | grid 342×189.5; card approximately 189 px high | no horizontal overflow |

At 768 px, the measurement harness reported horizontal document overflow. This was not introduced by a B4 breakpoint or width class change; B4 only reduced card dimensions and did not alter the existing tablet artwork/gallery rules. It is recorded as a regression-check limitation and must be investigated before a final release. Desktop and mobile had no horizontal overflow.

## 9. Screenshot Inventory and PNG Metadata

New evidence is under:

```text
docs/design-references/viewport-verification/stage-B4/
```

Desktop files:

| Capture | 1536 | 1672 |
|---|---:|---:|
| Viewport | 1536×864 | 1672×941 |
| Complete section | 1536×1046 | 1672×1045 |
| Editorial | 720×483 | 720×482 |
| Card grid | 700×213 | 700×212 |
| Individual cards | 220×213 each | 220×212 each |
| MRI stage | 518×621 | 518×621 |
| Gallery | 513×146 | 513×145 |

Responsive files include viewport, section, editorial, card grid, available individual cards, MRI stage, and gallery captures for 768×900 and 390×844. All dimensions were verified from PNG metadata using `file`.

Raw measurements are in:

```text
docs/design-references/viewport-verification/stage-B4/measurements.json
```

## 10. Regression Checks

### Passed

- All testimonial wording remains present.
- All attributions remain present.
- All avatars remain present.
- No text clipping observed.
- No card overlap.
- No desktop horizontal overflow.
- No mobile horizontal overflow.
- Editorial position unchanged.
- Artwork position and dimensions unchanged.
- Existing card order and desktop visibility preserved.
- No console errors.
- No page errors.
- Animation remained active and unchanged.
- Carousel logic remained unchanged.
- `npm run build` passed.
- `npm test` passed: 1 file, 8 tests.

### Limitation

The 768 px tablet run reported horizontal document overflow. This is explicitly recorded rather than hidden. Since B4 did not modify tablet grid or artwork dimensions, the likely cause is existing stacked artwork/gallery width behaviour, but that attribution is not proven by this run. A later dedicated responsive-layout investigation is required.

## 11. Provisional Target Deviation

The provisional reference estimate was 155–180 px. B4 produced approximately 211.5 px untransformed grid height at desktop.

This deviation is justified by actual content-fit requirements:

- Three to four lines of readable body text at 13.5 px/20 px.
- Visible quote/rating row.
- 32 px avatar.
- Attribution and location.
- 20 px padding.
- No clipping, line clamping, or content removal.

The result is substantially more compact than B3's 289.5 px, but a further reduction would require changing content, typography, avatar, padding, or attribution structure beyond the safe B4 boundary.

## 12. Build and Test Results

```text
npm run build — PASSED
npm test — PASSED
```

Test result:

```text
1 test file passed
8 tests passed
```

The test suite emits expected stderr from the malformed-storage fixture; the suite passes. No dependencies were installed or modified.

## 13. B4 Completion Assessment

B4 successfully reduced the desktop card grid from approximately 289.5 px to 211.5 px while preserving all content and the B3 outer row geometry.

The controls moved from y=743.5 to y=665.5 through normal document flow. Editorial landmarks and artwork geometry remained unchanged.

The 155–180 px provisional target was not reached because it is incompatible with the actual content and preserved readability at the selected geometry. The resulting 211.5 px height is content-driven and evidence-supported.

B4 is complete. No MRI resizing, gallery resizing, halo reconstruction, background redesign, or general visual polish was started. No commit or push was performed.
