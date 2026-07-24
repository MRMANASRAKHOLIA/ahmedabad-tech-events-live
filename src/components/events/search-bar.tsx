"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Search, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search events, organizers, venues..." }: SearchBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative"
    >
      <div className="relative group">
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 opacity-0 blur-sm transition-opacity group-focus-within:opacity-100" />
        <div className="relative flex items-center">
          <Search className="absolute left-4 h-4.5 w-4.5 text-muted-foreground" />
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="h-12 pl-12 pr-12 rounded-2xl bg-card/70 backdrop-blur-xl border-border/40 text-sm font-medium shadow-lg shadow-black/5 focus:shadow-xl focus:shadow-primary/5 transition-shadow"
          />
          {value && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 h-8 w-8 rounded-xl"
              onClick={() => onChange("")}
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
