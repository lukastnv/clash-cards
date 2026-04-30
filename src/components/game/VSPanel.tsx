import { motion, AnimatePresence } from "framer-motion";
import { ATTRIBUTE_LABELS, type Attribute } from "@/data/cards";
import type { RoundResult } from "@/hooks/useGameLogic";
import { cn } from "@/lib/utils";

interface VSPanelProps {
  playerValue: number | null;
  cpuValue: number | null;
  attribute: Attribute | null;
  result: RoundResult;
  visible: boolean;
}

const resultConfig = {
  win: { label: "VITÓRIA", color: "text-win", glow: "0 0 20px hsla(145,70%,45%,0.6), 0 0 40px hsla(145,70%,45%,0.2)" },
  lose: { label: "DERROTA", color: "text-lose", glow: "0 0 20px hsla(0,75%,55%,0.6), 0 0 40px hsla(0,75%,55%,0.2)" },
  draw: { label: "EMPATE", color: "text-draw", glow: "0 0 20px hsla(43,100%,50%,0.6), 0 0 40px hsla(43,100%,50%,0.2)" },
};

export function VSPanel({ playerValue, cpuValue, attribute, result, visible }: VSPanelProps) {
  if (!visible || !attribute) return null;

  const cfg = result ? resultConfig[result] : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center gap-3 py-4 px-6 rounded-2xl border border-primary/10 bg-card/30 backdrop-blur-sm relative"
      >
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/30 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/30 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/30 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/30 rounded-br-lg" />

        <div className="font-display text-[10px] tracking-[0.4em] uppercase text-primary/70">
          {ATTRIBUTE_LABELS[attribute]}
        </div>

        <div className="flex items-center gap-5 md:gap-8">
          {/* Player value */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <span className="text-[9px] font-display tracking-wider text-secondary uppercase mb-1">Você</span>
            <span className={cn(
              "font-display text-3xl md:text-4xl font-black",
              result === "win" ? "text-win" : result === "lose" ? "text-lose" : "text-foreground"
            )} style={result === "win" ? { textShadow: '0 0 15px hsla(145,70%,45%,0.5)' } : result === "lose" ? { textShadow: '0 0 15px hsla(0,75%,55%,0.5)' } : undefined}>
              {playerValue}
            </span>
          </motion.div>

          {/* VS */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
            className="relative"
          >
            <span className="font-display text-2xl md:text-3xl text-primary font-black animate-vs-pulse">
              VS
            </span>
            <div className="absolute inset-0 blur-lg bg-primary/20 rounded-full" />
          </motion.div>

          {/* CPU value */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <span className="text-[9px] font-display tracking-wider text-destructive uppercase mb-1">CPU</span>
            <span className={cn(
              "font-display text-3xl md:text-4xl font-black",
              result === "lose" ? "text-win" : result === "win" ? "text-lose" : "text-foreground"
            )} style={result === "lose" ? { textShadow: '0 0 15px hsla(145,70%,45%,0.5)' } : result === "win" ? { textShadow: '0 0 15px hsla(0,75%,55%,0.5)' } : undefined}>
              {cpuValue}
            </span>
          </motion.div>
        </div>

        {/* Result label */}
        {cfg && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, type: "spring" }}
            className={cn("font-display text-lg md:text-xl font-black tracking-widest", cfg.color)}
            style={{ textShadow: cfg.glow }}
          >
            {cfg.label}
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
