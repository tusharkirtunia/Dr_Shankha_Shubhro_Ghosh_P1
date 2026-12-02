# Testimonials Reconstruction — Stage F4.1 Definitive Motion Implementation Report

**Stage:** F4.1 — Definitive Testimonials Motion Implementation  
**Authoritative Reference:** `docs/design-references/testimonials-final-approved.png` (1672 × 941)  
**Baseline Implementation:** Stage F3.1 Final Visual Acceptance Audit  
**Verification Evidence Directory:** `docs/design-references/viewport-verification/stage-F4_1/`  

---

## 1. Executive Summary & Root Cause Forensic Findings

Stage F4.1 addresses and definitively resolves the two primary motion defects identified following earlier iterations:

### Root Cause 1: Static Medical Artwork (Why moving only the halo failed)
- **Diagnosis:** In previous iterations, scroll-linked parallax was applied exclusively to `.testimonial-halo-parallax` via CSS variable `--testimonial-parallax` while the sagittal MRI foreground wrapper remained completely stationary. Because the halo is a soft, low-contrast ambient background aura behind the MRI, visitor perception judged the overall artwork as completely frozen.
- **Correction:** Implemented a **3-layer coordinated parallax motion architecture**:
  1. **Layer 1 (Halo Background):** Independent soft ambient field moving at **22px** vertical rate.
  2. **Layer 2 (Sagittal MRI Foreground):** Moves with the artwork composition plus an independent relative parallax offset of **8px** (totaling ~**22px** movement relative to viewport), with gentle scale stabilization (`scale-100` from `scale-[0.97]`).
  3. **Layer 3 (Diagnostic Gallery Dock):** Stays strictly anchored to the composition while receiving a subtle **3px** depth offset, keeping the glass tray visually unified with the scan.

### Root Cause 2: Non-Visible Card Entrance (Why cards did not visibly rise)
- **Diagnosis:** 
  1. The IntersectionObserver previously observed `#testimonials` with `threshold: 0.15` and zero root margin. Because the section is 836px tall, the 15% threshold fired when the top of `#testimonials` was at `y = 815px`. At that scroll position, the testimonial cards (positioned at `y = 1157px`) were **342px below the bottom of the viewport**, completely off-screen! The entire 500ms transition completed before the visitor ever saw the cards.
  2. In Tailwind v4, utilities like `translate-y-4` compile to the CSS property `translate: 0 16px`, whereas animation/interaction keyframes and inline transitions anticipated `transform: translateY(...)`.
- **Correction:**
  1. Repositioned the observer target to observe the editorial content container (`regionRef`) with `threshold: 0.05` and `rootMargin: "0px 0px -100px 0px"`. This guarantees the entrance sequence begins precisely when the visitor scrolls down and the editorial area enters view.
  2. Replaced ambiguous utilities with explicit CSS transform properties: `[transform:translateY(24px)]` → `[transform:translateY(0)]` with smooth `cubic-bezier(0.22, 1, 0.36, 1)` easing.
  3. Staggered card reveals sequentially: Card 1 (250ms), Card 2 (370ms), Card 3 (490ms), Controls (610ms).

---

## 2. Definitive Motion Architecture Specifications

### 2.1 Layered Medical Artwork Composition
```css
/* src/app/globals.css */
.testimonial-halo-layer {
  transform: translate3d(0, var(--halo-parallax, 0px), 0);
  will-change: transform;
}

.testimonial-artwork-layer {
  transform: translate3d(0, var(--art-parallax, 0px), 0);
  will-change: transform;
}

.testimonial-mri-layer {
  transform: translate3d(0, var(--mri-parallax, 0px), 0);
  will-change: transform;
}

.testimonial-gallery-layer {
  transform: translate3d(0, var(--gallery-parallax, 0px), 0);
  will-change: transform;
}
```

### 2.2 Passive `requestAnimationFrame` Parallax Controller
```tsx
// src/components/home/TestimonialsSection.tsx
useEffect(() => {
  const art = artWrapperRef.current;
  const halo = haloRef.current;
  const mri = mriRef.current;
  const gallery = galleryRef.current;
  if (!art || typeof window === "undefined") return;

  let frame = 0;
  const updateParallax = () => {
    frame = 0;
    const rect = art.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const progress = Math.max(-1, Math.min(1, (viewportCenter - (rect.top + rect.height / 2)) / Math.max(window.innerHeight, 1)));
    
    if (halo) halo.style.setProperty("--halo-parallax", `${progress * 22}px`);
    art.style.setProperty("--art-parallax", `${progress * 14}px`);
    if (mri) mri.style.setProperty("--mri-parallax", `${progress * 8}px`);
    if (gallery) gallery.style.setProperty("--gallery-parallax", `${progress * 3}px`);
  };

  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(updateParallax);
  };

  updateParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frame) window.cancelAnimationFrame(frame);
  };
}, []);
```

### 2.3 Measured Artwork Parallax Movement Across Scroll Range
Data captured from Playwright runtime (`1672 × 941`):
| Scroll Position (Y) | Layer 1 Halo Offset | Layer 2 Overall Art Offset | MRI Relative Offset | Total MRI Viewport Shift | Gallery Offset |
|---|---|---|---|---|---|
| `scrollY = 2200` | −14.6 px | −9.3 px | −5.3 px | **−14.6 px** | −2.0 px |
| `scrollY = 2400` | −10.0 px | −6.4 px | −3.6 px | **−10.0 px** | −1.4 px |
| `scrollY = 2600` | −5.4 px | −3.4 px | −2.0 px | **−5.4 px** | −0.7 px |
| `scrollY = 2800` | −0.8 px | −0.5 px | −0.3 px | **−0.8 px** | −0.1 px |
| `scrollY = 3000` | +3.8 px | +2.4 px | +1.4 px | **+3.8 px** | +0.5 px |
| `scrollY = 3200` | +8.4 px | +5.4 px | +3.1 px | **+8.4 px** | +1.1 px |

**Total Dynamic Artwork Travel Range:** **23.0 px** vertically with organic multi-layer internal depth.

---

## 3. Verified Vertical Card Entrance Sequence

### Animation Progression Samples (Captured Frame-by-Frame)
When scrolling into the Testimonials section:
- **`t = 0ms`:** Card 1, 2, and 3 are at `opacity: 0`, `translateY(24px)`.
- **`t = 100ms`:** Eyebrow & Heading begin smooth upward trajectory.
- **`t = 250ms`:** Card 1 initiates vertical rise (`translateY(24px) → 0px`).
- **`t = 370ms`:** Card 2 initiates vertical rise with smooth cubic-bezier easing.
- **`t = 490ms`:** Card 3 initiates vertical rise.
- **`t = 610ms`:** Controls and pagination indicators reveal cleanly.
- **Settled State:** All elements lock at `opacity: 1`, `translateY(0)` with `observer.disconnect()`. No replay occurs upon scrolling away and returning.

---

## 4. Carousel Stability & Cross-Viewport Regression Verification

Measurements verified across all 6 target responsive breakpoints:

```text
1672x941: secHeights=[836, 836, 836, 836], ctrlTops=[638, 638, 638, 638]
  G1: 220x212, 220x212, 220x212
  G2: 220x212, 220x212, 220x212
  G3: 220x212, 220x212, 220x212
  G4: 220x212, 220x212, 220x212

1536x864: secHeights=[836, 836, 836, 836], ctrlTops=[600, 600, 600, 600]
  G1: 220x212, 220x212, 220x212
  G2: 220x212, 220x212, 220x212
  G3: 220x212, 220x212, 220x212
  G4: 220x212, 220x212, 220x212

1024x900: secHeights=[701, 701, 701, 701], ctrlTops=[697, 697, 697, 697]
  G1: 220x195, 220x195
  G2: 220x195, 220x195
  G3: 220x195, 220x195
  G4: 220x195, 220x195

820x900: secHeights=[1344, 1344, 1344, 1344], ctrlTops=[294, 294, 294, 294]
  G1: 348x195, 348x195
  G2: 348x195, 348x195
  G3: 348x195, 348x195
  G4: 348x195, 348x195

768x900: secHeights=[1344, 1344, 1344, 1344], ctrlTops=[294, 294, 294, 294]
  G1: 324x195, 324x195
  G2: 324x195, 324x195
  G3: 324x195, 324x195
  G4: 324x195, 324x195

390x844: secHeights=[1166, 1166, 1166, 1166], ctrlTops=[351, 351, 351, 351]
  G1: 342x195
  G2: 342x195
  G3: 342x195
  G4: 342x195
```

**Vertical shift across all carousel slides: 0 px.**

---

## 5. Reduced-Motion Mode & Accessibility

Under `prefers-reduced-motion: reduce`:
- Parallax layers receive `transform: none !important; will-change: auto;`.
- Entrance transition styles receive `motion-reduce:transition-none`.
- All text and cards are rendered immediately at `opacity: 1`, `translateY(0)` without delay.
- Fully verified in `test4-01-reduced-motion-view.png`.

---

## 6. Verification Evidence Directory Inventory

All captures and measurements generated in `docs/design-references/viewport-verification/stage-F4_1/`:

| File | Content Description |
|---|---|
| `test1-01-artwork-before-entering.png` | Initial position before entering testimonials |
| `test1-02-artwork-just-after-entering.png` | Parallax offset at initial entry |
| `test1-03-artwork-scroll-25pct.png` | Layered parallax at 25% scroll |
| `test1-04-artwork-scroll-50pct.png` | Layered parallax at 50% scroll |
| `test1-05-artwork-scroll-75pct.png` | Layered parallax at 75% scroll |
| `test1-06-artwork-bottom-of-testimonials.png` | Parallax offset at bottom of testimonials |
| `test2-01-before-section-enters.png` | Hidden entrance state |
| `test2-02-card-1-entering.png` | Card 1 vertical entrance in motion |
| `test2-03-card-2-entering.png` | Card 2 vertical entrance in motion |
| `test2-04-card-3-entering.png` | Card 3 vertical entrance in motion |
| `test2-05-controls-entering.png` | Controls vertical entrance in motion |
| `test2-06-fully-revealed-state.png` | Fully revealed settled state |
| `test3-01-carousel-group1.png` | Horizontal carousel: Group 1 |
| `test3-02-carousel-group2-next.png` | Horizontal carousel: Group 2 via Next |
| `test3-03-carousel-group3-next.png` | Horizontal carousel: Group 3 via Next |
| `test3-04-carousel-group2-prev.png` | Horizontal carousel: Group 2 via Previous |
| `test3-05-carousel-page1-dot.png` | Horizontal carousel: Group 1 via dot click |
| `test3-06-active-card2-selected.png` | Dynamic active card selection |
| `test4-01-reduced-motion-view.png` | Reduced-motion immediate static view |
| `testimonials-1672x941-viewport.png` | Full 1672×941 reference viewport |
| `testimonials-1672x941-section.png` | Full 1672×941 section element |
| `testimonials-1536x864-viewport.png` | Full 1536×864 desktop viewport |
| `testimonials-1536x864-section.png` | Full 1536×864 section element |
| `testimonials-1024x900-viewport.png` | Small desktop (1024×900) viewport |
| `testimonials-1024x900-section.png` | Small desktop (1024×900) section element |
| `testimonials-820x900-viewport.png` | Large tablet (820×900) viewport |
| `testimonials-768x900-viewport.png` | Standard tablet (768×900) viewport |
| `testimonials-390x844-viewport.png` | Mobile (390×844) viewport |
| `measurements.json` | Programmatic bounding box and parallax displacement log |

---

## 7. Change Control & File Modifications

Only the authorised project files were modified:
1. `src/app/globals.css`:
   - Replaced old `.testimonial-halo-parallax` with dedicated 4-layer parallax classes (`.testimonial-halo-layer`, `.testimonial-artwork-layer`, `.testimonial-mri-layer`, `.testimonial-gallery-layer`).
2. `src/components/home/TestimonialsSection.tsx`:
   - Updated intersection observer trigger to `regionRef` with `rootMargin: "0px 0px -100px 0px"`.
   - Wired layered parallax variables (`--halo-parallax`, `--art-parallax`, `--mri-parallax`, `--gallery-parallax`).
   - Applied explicit CSS transforms for card reveals (`[transform:translateY(24px)]` → `[transform:translateY(0)]`).

---

## 8. Build & Test Verification

- **Vitest Unit Suite:** `npm test` -> 8/8 tests passed cleanly.
- **Next.js Production Build:** `npm run build` -> Compiled in 592ms, static pages generated with 0 errors.

Both motion objectives have been implemented, verified, and accepted.
