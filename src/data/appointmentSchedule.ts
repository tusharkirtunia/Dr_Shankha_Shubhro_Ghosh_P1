export interface AppointmentScheduleItem {
  id: string;
  day: string;
  location: string;
  time: string;
  availability: string;
  capacity: string;
}

/** Demonstration-only content pending confirmation of the doctor's chamber routine. */
export const appointmentSchedule: AppointmentScheduleItem[] = [
  { id: "mon", day: "Monday", location: "Demonstration chamber A", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
  { id: "tue", day: "Tuesday", location: "Demonstration chamber B", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
  { id: "wed", day: "Wednesday", location: "Demonstration chamber A", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
  { id: "thu", day: "Thursday", location: "Demonstration chamber C", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
  { id: "fri", day: "Friday", location: "Demonstration chamber B", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
  { id: "sat", day: "Saturday", location: "Demonstration chamber C", time: "To be confirmed", availability: "Demo availability", capacity: "Demo capacity" },
];
