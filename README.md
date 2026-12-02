# Dr. Shankha Shubhro Ghosh — Clinical Portfolio & Diagnostic Radiology Prototype

Official frontend prototype and clinical portfolio for **Dr. Shankha Shubhro Ghosh**, Radiologist based in **Kolkata**, built on Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

---

## Verified Facts Constraint
The only verified real client facts for this prototype are:
- **Name**: Dr. Shankha Shubhro Ghosh
- **Profession**: Radiologist
- **Location**: Kolkata

All clinical services, timeline milestones, team members, testimonials, articles, FAQs, and contact details are demonstrative prototype placeholders and are explicitly marked as demo content in the UI.

---

## Key Features & Architecture
- **Global Shell**: Sticky header with active section tracking (`IntersectionObserver`), accessible mobile drawer, and a restrained footer with truthful unavailable-contact/newsletter messaging.
- **Public Content**: Canonical profile data is kept separate from browser-local administrator edits. Empty collections remain empty, and only explicitly published research is eligible for public display.
- **Content Integrity**: Incomplete DOI values, missing publication URLs, unapproved contact details, and unresolved professional claims are not presented as verified public facts.
- **Admin Prototype**: Existing administration routes use browser-local storage and a client-side demo session. They are not a production CMS, shared publishing system, or production authentication boundary.
- **Accessibility Foundations**: Semantic headings, associated form labels, visible focus rings, mobile navigation controls, and `prefers-reduced-motion` handling are implemented. A complete WCAG audit has not been performed.
- **Contact Behavior**: Contact and newsletter delivery are unavailable because no delivery service is configured; the UI does not report false success.

---

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Production Build**:
   ```bash
   npm run build
   ```

4. **Linting**:
   ```bash
   npm run lint
   ```

5. **Tests**:
   ```bash
   npm run test
   ```

### Operational limitations

This repository is suitable for controlled preview evaluation. It does not include server-side publishing, shared persistence, production authentication, contact delivery, newsletter delivery, analytics, or a confirmed production domain. Administrator changes remain local to the current browser and do not update the canonical public profile.

---

## Project Documentation
Detailed engineering and QA documentation are available under `docs/`:
- [`PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md)
- [`REFERENCE_AUDIT.md`](docs/REFERENCE_AUDIT.md)
- [`REFERENCE_QA.md`](docs/REFERENCE_QA.md)
- [`DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)
- [`ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`AUDIT_REPORT.md`](docs/AUDIT_REPORT.md)
- [`BUILD_STATE.md`](docs/BUILD_STATE.md)
- [`QA_CHECKLIST.md`](docs/QA_CHECKLIST.md)
- [`CHANGELOG.md`](docs/CHANGELOG.md)
