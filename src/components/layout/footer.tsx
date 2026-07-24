import { Calendar, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20">
              <Calendar className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold tracking-tight">Ahmedabad Tech & Management Events</span>
          </div>
          <p className="max-w-md text-xs text-muted-foreground leading-relaxed">
            Automatically discovering and listing technology, startup, and management events across Ahmedabad and Gandhinagar.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Zap className="h-3 w-3 text-amber-500" />
            <span>Updated automatically every 30 minutes</span>
          </div>
          <p className="text-[10px] text-muted-foreground/50">
            Built with Next.js, Supabase & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
