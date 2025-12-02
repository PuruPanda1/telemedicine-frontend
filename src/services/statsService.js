const DEFAULT_WEEKLY = [
  { day: "Mon", appointments: 6 },
  { day: "Tue", appointments: 9 },
  { day: "Wed", appointments: 7 },
  { day: "Thu", appointments: 10 },
  { day: "Fri", appointments: 5 },
  { day: "Sat", appointments: 4 },
  { day: "Sun", appointments: 3 },
];

export async function getWeeklyAppointments() {
  // Try to fetch from backend; if unavailable, return default mock data
  try {
    const res = await fetch("/api/stats/weekly");
    if (!res.ok) throw new Error("network");
    const json = await res.json();
    // Expecting array of { day, appointments }
    if (Array.isArray(json)) return json;
  } catch (err) {
    // ignore and fall back to defaults
  }
  return DEFAULT_WEEKLY;
}

export default { getWeeklyAppointments };
