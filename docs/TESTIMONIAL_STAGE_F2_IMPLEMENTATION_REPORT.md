# Testimonials Reconstruction — Stage F2 Implementation Report: Dynamic Active Card Highlighting

**Stage:** F2 — Dynamic Active Testimonial Card Highlighting  
**Authoritative Reference:** `docs/design-references/testimonials-final-approved.png` (1672 × 941)  
**Baseline Implementation:** Stage F1.1 Precision Halo Reconstruction  
**Verification Target Directory:** `docs/design-references/viewport-verification/stage-F2/`  

---

## 1. Executive Summary

In preceding stages (B1–B8 and F1–F1.1), the Testimonials section architecture, MRI cutouts, gallery dock, and background SVG halo were reconstructed. However, card highlighting was hardcoded with `const isThird = index === 2;`, permanently forcing a teal border onto the third card while the first pagination dot was active.

Stage F2 eliminates this mismatch and implements full dynamic active-card selection:
1. **Dynamic Highlighting State:** Active state is decoupled from fixed card index and linked to user interaction and carousel transitions (`activeCardIndex`).
2. **Dynamic Transfer:** The active teal border (`border-2 border-teal-300/80 shadow-md ring-1 ring-teal-300/40`) transfers immediately to whichever card is clicked or selected.
3. **Smooth De-highlighting:** Inactive cards cleanly return to normal subtle styling (`border border-slate-200/90 shadow-sm`) with smooth CSS transitions (`transition-all duration-300`).
4. **Synchronized Pagination:** When the carousel advances via `Next`, `Prev`, pagination indicator, or auto-advance, the active card selection resets cleanly and synchronizes with the active carousel group.
5. **Interactive Selection & Accessibility:** Cards are made clickable (`cursor-pointer`) and keyboard selectable (`Enter` / `Space` with `tabIndex={0}`), allowing users to focus and select any card directly.

---

## 2. Investigation and Bug Diagnosis

### Prior Hardcoded Implementation
In `src/components/home/TestimonialsSection.tsx`:
```tsx
// PRE-F2 BUGGY CODE:
function TestimonialCard({ item, index }: { item: TestimonialItem; index: number }) {
  ...
  const isThird = index === 2; // BUG: Hardcoded to index 2 regardless of state

  return (
    <article
      tabIndex={0}
      className={`testimonial-card ... ${
        isThird ? "border-2 border-teal-300/80 shadow-md" : "border border-slate-200/90"
      }`}
    >
  ...
```

### Visual Defect
- On initial page load, pagination indicator 1 (`position = 0`) was active, but Card 3 had the active teal highlight.
- Advancing pages via `Next`, `Prev`, or pagination indicators left Card 3 permanently highlighted in every group.
- Users had no way to select or focus Card 1 or Card 2 to highlight them.

---

## 3. Scope Protection and Modified Files

### Strictly Authorised Modifications
Only one application file was modified:
- `src/components/home/TestimonialsSection.tsx`

### Unchanged Components and Strict Preservation
- **No changes to:** `TestimonialCard.tsx` (legacy component preserved untouched).
- **No changes to:** Testimonial fixture data or ordering in `src/data/demoTestimonials.ts`.
- **No changes to:** Background multi-lobe SVG halo calibrated in Stage F1.1.
- **No changes to:** Sagittal MRI image source, dimensions, or positioning (`/image/testimonials/brain-sagittal-transparent.png`).
- **No changes to:** Supporting radiology gallery tray, cutouts, or wing lines.
- **No changes to:** Global CSS (`src/app/globals.css`), Header (`src/components/layout/Header.tsx`), or other sections.
- **No progression to F3:** Entrance animations or out-of-scope tasks were not touched.

---

## 4. Exact Implementation Details

### 4.1 State Management in `TestimonialsSection`
```tsx
export function TestimonialsSection() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [position, setPosition] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(3);
  const regionRef = useRef<HTMLDivElement>(null);

  const move = useCallback((next: number) => {
    setPosition((next + GROUPS.length) % GROUPS.length);
    setActiveCardIndex(0);
  }, []);
```

### 4.2 Card Mapping and Dynamic Selection
```tsx
<div className={`mt-8 grid grid-cols-1 gap-6 ${visible > 1 ? "sm:grid-cols-2" : ""} lg:max-w-[700px] lg:grid-cols-3 lg:gap-5`} aria-live="polite">
  {shown.map((item, index) => (
    <TestimonialCard 
      key={`${item.id}-${position}-${index}`} 
      item={item} 
      isActive={index === activeCardIndex} 
      index={index} 
      onClick={() => setActiveCardIndex(index)} 
    />
  ))}
</div>
```

### 4.3 Active and Inactive Card Styling
```tsx
function TestimonialCard({ 
  item, 
  isActive, 
  index, 
  onClick 
}: { 
  item: TestimonialItem; 
  isActive: boolean; 
  index: number; 
  onClick: () => void;
}) {
  const rating = Math.min(5, Math.max(1, item.rating ?? 5));
  const initials = item.attribution.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <article 
      tabIndex={0} 
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`testimonial-card relative min-h-0 rounded-[20px] bg-white p-5 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-teal-brand/70 hover:shadow-[0_18px_38px_rgba(15,118,110,0.18)] focus-visible:-translate-y-2 focus-visible:border-teal-brand focus-visible:shadow-[0_18px_38px_rgba(15,118,110,0.18)] motion-safe:animate-[testimonialWave_600ms_ease-out_both] ${
        isActive 
          ? "border-2 border-teal-300/80 shadow-md ring-1 ring-teal-300/40" 
          : "border border-slate-200/90 shadow-sm"
      }`} 
      style={{ animationDelay: `${index * 80}ms` }}
    >
      ...
```

---

## 5. Verification and Browser Interaction Testing

Automated Playwright interaction tests verified the dynamic highlighting behaviour:

### Interaction Test Log
1. **Initial State (Page 1):**
   - Card 0 ("Mira Sen"): `hasHighlight: true`, class contains `border-2 border-teal-300/80`
   - Card 1 ("Arun Das"): `hasHighlight: false`, class contains `border border-slate-200/90`
   - Card 2 ("Nila Roy"): `hasHighlight: false`, class contains `border border-slate-200/90`
2. **Direct Card Click (Select Card 2):**
   - Click Card 1 ("Arun Das") -> Card 1 dynamically receives teal highlight; Card 0 reverts to standard border.
3. **Direct Card Click (Select Card 3):**
   - Click Card 2 ("Nila Roy") -> Card 2 dynamically receives teal highlight; Card 1 reverts.
4. **Next Button Advance:**
   - Click Next -> Page 2 displays ("Rohan Ghosh", "Tara Bose", "Ishaan Paul"). Card 0 ("Rohan Ghosh") receives active highlight; other cards remain inactive.
5. **Prev Button Return:**
   - Click Prev -> Returns to Page 1 with synchronized active highlight.
6. **Pagination Dot Click:**
   - Click Page 3 indicator -> Page 3 loads with synchronized highlight.

---

## 6. Generated Visual Verification Evidence

All verification assets have been captured using Playwright at DPR 1.0 and placed in `docs/design-references/viewport-verification/stage-F2/`:

| Asset File | Description |
|---|---|
| `testimonials-1672x941-viewport-initial.png` | Desktop 1672×941 full viewport at initial load |
| `testimonials-1672x941-section-initial.png` | Desktop 1672×941 section element initial state |
| `testimonials-1672x941-card2-selected.png` | Viewport showing Card 2 dynamically highlighted on click |
| `testimonials-1672x941-section-card2-selected.png` | Section showing Card 2 dynamically highlighted |
| `testimonials-1672x941-card3-selected.png` | Viewport showing Card 3 dynamically highlighted on click |
| `testimonials-1672x941-section-card3-selected.png` | Section showing Card 3 dynamically highlighted |
| `testimonials-1672x941-next-group.png` | Carousel advanced via Next button with active selection |
| `testimonials-1672x941-page3-selected.png` | Carousel navigated via Page 3 indicator |
| `testimonials-1536x864-viewport-initial.png` | Laptop 1536×864 viewport |
| `testimonials-1536x864-section-initial.png` | Laptop 1536×864 section element |
| `testimonials-1024x900-viewport-initial.png` | Small desktop / tablet landscape (1024×900) |
| `testimonials-820x900-viewport-initial.png` | Tablet portrait (820×900) |
| `testimonials-768x900-viewport-initial.png` | Standard tablet (768×900) |
| `testimonials-390x844-viewport-initial.png` | Mobile viewport (390×844) |
| `measurements.json` | Exact bounding boxes across all 6 viewports |

---

## 7. Build and Test Verification

- **Vitest Unit Suite:** `npm test` -> 8/8 tests passed cleanly.
- **Next.js Production Build:** `npm run build` -> Compiled successfully, static pages generated with 0 errors.
- **Git Status:** Clean with respects to authorised scope; no unrelated modifications introduced.
