export interface Event {
  id: string;
  title: string;
  organizer: string;
  description: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  maps_link: string;
  registration_link: string;
  official_website: string;
  poster_image: string;
  pricing: "free" | "paid";
  tags: string[];
  city: "Ahmedabad" | "Gandhinagar";
  is_online: boolean;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export type EventCategory =
  | "AI"
  | "Web Development"
  | "Cyber Security"
  | "Cloud"
  | "Management"
  | "Startup"
  | "Networking"
  | "Workshop"
  | "Hackathon"
  | "Seminar"
  | "Innovation"
  | "Entrepreneurship"
  | "Software Engineering"
  | "Student"
  | "Other";

export type TimeFilter = "all" | "today" | "tomorrow" | "this-week" | "next-30-days";

export type CityFilter = "all" | "Ahmedabad" | "Gandhinagar";

export type PricingFilter = "all" | "free" | "paid";

export type FormatFilter = "all" | "offline" | "online";

export interface ScrapingLog {
  id: string;
  source: string;
  status: "success" | "error" | "partial";
  events_found: number;
  events_added: number;
  events_updated: number;
  events_removed: number;
  error_message: string | null;
  created_at: string;
}

export interface AdminStats {
  total_events: number;
  upcoming_events: number;
  total_organizers: number;
  events_this_week: number;
  free_events: number;
  paid_events: number;
  ahmedabad_events: number;
  gandhinagar_events: number;
}
