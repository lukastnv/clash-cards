import { motion } from "framer-motion";
import { Bot, Globe2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface GameMode {
  id: string;
  name: string;
  description: string;
  route?: string;
  isAvailable?: boolean;
}

interface ModeCardProps {
  mode: GameMode;
  index?: number;
}

export function ModeCard({ mode, index = 0 }: ModeCardProps) {
  const navigate = useNavigate();
  const available = Boolean(mode.isAvailable && mode.route);
  const isCpu = mode.id === "vs-cpu";

  const handleClick = () => {
    if (available && mode.route) {
      navigate(mode.route);
    }
  };

  const Icon = isCpu ? Bot : Globe2;

  return (
    <motion.button
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: 0.35 + index * 0.1,
        duration: 0.5,
        ease: "easeOut",
      }}
      whileHover={available ? { scale: 1.04, y: -4 } : {}}
      whileTap={available ? { scale: 0.97 } : {}}
      onClick={handleClick}
      disabled={!available}
      className={cn(
        "group relative min-h-[240px] overflow-hidden rounded-2xl border bg-[#080d13]/75 p-7 text-left backdrop-blur-xl transition-all duration-300",
        available
          ? "cursor-pointer border-cyan-400/40 shadow-[0_0_14px_rgba(45,212,191,0.16)] hover:border-cyan-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.32)]"
          : "cursor-not-allowed border-white/10 opacity-45 grayscale"
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,212,191,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,212,191,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/40" />

      {available && (
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -left-10 top-8 h-36 w-36 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -right-10 bottom-8 h-36 w-36 rounded-full bg-purple-500/15 blur-3xl" />
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-18deg] transition-transform duration-700 group-hover:translate-x-full" />
        </div>
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex h-20 w-20 items-center justify-center rounded-2xl border bg-gradient-to-br backdrop-blur-md transition-all duration-300",
              available
                ? "border-cyan-300/30 from-cyan-400/20 to-cyan-400/5 text-cyan-300 shadow-[inset_0_0_18px_rgba(255,255,255,0.04)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(45,212,191,0.25)]"
                : "border-white/10 from-white/10 to-white/5 text-muted-foreground"
            )}
          >
            <Icon className="h-10 w-10" />
          </div>

          <span
            className={cn(
              "rounded-full border px-3 py-1 font-display text-[10px] uppercase tracking-[0.22em]",
              available
                ? "border-cyan-300/25 bg-cyan-400/10 text-cyan-300"
                : "border-white/10 bg-white/5 text-muted-foreground"
            )}
          >
            {available ? "Ready" : "Soon"}
          </span>
        </div>

        <div className="mt-auto">
          <h3
            className={cn(
              "mb-2 font-display text-2xl font-black uppercase tracking-wide",
              available ? "text-cyan-300" : "text-muted-foreground"
            )}
            style={
              available
                ? {
                    textShadow:
                      "0 0 8px rgba(45,212,191,0.75), 0 0 24px rgba(45,212,191,0.3)",
                  }
                : undefined
            }
          >
            {mode.name}
          </h3>

          <p className="max-w-[280px] font-body text-sm leading-relaxed text-muted-foreground">
            {mode.description}
          </p>

          <div className="mt-5 flex items-center gap-2">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                available
                  ? "bg-cyan-300 shadow-[0_0_10px_rgba(45,212,191,0.9)]"
                  : "bg-muted-foreground/40"
              )}
            />
            <span
              className={cn(
                "font-display text-[10px] uppercase tracking-[0.2em]",
                available ? "text-cyan-300" : "text-muted-foreground/60"
              )}
            >
              {available ? "Click to Play" : "Coming Soon"}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}