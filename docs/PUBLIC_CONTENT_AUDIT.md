# Public Content & Mock Register Audit

**Project:** Dr_Shankha_Shubhro_Ghosh_P1  
**Repository:** `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`  
**Date of Audit:** October 30, 2026  

---

## 1. Scope and Inspected Public Sections

Every public section of the Next.js App Router application was audited by inspecting source components (`src/components/home/*`, `src/components/layout/*`, `src/data/doctorData.ts`, and `src/app/page.tsx`).

---

## 2. Exhaustive Public Section Inventory & Audit Table

| Section | Component File | Current Content Summary | Content Category | Evidence Status | Evaluation & Treatment | Proposed Action / Destination |
|---|---|---|---|---|---|---|
| Header | `src/components/layout/Header.tsx` | Dr. Shankha Shubhro Ghosh, Radiologist, Nav links, Contact CTA | Navigation | REPOSITORY_PRESENT / CV_PROVIDED | Retain structure; update name spelling to match confirmed owner profile. | Single source of truth for name/descriptor. |
| Hero | `src/components/home/Hero.tsx` | "Dedicated to Excellence in Diagnostic Radiology", Kolkata location, CT/MRI focus, CTAs | Hero / Identity | REPOSITORY_PRESENT / MOCK_OR_PLACEHOLDER | Replace generic copy with CV-backed summary (3+ years experience, diagnostic & interventional radiology). | Connect to central `doctorProfile`. |
| About | `src/components/home/AboutSection.tsx` | Short bio, quotation, diagnostic scope illustration | Professional Identity | REPOSITORY_PRESENT / MOCK_OR_PLACEHOLDER | Replace placeholder bio with authenticated CV summary and qualifications (MD, MBBS, DLO). | Update data store with verified education and experience. |
| Research | `src/components/home/ResearchSection.tsx` | 3 Demo research papers (Standardized Reporting, Ultrasonography, Tele-Radiology) with fake DOIs | Research & Publications | MOCK_OR_PLACEHOLDER | **Critical Issue:** All 3 current research cards are mock/demo placeholders. Replace with the genuine CV publication (Thyroid Cartilage Invasion in Laryngeal Cancer, IJSR 2021) and genuine presentation. | Remove demo items; insert genuine CV research item. |
| Perspectives | `src/components/home/ArticlesSection.tsx` (via `PerspectivesNewsSection.tsx`) | 3 Demo articles on diagnostic imaging, patient prep, second opinions | Articles / Perspectives | MOCK_OR_PLACEHOLDER | Current articles are demo filler. Owner must approve if these topics reflect doctor's insights or if they should be replaced/hidden. | Mark as unverified demo content requiring owner decision. |
| Domain News | `src/components/home/PerspectivesNewsSection.tsx` | 2 External news items (Radiation Safety, MRI Sequences) with Demo Source | External News | MOCK_OR_PLACEHOLDER | Purely placeholder industry news. Remove or replace with genuine professional news if approved. | Remove mock domain news. |
| Testimonials | `src/components/home/TestimonialsSection.tsx` | 3 Demo testimonials from referring clinicians and colleagues (Demo Attribution) | Testimonials / Social Proof | MOCK_OR_PLACEHOLDER | **Critical Issue:** All testimonials are explicitly marked `(Demo Attribution)`. Must be removed or hidden unless genuine, approved testimonials are provided by the doctor. | Remove all demo testimonials. Hide section if no genuine testimonials exist. |
| Contact & Form | `src/components/home/ContactSection.tsx` | Placeholder phone, email, address, inquiry form, simulated map | Contact & Inquiry | MOCK_OR_PLACEHOLDER | Replace placeholder contact details with CV-provided phone (`+91 7044249258`) and email (`dr.shankh@gmail.com`). Replace simulated/fake address with confirmed professional location. | Connect form to valid backend/submission handler or clear client feedback. |
| Footer | `src/components/layout/Footer.tsx` | Name, descriptor, quick links, contact info, copyright | Footer | REPOSITORY_PRESENT | Update name and contact details to reflect single source of truth. Ensure copyright year (2026) is correct. | Consume central profile data. |

---

## 3. Exhaustive Mock Content & Unsupported Claim Register

The following items are mock, demo, or placeholder records present in `src/data/doctorData.ts` and rendered across public components:

1. **Demo Services (`demoServices`):** 6 items (CT, MRI, Ultrasound, X-Ray, Second Opinion, Interventional Guidance) annotated as `(Demo Category)`. *Action:* Retain as general clinical scope categories derived from CV technical proficiencies, but remove "Demo" suffixes.
2. **Demo Articles (`demoArticles`):** 3 patient education articles annotated with `Demo Date • 2026`. *Action:* Hide or replace with genuine doctor-authored perspectives if approved.
3. **Demo Team (`demoTeam`):** 3 associate profiles (`Demo Specialist A/B/C`). *Action:* **Remove entirely.** The CV does not indicate a multi-person clinic team; Dr. Ghosh is an individual practitioner/consultant.
4. **Demo Testimonials (`demoTestimonials`, `testimonials`):** 6 total demo feedback items. *Action:* **Remove entirely.** Fabricated social proof is prohibited.
5. **Demo Features (`demoFeatures`):** 4 trust features (`Diagnostic Precision`, `Clear Clinical Reports`, etc.). *Action:* Retain as professional highlights if confirmed by owner, or refine to match CV skills.
6. **Demo Timeline (`demoTimeline`):** 3 placeholder milestones. *Action:* Replace with genuine CV timeline (MBBS 2004–2010, DLO 2012–2014, MD 2018–2021, Consultant 2021–Present).
7. **Demo FAQs (`demoFAQs`):** 4 placeholder FAQs. *Action:* Review with owner; retain general radiology FAQs if helpful for patients, removing "(Demo Information)" labels.
8. **Demo Research (`research`):** 3 mock research papers with mock DOIs (`10.1000/demo.doi...`). *Action:* **Remove entirely.** Replace with genuine CV publication (IJSR 2021).
9. **Demo Domain News (`domainNews`):** 2 mock news items. *Action:* **Remove entirely.**
10. **Demo Contact Info (`demoContact`):** Placeholder phone `+91 00000 00000 (Placeholder)`. *Action:* Replace with CV contact info upon owner confirmation.

---

## 4. Risks & Misleading UI Hazards

- **Unverified Social Proof:** Displaying demo testimonials on a medical website violates clinical credibility and factual integrity standards.
- **Fabricated Research:** Showing fake research papers with mock DOIs undermines academic and professional authority.
- **Outdated / Incorrect Names:** Inconsistency between CV (`Dr Shankhashubhra Ghosh`) and website (`Dr. Shankha Shubhro Ghosh`).
- **Simulated Map / Location Confusion:** Displaying generic or placeholder locations when clinical practice location requires exact confirmation (Kolkata vs. Durgapur vs. Murshidabad).
