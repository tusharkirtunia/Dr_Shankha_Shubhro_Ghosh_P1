# Testimonials Reconstruction — Stage A
## Measurement Harness and Frame Contract

**Status:** Verification-only baseline. No application source code, styling, assets, dependencies, or configuration were modified.

## 1. Browser Verification

The existing system-level Playwright installation was used without installation or package changes:

```text
/Users/user/node_modules/.pnpm/playwright@1.63.0/node_modules/playwright
```

Each viewport used `deviceScaleFactor: 1`. Browser values were verified in-page before capture.

| Configuration | `innerWidth` | `innerHeight` | DPR | Browser zoom |
|---|---:|---:|---:|---:|
| Primary | 1536 | 864 | 1 | 1 |
| Secondary | 1672 | 941 | 1 | 1 |

Both page loads completed and no console errors or page errors were recorded during the capture runs.

## 2. Screenshot Inventory and Metadata

All new captures are in:

```text
docs/design-references/viewport-verification/stage-A/
```

| Viewport | Capture | PNG dimensions | Semantics |
|---|---|---:|---|
| 1536×864 | `testimonials-1536x864-viewport.png` | 1536×864 | Complete browser viewport |
| 1536×864 | `testimonials-1536x864-section.png` | 1536×1046 | Complete `#testimonials` element; element screenshot includes rounded raster dimensions |
| 1536×864 | `testimonials-1536x864-editorial.png` | 720×560 | Editorial element screenshot |
| 1536×864 | `testimonials-1536x864-mri-stage.png` | 518×621 | MRI stage element screenshot |
| 1536×864 | `testimonials-1536x864-gallery.png` | 513×146 | Gallery element screenshot |
| 1672×941 | `testimonials-1672x941-viewport.png` | 1672×941 | Complete browser viewport |
| 1672×941 | `testimonials-1672x941-section.png` | 1672×1045 | Complete `#testimonials` element |
| 1672×941 | `testimonials-1672x941-editorial.png` | 720×561 | Editorial element screenshot |
| 1672×941 | `testimonials-1672x941-mri-stage.png` | 518×621 | MRI stage element screenshot |
| 1672×941 | `testimonials-1672x941-gallery.png` | 513×145 | Gallery element screenshot |
| Both | `measurements.json` | JSON | Raw browser measurements and console-error results |

The approved reference was separately verified as:

```text
docs/design-references/testimonials-final-approved.png — 1672×941 PNG
```

The Stage 1C/Stage 1B screenshot naming issue remains important: filenames such as `section.png` are not sufficient to determine semantics. The Stage-A captures above have been verified by actual PNG metadata and by the screenshot operation used.

## 3. Measurement Method

All DOM boxes below are relative to the top of `#testimonials`:

```text
relativeY = element.getBoundingClientRect().top
           - testimonials.getBoundingClientRect().top
```

The section's own local box is therefore `x=0, y=0`. CSS values are measured before any screenshot scaling. Individual card boxes are instantaneous animated boxes; the card grid box is the untransformed layout grid box.

Computed properties include position, display, transform, overflow, box sizing, padding, margin, grid columns, gap, alignment, and justification where applicable.

## 4. DOM Measurements — 1536×864

### Section and editorial region

| Element | x | y | width | height | Position/display | Relevant computed properties |
|---|---:|---:|---:|---:|---|---|
| Section | 0 | 0 | 1536 | 1044.5 | relative / block | `padding:112px 0`; `overflow:hidden`; `box-sizing:border-box`; transform none |
| Editorial outer | 96 | 242.5 | 720 | 559.5 | static / flex | margin-left 32px; padding 0; transform none |
| Eyebrow | 96 | 242.5 | 720 | 16 | static / flex | margin-bottom 12px; gap 12px; align-items center |
| Heading | 96 | 270.5 | 720 | 66 | static / block | margin 0; transform none |
| Description | 96 | 352.5 | 672 | 56 | static / block | margin-top 16px; max-width-derived width 672 |
| Card grid | 96 | 440.5 | 720 | 289.5 | static / grid | margin-top 32px; columns `218.656px 218.672px 218.672px`; gap 32px |
| Carousel controls wrapper | 96 | 762 | 720 | 40 | static / flex | margin-top 32px; gap 16px; align-items center |

### Cards — instantaneous animated boxes

| Card | x | y | width | height | Computed transform |
|---|---:|---:|---:|---:|---|
| Card 1 | 99.15 | 443.14 | 217.97 | 288.60 | `matrix(0.996875,0,0,0.996875,2.81236,2.18739)` |
| Card 2 | 352.32 | 445.24 | 217.45 | 287.88 | `matrix(0.994392,0,0,0.994392,5.04719,3.9256)` |
| Card 3 | 605.99 | 447.75 | 216.79 | 287.01 | `matrix(0.991415,0,0,0.991415,7.72621,6.00927)` |

All cards report `position:relative`, `display:block`, `padding:32px`, `overflow:visible`, `box-sizing:border-box`. Their visual/instantaneous boxes differ from the grid track boxes because the existing `testimonialWave` animation is active. The grid itself is the reliable untransformed layout reference.

## 5. DOM Measurements — 1672×941

### Section and editorial region

| Element | x | y | width | height | Position/display | Relevant computed properties |
|---|---:|---:|---:|---:|---|---|
| Section | 0 | 0 | 1672 | 1044.5 | relative / block | `padding:112px 0`; `overflow:hidden`; transform none |
| Editorial outer | 164 | 242.5 | 720 | 559.5 | static / flex | margin-left 32px; padding 0 |
| Eyebrow | 164 | 242.5 | 720 | 16 | static / flex | margin-bottom 12px; gap 12px |
| Heading | 164 | 270.5 | 720 | 66 | static / block | margin 0 |
| Description | 164 | 352.5 | 672 | 56 | static / block | margin-top 16px |
| Card grid | 164 | 440.5 | 720 | 289.5 | static / grid | margin-top 32px; columns `218.656px 218.672px 218.672px`; gap 32px |
| Carousel controls wrapper | 164 | 762 | 720 | 40 | static / flex | margin-top 32px; gap 16px |

### Cards — instantaneous animated boxes

| Card | x | y | width | height | Computed transform |
|---|---:|---:|---:|---:|---|
| Card 1 | 166.70 | 442.76 | 218.07 | 288.73 | `matrix(0.997323,0,0,0.997323,2.40943,1.874)` |
| Card 2 | 419.75 | 444.76 | 217.57 | 288.04 | `matrix(0.994955,0,0,0.994955,4.54027,3.53132)` |
| Card 3 | 673.33 | 447.19 | 216.94 | 287.21 | `matrix(0.992075,0,0,0.992075,7.13252,5.54751)` |

The internal CSS values and transforms are effectively the same at both desktop viewports; only the outer centered wrapper changes the x-origin by 68 px.

## 6. Artwork Measurements — 1536×864

| Element | x | y | width | height | Position/display | Relevant computed properties |
|---|---:|---:|---:|---:|---|---|
| Artwork parent | 922.66 | 112 | 549.34 | 820.5 | relative / flex | padding 16px; align/justify center; overflow visible |
| MRI stage | 962.66 | 128 | 517.34 | 620 | relative / flex | margin-right -48px; align/justify center |
| Next/Image element | 962.66 | 128 | 517.34 | 620 | absolute / block | overflow clip; fill image; transform none |
| Gallery tray | 941.33 | 772 | 512 | 144.5 | static / grid | padding 14px; margin-top 24px; gap 12px; columns 152.656/152.672/152.672 |
| Thumbnail 1 | 956.33 | 787 | 152.66 | 114.48 | relative / block | overflow hidden; aspect 4:3 |
| Thumbnail 2 | 1120.98 | 787 | 152.67 | 114.50 | relative / block | overflow hidden; aspect 4:3 |
| Thumbnail 3 | 1285.66 | 787 | 152.67 | 114.50 | relative / block | overflow hidden; aspect 4:3 |

## 7. Artwork Measurements — 1672×941

| Element | x | y | width | height | Position/display | Relevant computed properties |
|---|---:|---:|---:|---:|---|---|
| Artwork parent | 990.66 | 112 | 549.34 | 820.5 | relative / flex | padding 16px; align/justify center |
| MRI stage | 1030.66 | 128 | 517.34 | 620 | relative / flex | margin-right -48px |
| Next/Image element | 1030.66 | 128 | 517.34 | 620 | absolute / block | overflow clip; transform none |
| Gallery tray | 1009.33 | 772 | 512 | 144.5 | static / grid | padding 14px; margin-top 24px; gap 12px |
| Thumbnail 1 | 1024.33 | 787 | 152.66 | 114.48 | relative / block | overflow hidden; aspect 4:3 |
| Thumbnail 2 | 1188.98 | 787 | 152.67 | 114.50 | relative / block | overflow hidden; aspect 4:3 |
| Thumbnail 3 | 1353.66 | 787 | 152.67 | 114.50 | relative / block | overflow hidden; aspect 4:3 |

## 8. MRI Visible-Bound Measurements

A reliable visible-content bounding box for the MRI pixels could **not** be obtained from DOM geometry alone.

The `next/image` element is an absolutely positioned 517.34×620 (1536 viewport) or 517.34×620 (1672 viewport) box. It uses `object-contain object-center`, and the source has a 3:2 aspect ratio. However:

- The DOM image box includes transparent/blank portions produced by the contain fit.
- The image has a drop shadow that extends beyond the source content.
- Next/Image's optimized browser resource reports viewport-dependent natural dimensions (`691×460` in the 1536 run and `752×501` in the 1672 run), so those runtime natural dimensions are not the source asset dimensions.
- The source asset metadata remains `1536×1024`.

Therefore the following are verified:

```text
MRI stage bounds = 517.34 × 620 CSS px
MRI image element bounds = same as stage
object-fit = contain
object-position = center
```

The actual non-background MRI visual bounds are **UNAVAILABLE from this DOM run** and must not be fabricated. A later pixel-segmentation measurement would need to distinguish MRI pixels, transparent/blank source pixels, drop shadow, and halo background.

## 9. Gallery Measurements

The gallery is reliably measurable from DOM geometry.

At both viewports:

- Tray width: 512 px CSS.
- Tray height: approximately 144.5 px.
- Padding: 14 px.
- Column gap: 12 px.
- Three columns: approximately 152.67 px each.
- Thumbnail aspect ratio: 4:3.
- Thumbnail heights: approximately 114.5 px.
- Thumbnail container overflow: hidden.
- Source square assets are displayed through `object-cover`, so source pixels are cropped to the 4:3 boxes.

The 1672 viewport does not enlarge the gallery because `max-w-lg` caps it at 512 px.

## 10. Animation-Safe Card Analysis

The animation was not paused, disabled, or modified. Measurements were taken during the normal page lifecycle.

The current cards have active transforms from the existing keyframe animation. The transform matrix shows:

- Slight scale below 1 during capture.
- Positive x/y translation that increases by card index.
- Different instantaneous visual bounds for each card despite equal grid tracks.

The untransformed layout geometry is represented by:

```text
Card grid: x=96/164, y=440.5, width=720, height=289.5
Grid columns: approximately 218.67 / 218.67 / 218.67
Grid gap: 32
```

For geometry acceptance, use the card grid box and computed grid track values as the primary layout evidence. Use individual card `getBoundingClientRect()` values only as instantaneous visual evidence, always recording the transform matrix alongside them.

## 11. Vertical Geometry Consistency Analysis

### Verified current vertical stack at both viewports

Relative to section top:

```text
Section padding top: 112
Artwork parent top: 112
MRI stage top: 128
Editorial top: 242.5
Eyebrow: 242.5–258.5
Heading: 270.5–336.5
Description: 352.5–408.5
Card grid: 440.5–730.0
Controls: 762–802
Gallery: 772–916.5
Section padding bottom: 112
Section bottom: 1044.5
```

The grid uses `items-center`, so the editorial block's vertical position is coupled to the 820.5 px artwork parent. The artwork parent is taller than the editorial block and drives the section's content height.

### Stage 1C target consistency

| Stage 1C proposed range | Current measured | Consistency finding |
|---|---:|---|
| Editorial x≈96, width 680–720 | x=96/w=720 at 1536 | Already consistent horizontally at primary viewport |
| Eyebrow y≈190–205 | y=242.5 | Conflict: current is 37.5–52.5 px lower |
| Heading y≈235–260 | y=270.5 | Conflict: current is 10.5–35.5 px lower |
| Description y≈330–355 | y=352.5 | Lower edge is consistent; upper band is not |
| Card grid y≈420–455 | y=440.5 | Consistent |
| Controls y≈650–700 | y=762 | Conflict: current controls are 62–112 px lower, primarily because cards are tall |
| Section frame ≈900–960 expandable | h=1044.5 | Conflict if treated as a hard desktop target; current content requires more space |
| MRI stage protected | y=128, h=620 | Current stage fits proposed art constraints, but visible content bounds remain unknown |
| Gallery proposed later ≈350–400×95–110 | 512×144.5 | Conflict reserved for artwork stage, not solvable in Stage A |

The Stage 1C proposed bands are therefore not mutually compatible with the unchanged current card/art rules. In particular, controls cannot reach the proposed 650–700 band while cards remain approximately 289 px tall and the card grid begins around 440 px.

## 12. Stage 1C Target Conflicts

1. **Card height versus controls:** A grid beginning at 440.5 px with a height of 289.5 px and a 32 px control margin necessarily places controls at 762 px. Controls at 650–700 px require shorter cards or a higher card row.
2. **Editorial top versus artwork centering:** The editorial block starts at 242.5 px because the parent uses `items-center` against the art stack. The proposed eyebrow band at 190–205 requires explicit editorial alignment or a different art/frame relationship.
3. **Section frame versus protected art stack:** The unchanged stack extends through the gallery bottom at 916.5 px, before the 112 px bottom padding. A hard 900–960 px section frame cannot coexist with the current art stack without overflow or art changes.
4. **Gallery target versus protected gallery:** Stage 1C proposes a later gallery around 350–400×95–110, but the current gallery is 512×144.5. That is an artwork-stage conflict, not a parent-editorial adjustment.
5. **Reference estimates versus section boundaries:** Reference y-estimates cannot establish a section height. They are visible landmark targets only.

## 13. Recommended Measurable Acceptance Criteria for Stage B

Stage B should define acceptance in CSS-pixel DOM coordinates at both exact viewports, measured relative to `#testimonials` top:

### Browser contract

- `innerWidth` and `innerHeight` exactly equal requested viewport.
- `devicePixelRatio = 1`.
- Browser zoom computed as `1`.
- No console or page errors.
- PNG metadata verified after each capture.

### Parent/editorial geometry

- Editorial x-origin and width specified as a target range, not a visual guess.
- Section-relative editorial top measured directly.
- Heading and description top positions recorded.
- Card grid x, y, width, height, grid-template-columns, and gap recorded.
- Controls box recorded.

### Animation safety

- Never disable or alter animation.
- Record individual card transforms.
- Accept card-row geometry against the untransformed grid box.
- If individual card targets are required, define a capture timing protocol and report instantaneous transforms.

### Artwork

- MRI stage box must be recorded separately from actual visible MRI pixel bounds.
- Gallery tray and each thumbnail must be recorded.
- Any artwork target must specify whether it means stage bounds, image element bounds, or segmented visible pixels.

### Screenshot evidence

- Capture full viewport and complete section element at both viewports.
- Capture editorial, MRI stage, and gallery elements.
- Verify every file's actual dimensions.
- Do not use element screenshot dimensions as a substitute for viewport dimensions.

### Reference comparison

- Use 1.089 only for viewport-frame raster normalization.
- Do not infer the reference section height from 941 px.
- Compare visible landmarks with tolerances and mark all raster estimates as estimates.

## 14. Files and Integrity

Created measurement artifacts:

```text
docs/design-references/viewport-verification/stage-A/measurements.json
docs/design-references/viewport-verification/stage-A/testimonials-1536x864-viewport.png
docs/design-references/viewport-verification/stage-A/testimonials-1536x864-section.png
docs/design-references/viewport-verification/stage-A/testimonials-1536x864-editorial.png
docs/design-references/viewport-verification/stage-A/testimonials-1536x864-mri-stage.png
docs/design-references/viewport-verification/stage-A/testimonials-1536x864-gallery.png
docs/design-references/viewport-verification/stage-A/testimonials-1672x941-viewport.png
docs/design-references/viewport-verification/stage-A/testimonials-1672x941-section.png
docs/design-references/viewport-verification/stage-A/testimonials-1672x941-editorial.png
docs/design-references/viewport-verification/stage-A/testimonials-1672x941-mri-stage.png
docs/design-references/viewport-verification/stage-A/testimonials-1672x941-gallery.png
```

No application source files were modified. No package was installed. No package configuration was changed. No commit or push was made. Stage B was not started.

## Final Baseline Conclusion

A repeatable measurement baseline now exists for both authoritative viewports. The current section is verified as a 1044.5 px content-driven DOM element with a 112 px top/bottom padding, a 720 px editorial child at the Stage 1 final state, a 620 px MRI stage, and a 512×144.5 px gallery tray.

The most important unresolved measurement is the actual visible MRI pixel bound; only its stage and image-element bounds are reliably available without pixel segmentation. The Stage 1C target ranges also contain explicit conflicts: the proposed editorial top and control bands cannot coexist with the unchanged card height and artwork stack. Those conflicts must be resolved through an authorized implementation stage rather than hidden in the measurement baseline.
