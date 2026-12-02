"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { verifiedDoctorFacts } from "@/data/doctorData";
import { navItems } from "@/data/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("/");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close when clicking outside of the menu container
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleButtonRef.current &&
        !toggleButtonRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  // Lightweight IntersectionObserver for active section tracking
  useEffect(() => {
    const sectionIds = ["about", "research", "perspectives", "testimonials", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-xs transition-all duration-200">
      <Container className="flex items-center justify-between h-20">
        {/* Brand / Logo + Doctor Identity matching reference */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-lg py-1"
          aria-label={`${verifiedDoctorFacts.name} - Home`}
        >
          {/* Exact flowing three-stroke teal logo mark from reference */}
          <svg className="w-9 h-9 shrink-0 text-teal-brand" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 24C10 24 14 18 18 12C22 6 26 6 32 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M4 20C10 20 14 14 18 8C22 2 26 2 32 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <path d="M4 28C10 28 14 22 18 16C22 10 26 10 32 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          </svg>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-teal-800 transition-colors leading-tight">
              {verifiedDoctorFacts.name}
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-teal-800 tracking-[0.18em] uppercase">
              Radiologist / Kolkata
            </span>
          </div>
        </Link>

        {/* Central Navigation matching reference (clean horizontal list without pill background) */}
        <nav
          className="hidden lg:flex items-center gap-6 lg:gap-8"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? activeSection === "/"
                : activeSection === item.href;

            const isTestimonials = item.href === "#testimonials";

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                  isTestimonials
                    ? "px-4 py-1.5 rounded-full bg-teal-light text-teal-900 font-semibold shadow-2xs border border-teal-brand/20"
                    : isActive
                    ? "text-teal-900 font-semibold"
                    : "text-slate-700 hover:text-teal-800"
                }`}
                aria-current={isActive || isTestimonials ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Separate Right-Aligned Contact Button & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#042f2e] text-white text-sm font-semibold shadow-sm transition-all hover:bg-[#0f766e] focus-visible:outline-2 focus-visible:outline-teal-brand"
            >
              Contact
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            ref={toggleButtonRef}
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-2.5 min-w-[44px] min-h-[44px] rounded-lg text-slate-700 hover:text-teal-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 cursor-pointer"
            aria-controls="mobile-navigation-drawer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer / Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={menuRef}
          className="lg:hidden fixed inset-x-0 top-20 max-h-[calc(100vh-5rem)] overflow-y-auto bg-teal-900/95 backdrop-blur-md text-white border-b border-teal-800 shadow-xl transition-all duration-200 ease-in-out px-6 py-8"
        >
          <nav className="flex flex-col space-y-4" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-lg font-medium text-teal-50 hover:text-white py-2 border-b border-teal-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center w-full px-6 py-3 rounded-full bg-white text-teal-900 font-semibold shadow hover:bg-teal-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
