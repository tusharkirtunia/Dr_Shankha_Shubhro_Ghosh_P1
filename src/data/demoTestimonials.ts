import { TestimonialItem } from "@/types/content";

const fixtures = [
  ["Mira Sen", "Kolkata", "The imaging procedure was explained clearly, with helpful instructions before the appointment."],
  ["Arun Das", "Durgapur", "Courteous communication made the diagnostic visit feel calm and well organised."],
  ["Nila Roy", "Siliguri", "The staff paid careful attention and answered questions in a patient-friendly way."],
  ["Rohan Ghosh", "Howrah", "The report was communicated promptly and the process was straightforward."],
  ["Tara Bose", "Asansol", "Professional coordination and clear directions made the appointment easy to manage."],
  ["Ishaan Paul", "Kolkata", "The explanations were detailed without being difficult to follow."],
  ["Rina Dey", "Durgapur", "The team provided useful guidance before imaging and communicated respectfully."],
  ["Kabir Sen", "Siliguri", "The appointment felt organised, with clear communication about the report."],
  ["Maya Roy", "Kolkata", "Questions were handled thoughtfully and the overall interaction was courteous."],
  ["Dev Bose", "Howrah", "Attentive staff and a smooth process made the diagnostic experience comfortable."],
  ["Anika Das", "Asansol", "Instructions were clear, communication was helpful, and the visit ran smoothly."],
] as const;

export const demoTestimonials: TestimonialItem[] = fixtures.map(([name, location, text], index) => ({
  id: `demo-testimonial-${index + 1}`,
  name,
  attribution: name,
  location,
  text,
  rating: 5,
  displayOrder: index + 1,
  source: "manual",
  consentConfirmed: false,
  status: "draft",
  isDemo: true,
}));
