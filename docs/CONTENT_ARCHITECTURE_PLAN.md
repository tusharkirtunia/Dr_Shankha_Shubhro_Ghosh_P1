# Content Architecture Plan

**Project:** Dr_Shankha_Shubhro_Ghosh_P1  
**Repository:** `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`  
**Date of Audit:** October 30, 2026  

---

## 1. Existing Data Flow & Architecture Analysis

### Current Flow
Source of content (`src/data/doctorData.ts`) → Data/storage layer (`src/lib/contentStore.ts` using `localStorage` + initial fallback) → Public components (`src/components/home/*`) & Admin editors (`src/app/admin/*`).

### Limitations
- Hardcoded mock data in `doctorData.ts` includes significant demo records (fake research, demo testimonials, mock team members, placeholder contact details).
- Admin workflows utilize `localStorage`, which is browser-only and not a persistent server CMS.
- Duplicate factual strings across components and data files create maintenance overhead.

---

## 2. Recommended Content Architecture (Single Source of Truth)

### 2.1 Centralized Profile Store
Establish `src/data/doctorData.ts` as the sole authoritative repository of verified facts and structured content collections:
- **Identity & Contact:** Approved name, professional descriptor, confirmed location(s), verified phone & email.
- **Education & Timeline:** Structured array of degrees (MBBS, DLO, MD) and professional experience (Consultant Radiologist, Resident).
- **Publications & Research:** Single verified journal publication and conference presentation.
- **Clinical Scope & Modalities:** MRI, CT, X-Ray, Ultrasound, Interventional Radiology.
- **Professional Affiliations & Credentials:** IRIA membership, West Bengal Medical Council registration.

### 2.2 Schema Definitions (`src/types/content.ts`)
- **`DoctorProfile`**: Unified type containing identity, verified collections, and optional approved content.
- **`ResearchItem`**: Strictly typed for genuine publications (Title, Authors, Journal, Date, Abstract, DOI, External URL, PDF URL, Status).
- **`ExperienceItem`**: Period, Title, Institution, Description.
- **`CredentialItem`**: Title, Issuing Authority, Registration/ID Number, Year.

---

## 3. Missing-Data & Publication-State Rules

1. **Missing DOI / PDF:** If a publication has no DOI or PDF link, the UI must omit the corresponding button/link rather than rendering `#` or broken placeholders.
2. **Missing Testimonials:** If no genuine, approved testimonials exist, the Testimonials section must be hidden entirely (`null`), preventing any fallback to demo feedback.
3. **Draft / Unapproved Content:** Admin-managed articles or notes marked as `status: "draft"` must never be rendered on public routes.
4. **Missing Contact Information:** If phone or email is unconfirmed by the owner, display standard professional inquiry channels without fabricated numbers.

---

## 4. Persistence & Admin Architecture

- **Current Implementation:** Client-side `localStorage` with initial seed from `doctorData.ts`.
- **Recommendation for Phase 2:** Maintain the lightweight `localStorage` content store for prototype/demo admin persistence as currently implemented, but purge all mock/demo records from the initial seed so that only genuine CV-backed data (plus clean empty templates where applicable) is loaded by default.

---

## 5. Media Management

- **Asset Reference:** Reference images and documents via clean paths under `/public/images/` or verified remote URLs.
- **Alt Text:** Mandatory descriptive `alt` text for all images.
- **Attribution & Approval:** No stock imagery depicting patients or implying fabricated clinic locations. Use professional architectural/diagnostic illustrations only as specified.
