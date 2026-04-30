import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { ModeCard } from "@/components/cards/ModeCard";
import { ComingSoon } from "@/components/common/ComingSoon";
import { getTheme, getThemeCards } from "@/data/gameThemes";
import { cn } from "@/lib/utils";

export default function ModeSelection() {
  const navigate = useNavigate();
  const { theme } = useParams<{ theme: string }>();

  const gameTheme = getTheme(theme || "saints");
  const themeCards = getThemeCards(theme || "saints");

  if (!gameTheme || themeCards.length === 0) {
    return <ComingSoon themeName={gameTheme?.name || "Unknown Theme"} />;
  }

  const GAME_MODES = [
    {
      id: "vs-cpu",
      name: "VS CPU",
      description: "Play against an AI opponent in a strategic card battle.",
      route: theme ? `/game/${theme}/cpu` : "/game/saints/cpu",
      isAvailable: true,
    },
    {
      id: "online-pvp",
      name: "Online PvP",
      description: "Challenge real players in future online battles.",
      route: theme ? `/game/${theme}/pvp` : "/game/saints/pvp",
      isAvailable: false,
    },
  ];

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

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-display text-xs uppercase tracking-[0.45em] text-cyan-300/70">
            {gameTheme.name}
          </p>

          <h1
            className="font-display text-4xl font-black uppercase tracking-[0.12em] text-cyan-300 md:text-6xl"
            style={{
              textShadow:
                "0 0 8px rgba(45,212,191,1), 0 0 24px rgba(45,212,191,0.65), 0 0 48px rgba(45,212,191,0.35)",
            }}
          >
            Escolha o Modo
          </h1>

          <p className="mt-4 font-body text-lg text-muted-foreground md:text-xl">
            Selecione como você quer entrar neste universo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
          className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2"
        >
          {GAME_MODES.map((mode, index) => (
            <ModeCard key={mode.id} mode={mode} index={index} />
          ))}
        </motion.div>
      </main>

      <footer className="relative z-10 pb-6 text-center font-body text-xs tracking-wider text-muted-foreground/70">
        {gameTheme.name} - Modos de Batalha
      </footer>
    </div>
  );
}