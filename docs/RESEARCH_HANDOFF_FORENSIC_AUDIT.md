# Research CMS Handoff Forensic Audit

**Project:** Dr. Shankhashubhra Ghosh — Medical Portfolio Website  
**Audit type:** Strictly read-only forensic audit  
**Audit date:** 2026-10-31  

## A. Executive summary

The public Research section is empty for a confirmed source-level reason: the canonical seed record in `src/data/doctorData.ts` has `status: "pending"`, while the public component now accepts only the exact normalized status `"published"`. Therefore the seed record exists, is loaded, and is rendered into the public component state, but is deliberately filtered out by `isPublished()`.

This is primarily a **Category 2 — Status problem**, not evidence of missing data, a missing database, or a hydration failure.

A second confirmed issue is a stale test contract. `tests/content-integrity.test.tsx` still expects `getPublicProfile()` to ignore browser-local content, while the current implementation intentionally changed it to read the shared localStorage-backed store. The test suite therefore fails because the handoff change and the old assertion disagree.

The approved Option 3 archive is not implemented. The current component has a featured publication followed by a two-column grid, but it has no chronological sort, no detail action/route, no Load More, no filtering, no archive state, and no separate archive/detail experience.

No source implementation fixes were made during this audit. The only created artifact is this audit report, which was explicitly requested by the audit instructions.

## B. Repository baseline

`git status --short` before investigation:

```text
 M README.md
 M package-lock.json
 M package.json
 D public/file.svg
 D public/globe.svg
 D public/next.svg
 D public/vercel.svg
 D public/window.svg
 M src/app/admin/research/page.tsx
 M src/app/layout.tsx
 M src/app/page.tsx
 M src/components/admin/AdminLayout.tsx
 M src/components/home/AboutDoctorVisual.tsx
 M src/components/home/AboutSection.tsx
 M src/components/home/ContactSection.tsx
 M src/components/home/Hero.tsx
 M src/components/home/PerspectivesNewsSection.tsx
 M src/components/home/ResearchSection.tsx
 M src/components/home/TestimonialsSection.tsx
 M src/components/layout/Footer.tsx
 M src/components/layout/Header.tsx
 M src/data/doctorData.ts
 M src/lib/contentStore.ts
?? docs/CONTENT_ARCHITECTURE_PLAN.md
?? docs/CV_WEBSITE_CONTENT_INVENTORY.md
?? docs/P4F_ADMIN_SECURITY_REMEDIATION_PLAN.md
?? docs/PHASE_1_AUDIT_REPORT.md
?? docs/PHASE_2_CONTENT_IMPLEMENTATION.md
?? docs/PHASE_3_UI_ADMIN_REFINEMENT.md
?? docs/PHASE_4_BROWSER_RUNTIME_VERIFICATION.md
?? docs/PHASE_4_RELEASE_READINESS_REPORT.md
?? docs/PUBLIC_CONTENT_AUDIT.md
?? docs/evidence/
?? public/image/
?? tests/
?? vitest.config.ts
```

All pre-existing changes were preserved.

## C. Verified previous handoff claims

| Previous claim | Source evidence | Verdict | Relevance to empty Research state |
|---|---|---|---|
| `getPublicProfile()` reads `getStoredProfile()` | `src/lib/contentStore.ts`, current `getPublicProfile()` returns `getStoredProfile()` | **Correct and implemented** | It causes public content to use localStorage when present, with seed fallback | 
| `isPublished(status)` was added | `src/lib/contentStore.ts` | **Correct and implemented** | Exact status rule directly causes the seed record to be filtered | 
| Primary key is `dr_ghosh_admin_content_v2` | `src/lib/contentStore.ts` | **Correct** | Storage source is confirmed | 
| Legacy key is `dr_ghosh_admin_content_v1` | `src/lib/contentStore.ts` | **Correct** | Legacy data is read as fallback, not migrated into v2 | 
| `contentStoreUpdated` remains synchronization mechanism | `saveStoredProfile()` dispatches it; public/admin components subscribe | **Correct but limited** | Works same-document only; not cross-tab | 
| ResearchSection uses `isPublished()` | `src/components/home/ResearchSection.tsx` | **Correct** | Filters out `pending` seed data | 
| Perspectives/News uses `isPublished()` | `src/components/home/PerspectivesNewsSection.tsx` | **Correct** | Draft/non-published content is filtered | 
| Testimonials uses `isPublished()` | `src/components/home/TestimonialsSection.tsx` | **Correct** | Only exact published records display | 
| New research starts as draft | `src/app/admin/research/page.tsx`, `handleNew()` | **Correct** | New records remain private until explicitly published | 
| Research status selector uses draft/published | `src/app/admin/research/page.tsx` | **Correct** | Status values align with the public filter | 
| Publish/unpublish uses normalized values | `handleTogglePublish()` writes `published`/`draft` | **Correct** | Admin-created records can satisfy the public filter | 
| Duplicate anatomy horizontal movement removed | `src/components/home/AboutDoctorVisual.tsx` | **Correct** | Unrelated to Research empty state | 

## D. Actual Research data pipeline

```text
src/data/doctorData.ts
  doctorProfile.research[0]
  status = "pending"
        |
        v
src/lib/contentStore.ts
  getStoredProfile()
  reads localStorage v2, then v1, otherwise returns initialDoctorProfile
  applies removeKnownDemoRecords()
        |
        v
getPublicProfile()
  returns getStoredProfile()
        |
        +----------------------------+
        |                            |
        v                            v
Admin Research page              Public ResearchSection
getResearchItems()               getPublicProfile().research
        |                            |
        v                            v
saveResearchItem()               isPublished(item.status)
localStorage.setItem(v2)         exact normalized equality to "published"
contentStoreUpdated event              |
        |                              v
        +----------------------> publishedResearch
                                       |
                                       v
                              cards or empty state
```

### Seed record

`src/data/doctorData.ts` contains one research record:

- ID: `res-01`
- Title: Ultrasonography and Computed Tomography Comparison...
- Category: `Diagnostic Imaging (Thyroid/Laryngeal)`
- Journal: `International Journal of Scientific Research (IJSR)`
- Date: `February 2021`
- Abstract: present
- DOI: intentionally incomplete (`10.36106/ijsr..`)
- External URL: empty
- PDF URL: empty
- Status: **`pending`**

The record is present in seed data. It is not absent or uninitialized.

### Storage loading

`getStoredProfile()`:

1. Returns the seed profile during server rendering (`typeof window === "undefined"`).
2. In the browser, reads `dr_ghosh_admin_content_v2` or, if absent, `dr_ghosh_admin_content_v1`.
3. If neither exists, returns the seed profile.
4. If JSON is malformed, logs an error and returns the seed profile.
5. Merges stored data over the seed profile.
6. Removes known demo records by matching demo/placeholder patterns.

There is no database, IndexedDB layer, server API, or binary storage involved.

### Research CRUD

`getResearchItems()` returns `getStoredProfile().research`.

`saveResearchItem(item)` finds by ID, replaces an existing record, or prepends a new record, then calls `saveStoredProfile()`.

`deleteResearchItem(id)` filters the record out, then calls `saveStoredProfile()`.

`saveStoredProfile()` serializes the full profile to `dr_ghosh_admin_content_v2` and dispatches a same-document `contentStoreUpdated` event.

## E. Publication status failure analysis

`isPublished()` is currently:

```ts
export function isPublished(status: string | undefined): boolean {
  return (status || "").trim().toLowerCase() === "published";
}
```

Behavior:

| Input | Result |
|---|---:|
| `"published"` | `true` |
| `" Published "` | `true` |
| `"PUBLISHED"` | `true` |
| `"pending"` | `false` |
| `"draft"` | `false` |
| `"Published (Demo)"` | `false` |
| `"External News"` | `false` |
| `undefined` | `false` |
| `null` at runtime | `false` because `(status || "")` becomes empty string |
| `""` | `false` |
| whitespace only | `false` |

### Status comparison table

| Source | Actual status values | Accepted? | Consequence |
|---|---|---:|---|
| Seed data | `pending` | No | The seeded publication is filtered out; empty state appears |
| Legacy storage | Whatever records were stored; old seed values may include `pending` and demo strings | Only exact published values | Legacy records with pending/demo statuses remain private |
| Admin create form | `draft` initially | No | New records do not appear until published |
| Admin edit form | `draft` or `published` selector | Yes for `published` | Correctly aligned with public filter |
| Publish action | `published` | Yes | Record should display after store update in the same document |
| Unpublish action | `draft` | No | Record should disappear publicly while remaining in admin |
| Public component | `isPublished(status)` | Only exact normalized published | Correct filtering behavior |

### Established root cause

The screenshot’s empty state is explained by the seed record’s `pending` status. On a clean browser with no stored published record, the public section necessarily renders no cards.

This is not a storage-key mismatch or hydration defect based on source evidence.

## F. Admin Research workflow audit

`src/app/admin/research/page.tsx` is a client component.

Verified from source:

- Existing records load through `getResearchItems()`.
- Add button creates an in-memory editing object with a generated ID.
- New records begin with `status: "draft"`.
- Required validation checks title and abstract.
- Save calls `saveResearchItem()`.
- Edit copies the selected item and saves by ID.
- Delete requires `window.confirm()` and calls `deleteResearchItem()`.
- Status selector writes `published` or `draft`.
- Toggle publish writes `published`/`draft` and persists through the store.
- Local list state is manually refreshed after mutations.
- The store dispatches `contentStoreUpdated`.
- The page subscribes to that event and rereads records.
- Records persist in localStorage after refresh in the same browser origin.

Not implemented or incomplete:

- No archive state.
- Delete is destructive within the prototype; it is not archive.
- No preview experience.
- No structured publication detail page.
- PDF is a text URL field, not file selection or persistence.
- No validation for URL/DOI/PDF format.
- No publication category taxonomy beyond free-form `researchArea`.
- No chronological sorting.
- No server or cross-device persistence.

The UI controls are connected for the local CRUD operations listed above, but their surrounding copy overstates the feature set: the page says “draft, and publish” but does not provide preview, archive, or binary upload.

## G. Browser storage and hydration analysis

### Initial visit

`ResearchSection` initializes state with:

```ts
useState<ResearchItem[]>(() => getPublicProfile().research)
```

Because it is a client component, browser execution can access localStorage. During server rendering, `getStoredProfile()` returns seed data. On a clean browser, both paths contain the seed record with `pending`, so the empty state is stable and expected.

### Existing published browser data

If `dr_ghosh_admin_content_v2` contains a published record, `getStoredProfile()` reads it and `ResearchSection` initializes with it. The public filter should then render it.

### Admin publishes while public component is mounted

Within the same document, `saveStoredProfile()` dispatches `contentStoreUpdated`. `ResearchSection` subscribes in `useEffect()` and calls `getPublicProfile()` again. It should rerender with the new published record.

### Page refresh

The state initializer calls `getPublicProfile()` again, which reads localStorage. Persisted published records should survive refresh.

### New tab / separate tab

`contentStoreUpdated` is a custom event dispatched on one document’s `window`. It does not cross tabs. There is no `storage` event listener. A separate tab will not automatically rerender after another tab publishes. A refresh in the second tab would reread localStorage.

### Hydration conclusion

No source evidence establishes a hydration/state failure for the reported single-tab screenshot. The status mismatch is sufficient to explain it. Same-document synchronization is implemented, but cross-tab synchronization is not.

## H. Public Research component audit

`src/components/home/ResearchSection.tsx`:

- Reads through `getPublicProfile()`.
- Uses the shared store after the handoff change.
- Has a `contentStoreUpdated` listener with cleanup.
- Filters through `isPublished()`.
- Does not sort records.
- Does not paginate or limit records.
- Shows an empty state when filtered records are empty.
- Renders one featured card and then a two-column supporting grid.
- Supports external links when `externalUrl` is non-empty.
- Supports PDF links when `pdfUrl` is non-empty.
- Does not render a View Details action.
- Does not render a detail route.
- Does not implement filtering.
- Does not implement Load More.
- Does not implement archive handling.

The current empty state is best classified as **B — all available records are non-published**, specifically because the only seed record is `pending`, with the direct status rule being the mechanism.

## I. Option 3 compliance matrix

| Option 3 requirement | Existing implementation | Status | Required work |
|---|---|---|---|
| Two-column layout | Supporting records use a two-column grid, but first record is a separate featured card | **PARTIAL** | Define a consistent archive card layout matching approved Option 3 |
| Chronological sorting | Uses source array order | **FAIL** | Sort by a normalized publication date/year |
| Newest first | No sorting | **FAIL** | Apply descending date ordering |
| Older publications retained | CRUD prepends new records and does not intentionally archive old records | **PARTIAL** | Preserve all records and add explicit archive state |
| Publication category | `researchArea` is displayed | **PASS for field display** | Normalize/retain as category in archive card |
| Journal/event | Journal displayed | **PARTIAL** | Support journal/conference/event presentation without inventing data |
| Date/year | Date displayed as free-form string | **PASS for display; FAIL for ordering** | Add safe parsing/ordering strategy |
| Description | Abstract displayed, with line clamp in grid | **PASS** | Reuse as excerpt |
| View Details | No details action | **FAIL** | Add detail action and route |
| PDF access | PDF URL button/link exists if populated | **PARTIAL** | Preserve link and add supported document preview behavior |
| External links | External publication button/link exists if populated | **PASS for basic link** | Preserve and validate display behavior |
| Load More/archive | Neither exists | **FAIL** | Add archive pagination/load-more or an explicit scalable strategy |
| Filters | None | **FAIL** | Add category/status/public archive filtering as appropriate |
| Detail route | No dynamic research route | **FAIL** | Add a public detail route, likely `[id]` or slug-based after model decision |
| Admin archive | Delete only; no archive state | **FAIL** | Add non-destructive archive status and controls |

The approved Option 3 design has therefore not been delivered. The current implementation is a basic featured-card plus grid presentation, not a scalable publication archive.

## J. Admin dashboard readiness

Verified routes from `src/app/admin`:

```text
/admin
/admin/login
/admin/dashboard
/admin/profile
/admin/research
/admin/articles
/admin/news
/admin/testimonials
/admin/media
```

The sidebar links to the content routes and includes a public-site link. The dashboard calculates summary counts from stored profile data.

The admin Research screen is visually coherent as a prototype and has local CRUD, but it is not complete for the requested CMS demonstration because it lacks:

- Preview.
- Archive separate from delete.
- PDF file selection/persistence.
- Detail-page preview.
- Chronological archive controls.
- Filters or Load More.
- Explicit record history.

The status UI is now aligned with `published`/`draft`, but the seed content is `pending`; consequently, the initial public page is intentionally empty until an admin publishes a record or the seed status is changed in a future implementation.

## K. Identity animation verification

The previous animation correction remains present in `src/components/home/AboutDoctorVisual.tsx`:

- `.about-visual` owns horizontal expansion through width calculation:

```css
width: calc(46% + (var(--cinematic-expansion) * 54%));
```

- `.about-anatomy-layer` now uses scale only:

```css
transform: scale(var(--anatomy-scale));
```

- The previous `translateX(var(--anatomy-x))` is absent from the child transform.
- Opacity and scale transitions remain.
- Reduced-motion rules remain.
- Mobile/tablet fallback remains.
- `--anatomy-x` is still assigned in `AboutSection` but is no longer consumed by the anatomy layer. It is unused for visual movement and can be cleaned up in a later implementation, but it is not causing the Research failure.

No animation changes were made during this audit.

## L. Tests and runtime evidence

### Existing tests

`tests/content-integrity.test.tsx` covers:

- Store reads/writes.
- Legacy demo filtering.
- Malformed localStorage fallback.
- Research create/update/delete.
- Public component empty states.
- Incomplete metadata link suppression.

It does **not** cover:

- `isPublished()` directly.
- Published research rendering.
- Draft-to-published public transition.
- `contentStoreUpdated` public rerender behavior.
- Cross-tab storage behavior.
- Option 3 layout requirements.
- Archive/detail routes.
- PDF or image persistence.

### Test execution

`npm test -- --runInBand` was attempted but Vitest rejected the Jest-only `--runInBand` option. No source was changed.

`npm test` was then run. Result:

```text
1 failed, 5 passed
```

The failure is:

```text
keeps canonical collections empty and public content independent of storage
```

The failing expectation is that `getPublicProfile()` ignores a stored local draft. Current source now returns `getStoredProfile()`, so the test receives the stored draft. This is a stale test expectation relative to the handoff implementation, not evidence that the store failed to persist.

The test output also logs expected malformed-JSON errors for the malformed-storage test.

### Browser runtime

No browser session was available for non-destructive runtime verification. The Safari screenshot is user-provided evidence, not an independently captured runtime trace. Same-document runtime behavior remains source-supported but not browser-verified in this audit.

## M. Root-cause classification

Applicable categories:

1. **Category 2 — Status problem: CONFIRMED**
   - Seed record is `pending`.
   - Public filter accepts only `published`.
   - This directly explains the empty state.

2. **Category 6 — Rendering problem: NOT the primary cause**
   - The component has a valid empty-state branch and card-rendering branch.
   - No evidence that published cards fail to render once a qualifying record exists.

3. **Category 7 — Design implementation problem: CONFIRMED**
   - Option 3 archive requirements are largely absent.

4. **Category 8 — Archive/detail implementation problem: CONFIRMED**
   - No archive state, detail route, preview route, filtering, or Load More.

5. **Category 5 — Hydration/state problem: NOT established**
   - Source-level state initialization reads the shared store correctly.

6. **Category 4 — Storage problem: NOT the direct cause in the current same-document path**
   - Admin and public use the same v2 store after the handoff change.
   - Cross-tab synchronization is incomplete but does not explain the shown initial empty state.

7. **Category 3 — Admin CRUD problem: PARTIAL**
   - Basic local CRUD and status writes are implemented.
   - Preview, archive, and file handling are missing.

8. **Category 1 — Data problem: NOT missing data**
   - The seed record exists; its status is non-public.

## N. Exact files requiring changes in a future remediation

These are recommendations only; no changes were made during this audit.

| File | Current responsibility | Defect | Required correction | Dependencies/risk |
|---|---|---|---|---|
| `src/data/doctorData.ts` | Seed profile and research records | Seed research is `pending`, so clean public site is empty | Decide explicitly whether seed should remain private or be a verified published demonstration record; do not fabricate publication status | Content decision; changing seed affects tests and initial UI |
| `src/lib/contentStore.ts` | Browser-local shared store and CRUD | No formal archive state, no status normalization/migration, no IndexedDB/file support | Add minimal status normalization/archive helpers and preserve compatibility | Existing storage data must not be overwritten |
| `src/types/content.ts` | Content interfaces | Research status is untyped string; no archive/detail/file metadata | Extend minimally with a status union/archive-compatible fields if required | Existing records need backward-compatible normalization |
| `src/app/admin/research/page.tsx` | Research list, form, CRUD | No preview, archive, file selection, or richer workflow | Add draft/publish/archive actions, preview panel, and safe file UI | Keep existing CRUD and confirmation behavior |
| `src/components/home/ResearchSection.tsx` | Public research display | No sort, filtering, Load More, details, or archive-aware display | Implement Option 3 archive presentation over published records | Preserve current empty state and external/PDF links |
| `src/app/research/[id]/page.tsx` or equivalent | Currently missing | No publication detail route | Add only after the identifier/slug decision is made | Requires route/model and public lookup |
| `src/components/admin/AdminLayout.tsx` | Admin shell/navigation | No Research-specific defect required for empty state | Only adjust navigation if detail/preview routes need links | Avoid unrelated visual changes |
| `tests/content-integrity.test.tsx` | Store/public integrity tests | Contains stale expectation that public ignores stored content; no publication tests | Update assertions to the approved shared-store contract and add status/publish tests | Tests must reflect intended prototype behavior, not be weakened |

## O. Remediation sequence

1. **Confirm content contract.** Decide whether the seed `pending` record should remain private or whether an explicitly verified published seed record is appropriate. Do not invent publication facts.
2. **Align tests with the approved handoff.** Replace the stale expectation that public content is independent of localStorage with tests for shared-store reads, draft privacy, and published visibility.
3. **Add direct status tests.** Cover exact published, whitespace/case normalization, draft, pending, undefined, and legacy demo values.
4. **Make research lifecycle explicit.** Add archive as a non-destructive state, preserving delete as a separate confirmed operation if both are retained.
5. **Harden research admin workflow.** Add preview and make publish/unpublish/archive operations visibly distinct.
6. **Implement Option 3 public archive.** Sort newest first, render a consistent two-column publication-card archive, preserve older records, and show title/category/journal/date/excerpt/actions.
7. **Add detail route.** Implement a public publication detail route using the existing ID or a carefully introduced compatible identifier.
8. **Add scalable controls.** Add filtering and/or Load More only after the base archive and ordering are correct.
9. **Add browser-local PDF/image handling.** Use IndexedDB for binary data if file persistence is required; do not store base64 binaries in localStorage.
10. **Run browser workflow verification.** Test draft, publish, unpublish, delete, refresh, same-document update, and detail/PDF behavior without resetting existing user storage.

## P. Paste-ready implementation prompt

```text
IMPLEMENTATION TASK — RESEARCH CMS STATUS HANDOFF AND OPTION 3 ARCHIVE

Project: Dr. Shankhashubhra Ghosh — Medical Portfolio Website
Scope: Frontend-only browser-local prototype implementation

Before changing anything:

1. Inspect `git status --short` and preserve all existing modifications.
2. Do not run destructive Git commands.
3. Do not add a backend, database, authentication provider, cloud storage, or new dependency.
4. Read the current versions of:
   - `src/data/doctorData.ts`
   - `src/types/content.ts`
   - `src/lib/contentStore.ts`
   - `src/app/admin/research/page.tsx`
   - `src/components/home/ResearchSection.tsx`
   - `tests/content-integrity.test.tsx`
5. Preserve the existing medical editorial design system and unrelated sections.

Verified findings to address:

- The seed research record in `src/data/doctorData.ts` has status `pending`.
- `src/lib/contentStore.ts` now reads public content through `getStoredProfile()`.
- `isPublished()` accepts only statuses that normalize to exact `published`.
- Therefore, the seed record is present but filtered from the public Research section.
- New admin research records begin as `draft`; publishing writes `published`.
- Existing tests still contain an obsolete expectation that `getPublicProfile()` ignores localStorage and must be updated to match the shared-store prototype contract.
- The public Research section currently has a featured card plus supporting grid, but does not implement the approved Option 3 archive.
- There is no archive state, detail route, filtering, Load More, or preview workflow.
- The Identity animation fix is already present; do not alter it unless a new verified regression is found.

Required implementation:

PHASE 1 — Status and store contract

1. Preserve the existing storage keys and backward compatibility.
2. Do not clear or reset browser storage.
3. Keep `getPublicProfile()` reading the shared browser-local store.
4. Keep public visibility restricted to explicitly published records.
5. Add only the minimum normalization needed for legacy statuses.
6. Decide from existing verified content whether the seed record should remain private. Do not fabricate publication facts. If it remains `pending`, preserve a truthful empty state; if an existing verified record is explicitly approved for prototype publication, change only that status with a documented reason.
7. Add a non-destructive archive status or equivalent minimal field without breaking existing stored records.
8. Ensure save, update, publish, unpublish, archive, and delete operations dispatch `contentStoreUpdated`.

PHASE 2 — Tests

Update `tests/content-integrity.test.tsx` so it reflects the shared-store contract:

- Public reads use persisted store data.
- Draft records do not render publicly.
- Published records render publicly.
- Pending/undefined/legacy demo statuses do not render publicly.
- Save/update/delete behavior remains covered.
- Do not weaken existing assertions; change only assertions that conflict with the approved shared-store behavior.

Add tests for:

- `isPublished()` normalization.
- Same-document event-driven public refresh where practical.
- Published research card visibility.
- Draft research invisibility.

PHASE 3 — Admin Research workflow

Modify `src/app/admin/research/page.tsx` only as necessary.

Preserve existing fields and compatibility:

- title
- authors
- journal
- date
- abstract
- researchArea
- doi
- externalUrl
- pdfUrl
- status

Implement or complete:

- List existing records.
- Add record.
- Edit record.
- Save draft.
- Publish.
- Unpublish.
- Archive without deleting.
- Delete with confirmation.
- Clear validation for title and abstract before publishing.
- A lightweight preview panel/modal using the same public card styling.
- Clear success/error messages.

Do not claim a PDF is hosted. If file selection is implemented, use browser-local preview behavior only.

PHASE 4 — Option 3 public archive

Modify `src/components/home/ResearchSection.tsx` without redesigning unrelated homepage sections.

Implement the approved chronological, scalable, two-column archive:

- Read published records from the shared store.
- Sort newest first using the existing date strings without crashing on unparseable dates.
- Preserve older records.
- Use a consistent two-column card layout at desktop and one column on mobile.
- Each card should display:
  - publication title
  - research category
  - journal or event
  - publication date/year
  - abstract excerpt
  - View Details action when a detail route exists
  - external publication link when present
  - PDF link when present
- Preserve a truthful empty state.
- Add filtering only if it can be implemented from existing fields without inventing categories.
- Add Load More only if there are enough records to demonstrate it; do not hide records unnecessarily.

PHASE 5 — Detail route

Create a dynamic public route only if the existing Next.js App Router conventions support it without unrelated architectural changes:

- Prefer `/research/[id]` using the existing research ID unless a compatible slug is already present.
- Read from the same shared store in a client-compatible way.
- Render full publication metadata and abstract.
- Handle missing records with a clear not-found state.
- Keep draft and archived records private from the public route.
- Do not invent metadata.

PHASE 6 — Optional browser-local file handling

Only if required by the existing UI and without adding dependencies:

- Validate image MIME types and reasonable file size.
- Validate PDFs as PDFs.
- Use object URLs only temporarily for previews.
- Use IndexedDB for binary persistence if persistence is implemented.
- Do not store large binaries as base64 in localStorage.
- Do not claim cloud hosting.

PHASE 7 — Verification

Run:

- `npx tsc --noEmit`
- `npm run lint`
- `npm test`
- `npm run build`

Perform actual browser verification without clearing existing browser storage:

1. Open admin Research.
2. Create a record as draft.
3. Verify it is absent from public Research.
4. Publish it.
5. Verify it appears in the public archive.
6. Refresh and verify persistence.
7. Unpublish it and verify public removal.
8. Archive it and verify it remains in admin but not public.
9. Delete only after confirmation and verify removal.
10. Verify newest-first ordering with existing records.
11. Verify responsive one-column mobile behavior.
12. Verify the public detail route if implemented.
13. Verify the Identity animation was not changed and its existing fix remains intact.

Do not claim browser verification unless it was actually performed.

Final report must include:

- Files modified and why.
- Any files created and why.
- Exact status/storage behavior.
- Option 3 compliance result.
- Test/build results.
- Browser workflow results.
- Known prototype limitations.
- Final `git status --short`.
```

## Q. Final determination

The screenshot is consistent with the current source: the seed publication exists but is `pending`, and the public component intentionally renders only exact `published` records. The prior handoff correctly connected the same-document store path, but it did not provide a published seed record, and the test suite was not updated to the new shared-public-store contract.

Separately, the approved Option 3 research archive was not delivered. The current Research section is a basic featured-card/grid prototype and requires a separate archive/detail implementation phase.
