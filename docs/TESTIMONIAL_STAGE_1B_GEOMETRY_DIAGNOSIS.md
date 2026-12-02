# Testimonials Reconstruction — Stage 1B
## Visual Comparison and Geometry Diagnosis

**Status:** Diagnostic only. No corrective implementation was performed.

## 1. Screenshot Alignment Methodology

### Source image dimensions

| Image | Native dimensions | Role |
|---|---:|---|
| `docs/design-references/testimonials-final-approved.png` | 1672 × 941 | Approved reference |
| `docs/design-references/viewport-verification/stage-1/baseline/testimonials-1536x864-section.png` | 1536 × 864 | Stage 1 baseline capture |
| `docs/design-references/viewport-verification/stage-1/testimonials-1536x864-section.png` | 1536 × 864 | Stage 1 final capture |

The approved reference was inspected at its native 1672 × 941 dimensions. The two website files were verified with PNG metadata as 1536 × 864. Although their names identify them as section captures, the files currently available are 1536 × 864 raster captures; their metadata must be treated as authoritative for this comparison.

### Common coordinate transformation

The website captures were mapped into the reference-native coordinate system with a uniform scale:

```text
scaleX = 1672 / 1536 = 1.08854
scaleY = 941 / 864 = 1.08912
```

The difference is rounding-level (<0.06%), so a uniform scale of approximately **1.089** is appropriate. The website origin was aligned to the reference origin; no arbitrary crop, non-uniform stretch, or browser-chrome region was added. Website coordinates in this report are shown first in their measured 1536×864 system, with reference-space equivalents where useful.

This produces a comparable frame, but not a proof that the two source compositions have identical section boundaries. The reference boxes below remain visual estimates from the approved raster, while Stage 1 boxes are measured browser geometry recorded during the preceding stage.

## 2. Geometry Comparison Table

### Overall and primary viewport

| Element | Approved reference estimate, native px | Stage 1 baseline, 1536 CSS px | Stage 1 final, 1536 CSS px | Final mapped to reference px |
|---|---:|---:|---:|---:|
| Overall frame | 1672 × 941 | 1536 × 864 | 1536 × 864 | 1672 × 941 |
| Section visual height | approximately 941 frame | 1044.5 DOM px; capture frame 864 px | 1044.5 DOM px; capture frame 864 px | approximately 1137 DOM-equivalent px |
| Editorial region | x≈98, y≈169, w≈784, h≈621 | x=64, y≈253.5 relative to section, w=794.66, h=537.5 | x=96, y≈242.5 relative to section, w=720, h=559.5 | x≈104.5, w≈784 |
| Eyebrow | x≈104, y≈207, w≈200, h≈20 | x=64, y≈253.5, element width 794.66, h=16 | x=96, y≈242.5, element width 720, h=16 | x≈104.5 |
| Main heading | x≈102, y≈252, w≈580, h≈82 | x=64, y≈281.5, w=794.66, h=66 | x=96, y≈270.5, w=720, h=66 | x≈104.5, w≈784 container |
| Description | x≈104, y≈355, w≈600, h≈62 | x=64, y≈363.5, w=672, h=56 | x=96, y≈352.5, w=672, h=56 | x≈104.5, w≈731 |
| Card grid | x≈104, y≈448, w≈684, h≈196 | x=64, y≈451.5, w=794.66, h=267.5 | x=96, y≈440.5, w=720, h=289.5 | x≈104.5, w≈784 |
| Card 1 | x≈104, y≈448, w≈220, h≈164 | x≈67, y≈454, w≈242.79, h≈266.66 | x≈99, y≈443, w≈218.07, h≈288.72 | x≈108, w≈237.5, h≈314.4 |
| Card 2 | x≈340, y≈448, w≈220, h≈164 | x≈345, y≈456, w≈242.18, h≈266 | x≈352, y≈445, w≈217.57, h≈288 | x≈383, w≈236.8, h≈313.5 |
| Card 3 | x≈576, y≈448, w≈220, h≈164 | x≈624, y≈458, w≈241.46, h≈265.2 | x≈605, y≈447, w≈216.94, h≈287.2 | x≈659, w≈236.2, h≈312.7 |
| MRI visual | x≈1120, y≈150, w≈430, h≈610 | source stage x≈962.66, y≈128, w≈517.34, h=620 | unchanged | mapped x≈1047, w≈563 |
| Supporting gallery | x≈1165, y≈737, w≈380, h≈104 | x≈941.33, y≈672, w=512, h=144.5 | unchanged | mapped x≈1025, w≈557 |

**Coordinate note:** DOM y-values above are relative to the top of the captured section where the section was measured, not absolute page y-values. Card DOM boxes include the existing animation transform, so individual card positions differ slightly from the grid box. The grid and parent boxes are more reliable for layout diagnosis.

## 3. Five Largest Remaining Discrepancies

### 1. Section/frame height and vertical composition — Critical

| Measure | Reference estimate | Baseline | Final | Difference after mapping |
|---|---:|---:|---:|---:|
| Intended visible composition | 941 px native frame | 864 px capture frame; 1044.5 px DOM section | same | DOM section ≈1137 reference-equivalent px |

**Why it matters:** The current section is content-driven and its DOM height is larger than the approved composition. The right art stack controls the section height. This shifts the editorial content and prevents a stable one-frame correspondence with the approved reference.

**Controlling source:** `TestimonialsSection.tsx:87–90` section padding and `:177–222` art stack; there is no explicit section height or min-height.

**Classification:** Measured current geometry versus estimated reference frame. The mismatch is confirmed; exact reference section boundary is estimated.

### 2. Card height and vertical elongation — Critical

| Measure | Reference estimate | Baseline | Final | Difference versus reference |
|---|---:|---:|---:|---:|
| Card height | ≈164 px native | ≈266 px | ≈289 px | final approximately +125 px in 1536 units before scale; ≈+150 px mapped |

**Why it matters:** The card row occupies much more vertical space than the reference and pushes carousel controls downward. The Stage 1 width constraint caused additional text wrapping, increasing card height beyond the existing minimum.

**Controlling source:** Card class at `TestimonialsSection.tsx:17–22` (`min-h-[250px]`, `p-7 sm:p-8`), text at `:30`, attribution at `:31–38`, and grid at `:133`.

**Classification:** Current card geometry is measured; reference height is estimated.

### 3. Card distribution and rightward drift — High

The reference card row is estimated to occupy approximately x=104–788 native px. The final mapped card row occupies approximately x=104–889 native-equivalent px, with the third card ending substantially farther right.

| Measure | Reference estimate | Baseline | Final |
|---|---:|---:|---:|
| Card-grid width | ≈684 native px | 794.66 CSS px | 720 CSS px |
| Third-card left | ≈576 native px | ≈624 CSS px | ≈605 CSS px |
| Third-card right | ≈796 native px | ≈865 CSS px | ≈822 CSS px |

**Why it matters:** Stage 1 improved the left origin but did not make the entire card row match the reference's apparent compact editorial span. The final third card still extends beyond the estimated reference card boundary, while the cards themselves are narrower and taller.

**Controlling source:** `lg:col-span-7`, `max-w-[720px]`, `lg:ml-8`, grid gaps at `:133`, and existing animation transform.

**Classification:** Strongly supported by measured DOM boxes and raster estimate.

### 4. MRI/gallery horizontal relationship — High

| Measure | Reference estimate | Final mapped equivalent |
|---|---:|---:|
| MRI x | ≈1120 native px | ≈1047 native-equivalent px |
| MRI width | ≈430 native px | ≈563 native-equivalent px stage width |
| Gallery width | ≈380 native px | ≈557 native-equivalent px |

**Why it matters:** The current visual region occupies a wider and more leftward layout box than the approved reference estimate. This compresses the apparent separation between editorial and artwork regions, even though the image assets and art positioning are protected in Stage 1.

**Controlling source:** `TestimonialsSection.tsx:172–189`, especially the 5-column art track, `h-[620px]`, `lg:-mr-12`, and gallery `max-w-lg`.

**Classification:** Current stage/gallery values are measured; reference image bounds are estimated. This discrepancy is diagnostic only and must not be corrected in Stage 1B.

### 5. Editorial vertical landmarks — Medium/High

The final editorial group begins approximately 11 px higher in section-relative CSS coordinates than baseline because the altered width changes grid alignment and the tallest child relationship. Relative to the reference, the final heading and description are still approximately 15–25 px lower or higher depending on the exact visual boundary used.

| Element | Reference estimate | Baseline | Final |
|---|---:|---:|---:|
| Editorial top | ≈169 native px | ≈253.5 CSS px | ≈242.5 CSS px |
| Heading top | ≈252 native px | ≈281.5 CSS px | ≈270.5 CSS px |
| Description top | ≈355 native px | ≈363.5 CSS px | ≈352.5 CSS px |

**Why it matters:** The final left edge is closer to the reference, but the editorial stack remains tied to `items-center` in a grid whose art stack is taller. This makes vertical placement a side effect of the protected art height rather than a deliberate editorial landmark system.

**Controlling source:** `TestimonialsSection.tsx:119` grid `items-center`; editorial child at `:121`; section padding at `:89`.

**Classification:** Current geometry measured; reference landmarks estimated.

## 4. Parent Grid Assessment

The current desktop allocation is:

```text
lg:grid-cols-12
editorial: lg:col-span-7
artwork:   lg:col-span-5
gap:       64 px at lg
```

At 1536 px, after 128 px of horizontal padding and a 64 px gap, the approximate grid tracks are:

- Editorial track: approximately 795 px
- Artwork track: approximately 517 px

This confirms that the implementation is not a literal 7/5 split of the full inner width; the 64 px grid gap is removed before track sizing.

### Assessment

The 7/5 allocation is directionally plausible because the reference gives the editorial content more horizontal territory than the artwork. However, the current result is not compositionally equivalent to the reference because:

1. The editorial track is wider than the final constrained editorial child, leaving unused track capacity.
2. The artwork track plus its 620 px stage and 512 px gallery tray creates a tall and visually broad art column.
3. The 64 px gap is large relative to the compact reference separation.
4. The editorial child is vertically centered against the art stack, coupling its y-position to MRI/gallery height.

A different allocation such as 8/4 would give the editorial region more track width but would not by itself solve the oversized card height or art-stack height. A 6/6 allocation would likely make the cards narrower and worsen text wrapping. The reference appears closer to a controlled editorial width around 680–720 native-equivalent px and a visually narrower right art footprint than the raw 7/5 tracks provide.

**Conclusion:** The 7/5 split is a reasonable starting allocation, but it is not sufficient as the final reference geometry. The strongest future correction is not an arbitrary column-count change; it is to establish explicit editorial and art-region geometry, then retest whether 7/5 remains appropriate. No grid change was made in this diagnostic phase.

## 5. Card-Grid Assessment

### Why the card width changed

Stage 1 changed the editorial child width from approximately 794.66 px to 720 px and moved it 32 px right. The grid remains three columns with the same gaps:

- `lg:grid-cols-3`
- `gap-6` = 24 px
- `xl:gap-8` = 32 px at the 1536 primary viewport because 1536 is above the xl breakpoint

Approximate track arithmetic:

```text
Baseline: (794.66 - 2×32) / 3 ≈ 243.55 px
Final:    (720 - 2×32) / 3 ≈ 218.67 px
```

This matches the measured card widths closely.

### Why the card height increased

The card minimum height is 250 px, but the final cards measured approximately 287–289 px because content height exceeded the minimum. The contributors are:

| Contributor | Effect |
|---|---|
| Editorial width reduction | Less line width per card; more text wrapping |
| Three-column grid | Forces each testimonial into a narrow track |
| Existing 32 px gaps | Removes 64 px from the available row width |
| `min-h-[250px]` | Establishes a large minimum floor before content is added |
| `p-7 sm:p-8` | Leaves approximately 28–32 px padding on every side |
| `text-[13.5px] leading-6` | Six-pixel line rhythm increases wrapped-text height |
| Attribution block | Adds border, top padding, avatar, attribution, and location rows |
| Animation transform | Makes individual card bounding boxes differ slightly from static grid geometry |

The Stage 1 final width reduction therefore had an unintended card consequence: it brought the editorial container's outer width closer to the reference estimate while making the protected cards more vertically elongated.

### Smallest future correction set

For a later approved card stage, the smallest evidence-based sequence would be:

1. Preserve the Stage 1 editorial origin around x≈96 CSS px.
2. Establish the card-row target width before changing card internals.
3. Reduce card minimum height only after measuring the actual text content at the target width.
4. Reduce internal padding only if text-wrap measurements show it is necessary.
5. Re-evaluate the grid gap after card width is known.
6. Re-measure attribution placement and controls after card height is corrected.

The likely minimum change is a controlled reduction of `min-h-[250px]`, but this cannot be confirmed as sufficient without testing card text at the selected final grid width. No such change was made here.

## 6. Recommended Correction Sequence

This is a recommendation only; no implementation was started.

1. **Lock the comparison frame.** Use the 1672×941 reference and 1536×864 primary capture with the uniform 1.089 scale described above.
2. **Resolve section-height ownership.** Determine whether the next stage may establish a section frame independent of the protected art stack. Without this, vertical comparisons remain confounded.
3. **Set editorial landmarks.** Target the reference left edge and heading/description y-positions using measured section-relative coordinates.
4. **Decide the parent allocation.** Re-test 7/5 against explicit editorial and art target widths before changing column counts.
5. **Treat card geometry as a separate stage.** Restore sufficient horizontal card width, then measure text wrapping and reduce only the minimum height/padding/gap properties required by evidence.
6. **Only after editorial/card geometry is stable**, evaluate the protected right-side region in its separately authorized stage.
7. **Repeat both viewport captures** and record viewport dimensions, DPR, zoom, DOM boxes, and screenshots after every controlled change.

## 7. Protected Implementation Confirmation

### VERIFIED

No source files were modified during Stage 1B.

No changes were made to:

- `src/components/home/TestimonialsSection.tsx`
- `src/app/globals.css`
- Any component
- Animation code, triggers, keyframes, timing, or transitions
- Carousel grouping, ordering, auto-advance, pause/resume, or interaction behaviour
- MRI or gallery implementation
- SVG halo geometry or gradients
- Responsive breakpoints
- Dependencies
- Package configuration

The working tree already contained pre-existing modifications and untracked files. They were preserved and not reverted.

## Final Diagnostic Conclusion

Stage 1 improved the editorial left edge and constrained its outer width, but it did not reduce the overall section height. The principal new evidence is that the narrower editorial container caused the existing protected cards to wrap more and grow from approximately 266 px to approximately 289 px tall.

The next geometry decision should therefore not be another isolated horizontal adjustment. The correct sequence is to establish a stable section/editorial frame, then handle card proportions as an explicit later stage. The current 7/5 grid is a defensible starting point, but its raw tracks are being distorted by the large art stack, grid gap, and constrained child width.
