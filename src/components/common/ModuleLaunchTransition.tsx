import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import type { GameTheme } from "@/data/themes";

interface ModuleLaunchTransitionProps {
  isVisible: boolean;
  theme: GameTheme | null;
  modeLabel?: string;
}

export function ModuleLaunchTransition({
  isVisible,
  theme,
  modeLabel = "VS CPU",
}: ModuleLaunchTransitionProps) {
  const isFootball = theme?.id === "football";
  const isSaints = theme?.id === "saints";

  const accent = isFootball
    ? "rgba(52,211,153,1)"
    : isSaints
      ? "rgba(250,204,21,1)"
      : "rgba(45,212,191,1)";

  const glow = isFootball
    ? "rgba(52,211,153,0.35)"
    : isSaints
      ? "rgba(250,204,21,0.35)"
      : "rgba(45,212,191,0.35)";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#030712]"
        >
          <div className="absolute inset-0 grid-bg opacity-60" />

          <motion.div
            initial={{ opacity: 0.2, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1.15 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
            className="absolute h-[520px] w-[520px] rounded-full blur-[90px]"
            style={{ background: glow }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 0.22, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.35)_48%,rgba(0,0,0,0.92)_100%)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center"
          >
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", duration: 0.8, bounce: 0.35 }}
              className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border bg-white/5 backdrop-blur-xl"
              style={{
                borderColor: accent,
                boxShadow: `0 0 32px ${glow}, inset 0 0 24px rgba(255,255,255,0.04)`,
              }}
            >
              <Gamepad2
                className="h-12 w-12"
                style={{
                  color: accent,
                  filter: `drop-shadow(0 0 10px ${accent})`,
                }}
              />
            </motion.div>

            <p
              className="mb-3 font-display text-xs uppercase tracking-[0.55em]"
              style={{ color: accent }}
            >
              Carregando módulo...
            </p>

            <h1
              className="font-display text-4xl font-black uppercase tracking-[0.12em] text-white md:text-6xl"
              style={{
                textShadow: `0 0 10px ${accent}, 0 0 34px ${glow}`,
              }}
            >
              {theme?.name ?? "Clash Cards"}
            </h1>

            <p className="mt-4 font-body text-lg text-muted-foreground">
              Entrando <span className="text-white">{modeLabel}</span> arena...
            </p>

            <div className="mt-10 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.25, ease: "easeInOut" }}
                className="h-full rounded-full"
                style={{
                  background: accent,
                  boxShadow: `0 0 18px ${accent}`,
                }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.65, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="mt-5 font-display text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
            >
              Embaralhando cards • Carregando arena • Preparando duelo
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}