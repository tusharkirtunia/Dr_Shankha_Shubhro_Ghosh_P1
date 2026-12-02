"use client";

export type AppointmentStatus = "pending" | "confirmed" | "cancelled" | "completed" | "rejected";
export type ScheduleStatus = "available" | "limited" | "closed";

export interface ManagedSchedule {
  id: string;
  day: string;
  location: string;
  time: string;
  capacity: number;
  status: ScheduleStatus;
  published: boolean;
  closureReason?: string;
}

export interface AppointmentRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  scheduleId: string;
  notes: string;
  status: AppointmentStatus;
  createdAt: string;
}

const SCHEDULE_KEY = "dr_ghosh_appointment_schedule_v1";
const REQUEST_KEY = "dr_ghosh_appointment_requests_v1";
const UPDATE_EVENT = "appointmentStoreUpdated";

const initialSchedule: ManagedSchedule[] = [
  { id: "mon", day: "Monday", location: "Demonstration chamber A", time: "To be confirmed", capacity: 0, status: "available", published: true },
  { id: "tue", day: "Tuesday", location: "Demonstration chamber B", time: "To be confirmed", capacity: 0, status: "available", published: true },
  { id: "wed", day: "Wednesday", location: "Demonstration chamber A", time: "To be confirmed", capacity: 0, status: "available", published: true },
  { id: "thu", day: "Thursday", location: "Demonstration chamber C", time: "To be confirmed", capacity: 0, status: "available", published: true },
  { id: "fri", day: "Friday", location: "Demonstration chamber B", time: "To be confirmed", capacity: 0, status: "available", published: true },
  { id: "sat", day: "Saturday", location: "Demonstration chamber C", time: "To be confirmed", capacity: 0, status: "available", published: true },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function getSchedules(): ManagedSchedule[] { return read(SCHEDULE_KEY, initialSchedule); }
export function getPublishedSchedules(): ManagedSchedule[] { return getSchedules().filter((item) => item.published); }
export function saveSchedules(items: ManagedSchedule[]) { write(SCHEDULE_KEY, items); }
export function resetSchedules() { write(SCHEDULE_KEY, initialSchedule); }
export function getAppointmentRequests(): AppointmentRequest[] { return read(REQUEST_KEY, []); }
export function saveAppointmentRequest(request: AppointmentRequest) { write(REQUEST_KEY, [request, ...getAppointmentRequests()]); }
export function updateAppointmentStatus(id: string, status: AppointmentStatus) { write(REQUEST_KEY, getAppointmentRequests().map((item) => item.id === id ? { ...item, status } : item)); }
export function getScheduleById(id: string) { return getSchedules().find((item) => item.id === id); }
export { UPDATE_EVENT };
