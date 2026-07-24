"use client";

import { useEvents } from "@/hooks/use-events";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { SearchBar } from "@/components/events/search-bar";
import { FilterBar } from "@/components/events/filter-bar";
import { EventGrid } from "@/components/events/event-grid";
import { Badge } from "@/components/ui/badge";
import { AnimatedBackground } from "@/components/layout/animated-background";
import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";

export default function HomePage() {
  const {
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
  } = useEvents();

  const { isBookmarked, toggleBookmark } = useBookmarks();

  return (
    <>
      <AnimatedBackground />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-12 text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Live Event Discovery Platform
          </motion.div>

          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
              Ahmedabad{" "}
            </span>
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">
              Tech & Management
            </span>
            <br />
            <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
              Events
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mx-auto max-w-xl text-sm text-muted-foreground leading-relaxed"
          >
            Discover upcoming technology, startup, and management events across
            Ahmedabad and Gandhinagar. Auto-updated every 30 minutes.
          </motion.p>
        </motion.div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        {/* Filters */}
        <div className="mb-10">
          <FilterBar
            category={category}
            setCategory={setCategory}
            time={time}
            setTime={setTime}
            city={city}
            setCity={setCity}
            pricing={pricing}
            setPricing={setPricing}
            format={format}
            setFormat={setFormat}
          />
        </div>

        {/* Results header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold tracking-tight">Upcoming Events</h2>
            {!loading && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400 }}>
                <Badge variant="secondary" className="rounded-full px-3 text-xs font-bold">
                  <Zap className="mr-1 h-3 w-3 text-amber-500" />
                  {events.length} {events.length === 1 ? "event" : "events"}
                </Badge>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Event Grid */}
        <EventGrid
          events={events}
          loading={loading}
          isBookmarked={isBookmarked}
          onToggleBookmark={toggleBookmark}
        />
      </div>
    </>
  );
}
