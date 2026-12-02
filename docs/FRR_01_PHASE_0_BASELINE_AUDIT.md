# Phase 0 Baseline Audit Report: Dr. Shankhashubhra Ghosh Website

**Document ID:** `FRR_01_PHASE_0_BASELINE_AUDIT`  
**Date:** December 2, 2026  
**Auditor:** Senior Frontend Architect, Next.js Engineer & Software Quality Auditor  
**Project:** Dr. Shankhashubhra Ghosh Website (`dr-shankha-shubhro-ghosh-p1`)  
**Status:** Read-Only Baseline Complete (No modifications made)

---

## 1. Executive Summary

This document presents the findings of the Phase 0 Read-Only Baseline Audit conducted on the existing Next.js application for Dr. Shankhashubhra Ghosh. The primary objective is to establish an evidence-based foundation of the repository state, technology stack, frontend architecture, design implementation, responsiveness, functionality, and build/lint/test performance before any responsive modifications or deployment work takes place for client review.

The application is built on **Next.js 16.3.5** (using the App Router), **React 19.2.8**, **Tailwind CSS v4**, and **TypeScript**. The codebase includes a public-facing clinical portfolio homepage, an appointment scheduling experience (`/appointment`), and an administrative management dashboard suite (`/admin/*`).

### Key Summary Metrics:
- **Build Status:** ✅ Passing (`npm run build` succeeds cleanly in static generation mode).
- **Automated Tests:** ✅ Passing (8/8 Vitest tests pass in `tests/content-integrity.test.tsx`).
- **Lint Status:** ❌ Failing with 1 ESLint error (`react-hooks/set-state-in-effect` in `src/components/home/TestimonialsSection.tsx`) and 2 warnings.
- **Git Status:** Working tree contains multiple uncommitted local modifications and numerous untracked historical/feature documentation files (`docs/*`).

---

## 2. Repository Condition

- **Repository Location:** `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`
- **Current Git Branch:** `main`
- **Remote Repository Configuration:** `origin` -> `https://github.com/tusharkirtunia/Dr_Shankha_Shubhro_Ghosh_P1.git`
- **Latest Commit:** `3f69661ab55ea0d576476a02fcba120e4f0505e2` (*"Phase 1 release: stabilize website for Vercel demo"* on Oct 31, 2026).
- **Working-Tree Status:** Uncommitted modifications exist across tracked code and data files; multiple untracked analysis reports and design docs exist under `docs/`.

---

## 3. Technology Stack

- **Framework:** Next.js `16.3.5` (App Router, Turbopack)
- **UI Library:** React `19.2.8` / React DOM `19.2.8`
- **Styling:** Tailwind CSS `^4` with PostCSS (`@tailwindcss/postcss`)
- **Language:** TypeScript `^5`
- **Testing Framework:** Vitest `^2.1.9` with `@testing-library/react` `^16.3.3` and `jsdom` `^25.0.1`
- **Linting:** ESLint `^9` with `eslint-config-next` `16.3.5`
- **Typography Fonts (Google Fonts via `next/font/google`):**
  - Sans-serif: Plus Jakarta Sans (`--font-sans`)
  - Serif: Playfair Display (`--font-serif`)

---

## 4. Frontend Component Inventory

### App Router Pages (`src/app/`)
- `src/app/layout.tsx` — Root layout defining fonts, metadata, and HTML skeleton (`h-full`, `scroll-smooth`).
- `src/app/page.tsx` — Public homepage assembling Header, Hero, AboutSection, TestimonialsSection, ResearchSection, ContactSection, Footer.
- `src/app/appointment/page.tsx` — Appointment booking page wrapper with header banner and `AppointmentExperience`.
- `src/app/admin/page.tsx` — Admin entry point / redirect.
- `src/app/admin/dashboard/page.tsx` — Admin dashboard summary.
- `src/app/admin/appointments/page.tsx` — Admin appointment management page.
- `src/app/admin/articles/page.tsx` — Admin articles management.
- `src/app/admin/login/page.tsx` — Admin authentication page.
- `src/app/admin/media/page.tsx` — Admin media library.
- `src/app/admin/news/page.tsx` — Admin news management.
- `src/app/admin/profile/page.tsx` — Admin profile manager.
- `src/app/admin/research/page.tsx` — Admin research management.
- `src/app/admin/testimonials/page.tsx` — Admin testimonials management.

### Layout Components (`src/components/layout/`)
- `src/components/layout/Header.tsx` — Sticky navigation header with mobile drawer.
- `src/components/layout/Footer.tsx` — Site footer with institutional links and copyright.

### Homepage Components (`src/components/home/`)
- `src/components/home/Hero.tsx` — Hero section with primary value proposition and CTAs.
- `src/components/home/HeroDoctorVisual.tsx` — Visual asset container for Hero.
- `src/components/home/AboutSection.tsx` — Biography and professional summary.
- `src/components/home/AboutDoctorVisual.tsx` — Visual asset container for About.
- `src/components/home/TestimonialsSection.tsx` — Patient reviews carousel / grid wrapper.
- `src/components/home/TestimonialCard.tsx` — Individual testimonial card.
- `src/components/home/ResearchSection.tsx` — Research publications and academic work overview.
- `src/components/home/ArticlesSection.tsx` / `ArticleCard.tsx` — Medical articles / insights.
- `src/components/home/PerspectivesNewsSection.tsx` — News and perspectives updates.
- `src/components/home/ContactSection.tsx` — Contact form, clinic hours, and map placeholder.
- `src/components/home/ServicesSection.tsx` / `ServiceCard.tsx` — Clinical services offered.
- `src/components/home/ExperienceTimeline.tsx` — Career and education timeline.
- `src/components/home/TeamSection.tsx` / `TeamCard.tsx` — Clinical team overview.
- `src/components/home/FAQSection.tsx` — Frequently asked questions.
- `src/components/home/TrustFeaturesSection.tsx` — Trust signals and clinical accreditation highlights.
- `src/components/home/MapPlaceholder.tsx` — Interactive/static map container.
- `src/components/home/AppointmentSection.tsx` — Embedded appointment teaser section.

### Appointment Components (`src/components/appointment/`)
- `src/components/appointment/AppointmentExperience.tsx` — Interactive multi-step appointment scheduler and request form.

### Admin Components (`src/components/admin/`)
- `src/components/admin/AdminLayout.tsx` — Admin dashboard sidebar and layout shell.
- `src/components/admin/AppointmentManagement.tsx` — Appointment review and status management.
- `src/components/admin/GoogleLocationPicker.tsx` — Location coordinate helper for admin.

### Shared UI Components (`src/components/ui/`)
- `src/components/ui/Button.tsx` — Reusable button primitive supporting variants and sizes.
- `src/components/ui/Container.tsx` — Standard max-width container wrapper (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).
- `src/components/ui/SectionHeading.tsx` — Standardized section title component.

### Styles and Data Stores
- `src/app/globals.css` — Global Tailwind CSS imports and custom utility classes.
- `src/data/doctorData.ts` — Centralized doctor profile, credentials, and bio data.
- `src/data/navigation.ts` — Navigation menu item definitions.
- `src/data/appointmentSchedule.ts` — Available consultation slots and scheduling rules.
- `src/data/demoTestimonials.ts` — Seed testimonials dataset.
- `src/lib/contentStore.ts` — LocalStorage/memory persistence layer for CMS content.
- `src/lib/appointmentStore.ts` — LocalStorage/memory persistence layer for appointments.
- `src/lib/utils.ts` — Tailwind class merging utility (`clsx` + `tailwind-merge`).

---

## 5. Page-by-Page Design Implementation Audit

1. **Homepage (`src/app/page.tsx`):**
   - Clean structural composition orchestrating the core narrative flow. Uses semantic HTML (`<main>`, `<section>`).
2. **Hero (`src/components/home/Hero.tsx`):**
   - Implemented with a deep emerald/teal diagnostic palette (`#042f2e`), responsive grid layout (`lg:grid-cols-2`), typographic hierarchy using Playfair Display for headings and Plus Jakarta Sans for body text.
3. **About (`src/components/home/AboutSection.tsx`):**
   - Combines biographical narratives with `ExperienceTimeline` and credentials layout.
4. **Testimonials (`src/components/home/TestimonialsSection.tsx`):**
   - Displays patient experiences via `TestimonialCard` with responsive grid/carousel layout. Contains the lint error noted in Section 8.
5. **Research (`src/components/home/ResearchSection.tsx`):**
   - Summarizes academic publications, radiology research, and clinical contributions.
6. **Perspectives (`src/components/home/PerspectivesNewsSection.tsx`):**
   - Renders articles and news updates in a card grid format.
7. **Contact (`src/components/home/ContactSection.tsx`):**
   - Houses clinic contact details, hours, contact form, and `MapPlaceholder`.
8. **Footer (`src/components/layout/Footer.tsx`):**
   - Institutional footer with navigation links, copyright, and disclaimer.
9. **Appointment Page (`src/app/appointment/page.tsx` & `AppointmentExperience.tsx`):**
   - Dedicated multi-step booking routine supporting consultation type selection, date/slot picker, and patient information submission.

---

## 6. Responsiveness Implementation Audit

- **Breakpoints:** Relies on Tailwind's default responsive prefix scale (`sm`, `md`, `lg`, `xl`, `2xl`).
- **Container Sizing:** Uses standard responsive padding (`px-4 sm:px-6 lg:px-8`) and max widths (`max-w-7xl`).
- **Mobile Navigation:** `Header.tsx` includes a mobile drawer toggle for smaller viewports.
- **Typography:** Uses responsive font sizing (e.g., `text-4xl sm:text-5xl lg:text-6xl`) to scale fluidly across small mobile, tablet, and desktop viewports.
- **Identified Risks:** Certain absolute positioning elements or decorative background circles (`blur-3xl`, negative margins) require empirical verification across exact viewport widths (e.g. 320px iPhone SE up to 1440px+ desktop) during Phase 4 browser verification.

---

## 7. Functionality Inventory

| Feature | Status | Verification Notes |
| :--- | :---: | :--- |
| Logo Navigation | A | Implemented and verified via routing |
| Header Links | A | Verified in `Header.tsx` |
| Homepage CTAs | A | Verified routing to appointment & sections |
| Appointment Navigation | A | Verified route `/appointment` |
| Appointment Schedule Selection | A | Verified in `AppointmentExperience.tsx` |
| Appointment Form | A | Verified input collection |
| Form Validation | B | Basic client validation implemented; unverified edge cases |
| Footer Links | A | Verified links in `Footer.tsx` |
| Mobile Navigation | B | Hamburger toggle implemented; requires physical viewport testing |
| Admin Dashboard & Management | B | CRUD pages exist under `/admin/*` backed by LocalStorage |

*Classification Key:*
- **A:** Implemented and independently verified.
- **B:** Implemented but not independently verified across all browsers/edge cases.
- **C:** Partially implemented.
- **D:** Not implemented.
- **E:** Demo-only.

---

## 8. Build, Test, and Lint Results

- **Production Build (`npm run build`):**
  - **Command:** `next build`
  - **Exit Code:** `0` (Success)
  - **Output Summary:** Successfully compiled with Turbopack, optimized production build generated 15 static/prerendered routes (`/`, `/admin`, `/admin/appointments`, `/admin/articles`, `/admin/dashboard`, `/admin/login`, `/admin/media`, `/admin/news`, `/admin/profile`, `/admin/research`, `/admin/testimonials`, `/appointment`, etc.).
- **Automated Tests (`npm run test`):**
  - **Command:** `vitest run`
  - **Exit Code:** `0` (Success)
  - **Output Summary:** 1 test file passed (`tests/content-integrity.test.tsx`), 8/8 tests passed successfully.
- **Linting (`npm run lint`):**
  - **Command:** `eslint`
  - **Exit Code:** `1` (Failure)
  - **Errors/Warnings:**
    - Error in `src/components/home/TestimonialsSection.tsx:73:7`: `react-hooks/set-state-in-effect` (Calling setState synchronously within an effect can trigger cascading renders).
    - Warning in `src/components/appointment/AppointmentExperience.tsx`: `'getScheduleById' is defined but never used`.
    - Warning in `src/components/home/TestimonialsSection.tsx`: `'Container' is defined but never used`.

---

## 9. Existing Known Issues

1. **ESLint Rule Violation:** `src/components/home/TestimonialsSection.tsx` triggers `react-hooks/set-state-in-effect` rule during linting.
2. **Unused Imports/Variables:** Minor TypeScript/ESLint warnings for unused imports in `AppointmentExperience.tsx` and `TestimonialsSection.tsx`.
3. **LocalStorage Persistence in Admin/Appointment:** State is stored in browser localStorage; clearing browser storage resets demo modifications.

---

## 10. Risks to the Approved Design

- **Viewport Truncation on Edge Devices:** Potential layout wrapping issues on narrow mobile viewports (320px–375px) due to fixed headings or complex flex/grid containers.
- **Hydration / Effect Warnings:** Synchronous state updates in effects (`TestimonialsSection.tsx`) may cause client/server rendering warnings during rapid re-renders.

---

## 11. Files Likely to Require Changes

*Note: In accordance with Phase 0 absolute restrictions, no files have been modified. The following files are identified for inspection or future remediation phases:*
- `src/components/home/TestimonialsSection.tsx` (for lint error resolution if addressed in subsequent phases)
- `src/components/appointment/AppointmentExperience.tsx` (for unused variable cleanup)
- CSS / Tailwind configuration or responsive utility classes if responsive defects are discovered during client review.

---

## 12. Recommended Phase 1 Audit Plan

1. **Viewport Matrix Testing:** Test all pages across device widths: 320px (Small Mobile), 375px (Standard Mobile), 414px (Large Mobile), 768px (Tablet), 1024px (Laptop), 1280px (Desktop), 1536px+ (Large Desktop).
2. **Interactive Flow Verification:** End-to-end testing of appointment booking, form submission, and admin management CRUD flows.
3. **Cross-Browser Smoke Testing:** Verify rendering on major browsers (Chrome, Safari, Firefox, Edge).

---

## 13. Limitations and Unverified Observations

- This audit was performed under strict **Read-Only** restrictions. No source code, configuration files, or build artifacts were altered.
- Visual inspection across physical mobile devices and tablets requires manual execution or browser simulation during the upcoming review phases.
