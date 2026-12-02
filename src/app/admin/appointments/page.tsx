import { AdminLayout } from "@/components/admin/AdminLayout";
import { AppointmentManagement } from "@/components/admin/AppointmentManagement";

export default function AdminAppointmentsPage() {
  return <AdminLayout title="Appointments"><AppointmentManagement /></AdminLayout>;
}
