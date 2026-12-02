"use client";

import React, { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AboutDoctorVisual } from "./AboutDoctorVisual";
import { getPublicProfile } from "@/lib/contentStore";
import { DoctorProfile } from "@/types/content";

export function AboutSection() {
  const [profile, setProfile] = useState<DoctorProfile>(() => getPublicProfile());
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleUpdate = () => setProfile(getPublicProfile());
    window.addEventListener("contentStoreUpdated", handleUpdate);
    return () => window.removeEventListener("contentStoreUpdated", handleUpdate);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const key = (entry.target as HTMLElement).dataset.reveal;
        if (key) setVisibleItems((current) => ({ ...current, [key]: true }));
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    section.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || reducedMotion) return;
    let frame = 0;
    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smoothstep = (start: number, end: number, value: number) => {
      const t = clamp((value - start) / (end - start));
      return t * t * (3 - 2 * t);
    };
    const update = () => {
      frame = 0;
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      const animationProgress = smoothstep(0.05, 0.72, progress);
      const expansion = 1 - animationProgress;
      const opacity = 0.25 + animationProgress * 0.75;
      const anatomyX = expansion * 12;
      stage.style.setProperty("--cinematic-progress", progress.toFixed(4));
      stage.style.setProperty("--cinematic-expansion", expansion.toFixed(4));
      stage.style.setProperty("--anatomy-opacity", opacity.toFixed(4));
      stage.style.setProperty("--anatomy-scale", (1.08 + expansion * 1.07).toFixed(4));
      stage.style.setProperty("--anatomy-x", `${anatomyX.toFixed(3)}vw`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const name = profile?.name || "Dr. Shankha Shubhro Ghosh";
  const profession = profile?.profession || "Radiologist";
  const location = profile?.location || "Kolkata";
  const quote = profile?.aboutQuote || "Accurate diagnostic imaging is the foundation of timely and effective medical treatment.";
  const revealClass = (key: string) => `${visibleItems[key] || reducedMotion ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} transition-all duration-500 ease-out`;

  return (
    <section ref={sectionRef} id="about" className={`about-cinematic-section relative scroll-mt-20 border-t border-slate-100 bg-white ${reducedMotion ? "about-reduced-motion" : ""}`} aria-labelledby="about-heading">
      <div ref={stageRef} className="about-cinematic-stage">
        <AboutDoctorVisual sectionRef={sectionRef} reducedMotion={reducedMotion} />
        <Container>
          <div className="about-editorial-layer min-w-0 max-w-full flex flex-col items-start space-y-6 lg:ml-[46%] lg:w-[54%]">
            <p data-reveal="eyebrow" className={`${revealClass("eyebrow")} text-xs font-semibold uppercase tracking-[0.2em] text-slate-600`}>Identity / About</p>
            <h2 id="about-heading" data-reveal="heading" className={`${revealClass("heading")} text-2xl font-extrabold leading-[1.2] tracking-tight text-slate-900 sm:text-3xl lg:text-4xl`}>Precision Diagnostics & <span className="font-serif font-normal italic text-teal-800">Patient-Centered</span> Medical Imaging</h2>
            <p data-reveal="description" className={`${revealClass("description")} text-base font-normal leading-relaxed text-slate-700 sm:text-lg`}><strong className="font-semibold text-slate-900">{name}</strong> is a <strong className="font-semibold text-teal-800">{profession}</strong> based in <strong className="font-semibold text-slate-900">{location}</strong>, providing systematic medical imaging evaluation, diagnostic accuracy, and multidisciplinary clinical consultations.</p>
            <blockquote data-reveal="quote" className={`${revealClass("quote")} w-full border-l-4 border-teal-700 bg-teal-50/30 py-2 pl-4 text-sm italic leading-relaxed text-slate-700 sm:pl-5 sm:text-base`}>&ldquo;{quote}&rdquo;</blockquote>
            <div className="my-2 w-full divide-y divide-slate-200/60 border-b border-t border-slate-200/80">{[["identity", "Specialist Identity", name, "text-slate-900"], ["profession", "Clinical Profession", profession, "text-teal-800"], ["location", "Practice Location", `${location}, West Bengal`, "text-slate-900"], ["scope", "Diagnostic Scope", "Comprehensive Medical Imaging", "text-slate-900"]].map(([key, label, value, color]) => <div key={key} data-reveal={key} className={`${revealClass(key)} flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4`}><span className="font-medium text-slate-500">{label}</span><span className={`font-semibold sm:text-right ${color}`}>{value}</span></div>)}</div>
            <div data-reveal="actions" className={`${revealClass("actions")} flex w-full flex-col items-stretch gap-3.5 pt-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center`}><Button href="#research" variant="primary" size="md">View Professional Work</Button><Button href="#contact" variant="outline" size="md">Research Inquiries</Button></div>
          </div>
        </Container>
        <div className="about-kinetic-layer" aria-hidden="true"><span className="about-word about-precision">PRECISION.</span><span className="about-word about-clarity">CLARITY.</span><span className="about-word about-medical">MEDICAL IMAGING.</span></div>
      </div>
      <style jsx>{`
        .about-cinematic-section { min-height: 220vh; }
        .about-cinematic-stage { --cinematic-progress: 0; --cinematic-expansion: 0; --anatomy-opacity: 1; --anatomy-scale: 1.08; --anatomy-x: 0vw; position: sticky; top: 4rem; height: calc(100svh - 4rem); overflow: hidden; }
        .about-editorial-layer { position: relative; z-index: 20; padding-top: clamp(2rem, 10vh, 7rem); }
        .about-kinetic-layer { position:absolute; inset:0; z-index:30; pointer-events:none; display:grid; place-items:center; }
        .about-word { position:absolute; color:white; font-weight:800; letter-spacing:-.06em; opacity:0; text-align:center; transform:translateY(3rem); }
        .about-precision,.about-clarity { font-size:clamp(4rem,10vw,9rem); }
        .about-medical { font-size:clamp(3rem,7vw,6rem); }
        .about-precision { opacity:clamp(0, calc((var(--cinematic-progress) - .5) * 20), 1); transform:translateY(calc(3rem - (clamp(0, calc((var(--cinematic-progress) - .5) * 20), 1) * 3rem)); }
        .about-clarity { opacity:clamp(0, calc((var(--cinematic-progress) - .58) * 20), 1); transform:translateY(calc(4rem - (clamp(0, calc((var(--cinematic-progress) - .58) * 20), 1) * 4rem)); }
        .about-medical { opacity:clamp(0, calc((var(--cinematic-progress) - .66) * 20), 1); transform:translateY(calc(5rem - (clamp(0, calc((var(--cinematic-progress) - .66) * 20), 1) * 5rem)); }
        @media (max-width:1023px) { .about-cinematic-section { min-height: auto; padding:4rem 0; } .about-cinematic-stage { position:relative; top:auto; height:auto; overflow:visible; } .about-editorial-layer { margin:0; width:auto; padding-top:3rem; } .about-kinetic-layer { display:none; } }
        @media (prefers-reduced-motion:reduce) { .about-cinematic-section { min-height:auto; padding:4rem 0; } .about-cinematic-stage { position:relative; top:auto; height:auto; overflow:visible; } .about-kinetic-layer { display:none; } }
      `}</style>
    </section>
  );
}
