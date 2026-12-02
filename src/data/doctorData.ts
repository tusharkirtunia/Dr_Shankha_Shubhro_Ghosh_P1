import { VerifiedDoctorFacts, DoctorProfile } from "@/types/content";

/**
 * PROJECT FACTS CONSTRAINT:
 * The only verified real client facts are:
 * - Name: Dr. Shankha Shubhro Ghosh
 * - Profession: Radiologist
 * - Location: Kolkata
 *
 * Everything else below is demonstrative/placeholder content
 * intended for prototype visual structure and layout fidelity.
 */

export const verifiedDoctorFacts: VerifiedDoctorFacts = {
  name: "Dr. Shankhashubhra Ghosh",
  profession: "Radiologist",
  location: "Kolkata",
};

export const doctorProfile: DoctorProfile = {
  ...verifiedDoctorFacts,
  tagline: "Dedicated to Excellence in Diagnostic Radiology",
  shortBio:
    "Radiologist with 3+ years experience in diagnostic and interventional radiology, focused on precise scan interpretation and multidisciplinary patient care.",
  aboutQuote:
    "Accurate diagnostic imaging is the foundation of timely and effective medical treatment, guiding clinical decisions with clarity and precision.",
  demoServices: [],
  demoArticles: [],
  demoTeam: [],
  demoTestimonials: Array.from([
    ["Clear", "Kolkata"], ["Thoughtful", "Durgapur"], ["Comfortable", "Siliguri"], ["Timely", "Kolkata"], ["Organised", "Howrah"], ["Helpful", "Durgapur"], ["Patient-friendly", "Kolkata"], ["Smooth", "Asansol"], ["Responsive", "Siliguri"], ["Respectful", "Kolkata"], ["Attentive", "Durgapur"],
  ], ([word, location], index) => ({ id: `demo-testimonial-${index + 1}`, author: `Demo Reviewer ${index + 1}`, location, role: "Demonstration content", rating: 5, content: `${word} explanations and courteous communication made the diagnostic appointment feel well organised.` })), 
  demoFeatures: [],
  demoTimeline: [],
  demoFAQs: [],
  demoContact: { phone: "7044249258", email: "dr.shankh@gmail.com", address: "" },
  contactLocation: {
    addressLine: "CD/12/4",
    locality: "VK Nagar, MAMC",
    city: "Durgapur",
    state: "West Bengal",
    postalCode: "713210",
    country: "India",
    locationType: "residential",
    isPublic: false,
  },
  research: [
    {
      id: "res-01",
      title: "Ultrasonography and Computed Tomography Comparison in Assessing Thyroid Cartilage Invasion in Laryngeal Cancer in a Tertiary Care Hospital",
      authors: ["Dr. Shankhashubhra Ghosh"],
      journal: "International Journal of Scientific Research (IJSR)",
      date: "February 2021",
      abstract: "A study of 30 consecutive patients undergoing US and CT to stage laryngeal cancer. CT achieved 86.2% sensitivity, USG 62.1%.",
      researchArea: "Diagnostic Imaging (Thyroid/Laryngeal)",
      doi: "10.36106/ijsr..",
      externalUrl: "",
      pdfUrl: "",
      status: "pending",
    },
  ],
  perspectives: [],
  domainNews: [],
  testimonials: [],
  mediaAssets: [],
};
