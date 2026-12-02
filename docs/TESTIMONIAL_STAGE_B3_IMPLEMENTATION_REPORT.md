# Testimonials Reconstruction — Stage B3 Implementation Report

## 1. Files Changed

Only the authorised file changed:

```text
src/components/home/TestimonialsSection.tsx
```

No other application source, CSS, asset, package, dependency, animation, carousel, or unrelated file was changed.

## 2. Exact B3 Change

The active card-grid wrapper changed from:

```tsx
mt-8 grid grid-cols-1 gap-6 ${visible > 1 ? "sm:grid-cols-2" : ""} lg:grid-cols-3 xl:gap-8
```

to:

```tsx
mt-8 grid grid-cols-1 gap-6 ${visible > 1 ? "sm:grid-cols-2" : ""} lg:max-w-[700px] lg:grid-cols-3 lg:gap-5
```

This applies only at the desktop `lg` breakpoint and preserves the existing responsive one/two-column branches. The target arithmetic is:

```text
220 × 3 + 20 × 2 = 700 px
```

No card internals, minimum height, padding, typography, content, or animation were modified.

## 3. B2 versus B3 Card-Row Geometry

All values are relative to the top of `#testimonials`.

### 1536×864

| Measurement | B2 | B3 | Difference |
|---|---:|---:|---:|
| Card grid x | 96 | 96 | unchanged |
| Card grid y | 422 | 422 | unchanged |
| Grid width | 720 | 700 | −20 |
| Grid height | 289.5 | 289.5 | unchanged |
| Columns | 218.656/218.672/218.672 | 220/220/220 | target achieved |
| Gap | 32 | 20 | −12 |
| Controls | y=743.5 | y=743.5 | unchanged |

### 1672×941

| Measurement | B2 | B3 | Difference |
|---|---:|---:|---:|
| Card grid x | 164 | 164 | unchanged |
| Card grid y | 422 | 422 | unchanged |
| Grid width | 720 | 700 | −20 |
| Grid height | 289.5 | 289.5 | unchanged |
| Columns | 218.656/218.672/218.672 | 220/220/220 | target achieved |
| Gap | 32 | 20 | −12 |
| Controls | y=743.5 | y=743.5 | unchanged |

The card row remains left-aligned with the editorial column. Editorial x-position and width remain unchanged.

## 4. Individual Card Dimensions

The underlying grid tracks are exactly 220 px each at both desktop viewports. Instantaneous `getBoundingClientRect()` values differ slightly because the protected animation is active.

### 1536×864 instantaneous observations

| Card | x | y | width | height | Transform |
|---|---:|---:|---:|---:|---|
| 1 | 98.70 | 424.26 | 219.41 | 288.72 | scale≈.9973, translated |
| 2 | 341.10 | 426.26 | 218.89 | 288.04 | scale≈.9950, translated |
| 3 | 584.01 | 428.70 | 218.26 | 287.21 | scale≈.9921, translated |

### 1672×941 instantaneous observations

| Card | x | y | width | height | Transform |
|---|---:|---:|---:|---:|---|
| 1 | 166.28 | 423.91 | 219.50 | 288.85 | scale≈.9977, translated |
| 2 | 408.55 | 425.81 | 219.01 | 288.19 | scale≈.9955, translated |
| 3 | 651.36 | 428.16 | 218.40 | 287.39 | scale≈.9927, translated |

The untransformed layout dimensions are the authoritative B3 card dimensions:

```text
3 × 220 px cards
20 px gaps
700 px row
289.5 px row height
```

## 5. Card Height Observations

Card height remained approximately 289.5 px at the grid level. B3 did not reduce it because the following are protected until B4:

- `min-h-[250px]`
- 32 px desktop padding
- Text typography and line-height
- Attribution block
- Avatar dimensions
- Internal margins and borders
- Content and wording

The 20 px gap and 700 px max-width changed only horizontal outer geometry. It did not cause an increase in grid height. The cards remain vertically oversized relative to the reference estimate; that is an intentional B4 issue, not concealed by B3.

## 6. Editorial Position Comparison

B3 preserved B2 editorial geometry at both viewports:

| Element | B2 | B3 |
|---|---:|---:|
| Editorial x/y | 96/224 at 1536; 164/224 at 1672 | unchanged |
| Editorial width | 720 | unchanged |
| Eyebrow y | 224 | unchanged |
| Heading y | 252 | unchanged |
| Description y | 334 | unchanged |
| Card grid y | 422 | unchanged |
| Controls y | 743.5 | unchanged |

Internal editorial spacing was unchanged.

## 7. Artwork Geometry Comparison

Artwork was unchanged from B2.

| Element | 1536 B2/B3 | 1672 B2/B3 |
|---|---:|---:|
| Artwork parent | x=922.66, y=112, 549.34×820.5 | x=990.66, y=112, 549.34×820.5 |
| MRI stage | x=962.66, y=128, 517.34×620 | x=1030.66, y=128, 517.34×620 |
| Gallery tray | x=941.33, y=772, 512×144.5 | x=1009.33, y=772, 512×144.5 |

No image, gallery, halo, or artwork collision was observed. The page had no horizontal overflow.

## 8. Screenshot Inventory and PNG Metadata

New screenshots are under:

```text
docs/design-references/viewport-verification/stage-B3/
```

| File type | 1536 actual dimensions | 1672 actual dimensions |
|---|---:|---:|
| Full viewport | 1536×864 | 1672×941 |
| Complete section | 1536×1046 | 1672×1045 |
| Editorial | 720×561 | 720×560 |
| Card grid | 700×291 | 700×290 |
| Card 1 | 220×291 | 220×290 |
| Card 2 | 220×291 | 220×290 |
| Card 3 | 220×291 | 220×290 |
| MRI stage | 518×621 | 518×621 |
| Gallery | 513×146 | 513×145 |

The screenshot files were checked using actual PNG metadata. Element screenshot dimensions include raster rounding and are not viewport dimensions.

## 9. Browser, Overflow, and Functional Checks

Both exact desktop configurations were verified:

| Viewport | Width | Height | DPR | Zoom |
|---|---:|---:|---:|---:|
| Primary | 1536 | 864 | 1 | 1 |
| Secondary | 1672 | 941 | 1 | 1 |

Results:

- No console errors.
- No page errors.
- No horizontal page overflow.
- No card overlap.
- No content clipping observed.
- All three desktop cards remain visible.
- Editorial position unchanged.
- Artwork position and dimensions unchanged.
- Existing responsive branches remain in source.
- Animation remained active and was not disabled or paused.
- Carousel logic and content remained unchanged.

## 10. Build and Test Results

```text
npm run build — PASSED
npm test — PASSED
```

Test result:

```text
1 test file passed
8 tests passed
```

The test output includes expected stderr from the malformed-storage fixture; the suite passed. No dependencies were installed or modified.

## 11. Deviation from the 700px Target

No deviation occurred at the grid-layout level:

```text
3 × 220 + 2 × 20 = 700 px
```

The actual animated visual card widths are slightly below 220 px because the protected animation applies a scale transform. The underlying untransformed grid tracks are exactly 220 px. This is expected and is why the grid box is the primary B3 geometry measure.

## 12. B3 Acceptance Assessment

### Passed

- Card row width is 700 px.
- Three desktop columns are 220 px each.
- Desktop gap is 20 px.
- Card row remains left-aligned with the editorial column.
- Editorial position and width are unchanged.
- Artwork geometry is unchanged.
- Card content and internal styling are unchanged.
- Card height was not artificially compressed.
- Animation and carousel remain untouched.
- Exact viewport, DPR, and zoom verified.
- PNG metadata verified.
- No console/page errors.
- No horizontal overflow or card collision.
- Build passed.
- Existing tests passed.

### Remaining limitations

- Cards remain approximately 289.5 px tall and visually taller than the reference estimate.
- Individual card screenshot bounds include active animation transforms.
- Internal card proportions remain unresolved for B4.
- MRI visible pixel bounds remain separate from the measured stage bounds.

## 13. Completion and Stop Condition

B3 is complete and stopped at card outer geometry.

No internal padding, typography, quote mark, attribution, card-height compression, MRI/gallery resizing, halo reconstruction, or general visual polish was implemented.

No commit or push was performed.
