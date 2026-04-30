import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { THEMES } from "@/data/themes";
import { getThemeCards } from "@/data/gameThemes";
import { cn } from "@/lib/utils";
import { useState } from "react";
import ModeSelectionModal from "@/components/common/ModeSelectionModal";
import { ModuleLaunchTransition } from "@/components/common/ModuleLaunchTransition";
import type { GameTheme } from "@/data/themes";
import logoSaints from "@/assets/logosaints.png";
import logoFootball from "@/assets/football/logofutebol.png";
import logoJujutsu from "@/assets/jujutsu/logojujutsu.png";

const moduleIcons: Record<string, string> = {
  kings: "👑",
  racing: "🏎️",
  naruto: "🥷",
  jujutsu: "👻",
};

const moduleStyles: Record<
  string,
  {
    border: string;
    text: string;
    glow: string;
    iconBg: string;
  }
> = {
  saints: {
    border: "border-yellow-400/35 hover:border-yellow-300",
    text: "text-yellow-300",
    glow: "hover:shadow-[0_0_28px_rgba(250,204,21,0.35)]",
    iconBg: "from-yellow-400/25 to-yellow-400/5",
  },
  football: {
    border: "border-emerald-400/40 hover:border-emerald-300",
    text: "text-emerald-300",
    glow: "hover:shadow-[0_0_28px_rgba(52,211,153,0.35)]",
    iconBg: "from-emerald-400/25 to-emerald-400/5",
  },
  kings: {
    border: "border-purple-400/25 hover:border-purple-300",
    text: "text-purple-300",
    glow: "hover:shadow-[0_0_24px_rgba(168,85,247,0.28)]",
    iconBg: "from-purple-400/15 to-purple-400/5",
  },
  racing: {
    border: "border-cyan-400/25 hover:border-cyan-300",
    text: "text-cyan-300",
    glow: "hover:shadow-[0_0_24px_rgba(34,211,238,0.28)]",
    iconBg: "from-cyan-400/15 to-cyan-400/5",
  },
  naruto: {
    border: "border-orange-400/25 hover:border-orange-300",
    text: "text-orange-300",
    glow: "hover:shadow-[0_0_24px_rgba(251,146,60,0.28)]",
    iconBg: "from-orange-400/15 to-orange-400/5",
  },
  jujutsu: {
    border: "border-violet-400/35 hover:border-violet-300",
    text: "text-violet-300",
    glow: "hover:shadow-[0_0_28px_rgba(168,85,247,0.38)]",
    iconBg: "from-violet-400/20 to-violet-400/5",
  },
};

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/10 shadow-[0_0_18px_rgba(45,212,191,0.35),inset_0_0_18px_rgba(45,212,191,0.08)]"
      >
        <Gamepad2 className="h-10 w-10 text-cyan-300 drop-shadow-[0_0_10px_rgba(45,212,191,0.8)]" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="font-display text-5xl font-black uppercase tracking-[0.12em] text-cyan-300 md:text-7xl lg:text-8xl"
        style={{
          textShadow:
            "0 0 8px rgba(45,212,191,1), 0 0 24px rgba(45,212,191,0.65), 0 0 48px rgba(45,212,191,0.35)",
        }}
      >
        CLASH
        <span className="block">CARDS</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="mt-6 max-w-xl space-y-4"
      >
        <p className="font-body text-xl text-foreground/90 md:text-2xl">
          Batalhe através dos <span className="font-bold text-cyan-300">universos</span>.
        </p>

        <p className="font-body text-base leading-relaxed text-muted-foreground md:text-lg">
          Escolha seu módulo e entre em batalhas estratégicas de cartas através de diferentes dimensões.
          Inspirado no clássico Super Trunfo, Clash of Cards traz batalhas modernas entre universos distintos.
        </p>

        <p className="font-body text-lg font-semibold text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.45)]">
          Escontre seu destino! 🎯
        </p>
      </motion.div>
    </section>
  );
}

function ModuleIcon({ themeId, themeName }: { themeId: string; themeName: string }) {
  if (themeId === "saints") {
    return (
      <img
        src={logoSaints}
        alt={themeName}
        className="h-18 w-18 object-contain drop-shadow-[0_0_10px_rgba(250,204,21,0.45)]"
      />
    );
  }

  if (themeId === "football") {
    return (
      <img
        src={logoFootball}
        alt={themeName}
        className="h-18 w-18 object-contain drop-shadow-[0_0_10px_rgba(52,211,153,0.45)]"
      />
    );
  }

  if (themeId === "jujutsu") {
    return (
      <img
        src={logoJujutsu}
        alt={themeName}
        className="h-18 w-18 object-contain drop-shadow-[0_0_10px_rgba(52,211,153,0.45)]"
      />
    );
  }

  return <span className="text-4xl">{moduleIcons[themeId] ?? "🎮"}</span>;
}

function ThemeSelector({ onSelectTheme }: { onSelectTheme: (theme: GameTheme) => void }) {
  const navigate = useNavigate();

  const isThemeAvailable = (themeId: string) => {
    const themeCards = getThemeCards(themeId);
    return themeCards && themeCards.length > 0;
  };

  return (
    <section className="w-full">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="mb-8 text-center font-display text-2xl font-bold tracking-wide text-foreground md:text-3xl"
      >
        Escolha seu{" "}
        <span
          className="text-cyan-300"
          style={{
            textShadow:
              "0 0 8px rgba(45,212,191,1), 0 0 24px rgba(45,212,191,0.55)",
          }}
        >
          Universo
        </span>
      </motion.h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {THEMES.map((theme, index) => {
          const available = isThemeAvailable(theme.id);
          const style = moduleStyles[theme.id] ?? moduleStyles.kings;

          return (
            <motion.button
              key={theme.id}
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.75 + index * 0.08,
                duration: 0.55,
                ease: "easeOut",
              }}
              whileHover={available ? { scale: 1.04, y: -4 } : {}}
              whileTap={available ? { scale: 0.97 } : {}}
              onClick={() => available && onSelectTheme(theme)}
              disabled={!available}
              className={cn(
                "group relative min-h-[190px] overflow-hidden rounded-2xl border bg-[#080d13]/75 p-6 text-center backdrop-blur-xl transition-all duration-300",
                style.border,
                available
                  ? cn("cursor-pointer shadow-[0_0_12px_rgba(45,212,191,0.12)]", style.glow)
                  : "cursor-not-allowed opacity-45 grayscale"
              )}
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,212,191,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,212,191,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-black/30" />

              {available && (
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl" />
                  <div className="absolute -right-10 bottom-8 h-32 w-32 rounded-full bg-purple-500/15 blur-3xl" />

                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-18deg] transition-transform duration-700 group-hover:translate-x-full" />
                </div>
              )}

              <div className="relative z-10 flex h-full flex-col items-center justify-center">
                <div
                  className={cn(
                    "mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br text-4xl shadow-[inset_0_0_18px_rgba(255,255,255,0.04)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(45,212,191,0.25)]",
                    style.iconBg
                  )}
                >
                  <ModuleIcon themeId={theme.id} themeName={theme.name} />
                </div>

                <h3 className={cn("mb-2 font-display text-lg font-bold leading-tight tracking-wide", style.text)}>
                  {theme.name}
                </h3>

                <p className="max-w-[220px] font-body text-sm leading-snug text-muted-foreground">
                  {theme.description}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      available ? "bg-cyan-300 shadow-[0_0_10px_rgba(45,212,191,0.9)]" : "bg-muted-foreground/40"
                    )}
                  />
                  <span
                    className={cn(
                      "font-display text-[10px] uppercase tracking-[0.2em]",
                      available ? "text-cyan-300" : "text-muted-foreground/60"
                    )}
                  >
                    {available ? "Play" : "Em Breve"}
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}



export default function Home() {
  const navigate = useNavigate();
  const [selectedTheme, setSelectedTheme] = useState<GameTheme | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const handleSelectMode = (mode: "cpu" | "pvp") => {
    if (!selectedTheme || mode !== "cpu") return;

    setIsLaunching(true);

    setTimeout(() => {
      navigate(`/game/${selectedTheme.id}/cpu`);
    }, 1350);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background grid-bg flex flex-col">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(45,212,191,0.16),transparent_32%),radial-gradient(circle_at_82%_30%,rgba(168,85,247,0.14),transparent_30%),linear-gradient(180deg,rgba(3,7,18,0.2),rgba(3,7,18,0.95))]" />
      <div className="fixed left-0 top-0 h-full w-1/2 bg-cyan-500/[0.025]" />
      <div className="fixed right-0 top-0 h-full w-1/2 bg-purple-500/[0.025]" />

      <main className="relative z-10 mx-auto grid flex-1 w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <HeroSection />
        <ThemeSelector onSelectTheme={setSelectedTheme} />
      </main>

      <footer className="relative z-10 pb-6 text-center font-body text-xs tracking-wider text-muted-foreground/70">
        2026 Clash of Cards - Batalhe através dos universos
      </footer>

      <ModeSelectionModal
        isOpen={Boolean(selectedTheme)}
        theme={selectedTheme}
        onClose={() => setSelectedTheme(null)}
        onSelectMode={handleSelectMode}
      />

      <ModuleLaunchTransition
        isVisible={isLaunching}
        theme={selectedTheme}
        modeLabel="VS CPU"
      />
    </div>
  );
}