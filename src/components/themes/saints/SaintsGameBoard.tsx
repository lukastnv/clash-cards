import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameCard } from "@/components/cards/GameCard";
import { VSPanel } from "@/components/game/VSPanel";
import { TiePileIndicator } from "@/components/game/TiePileIndicator";
import { BattleImpact } from "@/components/game/BattleImpact";
import { SaintsHUD } from "@/components/themes/saints/SaintsHUD";
import saintsBackground from "@/assets/saintsbackground.png";
import { cn } from "@/lib/utils";
import type { GameTheme } from "@/data/themeTypes";
import type { GamePhase, RoundResult, Turn } from "@/hooks/useGameLogic";
import type { CardData, Attribute } from "@/data/cards";
import type { MatchRules } from "@/data/themeTypes";

function useStageScale() {
  const [scale, setScale] = useState({
    x: 1,
    y: 1,
  });

  useEffect(() => {
    const update = () => {
      setScale({
        x: window.innerWidth / 1920,
        y: window.innerHeight / 1080,
      });
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  return scale;
}

interface GameState {
  playerDeck: CardData[];
  cpuDeck: CardData[];
  playerCard: CardData | null;
  cpuCard: CardData | null;
  selectedAttribute: Attribute | null;
  roundResult: RoundResult;
  phase: GamePhase;
  turn: Turn;
  round: number;
  tiePile: CardData[];
  playerScore: number;
  cpuScore: number;
  matchRules: MatchRules;
}

interface GameLogicReturn extends GameState {
  selectAttribute: (attribute: Attribute) => void;
  nextRound: () => void;
  restart: () => void;
  cpuAutoSelect: () => void;
}

interface SaintsGameBoardProps {
  game: GameLogicReturn;
  gameTheme: GameTheme;
  onRequestExit: () => void;
}

export function SaintsGameBoard({
  game,
  gameTheme,
  onRequestExit,
}: SaintsGameBoardProps) {
  const scale = useStageScale();

  const playerResult = game.roundResult;

  const cpuResult =
    game.roundResult === "win"
      ? "lose"
      : game.roundResult === "lose"
        ? "win"
        : game.roundResult;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      {/* STAGE FIXA 1920x1080: background + HUD + arena escalam juntos */}
      <div
        className="absolute left-1/2 top-1/2 origin-center overflow-hidden"
        style={{
          width: 1920,
          height: 1080,
          transform: `translate(-50%, -50%) scaleX(${scale.x}) scaleY(${scale.y})`,
        }}
      >
        {/* Background Saints */}
        <img
          src={saintsBackground}
          alt=""
          className="absolute inset-0 z-0 h-full w-full object-fill pointer-events-none"
        />

        {/* Overlay */}
        <div className="absolute inset-0 z-0 bg-black/28" />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.10),transparent_46%)]" />

        {/* HUD */}
        <SaintsHUD
          playerCards={game.playerDeck.length}
          cpuCards={game.cpuDeck.length}
          round={game.round}
          turn={game.turn}
          onExit={onRequestExit}
        />

        {/* Arena */}
        <main className="relative z-10 flex h-full items-center justify-center px-6 pt-[185px] pb-[115px]">
          <div className="relative flex-1 overflow-visible">
            <div className="arena-glow" />

            <AnimatePresence>
              {game.phase === "result" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.85, 0] }}
                  transition={{
                    duration: 0.3,
                    times: [0, 0.2, 1],
                    ease: "easeOut",
                  }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{
                    background:
                      game.roundResult === "win"
                        ? "radial-gradient(circle, rgba(26,160,255,0.42) 0%, transparent 60%)"
                        : game.roundResult === "lose"
                          ? "radial-gradient(circle, rgba(255,58,50,0.42) 0%, transparent 60%)"
                          : "radial-gradient(circle, rgba(250,204,21,0.42) 0%, transparent 60%)",
                  }}
                />
              )}
            </AnimatePresence>

            <BattleImpact
              visible={game.phase === "result"}
              result={game.roundResult}
              variant="saints"
            />

            <div className="mx-auto grid h-full w-full max-w-[1120px] grid-cols-[280px_190px_280px] items-center justify-center gap-x-24">
              {/* Player card */}
              <motion.div
                animate={
                  game.phase === "reveal" || game.phase === "result"
                    ? { x: [0, 18, 0], scale: [1, 1.03, 1] }
                    : { x: 0, scale: 1 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center gap-3 justify-self-start"
              >
                <span
                  className="font-display text-xs tracking-[0.28em] uppercase text-[#1aa0ff]"
                  style={{ textShadow: "0 0 10px rgba(26,160,255,0.65)" }}
                >
                  Seu Card
                </span>

                {game.playerCard && (
                  <GameCard
                    card={game.playerCard}
                    theme={gameTheme}
                    selectedAttribute={game.selectedAttribute}
                    onSelectAttribute={
                      game.phase === "choose" && game.turn === "player"
                        ? game.selectAttribute
                        : undefined
                    }
                    interactive={game.phase === "choose" && game.turn === "player"}
                    highlightResult={
                      game.phase === "result" || game.phase === "gameover"
                        ? playerResult
                        : null
                    }
                    team="player"
                  />
                )}
              </motion.div>

              {/* Center */}
              <div className="relative z-10 flex flex-col items-center gap-5 justify-self-center -translate-y-[10px]">
                {game.phase === "choose" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative flex h-[145px] w-[145px] flex-col items-center justify-center"
                  >
                    <div className="absolute inset-0 rounded-full border border-yellow-300/35 bg-black/45 backdrop-blur-[2px] shadow-[0_0_28px_rgba(250,204,21,0.25),inset_0_0_24px_rgba(250,204,21,0.08)]" />
                    <div className="absolute inset-[12px] rounded-full border border-yellow-300/20" />

                    <span className="absolute top-5 font-display text-2xl text-yellow-300/80 leading-none">
                      ˄
                    </span>

                    <p className="relative z-10 px-5 text-center font-display text-[10px] uppercase tracking-[0.12em] leading-relaxed text-yellow-100/90">
                      {game.turn === "player"
                        ? "Escolha um atributo"
                        : "CPU escolhendo..."}
                    </p>

                    <span className="absolute bottom-5 font-display text-2xl text-yellow-300/80 leading-none">
                      ˅
                    </span>
                  </motion.div>
                )}

                <VSPanel
                  playerValue={
                    game.playerCard && game.selectedAttribute
                      ? game.playerCard.stats[game.selectedAttribute]
                      : null
                  }
                  cpuValue={
                    game.cpuCard && game.selectedAttribute
                      ? game.cpuCard.stats[game.selectedAttribute]
                      : null
                  }
                  attribute={game.selectedAttribute}
                  result={game.roundResult}
                  visible={game.phase === "reveal" || game.phase === "result"}
                />

                <TiePileIndicator tiePileCount={game.tiePile.length} />

                {game.phase === "result" && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={game.nextRound}
                    className={cn(
                      "relative overflow-hidden rounded-lg px-8 py-3",
                      "font-display text-sm font-bold tracking-wider uppercase",
                      "bg-gradient-to-r from-yellow-500 to-amber-400 text-black",
                      "border border-yellow-300/50",
                      "shadow-[0_0_25px_rgba(250,204,21,0.45)]",
                      "transition-all duration-300 hover:scale-105 active:scale-95"
                    )}
                  >
                    <span className="relative z-10">Próxima Rodada →</span>
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer"
                      style={{ backgroundSize: "200% 100%" }}
                    />
                  </motion.button>
                )}
              </div>

              {/* CPU card */}
              <motion.div
                animate={
                  game.phase === "reveal" || game.phase === "result"
                    ? { x: [0, -18, 0], scale: [1, 1.03, 1] }
                    : { x: 0, scale: 1 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center gap-3 justify-self-end"
              >
                <span
                  className="font-display text-xs tracking-[0.28em] uppercase text-[#ff3a32]"
                  style={{ textShadow: "0 0 10px rgba(255,58,50,0.65)" }}
                >
                  CPU Card
                </span>

                {game.cpuCard && (
                  <GameCard
                    card={game.cpuCard}
                    theme={gameTheme}
                    hidden={game.phase === "choose"}
                    selectedAttribute={game.selectedAttribute}
                    highlightResult={
                      game.phase === "result" || game.phase === "gameover"
                        ? cpuResult
                        : null
                    }
                    team="cpu"
                  />
                )}
              </motion.div>
            </div>
          </div>
        </main>

        {/* Bottom HUD */}
        <div className="absolute bottom-[200px] left-0 right-0 z-30 pointer-events-none">
          <div className="absolute left-[220px]">
            <BattleSteps phase={game.phase} selectedAttribute={game.selectedAttribute} />
          </div>

          <div className="absolute right-[250px]">
            <QuickRules />
          </div>
        </div>

        {/* Game Over overlay */}
        <AnimatePresence>
          {game.phase === "gameover" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="flex flex-col items-center gap-6 rounded-2xl border border-yellow-400/35 bg-black/85 p-8 shadow-[0_0_70px_rgba(250,204,21,0.22)]"
              >
                <h2 className="font-display text-3xl font-black tracking-wider text-yellow-300 uppercase">
                  Game Over
                </h2>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="font-display text-4xl font-black text-white">
                      {game.playerDeck.length}
                    </div>
                    <div className="font-display text-xs text-blue-300 tracking-wider uppercase">
                      Seus Cards
                    </div>
                  </div>

                  <div className="font-display text-xl text-white/40">×</div>

                  <div className="text-center">
                    <div className="font-display text-4xl font-black text-white">
                      {game.cpuDeck.length}
                    </div>
                    <div className="font-display text-xs text-red-300 tracking-wider uppercase">
                      CPU Cards
                    </div>
                  </div>
                </div>

                <p
                  className={cn(
                    "font-display text-lg font-bold tracking-widest uppercase",
                    game.playerDeck.length > 0 ? "text-green-400" : "text-red-400"
                  )}
                >
                  {game.playerDeck.length > 0 ? "Vitória!" : "Derrota!"}
                </p>

                <button
                  onClick={game.restart}
                  className={cn(
                    "rounded-lg px-8 py-3 font-display text-sm font-bold tracking-wider uppercase",
                    "bg-gradient-to-r from-yellow-500 to-amber-400 text-black",
                    "shadow-[0_0_20px_rgba(250,204,21,0.35)]",
                    "transition-all duration-300 hover:scale-105 active:scale-95"
                  )}
                >
                  Jogar Novamente
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function BattleSteps({
  phase,
  selectedAttribute,
}: {
  phase: GamePhase;
  selectedAttribute: Attribute | null;
}) {
  const activeStep =
    phase === "result" || phase === "gameover"
      ? "next"
      : selectedAttribute || phase === "reveal"
        ? "compare"
        : "choose";

  const steps = [
    { id: "choose", label: "Escolha", icon: "⚔" },
    { id: "compare", label: "Comparação", icon: "⚖" },
    { id: "next", label: "Próxima rodada", icon: "➜" },
  ] as const;

  return (
    <div className="relative h-[150px] w-[560px] rounded-xl border border-yellow-500/25 bg-black/50 px-8 py-3 backdrop-blur-md shadow-[0_0_22px_rgba(250,204,21,0.12)]">
      <div className="absolute inset-[3px] rounded-lg border border-yellow-300/10" />

      <h3 className="relative z-10 mb-4 text-center font-display text-[13px] font-black uppercase tracking-[0.18em] text-yellow-300">
        Fases da batalha
      </h3>

      <div className="relative z-10 flex items-center justify-between">
        <div className="absolute left-[52px] right-[52px] top-[25px] h-px bg-yellow-400/25" />

        {steps.map((step) => {
          const active = step.id === activeStep;

          return (
            <div key={step.id} className="relative flex w-[120px] flex-col items-center gap-2">
              <div
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border font-display text-xl"
                style={{
                  color: active ? "#facc15" : "rgba(255,255,255,0.45)",
                  borderColor: active
                    ? "rgba(250,204,21,0.85)"
                    : "rgba(250,204,21,0.25)",
                  background: active
                    ? "rgba(250,204,21,0.12)"
                    : "rgba(0,0,0,0.45)",
                  boxShadow: active
                    ? "0 0 20px rgba(250,204,21,0.55), inset 0 0 14px rgba(250,204,21,0.18)"
                    : "none",
                }}
              >
                {step.icon}
              </div>

              <span
                className={`font-display text-[12px] uppercase tracking-[0.12em] ${active ? "text-yellow-300" : "text-white/45"
                  }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuickRules() {
  return (
    <div className="relative h-[150px] w-[520px] rounded-xl border border-yellow-500/25 bg-black/50 px-7 py-4 backdrop-blur-md shadow-[0_0_22px_rgba(250,204,21,0.12)]">
      <div className="absolute inset-[3px] rounded-lg border border-yellow-300/10" />

      <h3 className="relative z-10 mb-3 font-display text-[16px] font-black uppercase tracking-[0.18em] text-yellow-300">
        Regras rápidas
      </h3>

      <div className="relative z-10 space-y-2 font-display text-[12px] tracking-[0.04em] text-white/65">
        <p>
          <span className="mr-2 text-yellow-400">★</span>
          Cada rodada, escolha um atributo
        </p>

        <p>
          <span className="mr-2 text-yellow-400">★</span>
          O maior atributo vence a rodada
        </p>

        <p>
          <span className="mr-2 text-yellow-400">★</span>
          Vença obtendo as 32 cartas!
        </p>
      </div>

      <div className="absolute right-7 top-1/2 hidden h-[70px] w-[70px] -translate-y-1/2 items-center justify-center rounded-full border border-yellow-400/25 text-4xl text-yellow-300/70 shadow-[0_0_24px_rgba(250,204,21,0.2)] lg:flex">
        ♫
      </div>
    </div>
  );
}