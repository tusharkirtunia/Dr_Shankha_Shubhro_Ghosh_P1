"use client";

import React from "react";
import Image from "next/image";

interface AboutDoctorVisualProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  reducedMotion: boolean;
}

export function AboutDoctorVisual({ reducedMotion }: AboutDoctorVisualProps) {
  return (
    <div className={`about-visual absolute inset-y-0 left-0 z-10 w-[46%] ${reducedMotion ? "about-static" : ""}`} aria-label="Anatomical illustration of the head, brain, cervical spine, neck, shoulders and upper torso">
      <div className="about-atmosphere pointer-events-none absolute inset-[-16%]" aria-hidden="true"><div className="about-atmosphere-broad absolute inset-[4%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.34)_0%,rgba(15,118,110,0.20)_42%,rgba(240,253,250,0)_76%)] blur-2xl" /><div className="about-atmosphere-organic absolute left-1/2 top-[12%] h-[78%] w-[102%] -translate-x-1/2 rotate-[-8deg] rounded-[48%] bg-teal-700/20 blur-3xl" /><div className="about-atmosphere-glow absolute left-[30%] top-[6%] h-[42%] w-[58%] rounded-full bg-[radial-gradient(circle,rgba(153,246,228,0.42),rgba(240,253,250,0)_72%)] blur-2xl" /><div className="about-atmosphere-depth absolute bottom-[8%] left-[12%] h-[32%] w-[76%] rounded-[50%] bg-teal-800/10 blur-3xl" /></div>
      <div className="about-anatomy-layer absolute inset-0 flex items-center justify-center"><Image src="/image/body-image.png" alt="Detailed anatomical illustration of the human head, brain, skull, cervical spine, nerves, shoulders and upper torso" width={1024} height={1536} sizes="(max-width: 1023px) 85vw, 45vw" className="h-[94%] w-full object-contain" /></div>
      <style jsx>{`
        .about-anatomy-layer { opacity:var(--anatomy-opacity); transform-origin:center; transform:scale(var(--anatomy-scale)); will-change:transform,opacity; backface-visibility:hidden; }
        .about-visual { width:calc(46% + (var(--cinematic-expansion) * 54%)); }
        .about-atmosphere { opacity:calc(.35 + ((1 - var(--cinematic-expansion)) * .65)); transform:scale(calc(1 + (var(--cinematic-expansion) * .8))); transform-origin:left center; }
        .about-word { text-shadow:0 2px 24px rgba(15,23,42,.24); }
        @media (max-width:1023px) { .about-visual { position:relative; inset:auto; width:100%; height:58vh; } .about-anatomy-layer { opacity:1; transform:scale(1.04); } .about-atmosphere { transform:none; } }
        @media (prefers-reduced-motion:reduce) { .about-anatomy-layer,.about-atmosphere { transform:none; } .about-anatomy-layer { opacity:1; } .about-visual { width:46%; } }
      `}</style>
    </div>
  );
}
