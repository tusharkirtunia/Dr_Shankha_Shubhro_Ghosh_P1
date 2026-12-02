# Testimonials Master Reconstruction Blueprint

**Status:** Complete audit and implementation plan only. No application source, CSS, assets, dependencies, animation, carousel, or configuration was modified.

## 1. Executive Summary

The active homepage Testimonials section is implemented in `src/components/home/TestimonialsSection.tsx`; the standalone `src/components/home/TestimonialCard.tsx` is not used by the current homepage path. The current desktop composition is a content-driven section with a 12-column parent grid, 7/5 editorial/art allocation, `items-center`, a 620 px MRI stage, and a 512 px gallery tray.

The decisive architectural problem is coupling: the editorial block is vertically centered against an artwork parent measuring approximately 820.5 px high. The artwork stack therefore determines section height and editorial y-position. The current section is 1044.5 px high at both authoritative desktop viewports.

The recommended future architecture is a **hybrid desktop composition**: retain a two-region layout concept, but give editorial and artwork independent constraints and vertical ownership. Keep the 7/5 split initially as a compatibility baseline, replace accidental vertical centering with explicit editorial landmark control, and permit the section to expand if content requires it. Do not force the section to equal either viewport height or the 941 px reference raster.

The next implementation must proceed in controlled stages: parent architecture, editorial landmarks, card outer geometry, card internals, artwork, halo, then integration. The current evidence does not justify a single large redesign.

## 2. Evidence and Current Architecture

### Inspected evidence

- `docs/TESTIMONIAL_VISUAL_FORENSIC_AUDIT.md`
- `docs/TESTIMONIAL_STAGE_1B_GEOMETRY_DIAGNOSIS.md`
- `docs/TESTIMONIAL_STAGE_1C_LAYOUT_ARCHITECTURE.md`
- `docs/TESTIMONIAL_STAGE_A_MEASUREMENT_BASELINE.md`
- Approved reference: `docs/design-references/testimonials-final-approved.png`
- Stage A captures and `measurements.json`
- `src/components/home/TestimonialsSection.tsx`
- `src/components/home/TestimonialCard.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`, `src/components/ui/Container.tsx`
- MRI/gallery assets and metadata

### Current component facts

`page.tsx` renders `TestimonialsSection` after `AboutSection`. The active section has:

- Section: `relative isolate overflow-hidden bg-surface-bg py-24 lg:py-28`.
- Halo: full-section SVG with two radial-gradient ellipses, `w-[112%]`, `h-[125%]`, `preserveAspectRatio="none"`.
- Wrapper: `max-w-[1536px] px-6 sm:px-12 lg:px-16`.
- Parent: `grid items-center gap-12 lg:grid-cols-12 lg:gap-16`.
- Editorial: `lg:col-span-7`, currently `max-w-[720px] lg:ml-8`.
- Artwork: `lg:col-span-5`.
- MRI stage: desktop `517.34×620` measured box, `fill`, `object-contain object-center`, `lg:-mr-12`.
- Gallery: max-width 512 px, padding 14 px, gap 12 px, three 4:3 thumbnail boxes.
- Cards: local function, `min-h-[250px]`, `p-7 sm:p-8`, active animation transform.

### Protected behaviours

The future implementation must preserve testimonial data, carousel grouping/order, auto-advance, pause/resume, controls, responsive visibility, keyboard behaviour, reduced-motion handling, animation keyframes/timing/transforms, image sources, and unrelated page sections.

## 3. Reference and Measurement Contract

### Dimensions and semantics

| Artifact | Verified dimensions | Meaning |
|---|---:|---|
| Approved reference | 1672×941 | Designer visual composition; section boundaries are not encoded |
| Primary viewport | 1536×864 | Browser viewport |
| Secondary viewport | 1672×941 | Browser viewport/reference-native size |
| Current DOM section | 1044.5 CSS px high | Complete element geometry, measured in browser |
| Stage A viewport captures | 1536×864 / 1672×941 | Viewport screenshots |
| Stage A section captures | 1536×1046 / 1672×1045 | Element screenshots; complete section raster |

The reference must not be interpreted as proof that the CSS section height is 941 px. Compare viewport compositions using uniform scale approximately `1672/1536 = 1.08854` and `941/864 = 1.08912`, or approximately 1.089. Compare DOM boxes relative to `#testimonials` top separately. Reference landmark geometry remains estimated unless directly measurable from a hard pixel boundary.

### Verified existing geometry

All y-values below are CSS pixels relative to `#testimonials` top.

| Element | 1536×864 | 1672×941 |
|---|---:|---:|
| Section | x=0, y=0, w=1536, h=1044.5 | x=0, y=0, w=1672, h=1044.5 |
| Section padding | 112 px top/bottom | 112 px top/bottom |
| Editorial | x=96, y=242.5, w=720, h=559.5 | x=164, y=242.5, w=720, h=559.5 |
| Eyebrow | x=96, y=242.5, w=720, h=16 | x=164, y=242.5, w=720, h=16 |
| Heading | x=96, y=270.5, w=720, h=66 | x=164, y=270.5, w=720, h=66 |
| Description | x=96, y=352.5, w=672, h=56 | x=164, y=352.5, w=672, h=56 |
| Card grid | x=96, y=440.5, w=720, h=289.5 | x=164, y=440.5, w=720, h=289.5 |
| Grid columns/gap | 218.656/218.672/218.672; gap 32 | same |
| Controls | x=96, y=762, w=720, h=40 | x=164, y=762, w=720, h=40 |
| Artwork parent | x=922.66, y=112, w=549.34, h=820.5 | x=990.66, y=112, w=549.34, h=820.5 |
| MRI stage | x=962.66, y=128, w=517.34, h=620 | x=1030.66, y=128, w=517.34, h=620 |
| Gallery | x=941.33, y=772, w=512, h=144.5 | x=1009.33, y=772, w=512, h=144.5 |

Cards are animated. Instantaneous 1536 boxes were approximately 217–218×287–289 with scale/translation matrices below 1 and positive translations. The grid box, not individual animated boxes, is the primary outer geometry measurement.

## 4. Approved Reference Analysis

The approved visual indicates:

- A spacious off-white editorial field on the left.
- Eyebrow and heading in the upper editorial region.
- Description beneath the heading.
- Three compact horizontal cards in a lower editorial band.
- A distinct right-side MRI environment.
- A smaller supporting gallery beneath/near the MRI.
- A sweeping off-white → pale mint → teal → deep teal composition.

Approximate native reference landmarks, not verified DOM facts:

| Element | x | y | w | h |
|---|---:|---:|---:|---:|
| Editorial visual field | ~98 | ~169 | ~784 | ~621 |
| Heading visible area | ~102 | ~252 | ~580 | ~82 |
| Description | ~104 | ~355 | ~600 | ~62 |
| Card row | ~104 | ~448 | ~684 | ~196 |
| Individual cards | ~220 wide | ~164 high | — | — |
| MRI visible estimate | ~1120 | ~150 | ~430 | ~610 |
| Gallery | ~1165 | ~737 | ~380 | ~104 |

These are visual estimates. The reference does not prove section start/end, hidden padding, DOM boxes, or exact visible MRI segmentation.

## 5. Parent Layout Alternatives

| Alternative | Expected geometry | Advantages | Disadvantages/risks | Recommendation |
|---|---|---|---|---|
| Existing 7/5 + `items-center` | ~795/517 tracks, 64 px gap, editorial centered in 820.5 px art parent | Minimal structural change | Couples y-position and section height to art; leaves editorial child constrained inside track | Baseline only |
| 7/5 + independent constrained children | Same tracks, explicit editorial width/y ownership, artwork independently aligned | Smallest compatible transition; preserves responsive structure | Unused track space possible; requires deliberate alignment | Recommended first architecture |
| Explicit CSS tracks | Direct widths/gap and alignment | Most precise desktop control | More breakpoint-specific logic; higher regression risk | Recommended if transitional approach cannot meet targets |
| 8/4 | Wider editorial, narrower art | More card room | Current 517 px stage/gallery may overflow or compress | Not recommended before artwork authorization |
| 6/6 | Balanced tracks | Simple | Narrower editorial cards and more wrapping | Reject |

### Recommended architecture

Use a hybrid desktop layout:

1. Keep two regions and existing responsive stack below `lg`.
2. Retain 7/5 initially so artwork remains viable.
3. Constrain editorial to approximately 680–720 px and maintain the Stage 1 x-origin around 96 px at 1536.
4. Give editorial vertical positioning explicit ownership rather than relying on `items-center`.
5. Keep artwork independently constrained and allow it to determine minimum required height only when content actually requires it.
6. Use a desktop section `min-height`/visual frame only after measuring the protected art stack; permit expansion rather than clipping.
7. Preserve current tablet/mobile breakpoints unless a later implementation stage proves a required change.

The architecture must not simply switch to `items-start`; that would move all editorial landmarks together. Instead, use explicit editorial stack positioning and measured internal spacing.

## 6. Editorial Positioning Strategy

### Current mathematical relationships

Current editorial relationships are coherent internally:

- Eyebrow bottom 258.5 → heading top 270.5: 12 px.
- Heading bottom 336.5 → description top 352.5: 16 px.
- Description bottom 408.5 → grid top 440.5: 32 px.
- Grid bottom 730 → controls top 762: 32 px.

The primary failure is not all spacing. It is the editorial block's absolute y-origin and the oversized card height.

### Resolved target strategy

Do not adopt the earlier bands as simultaneous hard requirements. Recommended target bands at 1536, relative to section top:

| Landmark | Recommended target band | Reason |
|---|---:|---|
| Editorial top/eyebrow | 215–245 | Current 242.5 is close enough to avoid moving the whole block prematurely |
| Heading top | 243–273 | Preserve 12 px eyebrow relationship |
| Description top | 325–355 | Preserve 16 px heading relationship; current 352.5 is acceptable |
| Card grid top | 405–445 | Keep 32 px relationship after description; exact y depends on final description height |
| Controls top | card-bottom + 24–32 | Derived, not independently forced |

At 1672, preserve the same local y-coordinates and add the outer x-centering offset of 68 px to horizontal coordinates. These bands intentionally prioritize internal consistency over the earlier eyebrow 190–205 target, which conflicts with the current near-aligned heading/description and would require independent eyebrow movement.

If the reference visual proves the eyebrow must be higher, move only the eyebrow through a later authorized editorial treatment; do not move the whole editorial block blindly.

## 7. Card Outer Geometry

### Candidate calculations

For three equal cards:

```text
row width = 3 × card width + 2 × gap
```

| Card width | Gap | Total row width | Assessment |
|---:|---:|---:|---|
| 210 | 20 | 670 | Compact, likely too narrow for current text |
| 215 | 20 | 685 | Good reference-scale candidate |
| 218.67 | 32 | 720 | Current Stage 1 geometry |
| 220 | 20 | 700 | Good upper compact candidate |
| 220 | 24 | 708 | Slightly wider candidate |
| 225 | 20 | 715 | More readable, less compact |

### Recommendation

Use a target row range **685–700 px**, with **215–220 px cards** and **20 px gaps** as the preferred candidate. This is not a card-internal implementation decision yet. The current 720/32 arrangement makes cards approximately 218.67 wide but increases total row width and leaves 289.5 px of height due to content/padding.

At both desktop viewports, preserve internal dimensions rather than scaling with viewport width:

- 1536: row x≈96, width 685–700.
- 1672: row x≈164, width 685–700.

The third card must remain inside the editorial composition; no negative margins or absolute positioning should be used.

## 8. Card Internal Proportions

### Active card rules

The active local card has:

- Minimum height: 250 px.
- Padding: 32 px at desktop.
- Quote icon: large serif glyph, approximately 48 px text size.
- Rating: small text stars.
- Testimonial: 13.5 px, line-height 24 px, margin-top 12 px.
- Attribution: top border, 14 px top padding, 32 px avatar, 12 px gap.
- Radius: 24 px.
- Third card: 2 px teal border and stronger shadow.

### Compatibility conclusion

The proposed 155–180 px reference card height is **not compatible** with the current content, 32 px padding, attribution block, and 250 px minimum. It is also not safe to shorten content or hide attribution. The current 215–220 px width will wrap text; therefore a compact card requires a later internal-proportions stage.

### Recommended internal specification for later implementation

This is a planning target, not an approved change:

- Padding: measure candidates around 20–24 px before selecting.
- Body type: retain readable minimum around 13–14 px; do not reduce solely for height.
- Line-height: retain approximately 20–24 px depending on line count.
- Quote icon: reduce only if it demonstrably consumes excessive vertical space.
- Avatar: retain 32 px unless reference evidence requires smaller.
- Attribution: preserve border and readable attribution/location.
- Minimum height: remove or reduce only after actual text-line calculations; allow content to define height.
- Equal heights: use equal row height if the reference cards align, but do not clip content.

Required method: calculate actual line counts at each candidate width using browser DOM, then choose the smallest readable geometry. No exact compact height can be claimed before that test.

## 9. MRI and Gallery Composition

### Asset facts

| Asset | Source metadata |
|---|---:|
| Sagittal MRI | 1536×1024, 3:2 |
| Axial | 1254×1254 |
| Angiography | 1254×1254 |
| PET | 1254×1254 |

The runtime Next/Image natural dimensions vary with optimization; they must not replace source metadata.

### Current measured artwork

- Artwork parent: 549.34×820.5, padding 16.
- MRI stage/image element: 517.34×620.
- `object-fit: contain`, `object-position: center`.
- Gallery: 512×144.5, padding 14, gap 12.
- Thumbnails: approximately 152.67×114.5, 4:3, `object-cover`.

### Recommended artwork specification

Later artwork stage target, based on reference estimates:

- Keep a right-biased MRI visual footprint approximately 395–430 px wide and up to 610 px high, but measure actual non-background pixels before selecting stage dimensions.
- Treat MRI stage, image-element bounds, source-content bounds, and drop-shadow bounds as separate measurements.
- Keep gallery beneath/near the MRI rather than creating a detached panel.
- Initial gallery target: approximately 350–400×95–110 px, with thumbnail widths around 105–120 px and 4:3 boxes, subject to pixel comparison.
- Maintain a compact tray, subtle border/background, and no collision with editorial content.
- At 1672, preserve internal artwork dimensions and shift with centered wrapper rather than scaling indiscriminately.

### Reliable visible MRI measurement method

A later audit/implementation harness should render the image against a known background, capture the MRI stage at device scale 1, and segment pixels using a documented colour/alpha threshold. It must separately report:

1. Stage box.
2. Image element box.
3. Non-background source-content box.
4. Drop-shadow envelope.
5. Halo/background contribution.

The current DOM cannot provide the visible MRI bound reliably; this remains unresolved.

## 10. Halo Reconstruction Strategy

### Current halo

`TestimonialsSection.tsx:97–116` uses:

- Full-section absolute clipping wrapper.
- SVG `-right-[22%]`, `w-[112%]`, `h-[125%]`, vertically centered.
- `viewBox="0 0 1400 1000"`, `preserveAspectRatio="none"`.
- Outer ellipse `cx=850 cy=500 rx=760 ry=610`.
- Light ellipse `cx=510 cy=475 rx=570 ry=470`.
- Radial gradients from deep teal through mint to transparent.

This explains the broad central turquoise field: the ellipses exceed the viewport, are non-uniformly stretched, overlap the editorial region, and use diffuse transparent stops.

### Viable architectures

| Approach | Benefits | Risks | Recommendation |
|---|---|---|---|
| SVG ellipses | Explicit geometry, repeatable shapes | `preserveAspectRatio=none` can distort; large paths are hard to tune | Good if geometry is bounded and aspect-preserving |
| CSS radial gradients | Easy responsive colour placement | Weak control over hard ellipse boundaries; can become diffuse field | Good for subtle illumination, not sole composition |
| Nested CSS elliptical layers | Simple layered geometry | Responsive clipping and boundary control can be fragile | Viable for secondary layers |
| Hybrid SVG + CSS | SVG defines broad geometry; CSS adds restrained illumination | More layers to debug | Recommended |

### Recommended halo plan

In a later authorized stage:

1. Preserve off-white editorial background as the base.
2. Use a bounded sweeping elliptical composition anchored primarily to the artwork region, not a full-section oversized field.
3. Prefer `preserveAspectRatio="xMidYMid meet"` or explicitly controlled geometry over unrestricted non-uniform stretching.
4. Use nested layers: pale mint transition, teal illumination, deep teal focal environment behind MRI.
5. Keep the deep teal centroid behind/right of MRI; avoid mint covering the whole editorial field.
6. Clip only at the section boundary; avoid unexpected body overflow.
7. Use CSS glow only as a subordinate soft layer.
8. Validate at both desktop sizes and tablet/mobile before adjusting colour stops.

No halo change is authorized in this audit.

## 11. Consolidated Geometry Specification

Values are CSS pixels relative to the top of `#testimonials`. “Verified” is current implementation; “estimate” is from the reference; “target” is a future recommendation, not validated.

### 1536×864 primary

| Component | Verified current | Reference estimate mapped/observed | Recommended target |
|---|---:|---:|---:|
| Section | 1536×1044.5; padding 112 | viewport composition 1536×864 after scale; section boundary unknown | hybrid min frame ~900–960, expandable; padding derived from landmarks |
| Parent | tracks ~795/517, gap 64, `items-center` | editorial dominates, artwork right-biased | 7/5 baseline with independent child constraints; explicit editorial y-owner |
| Editorial | x=96, y=242.5, 720×559.5 | x≈90–100 equivalent; visual field ~720–784 | x≈96, width 685–720; y strategy independent |
| Eyebrow | y=242.5, h=16 | y estimate ~190–205 native, uncertain | y≈215–245; preserve relation unless raster proves otherwise |
| Heading | y=270.5, h=66 | y estimate ~235–260 equivalent | y≈243–273, h determined by typography |
| Description | y=352.5, 672×56 | y estimate ~330–355 | y≈325–355, width 600–640 |
| Card grid | x=96, y=440.5, 720×289.5 | row estimate ~684×196 native | x≈96, y≈405–445, width 685–700; height derived |
| Cards | ~218×287–289 animated | ~220×164 estimate | 215–220 wide; compact height only after content test |
| Controls | x=96, y=762, 720×40 | y estimate ~650+ | derived from card bottom +24–32 |
| MRI stage | x=962.66, y=128, 517.34×620 | visible estimate ~430×610 | separately constrained stage; visible bound segmentation required |
| Gallery | x=941.33, y=772, 512×144.5 | ~380×104 estimate | ~350–400×95–110 later |
| Halo | full-section stretched SVG | sweeping layered field | bounded artwork-anchored hybrid |

### 1672×941 secondary

Preserve the same internal widths/heights and add the centered-wrapper offset of approximately 68 px to horizontal positions:

| Component | Recommended target |
|---|---:|
| Editorial x | approximately 164; width 685–720 |
| Eyebrow/heading/description/card/control y | same local bands as primary, relative to section top |
| Card row | x≈164, width 685–700 |
| Artwork | preserve independently constrained footprint; x shifts with wrapper/art alignment |
| Gallery | same target dimensions as primary, not viewport-scaled |
| Section | same hybrid strategy; expandable, not fixed to 941 |

## 12. Mathematical Consistency Check

### Horizontal

Using the recommended candidate `card width=215`, `gap=20`:

```text
3×215 + 2×20 = 685 px
```

This fits within a 685–720 px editorial region. With `card width=220`, `gap=20`:

```text
3×220 + 2×20 = 700 px
```

Both candidates fit without overflow. The current 720/32 arithmetic is:

```text
3×218.67 + 2×32 ≈ 720 px
```

Artwork must remain outside the editorial row; the parent must reserve art width independently. At 1536, current inner width is 1408; current gap is 64; tracks total approximately 1312, leaving no accidental overlap. Any future explicit track must satisfy:

```text
editorial track + gap + artwork track <= inner width
```

### Vertical

Current stack:

```text
card grid top 440.5 + grid height 289.5 + control margin 32 = controls top 762
```

Therefore controls cannot be at 650–700 while cards retain current height and top. If target card height is 180 and grid top is 430:

```text
controls top = 430 + 180 + 24 = 634
```

If target control top is approximately 650, either card height is approximately 196 with 24 px margin, or grid top must move lower. Priority recommendation: preserve readable content first, then choose card height, then derive controls. Do not hard-code controls independently.

Artwork current bottom:

```text
MRI top 128 + 620 = 748
Gallery top 772 + 144.5 = 916.5
Bottom padding 112 => section bottom 1028.5 plus rounding/layout contribution ≈1044.5
```

A hard 900–960 section frame conflicts with the current gallery stack. Priority: no clipping and no image/gallery corruption; section must expand until artwork is separately authorized.

### Responsive

At 1672, the 1536-wide max wrapper is centered with approximately 68 px additional x inset. At widths below `lg`, current layout stacks editorial and artwork; below `sm`, card visibility changes via existing state logic. Future desktop changes must not alter those branches without explicit authorization.

## 13. Responsive Strategy

Preserve existing breakpoints as the default:

- `<640`: one visible card, stacked layout.
- `640–1023`: two visible cards and stacked editorial/art regions.
- `>=1024`: three visible cards and two-region grid.
- `>=1280`: larger card gap currently becomes 32 px.

Recommended future behaviour:

- Desktop receives independent editorial/art constraints.
- Tablet retains stacked order and content-driven height.
- Mobile retains one-card carousel visibility and existing controls.
- No horizontal overflow; section clipping remains section-local.
- Do not scale desktop fixed widths into mobile; let existing responsive width rules apply.

## 14. Functional Regression Checklist

After each implementation stage:

- [ ] Homepage loads without console/page errors.
- [ ] Testimonials section is present and `id="testimonials"` remains unchanged.
- [ ] Existing testimonial content remains unchanged.
- [ ] Carousel groups and order remain unchanged.
- [ ] Previous/next controls work.
- [ ] Dot navigation works.
- [ ] Auto-advance remains 5 seconds unless already changed by user code.
- [ ] Mouse hover pauses and leaving resumes.
- [ ] Focus pauses and blur handling remains correct.
- [ ] Keyboard focus reaches cards and controls.
- [ ] Reduced-motion behaviour remains intact.
- [ ] Animation keyframes/timing/delays/transforms are unchanged.
- [ ] Three/two/one card responsive visibility remains correct.
- [ ] MRI and gallery assets load from existing paths.
- [ ] No image source or object-fit changes occur outside authorized artwork stage.
- [ ] No horizontal overflow at both desktop viewports and representative tablet/mobile sizes.
- [ ] Full viewport and element screenshots are captured and metadata verified.
- [ ] DOM boxes are recorded relative to section top.

## 15. Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Reference section boundary unknown | False section-height target | Compare visible landmarks; do not equate 941 with CSS height |
| Card content differs from design source | Exact compact height impossible | Use actual content line counts; preserve readability |
| Animation transforms contaminate boxes | Wrong card geometry conclusions | Use grid layout box and record transform matrices |
| MRI visible pixels unavailable in DOM | Wrong size/position claims | Pixel segmentation with documented thresholds |
| Art stack controls section height | Editorial y drift | Independent editorial alignment and expandable frame |
| Halo field overwhelms editorial | Poor visual similarity | Anchor halo to artwork and validate colour centroid |
| Changing grid count breaks artwork | Overflow/compression | Test 7/5 constrained architecture first |
| Stage screenshots semantically ambiguous | Invalid comparisons | Verify PNG metadata and capture operation every time |

## 16. Recommended Implementation Sequence

### 1. Parent layout architecture

- **Files:** `src/components/home/TestimonialsSection.tsx` only.
- **Responsibilities:** independent editorial/art constraints; preserve responsive stack.
- **Protected:** animation, carousel, cards internals, images, halo.
- **Dependency:** none.
- **Acceptance:** no overflow; editorial x/width targets at both viewports; section height does not regress unexpectedly.
- **Tests/screenshots:** both viewport/full section/editorial/art captures; DOM JSON.

### 2. Editorial positioning

- **Files:** `TestimonialsSection.tsx`.
- **Responsibilities:** explicit editorial top and internal landmarks.
- **Protected:** card internals, art, halo, handlers.
- **Dependency:** parent architecture.
- **Acceptance:** y-bands measured relative to section top; spacing relationships coherent.
- **Tests:** heading/description/card/control boxes and computed styles.

### 3. Card outer geometry

- **Files:** `TestimonialsSection.tsx` active grid wrapper.
- **Responsibilities:** row width, columns, gaps.
- **Protected:** card internals and animation.
- **Dependency:** editorial geometry.
- **Acceptance:** arithmetic matches measured columns; row remains inside editorial region.
- **Tests:** grid template and line-wrap capture.

### 4. Card internal proportions

- **Files:** `TestimonialsSection.tsx` local card only.
- **Responsibilities:** min-height/padding only after content calculations.
- **Protected:** content, carousel, animation.
- **Dependency:** stable card outer geometry.
- **Acceptance:** readable text, no clipping, compact cards, controls derived from card bottom.
- **Tests:** DOM line counts, card boxes, keyboard/focus, carousel.

### 5. MRI/gallery composition

- **Files:** `TestimonialsSection.tsx`.
- **Responsibilities:** authorized stage/gallery geometry and alignment.
- **Protected:** assets and content.
- **Dependency:** parent and editorial stability.
- **Acceptance:** stage/image/visible pixel/gallery bounds separately measured; no collision.
- **Tests:** pixel segmentation plus DOM boxes and responsive captures.

### 6. Halo reconstruction

- **Files:** `TestimonialsSection.tsx`; `globals.css` only if explicitly required.
- **Responsibilities:** bounded layered halo and colour distribution.
- **Protected:** content, motion, carousel, assets.
- **Dependency:** artwork position finalized.
- **Acceptance:** off-white editorial field, controlled mint transition, teal/deep teal artwork environment, no central turquoise takeover.
- **Tests:** pixel-region comparison at both desktop viewports and responsive checks.

### 7. Final integration/refinement

- **Files:** only authorized testimonial files.
- **Responsibilities:** integration, tolerances, no unrelated cleanup.
- **Acceptance:** build, console, functional regression, responsive checks, screenshot metadata, DOM measurements, reference comparison report.

## 17. Outstanding Uncertainties

1. Exact top/bottom of the reference Testimonials section is unknown.
2. Reference MRI visible pixels cannot be measured reliably without segmentation.
3. Reference card height is an estimate and may reflect different text/content.
4. The current active card data and approved reference copy may not be identical.
5. Whether 7/5 constrained children can meet the final art footprint remains unvalidated until artwork is authorized.
6. The exact desktop section frame must be established experimentally without clipping the current art stack.
7. Halo target colour centroid and boundary require pixel comparison after implementation.
8. The Stage A screenshot captures are valid evidence, but section-element and viewport semantics must continue to be recorded separately.

## 18. Final Readiness Assessment

The planning/audit phase is complete and sufficiently detailed for controlled implementation. It is **not** evidence that the final design is visually accurate. The recommended build should begin with parent/editorial architecture and use the Stage A harness after every small change.

The most important implementation decisions are:

1. Do not equate reference height with CSS section height.
2. Do not move the entire editorial block upward to fix one eyebrow estimate.
3. Keep 7/5 as the initial compatible parent allocation, but give editorial and artwork independent constraints.
4. Derive controls from card geometry; do not independently force their y-position.
5. Treat card height as a content/readability problem, not only a CSS height problem.
6. Separate MRI stage, image element, visible pixels, shadow, gallery, and halo measurements.
7. Reconstruct the halo only after artwork geometry is stable.
8. Verify both 1536×864 and 1672×941 with exact viewport metadata and screenshots.

No application source files were modified. No dependencies were installed. No commit or push was performed. The project is ready for a controlled building phase, subject to the unresolved measurements and acceptance criteria above.
