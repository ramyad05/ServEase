// MOCK DATA ONLY: replaced by API data when the backend is connected.
export const bookings = [
  { id: "BK-1042", service: "Electrical wiring check", provider: "Ravi Electricals", startsAt: "2026-12-02T10:00:00", status: "confirmed" },
  { id: "BK-1047", service: "Deep home cleaning", provider: "SparkClean Services", startsAt: "2026-12-04T14:30:00", status: "pending" },
  { id: "BK-1051", service: "Laptop repair", provider: "TechFix Hub", startsAt: "2026-12-06T11:00:00", status: "confirmed" },
  { id: "BK-1021", service: "Plumbing repair", provider: "AquaFix Plumbers", startsAt: "2026-11-12T09:30:00", status: "completed" },
  { id: "BK-1025", service: "Home tutoring (Maths)", provider: "BrightPath Tutors", startsAt: "2026-11-15T17:00:00", status: "completed" },
  { id: "BK-1033", service: "Vehicle servicing", provider: "AutoCare Garage", startsAt: "2026-11-20T10:30:00", status: "completed" },
  { id: "BK-1029", service: "Salon at home", provider: "Glow Beauty Studio", startsAt: "2026-11-18T16:00:00", status: "cancelled" },
  { id: "BK-1036", service: "Mobile screen repair", provider: "TechFix Hub", startsAt: "2026-11-22T13:00:00", status: "cancelled" },
];

const UPCOMING = ["confirmed", "pending"];

export function getUpcomingBookings(list) {
  return list
    .filter((b) => UPCOMING.includes(b.status))
    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
}

export function getBookingStats(list) {
  return {
    total: list.length,
    upcoming: list.filter((b) => UPCOMING.includes(b.status)).length,
    completed: list.filter((b) => b.status === "completed").length,
    cancelled: list.filter((b) => b.status === "cancelled").length,
  };
}