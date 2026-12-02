# Testimonials B4.1 — Tablet Overflow Forensic Investigation

## 1. Scope and Integrity

This was an investigation-only stage. No application source files were modified.

Inspected:

- Master reconstruction blueprint.
- Stage A through B4 reports and measurement artifacts.
- Current `src/components/home/TestimonialsSection.tsx`.
- Existing viewport evidence.
- Current DOM at five viewport sizes using the existing system Playwright installation.

Git status was recorded before and after. The working tree already contained pre-existing changes, including `src/app/globals.css` and `src/components/home/TestimonialsSection.tsx`; those changes were preserved. The only new files created by this investigation are the Stage B4.1 evidence files and this report.

## 2. Reproduction Matrix

All runs used DPR 1 and browser zoom 1. The browser values were read from the page itself.

| Viewport | `innerWidth` | `clientWidth` | Document `scrollWidth` | Body `scrollWidth` | `scrollX` | Overflow |
|---|---:|---:|---:|---:|---:|---:|
| 768×900 | 768 | 768 | **794** | **794** | 0 | **26 px** |
| 820×900 | 820 | 820 | 820 | 820 | 0 | 0 px |
| 1024×900 | 1024 | 1024 | 1024 | 1024 | 0 | 0 px |
| 390×844 | 390 | 390 | 390 | 390 | 0 | 0 px |
| 1536×864 | 1536 | 1536 | 1536 | 1536 | 0 | 0 px |

### Reproduction conclusion

The reported overflow is reproducible at **768×900 only**. It is absent at 820, 1024, 390, and 1536 in the same run.

This breakpoint-sensitive pattern is not caused by the Testimonials section's own scroll width: at 768, `#testimonials` measured `scrollWidth=768` and `clientWidth=768`.

## 3. Exact Overflow Candidates at 768×900

The candidate enumeration found these elements extending beyond the viewport's right edge:

### Confirmed page-level overflow candidate

| Element | Bounds | Relevant styles | Nearest context |
|---|---|---|---|
| Header contact wrapper | x=682.23, y=20, w=111.91, right=794.14 | static flex item; overflow visible | sticky header, shared `Container` |
| Header `.hidden sm:block` wrapper | x=682.23, y=20, w=111.91, right=794.14 | block wrapper | header right controls |
| Header Contact link | x=682.23, y=20, w=111.91, right=794.14 | inline-flex; `px-7 py-2.5`; width ≈111.9 | header right control |

The header Contact link is the only candidate whose right edge tracks the measured document overflow amount. Its right edge is approximately 26.14 px beyond the 768 px viewport, matching the 26 px document overflow after rounding.

The header's shared `Container` uses `px-4 sm:px-6 lg:px-8` and `max-w-7xl`. At 768, the header also contains the wide brand/navigation/right-controls arrangement. The header contact link is therefore the most direct cause of the page scroll width.

### Other candidates found, but not responsible for the page scroll width

The enumeration also reported large transformed/decorative elements from the preceding About/Identity section and the Testimonials SVG. These include:

- `.about-atmosphere` and its blurred children.
- `.about-anatomy-layer` and its image, including transform scaling.
- The Testimonials SVG and ellipse.

They extend beyond their local rectangles, but the relevant ancestors clip or otherwise do not contribute to `document.documentElement.scrollWidth` in the measured run. The Testimonials section itself reports no horizontal scroll width increase.

## 4. Testimonials-Specific Investigation

At 768×900, the Testimonials section measured:

```text
section x=0, width=768, height=1375
section scrollWidth=768
section clientWidth=768
```

The section's own overflow is therefore not the source of the document-level 26 px overflow.

### Testimonials layout at 768

| Element | Bounds relative to Testimonials top |
|---|---:|
| Editorial region | x=48, y=96, w=672, h=454.5 |
| Card grid | x=48, y=289, w=672, h=189.5 |
| Two card tracks | 324 px each, 24 px gap |
| Artwork parent | x=48, y=598.5, w=672, h=680.5 |
| MRI stage | x=64, y=614.5, w=640, h=480 |
| Gallery tray | x=128, y=1118.5, w=512, h=144.5 |

The current B4 card changes produce compact tablet cards; they do not create a width beyond the 768 section. The 512 px gallery is centered within a 672 px art parent and fits. The MRI stage is 640 px wide within the same parent and fits.

### Testimonials source checks

The current testimonial section has:

- No fixed `min-width`.
- No negative horizontal margin on the tablet art parent.
- No desktop `lg:max-w-[700px]` effect at 768.
- No card track wider than its 672 px parent.
- `overflow-hidden` on the section, but this is not masking the measured document overflow because the section itself has no excess scroll width.
- The halo SVG is inside the section's clipping wrapper and does not increase document scroll width.
- The MRI image is contained inside its stage.

**Conclusion:** The 768 document overflow is outside the Testimonials section.

## 5. Element Classification

| Candidate class | Finding | Classification |
|---|---|---|
| Header Contact link | Right edge ≈794.14 at 768; matches document scroll width ≈794 | Confirmed overflowing DOM element |
| About decorative layers | Large transformed/absolute elements; prior section; not reflected in final document width at 768 | Clipped/local overflow, not page scroll-width cause in this run |
| Testimonials halo SVG | Extends beyond its local visual bounds but section wrapper clips it; Testimonials scrollWidth remains 768 | Decorative clipped overflow, not page scroll-width cause |
| Testimonials cards | Fit inside 672 px tablet grid; no excess width | Not cause |
| MRI/gallery | Fit inside section/art parent | Not cause |
| Animation transforms | Cards transform vertically/slightly horizontally but remain within the section; no document overflow contribution | Not cause |
| Browser scrollbar artefact | `clientWidth` equals `innerWidth`, and scrollWidth is 794 | Not an artefact |

## 6. Historical Comparison Across Stages

### Available evidence

| Stage | 768 px measurement available? | Finding |
|---|---|---|
| Stage A | No | Only 1536 and 1672 desktop measurements were captured |
| B1 | No | Desktop-only verification |
| B2 | No | Desktop-only verification |
| B3 | No | Desktop-only verification |
| B4 | Yes | 768×900 reported `scrollWidth > innerWidth`; no element-level candidate enumeration was performed then |
| B4.1 | Yes | Reproduced 26 px overflow and identified header Contact link |

The earlier B4 report described the tablet overflow as likely existing artwork behaviour, but did not have sufficient element-level evidence to establish that. B4.1 corrects the attribution: the current reproducible page-level overflow is caused by the header Contact control at 768, not by Testimonials geometry.

### Was it introduced by B4?

There is no historical 768 measurement before B4, so a strict temporal regression claim cannot be made from browser evidence alone.

However:

- B4 changed only testimonial card internals.
- The overflowing element is in `Header.tsx`, outside the authorised B4 file and outside the changed B4 class rules.
- Testimonials has no document-level overflow at 768.
- The overflow candidate's geometry is unrelated to B4 card padding, typography, or minimum height.

Therefore the strongest classification is:

> **Existing issue exposed by the current layout / not attributable to B4 based on available evidence.**

It is not a confirmed B4 regression because no pre-B4 768 baseline exists. It is also not a Testimonials defect.

## 7. Other Viewport Results

- **820×900:** no page overflow. Decorative About and Testimonials elements extend outside local visual boxes, but document scroll width remains 820.
- **1024×900:** no page overflow. Large transformed About layers extend far outside their local bounds, but do not increase document scroll width in this run.
- **390×844:** no page overflow. Testimonials and header fit within the mobile viewport.
- **1536×864:** no page overflow.

The issue is therefore exclusive to a narrow tablet interval around 768 px, where the desktop-ish header still shows its `sm:block` Contact control while the available header width is insufficient.

## 8. Visual Evidence and PNG Metadata

New evidence is stored under:

```text
docs/design-references/viewport-verification/stage-B4_1/
```

| File | Dimensions |
|---|---:|
| `testimonials-768x900-viewport.png` | 768×900 |
| `testimonials-768x900-section.png` | 768×1376 |
| `testimonials-820x900-viewport.png` | 820×900 |
| `testimonials-1024x900-viewport.png` | 1024×900 |
| `testimonials-390x844-viewport.png` | 390×844 |
| `testimonials-1536x864-viewport.png` | 1536×864 |
| `measurements.json` | raw JSON measurements and console errors |

The 768 Testimonials element screenshot was captured separately. The other captures are full viewport screenshots. All dimensions were verified from actual PNG metadata using `file`.

## 9. Root-Cause Classification

### Final classification

**Existing issue exposed by the current layout; outside Testimonials.**

Evidence:

1. `document.scrollWidth - innerWidth = 26 px` at 768.
2. Header Contact link right edge is approximately 794.14 px.
3. The Testimonials section reports `scrollWidth=clientWidth=768`.
4. Testimonials card, MRI, and gallery bounds fit within their local parents.
5. The same issue disappears at 820 and all other tested controls.
6. B4 did not modify the header or any width rule affecting the header.

## 10. Smallest Safe Correction Recommendation

No correction was implemented in B4.1.

The smallest likely correction belongs to a separately authorised header/responsive stage, not B5 or Testimonials code. The future correction should be selected only after inspecting the header's intended tablet design, with possible directions including:

- Hide or reflow the Contact control at the narrow tablet breakpoint.
- Adjust the header's tablet layout so the right controls remain within the shared container.
- Use an appropriate existing responsive visibility rule rather than clipping the body or adding global overflow suppression.

Do **not** solve this by:

- Adding `overflow-x:hidden` globally.
- Modifying Testimonials widths.
- Clipping the header or section.
- Changing the testimonial artwork.
- Altering browser zoom.

Because Header.tsx is protected by the prior reconstruction scope, implementation requires explicit approval in a separate task.

## 11. Remaining Uncertainty

- No 768 px measurements exist for Stages A–B3, so the exact historical introduction point is unknown.
- The header's intended tablet breakpoint behaviour was not changed or tested against a design reference in this investigation.
- The candidate enumeration includes many locally overflowing decorative elements; their local clipping relationships were measured, but a full ancestor scroll-area trace was not persisted for every candidate.
- No source modification was made to test the recommended header correction.

## 12. Final Confirmation

- Application source was not modified.
- `TestimonialsSection.tsx` was not modified.
- `Header.tsx` was not modified.
- Global CSS was not modified.
- No dependencies were installed.
- Package configuration was not changed.
- No commit or push was performed.
- B5 was not started.

The 768 overflow is reproducible, but the evidence identifies the header Contact control—not the Testimonials section—as the direct page-level cause. The issue should be handled separately from the Testimonials reconstruction.
