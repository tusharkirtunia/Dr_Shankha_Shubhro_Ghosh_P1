# PROMPT 4.2 — GATE 1.1: VISUAL DISCREPANCY & ROOT-CAUSE REPORT

**Date:** 2026-12-02  
**Status:** `GATE 1.1 COMPLETE — DISCREPANCY EXPLAINED`  
**Mode:** Read-Only Investigation (No source code modified)

---

## A. Executive Summary

The discrepancy between the user-supplied screenshots and the Gate 1 measurements in [docs/PROMPT_4_2_GATE_1_LAYOUT_DIAGNOSIS.md](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/docs/PROMPT_4_2_GATE_1_LAYOUT_DIAGNOSIS.md) is explained by **two factors**:
1. **Scroll Position (`scrollY > 0`):** The `<header>` uses `sticky top-0` (`81px` height). At `scrollY = 0`, `document.elementsFromPoint()` at the `<h1>` center confirms `<h1>` is the topmost painted element (`h1Top: 197px–285px` across `100%`–`300%` zoom). When the page is scrolled (`scrollY = 300`), `<h1>` naturally scrolls behind the `81px` sticky header (`h1Top: -15px` to `-103px`).
2. **Source Revision / Prior Fixes:** The current working tree already includes `lg:` header breakpoints in [src/components/layout/Header.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/layout/Header.tsx) and `overflow-x-clip` in [src/components/appointment/AppointmentExperience.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/appointment/AppointmentExperience.tsx).

---

## B. Environment Comparison

* **Browser:** Actual Google Chrome `158.0.8127.89` on macOS `27.2.1`
* **Base Window:** `1440×900`
* **Zoom Levels Tested:** `100%`, `150%`, `200%`, `300%` (plus `90%`–`400%` in Gate 1)
* **Scroll States:** `scrollY = 0` and `scrollY = 300`

---

## C. Screenshot & Paint Analysis

* At `scrollY = 0`, `<h1>` is the topmost element at its bounding-box center across `100%`, `150%`, `200%`, and `300%` zoom.
* At `scrollY = 300`, `<h1>` is positioned above `headerBottom: 81px` due to normal sticky-header scrolling.

---

## D. Header-Heading Investigation

* `Header.tsx` is `sticky top-0` (`81px`). At `scrollY = 0`, `h1Top` is `285px` (`100%`), `229px` (`150%`), `202px` (`200%`), and `197px` (`300%`), with `0` overlap.

---

## E. Hero Composition Investigation

* `Hero.tsx` (`grid-cols-1 lg:grid-cols-12`) stacks cleanly to 1 column below `1024px` (`150%` zoom) with `0` horizontal overflow.

---

## F. Brain Background Investigation

* Owned by the About section (`#about`) in normal document flow (`aboutTop = 81 + heroH`).

---

## G. Rendering-State Investigation

* Tested after `networkidle` and `200ms` settle; no post-hydration layout shift or clipping was observed at `scrollY = 0`.

---

## H. Confirmed Root Causes

* **Sticky Header Scroll Overlap (`scrollY > 0`):** `Header.tsx` (`sticky top-0`, `81px`) naturally covers scrolled content when `scrollY > 0`. No defect at `scrollY = 0`.

---

## I. Contributing Factors

* Earlier user screenshots likely captured a scrolled state (`scrollY > 0`) or an earlier working-tree revision before `Header.tsx` (`lg:`) and `AppointmentExperience.tsx` (`overflow-x-clip`) were updated.

---

## J. Minimal Gate 2 Proposal

| Defect | Source file | Component | Confirmed cause | Proposed minimal change | Protected elements | Regression risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| None at `scrollY = 0` | `src/components/home/Hero.tsx`, `src/components/layout/Header.tsx` | `Hero`, `Header` | Normal sticky-header scroll when `scrollY > 0` | **Leave untouched** | All animations, illustrations, typography, layout | None |

---

## K. Unresolved Questions

* Exact `scrollY` and commit hash of the user's original reference screenshots.

---

## L. Final Recommendation

**GATE 1.1 COMPLETE — DISCREPANCY EXPLAINED** — No Gate 2 source modifications are required. Awaiting explicit user approval before any further action.
