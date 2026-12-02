"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getDemoTestimonials, getPublicTestimonials } from "@/lib/contentStore";
import { TestimonialItem } from "@/types/content";

const GROUPS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 0]];

function TestimonialCard({ item, isActive, index, onClick }: { item: TestimonialItem; isActive: boolean; index: number; onClick: () => void }) {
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
      className={`testimonial-card relative h-[195px] sm:h-[195px] xl:h-[212px] flex flex-col justify-between rounded-[20px] bg-white p-5 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-teal-brand/70 hover:shadow-[0_18px_38px_rgba(15,118,110,0.18)] focus-visible:-translate-y-2 focus-visible:border-teal-brand focus-visible:shadow-[0_18px_38px_rgba(15,118,110,0.18)] ${
        isActive ? "border-2 border-teal-300/80 shadow-md ring-1 ring-teal-300/40" : "border border-slate-200/90 shadow-sm"
      }`} 
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between">
        <span className="font-serif text-4xl leading-6 text-teal-brand" aria-hidden="true">“</span>
        <div className="text-sm tracking-wide text-[#e5a11a]" aria-label={`${rating} out of 5 stars`}>
          {"★".repeat(rating)}<span className="text-slate-200">{"★".repeat(5 - rating)}</span>
        </div>
      </div>
      <p className="mt-2 text-[13.5px] leading-5 text-text-body flex-1">{item.text}</p>
      <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-light text-xs font-bold text-teal-dark">
          {initials}
        </span>
        <div>
          <p className="text-xs font-semibold text-text-dark">{item.attribution}</p>
          <p className="text-[11px] text-text-muted">{item.location}</p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [position, setPosition] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(3);
  const [isVisible, setIsVisible] = useState(() =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const sectionRef = useRef<HTMLElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);
  const artWrapperRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const mriRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const move = useCallback((next: number) => {
    setPosition((next + GROUPS.length) % GROUPS.length);
    setActiveCardIndex(0);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hysteresis: enter at 20%, reset only after the section is almost gone.
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) setIsVisible(true);
        if (!entry.isIntersecting && entry.intersectionRatio <= 0.05) setIsVisible(false);
      },
      { threshold: [0, 0.05, 0.2, 0.35], rootMargin: "0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const art = artWrapperRef.current;
    const halo = haloRef.current;
    const mri = mriRef.current;
    const gallery = galleryRef.current;
    if (!section || !art || typeof window === "undefined") return;

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const range = Math.max(section.offsetHeight + window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / range));
      section.style.setProperty("--testimonial-progress", `${progress}`);
      section.querySelectorAll<HTMLElement>("[data-scroll-entrance]").forEach((element) => {
        const delay = Number(element.dataset.scrollEntrance ?? 0);
        element.style.setProperty("--scroll-entrance-progress", `${Math.max(0, Math.min(1, (progress - delay) / 0.28))}`);
      });
      if (halo) halo.style.setProperty("--halo-parallax", `${(progress - 0.5) * 40}px`);
      art.style.setProperty("--art-parallax", `${(progress - 0.5) * 16}px`);
      if (mri) {
        mri.style.setProperty("--mri-parallax", `${(progress - 0.5) * 20}px`);
        mri.style.setProperty("--mri-scale", `${1 + Math.sin(progress * Math.PI) * 0.025}`);
      }
      if (gallery) gallery.style.setProperty("--gallery-parallax", `${(progress - 0.5) * 12}px`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      section.style.setProperty("--diagnostic-x", `${x * 18}px`);
      section.style.setProperty("--diagnostic-y", `${y * 12}px`);
    };

    updateParallax();
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const refresh = () => {
      const publicItems = getPublicTestimonials();
      setItems(process.env.NODE_ENV !== "production" ? [...getDemoTestimonials(), ...publicItems] : publicItems);
    };
    refresh();
    window.addEventListener("contentStoreUpdated", refresh);
    return () => window.removeEventListener("contentStoreUpdated", refresh);
  }, []);

  useEffect(() => { 
    const update = () => setVisible(window.innerWidth < 640 ? 1 : window.innerWidth < 1280 ? 2 : 3); 
    update(); 
    window.addEventListener("resize", update); 
    return () => window.removeEventListener("resize", update); 
  }, []);

  useEffect(() => {
    if (paused || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    const timer = window.setInterval(() => move(position + 1), 5000);
    return () => window.clearInterval(timer);
  }, [paused, position, move]);

  const shown = useMemo(() => {
    if (!items.length) return [];
    const groupIndices = GROUPS[position] || GROUPS[0];
    return groupIndices
      .slice(0, visible)
      .map((index) => items[index % items.length])
      .filter(Boolean);
  }, [items, position, visible]);

  const setPause = (value: boolean) => setPaused(value);

  return (
    <section 
      ref={sectionRef}
      id="testimonials" 
      className="relative isolate overflow-hidden bg-surface-bg py-16 sm:py-20 lg:py-20" 
      aria-labelledby="testimonials-heading" 
      onMouseEnter={() => setPause(true)} 
      onMouseLeave={() => setPause(false)} 
      onFocus={() => setPause(true)} 
      onBlur={(event) => { if (!regionRef.current?.contains(event.relatedTarget as Node)) setPause(false); }}
    >
      {/* Precision Calibrated Multi-Lobe Ambient Radiology Halo */}
      <div ref={haloRef} className="testimonial-halo-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <svg className="absolute right-[-2%] top-1/2 h-[116%] w-[82%] -translate-y-1/2" viewBox="0 0 1400 1000" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* Deep focal core behind sagittal MRI: authentic #021a1d focal core transitioning to #0f766e */}
            <radialGradient id="testimonialOuterHalo" cx="82%" cy="46%" r="56%">
              <stop offset="0%" stopColor="#011719" />
              <stop offset="42%" stopColor="#042f2e" stopOpacity=".98" />
              <stop offset="68%" stopColor="#0f766e" stopOpacity=".88" />
              <stop offset="85%" stopColor="#14b8a6" stopOpacity=".45" />
              <stop offset="100%" stopColor="#f0fdfa" stopOpacity="0" />
            </radialGradient>

            {/* Soft broad mint aura towards editorial region */}
            <radialGradient id="testimonialLightHalo" cx="35%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#f0fdfa" stopOpacity=".38" />
              <stop offset="50%" stopColor="#ccfbf1" stopOpacity=".18" />
              <stop offset="85%" stopColor="#f0fdfa" stopOpacity=".05" />
              <stop offset="100%" stopColor="#f0fdfa" stopOpacity="0" />
            </radialGradient>

            {/* Sweeping lower-right mint transition wave */}
            <radialGradient id="testimonialLowerWave" cx="74%" cy="88%" r="52%">
              <stop offset="0%" stopColor="#ccfbf1" stopOpacity=".55" />
              <stop offset="48%" stopColor="#99f6e4" stopOpacity=".28" />
              <stop offset="78%" stopColor="#f0fdfa" stopOpacity=".08" />
              <stop offset="100%" stopColor="#f0fdfa" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Focal deep teal halo supporting MRI scan */}
          <ellipse cx="1140" cy="460" rx="510" ry="510" fill="url(#testimonialOuterHalo)" />

          {/* Extended soft ambient mint field across center-left */}
          <ellipse cx="760" cy="480" rx="520" ry="460" fill="url(#testimonialLightHalo)" />

          {/* Reconstructed sweeping lower-right ambient curve */}
          <ellipse cx="1080" cy="880" rx="600" ry="320" fill="url(#testimonialLowerWave)" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1536px] px-6 sm:px-12 lg:px-16 relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Area expanded to occupy correct proportion */}
          <div ref={regionRef} className="lg:col-span-7 min-w-0 flex max-w-[720px] flex-col lg:ml-8 lg:mt-12">
            <p 
              data-scroll-entrance="true"
              data-scroll-entrance-delay="0"
              className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 transition-all duration-450 motion-reduce:transition-none ${
                isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(16px)]"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              Patient Voices 
              <span className="h-px w-12 bg-teal-800" aria-hidden="true" />
            </p>
            <h2 
              id="testimonials-heading"
              data-scroll-entrance="true"
              data-scroll-entrance-delay="0.08"
              className={`font-sans text-4xl font-extrabold leading-tight text-text-dark sm:text-5xl lg:text-[52px] transition-all duration-550 delay-100 motion-reduce:transition-none ${
                isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(20px)]"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              What Patients <span className="font-serif font-normal italic text-teal-brand">Say</span>
            </h2>
            <p 
              data-scroll-entrance="true"
              data-scroll-entrance-delay="0.16"
              className={`mt-4 max-w-2xl text-[16px] leading-7 text-text-body transition-all duration-450 delay-200 motion-reduce:transition-none ${
                isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(16px)]"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              Experiences shared by patients who value clear communication, careful attention and compassionate diagnostic care.
            </p>

            <div className={`mt-8 grid grid-cols-1 gap-6 ${visible > 1 ? "sm:grid-cols-2" : ""} xl:max-w-[700px] xl:grid-cols-3 xl:gap-5`} aria-live="polite">
              {shown.map((item, index) => (
                <div 
                  key={`${item.id}-${position}-${index}`}
                  data-scroll-entrance="true"
                  data-scroll-entrance-delay={`${0.24 + index * 0.12}`}
                  className={`transition-all duration-500 motion-reduce:transition-none ${
                    isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(24px)]"
                  }`}
                  style={{ 
                    transitionDelay: `${250 + index * 120}ms`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                >
                  <TestimonialCard 
                    item={item} 
                    isActive={index === activeCardIndex} 
                    index={index} 
                    onClick={() => setActiveCardIndex(index)} 
                  />
                </div>
              ))}
            </div>

            <div 
              data-scroll-entrance="true"
              data-scroll-entrance-delay="0.55"
              className={`mt-8 flex items-center gap-4 transition-all duration-450 delay-[610ms] motion-reduce:transition-none ${
                isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(16px)]"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              <button 
                type="button" 
                aria-label="Previous testimonials" 
                onClick={() => move(position - 1)} 
                className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-brand bg-white text-teal-dark shadow-sm transition hover:bg-teal-light focus-visible:outline-2 focus-visible:outline-teal-brand"
              >
                ←
              </button>
              <div className="flex gap-2" role="navigation" aria-label="Testimonial pages">
                {GROUPS.map((_, index) => (
                  <button 
                    key={index} 
                    type="button" 
                    aria-label={`Go to testimonial page ${index + 1}`} 
                    aria-current={index === position ? "true" : undefined} 
                    onClick={() => move(index)} 
                    className={`h-2 rounded-full transition-all ${index === position ? "w-8 bg-teal-brand" : "w-2 bg-slate-300"}`} 
                  />
                ))}
              </div>
              <button 
                type="button" 
                aria-label="Next testimonials" 
                onClick={() => move(position + 1)} 
                className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-brand bg-white text-teal-dark shadow-sm transition hover:bg-teal-light focus-visible:outline-2 focus-visible:outline-teal-brand"
              >
                →
              </button>
            </div>
          </div>

          {/* Right Fluid Radiology Environment (Dominant MRI & Uncollapsed Supporting Gallery) */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center p-2 sm:p-4">
            {/* Overall Artwork Composition Motion Layer */}
            <div ref={artWrapperRef} className="testimonial-artwork-layer w-full flex flex-col items-center justify-center">
              {/* Layer 2: Main Sagittal MRI Foreground Layer */}
              <div ref={mriRef} className="testimonial-mri-layer w-full flex items-center justify-center">
                <div
                  className={`relative aspect-[22/25] w-full max-w-[440px] max-h-[500px] flex items-center justify-center lg:translate-x-8 transition-all duration-750 delay-300 motion-reduce:transition-none ${
                    isVisible ? "opacity-100 scale-100 [transform:translateY(0)]" : "opacity-0 scale-[0.97] [transform:translateY(24px)]"
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  <Image 
                    src="/image/testimonials/brain-sagittal-transparent.png" 
                    alt="Sagittal brain MRI image illustrating diagnostic radiology" 
                    fill 
                    sizes="(max-width: 1024px) 100vw, 440px" 
                    className="object-contain object-center drop-shadow-[0_25px_60px_rgba(4,47,46,0.65)]" 
                    priority 
                  />
                </div>
              </div>

              {/* Layer 3: Three Supporting Radiology Images in a Clean, Uncollapsed Glass Tray */}
              <div ref={galleryRef} className="testimonial-gallery-layer w-full flex items-center justify-center">
                <div 
                  className={`relative mt-3 w-full max-w-[365px] mx-auto flex items-center justify-center lg:translate-x-8 transition-all duration-550 delay-500 motion-reduce:transition-none ${
                    isVisible ? "opacity-100 [transform:translateY(0)]" : "opacity-0 [transform:translateY(18px)]"
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  {/* Subtle horizontal wing lines extending from tray sides */}
                  <div className="hidden sm:block absolute left-[-45px] top-1/2 w-[45px] h-px bg-teal-400/30 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <div className="hidden sm:block absolute right-[-50px] top-1/2 w-[50px] h-px bg-teal-400/30 -translate-y-1/2 pointer-events-none" aria-hidden="true" />

                  <div className="w-full bg-[#032b28]/60 backdrop-blur-md p-3.5 rounded-[20px] border border-teal-500/30 shadow-[0_20px_50px_rgba(4,47,46,0.5)] grid grid-cols-3 gap-3.5">
                    {/* Thumbnail 1: Axial Brain MRI */}
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-teal-400/40 bg-black/70 shadow-inner">
                      <Image 
                        src="/image/testimonials/brain-axial-transparent.png" 
                        alt="Axial brain MRI scan" 
                        fill 
                        sizes="15vw" 
                        className="object-contain object-center p-1" 
                      />
                    </div>

                    {/* Thumbnail 2: Cerebral Angiography */}
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-teal-400/40 bg-black/70 shadow-inner">
                      <Image 
                        src="/image/testimonials/brain-angiography-transparent.png" 
                        alt="Cerebral vascular angiography scan" 
                        fill 
                        sizes="15vw" 
                        className="object-contain object-center p-1" 
                      />
                    </div>

                    {/* Thumbnail 3: PET Perfusion Scan */}
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-teal-400/40 bg-black/70 shadow-inner">
                      <Image 
                        src="/image/testimonials/brain-pet_perfusion-transparent.png" 
                        alt="Brain PET perfusion scan" 
                        fill 
                        sizes="15vw" 
                        className="object-contain object-center p-1" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
