# Research Persistence Verification Failure Audit

**Project:** Dr. Shankhashubhra Ghosh Medical Portfolio  
**Audit type:** Strictly read-only forensic investigation  
**Audit date:** 2026-10-31  

## 1. Executive summary

The verification failure is explained by a confirmed read-time normalization defect in `src/lib/contentStore.ts`.

The Admin Research form sends a record with the expected ID and status. `saveStoredProfile()` writes the full profile to `dr_ghosh_admin_content_v2`, and `localStorage.setItem()` completes without throwing. Immediately afterward, `saveResearchItem()` rereads the profile through `getStoredProfile()`.

During that reread, `removeKnownDemoRecords()` removes the newly saved record because the submitted mock publication contains demo markers in fields that the normalizer scans:

- Journal: `Journal of Clinical Radiology & Diagnostic Imaging (Demo)`
- DOI: `10.1000/demo.doi.2026.new`

The filter treats any matching `demo` value as a removable demo record. As a result, the saved record is removed from the deserialized research collection before verification.

The exact verification condition then becomes true:

```ts
if (!persisted || persisted.status !== item.status) {
  throw new Error("Research publication could not be verified after saving.");
}
```

The primary confirmed classification is:

- **H — Serialization/deserialization/normalization mismatch**
- **I — Incorrect verification lookup**, because verification rereads through a destructive normalizer
- **K — Error-handling/UI diagnosis limitation**, because the UI displays the generic verification error without identifying that the record was filtered

This is not primarily an incorrect storage key, ID generation problem, status mapping problem, or storage write failure.

No source-code fixes, browser-storage changes, or test changes were made during this audit.

## 2. Screenshot failure

The reported UI displays:

```text
Research publication could not be verified after saving.
```

The submitted values include:

```text
Title: New research paper
Author: Dr. Shankha Shubhro Ghosh
Journal: Journal of Clinical Radiology & Diagnostic Imaging (Demo)
Research Area: Cross-Sectional Imaging
Date / Year: 2026 (Demo)
Status: Published (Public)
Abstract: Trying out the admin page
DOI: 10.1000/demo.doi.2026.new
External URL: #
PDF URL: #
```

The displayed status label corresponds to the form option:

```tsx
<option value="published">Published (Public)</option>
```

Therefore the submitted status value is `published`, not `Published (Public)`.

## 3. Exact `saveResearchItem()` execution flow

Source: `src/lib/contentStore.ts`, lines 79–92.

Current implementation:

```ts
export function saveResearchItem(item: ResearchItem): ResearchItem {
  const profile = getStoredProfile();
  const index = profile.research.findIndex((r) => r.id === item.id);
  const updatedResearch = index >= 0
    ? profile.research.map((record, recordIndex) => recordIndex === index ? item : record)
    : [item, ...profile.research];

  saveStoredProfile({ ...profile, research: updatedResearch });
  const persisted = getStoredProfile().research.find((record) => record.id === item.id);
  if (!persisted || persisted.status !== item.status) {
    throw new Error("Research publication could not be verified after saving.");
  }
  return persisted;
}
```

### Exact sequence

1. Receives the complete `ResearchItem` from `persistResearch()`.
2. Calls `getStoredProfile()` to load the current profile.
3. Searches `profile.research` for an exact matching `item.id`.
4. If found, replaces that array element.
5. If not found, prepends the new item to the research array.
6. Calls `saveStoredProfile()` with the updated parent profile.
7. `saveStoredProfile()` serializes the full profile with `JSON.stringify()`.
8. It writes the JSON to `dr_ghosh_admin_content_v2`.
9. It dispatches `contentStoreUpdated`.
10. `saveResearchItem()` calls `getStoredProfile()` again.
11. The second read parses localStorage and calls `removeKnownDemoRecords()`.
12. That normalizer filters the newly saved record because of its demo-marked fields.
13. The subsequent `.find((record) => record.id === item.id)` returns `undefined`.
14. `!persisted` is true.
15. The verification error is thrown.

## 4. Exact failing condition

The failing condition is:

```ts
if (!persisted || persisted.status !== item.status) {
```

For the reported record, the evidence supports:

```ts
persisted === undefined
```

not a status mismatch.

The record is removed before the lookup by this code in `removeKnownDemoRecords()`:

```ts
research: (profile.research || []).filter((item) =>
  ![item.title, item.journal, item.doi, item.externalUrl].some(isDemo)
),
```

where:

```ts
const isDemo = (value: unknown) =>
  typeof value === "string" &&
  /(demo|placeholder|example\.com|10\.1000\/demo)/i.test(value);
```

The submitted record has at least these matching values:

```text
journal: ... (Demo)
doi: 10.1000/demo.doi.2026.new
```

Therefore the record is filtered from the post-write read.

## 5. Actual read/write storage paths

| Operation | Function | Storage key | Data path | Actual result |
|---|---|---|---|---|
| Read current data | `getStoredProfile()` | `dr_ghosh_admin_content_v2`, fallback v1 | Parsed root profile object | Returns normalized profile |
| Insert/update record | `saveResearchItem()` | In-memory profile before write | `profile.research` | Correctly inserts/replaces by ID |
| Write data | `saveStoredProfile()` | `dr_ghosh_admin_content_v2` | Full serialized `DoctorProfile` | `localStorage.setItem()` completes unless browser storage throws |
| Dispatch update | `saveStoredProfile()` | N/A | `window` event | Dispatches `contentStoreUpdated` |
| Read after write | `getStoredProfile()` | Same v2 key | Parsed root profile object | Normalizer filters demo-marked record |
| Verify record | `saveResearchItem()` | Same effective key/read path | `getStoredProfile().research.find(...)` | Returns undefined for filtered record and throws |

There is no structural mismatch in the parent object or research property. The mismatch is caused by destructive read-time normalization.

## 6. Data structure comparison

### Type

`src/types/content.ts` defines:

```ts
export interface ResearchItem {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  date: string;
  abstract: string;
  researchArea: string;
  doi: string;
  externalUrl: string;
  pdfUrl?: string;
  status: string;
}
```

The form-created record satisfies this shape.

### Parent profile

The record is stored under:

```ts
DoctorProfile.research: ResearchItem[]
```

The write and read paths both use `profile.research`.

### Normalization defect

`removeKnownDemoRecords()` is applied on every browser read, including the immediate verification read. It does not merely remove old seed fixtures; it removes any current user-created record whose title, journal, DOI, or external URL contains a demo marker.

This conflicts directly with the prototype requirement to create mock publications using demo values.

## 7. Record identifier analysis

### Generation

`src/app/admin/research/page.tsx`, `handleNew()` generates:

```ts
id: `res-${Date.now()}`
```

The ID is generated before persistence.

### Form-to-store handoff

`persistResearch()` calls:

```ts
saveResearchItem({ ...editingItem, status });
```

The spread preserves the existing ID. The status override changes only the status field.

### Persistence and readback

`saveResearchItem()` uses the same `item.id` for:

- Existing-record lookup.
- Insert/update operation.
- Post-write verification lookup.

The normalizer does not regenerate IDs or alter IDs. There is no source evidence that the ID becomes undefined or changes during JSON serialization.

### Duplicate ID risk

A same-millisecond `Date.now()` collision could theoretically cause an existing record to be replaced, because updates are matched by exact ID. No evidence establishes that this happened in the reported failure. The reported failure is explained earlier by demo-record filtering.

## 8. Status mapping analysis

The form status selector is:

```tsx
<select
  value={editingItem.status}
  onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
>
  <option value="published">Published (Public)</option>
  <option value="draft">Draft (Private)</option>
</select>
```

The screenshot’s visible label therefore maps to:

```text
published
```

`persistResearch("published", ...)` explicitly sends:

```ts
{ ...editingItem, status: "published" }
```

The storage layer does not modify status before serialization. The verification compares:

```ts
persisted.status !== item.status
```

Both should be `published` if the record survives normalization. The evidence therefore does not support a status mismatch as the primary cause.

## 9. Error handling analysis

### Store-level error handling

`saveStoredProfile()` is:

```ts
export function saveStoredProfile(profile: DoctorProfile): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event("contentStoreUpdated"));
  } catch (e) {
    console.error("Failed to save stored profile:", e);
  }
}
```

It catches storage errors and does not rethrow them. However, the reported error is thrown later by `saveResearchItem()` when readback cannot find the record.

### UI-level handling

`persistResearch()` catches the thrown error:

```ts
try {
  saveResearchItem({ ...editingItem, status });
  setSuccessMsg(successMessage);
  ...
} catch (error) {
  setErrorMsg(
    error instanceof Error
      ? error.message
      : "Unable to save publication. Please try again."
  );
}
```

The exact verification error is preserved and displayed:

```text
Research publication could not be verified after saving.
```

The UI therefore does not discard the verification error, but the error message does not explain that the record was filtered by `removeKnownDemoRecords()`.

### Error classification limitation

Storage write failures, read failures, and normalization-induced disappearance are not represented by distinct error types. Source evidence establishes the normalization path for the reported demo-valued record, but runtime console output and active browser storage were not available for direct inspection.

## 10. Browser-storage findings

No connected browser inspection environment was available.

The active `dr_ghosh_admin_content_v2` key was not read, modified, cleared, or reset.

Therefore the following runtime facts remain unverified:

- Whether the key exists in the user’s current browser.
- Whether the attempted record remains physically present in the raw JSON.
- Whether localStorage write completed in Safari.
- Whether the record was removed only by the read-time normalizer.

The source-level sequence is sufficient to identify the confirmed defect for the exact submitted values, because the post-write read necessarily applies the demo filter to the submitted journal and DOI.

## 11. Root-cause classification

### Confirmed

#### H — Serialization/deserialization/normalization mismatch

Confirmed as the primary issue. The record is serialized under `research`, but every subsequent read applies a filter that removes records containing demo markers. The failure occurs after deserialization/normalization, not because JSON changes the record.

#### I — Incorrect verification lookup

Confirmed as a contributing mechanism. Verification calls `getStoredProfile()`, which is not a raw read; it is a normalized read that removes the just-created record.

#### K — Error-handling diagnosis limitation

Confirmed as a secondary issue. The UI displays the generic verification error and the store does not distinguish a storage failure from a normalization disappearance. The error is not false, but it is insufficiently diagnostic.

### Not confirmed

- **A — Storage write failure:** Not supported by source evidence; the write is attempted and the later read path is the known destructive step.
- **B — Storage read failure:** Not supported; reads occur and return a profile, but the record is filtered.
- **C — Incorrect storage key:** Not supported; write and read use `dr_ghosh_admin_content_v2`.
- **D — Incorrect parent-object structure:** Not supported; both use `profile.research`.
- **E — Incorrect research collection path:** Not supported.
- **F — Record ID mismatch:** Not supported for the reported values.
- **G — Status mismatch:** Not supported as primary cause; `published` is correctly passed and would compare equal if retained.
- **J — Stale form state:** Not supported; status is explicitly overridden in `persistResearch()`.

## 12. Exact files requiring correction

No changes were made during this audit.

| File | Current responsibility | Defect | Required correction | Risk |
|---|---|---|---|---|
| `src/lib/contentStore.ts` | Shared localStorage store, normalization, Research CRUD | `removeKnownDemoRecords()` removes newly created mock publications during readback; `saveStoredProfile()` swallows write failures | Separate legacy/demo seed cleanup from current user-authored records, or make normalization non-destructive for persisted admin records; preserve verification and storage key | High: changing normalization affects existing local content and all store consumers |
| `src/app/admin/research/page.tsx` | Research form and save/publish UI | Displays the normalization error but cannot identify its cause; no direct UI defect in ID/status handoff | Only improve error classification after store behavior is corrected; preserve explicit draft/publish actions | Medium |
| `tests/content-integrity.test.tsx` | Store/component regression coverage | Does not cover preservation of mock/demo-valued user-created records or post-write verification | Add regression test using the exact demo-style journal/DOI values and `published` status | Low |

`src/components/home/ResearchSection.tsx` does not require correction for this verification failure. Its published filter is working as designed.

## 13. Minimal remediation plan

1. Preserve existing storage keys and records.
2. Change the normalization strategy so demo markers cannot remove newly persisted admin-created records during ordinary reads.
3. Retain any legitimate cleanup behavior only for known seed/legacy fixtures, using stable record identity or an explicit migration boundary rather than broad field matching.
4. Keep `saveResearchItem()` readback verification enabled.
5. Ensure the exact submitted record survives the post-write `getStoredProfile()` call.
6. Keep verification checks for both ID and status.
7. Improve error classification only if needed after the normalization correction.
8. Add a regression test using:
   - journal containing `(Demo)`
   - DOI containing `10.1000/demo...`
   - external URL `#`
   - status `published`
9. Run TypeScript, lint, tests, and build.
10. Perform browser verification without clearing existing storage.

## 14. Remaining uncertainties

The source evidence establishes the normalization defect for the exact submitted fields. The following cannot be confirmed without browser access:

- Raw contents of the active Safari localStorage key.
- Whether Safari threw a quota/security exception during `setItem()`.
- Whether an older v2 record with the same generated ID existed.
- Whether the user’s browser session used a different build than the inspected source.

These are secondary possibilities, not the primary source-supported explanation.

## 15. Paste-ready implementation prompt

```text
IMPLEMENTATION TASK — FIX RESEARCH POST-SAVE VERIFICATION FAILURE

Project: Dr. Shankhashubhra Ghosh Medical Portfolio
Scope: Frontend-only browser-local CMS prototype

Do not add a backend, database, authentication provider, cloud storage, or dependency.
Preserve the existing Next.js/React/TypeScript architecture.
Preserve all existing user changes.
Do not clear, reset, migrate destructively, or overwrite existing browser storage.
Do not weaken post-write persistence verification.

Verified root cause:

- `src/lib/contentStore.ts` defines `removeKnownDemoRecords()`.
- It removes any research record whose title, journal, DOI, or external URL matches:
  `/demo|placeholder|example\.com|10\.1000\/demo/i`
- `saveResearchItem()` writes a new record and then immediately calls `getStoredProfile()` to verify it.
- `getStoredProfile()` applies `removeKnownDemoRecords()` on every read.
- The demonstrated record contains:
  - journal: `Journal of Clinical Radiology & Diagnostic Imaging (Demo)`
  - DOI: `10.1000/demo.doi.2026.new`
  - externalUrl: `#`
  - status: `published`
- Therefore the record is written under `profile.research`, then removed by read-time normalization before verification.
- Verification finds no record and throws:
  `Research publication could not be verified after saving.`
- The primary defect is destructive demo-record filtering during ordinary reads, not the storage key, ID, or published status.

Required files to inspect first:

- `src/lib/contentStore.ts`
- `src/app/admin/research/page.tsx`
- `src/types/content.ts`
- `tests/content-integrity.test.tsx`

Required correction:

1. Preserve these storage keys:
   - `dr_ghosh_admin_content_v2`
   - `dr_ghosh_admin_content_v1`

2. Preserve the existing `ResearchItem` structure and explicit `published`/`draft` statuses.

3. Preserve `saveResearchItem()` post-write verification:
   - write the profile
   - reread the profile
   - locate by exact ID
   - verify exact status
   - throw if missing or mismatched

4. Correct `removeKnownDemoRecords()` so it does not delete newly created or edited admin records merely because they contain `(Demo)` or a demo DOI.

5. Use the smallest safe compatibility strategy. Acceptable approaches include:
   - restrict cleanup to known seed/legacy fixture IDs rather than broad field matching;
   - perform one-time legacy cleanup before preserving user-authored v2 records;
   - add an explicit, backward-compatible marker for known fixtures only.

6. Do not:
   - remove post-write verification;
   - bypass `getStoredProfile()` without preserving normalization semantics;
   - weaken `isPublished()`;
   - switch to a second storage key;
   - clear or reset existing content;
   - silently discard stored records;
   - redesign the Research UI.

7. Preserve `contentStoreUpdated` dispatch after successful writes.

8. Ensure save failures are distinguishable from verification failures where practical. The UI must not show a success message if the write or verification fails.

9. Keep `src/app/admin/research/page.tsx` explicit:
   - Save as Draft writes `status: "draft"`.
   - Publish Publication writes `status: "published"`.
   - Existing published records remain published when ordinary metadata is saved.

10. Add regression tests to `tests/content-integrity.test.tsx` for the exact demonstrated record shape:

```ts
{
  id: "test-demo-publication",
  title: "New research paper",
  authors: ["Dr. Shankha Shubhro Ghosh"],
  journal: "Journal of Clinical Radiology & Diagnostic Imaging (Demo)",
  date: "2026 (Demo)",
  abstract: "Trying out the admin page",
  researchArea: "Cross-Sectional Imaging",
  doi: "10.1000/demo.doi.2026.new",
  externalUrl: "#",
  pdfUrl: "#",
  status: "published"
}
```

Verify that:

- `saveResearchItem()` does not throw.
- The record can be read back by ID.
- Its status remains `published`.
- `ResearchSection` renders it publicly.
- A draft variant remains hidden publicly.

Verification:

- Run `npx tsc --noEmit`.
- Run `npm run lint`.
- Run `npm test`.
- Run `npm run build`.
- Do not weaken existing tests. Update only assertions that conflict with the approved shared-store contract.

Browser acceptance test without clearing existing storage:

1. Open `/admin/research`.
2. Create a publication using the exact demo-style journal and DOI values above.
3. Choose `Publish Publication`.
4. Confirm no verification error appears.
5. Confirm the admin row has status `published`.
6. Open the public Research section in the same browser origin.
7. Confirm the title appears.
8. Refresh the browser.
9. Confirm it remains visible.
10. Unpublish it.
11. Confirm it remains in admin with status `draft` and disappears publicly.

Final report must state:

- Which normalization behavior was changed.
- How existing stored content was preserved.
- How ID/status verification remains enforced.
- Test and build results.
- Browser verification results.
- Final `git status --short`.

Do not execute any backend or infrastructure work.
```

## 16. Final determination

The reported verification error is source-explained by this sequence:

```text
Form record with demo journal/DOI
  → saveResearchItem()
  → saveStoredProfile()
  → localStorage.setItem(v2)
  → getStoredProfile()
  → removeKnownDemoRecords()
  → newly saved record removed
  → .find(id) returns undefined
  → verification error thrown
```

The exact failing step is the post-write `getStoredProfile()` normalization, not the localStorage key, record ID, or published status.