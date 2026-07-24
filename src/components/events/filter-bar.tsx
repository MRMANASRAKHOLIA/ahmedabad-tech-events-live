"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { TimeFilter, CityFilter, PricingFilter, FormatFilter } from "@/types";

const categories: { label: string; value: string; emoji: string }[] = [
  { label: "All", value: "all", emoji: "🔥" },
  { label: "AI", value: "AI", emoji: "🧠" },
  { label: "Web Dev", value: "Web Development", emoji: "💻" },
  { label: "Cyber Security", value: "Cyber Security", emoji: "🛡️" },
  { label: "Cloud", value: "Cloud", emoji: "☁️" },
  { label: "Management", value: "Management", emoji: "📊" },
  { label: "Startup", value: "Startup", emoji: "🚀" },
  { label: "Networking", value: "Networking", emoji: "🤝" },
  { label: "Workshop", value: "Workshop", emoji: "🔧" },
  { label: "Hackathon", value: "Hackathon", emoji: "⚡" },
  { label: "Seminar", value: "Seminar", emoji: "🎤" },
  { label: "Innovation", value: "Innovation", emoji: "💡" },
  { label: "Entrepreneurship", value: "Entrepreneurship", emoji: "📈" },
  { label: "Software Eng", value: "Software Engineering", emoji: "⚙️" },
  { label: "Student", value: "Student", emoji: "🎓" },
];

const timeFilters: { label: string; value: TimeFilter }[] = [
  { label: "All Time", value: "all" },
  { label: "Today", value: "today" },
  { label: "Tomorrow", value: "tomorrow" },
  { label: "This Week", value: "this-week" },
  { label: "Next 30 Days", value: "next-30-days" },
];

const cityFilters: { label: string; value: CityFilter }[] = [
  { label: "Both Cities", value: "all" },
  { label: "Ahmedabad", value: "Ahmedabad" },
  { label: "Gandhinagar", value: "Gandhinagar" },
];

const pricingFilters: { label: string; value: PricingFilter }[] = [
  { label: "All", value: "all" },
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];

const formatFilters: { label: string; value: FormatFilter }[] = [
  { label: "All", value: "all" },
  { label: "Offline", value: "offline" },
  { label: "Online", value: "online" },
];

interface FilterBarProps {
  category: string;
  setCategory: (v: string) => void;
  time: TimeFilter;
  setTime: (v: TimeFilter) => void;
  city: CityFilter;
  setCity: (v: CityFilter) => void;
  pricing: PricingFilter;
  setPricing: (v: PricingFilter) => void;
  format: FormatFilter;
  setFormat: (v: FormatFilter) => void;
}

export function FilterBar({ category, setCategory, time, setTime, city, setCity, pricing, setPricing, format, setFormat }: FilterBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="space-y-4"
    >
      <ScrollArea className="w-full">
        <div className="flex gap-2 pb-2">
          {categories.map((cat, i) => (
            <motion.div key={cat.value} whileTap={{ scale: 0.93 }}>
              <Button
                variant={category === cat.value ? "default" : "outline"}
                size="sm"
                className={cn(
                  "shrink-0 rounded-full text-xs font-semibold transition-all duration-200",
                  category === cat.value
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-card/60 backdrop-blur-sm hover:bg-card border-border/40"
                )}
                onClick={() => setCategory(cat.value)}
              >
                <span className="mr-1">{cat.emoji}</span>
                {cat.label}
              </Button>
            </motion.div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-0.5 rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm p-1">
          {timeFilters.map((tf) => (
            <Button
              key={tf.value}
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 rounded-lg px-3 text-xs font-medium transition-all",
                time === tf.value && "bg-primary/10 text-primary font-semibold"
              )}
              onClick={() => setTime(tf.value)}
            >
              {tf.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-0.5 rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm p-1">
          {cityFilters.map((cf) => (
            <Button
              key={cf.value}
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 rounded-lg px-3 text-xs font-medium transition-all",
                city === cf.value && "bg-primary/10 text-primary font-semibold"
              )}
              onClick={() => setCity(cf.value)}
            >
              {cf.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-0.5 rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm p-1">
          {pricingFilters.map((pf) => (
            <Button
              key={pf.value}
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 rounded-lg px-3 text-xs font-medium transition-all",
                pricing === pf.value && "bg-primary/10 text-primary font-semibold"
              )}
              onClick={() => setPricing(pf.value)}
            >
              {pf.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-0.5 rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm p-1">
          {formatFilters.map((ff) => (
            <Button
              key={ff.value}
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 rounded-lg px-3 text-xs font-medium transition-all",
                format === ff.value && "bg-primary/10 text-primary font-semibold"
              )}
              onClick={() => setFormat(ff.value)}
            >
              {ff.label}
            </Button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
