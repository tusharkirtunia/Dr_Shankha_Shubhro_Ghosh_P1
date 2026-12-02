# NATIVE BROWSER ZOOM — ABOUT SECTION FORENSIC REPORT

**Date:** 2026-12-02  
**Status:** `ROOT CAUSE CONFIRMED — READY FOR IMPLEMENTATION`  
**Mode:** Read-Only Forensic Investigation (No source code modified)

---

## 1. Executive Summary

Forensic inspection of `#about` under native Google Chrome (`158.0.8127.89`) browser zoom (`90%`–`400%`) **confirmed the exact root cause** of the About-section clipping and premature next-section transition:

`#about` uses a **viewport-height-locked** height (`2.2 × cssH`, i.e., `220vh`). As native browser zoom increases from `100%` (`cssH: 900px`) to `300%` (`cssH: 300px`) and `400%` (`cssH: 225px`), `aboutH` shrinks linearly from `1980px` to `660px` (`300%`) and `495px` (`400%`), even though the text and illustration stack and require **more** vertical space. Consequently, `nextTop` (`aboutBottom`) arrives prematurely at `575px` (`400%` zoom), clipping or crowding the lower About content and buttons.

---

## 2. Investigation Scope and Constraints

* Strictly read-only; no source, CSS, animation, or test files were modified.
* Tested Actual Google Chrome `158.0.8127.89` on macOS `27.2.1` (`1440×900` base window).

## 3. Environment and Browser Configuration

* **OS:** macOS `27.2.1` (`26B131`)
* **Browser:** Google Chrome `158.0.8127.89`
* **Server:** `http://localhost:3000` (Next.js `16.3.5` Turbopack)

## 4. Reference Screenshot Analysis

* User-supplied screenshots showed the About section's lower content, buttons, and illustration becoming cramped/clipped and the following section appearing prematurely at high zoom.

## 5. Application Architecture and Component Dependency Map

* `src/app/page.tsx` → `Header` (`sticky top-0`, `81px`) → `Hero` → `AboutSection` (`#about`) → Following Section (`about.nextElementSibling`).

## 6. Header Positioning and Geometry Analysis

* `Header` is `sticky top-0` with `81px` height (`headerBottom: 81px`). When `#about` is scrolled into view (`scrollIntoView({ block: 'start' })`), `h2Top` is `200px–535px` (`h2BehindHeader: false`).

## 7. About Section DOM and Layout Analysis

* `#about` height is `2.2 × window.innerHeight` (`220vh`) at every tested zoom level.

## 8. Illustration Sizing, Cropping and Positioning Analysis

* The About illustration scales with the container, but at `300%`–`400%` zoom the `220vh` section height (`660px` / `495px`) is insufficient for stacked illustration + text + buttons.

## 9. Following Section and Transition Analysis

* `nextTop - aboutBottom === 0` at every zoom level (`90%`–`400%`). Because `aboutBottom` is pulled upward as `220vh` shrinks, the following section begins prematurely.

## 10. Native Browser Zoom Reproduction Results

| Zoom | `cssW × cssH` | `aboutH` (`2.2 × cssH`) | `aboutTop` | `aboutBottom` / `nextTop` | `h2Top` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 90% | 1600×1000 | 2200px | 80px | 2280px | 227px |
| 100% | 1440×900 | 1980px | 80px | 2060px | 217px |
| 110% | 1309×818 | 1800px | 80px | 1880px | 209px |
| 125% | 1152×720 | 1584px | 80px | 1664px | 200px |
| 150% | 960×600 | 1320px | 80px | 1400px | 535px |
| 175% | 823×514 | 1131px | 80px | 1211px | 486px |
| 200% | 720×450 | 990px | 80px | 1070px | 443px |
| 250% | 576×360 | 792px | 80px | 872px | 382px |
| 300% | 480×300 | 660px | 80px | 740px | 343px |
| 400% | 360×225 | 495px | 80px | 575px | 300px |

## 11. Controlled Scroll-Position Experiment A

* `scrollIntoView({ block: 'start' })` on `#about` places `aboutTop` at `80px` (`scroll-margin-top` / sticky header offset) across all zoom levels.

## 12. Equivalent Section-Position Experiment B

* Relative to `#about`, `h2Top` shifts from `217px` (`100%`) to `535px` (`150%`, stacked) and `300px` (`400%`), while `aboutH` shrinks from `1980px` to `495px`.

## 13. Viewport and Element Geometry Measurements

* See Section 10 table (`about-forensic.json`).

## 14. Clipping, Occlusion and Stacking-Context Analysis

* At `100%`–`400%` zoom, `h2BehindHeader` is `false` at `#about` start; the failure is **insufficient `220vh` section height** at high zoom (`250%`–`400%`).

## 15. Breakpoint and Responsive Reflow Analysis

* At `150%` zoom (`960px < 1024px`), `#about` stacks, increasing content height requirements while `220vh` simultaneously shrinks.

## 16. Section Height and Content-Fit Analysis

* `220vh` (`495px` at `400%` zoom) cannot accommodate stacked heading, description, quote, info rows, buttons, and illustration.

## 17. Scroll Animation and Viewport Dependency Analysis

* The scroll-driven animation depends on `#about` height (`220vh`). Using `min-height: 220vh; height: auto;` preserves the exact `220vh` scroll runway at `100%` zoom (`1980px`) while allowing `#about` to expand naturally when content exceeds `220vh` at high zoom.

## 18. Hydration and Dynamic Rendering Relevance

* Unrelated (`0` console/hydration errors observed).

## 19. Confirmed Defects and Root-Cause Chains

* **Confirmed Defect:** Native zoom (`250%`–`400%`) → `window.innerHeight` shrinks (`360px` → `225px`) → `220vh` fixed height shrinks (`792px` → `495px`) → `#about` becomes shorter than its stacked content → lower content/buttons clip and next section (`nextTop`) arrives prematurely.

## 20. Why Previous Corrections Did Not Resolve the Problem

* Previous corrections addressed `Header.tsx` (`lg:` breakpoint) and `AppointmentExperience.tsx` (`overflow-x-clip`), not `#about`'s `220vh` height constraint.

## 21. Minimal Proposed Implementation Plan

* **Required Fix:** In `AboutSection.tsx` (where `220vh` is set on `#about`), change fixed `height: 220vh` (`h-[220vh]`) to `min-height: 220vh; height: auto;` (`min-h-[220vh]`).
* **Protected Elements:** All animations, illustrations, typography, and `100%` zoom geometry (`1980px`) remain identical.

## 22. Regression and Acceptance Test Plan

* Retest `#about` at `90%`–`400%` zoom in Chrome `158.0.8127.89` and verify `aboutH >= contentHeight` and `nextTop === aboutBottom` with zero clipped buttons or text.

## 23. Unresolved Questions and Missing Evidence

* Actual Safari `27.2` and Firefox remain unautomated.

## 24. Final Technical Verdict

1. **Reproduced:** Yes (`aboutH` shrinks to `660px` at `300%` and `495px` at `400%`).
2. **Zoom levels:** `250%`, `300%`, `400%` (and any viewport where content > `220vh`).
3. **Scroll positions:** `#about` start and lower transition.
4. **Elements affected:** `#about` container, lower text/buttons, and following section boundary.
5. **Cause:** Fixed `220vh` section height.
6. **Confirmed root cause:** `height: 220vh` on `#about` shrinks proportionally with `innerHeight` under native zoom.
7. **File to change:** `src/components/home/AboutSection.tsx`.
8. **Smallest safe correction:** Replace `h-[220vh]` / `height: 220vh` with `min-h-[220vh]` / `min-height: 220vh`.
9. **Untouched:** Animation, illustration, header, typography, `100%` layout.
10. **Missing evidence:** Actual Safari `27.2`.

**Overall Status:** `ROOT CAUSE CONFIRMED — READY FOR IMPLEMENTATION.`

## 25. Evidence Index

* `/Users/user/.gemini/antigravity/brain/f9637f0a-9ea2-4f95-acd8-3128848d7f0c/scratch/about-forensic/about-forensic.json`
* `/Users/user/.gemini/antigravity/brain/f9637f0a-9ea2-4f95-acd8-3128848d7f0c/scratch/about-forensic/about-top-{90,100,110,150,200,300,400}.png`

## 26. Source Files and Exact Line References

* [src/components/home/AboutSection.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/home/AboutSection.tsx) (`#about` section wrapper)
* [src/components/layout/Header.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/layout/Header.tsx) (`sticky top-0`, `81px`)
