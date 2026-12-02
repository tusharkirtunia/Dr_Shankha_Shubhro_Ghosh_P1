# PROMPT 4.2 — ACTUAL BROWSER TESTING AND EVIDENCE REPORT

**Test Date:** 2026-12-02  
**Tester Role:** Senior Frontend QA Engineer  
**Application URL:** `http://localhost:3000` (existing `next dev` server, Next.js `16.3.5` Turbopack)

---

## A. Environment

* **Operating System:** macOS `27.2.1` (`BuildVersion: 26B131`)
* **Node Version:** `v24.15.0`
* **npm Version:** `11.12.1`
* **Installed Browsers:** Google Chrome `158.0.8127.89`, Safari `27.2`
* **Actual Browser Automation Mechanism:** `playwright@1.63.0` resolved from `/Users/user/node_modules/.pnpm/playwright@1.63.0/node_modules/playwright/index.js`

---

## B. Browser Test Matrix

| Browser / Engine | Version | Tested? | Notes |
| :--- | :--- | :--- | :--- |
| **Actual Google Chrome** | `158.0.8127.89` | **YES** (via `chromium.launch({ channel: 'chrome' })`) | Full route, viewport, appointment, admin, console/network |
| **Actual Safari** | `27.2` | **NO (BLOCKED)** | Not automatable via Playwright; not manually launched |
| **Playwright Chromium** | `153.0.8010.12` | **LAUNCHABLE** | Verified launchable; Actual Chrome used instead |
| **Playwright WebKit** | `26.6` | **YES** | Tested `/`, `/appointment`, `/admin/login` at `1440×900` and `390×844` |
| **Playwright Firefox** | N/A | **NO (FAILED)** | `browserType.launch: Failed to launch the browser process` |

---

## C. Route Test Matrix (Actual Google Chrome `158.0.8127.89`)

All routes returned HTTP `200` and rendered non-empty content:

* `/` (Homepage): `200` — **PASS** at `1440×900`, `1280×800`, `1024×768`, `390×844`, `375×667`; **OVERFLOW** at `768×1024` (`scrollWidth: 794`)
* `/appointment`: `200` — **PASS** at `1440×900`, `1280×800`, `1024×768`; **OVERFLOW** at `768×1024` (`794`), `390×844` (`675`), `375×667` (`675`)
* `/admin/login`: `200` — **PASS** (0 overflow across all 6 viewports)
* `/admin`: `200` — **PASS** (0 overflow across all 6 viewports)
* `/admin/appointments`: `200` — **PASS** (0 overflow across all 6 viewports)
* `/admin/testimonials`: `200` — **PASS** (0 overflow across all 6 viewports)
* Additional admin routes (`/admin/dashboard`, `/admin/profile`, `/admin/research`, `/admin/articles`, `/admin/news`, `/admin/media`): all returned `200` with `0` horizontal overflow at `1440×900` and `390×844`.

---

## D. Responsive Matrix (Actual Google Chrome `158.0.8127.89`)

| Route | V01 (1440×900) | V02 (1280×800) | V03 (1024×768) | V04 (768×1024) | V05 (390×844) | V06 (375×667) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Homepage (`/`)** | PASS | PASS | PASS | **FAIL** (`794px`) | PASS | PASS |
| **Appointment (`/appointment`)** | PASS | PASS | PASS | **FAIL** (`794px`) | **FAIL** (`675px`) | **FAIL** (`675px`) |
| **Admin Login (`/admin/login`)** | PASS | PASS | PASS | PASS | PASS | PASS |
| **Admin (`/admin`)** | PASS | PASS | PASS | PASS | PASS | PASS |
| **Admin Appointments** | PASS | PASS | PASS | PASS | PASS | PASS |
| **Admin Testimonials** | PASS | PASS | PASS | PASS | PASS | PASS |

---

## E. Appointment Workflow Results (Actual Google Chrome `158.0.8127.89`)

1. Open `/appointment`: **PASS** (`chrome-appointment-initial-1440x900.png`)
2. Submit incomplete form: **PASS** — validation triggered (`validationTriggered: true`, `chrome-appointment-validation.png`)
3. Complete required fields & submit demonstration booking: **PASS** — confirmation rendered (`confirmationShown: true`, `chrome-appointment-confirmation.png`)
4. Refresh page: **PASS** (`chrome-appointment-after-refresh.png`)

---

## F. Admin Workflow Results (Actual Google Chrome `158.0.8127.89`)

1. Open `/admin/login`: **PASS**
2. Submit invalid credentials: **NOT SUPPORTED** — `input[type="password"]` and `input[type="text"]` are `readOnly` in [src/app/admin/login/page.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/app/admin/login/page.tsx) (Playwright `fill()` timed out because the element is not editable).
3. Submit demo login: **PASS** — navigated to `http://localhost:3000/admin/dashboard` (`chrome-admin-dashboard-logged-in.png`).
4. Open `/admin/appointments`: **PASS** (`chrome-admin-appointments-logged-in.png`).

---

## G. Console and Network Observations

* **Actual Google Chrome (`158.0.8127.89`):** `0` console errors, `0` uncaught page errors, `1` failed network request.
* **Playwright WebKit (`26.6`):** `0` console errors, `0` uncaught page errors, `1` failed network request.

---

## H. Screenshot Inventory

All 24 screenshots and raw JSON results (`audit-results.json`) are stored in `docs/browser-evidence/prompt-4-2/`:

* **Chrome (`158.0.8127.89`, 18 screenshots):** `chrome-home-1440x900.png`, `chrome-home-390x844.png`, `chrome-appointment-1440x900.png`, `chrome-appointment-390x844.png`, `chrome-admin-login-1440x900.png`, `chrome-admin-login-390x844.png`, `chrome-admin-1440x900.png`, `chrome-admin-390x844.png`, `chrome-admin-appointments-1440x900.png`, `chrome-admin-appointments-390x844.png`, `chrome-admin-testimonials-1440x900.png`, `chrome-admin-testimonials-390x844.png`, `chrome-appointment-initial-1440x900.png`, `chrome-appointment-validation.png`, `chrome-appointment-confirmation.png`, `chrome-appointment-after-refresh.png`, `chrome-admin-dashboard-logged-in.png`, `chrome-admin-appointments-logged-in.png`.
* **Playwright WebKit (`26.6`, 6 screenshots):** `webkit-home-1440x900.png`, `webkit-home-390x844.png`, `webkit-appointment-1440x900.png`, `webkit-appointment-390x844.png`, `webkit-admin-login-1440x900.png`, `webkit-admin-login-390x844.png`.

---

## I. Defects

1. **Horizontal Overflow on `/appointment` at `375×667`, `390×844` (`scrollWidth: 675px`), and `768×1024` (`794px`).**
2. **Horizontal Overflow on `/` at `768×1024` (`scrollWidth: 794px`).**
3. **Admin Login (`readOnly` inputs):** Invalid credential rejection cannot be tested in the UI because credentials are hardcoded `readOnly`.

*(Per instructions, no speculative edits were made.)*

---

## J. Build and Test Results

* `npm run build` — **Exit Code `0`** (15/15 static pages generated)
* `npm run lint` — **Exit Code `0`** (0 errors, 0 warnings)
* `npm run test` — **Exit Code `0`** (8/8 Vitest tests passed)

---

## K. Remaining Limitations

* **Actual Safari `27.2`** was not tested (Playwright WebKit `26.6` was tested instead).
* **Playwright Firefox** failed to launch.
* **Admin CRUD** (appointment status update, schedule editing, content editing, logout) was not interactively mutated in this pass.

---

## L. Final Decision

**PARTIALLY VERIFIED — READY WITH DOCUMENTED LIMITATIONS**
