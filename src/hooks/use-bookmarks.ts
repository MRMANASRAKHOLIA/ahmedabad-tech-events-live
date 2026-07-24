"use client";

import { useState, useEffect, useCallback } from "react";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("ahmedabad-events-bookmarks");
    if (stored) setBookmarks(JSON.parse(stored));
  }, []);

  const toggleBookmark = useCallback((eventId: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      localStorage.setItem("ahmedabad-events-bookmarks", JSON.stringify(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback((eventId: string) => bookmarks.includes(eventId), [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
}
