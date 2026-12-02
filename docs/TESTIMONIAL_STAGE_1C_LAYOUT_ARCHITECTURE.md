# Testimonials Reconstruction — Stage 1C
## Layout Architecture Proposal and Geometry Specification

**Status:** Planning and investigation only. No application source or styling was modified. The proposal is not visually validated until implemented and captured in a browser.

## 1. Measurement Consistency Findings

### Inspected inputs

The following were inspected for this proposal:

- `docs/TESTIMONIAL_STAGE_1B_GEOMETRY_DIAGNOSIS.md`
- `docs/design-references/testimonials-final-approved.png`
- `src/components/home/TestimonialsSection.tsx`
- `src/components/home/TestimonialCard.tsx`
- `src/app/globals.css`
- Stage 0, Phase 0.5, and Stage 1 screenshot files under `docs/design-references/viewport-verification/`

### Important source distinction

`src/components/home/TestimonialCard.tsx` is **not the component rendered by the current homepage Testimonials section**. The active card implementation is the local `TestimonialCard` function in `src/components/home/TestimonialsSection.tsx:11–41`. The standalone `TestimonialCard.tsx` is an older/different component and must not be used as evidence for current homepage geometry.

### Actual file dimensions

| File | Dimensions | What it contains |
|---|---:|---|
| Approved reference | 1672 × 941 | A composed visual reference frame; section boundary is not encoded as DOM metadata |
| Stage 1 baseline 1536 section | 1536 × 864 | A viewport-sized browser capture, not a complete element capture |
| Stage 1 final 1536 section | 1536 × 864 | A viewport-sized browser capture, not a complete element capture |
| Phase 0.5 element capture | 1536 × 1046 / 1672 × 1045 | Full Testimonials element captures, according to prior capture and metadata |
| Stage 1 element-named captures | Naming is inconsistent across files | Must verify metadata before use; filenames alone are not authoritative |

The Stage 1B report incorrectly treated the files named `stage-1/...-section.png` as if they were complete section-element captures while also recording them as 1536×864. Their actual PNG metadata is 1536×864. Therefore, for this proposal, they are treated as **viewport-sized captures**. The actual complete section geometry comes from browser DOM measurements, not from those raster dimensions.

### What the approved reference contains

The approved PNG is a single 1672×941 composed visual frame. It has no HTML section boundary, DOM box, or metadata identifying the precise start/end of the Testimonials section. It should therefore be treated as a **viewport composition**, not automatically as a complete CSS section capture of exactly 941 px height.

The reference's likely visual frame is the authoritative arrangement of header/editorial/artwork elements. The exact section start/end and invisible padding cannot be measured reliably from pixels alone. Visible landmarks—heading, cards, MRI, and gallery—can be estimated; blank margins and soft halo boundaries are less reliable.

### What the website screenshots contain

The Stage 1 baseline/final 1536×864 files contain one viewport-sized raster at the requested primary viewport dimensions. They are not complete section captures. The section itself was measured in the browser as approximately **1044.5 CSS px** high.

The complete section can only be compared using either:

1. A browser element screenshot whose metadata equals the full section box, or
2. DOM geometry normalized into a common coordinate system.

The Stage 1B report's use of a 1.089 scale between 1536×864 and 1672×941 is valid for comparing viewport frames, but not for claiming that the current 1044.5 px section equals the reference's 941 px frame.

### Correct comparison methodology

Use two comparisons separately:

**A. Viewport composition comparison**

- Reference: 1672×941.
- Website primary: 1536×864.
- Scale website raster by `1672/1536 ≈ 1.08854` horizontally and `941/864 ≈ 1.08912` vertically; use approximately 1.089 uniform scaling.
- Align the top-left of the viewport frame only if the reference's top-left is confirmed to represent the same page section origin.
- Compare visible landmarks, not presumed section boundaries.

**B. DOM geometry comparison**

- Record browser boxes relative to `#testimonials.getBoundingClientRect().top`.
- Compare those boxes against reference visual estimates expressed in reference-native pixels.
- Do not scale the DOM section height to 941 unless the reference section boundary is independently established.
- Use complete element screenshots only for visual texture and composition, not to infer invisible CSS boundaries.

### Reliable versus estimated reference measurements

| Measurement type | Reliability |
|---|---|
| Native reference raster dimensions | Exact |
| Approximate visible heading/card/MRI bounds | Medium; manually estimated from pixels |
| Soft halo boundary | Low/medium; gradient has no hard edge |
| Reference section start/end | Unknown unless separately annotated |
| Current browser DOM boxes | High; measured with `getBoundingClientRect()` |
| Current screenshot dimensions | Exact from PNG metadata |
| Current visual content inside screenshot | High for visible pixels; not equivalent to DOM section height |

## 2. Recommended Section Architecture

### A. Section frame recommendation: hybrid responsive composition

Recommend a **hybrid responsive architecture**:

- Desktop: a controlled composition frame with a desktop `min-height` or `min-block-size` tied to the intended visual stage, while allowing content to expand if card content requires it.
- Mobile/tablet: retain content-driven height and current responsive stacking behaviour.
- Do not set desktop height to 864 px merely because the primary viewport is 864 px.
- Do not assume the reference's 941 px image height is the CSS section height.

The desktop frame should be derived from the vertical landmarks and protected artwork constraints. A practical initial target is a **section visual frame around 900–960 CSS px**, subject to browser validation, with overflow/content expansion permitted. This is a proposal range, not an implementation value.

Rationale:

- Current content-driven section height is 1044.5 px because the art stack is 620 px plus gallery and padding.
- The reference presents a deliberate one-screen composition, but does not prove a 941 px CSS section.
- A hybrid frame prevents the editorial stack from being vertically positioned only by the artwork's height.
- Mobile and tablet must not inherit a desktop frame that creates excessive empty space or clipping.

### B. Parent grid alternatives

| Architecture | Advantages | Disadvantages | Assessment |
|---|---|---|---|
| Existing 7/5, 64 px gap | Simple, editorial gets majority; preserves current structure | Raw art track remains broad/tall; editorial y-position coupled through `items-center`; 64 px gap consumes space | Viable baseline, not final by itself |
| 8/4, 64 px gap | More editorial width; cards can be wider | Art track becomes too narrow for current 517 px stage/gallery; may force overflow or image compression | Not recommended while art is protected |
| Explicit CSS tracks | Directly controls editorial and art widths; gap can be tuned; less dependent on 12-column arithmetic | More breakpoint-specific logic; needs careful mobile fallback | Recommended architecture |
| Independent constrained regions inside 7/5 | Preserves broad parent structure while setting editorial/art max widths and alignment independently | Can leave intentional unused track space; requires explicit alignment rules | Recommended transitional option |
| 6/6 | Balanced image/text tracks | Editorial cards become narrower; worsens wrapping and card height | Not recommended |

### Recommended parent architecture

Use an explicit desktop composition within the existing section:

- Keep a two-region layout concept.
- Prefer independent editorial and artwork constraints over changing to 8/4.
- Establish an editorial composition width around **680–720 CSS px at 1536** and an art-region visual footprint around **430–480 CSS px**, while allowing the art stage itself to remain separately controlled in its authorized stage.
- Use a smaller inter-region gap target than the current 64 px only if browser comparison proves the reference separation is smaller.
- Avoid arbitrary absolute positioning.
- Use `items-start` or an explicit editorial block alignment in a later authorized stage so editorial y-landmarks are not determined by the art stack.

Because artwork geometry is protected at this stage, this is an architecture proposal, not a request to change current art dimensions now.

### C. Editorial layout specification

The editorial region should be a deliberate vertical stack:

1. Eyebrow landmark at the section's upper editorial start.
2. Heading with a fixed maximum line width independent of artwork height.
3. Description with an explicit readable max width.
4. Card row at a measured vertical offset below the description.
5. Carousel controls at a measured offset below the card row.

The region should not use vertical centering against the full artwork column as its primary positioning mechanism. The target should be established relative to the section frame and top padding.

Proposed primary desktop landmarks, relative to the top of the Testimonials section:

- Editorial left edge: **96 CSS px**.
- Editorial outer width: **680–720 CSS px**.
- Eyebrow top: **approximately 190–205 CSS px**.
- Heading top: **approximately 235–260 CSS px**.
- Description top: **approximately 330–355 CSS px**.
- Card grid top: **approximately 420–455 CSS px**.
- Controls top: **approximately 650–700 CSS px**, after card geometry is corrected.

These are target bands, not validated dimensions.

## 3. Card-Row Geometry Specification

The approved raster shows three horizontally arranged, relatively short cards. The current Stage 1 final row is too tall and became narrower after the editorial max-width was introduced.

### Recommended outer geometry

At the 1536×864 primary viewport:

- Card-row target width: **approximately 680–700 CSS px**.
- Individual card target width: **approximately 210–220 CSS px**.
- Horizontal gap: **approximately 18–24 CSS px**.
- Target outer card height: **approximately 155–180 CSS px**, subject to actual content and approved card styling decisions.
- Card row should begin approximately **28–36 CSS px** below the description.
- Controls should begin approximately **24–36 CSS px** below the card row.

The card-height target is especially uncertain because the reference content typography and card internals may not correspond exactly to the current data. It is an outer visual target only.

### Current constraints to account for

Current active cards in `TestimonialsSection.tsx` use:

- `min-h-[250px]`.
- `p-7 sm:p-8`.
- `text-[13.5px] leading-6`.
- Attribution border and padding.
- A 32×32 avatar.
- Three columns with `xl:gap-8`.

At the Stage 1 final width of 720 px, approximate track arithmetic is:

```text
(720 - 2×32) / 3 ≈ 218.7 px
```

This explains the approximately 218 px measured card widths. Text wrapping then increases content height beyond the 250 px minimum, producing approximately 287–289 px cards.

### Smallest future change set

Do not change these in Stage 1C. In a later authorized card stage:

1. Lock the outer row width and gap.
2. Measure text line counts at the target width.
3. Reduce `min-h` only as far as content permits.
4. Reduce padding only if the target card still exceeds the reference height.
5. Recheck attribution and controls.

The current standalone `src/components/home/TestimonialCard.tsx` should not be modified for this homepage reconstruction because it is not the active rendered card.

## 4. Artwork-Region Geometry Specification

The current artwork region is controlled by `TestimonialsSection.tsx:172–222`:

- Art parent: `lg:col-span-5`.
- MRI stage: `h-[620px]` at desktop.
- MRI uses `fill`, `object-contain`, `object-center`, and `lg:-mr-12`.
- Gallery tray: `max-w-lg` = 512 px, 14 px padding, 12 px gaps, 4:3 thumbnail boxes.

### Proposed target footprint

At 1536×864, using the reference estimate from Stage 1B:

- MRI visible visual target: approximately **x=1120–1550 native-equivalent**, **y=150–760**, width around **430 px**, height around **610 px**.
- Supporting gallery: approximately **x=1165–1545**, **y=737–841**, width around **380 px**, height around **104 px**.
- Artwork visual footprint should be right-biased and should not consume editorial card width.

These are reference estimates, not DOM targets. The current stage box of approximately 517×620 CSS px and gallery tray of 512×144.5 CSS px are measured implementation geometry. Artwork correction belongs to a later authorized stage and must not be folded into the parent/editorial stage without approval.

## 5. Complete Proposed Target Geometry Table

All current values below are measured at the **1536×864 primary browser viewport**, relative to the top of `#testimonials`, unless marked otherwise. Reference values are estimates in the **1672×941 reference-native coordinate system**. Proposed targets are expressed in **1536 CSS px** so they can be implemented and measured directly at the primary viewport.

| Element | Reference estimate, 1672-native | Current measured, 1536 CSS | Proposed target, 1536 CSS | Difference from current | Confidence | Controlling source |
|---|---:|---:|---:|---:|---|---|
| Section frame | viewport composition 1672×941; section bounds unknown | section h≈1044.5 | hybrid desktop frame ≈900–960, expandable | −84.5 to −144.5 px if content permits | Medium | section `py-24 lg:py-28`; art stack |
| Editorial container | x≈98, w≈784 estimate | x=96, w=720, h≈559.5 | x≈96, w≈680–720 | 0 to −40 w | Medium/high | `lg:ml-8`, `max-w-[720px]`, parent grid |
| Eyebrow | x≈104, y≈207, visible w≈200 | x=96, y≈242.5, line box w=720, h=16 | x≈96, y≈190–205, visible line content measured separately | y −37.5 to −52.5 | Medium | editorial top alignment, margin-bottom |
| Heading | x≈102, y≈252, visible w≈580, h≈82 | x=96, y≈270.5, line box w=720, h=66 | x≈96, y≈235–260, max line width ≈560–620 | y −10.5 to −35.5 | Medium | `text-[52px]`, line-height, editorial stack |
| Description | x≈104, y≈355, w≈600, h≈62 | x=96, y≈352.5, w=672, h=56 | x≈96, y≈330–355, max width ≈600–640 | width −32 to −72 | Medium | `max-w-2xl`, margin-top |
| Card grid | x≈104, y≈448, w≈684, h≈196 | x=96, y≈440.5, w=720, h≈289.5 | x≈96, y≈420–455, w≈680–700, h≈155–180 after card stage | h −109.5 to −134.5 | Medium/low for height | grid margin/gap; card constraints |
| Card 1 | x≈104, y≈448, w≈220, h≈164 | x≈99, y≈443, w≈218, h≈289 | x≈96–100, y≈420–455, w≈210–220, h≈155–180 | h −109 to −134 | Medium/low | grid tracks; card `min-h`, padding |
| Card 2 | x≈340, y≈448, w≈220, h≈164 | x≈352, y≈445, w≈218, h≈288 | x≈330–345, y aligned, w≈210–220, h≈155–180 | x −7 to −22; h −108 to −133 | Medium/low | grid gap and row width |
| Card 3 | x≈576, y≈448, w≈220, h≈164 | x≈605, y≈447, w≈217, h≈287 | x≈564–590, y aligned, w≈210–220, h≈155–180 | x −15 to −41; h −107 to −132 | Medium/low | grid gap and row width |
| Carousel controls | reference estimate x≈104, y≈650, w≈210, h≈42 | exact Stage 1 DOM box not recorded in prior table; follows grid with `mt-8` | x≈96, y≈650–700, h=40 | requires direct baseline capture | Medium | controls `mt-8`, card row height |
| MRI stage | visual x≈1120 native; stage not identifiable | x≈962.66 relative document; w≈517.34, h=620 | later target visual footprint; stage should not be changed in Stage 1C | none now | High current / low target | art parent, stage h, `lg:-mr-12` |
| MRI visual | x≈1120, y≈150, w≈430, h≈610 estimate | image fills 517×620 stage with contain; intrinsic visual bounds not separately measured | approximately x≈1030–1420 CSS, y≈140–700, visual w≈395–430 | artwork-stage dependent | Low/medium | `Image fill`, `object-contain`, source ratio |
| Supporting gallery | x≈1165, y≈737, w≈380, h≈104 estimate | x≈941.33 relative document; w=512, h=144.5 | later target tray ≈350–400×95–110 | −112 to −162 w; −34 to −49 h | Medium | gallery `max-w-lg`, padding, gaps, thumbnail ratio |

### Secondary viewport target

At 1672×941, the max-width wrapper introduces approximately 68 px more outer centering inset than at 1536. The proposed architecture should preserve the same internal composition widths rather than scaling every element with viewport width:

- Editorial target remains approximately 680–720 CSS px.
- Card widths remain approximately 210–220 px.
- Artwork target remains independently constrained.
- Outer wrapper centering should account for `(1672−1536)/2 = 68 px` before any local editorial offset.

Acceptance should compare relative positions and widths, not only raw x coordinates.

## 6. Recommended Implementation Sequence

### Stage A — Measurement harness and frame contract

**Permitted files:** documentation or a temporary local capture script; no application source required.

**Protected:** all application code and behaviour.

**Expected improvement:** removes ambiguity between viewport screenshots and complete element captures.

**Required captures:** both 1536×864 and 1672×941; viewport plus complete section element; DOM boxes relative to section top.

**Acceptance:** every screenshot's actual PNG dimensions and every browser viewport dimension are recorded.

### Stage B — Parent layout architecture

**Permitted file:** `src/components/home/TestimonialsSection.tsx` only.

**Protected:** card internals, MRI/image rendering, gallery, halo, animation, carousel, responsive behaviour.

**Expected improvement:** explicit editorial/art region ownership and stable horizontal composition.

**Acceptance:** editorial x/width targets are met at both viewports; section height does not grow unexpectedly; protected DOM structure and handlers remain unchanged.

### Stage C — Editorial vertical landmarks

**Permitted file:** `src/components/home/TestimonialsSection.tsx` only.

**Protected:** all motion, carousel logic, cards, art, halo.

**Expected improvement:** eyebrow, heading, description, card-row, and controls y-positions become deliberate rather than tied to `items-center` and art height.

**Acceptance:** section-relative y-values fall within agreed target bands at both viewports.

### Stage D — Card outer geometry

**Permitted file:** `src/components/home/TestimonialsSection.tsx` only, limited to card-row wrapper geometry; card internals initially protected.

**Expected improvement:** row width and gap align with reference without changing text/card styling.

**Acceptance:** card track widths and row x-range match target; line wrapping is recorded before any internal change.

### Stage E — Card internal proportions

**Permitted file:** `src/components/home/TestimonialsSection.tsx` active local card implementation only.

**Protected:** carousel logic, animation implementation, source content, assets, responsive rules unless separately authorized.

**Expected improvement:** card heights approach the reference estimate while retaining readable text and attribution.

**Acceptance:** individual card boxes, text line counts, avatar/attribution positions, and controls are measured at both viewports.

### Stage F — Artwork region

**Permitted files:** `src/components/home/TestimonialsSection.tsx`; only if explicitly authorized.

**Protected:** source image assets, carousel, animation, editorial content.

**Expected improvement:** MRI and gallery footprints align with the approved visual region.

**Acceptance:** image visible bounds, stage bounds, gallery tray, gaps, clipping, and object-fit are measured.

### Stage G — Halo/background composition

**Permitted files:** `src/components/home/TestimonialsSection.tsx`, and `globals.css` only if explicitly authorized and active styles require it.

**Protected:** all content, image assets, animation, carousel, responsive behaviour.

**Expected improvement:** colour distribution and boundary geometry align with the reference.

**Acceptance:** compare pixel regions and visual landmarks at both viewports; do not rely on DOM geometry alone.

### Stage H — Final refinement

**Permitted files:** only previously authorized testimonial files.

**Required:** repeat all viewport, DOM, console, build, and screenshot checks.

**Acceptance:** no protected source diff; no console errors; stable captures; explicit reference comparison report.

## 7. Risks, Dependencies, and Unresolved Questions

### Risks

- The reference section boundary is not known, so a target section height could be falsely inferred from the 941 px raster height.
- Current Stage 1 screenshot naming and capture semantics are inconsistent; metadata must always be checked.
- The current carousel animation transforms cards, making instantaneous individual card boxes differ from static grid boxes.
- Card content differs from any text that may have been used in the approved design; exact card-height matching may be impossible without content equivalence.
- The protected 620 px MRI stage currently owns much of the section height.
- A change to editorial width can alter text wrapping and therefore card height even when card CSS is untouched.

### Dependencies

- A repeatable Playwright capture/measurement workflow.
- Explicit distinction between viewport and element screenshots.
- Agreement on reference-native visual landmark tolerances.
- Authorization before changing protected card internals or artwork geometry.

### Unresolved questions

1. What exact pixels define the top and bottom of the approved Testimonials section, if any?
2. Is the approved reference a full section capture, a viewport composition, or a designer export combining header and section content?
3. Are the Stage 1 files intended to be viewport captures or element captures? Their metadata indicates 1536×864, while prior descriptions called some “section” captures.
4. Should the final desktop section use a fixed visual frame, `min-height`, or a content-driven height constrained by art? This requires an implementation experiment, not a documentation-only proof.
5. Should the current 7/5 grid remain with independent child constraints, or should explicit CSS tracks replace it after artwork authorization?
6. Is the 155–180 px card-height target compatible with the current testimonial text and accessibility/readability requirements?
7. Can the artwork visual bounds be separated from the image stage bounds using a reliable alpha/pixel segmentation method?
8. Should the gallery remain a 512 px tray or be reduced in a separate artwork stage?

## 8. Explicit Protection and Modification Confirmation

No application source files were modified during Stage 1C.

No changes were made to:

- `src/components/home/TestimonialsSection.tsx`
- `src/components/home/TestimonialCard.tsx`
- `src/app/globals.css`
- Any animation code, keyframes, timing, triggers, or motion behaviour
- Carousel grouping, order, auto-advance, pause/resume, or interaction behaviour
- MRI, gallery, SVG halo, or responsive breakpoints
- Dependencies, package configuration, or unrelated user modifications

The only file created for this phase is:

```text
docs/TESTIMONIAL_STAGE_1C_LAYOUT_ARCHITECTURE.md
```

This architecture is a proposal only. It has not been implemented or visually validated. Stage 2 has not been started.
