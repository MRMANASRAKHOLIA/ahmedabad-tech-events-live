"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Calendar, Zap } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import Link from "next/link";

export function Header() {
  const { resolved, setTheme } = useTheme();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-border/30 bg-background/60 backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25"
          >
            <Calendar className="h-5 w-5" />
          </motion.div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold leading-tight tracking-tight">Ahmedabad Events</h1>
            <div className="flex items-center gap-1">
              <Zap className="h-2.5 w-2.5 text-amber-500" />
              <p className="text-[10px] font-medium text-muted-foreground leading-tight">Live & Auto-updating</p>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <motion.div whileTap={{ scale: 0.9, rotate: 180 }} transition={{ duration: 0.3 }}>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
            >
              {resolved === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
