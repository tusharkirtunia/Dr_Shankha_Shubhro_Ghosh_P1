# Research Publication Save Failure Audit

**Project:** Dr. Shankhashubhra Ghosh — Medical Portfolio Website  
**Audit type:** Read-only targeted forensic investigation  
**Audit date:** 2026-10-31  

## 1. Executive summary

The source code shows that the Admin Research Save operation does persist a new record to the same browser-local storage key read by the public Research section. The Save operation, however, saves the new record with status `draft` because new records are initialized as `draft` and the Save handler persists the current status without changing it.

The public Research section intentionally renders only records whose status normalizes to exactly `published`. Therefore:

- Clicking **Save Research Item** can display a success message.
- The record can be present in localStorage and remain visible in the Admin Research list.
- The record still does not appear publicly because it remains a draft.
- Refreshing does not change this, because the persisted status remains `draft`.

This is the confirmed primary cause of the reported behavior when the administrator uses Save rather than the separate Publish control.

The current source does not contain a separate `handlePublish` function. Publishing is implemented through `handleTogglePublish()`, which toggles the record status and calls the same storage function. The public component and admin component use the same v2 storage key through the shared store. Same-document event synchronization is also present.

A second confirmed issue is that the success message is optimistic: `handleSave()` displays success immediately after calling `saveResearchItem()` and does not reread/verify the persisted record or distinguish “saved as draft” from “published publicly.” The storage function catches errors internally and returns `void`, so the UI cannot know whether serialization/storage failed.

No source-code fixes were made during this audit.

## 2. Repository baseline

`git status --short` at the beginning of the investigation:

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
?? docs/RESEARCH_HANDOFF_FORENSIC_AUDIT.md
?? docs/evidence/
?? public/image/
?? tests/
?? vitest.config.ts
```

All pre-existing changes were preserved.

## 3. Exact Admin Save execution flow

Source: `src/app/admin/research/page.tsx`.

### Form submission

The form uses:

```tsx
<form onSubmit={handleSave}>
```

The Save button is a submit button:

```tsx
<button type="submit">Save Research Item</button>
```

### `handleSave()` sequence

The actual sequence is:

1. Browser submit event enters `handleSave(e)`.
2. `e.preventDefault()` prevents navigation.
3. If `editingItem` is absent, the function returns.
4. It validates only:
   - `editingItem.title.trim()` is non-empty.
   - `editingItem.abstract.trim()` is non-empty.
5. If invalid, it sets:

```text
Title and abstract are required fields.
```

6. If valid, it calls:

```ts
saveResearchItem(editingItem);
```

7. It immediately sets the success message:

```ts
isCreating
  ? "Research paper created successfully."
  : "Research paper updated successfully."
```

8. It closes the editor.
9. It clears the creating flag.
10. It reloads the admin list by calling `getResearchItems()`.
11. It clears the success message after four seconds.

### New record object

`handleNew()` constructs:

```ts
{
  id: `res-${Date.now()}`,
  title: "",
  authors: ["Dr. Shankha Shubhro Ghosh"],
  journal: "Journal of Clinical Radiology & Diagnostic Imaging (Demo)",
  date: "2026 (Demo)",
  abstract: "",
  researchArea: "Cross-Sectional Imaging",
  doi: "10.1000/demo.doi.2026.new",
  externalUrl: "#",
  pdfUrl: "#",
  status: "draft"
}
```

The initial status is therefore explicitly `draft`.

### Save status behavior

`handleSave()` does not change status. It saves the status currently held by `editingItem`.

For a new record, that is `draft`. For an edited record, it is whatever status was selected in the form.

Therefore Save means “persist the current record,” not “publish the record.”

## 4. Exact Admin Publish execution flow

There is no separate `handlePublish()` function and no separate publish form submission handler.

Publishing is implemented by:

```ts
handleTogglePublish(item)
```

The list action invokes it:

```tsx
<button onClick={() => handleTogglePublish(item)}>
```

### `handleTogglePublish()` sequence

1. Reads the current status:

```ts
const isPublished = item.status.toLowerCase() === "published";
```

2. Chooses the opposite normalized status:

```ts
const newStatus = isPublished ? "draft" : "published";
```

3. Creates a new record object:

```ts
const updated = { ...item, status: newStatus };
```

4. Calls:

```ts
saveResearchItem(updated);
```

5. Sets a status message:

```text
Research status changed to: published
```

or:

```text
Research status changed to: draft
```

6. Reloads the admin list with `getResearchItems()`.
7. Clears the message after four seconds.

If the record is saved as draft and the administrator then clicks the list’s Publish button, this handler writes `published`. The public component should then be able to display it in the same document after the event.

## 5. Content-store persistence flow

Source: `src/lib/contentStore.ts`.

### Storage keys

```ts
const STORAGE_KEY = "dr_ghosh_admin_content_v2";
const LEGACY_STORAGE_KEY = "dr_ghosh_admin_content_v1";
```

Both Admin Research and public Research ultimately use the v2 key through the store.

### Creation/update

`saveResearchItem(item)`:

1. Calls `getStoredProfile()`.
2. Finds an existing record by exact ID.
3. Replaces the matching array element if found.
4. Otherwise prepends the new record.
5. Calls `saveStoredProfile({ ...profile, research: updatedResearch })`.

This means the save operation is an upsert by ID.

### Serialization

`saveStoredProfile(profile)`:

```ts
localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
window.dispatchEvent(new Event("contentStoreUpdated"));
```

It catches exceptions and logs:

```text
Failed to save stored profile:
```

but returns `void`. It does not report success/failure to the caller.

### Retrieval

`getStoredProfile()`:

1. Returns seed data during server execution where `window` is unavailable.
2. In the browser, reads v2 first, then v1 if v2 is absent.
3. Returns seed data if neither key exists.
4. Parses JSON.
5. Merges parsed data over the seed profile.
6. Applies demo-record filtering.
7. Falls back to seed data if parsing throws.

`getResearchItems()` returns:

```ts
getStoredProfile().research
```

`getPublicProfile()` returns:

```ts
getStoredProfile()
```

### Same schema/key conclusion

The Admin Research page and public Research section use the same effective storage source and the same `ResearchItem` shape. No source evidence shows separate admin/public storage keys in the current path.

## 6. Publication status analysis

`isPublished()` is:

```ts
export function isPublished(status: string | undefined): boolean {
  return (status || "").trim().toLowerCase() === "published";
}
```

Accepted values:

- `published`
- `Published`
- ` PUBLISHED `

Rejected values:

- `draft`
- `pending`
- empty string
- undefined
- null at runtime
- `Published (Demo)`
- other legacy labels

### Status lifecycle table

| Operation | Status written/read | Public result |
|---|---|---|
| New record creation | `draft` | Not public |
| Save new record | Preserves `draft` | Not public |
| Edit existing record | Preserves selected status | Public only if exact published |
| Publish action | `published` | Public after public store read/update |
| Unpublish action | `draft` | Removed from public |
| Seed record | `pending` | Not public |
| Legacy record | Depends on stored string | Only exact normalized published is public |

### Confirmed status root cause

If the user clicks Save and does not then click the separate Publish action, the saved record remains `draft`. The public Research section correctly excludes it.

This is the most direct explanation for “saved successfully but not visible publicly.”

## 7. Public Research rendering flow

Source: `src/components/home/ResearchSection.tsx`.

### Retrieval and state

The component initializes with:

```ts
const [researchItems, setResearchItems] = useState<ResearchItem[]>(
  () => getPublicProfile().research
);
```

`getPublicProfile()` reads the same browser-local store used by Admin Research.

### Event subscription

On mount:

```ts
window.addEventListener("contentStoreUpdated", handleUpdate);
```

The handler rereads the store:

```ts
const updated = getPublicProfile();
setResearchItems(updated.research);
```

Cleanup is implemented:

```ts
window.removeEventListener("contentStoreUpdated", handleUpdate);
```

### Filtering

The component derives:

```ts
const publishedResearch = researchItems.filter(
  (item) => isPublished(item.status)
);
```

No sorting is performed. No pagination or limit is performed.

### Empty-state condition

The empty state renders when:

```ts
publishedResearch.length === 0
```

A saved draft therefore produces the empty state even though the record exists in admin/localStorage.

### Rendering

If qualifying records exist:

- First record is rendered as a featured card.
- Remaining records are rendered in a two-column grid.
- `externalUrl` is rendered only when truthy.
- `pdfUrl` is rendered only when truthy.

## 8. Event synchronization analysis

### After Save

`handleSave()` calls `saveResearchItem()`. That calls `saveStoredProfile()`, which dispatches `contentStoreUpdated` after `localStorage.setItem()` returns.

The public component listens for the same event name and rereads the store.

However, because the saved record is normally `draft`, the public state updates to include the record but the filtering step still excludes it.

### After Publish

`handleTogglePublish()` also calls `saveResearchItem()`, so the same event is dispatched. If the record is written as `published`, the public component should update in the same document and render it.

### Lifecycle correctness

The public listener is registered inside `useEffect()` after mount and removed on cleanup. The admin list has equivalent subscription behavior.

### Same-document vs cross-tab

The event is created with:

```ts
window.dispatchEvent(new Event("contentStoreUpdated"));
```

This is a document-local custom event. It does not notify a separate browser tab.

There is no `window.addEventListener("storage", ...)` listener. A second tab will only see the updated record after a refresh or another explicit store read.

This limitation is not the primary explanation for a same-tab save followed by refresh, because refresh reconstructs state from localStorage.

## 9. Success-message analysis

The success message is displayed in `handleSave()` immediately after this call:

```ts
saveResearchItem(editingItem);
```

The UI does not:

- Verify that localStorage contains the record.
- Reread the record and compare fields.
- Verify the record status is `published`.
- Verify the public filter will accept it.
- Distinguish “saved as draft” from “published.”
- Receive a boolean or error result from `saveStoredProfile()`.

The storage function catches serialization/storage errors internally and returns no status. Consequently, the success message is optimistic and can be misleading in two ways:

1. A successfully persisted draft is reported as “created successfully,” although it is not publicly visible by design.
2. A localStorage serialization/quota failure could be logged by the store while the caller still proceeds to show success, because no exception is propagated.

The first case is directly relevant and confirmed. The second is a source-level unverified failure path because no browser quota/storage failure was induced.

## 10. Data integrity investigation

### IDs

New IDs use:

```ts
res-${Date.now()}
```

This is generally unique for normal user interaction but has no collision guarantee under same-millisecond creation or duplicated tabs.

### Existing-record updates

`saveResearchItem()` updates by exact `id` match. If a generated ID collides with an existing ID, it would replace that record rather than insert a new one.

No evidence shows that this occurred in the reported case.

### Missing fields

Admin validation requires only title and abstract. Journal, date, research area, DOI, external URL, and PDF URL can remain placeholder/empty values. The default new-record values include `#` URLs and demo-looking values.

The content store serializes the whole profile, so missing optional values do not inherently prevent persistence.

### Serialization and quota

`JSON.stringify()` and `localStorage.setItem()` are inside a `try/catch`. Errors are logged but not returned. No source-level verification is possible that the current browser has available quota without inspecting or modifying runtime storage.

### Actual browser storage

This audit did not inspect or alter the active browser’s localStorage. Therefore the exact runtime record/status in the user’s Safari session is **UNVERIFIED**.

## 11. Confirmed root-cause classification

### Confirmed

1. **Record saved as draft** — primary cause.
   - `handleNew()` initializes `status: "draft"`.
   - `handleSave()` preserves that status.
   - `ResearchSection` excludes draft records with `isPublished()`.

2. **Success notification is misleading** — confirmed.
   - `handleSave()` reports success after invoking a void-returning storage function.
   - It does not say “saved as draft” or verify public visibility.

3. **Status mismatch for the expected public outcome** — confirmed.
   - Public requires normalized `published`; Save writes/preserves `draft`.

4. **Incomplete publishing UX** — confirmed.
   - Publish is a separate list-level toggle, not part of the Save form’s primary workflow.

### Not confirmed as causes

- Different storage keys: not supported; both paths use v2 through the shared store.
- Storage not persisting: not supported by source; persistence code is present, but runtime storage was not inspected.
- Public stale state: not supported as the primary cause; event and refresh reads are implemented.
- Event synchronization failure: not supported for same-document use.
- Serialization failure: possible but unverified.
- Duplicate ID replacement: possible in theory but unverified.
- Hydration problem: not supported by source evidence.

## 12. Exact files requiring correction

No corrections were made during this audit. The following files would require future implementation changes:

| File | Current responsibility | Defect | Minimal correction | Risk |
|---|---|---|---|---|
| `src/app/admin/research/page.tsx` | Research form, Save, publish toggle, admin list | Save success message does not distinguish draft from publish; no form-level publish action; no persistence verification | Add explicit Save Draft/Publish actions or clearly label Save as draft; verify returned persistence result; retain existing local CRUD | Moderate: affects workflow and existing status behavior |
| `src/lib/contentStore.ts` | localStorage read/write and event dispatch | Save API returns `void`; storage errors are swallowed; no explicit status/publish helper | Return success/failure or throw a controlled error; add minimal status-aware helpers without changing storage keys | Moderate: callers must handle result |
| `src/components/home/ResearchSection.tsx` | Public retrieval/filter/render | Correctly filters drafts; no defect causing a published record to disappear based on source evidence | No required fix for the reported draft case; only update if a verified published-record runtime test fails | Low if unchanged |
| `tests/content-integrity.test.tsx` | Store/component regression tests | Existing test contract is stale relative to shared public store; lacks save/publish visibility tests | Add assertions for draft invisibility and published visibility; update obsolete expectation | Low, but must preserve meaningful coverage |

## 13. Minimal remediation plan

1. Clarify the Admin Research workflow so Save explicitly means “Save Draft.”
2. Add a distinct Publish action in the form or make the existing status action prominent and unambiguous.
3. Make the storage API report persistence success/failure to the caller.
4. After saving, reread the saved record by ID and confirm its status.
5. Show separate messages:
   - “Research draft saved successfully.”
   - “Research publication published successfully.”
6. Preserve `contentStoreUpdated` dispatch after successful persistence.
7. Add regression tests for:
   - Draft save remains private.
   - Publish changes status to `published`.
   - Published record renders publicly.
   - Unpublish removes it publicly.
   - Storage failure does not show a success message.
8. Verify in the browser without clearing existing data.

## 14. Browser verification steps

Do not clear localStorage or IndexedDB.

1. Open `/admin/research` in the same browser origin as the public site.
2. Create a new record with a unique test title.
3. Click Save Research Item.
4. Confirm the admin success message and record list.
5. Open/refresh public Research.
6. Confirm the saved draft does not appear publicly.
7. Return to admin and use the actual Publish control.
8. Confirm the status becomes `published`.
9. Check the public page in the same document/tab context and confirm the record appears.
10. Refresh the public page and confirm the published record remains visible.
11. Unpublish it and confirm it disappears publicly but remains in admin.
12. Confirm browser console/localStorage errors are absent during the flow.
13. If behavior differs from source expectations, inspect the active v2 storage record without modifying it.
14. Do not report cross-tab synchronization as working; the current event system is same-document only.

## 15. Paste-ready implementation prompt

```text
IMPLEMENTATION TASK — FIX RESEARCH SAVE/PUBLISH/PUBLIC VISIBILITY FLOW

Project: Dr. Shankhashubhra Ghosh — Medical Portfolio Website
Scope: Frontend-only browser-local prototype

Do not add a backend, database, authentication provider, cloud storage, or dependency.
Preserve the existing Next.js/React/TypeScript architecture.
Preserve all unrelated user changes.
Do not run destructive Git commands.
Do not clear or reset browser storage.

Verified defect:

- `src/app/admin/research/page.tsx` initializes new research records with `status: "draft"`.
- `handleSave()` preserves the current status and calls `saveResearchItem()`.
- `handleSave()` immediately displays “Research paper created successfully.” or “Research paper updated successfully.” without verifying persistence or public visibility.
- `src/lib/contentStore.ts` persists to `dr_ghosh_admin_content_v2` and dispatches `contentStoreUpdated`.
- `src/components/home/ResearchSection.tsx` reads from the same store and filters with `isPublished()`.
- `isPublished()` accepts only values normalizing to exact `published`.
- Therefore, Save correctly persists a draft but the public section correctly excludes it.
- The current success message is ambiguous/misleading because it does not say the record was saved as a draft.
- The current source does not have a separate `handlePublish()` function; publishing is implemented by `handleTogglePublish()` from the admin list.

Required files to inspect first:

- `src/app/admin/research/page.tsx`
- `src/lib/contentStore.ts`
- `src/components/home/ResearchSection.tsx`
- `src/types/content.ts`
- `tests/content-integrity.test.tsx`

Required implementation:

1. Preserve the existing storage keys:
   - `dr_ghosh_admin_content_v2`
   - `dr_ghosh_admin_content_v1`

2. Preserve browser-local prototype persistence and the existing `contentStoreUpdated` event.

3. Make the workflow explicit:
   - Save Draft must persist status `draft`.
   - Publish must persist status `published`.
   - Unpublish must persist status `draft`.
   - Do not treat Save Draft as Publish.

4. In `src/app/admin/research/page.tsx`:
   - Keep existing title/abstract validation.
   - Add a clearly labeled Save Draft action if needed.
   - Add a clearly labeled Publish action in the editing workflow, or make the existing list Publish control unambiguous and explain it in the UI.
   - Do not allow publishing a blank title or abstract.
   - After persistence, reread the record by ID and verify that it exists with the expected status.
   - Show distinct messages:
     - “Research draft saved successfully.”
     - “Research publication published successfully.”
     - “Research publication unpublished successfully.”
   - Do not show a success message if persistence fails.
   - Preserve delete confirmation and existing CRUD behavior.

5. In `src/lib/contentStore.ts`:
   - Keep `getStoredProfile()`, `getResearchItems()`, and the current storage schema compatible.
   - Make the save operation provide a reliable success/failure result to callers, or throw a controlled error that the UI handles.
   - Keep `contentStoreUpdated` dispatch after a successful `localStorage.setItem()`.
   - Do not clear, migrate destructively, or overwrite unrelated content.
   - Preserve legacy v1 read behavior.

6. In `src/components/home/ResearchSection.tsx`:
   - Keep reading through `getPublicProfile()`.
   - Keep using `isPublished()` so drafts remain private.
   - Keep the existing empty state.
   - Do not change unrelated public sections.
   - If a published record is confirmed missing after the workflow, investigate and correct only the verified state/read issue.

7. In `tests/content-integrity.test.tsx`:
   - Preserve existing meaningful tests.
   - Add tests for:
     - Draft research is not publicly rendered.
     - Published research is publicly rendered.
     - Save/update preserves status.
     - Publish changes status to `published`.
     - Unpublish changes status to `draft`.
     - Persistence failure does not produce a false success result where testable.
   - Update only assertions that conflict with the approved shared-store contract.
   - Do not weaken assertions.

8. Do not implement a database or production authentication.

Verification required:

- Run `npx tsc --noEmit`.
- Run `npm run lint`.
- Run `npm test`.
- Run `npm run build`.
- Perform browser verification without clearing existing browser storage:
  1. Create a research record.
  2. Save it as draft.
  3. Confirm it remains private publicly.
  4. Publish it.
  5. Confirm it appears publicly in the same browser origin.
  6. Refresh and confirm it remains visible.
  7. Unpublish it.
  8. Confirm it disappears publicly but remains in admin.
  9. Confirm failed persistence cannot show a false success message.

Do not claim browser verification unless it was actually performed.

Final report must include:

- Exact files modified.
- Save Draft and Publish behavior.
- Storage result/error behavior.
- Public filtering behavior.
- Test, lint, TypeScript, and build results.
- Browser workflow results.
- Known prototype limitations.
- Final `git status --short`.
```

## 16. Final determination

The reported behavior is explained by the normal prototype lifecycle:

```text
Save form
  -> saveResearchItem(record with status draft)
  -> localStorage persists
  -> success message appears
  -> public Research reads same record
  -> isPublished("draft") === false
  -> public record is hidden
```

The primary failure is not that Save failed. The primary issue is that the UI communicates successful saving without clearly communicating that the record is still a draft and requires the separate Publish action before it can appear publicly.
