import { createClient } from "@supabase/supabase-js";
import type { Event, ScrapingLog } from "@/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getEvents(filters?: {
  category?: string;
  city?: string;
  pricing?: string;
  format?: string;
  time?: string;
  search?: string;
}): Promise<Event[]> {
  const now = new Date().toISOString();
  const thirtyDaysLater = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  let query = supabase
    .from("events")
    .select("*")
    .eq("is_approved", true)
    .gte("date", now.split("T")[0])
    .lte("date", thirtyDaysLater.split("T")[0])
    .order("date", { ascending: true });

  if (filters?.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }
  if (filters?.city && filters.city !== "all") {
    query = query.eq("city", filters.city);
  }
  if (filters?.pricing && filters.pricing !== "all") {
    query = query.eq("pricing", filters.pricing);
  }
  if (filters?.format === "online") {
    query = query.eq("is_online", true);
  } else if (filters?.format === "offline") {
    query = query.eq("is_online", false);
  }

  if (filters?.time === "today") {
    const today = new Date().toISOString().split("T")[0];
    query = query.eq("date", today);
  } else if (filters?.time === "tomorrow") {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    query = query.eq("date", tomorrow);
  } else if (filters?.time === "this-week") {
    const weekLater = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
    query = query.lte("date", weekLater);
  }

  if (filters?.search) {
    const term = filters.search.toLowerCase();
    query = query.or(`title.ilike.%${term}%,organizer.ilike.%${term}%,description.ilike.%${term}%,venue.ilike.%${term}%`);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Error fetching events:", error);
    return [];
  }
  return (data || []) as Event[];
}

export async function getEventById(id: string): Promise<Event | null> {
  const { data, error } = await supabase.from("events").select("*").eq("id", id).single();
  if (error) return null;
  return data as Event;
}

export async function getScrapingLogs(): Promise<ScrapingLog[]> {
  const { data, error } = await supabase
    .from("scraping_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) return [];
  return (data || []) as ScrapingLog[];
}

export async function approveEvent(id: string): Promise<boolean> {
  const { error } = await supabase.from("events").update({ is_approved: true }).eq("id", id);
  return !error;
}

export async function deleteEvent(id: string): Promise<boolean> {
  const { error } = await supabase.from("events").delete().eq("id", id);
  return !error;
}

export async function updateEvent(id: string, updates: Partial<Event>): Promise<boolean> {
  const { error } = await supabase.from("events").update(updates).eq("id", id);
  return !error;
}

export async function getAdminStats() {
  const now = new Date().toISOString();
  const thirtyDaysLater = new Date(Date.now() + 30 * 86400000).toISOString();
  const weekLater = new Date(Date.now() + 7 * 86400000).toISOString();

  const [total, upcoming, thisWeek, free, paid, ahm, gan] = await Promise.all([
    supabase.from("events").select("*", { count: "exact", head: true }),
    supabase.from("events").select("*", { count: "exact", head: true }).gte("date", now.split("T")[0]).lte("date", thirtyDaysLater.split("T")[0]),
    supabase.from("events").select("*", { count: "exact", head: true }).gte("date", now.split("T")[0]).lte("date", weekLater.split("T")[0]),
    supabase.from("events").select("*", { count: "exact", head: true }).eq("pricing", "free"),
    supabase.from("events").select("*", { count: "exact", head: true }).eq("pricing", "paid"),
    supabase.from("events").select("*", { count: "exact", head: true }).eq("city", "Ahmedabad"),
    supabase.from("events").select("*", { count: "exact", head: true }).eq("city", "Gandhinagar"),
  ]);

  const { count: orgCount } = await supabase.from("events").select("organizer", { count: "exact", head: true });

  return {
    total_events: total.count || 0,
    upcoming_events: upcoming.count || 0,
    events_this_week: thisWeek.count || 0,
    free_events: free.count || 0,
    paid_events: paid.count || 0,
    ahmedabad_events: ahm.count || 0,
    gandhinagar_events: gan.count || 0,
    total_organizers: orgCount || 0,
  };
}
