# Testimonials Reconstruction — Stage B5 Implementation Report

## 1. Files Changed

Only the authorised application file was modified:

```text
src/components/home/TestimonialsSection.tsx
```

No assets, image sources, global CSS, package configuration, dependencies, header, carousel, animation, editorial content, or unrelated files were modified.

## 2. Exact B5 Changes

### MRI stage

```diff
- w-full h-[420px] sm:h-[480px] lg:h-[620px] ... lg:-mr-12
+ w-full h-[420px] sm:h-[480px] lg:h-[610px] lg:w-[430px] ...
```

The `Image` source, `fill`, `object-contain`, and `object-center` behaviour were preserved. Only desktop stage width/height and the desktop `sizes` hint changed:

```diff
- sizes="(max-width: 1024px) 100vw, 45vw"
+ sizes="(max-width: 1024px) 100vw, 430px"
```

### Gallery

```diff
- w-full max-w-lg ... p-3.5 ... grid-cols-3 gap-3
+ w-full max-w-[380px] ... p-2.5 ... grid-cols-3 gap-2
```

Thumbnail presentation changed only in the outer geometry:

```diff
- rounded-xl
+ rounded-lg
```

The three image sources and their order remain unchanged.

## 3. Source Asset Facts

| Asset | Source dimensions | Aspect ratio |
|---|---:|---:|
| Sagittal MRI | 1536×1024 | 3:2 |
| Axial | 1254×1254 | 1:1 |
| Cerebral angiography | 1254×1254 | 1:1 |
| PET perfusion | 1254×1254 | 1:1 |

B5 did not replace or alter these assets.

## 4. Before/After Desktop MRI Geometry

### 1536×864

| Element | B4 | B5 | Difference |
|---|---:|---:|---:|
| MRI stage | x=962.66, y=128, 517.34×620 | x=982.33, y=128, 430×610 | x +19.67; width −87.34; height −10 |
| Image element | same as stage | x=982.33, y=128, 430×610 | same stage geometry |
| Artwork parent | x=922.66, y=112, 549.34×820.5 | x=922.66, y=112, 549.34×773.5 | height −47 |

### 1672×941

| Element | B4 | B5 | Difference |
|---|---:|---:|---:|
| MRI stage | x=1030.66, y=128, 517.34×620 | x=1050.33, y=128, 430×610 | x +19.67; width −87.34; height −10 |
| Image element | same as stage | x=1050.33, y=128, 430×610 | same stage geometry |
| Artwork parent | x=990.66, y=112, 549.34×820.5 | x=990.66, y=112, 549.34×773.5 | height −47 |

The artwork parent's x-position and width were preserved. Its height naturally decreased because the child art stack became shorter; no parent height was explicitly set.

## 5. Visible MRI Bounds

The image element uses `object-contain object-center` and matches the MRI stage box. DOM geometry therefore reports the element box, not the non-background MRI pixels.

A reliable pixel segmentation of the actual MRI anatomy was not available from this run because the source image, halo, dark image field, and drop shadow need to be separated by a documented pixel threshold. The report therefore does not claim that the visible MRI equals 430×610.

Verified image-element bounds at desktop:

- 1536: `430×610` at x≈982.33, y=128.
- 1672: `430×610` at x≈1050.33, y=128.

Visible-pixel bounds remain an unresolved measurement. The B5 visual target is supported by the reduced stage width and screenshot captures, but not by a pixel-segmented anatomy box.

## 6. Before/After Gallery Geometry

### Desktop

| Element | B4 | B5 |
|---|---:|---:|
| Tray width | 512 | 380 |
| Tray height | 144.5 | 107.5 |
| Padding | 14 | 10 |
| Gap | 12 | 8 |
| Thumbnail width | ~152.67 | 114 |
| Thumbnail height | ~114.5 | 85.5 |
| Thumbnail aspect | 4:3 | 4:3 |

B5 gallery arithmetic:

```text
380 − 2×10 − 2×8 = 344 px inner track width
344 / 3 ≈ 114.67 px
```

The measured browser tracks are approximately 114 px due to borders and box sizing. The three thumbnails remain a single horizontal row with the same source order.

### Positions

At 1536:

- Gallery: x≈1007.33, y=762, 380×107.5.
- Thumbnail x positions: ≈1018.33, 1140.33, 1262.33.

At 1672:

- Gallery: x≈1075.33, y=762, 380×107.5.
- Thumbnail x positions: ≈1086.33, 1208.33, 1330.33.

The gallery now begins 10 px above the former y=772 position because the 610 px MRI stage ends at y=738 and the existing 24 px margin places the tray at y=762.

## 7. Other Desktop Geometry

Editorial and card geometry remained unchanged:

| Element | 1536 | 1672 |
|---|---:|---:|
| Editorial | x=96, y=224, 720×481.5 | x=164, y=224, 720×481.5 |
| Card grid | x=96, y=422, 700×211.5 | x=164, y=422, 700×211.5 |
| Controls | x=96, y=665.5, 720×40 | x=164, y=665.5, 720×40 |

Section height changed from B4's 1044.5 px to approximately 997.5 px because the artwork stack became shorter. No fixed section height or clipping was introduced.

## 8. Responsive Verification

B5 was measured at all requested viewports:

| Viewport | MRI stage | Gallery | Document overflow |
|---|---:|---:|---:|
| 390×844 | 326×420 | 326×94 | none |
| 768×900 | 640×480 | 380×107.5 | present, 26 px document overflow |
| 820×900 | 692×480 | 380×107.5 | none |
| 1024×900 | 430×610 | 304×88.5 | none |
| 1536×864 | 430×610 | 380×107.5 | none |
| 1672×941 | 430×610 | 380×107.5 | none |

The 768 overflow is the previously identified Header Contact issue from B4.1. B5 did not attempt to fix it. The Testimonials section itself remained locally clipped to its own width; no new artwork-specific overflow was observed.

At 1024, the desktop MRI width is constrained to 430 px while the artwork parent is only 336 px wide; the stage extends left relative to its parent but remains inside the section's clipped composition. This is a responsive geometry concern that should be reviewed before final release, but it was not hidden or corrected outside B5's scope.

## 9. Screenshot Inventory and PNG Metadata

New evidence is under:

```text
docs/design-references/viewport-verification/stage-B5/
```

Desktop metadata:

| Capture | 1536 | 1672 |
|---|---:|---:|
| Viewport | 1536×864 | 1672×941 |
| Section | 1536×999 | 1672×998 |
| Artwork parent | 550×775 | 550×774 |
| MRI stage | 431×611 | 431×611 |
| MRI image | 431×611 | 431×611 |
| Gallery | 381×109 | 381×108 |
| Thumbnail | 115×87 | 115×86 |

Responsive screenshots and metadata were also captured for 390×844, 768×900, 820×900, and 1024×900. Raw measurements are in:

```text
docs/design-references/viewport-verification/stage-B5/measurements.json
```

All dimensions were verified using actual PNG metadata with `file`.

## 10. Regression Checks

### Passed

- MRI source unchanged.
- Gallery sources unchanged.
- Thumbnail order unchanged.
- `object-contain` and centered containment preserved.
- No non-uniform image stretching.
- No intentional source cropping.
- Three thumbnails remain present.
- No gallery overlap.
- Editorial position unchanged.
- Card geometry unchanged.
- Halo/background source unchanged.
- No desktop/mobile overflow caused by B5.
- No console errors.
- No page errors.
- `npm run build` passed.
- `npm test` passed: 1 file, 8 tests.

### Known limitation

The known 768 px document overflow remains present and was not modified, as required. It is attributed to the Header Contact control by B4.1, not to the B5 artwork changes.

## 11. Reference Comparison and Deviations

The provisional reference estimates were:

- MRI visible visual region: approximately 430 px wide and 610 px high.
- Gallery: approximately 380×104 px.

B5 now matches the **MRI stage/image-element target** at approximately 430×610 and the **gallery tray target** closely at 380×107.5. These are DOM box matches, not claims that visible MRI anatomy pixels have exactly those bounds.

The gallery's y-position is 762 CSS px relative to the section, while the reference's y≈737 value is a native-raster visual estimate with unknown section origin. It should not be treated as a direct CSS mismatch without a validated section/frame transformation.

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

Expected malformed-storage stderr appeared during the test suite; all tests passed. No dependencies were installed or modified.

## 13. Completion Assessment

B5 completed the authorised MRI/gallery geometry reconstruction:

- Desktop MRI stage reduced to 430×610.
- Gallery reduced to 380×107.5.
- Thumbnail geometry reduced to approximately 114×85.5 at desktop.
- Existing artwork parent x/width and desktop grid architecture preserved.
- Editorial and card geometry preserved.
- Responsive behaviour remained structurally intact.

The artwork parent height and section height decreased naturally as a consequence of the smaller art stack. No fixed section height or clipping workaround was introduced.

Visible MRI pixel bounds remain unresolved and are explicitly not fabricated. B6 halo reconstruction, background changes, header correction, and general visual polish were not started.

No commit or push was performed.
