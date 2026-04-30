import { motion } from "framer-motion";
import { ArrowLeft, Home, Hourglass } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ComingSoonProps {
  themeName: string;
}

export function ComingSoon({ themeName }: ComingSoonProps) {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background grid-bg">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(45,212,191,0.16),transparent_32%),radial-gradient(circle_at_82%_30%,rgba(168,85,247,0.14),transparent_30%),linear-gradient(180deg,rgba(3,7,18,0.2),rgba(3,7,18,0.95))]" />
      <div className="fixed left-0 top-0 h-full w-1/2 bg-cyan-500/[0.025]" />
      <div className="fixed right-0 top-0 h-full w-1/2 bg-purple-500/[0.025]" />

      <button
        onClick={() => navigate("/")}
        className={cn(
          "fixed left-4 top-4 z-20 flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-[#080d13]/70 px-4 py-2 backdrop-blur-xl",
          "font-display text-xs uppercase tracking-wider text-cyan-300/80 transition-all duration-300",
          "hover:border-cyan-300/50 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(45,212,191,0.2)] active:scale-95"
        )}
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative w-full overflow-hidden rounded-3xl border border-cyan-400/25 bg-[#080d13]/75 p-8 backdrop-blur-xl shadow-[0_0_30px_rgba(45,212,191,0.14)] md:p-12"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,212,191,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,212,191,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
          <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-purple-500/15 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.75, bounce: 0.35 }}
              className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_25px_rgba(45,212,191,0.24),inset_0_0_18px_rgba(45,212,191,0.08)]"
            >
              <Hourglass className="h-11 w-11 text-cyan-300 drop-shadow-[0_0_10px_rgba(45,212,191,0.75)]" />
            </motion.div>

            <p className="mb-3 font-display text-xs uppercase tracking-[0.45em] text-cyan-300/70">
              {themeName}
            </p>

            <h1
              className="font-display text-4xl font-black uppercase tracking-[0.12em] text-cyan-300 md:text-6xl"
              style={{
                textShadow:
                  "0 0 8px rgba(45,212,191,1), 0 0 24px rgba(45,212,191,0.65), 0 0 48px rgba(45,212,191,0.35)",
              }}
            >
              Em Breve
            </h1>

            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted-foreground md:text-xl">
              Este universo ainda está em construção. Novas cartas, mecânicas e arenas estão sendo preparadas.
            </p>

            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-muted-foreground/75 md:text-base">
              Fique ligado para futuras batalhas em <span className="font-semibold text-cyan-300">{themeName}</span>.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={() => navigate(-1)}
                className={cn(
                  "flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-xl",
                  "font-display text-xs uppercase tracking-wider text-muted-foreground transition-all duration-300",
                  "hover:border-cyan-300/30 hover:text-cyan-200 active:scale-95"
                )}
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </button>

              <button
                onClick={() => navigate("/")}
                className={cn(
                  "flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-6 py-3 backdrop-blur-xl",
                  "font-display text-xs uppercase tracking-wider text-cyan-300 transition-all duration-300",
                  "hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:shadow-[0_0_18px_rgba(45,212,191,0.25)] active:scale-95"
                )}
              >
                <Home className="h-4 w-4" />
                Home
              </button>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 pb-6 text-center font-body text-xs tracking-wider text-muted-foreground/70">
        Clash of Cards - Expandindo Universos
      </footer>
    </div>
  );
}