"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getPublicProfile } from "@/lib/contentStore";
import { DoctorProfile } from "@/types/content";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [profile, setProfile] = useState<DoctorProfile>(() => getPublicProfile());
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});

  React.useEffect(() => {
    const handleUpdate = () => setProfile(getPublicProfile());
    window.addEventListener("contentStoreUpdated", handleUpdate);
    return () => window.removeEventListener("contentStoreUpdated", handleUpdate);
  }, []);

  const phone = profile.demoContact.phone || "7044249258";
  const email = profile.demoContact.email || "dr.shankh@gmail.com";
  const location = profile.contactLocation;
  const hasPublicCoordinates = location?.isPublic && location.locationType === "professional" && Number.isFinite(location.latitude) && Number.isFinite(location.longitude);
  const mapsUrl = hasPublicCoordinates ? `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}` : "";
  const contactCards = [
    {
      title: "Professional location",
      primary: "Kolkata, West Bengal",
      secondary: "Contact the practice to confirm the current consultation location.",
      href: undefined,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: "Phone inquiries",
      primary: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
      secondary: "For professional and diagnostic imaging inquiries.",
      href: `tel:+91${phone.replace(/\D/g, "")}`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      title: "Email inquiries",
      primary: email,
      secondary: "For general, professional and referral-related communication.",
      href: `mailto:${email}`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Consultation hours",
      primary: "By Appointment",
      secondary: "Please contact the practice to confirm consultation availability.",
      href: undefined,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message or question.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-28 bg-[#fbfbf9] border-t border-slate-200/60 scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <Container>
        <SectionHeading
          id="contact-heading"
          badge="Get In Touch"
          title="Clinical Inquiries &"
          accentWord="Location"
          subtitle="For diagnostic imaging inquiries, professional communication and referral-related correspondence, please use the contact information below."
          align="center"
          className="mb-12 sm:mb-16"
        />

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 sm:mb-16">
          {contactCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-teal-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center mb-4 border border-teal-100">
                  {card.icon}
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {card.title}
                </h3>
                {card.href ? (
                  <a href={card.href} className="text-sm font-bold text-slate-900 leading-snug hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded">
                    {card.primary}
                  </a>
                ) : (
                  <p className="text-sm font-bold text-slate-900 leading-snug">{card.primary}</p>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">
                {card.secondary}
                <span className="sr-only">Not currently published</span>
              </p>
            </div>
          ))}
        </div>

        {/* Form + Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm flex flex-col justify-center">
            <form
                onSubmit={(e) => { e.preventDefault(); validate(); }}
                noValidate
                className="space-y-4"
                aria-label="General Contact Form"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">
                    Send a General Inquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    For general questions regarding diagnostic imaging services, professional communication or consultation arrangements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      Name <span className="text-teal-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={`w-full px-4 py-2.5 bg-slate-50 border ${
                        errors.name ? "border-rose-500" : "border-slate-300"
                      } rounded-xl text-sm text-slate-900 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      Email <span className="text-teal-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={`w-full px-4 py-2.5 bg-slate-50 border ${
                        errors.email ? "border-rose-500" : "border-slate-300"
                      } rounded-xl text-sm text-slate-900 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    Subject / Modality Focus
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. CT Scan Reporting, Ultrasound Inquiry..."
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    Message <span className="text-teal-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Write your general inquiry message..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className={`w-full px-4 py-2.5 bg-slate-50 border ${
                      errors.message ? "border-rose-500" : "border-slate-300"
                    } rounded-xl text-sm text-slate-900 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 space-y-2">
                  <Button type="submit" disabled variant="primary" size="md">
                    Message delivery unavailable
                  </Button>
                  <p className="text-[11px] text-slate-500 italic">
                    Review the fields above for preparation only. This site has no message-delivery service, so nothing can be submitted or sent.
                  </p>
                </div>
              </form>
          </div>

          <div className="lg:col-span-5 min-h-[320px] lg:min-h-[480px] rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden relative">
            {hasPublicCoordinates ? (
              <>
                <iframe
                  title="Approved professional location map"
                  src={`https://www.google.com/maps?q=${location.latitude},${location.longitude}&output=embed`}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 left-4 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-teal-900 shadow-md border border-slate-200 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                >
                  Open in Google Maps ↗
                </a>
              </>
            ) : (
              <div className="flex h-full min-h-[320px] items-center justify-center p-8 text-center">
                <p className="text-sm text-slate-500">Practice location has not yet been confirmed.</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
