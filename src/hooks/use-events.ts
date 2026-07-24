"use client";

import { useState, useEffect, useCallback } from "react";
import type { Event, TimeFilter, CityFilter, PricingFilter, FormatFilter } from "@/types";
import { getEvents } from "@/lib/supabase";
import { supabase } from "@/lib/supabase";

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>("all");
  const [time, setTime] = useState<TimeFilter>("all");
  const [city, setCity] = useState<CityFilter>("all");
  const [pricing, setPricing] = useState<PricingFilter>("all");
  const [format, setFormat] = useState<FormatFilter>("all");
  const [search, setSearch] = useState("");

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    const data = await getEvents({
      category: category === "all" ? undefined : category,
      city: city === "all" ? undefined : city,
      pricing: pricing === "all" ? undefined : pricing,
      format: format === "all" ? undefined : format,
      time: time === "all" ? undefined : time,
      search: search || undefined,
    });
    setEvents(data);
    setLoading(false);
  }, [category, time, city, pricing, format, search]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    const channel = supabase
      .channel("events-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "events" }, () => {
        fetchEvents();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchEvents]);

  return {
    events,
    loading,
    category,
    setCategory,
    time,
    setTime,
    city,
    setCity,
    pricing,
    setPricing,
    format,
    setFormat,
    search,
    setSearch,
    refetch: fetchEvents,
  };
}
