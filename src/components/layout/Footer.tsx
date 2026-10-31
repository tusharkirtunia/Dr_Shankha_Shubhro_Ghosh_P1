"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getPublicProfile } from "@/lib/contentStore";
import { DoctorProfile } from "@/types/content";
import { navItems } from "@/data/navigation";

export function Footer() {
  const [profile, setProfile] = useState<DoctorProfile>(() => getPublicProfile());

  useEffect(() => {
    const handleUpdate = () => {
      setProfile(getPublicProfile());
    };
    window.addEventListener("contentStoreUpdated", handleUpdate);
    return () => window.removeEventListener("contentStoreUpdated", handleUpdate);
  }, []);

  const name = profile?.name || "Dr. Shankha Shubhro Ghosh";
  const profession = profile?.profession || "Radiologist";
  const location = profile?.location || "Kolkata";
  const shortBio = profile?.shortBio || "Professional details are subject to confirmation.";

  return (
    <footer className="bg-[#091522] text-slate-300 border-t border-slate-800">
      {/* Newsletter / Query strip (Demo Only) */}
      <div className="border-b border-slate-800/80 py-12">
        <Container>
          <div className="bg-[#112235] rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                Newsletter & Updates (Demo)
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Stay Updated with Diagnostic Radiology Insights
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                Subscribe to receive clinical updates and medical imaging articles (Demo Placeholder).
              </p>
            </div>

            <p className="w-full lg:w-auto max-w-md rounded-xl border border-slate-700 bg-[#091522] px-4 py-3 text-sm text-slate-300">
              Newsletter delivery is not currently available. No email address is collected or stored.
            </p>
          </div>
        </Container>
      </div>

      {/* Main Footer Links */}
      <div className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Identity column */}
            <div className="space-y-4">
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight">
                  {name}
                </span>
                <span className="text-sm font-medium text-teal-400">
                  {profession} • {location}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {shortBio}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Public information
              </h4>
              <p className="text-sm leading-relaxed text-slate-400">
                Professional details and service information remain subject to confirmation.
              </p>
            </div>

            {/* Contact Placeholder */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Public location & inquiries
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 font-semibold">City:</span>
                  <span>{location}</span>
                </li>
                <li>Public practice address, phone, and email are not currently published.</li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Copyright & Legal disclaimer */}
      <div className="border-t border-slate-800/80 py-6 text-xs text-slate-500">
        <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {name}. All rights reserved. Prototype preview.
          </p>
          <p className="text-slate-400">
            Professional details are subject to confirmation.
          </p>
        </Container>
      </div>
    </footer>
  );
}
