"use client";

import { motion } from "framer-motion";
import { EventCard } from "./event-card";
import { EventCardSkeleton } from "./event-card-skeleton";
import type { Event } from "@/types";

interface EventGridProps {
  events: Event[];
  loading: boolean;
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

export function EventGrid({ events, loading, isBookmarked, onToggleBookmark }: EventGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5"
        >
          <svg className="h-10 w-10 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
        </motion.div>
        <h3 className="mb-2 text-xl font-bold">No events found</h3>
        <p className="max-w-sm text-sm text-muted-foreground">Try adjusting your filters or search terms to discover more events</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <EventCard
          key={event.id}
          event={event}
          isBookmarked={isBookmarked(event.id)}
          onToggleBookmark={() => onToggleBookmark(event.id)}
          index={index}
        />
      ))}
    </div>
  );
}
