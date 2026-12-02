import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroDoctorVisual } from "./HeroDoctorVisual";
import { verifiedDoctorFacts } from "@/data/doctorData";

export function Hero() {
  return (
    <section className="relative pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#fbfbf9] via-[#f7f9f8] to-[#fbfbf9]">
      {/* Decorative ambient background accents */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-10 w-80 h-80 bg-teal-50/60 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Text & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
            {/* Editorial specialty introduction */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                Clinical Excellence in
              </p>
              <p className="text-[28px] sm:text-[32px] md:text-[35px] lg:text-[38px] font-bold tracking-tight text-[#101b32] leading-[1.15]">
                <span className="font-serif italic font-normal text-teal-800">Diagnostic</span>{" "}
                Radiology & Imaging
              </p>
            </div>

            {/* Doctor identity and professional summary */}
            <div className="space-y-3">
              <div className="space-y-0.5">
                <h1 className="text-[28px] sm:text-[32px] md:text-[35px] lg:text-[40px] font-extrabold tracking-tight text-[#101b32] leading-[1.15]">
                  {verifiedDoctorFacts.name}
                </h1>
                <p className="text-base sm:text-lg font-semibold leading-[1.4] text-teal-800">
                  Consultant Radiologist
                </p>
                <p className="text-sm sm:text-[15px] font-medium leading-[1.5] tracking-[0.006em] text-slate-700">
                  MD (NRS Kolkata), MBBS, DLO (ENT)
                </p>
              </div>
              <p className="max-w-2xl text-sm sm:text-[15px] text-slate-600 leading-[1.65]">
                Board-certified radiologist with over 3 years of experience in diagnostic imaging and interventional radiology. Proficient in interpreting a wide range of imaging modalities, including MRI, CT, X-ray, and ultrasound. Committed to delivering accurate diagnoses and collaborating with multidisciplinary teams to enhance patient care. Actively engaged in continuous professional development and research to stay abreast of advancements in radiology.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <Button
                href="/appointment"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto text-center"
              >
                Book an Appointment
              </Button>

              <Button
                href="#about"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-center"
              >
                More About Me
              </Button>
            </div>

            {/* Trust & Location Summary Strip */}
            <div className="pt-6 mt-1 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-900">
                    Location
                  </span>
                  <span className="text-sm text-slate-600">
                    {verifiedDoctorFacts.location}, West Bengal
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-900">
                    Specialty
                  </span>
                  <span className="text-sm text-slate-600">
                    {verifiedDoctorFacts.profession}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Doctor Visual */}
          <div className="lg:col-span-5 relative flex justify-center mt-6 lg:mt-0">
            <div className="w-full max-w-sm sm:max-w-md">
              <HeroDoctorVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
