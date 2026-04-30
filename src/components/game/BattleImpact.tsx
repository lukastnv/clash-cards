import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RoundResult } from "@/hooks/useGameLogic";

interface BattleImpactProps {
  visible: boolean;
  result: RoundResult;
  variant?: "football" | "saints";
}

export function BattleImpact({ visible, result, variant = "football" }: BattleImpactProps) {
  const isFootball = variant === "football";

  const accent =
    result === "win"
      ? isFootball
        ? "rgba(26,160,255,0.95)"
        : "rgba(250,204,21,0.95)"
      : result === "lose"
        ? "rgba(255,58,50,0.95)"
        : "rgba(250,204,21,0.95)";

  const label = result === "win" ? "STRIKE!" : result === "lose" ? "COUNTER!" : "CLASH!";

  return (
    <AnimatePresence>
      {visible && result && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.35, 1], opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute h-56 w-56 rounded-full border"
            style={{
              borderColor: accent,
              boxShadow: `0 0 35px ${accent}, inset 0 0 35px ${accent}`,
            }}
          />

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.3, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute h-[3px] w-[420px] rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
              boxShadow: `0 0 22px ${accent}`,
            }}
          />

          <motion.div
            initial={{ y: 12, scale: 0.7, opacity: 0 }}
            animate={{ y: 0, scale: [0.7, 1.15, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className={cn(
              "font-display text-3xl font-black uppercase tracking-[0.18em] md:text-5xl",
              isFootball ? "italic" : ""
            )}
            style={{
              color: accent,
              textShadow: `0 0 12px ${accent}, 0 0 36px ${accent}`,
            }}
          >
            {label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}