"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, Share2, Copy, MapPin, Clock, Calendar, ExternalLink, Download, Users, Sparkles } from "lucide-react";
import { shareEvent, copyRegistrationLink, getMapsUrl, getTimeUntil, downloadICS } from "@/lib/calendar";
import { getOrganizerLogo, CATEGORY_GRADIENTS } from "@/lib/constants";
import type { Event } from "@/types";
import { useState } from "react";

interface EventCardProps {
  event: Event;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  index: number;
}

export function EventCard({ event, isBookmarked, onToggleBookmark, index }: EventCardProps) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const gradient = CATEGORY_GRADIENTS[event.category] || CATEGORY_GRADIENTS["Other"];

  const handleCopy = () => {
    copyRegistrationLink(event);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/60 backdrop-blur-xl shadow-lg shadow-black/5 transition-all duration-300 group-hover:border-border/80 group-hover:shadow-2xl group-hover:shadow-primary/10">
        {/* Gradient top bar */}
        <div className={cn("h-1 w-full bg-gradient-to-r", gradient)} />

        {/* Poster / Logo section */}
        <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
          {event.poster_image ? (
            <img
              src={event.poster_image}
              alt={event.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex flex-col items-center gap-3">
              <motion.img
                src={getOrganizerLogo(event.organizer)}
                alt={event.organizer}
                className="h-16 w-16 rounded-2xl object-contain shadow-lg ring-2 ring-border/20 bg-white/80 p-2"
                onError={() => setImgError(true)}
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              {!imgError && (
                <span className="text-xs font-medium text-muted-foreground/70">{event.organizer}</span>
              )}
              {imgError && (
                <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", gradient)}>
                  <Sparkles className="h-7 w-7" />
                </div>
              )}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

          {/* Floating badges */}
          <div className="absolute left-3 top-3 flex gap-1.5">
            <Badge className={cn("text-[10px] font-semibold border-0 text-white bg-gradient-to-r shadow-md", gradient)}>
              {event.category}
            </Badge>
          </div>

          <div className="absolute right-3 top-3 flex gap-1">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={onToggleBookmark}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-colors",
                isBookmarked ? "bg-amber-500/90 text-white" : "bg-background/60 text-foreground hover:bg-background/80"
              )}
            >
              <Bookmark className={cn("h-3.5 w-3.5", isBookmarked && "fill-current")} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => shareEvent(event)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-foreground backdrop-blur-md transition-colors hover:bg-background/80"
            >
              <Share2 className="h-3.5 w-3.5" />
            </motion.button>
          </div>

          {/* Pricing badge */}
          <div className="absolute bottom-3 right-3">
            <Badge
              variant="secondary"
              className={cn(
                "text-[10px] font-bold border-0 backdrop-blur-md",
                event.pricing === "free"
                  ? "bg-emerald-500/90 text-white"
                  : "bg-amber-500/90 text-white"
              )}
            >
              {event.pricing === "free" ? "FREE" : "PAID"}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="mb-2 line-clamp-2 text-[15px] font-bold leading-snug tracking-tight group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
            {event.description}
          </p>

          {/* Info rows */}
          <div className="mb-4 space-y-2 text-[13px] text-muted-foreground">
            <div className="flex items-center gap-2.5">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <Users className="h-3 w-3 text-primary" />
              </div>
              <span className="truncate font-medium">{event.organizer}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <Calendar className="h-3 w-3 text-primary" />
              </div>
              <span>
                {new Date(event.date).toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
                {event.time && <span className="ml-1 text-muted-foreground/70">at {event.time}</span>}
              </span>
            </div>
            {event.venue && (
              <a
                href={getMapsUrl(event.venue)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <MapPin className="h-3 w-3 text-primary" />
                </div>
                <span className="truncate">{event.venue}</span>
                <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-40" />
              </a>
            )}
          </div>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1">
              {event.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
              {event.tags.length > 3 && (
                <span className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  +{event.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Bottom bar */}
          <div className="flex items-center justify-between border-t border-border/30 pt-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span className="font-medium">{getTimeUntil(event.date + (event.time ? "T" + event.time : ""))}</span>
              <span className="text-muted-foreground/50">left</span>
            </div>
            <div className="flex gap-1">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => downloadICS(event)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                title="Add to Calendar"
              >
                <Download className="h-3.5 w-3.5" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={handleCopy}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                title={copied ? "Copied!" : "Copy Link"}
              >
                <Copy className="h-3.5 w-3.5" />
              </motion.button>
              {event.registration_link && (
                <motion.a
                  whileTap={{ scale: 0.95 }}
                  href={event.registration_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg bg-gradient-to-r px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition-shadow hover:shadow-lg",
                    gradient
                  )}
                >
                  Register
                </motion.a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
