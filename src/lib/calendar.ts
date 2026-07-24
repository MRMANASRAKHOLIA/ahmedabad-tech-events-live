import type { Event } from "@/types";

export function generateGoogleCalendarUrl(event: Event): string {
  const startDate = formatDateForCalendar(event.date, event.time);
  const endDate = addHoursToTime(startDate, 2);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${startDate}/${endDate}`,
    details: `${event.description}\n\nOrganizer: ${event.organizer}\nVenue: ${event.venue}\n\nRegistration: ${event.registration_link}`,
    location: event.venue,
    sf: "true",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateICSContent(event: Event): string {
  const startDate = formatDateForCalendar(event.date, event.time);
  const endDate = addHoursToTime(startDate, 2);
  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Ahmedabad Events//EN
BEGIN:VEVENT
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description.replace(/\n/g, "\\n")}\\n\\nOrganizer: ${event.organizer}\\nRegistration: ${event.registration_link}
LOCATION:${event.venue}
URL:${event.registration_link || event.official_website}
END:VEVENT
END:VCALENDAR`;
}

export function downloadICS(event: Event) {
  const content = generateICSContent(event);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function shareEvent(event: Event) {
  if (navigator.share) {
    navigator.share({
      title: event.title,
      text: `Check out: ${event.title} by ${event.organizer} on ${event.date}`,
      url: window.location.href,
    });
  } else {
    navigator.clipboard.writeText(`${event.title} - ${event.registration_link || window.location.href}`);
  }
}

export function copyRegistrationLink(event: Event) {
  const link = event.registration_link || event.official_website || window.location.href;
  navigator.clipboard.writeText(link);
}

export function getMapsUrl(venue: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue + ", Ahmedabad")}`;
}

function formatDateForCalendar(date: string, time: string): string {
  const d = new Date(date);
  if (time) {
    const [h, m] = time.split(":").map(Number);
    d.setHours(h || 0, m || 0);
  }
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function addHoursToTime(dateStr: string, hours: number): string {
  const d = new Date(dateStr);
  d.setHours(d.getHours() + hours);
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function getTimeUntil(dateStr: string): string {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = target.getTime() - now.getTime();
  if (diff < 0) return "Past";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h`;
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${mins}m`;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "AI": "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    "Web Development": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    "Cyber Security": "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    "Cloud": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    "Management": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    "Startup": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    "Networking": "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
    "Workshop": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    "Hackathon": "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/20",
    "Seminar": "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    "Innovation": "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    "Entrepreneurship": "bg-lime-500/10 text-lime-600 dark:text-lime-400 border-lime-500/20",
    "Software Engineering": "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    "Student": "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    "Other": "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20",
  };
  return colors[category] || colors["Other"];
}
