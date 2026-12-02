# Stage B7 — MRI Asset and Composition Forensic Audit

## 1. Executive Summary

This forensic audit investigates the substantial discrepancy between the Testimonials section's current MRI artwork (as implemented in Stage B6) and the approved design reference (`docs/design-references/testimonials-final-approved.png`).

While the Stage B6 reconstruction successfully adjusted the background radial halo geometry and colour saturation, the primary MRI visual presentation remains broken. Visual and pixel-level forensic inspection reveals:
1. **Severe Under-Scaling:** In the approved reference at 1672×941, the visible brain anatomy commands an anatomical height of approximately **540–560 px** and width of approximately **500–550 px**. In the current B6 implementation, the brain anatomy renders at only **~277 px** in height and **~283 px** in width—representing a **~1.95× scale reduction (~4× surface area loss)**.
2. **Prominent Black Letterbox Rectangle:** The current implementation places a 3:2 landscape image (`1536×1024`) into a portrait container (`430×610`) using `object-contain object-center`. This creates **~162 px of vertical dead space** at top and bottom, leaving an explicit **430 × 286.7 px** dark box floating unnaturally over the teal background halo with sharp, visually intrusive edges.
3. **Empty Source Margin:** The source image `public/image/testimonials/brain-mri-sagittal.png` contains a **526 px wide dead zone** of solid dark background on its left side (`x=0` to `x=525`). Under `object-contain`, this empty margin consumes **~147 px** of the container's 430 px width, severely shunting and squashing the actual anatomy toward the right.
4. **Lack of Background Alpha Integration:** In the approved reference, the skull and cortex emerge seamlessly from the surrounding deep-teal radiant halo without any rectangular boundary. In B6, the solid non-transparent background of the PNG file produces a visible rectangular window.

A complete inventory of all repository image assets confirms that `public/image/testimonials/brain-mri-sagittal.png` is the sole sagittal brain MRI in the repository and actually depicts the identical anatomical scan as the reference, but in an uncropped, landscape framing with an unblended solid dark canvas.

This audit provides a technically rigorous reconstruction plan for Stage B8 to achieve 1:1 parity with the approved reference without modifying unrelated site systems.

---

## 2. Current MRI Rendering Analysis

### 2.1 Technical Specification of Current Implementation
Inspection of `src/components/home/TestimonialsSection.tsx` (lines 171–187) establishes the following runtime facts:

* **Image Source Path:** `/image/testimonials/brain-mri-sagittal.png`
* **Filename and Format:** `brain-mri-sagittal.png`, 8-bit RGB PNG (no alpha channel).
* **Intrinsic Dimensions:** `1536 × 1024 px`.
* **Intrinsic Aspect Ratio:** `3:2` (numerical ratio `1.5000`).
* **Next.js Image Configuration:**
  ```tsx
  <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[610px] lg:w-[430px] flex items-center justify-center">
    <Image 
      src="/image/testimonials/brain-mri-sagittal.png" 
      alt="Sagittal brain MRI image illustrating diagnostic radiology" 
      fill 
      sizes="(max-width: 1024px) 100vw, 430px" 
      className="object-contain object-center drop-shadow-[0_25px_60px_rgba(4,47,46,0.65)]" 
      priority 
    />
  </div>
  ```
* **Parent Stage Dimensions (Desktop):** Explicit `width: 430px`, `height: 610px` (aspect ratio `0.7049`, portrait).
* **Parent Positioning & Overflow:** `position: relative`, `overflow: visible` (default), flexbox centering (`flex items-center justify-center`).
* **Next.js Image Positioning:** Absolute fill (`position: absolute; inset: 0; width: 100%; height: 100%`).
* **Object-Fit & Object-Position:** `object-contain object-center`.
* **CSS Filters & Transforms:** `drop-shadow-[0_25px_60px_rgba(4,47,46,0.65)]`. No clipping, no CSS opacity mask, no border-radius on the stage.

### 2.2 Mathematical Consequences of `object-contain` in 430×610 Stage
When a landscape asset ($W_{\text{src}} = 1536$, $H_{\text{src}} = 1024$, aspect $1.50$) is fitted inside a portrait container ($W_{\text{box}} = 430$, $H_{\text{box}} = 610$, aspect $0.705$) with `object-contain`:

$$\text{Scale Factor } s = \min\left(\frac{430}{1536}, \frac{610}{1024}\right) = \min(0.2800, 0.5957) = 0.279948$$

* **Rendered Image Box:**
  * Width: $1536 \times 0.279948 = 430.0 \text{ px}$
  * Height: $1024 \times 0.279948 = 286.67 \text{ px}$
* **Unused Vertical Space (Stage Top & Bottom):**
  $$\text{Total Unused Height} = 610 - 286.67 = 323.33 \text{ px}$$
  $$\text{Top Dead Margin} = \text{Bottom Dead Margin} = \frac{323.33}{2} = 161.67 \text{ px}$$
* **Image Bounds Inside Stage:** $x \in [0, 430]$, $y \in [161.67, 448.34]$.

### 2.3 Pixel Analysis of Source Asset `brain-mri-sagittal.png`
Direct pixel segmentation of the raw source file demonstrates:
* **Corner Pixels (RGB):**
  * Top-Left `(0, 0)`: `rgb(2, 20, 29)`
  * Top-Right `(1535, 0)`: `rgb(1, 13, 20)`
  * Bottom-Left `(0, 1023)`: `rgb(1, 15, 25)`
  * Bottom-Right `(1535, 1023)`: `rgb(2, 42, 52)`
* **Content / Anatomy Extent:**
  * Threshold $> 30$ luminance: $x \in [526, 1535]$ (width $1010 \text{ px}$), $y \in [34, 1023]$ (height $990 \text{ px}$).
  * Anatomical aspect ratio: $1010 / 990 = 1.020$ (virtually square, $1:1$).
* **Internal Margins:**
  * **Left Margin:** $526 \text{ px}$ of empty dark teal/black background ($34.2\%$ of total width).
  * **Right Margin:** $0 \text{ px}$ (anatomy touches the right edge).
  * **Top Margin:** $34 \text{ px}$ ($3.3\%$ of height).
  * **Bottom Margin:** $0 \text{ px}$ (anatomy touches the bottom edge).

### 2.4 Rendered Anatomy Dimensions in B6
Multiplying the source anatomy coordinates by the scale factor $s = 0.279948$:
* **Rendered Anatomy Width:** $1010 \times 0.279948 = 282.7 \text{ px}$
* **Rendered Anatomy Height:** $990 \times 0.279948 = 277.1 \text{ px}$
* **Rendered Empty Left Margin:** $526 \times 0.279948 = 147.3 \text{ px}$
* **Actual Anatomy Position within the 430×610 stage:**
  * $x \in [147.3, 430.0]$
  * $y \in [171.2, 448.3]$

**Conclusion on Origin of Black Rectangle:**
The black rectangle is **NOT** introduced by a CSS background colour or container border. It is the **intrinsic, non-transparent dark canvas of the source image itself**, letterboxed by `object-contain` into a 430×286.7 px horizontal strip inside a 430×610 px container.

---

## 3. Complete Relevant Image Asset Inventory

Every image asset across the entire repository was catalogued and evaluated for anatomical orientation, geometry, transparency, and reference suitability.

| Filename | Repository-Relative Path | Format | Dimensions | Aspect Ratio | Transparency | Background | Anatomy / Visual Content | Suitability | Forensic Reason |
|---|---|---|---|---|---|---|---|---|---|
| `brain-mri-sagittal.png` | `public/image/testimonials/brain-mri-sagittal.png` | PNG (RGB) | 1536 × 1024 | 1.500 (3:2) | No (opaque) | Solid dark teal/black (`#01141d`) | Mid-sagittal T1/T2-weighted brain scan showing cerebral cortex, corpus callosum, cerebellum, brainstem, spinal cord, facial profile | **High (as source content for cropping/composition)** | Matches the anatomical subject and features of the approved design exactly; requires reframing/cropping to remove empty 526px left margin and eliminate letterboxing. |
| `brain-mri-axial.png` | `public/image/testimonials/brain-mri-axial.png` | PNG (RGB) | 1254 × 1254 | 1.000 (1:1) | No (opaque) | Solid dark teal/black | Axial T2/FLAIR brain MRI scan showing ventricles and bilateral hemispheres | **Low (for main MRI) / High (for Gallery Thumbnail 1)** | Wrong anatomical plane for the main artwork (axial vs sagittal); perfectly suited for gallery thumbnail 1. |
| `cerebral-angiography.png` | `public/image/testimonials/cerebral-angiography.png` | PNG (RGB) | 1254 × 1254 | 1.000 (1:1) | No (opaque) | Solid dark teal/black | Cerebral vascular angiography showing internal carotid and cerebral arterial tree | **Low (for main MRI) / High (for Gallery Thumbnail 2)** | Angiography vascular scan; perfectly suited for gallery thumbnail 2. |
| `brain-pet-perfusion.png` | `public/image/testimonials/brain-pet-perfusion.png` | PNG (RGB) | 1254 × 1254 | 1.000 (1:1) | No (opaque) | Solid dark teal/black | Nuclear medicine PET perfusion/metabolic brain scan | **Low (for main MRI) / High (for Gallery Thumbnail 3)** | Functional metabolic scan; perfectly suited for gallery thumbnail 3. |
| `body-image.png` | `public/image/body-image.png` | PNG (RGBA) | 1024 × 1536 | 0.667 (2:3) | **Yes (alpha channel)** | Transparent background with faint dark base | Coronal human thoracic and abdominal anatomical rendering | **Ruled out** | Torso/body scan, not brain/head MRI; used for another section of the site. |
| `testimonials-final-approved.png` | `docs/design-references/testimonials-final-approved.png` | PNG (RGB) | 1672 × 941 | 1.777 (16:9) | No (opaque) | Surface background (`#f9f9f6`) + teal radial halo | Full approved desktop mockup containing editorial cards, halo, dominant brain MRI, and glass gallery tray | **Reference Authority** | Design benchmark; authoritative source for visual and geometric comparison. |

**Key Inventory Findings:**
1. The repository contains **no alternative sagittal brain MRI** assets.
2. The repository contains **no transparent cutout** of the brain MRI.
3. The repository contains **no portrait-oriented MRI**.
4. The three gallery square assets (`brain-mri-axial.png`, `cerebral-angiography.png`, `brain-pet-perfusion.png`) match the three approved gallery thumbnails in subject matter and order.

---

## 4. Approved Reference Geometry Analysis

Pixel measurements performed on `docs/design-references/testimonials-final-approved.png` (resolution: 1672 × 941):

### 4.1 Visual Decomposition of Reference Artwork Region
* **Total Viewport:** $1672 \times 941 \text{ px}$.
* **Section Padding:** Top padding $\approx 112 \text{ px}$, bottom padding $\approx 112 \text{ px}$.
* **Artwork Region Extent (Right Column):**
  * Horizontal span: $x \approx 990$ to $x \approx 1672 \text{ px}$ (width $\approx 682 \text{ px}$).
  * Vertical span: $y \approx 112$ to $y \approx 850 \text{ px}$ (height $\approx 738 \text{ px}$).

### 4.2 Anatomical Bounding Box (Brain MRI)
* **Cranial Vault Apex (Skull Top):** $x \approx 1425 \text{ px}$, $y \approx 150 \text{ px}$.
* **Frontal / Anterior Contour:** $x \approx 1130$ to $1150 \text{ px}$, $y \approx 300$ to $450 \text{ px}$.
* **Occipital / Posterior Contour:** $x \approx 1625$ to $1645 \text{ px}$, $y \approx 300$ to $500 \text{ px}$.
* **Cervical Spine / Neck Base:** $y \approx 680$ to $700 \text{ px}$.
* **Estimated Anatomical Bounds:**
  * Horizontal: $x \in [1120, 1640]$ ($\text{width} \approx 520 \text{ px}$).
  * Vertical: $y \in [150, 690]$ ($\text{height} \approx 540 \text{ px}$).
  * Visual aspect ratio of anatomy in reference: $520 / 540 \approx 0.96$ (substantially square/portrait).

### 4.3 Gallery Tray in Reference
* **Horizontal Extent:** $x \approx 1230$ to $1595 \text{ px}$ (total tray width $\approx 365 \text{ px}$).
* **Vertical Extent:** $y \approx 685$ to $785 \text{ px}$ (tray height $\approx 100 \text{ px}$).
* **Thumbnails (3 units):**
  * Thumbnail 1 (Axial): $x \in [1249, 1346]$ (width $\approx 98 \text{ px}$, height $\approx 74 \text{ px}$, 4:3).
  * Thumbnail 2 (Angiography): $x \in [1363, 1460]$ (width $\approx 98 \text{ px}$, height $\approx 74 \text{ px}$, 4:3).
  * Thumbnail 3 (PET): $x \in [1477, 1575]$ (width $\approx 98 \text{ px}$, height $\approx 74 \text{ px}$, 4:3).
  * Gaps between thumbnails: $\approx 17 \text{ px}$.
* **Spatial Relationship:** The gallery tray is positioned directly beneath the main cranial vault, partially overlapping the cervical base/halo transition. It does not sit detached at the bottom of an elongated 610px empty box.

### 4.4 Boundary Blending and Halo Relationship
* In the reference, the solid dark background of the brain scan does **not** terminate in a sharp rectangular cut.
* Instead, the deep cyan/teal tone of the scan background ($[1, 20, 30]$ to $[0, 27, 32]$) matches the focal core of the radial halo (`#042f2e` to `#0f766e`), creating a seamless illusion where the scan emerges directly out of the ambient medical lighting.

---

## 5. Current-versus-Reference Discrepancy Table

All values measured at desktop viewport 1672×941:

| Property | Approved Reference (Target) | Current B6 Implementation | Delta / Discrepancy |
|---|---|---|---|
| **Rendered Brain Anatomy Height** | $\approx 540 \text{ px}$ | $277.1 \text{ px}$ | **$-262.9 \text{ px}$ ($-48.7\%$ reduction, ~1.95× too small)** |
| **Rendered Brain Anatomy Width** | $\approx 520 \text{ px}$ | $282.7 \text{ px}$ | **$-237.3 \text{ px}$ ($-45.6\%$ reduction)** |
| **Anatomical Surface Area** | $\approx 280,800 \text{ px}^2$ | $\approx 78,536 \text{ px}^2$ | **$-72.0\%$ surface area loss (~3.6× smaller)** |
| **Rendered Image Element Height** | Blended / Non-rectangular ($\approx 540\text{ px}$) | $286.7 \text{ px}$ (contained within 610 px stage) | Floating landscape strip |
| **Image Container / Stage Size** | Open fluid artwork zone ($\approx 550 \times 680 \text{ px}$) | Rigid $430 \times 610 \text{ px}$ | Stage is excessively tall for `object-contain` |
| **Stage Unused Vertical Space** | $0 \text{ px}$ (no letterboxing) | $323.3 \text{ px}$ ($161.7 \text{ px}$ top and bottom) | Severe letterboxing |
| **Left Empty Margin in Container** | $0 \text{ px}$ | $147.3 \text{ px}$ empty dark background | Anatomy off-center, pushed to right edge |
| **Edge Presentation** | Soft radial gradient blend, continuous halo | Hard rectangular image boundaries with drop shadow | Unsightly "cutout box" artefact |
| **Visual Prominence** | Dominant hero radiology centerpiece | Secondary, undersized scan artifact | Weak diagnostic authority |
| **Gallery Vertical Offset from Brain** | Tight integration ($< 20 \text{ px}$ from cervical spine) | Distant ($> 120 \text{ px}$ from bottom of rendered scan) | Visual disconnection |
| **Gallery Tray Width** | $\approx 365 \text{ px}$ | $380 \text{ px}$ | Within $\pm 15 \text{ px}$ tolerance |
| **Gallery Thumbnail Order** | Axial $\rightarrow$ Angiography $\rightarrow$ PET | Axial $\rightarrow$ Angiography $\rightarrow$ PET | Exact match |

---

## 6. Root-Cause Assessment with Confidence Classifications

| Possible Root Cause | Classification | Technical Evidence & Evaluation |
|---|---|---|
| **A. Wrong source asset** | **Ruled Out** | Feature tracing and skull curvature analysis confirm that `brain-mri-sagittal.png` contains the exact mid-sagittal diagnostic scan used in the approved reference. The anatomical structures (ventricular system, cranial contour, cerebellum) are identical. The asset itself is authentic. |
| **B. Wrong aspect ratio** | **Confirmed** | The source asset is landscape 3:2 ($1.500$), whereas the intended visual composition is near-square to portrait ($\sim 0.96$). Placing a 3:2 image into a portrait stage forces horizontal clamping, severely reducing vertical height under `object-contain`. |
| **C. Wrong image framing** | **Confirmed** | The source file has $526 \text{ px}$ ($34.2\%$) of pure empty space on the left side. The anatomy occupies only the right $65.8\%$ of the width. Consequently, rendering the full source scales down the entire image to accommodate empty space that contains zero anatomical information. |
| **D. Wrong rendering strategy** | **Confirmed** | Using `object-contain object-center` within a 430×610 container guarantees that the image is width-constrained to 430 px, forcing height to 286.7 px and leaving 323.3 px of empty letterbox gap. `object-contain` preserves the dead margins. |
| **E. Wrong stage geometry** | **Confirmed** | A 430×610 stage was selected in B5 as a proxy container, but because it relies on `object-contain`, it cannot accommodate the 3:2 source without massive vertical letterboxing. The stage height of 610 px is mismatched with the rendered 286.7 px image. |
| **F. Background integration failure** | **Confirmed** | The source PNG is an opaque RGB image with dark corners (`#01141d` to `#022a34`). Without CSS edge feathering (`mask-image`), transparent cropping, or blending, its rectangular boundary is conspicuously outlined against the lighter gradient regions of the SVG halo. |
| **G. Multiple simultaneous causes** | **Confirmed** | The failure is a compound issue: (1) Uncropped source asset with wide empty left margin + (2) Incompatible landscape aspect ratio + (3) `object-contain` rendering strategy + (4) Lack of edge blending/masking against the radial halo. |

---

## 7. Reconstruction Option Comparison

### Option 1 — Reuse Existing Asset with CSS Cropping & Positioning
* **Mechanism:**
  Retain `brain-mri-sagittal.png`. Change the Next.js `Image` styling from `object-contain object-center` to:
  `object-cover` with `object-position: 85% center` (or specific coordinate focus), inside an appropriately scaled container (e.g. `w-[480px] h-[540px]`). Apply a CSS radial/vignette mask (`mask-image: radial-gradient(...)`) to softly blend image edges.
* **Feasibility:** High. Does not require new assets or repository bloat.
* **Risks:** Browser support for CSS `mask-image` (requires `-webkit-mask-image` vendor prefix); potential clipping of cervical base or nose if responsive container shifts.

### Option 2 — Create a Dedicated Cropped Derivative Asset
* **Mechanism:**
  Create an optimised derivative asset (e.g. `public/image/testimonials/brain-mri-sagittal-cropped.webp` or `.png`) with intrinsic dimensions $\approx 1024 \times 1024 \text{ px}$ (or $1000 \times 1050 \text{ px}$), tightly framed around the brain anatomy ($x \in [520, 1536]$, $y \in [0, 1024]$ of the original). Optionally apply an alpha vignette directly to the raster edges.
* **Feasibility:** High. Eliminates the empty 526 px left margin at source level.
* **Risks:** Modifies image assets (authorisation required for Stage B8).

### Option 3 — Use a Different Existing Repository Asset
* **Mechanism:**
  Substitute `brain-mri-sagittal.png` with another asset already present in the workspace.
* **Feasibility:** **Impossible / Ruled Out.** As proven by Investigation B, no other sagittal brain MRI exists in the repository.

### Option 4 — Introduce a Brand New Purpose-Selected External MRI Asset
* **Mechanism:**
  Source or licence a separate medical scan asset with native portrait aspect ratio, transparent background, or pre-rendered teal grading.
* **Feasibility:** Low necessity and high overhead. The existing asset already contains the identical scan used in the approved reference. Replacing it introduces licensing, stylistic drift, and anatomical inconsistency.

### Option 5 — Hybrid: Focused Asset Derivative + Targeted CSS Staging (Recommended)
* **Mechanism:**
  Combine the strengths of Options 1 and 2:
  1. Produce a tightly cropped 1:1 or 4:5 derivative of `brain-mri-sagittal.png` centered on the anatomy, removing the dead 526 px margin.
  2. In `TestimonialsSection.tsx`, render this asset at proper scale ($\approx 480–520 \text{ px}$ width, $\approx 540 \text{ px}$ height) with a soft radial/elliptical edge mask (`mask-image: radial-gradient(...)`).
  3. Seamlessly blend its `#01141d` deep background into the `#042f2e` focal center of the B6 halo.
* **Feasibility:** Very High. Provides mathematical precision, eliminates letterboxing, and guarantees zero rectangular boundaries.

---

## 8. Gallery Relationship Analysis

### 8.1 Current Gallery Status in B6
* **Component Location:** Lines 189–222 of `TestimonialsSection.tsx`.
* **Geometry:** `w-full max-w-[380px] p-2.5 rounded-2xl grid grid-cols-3 gap-2`.
* **Thumbnails:**
  1. `brain-mri-axial.png` (Axial MRI)
  2. `cerebral-angiography.png` (Angiography)
  3. `brain-pet-perfusion.png` (PET Perfusion)
* **Aspect Ratio:** Each thumbnail container uses `aspect-[4/3] rounded-lg overflow-hidden`.
* **Styling:** Glass tray with `bg-black/40 backdrop-blur-md border border-teal-500/30 shadow-2xl`.

### 8.2 Comparison with Approved Design
1. **Asset Match & Order:** The 3 thumbnail assets and their display order (Axial $\rightarrow$ Angiography $\rightarrow$ PET) **match the approved reference exactly**.
2. **Width & Spacing:** The current width ($380 \text{ px}$) is within $4\%$ of the reference width ($\approx 365 \text{ px}$). The 3-column grid with 8 px gap accurately reflects the design.
3. **Spatial Disconnection:** In B6, because the main MRI is letterboxed to a height of 286.7 px inside a 610 px stage, the gallery tray sits $161.7 \text{ px} + 24 \text{ px} \approx 185 \text{ px}$ below the actual brain anatomy.
4. **Target B8 Integration:** When the main MRI is properly scaled to its full $\approx 540 \text{ px}$ height, the gallery tray will sit naturally beneath the brain contour (with a modest vertical margin of $16–24 \text{ px}$), recreating the unified diagnostic console aesthetic seen in the reference.

---

## 9. Responsive Constraints

Reviewing existing Stage B6 evidence across all standard viewports:

| Viewport | Current MRI Stage Geometry | Current Rendered Brain Size | Gallery Width | Responsive Status & Known Issues |
|---|---|---|---|---|
| **390 × 844** (Mobile) | $326 \times 421 \text{ px}$ | $\approx 214 \times 210 \text{ px}$ | $326 \text{ px}$ | Stacks vertically below cards. Usable, but letterboxed. |
| **768 × 900** (Tablet) | $640 \times 481 \text{ px}$ | $\approx 315 \times 309 \text{ px}$ | $380 \text{ px}$ | **Known Issue:** Header horizontal overflow of $\approx 26 \text{ px}$ (outside Testimonials scope; preserved). |
| **820 × 900** (Tablet) | $692 \times 481 \text{ px}$ | $\approx 315 \times 309 \text{ px}$ | $380 \text{ px}$ | Stacks vertically below cards; artwork parent is centered. |
| **1024 × 900** (Small Desktop) | $430 \times 610 \text{ px}$ | $\approx 283 \times 277 \text{ px}$ | $304 \text{ px}$ | **Known Issue:** Artwork parent width is $336 \text{ px}$, causing the 430 px MRI stage to overflow its column by $\approx 94 \text{ px}$. |
| **1536 × 864** (Standard Desktop) | $430 \times 610 \text{ px}$ | $\approx 283 \times 277 \text{ px}$ | $380 \text{ px}$ | Artwork parent is $549.34 \text{ px}$. Significant empty letterbox space. |
| **1672 × 941** (Approved Reference) | $430 \times 610 \text{ px}$ | $\approx 283 \times 277 \text{ px}$ | $380 \text{ px}$ | Critical visual deficit: brain is $1.95\times$ too small; floating black box. |

### Responsive Strategy for Stage B8
* **Desktop ($\ge 1024\text{ px}$):**
  * Stage width must fit comfortably inside the `lg:col-span-5` container. At 1024 px, `col-span-5` provides $\approx 336–360 \text{ px}$; at 1280 px+, it provides $450–550 \text{ px}$.
  * The MRI container should use responsive sizing (e.g. `w-full max-w-[480px] lg:max-w-[500px] h-[480px] lg:h-[540px]`).
* **Mobile / Tablet ($< 1024\text{ px}$):**
  * Fluid scaling maintaining 1:1 or 4:5 aspect ratio without fixed height letterboxing.
* **Preserved Constraints:**
  * Do not touch Header at 768 px.
  * Do not alter the editorial column layout or card animations.

---

## 10. Recommended B8 Implementation Strategy

### Decisive Architectural Recommendations:

1. **Asset Reframing (Cropped Derivative):**
   * **Action:** Generate a dedicated, square-to-portrait derivative asset from `brain-mri-sagittal.png` (e.g., `public/image/testimonials/brain-mri-sagittal-focus.png` or `.webp`), cropping out the unused left $526 \text{ px}$ margin ($x \in [520, 1536]$, $y \in [0, 1024]$).
   * **Rationale:** Completely eliminates the 3:2 landscape mismatch at zero computational runtime cost and ensures that $100\%$ of container width is devoted to diagnostic anatomy.

2. **Stage Geometry Realignment:**
   * **Action:** Reconfigure the MRI stage container in `TestimonialsSection.tsx` from `h-[610px] lg:w-[430px]` to a properly proportioned near-square/portrait stage (e.g. `w-full max-w-[480px] lg:w-[480px] h-[500px] lg:h-[520px]`).
   * **Rationale:** Provides the necessary physical canvas ($\approx 520 \text{ px}$ height) to render the brain at approved reference scale ($\approx 520 \times 540 \text{ px}$).

3. **Rendering Strategy Transition:**
   * **Action:** Render the reframed asset with `fill`, `object-cover` (or `object-contain` within the reframed 1:1/4:5 stage), eliminating vertical letterbox padding.

4. **Edge Blending & Radial Masking:**
   * **Action:** Apply a soft CSS vignette mask to the image container:
     ```css
     [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_95%)]
     ```
   * **Rationale:** Eradicates the visible rectangular edges entirely, allowing the dark pixels of the scan to blend continuously into the teal halo, exactly matching the approved artwork.

5. **Gallery Reconnection:**
   * **Action:** Retain current gallery tray width ($380 \text{ px}$), assets, and order, but reduce top margin from `mt-6` to `mt-2` or `mt-3` to dock directly beneath the cranial base.

---

## 11. Scope of Permitted Files for Stage B8

The following files are strictly identified as authorised for modification during Stage B8:

1. `src/components/home/TestimonialsSection.tsx` (MRI stage dimensions, Image props/classes, gallery vertical margin).
2. `public/image/testimonials/brain-mri-sagittal-focus.png` (or `.webp`) (NEW cropped derivative asset, if approved).

**Explicitly Prohibited in Stage B8:**
* No modification to `src/components/layout/Header.tsx`.
* No modification to `src/app/globals.css`.
* No modification to testimonial card content, typography, or animation.
* No modification to carousel rotation logic or event handlers.
* No modification to other homepage sections or admin routes.

---

## 12. Explicit Unresolved Questions and Limitations

1. **Asset Creation Permission:**
   Stage B8 requires an explicit decision from the project lead on whether to:
   * **Choice A (Recommended):** Add an optimised cropped asset `public/image/testimonials/brain-mri-sagittal-focus.webp` (approx. 1016×1024 px).
   * **Choice B (CSS-only):** Retain `brain-mri-sagittal.png` unmodified and achieve the crop purely via CSS (`object-cover`, custom `object-position: 85% center`, and container clipping). *Note: Choice B leaves higher runtime memory overhead and potential responsive positioning drift.*
2. **1024px Grid Column Overflow:**
   At 1024px viewport, the 5-column artwork span provides only $\approx 336 \text{ px}$ width. Stage B8 will need to decide whether to set `max-w-[340px]` at `1024px` and scale up to `480px` at `1280px+` (`xl:` breakpoint), or adjust the grid ratio (e.g. `lg:col-span-6`).
