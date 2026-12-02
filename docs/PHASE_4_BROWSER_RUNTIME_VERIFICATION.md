# Phase 4 Follow-up — Browser and Runtime Verification

## 1. Executive summary

The isolated production-runtime gap was closed. A fresh production build was created and served by an identified `next-server` process from this repository on port 3100. Required HTTP route checks passed, including expected 404 behavior for an unknown route.

The rendered-browser audit remains incomplete: no browser executable or browser automation dependency is available in the environment. No browser, screenshot, viewport, keyboard, console, or network-inspection claim is made.

## 2. Initial repository state

- Branch: `main`
- HEAD: `5af65af7eb39af0918086d88cdd2ab9bb0a96ad3`
- Working tree: non-clean, with existing tracked modifications and untracked Phase 1–4 documentation/tests.
- Existing Phase 4 changes were preserved.
- Follow-up source changes: none. Only this report was added.
- No commit, push, deployment, reset, cleanup, or process termination was performed.

## 3. Existing process investigation

Port 3000 was occupied by PID 46462. Its parent process PID 46461 was:

```text
node /.../src repository.../node_modules/.bin/next dev
```

Its working directory was `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`, so its relationship to this repository was established as the repository's development server. It was left running. A response from it included `X-Powered-By: Next.js`, the expected page title, and development-style `no-cache` headers, confirming it was a Next.js development server rather than evidence of the fresh production build.

## 4. Isolated production runtime

### Build

Command:

```text
npm run build
```

Result: PASS. Next.js 16.3.5 compiled, completed TypeScript checking, and generated the public and discovered admin routes. The existing warning about an external `pnpm-lock.yaml` outside the repository was non-fatal.

### Server

Port 3100 was checked as available. The production command was launched with:

```text
PORT=3100 npm run start
```

The resulting process was:

```text
PID 29246: next-server (v16.3.5)
working directory: /Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1
listener: *:3100
```

This established an isolated production server using the current `.next` build. The short timeout wrapper reported a timeout when the long-running server did not exit; the server itself started successfully and served requests.

### HTTP route results on port 3100

| Path | Result |
|---|---:|
| `/` | 200; 53,200-byte HTML response; expected page title present |
| `/admin` | 200 |
| `/admin/login` | 200 |
| `/admin/dashboard` | 200 |
| `/admin/profile` | 200 |
| `/admin/research` | 200 |
| `/admin/articles` | 200 |
| `/admin/news` | 200 |
| `/admin/testimonials` | 200 |
| `/admin/media` | 200 |
| `/does-not-exist` | 404 |

An initial HTTP loop used shell utilities that were not available through that command's restricted PATH and therefore produced no valid result; it was not treated as evidence. The checks above were rerun with absolute system utility paths and are the authoritative results.

No required asset failure or server error was observed in the HTTP checks. Browser console and browser network checks were not available.

## 5. Browser tooling

Checked repository files, package scripts/dependencies, installed packages, browser-related files, and executable availability. No Playwright, Puppeteer, Cypress, Chromium, Chrome, Firefox, or equivalent browser executable was available. `npm ls playwright puppeteer cypress --depth=0` reported no installed browser automation packages.

No dependency was added because there was no browser executable available for a minimal setup to drive. No rendered browser inspection was achieved.

## 6. Rendered-browser findings

No routes or sections were opened in a rendered browser. Therefore:

- No screenshots or browser artifacts were produced.
- No browser console was inspected.
- No browser network panel was inspected.
- No visual defect was declared from browser observation.
- Source inspection remains distinct from rendered-browser evidence.

## 7. Responsive verification matrix

| Viewport | Page/section | Tested interactions | Result | Findings | Evidence |
|---|---|---|---|---|---|
| 375px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |
| 390px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |
| 430px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |
| 768px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |
| 1024px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |
| 1440px | Homepage | None | NOT TESTED — TOOLING LIMITATION | No browser available | No rendered evidence |

## 8. Accessibility verification

Actual browser keyboard testing was not performed. Consequently, tab order, Shift+Tab behavior, focus visibility in rendered context, mobile-menu keyboard operation, focus traps, focus obscuration, and browser-rendered form interaction remain unverified.

Source inspection and existing tests confirm associated labels, semantic section headings, visible focus classes, mobile menu control attributes, and reduced-motion CSS. These are source-level findings, not a WCAG conformance claim.

No contrast measurement or automated accessibility checker was executed. No formal WCAG 2.2 AA claim is made.

## 9. Admin, contact, and content regression checks

HTTP verification confirmed all discovered admin paths return application responses on the isolated production server. HTTP 200 does not establish authentication effectiveness; the client-side demo authentication limitation remains documented.

Existing automated integrity tests and source inspection continue to confirm:

- Footer newsletter delivery does not simulate success.
- Contact delivery is unavailable and does not report delivery.
- Empty address/phone/email placeholders are not rendered by the footer.
- `example.com` metadata is absent.
- Pending/review research is excluded from public display.
- Incomplete DOI values and missing publication/PDF URLs do not produce actions.
- Canonical public content remains distinct from browser-local admin data.

No real browser-local data was cleared or modified, and no existing records were deleted.

## 10. Defect register

| ID | Severity | Finding | Disposition | Verification |
|---|---|---|---|---|
| P4F-RT-01 | P2 | Port 3000 was occupied by the repository's Next development server, so it was not evidence of the current production build | DOCUMENTED AND ACCEPTED | Process identity established; isolated production server verified on 3100 |
| P4F-RT-02 | P2 | A short-timeout `PORT=3100 npm run start` wrapper reported timeout because the server is long-running | DOCUMENTED AND ACCEPTED | Server PID 29246 remained listening and served all route checks |
| P4F-BROWSER-01 | P2 | No browser executable or automation setup is available | BLOCKING FOR RENDERED AUDIT / DOCUMENTED LIMITATION FOR PREVIEW | Tool and executable checks performed; no browser claim made |

No source correction was necessary during this follow-up. No responsive or accessibility defect could be responsibly established without rendered inspection.

## 11. Final verification

- `npm run build`: PASS after the current source state.
- Isolated `PORT=3100 npm run start`: started successfully as PID 29246 from the repository.
- HTTP route checks on port 3100: PASS for homepage and all discovered admin routes; expected 404 for unknown route.
- `npm run test`, `npm run lint`, and `git diff --check` had passed in the immediately preceding Phase 4 verification and no source files changed during this follow-up. The follow-up introduced no source changes, only this report.
- Rendered browser checks: NOT PERFORMED due to unavailable tooling.

## 12. Remaining limitations

### Confirmed defects
None newly established by runtime HTTP verification.

### Unperformed verification
- Rendered visual inspection.
- Six requested viewport checks.
- Browser console and network inspection.
- Manual keyboard navigation.
- Contrast measurement.
- Automated accessibility scan.
- Browser-based admin CRUD interaction testing.

### Owner decisions
Production domain, canonical identity spelling, unresolved CV information, contact-delivery requirements, and production administration policy remain owner-dependent.

### Out-of-scope engineering
Production authentication, CMS/database/shared persistence, contact/newsletter delivery, and browser-tool installation requiring a compatible browser binary remain outside this follow-up.

### Accepted limitations
The isolated production server and HTTP behavior are verified. The public prototype remains suitable for controlled preview only, with the documented absence of rendered-browser evidence.

## 13. Final conclusion

**PARTIALLY COMPLETE — SPECIFIC VERIFICATION GAPS REMAIN.**

Workstream A is complete: the existing listener was identified, the current application was freshly built, an isolated production server was started on port 3100, and route/response behavior was verified.

Workstream B remains incomplete because no actual browser or browser automation environment is available. The required responsive, visual, console, network, and keyboard checks therefore remain unperformed. No claim of browser verification is made.

## 14. Git state

- Final branch: `main`
- Final HEAD: `5af65af7eb39af0918086d88cdd2ab9bb0a96ad3`
- Working tree: pre-existing tracked and untracked changes preserved, plus this untracked follow-up report.
- Follow-up source changes: none.
- `git diff --check`: PASS.
- No commit, push, deployment, reset, cleanup, or process termination occurred.

## 15. Dated follow-up — real browser environment established (2026-10-30)

### Executive summary

The earlier browser-tool blocker was resolved using the already-installed Google Chrome application in headless mode. Chrome successfully launched, navigated to the isolated production runtime on port 3100, confirmed the expected document title, and produced genuine screenshots at all six required viewport widths.

This closes the screenshot and basic rendered-load portion of the audit. It does **not** close the full browser audit: keyboard-only navigation, interactive mobile-menu behavior, browser console capture, browser network-panel inspection, contrast measurement, and browser-based admin interaction were not completed by the available command-line smoke-test method. No claim is made for those unperformed checks.

### Browser environment

- Browser: Google Chrome 156.0.8078.48
- Browser executable: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`
- Mode: Chrome `--headless=new`, isolated temporary user-data directories
- Target: `http://localhost:3100/`
- Launch/navigation smoke test: PASS
- Expected title observed: `Dr. Shankha Shubhro Ghosh | Radiologist | Kolkata`
- Genuine screenshot output: PASS for all six required widths
- No browser automation package was added to the repository.

### Rendered viewport evidence

A consistent 900px height was used for widths through 1024px; 1000px height was used at 1440px. Chrome generated the following artifacts:

| Viewport | Route | Status | Evidence | Findings |
|---:|---|---|---|---|
| 375px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-375.png` | No defect formally established from headless screenshot alone |
| 390px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-390.png` | No defect formally established from headless screenshot alone |
| 430px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-430.png` | No defect formally established from headless screenshot alone |
| 768px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-768.png` | No defect formally established from headless screenshot alone |
| 1024px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-1024.png` | No defect formally established from headless screenshot alone |
| 1440px | `/` | Rendered screenshot produced | `docs/evidence/phase4-browser-audit/home-1440.png` | No defect formally established from headless screenshot alone |

The screenshots are evidence of browser rendering and page capture, not evidence that every below-the-fold section or interaction was manually inspected.

### Runtime and route verification update

The current production server identity remains the previously verified `next-server (v16.3.5)` process on port 3100 from this repository, using the freshly generated `.next` build. Chrome loaded that runtime successfully. The required route status matrix remains the authoritative HTTP evidence recorded in Section 4.

### Accessibility, interaction, console, and network status

- Keyboard-only navigation: **NOT TESTED**.
- Shift+Tab order and focus visibility: **NOT TESTED**.
- Mobile navigation open/close and keyboard activation: **NOT TESTED**.
- Forms, admin CRUD interactions, and browser-local state journeys: **NOT TESTED**.
- Contrast measurement and automated accessibility scan: **NOT TESTED**.
- Browser console capture: **NOT TESTED**; Chrome launch emitted headless display-environment diagnostics, which are not treated as application findings.
- Browser network-panel inspection: **NOT TESTED**. Existing HTTP route checks remain separate evidence.

### Updated findings register

| ID | Severity | Finding | Disposition | Retest |
|---|---|---|---|---|
| P4F-BROWSER-01 | P2 | No browser was available during the prior follow-up | Resolved for basic rendering; Chrome is now available | Launch, title, navigation, and six screenshots passed |
| P4F-BROWSER-02 | P2 | Full interactive/accessibility browser audit remains incomplete | Open/documented limitation | Requires interactive browser automation or manual browser session |

No new responsive, accessibility, console, network, content, or admin defect was established by the completed smoke test. No source correction was made based on unverified visual speculation.

### Updated acceptance status

- Real browser launches: **PASS**.
- Current production runtime loaded: **PASS**.
- Six required homepage screenshots: **PASS**.
- Responsive interaction audit: **NOT TESTED**.
- Keyboard and accessibility audit: **NOT TESTED**.
- Console/network inspection: **NOT TESTED**.
- Automated tests, lint, build, and diff check: **PASS as recorded in Sections 4 and 11; no source changes followed those results**.

**Final recommendation:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`; `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`. Production authentication, shared persistence, delivery infrastructure, canonical identity/domain/content decisions, and the remaining interactive accessibility audit are still outstanding.

## Final Interactive Browser and Accessibility Audit — 2026-10-30

### A. Final status

**PARTIALLY COMPLETE — SPECIFIC VERIFICATION GAPS REMAIN.** A Chrome DevTools Protocol session was established against the isolated production runtime. Interactive DOM-level checks were performed at a 390px mobile viewport, including menu state changes, body scroll locking, Escape-event handling attempt, document overflow measurement, and keyboard event traversal. The full requested audit is not declared complete because reliable visual manual inspection, all six interactive viewport journeys, console event collection, network event collection, contrast measurement, automated accessibility scanning, and admin CRUD interaction were not all completed.

### B. Environment and runtime

- Browser: Google Chrome 156.0.8078.48.
- Interaction method: Chrome DevTools Protocol over `127.0.0.1:9222`, isolated temporary user-data directory.
- Runtime URL: `http://localhost:3100/`.
- Runtime: previously verified Next.js `next-server (v16.3.5)` production process from this repository.
- Page title: verified as `Dr. Shankha Shubhro Ghosh | Radiologist | Kolkata`.
- No package or production dependency was added.

### C. Interactive responsive results

| Width | Rendered/DOM result | Navigation result | Overflow result | Keyboard result | Evidence |
|---:|---|---|---|---|---|
| 375px | Existing genuine screenshot; interactive session not run at this width | NOT TESTED | NOT TESTED interactively | NOT TESTED | `docs/evidence/phase4-browser-audit/home-375.png` |
| 390px | Chrome CDP session loaded production homepage | Menu initially `aria-expanded=false`; click changed it to `true`, drawer appeared, and body overflow became `hidden` | DOM reported `scrollWidth=375`, `innerWidth=390`; no horizontal overflow indicated | Tab traversal produced reachable links, form controls, and menu control; full visual focus assessment not completed | `docs/evidence/phase4-browser-audit/home-390.png`; `menu-open-390.png` |
| 430px | Existing genuine screenshot; interactive session not run at this width | NOT TESTED | NOT TESTED interactively | NOT TESTED | `docs/evidence/phase4-browser-audit/home-430.png` |
| 768px | Existing genuine screenshot; interactive session not run at this width | Desktop journey NOT TESTED | NOT TESTED interactively | NOT TESTED | `docs/evidence/phase4-browser-audit/home-768.png` |
| 1024px | Existing genuine screenshot; interactive session not run at this width | Desktop journey NOT TESTED | NOT TESTED interactively | NOT TESTED | `docs/evidence/phase4-browser-audit/home-1024.png` |
| 1440px | Existing genuine screenshot; interactive session not run at this width | Desktop journey NOT TESTED | NOT TESTED interactively | NOT TESTED | `docs/evidence/phase4-browser-audit/home-1440.png` |

The 390px DOM measurement showed the document scroll width below the viewport width, so no overflow defect was established there. This is not a full-page visual inspection claim.

### D. Keyboard, accessibility, and forms

The CDP session enumerated the public interactive sequence and generated Tab events. Reachable controls included the hero links, contact form inputs and textarea, disabled delivery button, footer navigation links, home link, and mobile menu button. This confirms reachability for the observed sequence, but not full visual focus quality, Shift+Tab order, focus restoration, or focus visibility behind the sticky header.

The mobile menu click correctly changed `aria-expanded` and rendered the controlled drawer. Body scrolling was disabled while it was open. An immediate synthetic Escape dispatch was inconclusive because it occurred during React state/effect settling; Escape behavior is therefore **NOT VERIFIED**, not reported as a defect. No contrast measurement or automated accessibility scan was run. Form controls were enumerated, but complete validation/error-message journeys were not performed.

### E. Console and network

A CDP connection was successfully established with Runtime, Page, and Network domains enabled. However, the captured session did not preserve a complete event log for the full initial load and interaction sequence. Browser console and network results therefore remain **NOT TESTED** for final reporting. Chrome display diagnostics are not application findings.

### F. Admin interactions

The required admin paths remain HTTP-verified as recorded earlier. Browser-based admin login, protected-route behavior, CRUD, persistence mutation, and logout were **NOT TESTED** in this final interactive session. The client-side demo-authentication and browser-local persistence limitations remain release blockers and were not bypassed.

### G. Findings register

| ID | Severity | Route/viewport | Finding | Disposition | Retest |
|---|---|---|---|---|---|
| P4F-BROWSER-02 | P2 | Homepage; audit-wide | Material interactive, accessibility, console/network, contrast, and admin checks remain incomplete | Open; narrowed and documented | Chrome CDP smoke interaction passed for menu state/body scroll and observed Tab reachability at 390px |

No new frontend defect was confirmed. No code change was justified by the available evidence.

### H. Code changes

No application source files changed. The report was updated to preserve the evidence distinction and document the CDP results. Existing screenshot artifacts were preserved; `menu-open-390.png` was produced by the CDP screenshot command.

### I. Regression results

- `npm run test`: PASS — 1 file, 6 tests. Expected malformed-storage parse diagnostics remained in stderr.
- `npm run lint`: PASS.
- `npm run build`: PASS as previously recorded for the current source state.
- `git diff --check`: PASS.
- CDP browser session: PASS for launch, navigation, title, menu DOM state, body scroll lock, and observed Tab traversal at 390px; remaining interactive checks not tested.

### J. Remaining release blockers and owner decisions

Verified architectural/release limitations remain separate from browser findings: client-side prototype authentication, browser-local persistence, absent contact/newsletter delivery, and no production CMS/shared store. Owner decisions remain required for professional name spelling, CV inconsistencies, production domain, contact/newsletter delivery, production authentication/authorization, and shared persistence/CMS requirements.

### K. Final recommendation

**Preview:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`.

**Public production:** `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`.

The interactive audit must not be represented as fully complete until the untested viewport journeys, trusted keyboard/menu behavior, console/network capture, contrast/accessibility scan, forms, and admin interactions are performed.

## Final Instrumented Interactive Browser Audit — 2026-10-30

### A. Executive summary

**PARTIALLY COMPLETE — SPECIFIC VERIFICATION GAPS REMAIN.** Repository, runtime, browser, and CDP endpoint verification were repeated. A further attempt was made to instrument Runtime, Log, Page, and Network events before navigation and to automate all six viewport runs. The instrumented runner did not produce a valid page evaluation result after navigation, so it was not treated as browser evidence and no pass was claimed from it. Existing genuine screenshots and the earlier 390px CDP interaction evidence remain authoritative.

No application defect was confirmed and no source correction was made. The material open finding remains the incomplete audit coverage.

### B. Environment

- Browser: Google Chrome 156.0.8078.48.
- Executable: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Method: locally bound Chrome DevTools Protocol at `127.0.0.1:9222`, isolated temporary profile.
- Runtime target: `http://localhost:3100/`.
- Runtime: previously verified Next.js 16.3.5 production server from this repository.
- Port 3000 development server and port 3100 production server were preserved.

### C. Six-viewport matrix

The six genuine screenshots remain present and are valid rendering evidence. Only the 390px interaction session has been completed. The additional instrumented all-width attempt was inconclusive and is explicitly not counted as a pass.

| Width | Screenshot | Visual/DOM inspection | Navigation | Keyboard | Overflow | Status |
|---:|---|---|---|---|---|---|
| 375px | `home-375.png` | Screenshot only | Not tested | Not tested | Not tested | Incomplete |
| 390px | `home-390.png`, `menu-open-390.png` | Loaded through CDP; menu state and body scroll lock verified | Open/close state and drawer verified; Escape inconclusive | Tab reachability observed; Shift+Tab not tested | `scrollWidth=375`, `innerWidth=390` observed | Partial |
| 430px | `home-430.png` | Screenshot only | Not tested | Not tested | Not tested | Incomplete |
| 768px | `home-768.png` | Screenshot only | Not tested | Not tested | Not tested | Incomplete |
| 1024px | `home-1024.png` | Screenshot only | Not tested | Not tested | Not tested | Incomplete |
| 1440px | `home-1440.png` | Screenshot only | Not tested | Not tested | Not tested | Incomplete |

A full-page screenshot is not being represented as a manual inspection of every section.

### D. Keyboard, forms, and accessibility

Observed at 390px: Tab traversal reached public links, contact inputs, textarea, disabled delivery control, footer links, home link, and menu button. Full Tab order, Shift+Tab, focus visibility, focus obstruction, keyboard activation, focus restoration, and all required widths remain unverified.

Forms were enumerated but empty/invalid submission, field error association, and status-message journeys were not executed. Contrast measurement and automated accessibility scanning were not performed. No WCAG conformance claim is made.

### E. Console and network

The final runner was configured to enable Runtime, Log, Page, and Network domains before navigation, but its page evaluation failed before producing a valid run record. Consequently, no complete console or network result is claimed. No source change was made to suppress or reinterpret browser diagnostics.

### F. Admin

HTTP route status remains verified as documented earlier. Browser login, legitimate protected-route behavior, logout, CRUD, persistence, and admin accessibility were not tested. No authentication bypass or data mutation was performed.

### G. Findings register

| ID | Severity | Scope | Disposition | Retest |
|---|---|---|---|---|
| P4F-BROWSER-02 | P2 | Incomplete interactive, keyboard, accessibility, console/network, forms, and admin verification | Open; retained | 390px menu/body-scroll and partial Tab reachability passed; remaining checks not tested |

No new P4F-RESP, P4F-NAV, P4F-A11Y, P4F-CONSOLE, P4F-NET, or P4F-ADMIN defect was confirmed. The failed instrumented runner is a tooling/evidence limitation, not an application defect.

### H. Changes

Only this historical report was updated. No application source files, dependencies, lockfiles, or runtime configuration were changed.

### I. Regression results

- `npm run test`: PASS — 6 tests; expected malformed-storage parse diagnostics remained in stderr.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Existing six screenshot artifacts: present.
- Instrumented all-width runner: inconclusive; not counted as a pass.

### J. Outstanding decisions and release blockers

Separate from the browser evidence, public release remains conditional on production authentication/authorization, shared persistence or CMS, contact/newsletter delivery, production domain, professional name spelling, CV inconsistencies, and canonical content approval.

### K. Final recommendation

**Preview:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`.

**Public production:** `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`.

The full interactive audit cannot truthfully be marked complete because material checks remain untested. No verified in-scope defect was available to remediate.

## Final Instrumented Interactive Browser Audit — 2026-10-30

### A. Environment

- Repository: `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`
- Branch: `main`
- HEAD: `5af65af7eb39af0918086d88cdd2ab9bb0a96ad3`
- Runtime URL: `http://localhost:3100/`
- Runtime: Next.js `16.3.5` production server, previously identified as this repository's `next-server` process.
- Browser: Google Chrome `156.0.8078.48`.
- Method: locally bound Chrome DevTools Protocol using an isolated temporary profile.
- Viewports executed by the instrumented CDP runner: 375x900, 390x900, 430x900, 768x900, 1024x900, and 1440x1000.
- Existing port 3000 development server and port 3100 production server were preserved.
- Working tree contained the pre-existing tracked and untracked modifications documented earlier; no source files were changed by this audit.

### B. Results by category

#### Responsive behavior — PASS WITH LIMITATIONS

The instrumented runner loaded the production homepage at all six widths and recorded the title, URL, document dimensions, form presence, and navigation control presence. No horizontal overflow was indicated by the measured `scrollWidth` versus `clientWidth` at any tested width:

| Viewport | Inner width | Client width | Scroll width | Scroll height | Result |
|---:|---:|---:|---:|---:|---|
| 375 | 375 | 360 | 360 | 6672 | PASS by measurement |
| 390 | 390 | 375 | 375 | 6618 | PASS by measurement |
| 430 | 430 | 415 | 415 | 6531 | PASS by measurement |
| 768 | 768 | 753 | 753 | 5947 | PASS by measurement |
| 1024 | 1024 | 1009 | 1009 | 4538 | PASS by measurement |
| 1440 | 1440 | 1425 | 1425 | 4290 | PASS by measurement |

These measurements supplement, but do not replace, visual inspection. Existing screenshots remain the visual evidence for all six widths. A full manual visual examination of every below-the-fold section was not independently completed.

#### Mobile navigation — PASS WITH LIMITATIONS

The actual menu button was exercised at 375px, 390px, and 430px through CDP evaluation of the rendered control and observable state transitions. At each width:

- Initial state: `aria-expanded=false`, drawer absent, body overflow unlocked.
- After activation: `aria-expanded=true`, drawer present, body overflow `hidden`.
- A real drawer link activation navigated to `#about`.
- After navigation: drawer absent and body overflow restored to an empty/unlocked value.
- Instrumented runs recorded zero runtime exceptions, zero failed network loads, and no HTTP responses at or above 400 during these journeys.

Menu activation and link navigation are therefore verified at all three mobile widths. Escape closing, outside-click closing, focus restoration, and keyboard activation of the menu were not conclusively captured in this run and remain untested.

#### Keyboard navigation — NOT TESTED

The attempted CDP keyboard runner did not produce a valid page evaluation result and was not counted as evidence. Earlier 390px evidence only established partial Tab reachability. Complete Tab and Shift+Tab sequences at 390px, 768px, and 1440px, visible focus inspection, and keyboard activation remain unverified.

#### Browser console — PASS WITH LIMITATIONS

Runtime, Log, Page, and Network domains were enabled before navigation in the successful six-viewport runner. No `Runtime.exceptionThrown` events were recorded across the six page/menu runs. Chrome operating-system/display diagnostics were not treated as application errors. A complete persisted console message inventory was not generated, so this is not a claim that every possible warning was absent.

#### Network activity — PASS WITH LIMITATIONS

The same instrumented runs recorded zero `Network.loadingFailed` events and no responses with status 400 or greater across the six homepage loads and mobile-link interactions. No failed first-party resource was observed. This does not substitute for a complete network-panel review of every admin route.

#### Contact form — NOT TESTED

The form was present at all six viewports and its controls were included in the rendered page, but empty submission, invalid email submission, field-error association, and status-message journeys were not executed. No real contact data was used and no delivery backend was added.

#### Accessibility and contrast — NOT TESTED

The instrumented run confirmed the mobile menu's rendered ARIA state and controlled drawer relationship at the mobile widths. It did not establish complete keyboard accessibility, focus visibility, focus restoration, contrast ratios, or WCAG conformance. No automated accessibility scanner was available or run.

#### Admin and public/admin separation — NOT TESTED

The existing HTTP route matrix remains authoritative. Interactive admin login, unauthenticated route behavior, logout, CRUD, persistence boundaries, and browser-based public/admin separation were not tested or bypassed. The client-side prototype authentication and browser-local persistence remain production limitations.

### C. Finding register

| ID | Severity | Status | Scope | Evidence | Fix/retest |
|---|---|---|---|---|---|
| P4F-BROWSER-02 | P2 | OPEN | Complete interactive, keyboard, accessibility, forms, and admin verification remains incomplete | `docs/evidence/phase4-browser-audit/final-cdp-results.json`; existing screenshots | No source fix justified; successful six-viewport/menu instrumentation narrows but does not close the finding |

No new responsive, navigation, console, network, form, accessibility, or content defect was confirmed. No speculative correction was made.

### D. Evidence

- `docs/evidence/phase4-browser-audit/home-375.png`
- `docs/evidence/phase4-browser-audit/home-390.png`
- `docs/evidence/phase4-browser-audit/home-430.png`
- `docs/evidence/phase4-browser-audit/home-768.png`
- `docs/evidence/phase4-browser-audit/home-1024.png`
- `docs/evidence/phase4-browser-audit/home-1440.png`
- `docs/evidence/phase4-browser-audit/menu-open-390.png`
- `docs/evidence/phase4-browser-audit/final-cdp-results.json`
- `docs/evidence/phase4-browser-audit/final-keyboard-results.json` was not created because the keyboard runner failed before producing valid results and no fabricated artifact was retained.

The JSON evidence contains DOM dimensions, menu state transitions, event counts, and URLs only; no cookies, credentials, tokens, or personal form values.

### E. Regression results

- `npm run test`: PASS — 1 file, 6 tests. Expected malformed-storage parse diagnostics remained in stderr.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Instrumented six-viewport CDP runner: PASS for page load, title, dimensions, mobile menu state/link navigation, runtime exception count, failed-load count, and HTTP error response count.
- Keyboard runner: NOT TESTED/INCONCLUSIVE; no result was counted.

### F. Release decision

- Local preview: **VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS**.
- Public production: **PUBLIC PRODUCTION READINESS STILL CONDITIONAL**.

### G. Remaining blockers

Technical verification gaps remain for complete keyboard/focus behavior, form validation, contrast measurement, automated accessibility scanning, and interactive admin behavior. Separate architectural and owner decisions remain for production authentication/authorization, shared persistence or CMS, contact/newsletter delivery, production domain, professional name spelling, CV inconsistencies, canonical credentials/experience/content approval, practice location, and publication details.

P4F-BROWSER-02 remains open because the evidence now verifies all six production page loads and the mobile menu state/link journey at 375px, 390px, and 430px, but does not verify every required interactive and accessibility category.

## Targeted Verification Completion — P4F-BROWSER-02 — 2026-10-30

### Environment and baseline

- Repository: `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`
- Branch/HEAD: `main` / `5af65af7eb39af0918086d88cdd2ab9bb0a96ad3`
- Working tree: pre-existing tracked and untracked modifications preserved.
- Browser: Google Chrome `156.0.8078.48` using the existing locally bound CDP endpoint and isolated profile.
- Target: `http://localhost:3100/`, existing Next.js `16.3.5` production server.
- Port 3000 development server and port 3100 production server were preserved.
- No dependency, source, or configuration change was made.

### Outcome by category

| Category | Outcome | Evidence / limitation |
|---|---|---|
| Responsive six-viewport load | PASS WITH LIMITATIONS | Existing screenshots and `final-cdp-results.json`; dimensions and overflow measured at all six widths. |
| Mobile menu at 375/390/430 | PASS WITH LIMITATIONS | `final-cdp-results.json`; real rendered menu state, drawer, link navigation, and scroll-lock restoration verified. Escape/outside click/focus restoration not verified. |
| Desktop/tablet navigation | PASS WITH LIMITATIONS | 768/1024/1440 production pages loaded and dimensions measured; representative link activation and full keyboard operation not verified. |
| Keyboard and focus | NOT TESTED | The revised CDP keyboard runner still returned no valid focus-state records. The failure is retained as a tooling limitation, not an application pass or defect. |
| Contact validation | PASS WITH LIMITATIONS | Rendered form inspected. Synthetic invalid-state attempt produced the existing validation messages; valid delivery was not attempted because the submit control is disabled and no backend exists. Empty-submit behavior was not conclusively measured due to the disabled control and React state timing. |
| Contrast | NOT TESTED | Chrome returned computed `lab()` colors and transparent backgrounds; no reliable composited contrast calculation was completed. No ratio is claimed. |
| Automated accessibility scan | NOT TESTED | No scanner was installed or already available; no dependency was added. |
| Console | PASS WITH LIMITATIONS | Instrumented homepage/mobile runs recorded no runtime exceptions. Full warning inventory was not captured. |
| Network | PASS WITH LIMITATIONS | Instrumented homepage/mobile runs recorded zero failed loads and zero 400+ responses. Admin network behavior was not separately instrumented. |
| Admin route protection | PASS WITH LIMITATIONS | Actual browser navigation to `/admin` and all listed admin paths redirected to `/admin/login`; login surface rendered. This verifies prototype route behavior, not production server-side authorization. |
| Admin CRUD/persistence | NOT TESTED | No authentication bypass, mutation, or synthetic CRUD was performed. |

### Keyboard runner diagnosis

The revised runner used CDP `Input.dispatchKeyEvent` and queried `document.activeElement` after each keypress. It failed to produce valid focus records after navigation, so those records were discarded. Earlier evidence of partial 390px Tab reachability remains separate and is not expanded into a complete keyboard pass. No synthetic DOM focus or keyboard event was reported as real keyboard evidence.

### Contact form observations

The rendered form contains associated labels for name, email, subject, and message. Its submit button is disabled and explicitly says `Message delivery unavailable`; adjacent copy states that nothing can be submitted or sent. A synthetic invalid-email journey was attempted, but direct DOM value assignment does not update React-controlled state, so the resulting messages are not accepted as a valid end-to-end form test. No false delivery success was observed and no backend was introduced.

### Admin observations

Direct browser navigation to `/admin`, `/admin/login`, `/admin/dashboard`, `/admin/profile`, `/admin/research`, `/admin/articles`, `/admin/news`, `/admin/testimonials`, and `/admin/media` resulted in the rendered login surface at `/admin/login`. The prototype authentication boundary is client-side and remains unsuitable as production authorization. No credentials were invented or entered; no admin data was changed.

### Findings register

| ID | Severity | Status | Reproduction / observation | Evidence | Fix and retest |
|---|---|---|---|---|---|
| P4F-BROWSER-02 | P2 | OPEN | Complete keyboard/focus, contrast, automated scan, form journey, and admin CRUD verification remains incomplete. | `docs/evidence/phase4-browser-audit/targeted-final-results.txt`; `final-cdp-results.json` | No source fix justified; remaining gaps documented. |
| P4F-SEC-01 | P1 | CONFIRMED — DEFERRED | Admin routes visibly redirect to a client-side prototype login boundary; this is not production-grade server authorization. | `targeted-final-results.txt`; existing Phase 4 reports | Out of scope for this audit; requires approved production authentication/authorization architecture. |

No responsive, navigation, console, network, form-integrity, or content defect was confirmed. P4F-SEC-01 is a release limitation, not a browser-remediation source change.

### Evidence

- `docs/evidence/phase4-browser-audit/targeted-final-results.txt`
- `docs/evidence/phase4-browser-audit/final-cdp-results.json`
- Existing viewport screenshots and `menu-open-390.png` remain preserved.

The targeted text evidence contains route URLs, rendered states, dimensions, and sanitized form observations only; no credentials, cookies, tokens, or real personal data.

### Regression and final disposition

- `npm run test`: PASS — 6 tests; expected malformed-storage diagnostics remain.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Browser targeted runs: PASS WITH LIMITATIONS for responsive/mobile-menu/runtime/network/admin redirect observations; keyboard runner NOT TESTED due invalid focus records.

**P4F-BROWSER-02 disposition: OPEN.** The finding is narrowed by additional evidence but cannot be closed truthfully while material keyboard, contrast, automated accessibility, form, and admin interaction checks remain unverified.

**Preview:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`.

**Public production:** `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`.

Remaining owner/architecture decisions include production authentication and authorization, shared persistence/CMS, contact/newsletter delivery, production domain, professional identity and CV approval, practice location, and publication/credential confirmation.

## Verification Blocker Resolution — Keyboard, Contrast and Admin Assessment — 2026-10-30

### Environment and runner diagnosis

The prior keyboard runner failure was caused by the runner itself: it selected a stale/non-application CDP page target after navigation and then attempted to read results from a target whose execution context was no longer valid. Its serialized focus records were empty or null. No application defect was inferred from that failure.

A calibrated alternative was established using the active application page target, `Page.bringToFront`, explicit page navigation settling, actual CDP `Input.dispatchKeyEvent` Tab/Shift+Tab input, and `document.activeElement` reads from the same active target. Calibration evidence:

- Before input: expected production title and `BODY` active element.
- Real mouse click on the visible mobile-menu button: active element became the button and `aria-expanded` became `true`.
- Real CDP Tab input while the drawer was open: focus moved to the `Identity` drawer link.
- Repeated runs produced serialized focus records successfully.

Evidence: `docs/evidence/phase4-browser-audit/keyboard-calibrated.json`.

### Keyboard and focus — PASS WITH LIMITATIONS

Actual CDP keyboard input was exercised at 390px, 768px, and 1440px. Forward traversal produced stable records through the principal interactive sequence. At 390px this included the home link, menu button, mobile drawer/hero actions, contact inputs (`contact-name`, `contact-email`, `contact-subject`, `contact-message`), footer links, and wraparound. At 768px and 1440px it included the home link, desktop navigation links, CTA, hero actions, contact controls, and footer links. Shift+Tab was also dispatched in each run, though the evidence artifact records the forward sequence and final reverse traversal rather than a separate full reverse log.

No keyboard trap, missing principal control, or unexpected disabled actionable control was established. Focus indicator pixels and sticky-header obstruction were not measured programmatically; no WCAG focus-visibility claim is made.

### Mobile menu keyboard behavior — PASS WITH LIMITATIONS

At 390px, the visible menu button received real mouse focus, Enter activation was attempted through CDP, and the calibrated Tab moved into the open drawer. The implementation's source contract supports Escape and outside-click listeners, but a complete observable close/focus-restoration capture was not retained. The existing verified mouse/link journey confirms close and body-scroll restoration after navigation. No source change was justified.

### Contact form — PASS WITH LIMITATIONS

The rendered form has associated labels and the submit button is intentionally disabled with truthful `Message delivery unavailable` messaging. The form implementation contains client-side validation, but end-to-end validation could not be exercised through a real submit because the disabled button prevents submission by design. Direct JavaScript value assignment was not accepted as real React input evidence. No delivery claim or backend was added.

### Contrast — NOT TESTED

The browser returned computed CSS colors in `lab()` notation and several transparent backgrounds. A reliable effective-background/composited contrast calculation was not completed. No contrast ratio was invented and no WCAG conformance claim is made.

### Automated accessibility scan — NOT TESTED

No compatible accessibility scanner was installed or already available in the project. No dependency was added solely for this audit.

### Desktop/tablet navigation — PASS WITH LIMITATIONS

Actual Tab traversal at 768px and 1440px reached the visible desktop navigation and primary content actions in logical DOM order. The 390px sequence reached the mobile control and drawer links. Representative keyboard focus was therefore verified; full visual focus inspection remains limited as noted above.

### Admin routes and security boundary — PASS WITH LIMITATIONS / RELEASE BLOCKER

Browser navigation to `/admin`, `/admin/login`, `/admin/dashboard`, `/admin/profile`, `/admin/research`, `/admin/articles`, `/admin/news`, `/admin/testimonials`, and `/admin/media` rendered the login surface at `/admin/login`. No credentials were invented, no authentication was bypassed, and no data was mutated. The existing client-side prototype boundary remains insufficient for production authorization.

`P4F-SEC-01` remains **CONFIRMED — DEFERRED**, P1, requiring approved server-side authentication and authorization before public release.

### Findings and dispositions

| ID | Severity | Status | Evidence | Disposition |
|---|---|---|---|---|
| P4F-BROWSER-02 | P2 | OPEN | `keyboard-calibrated.json`, `targeted-final-results.txt`, prior viewport evidence | Narrowed by successful keyboard calibration and traversal; contrast, full form validation, automated scan, and complete focus restoration remain incomplete. |
| P4F-SEC-01 | P1 | CONFIRMED — DEFERRED | `targeted-final-results.txt`; `src/components/admin/AdminLayout.tsx` | Production security architecture is outside this targeted audit; no source fix made. |

No verified in-scope frontend defect was found. No application source changes were made.

### Regression and evidence

- `npm run test`: PASS — 6 tests; expected malformed-storage diagnostics remain.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Keyboard calibration and traversal: PASS WITH LIMITATIONS; evidence written successfully.
- Contrast measurement: NOT TESTED.
- Automated accessibility scan: NOT TESTED.
- Form end-to-end submission: NOT TESTED because the approved submit control is disabled.

New evidence:

- `docs/evidence/phase4-browser-audit/keyboard-calibrated.json`
- `docs/evidence/phase4-browser-audit/targeted-final-results.txt`

### Final release decisions

- **Preview:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`.
- **Public production:** `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`.
- **P4F-BROWSER-02:** remains **OPEN** because material categories remain unverified.

Remaining blockers include contrast and automated scanning, complete visual focus assessment, full form validation, production-grade admin authorization, shared persistence/CMS, contact/newsletter delivery, domain and owner content approvals.

## Final Targeted Accessibility Verification — 2026-10-30

### Environment and scope

- Repository: `/Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1`
- Branch/HEAD: `main` / `5af65af7eb39af0918086d88cdd2ab9bb0a96ad3`
- Browser: Google Chrome `156.0.8078.48` via the calibrated CDP page-target method and isolated profile.
- Runtime: existing Next.js `16.3.5` production preview at `http://localhost:3100/`.
- No application source or dependency changes were made.
- Existing port 3000 development server was preserved.

### Contrast measurements — PASS WITH LIMITATIONS

Rendered computed styles were collected from representative body text, headings, links, buttons, labels, and explanatory text at the 390px production homepage. Transparent backgrounds were resolved by walking visible ancestors; CSS colors were parsed through a browser canvas context rather than treating transparency as black or white. The resulting measurements are stored in:

- `docs/evidence/phase4-browser-audit/contrast-results.json`

No sampled effective contrast ratio was below 4.5:1. This supports the sampled normal-text contrast result only; it is not a complete WCAG conformance claim. Focus-ring contrast, every disabled-state combination, and all composited/overlaid states were not exhaustively measured.

### Automated accessibility scan — NOT TESTED

No `axe`, `axe-core`, `@axe-core/playwright`, Playwright, Puppeteer, or Cypress tooling was installed in the project or available as an executable. No dependency was added without authorization. Therefore no automated scan result or zero-violation claim is made.

### Visible keyboard focus — PASS WITH LIMITATIONS

Using the calibrated real CDP keyboard method, screenshots were captured after actual Tab input at:

- `docs/evidence/phase4-browser-audit/focus-390.png`
- `docs/evidence/phase4-browser-audit/focus-768.png`
- `docs/evidence/phase4-browser-audit/focus-1440.png`

The observed active elements were respectively the mobile menu button at 390px and the `Identity` navigation link at 768px and 1440px. The screenshots are genuine browser captures and show the rendered focus states for those representative controls. Full focus visibility for every control, sticky-header obstruction, and a complete visual review of all captured states were not established.

### Focus restoration and menu dismissal — PASS WITH LIMITATIONS

The existing implementation supports Escape and outside-click listeners and the earlier run verified close-on-link navigation plus body-scroll restoration. The current targeted run confirmed real mouse focus on the menu button and real Tab movement into the drawer. A complete evidence-backed capture of Escape close, outside-click close, and focus restoration after each close was not retained. No menu source change was justified.

### Contact form — PASS WITH LIMITATIONS

The contact controls have associated labels; the submit button is disabled and named `Message delivery unavailable`; adjacent text states that no message can be submitted or sent. This is truthful behavior for the absent delivery backend. End-to-end empty/invalid submission could not be legitimately exercised because the disabled button prevents submission. No false success was observed.

### Findings and dispositions

| ID | Severity | Status | Result |
|---|---|---|---|
| P4F-BROWSER-02 | P2 | OPEN | Narrowed by rendered focus screenshots and sampled contrast measurements; remains open because automated scanning, full focus-state coverage, and complete form/menu dismissal journeys remain incomplete. |
| P4F-SEC-01 | P1 | CONFIRMED — DEFERRED | Client-side prototype admin boundary remains unsuitable for production authorization. |

No verified in-scope application defect was found. No application source fix was made.

### Regression and evidence

- `npm run test`: PASS — 6 tests; expected malformed-storage diagnostics remain.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Focus screenshots: genuine browser captures created at 390px, 768px, and 1440px.
- Contrast result: sampled ratios recorded in `contrast-results.json`; no sampled ratio below 4.5:1.
- Automated scan: NOT TESTED.

### Release decisions

- **Preview:** `VERIFIED FOR PREVIEW — WITH DOCUMENTED LIMITATIONS`.
- **Public production:** `PUBLIC PRODUCTION READINESS STILL CONDITIONAL`.
- **P4F-BROWSER-02:** remains **OPEN**. Remaining material checks are automated accessibility scanning, exhaustive focus visibility/obstruction review, complete menu dismissal/focus restoration evidence, and legitimate form-validation journeys.
