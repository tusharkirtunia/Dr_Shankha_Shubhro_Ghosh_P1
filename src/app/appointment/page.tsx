import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AppointmentExperience } from "@/components/appointment/AppointmentExperience";

export const metadata = {
  title: "Appointments | Dr. Shankha Shubhro Ghosh",
  description: "Request an appointment with Dr. Shankha Shubhro Ghosh.",
};

export default function AppointmentPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1" aria-labelledby="appointment-page-title">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#fbfbf9] via-[#f7f9f8] to-teal-50/60 py-16 sm:py-24">
          <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" aria-hidden="true" />
          <div className="mx-auto grid w-full max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] lg:px-8">
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800">Appointment request</p>
              <h1 id="appointment-page-title" className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Let’s arrange your visit.</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">Choose a preferred consultation routine and share a few details to begin an appointment request.</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-teal-900/10 bg-[#042f2e] p-6 text-white shadow-[0_20px_45px_-28px_rgba(4,47,46,0.8)] sm:p-8">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-teal-200/20" aria-hidden="true" />
              <div className="absolute -bottom-16 -left-8 h-36 w-36 rounded-full border border-teal-200/10" aria-hidden="true" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/15 text-teal-200" aria-hidden="true">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M7 3v3M17 3v3M3 9h18M7 13h3M7 17h3M14 13h3" /></svg>
                </div>
                <div className="text-sm leading-6 text-teal-50"><span className="font-semibold text-white">A calm, simple starting point</span><br />Review the demonstration routine first, then continue to the request form below.</div>
              </div>
            </div>
          </div>
        </section>
        <AppointmentExperience />
      </main>
      <Footer />
    </div>
  );
}
