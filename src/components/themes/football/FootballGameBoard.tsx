import { motion, AnimatePresence } from "framer-motion";
import { GameCard } from "@/components/cards/GameCard";
import { VSPanel } from "@/components/game/VSPanel";
import { TiePileIndicator } from "@/components/game/TiePileIndicator";
import { Scoreboard } from "@/components/themes/football/Scoreboard";
import { FootballMatchResult } from "@/components/themes/football/FootballMatchResult";
import { FootballInfoPanel } from "@/components/themes/football/FootballInfoPanel";
import { StadiumBackground } from "@/components/themes/football/StadiumBackground";
import { cn } from "@/lib/utils";
import { BattleImpact } from "@/components/game/BattleImpact";
import type { GameTheme } from "@/data/themeTypes";
import type { GamePhase, RoundResult, Turn } from "@/hooks/useGameLogic";
import type { CardData, Attribute } from "@/data/cards";
import type { MatchRules } from "@/data/themeTypes";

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

interface FootballGameBoardProps {
  game: GameLogicReturn;
  gameTheme: GameTheme;
  onRequestExit: () => void;
}

export function FootballGameBoard({
  game,
  gameTheme,
  onRequestExit,
}: FootballGameBoardProps) {
  const playerResult = game.roundResult;
  const cpuResult = game.roundResult === "win" ? "lose" as const : game.roundResult === "lose" ? "win" as const : game.roundResult;

  return (
    <div className="h-screen flex flex-col overflow-hidden relative" style={{
      background: gameTheme.visuals.backgroundGradient
    }}>
      {/* Stadium background for Football */}
      <StadiumBackground />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Top Section - Two Layer Layout */}
        <div className="flex-shrink-0 pt-3 pb-2 relative">
          {/* Left Column - Back Button and Player HUD */}
          <div className="absolute top-3 left-3 z-20 flex flex-col gap-3 pointer-events-auto">
            {/* Back to Home Button */}
            <button
              onClick={onRequestExit}
              className={cn(
                "flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl border backdrop-blur-sm",
                "border-muted/30 bg-muted/10 text-muted-foreground hover:text-foreground",
                "transition-all duration-300 hover:bg-muted/20 hover:scale-105 active:scale-95"
              )}
            >
              <span className="font-display text-xs md:text-sm">-</span>
              <span className="font-display text-[10px] md:text-xs tracking-wider uppercase">Sair do Jogo</span>
            </button>

            {/* Player Panel */}
            <div className={cn(
              "flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 rounded-xl border backdrop-blur-sm transition-all duration-500",
              game.turn === "player"
                ? "border-secondary/50 bg-secondary/10 shadow-[0_0_20px_hsla(225,70%,50%,0.25),inset_0_0_20px_hsla(225,70%,50%,0.05)]"
                : "border-muted/20 bg-muted/5"
            )}>
              <div className="flex flex-col items-center">
                <span className="font-display text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-secondary">Player</span>
                <div className="flex items-center gap-1">
                  <span className="font-display text-xl md:text-2xl font-black text-foreground">{game.playerDeck.length}</span>
                  <div className="flex gap-[2px]">
                    {Array.from({ length: Math.min(game.playerDeck.length, 5) }).map((_, i) => (
                      <div key={i} className="w-1 h-3 rounded-full bg-secondary/60" />
                    ))}
                  </div>
                </div>
                <span className="text-[9px] md:text-[10px] text-muted-foreground font-body uppercase tracking-wider">cards</span>
              </div>
              {game.turn === "player" && (
                <div className="flex items-center gap-1 ml-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse-glow" />
                  <span className="text-[9px] md:text-[10px] font-display tracking-wider text-secondary font-bold">
                    SEU TURNO
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Layer 1: Fixed Center Elements */}
          <div className="absolute inset-x-0 top-0 flex flex-col items-center pointer-events-none">
            <div className="text-center">
              <h1 className="font-display text-xl md:text-2xl font-black tracking-[0.15em] text-white uppercase italic"
                style={{
                  textShadow: '0 0 25px hsla(0,0%,100%,1), 0 0 50px hsla(0,0%,100%,0.7), 0 0 75px hsla(0,0%,100%,0.4)',
                  filter: 'brightness(1.2)'
                }}>
                CLASH CARDS
              </h1>
              <p className="font-display text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold"
                style={{
                  color: 'hsla(142, 100%, 60%, 1)',
                  textShadow: '0 0 20px hsla(142, 100%, 60%, 1), 0 0 40px hsla(142, 100%, 60%, 0.7), 0 0 60px hsla(142, 100%, 60%, 0.4)',
                  filter: 'brightness(1.3)'
                }}>
                FOOTBALL LEGENDS
              </p>
            </div>

            {/* Scoreboard - Below title for Football */}
            <div className="mt-8">
              <Scoreboard
                playerScore={game.playerScore}
                cpuScore={game.cpuScore}
                round={game.round}
                maxRounds={game.matchRules.maxRounds}
                turn={game.turn}
              />
            </div>
          </div>

          {/* Layer 2: Lateral HUD Panels - Only CPU Panel */}
          <div className="relative flex items-start justify-between px-3 md:px-8 pointer-events-none">
            {/* Left spacer - player HUD now handled by left column */}
            <div className="w-32" />

            {/* CPU Panel - Right - Aligned with Player HUD */}
            <div className="pointer-events-auto" style={{ marginTop: '56px' }}>
              <div className={cn(
                "flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 rounded-xl border backdrop-blur-sm transition-all duration-500",
                game.turn === "cpu"
                  ? "border-destructive/50 bg-destructive/10 shadow-[0_0_20px_hsla(0,75%,55%,0.25),inset_0_0_20px_hsla(0,75%,55%,0.05)]"
                  : "border-muted/20 bg-muted/5"
              )}>
                {game.turn === "cpu" && (
                  <div className="flex items-center gap-1 mr-1">
                    <span className="text-[9px] md:text-[10px] font-display tracking-wider text-destructive font-bold">
                      CPU TURNO
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse-glow" />
                  </div>
                )}
                <div className="flex flex-col items-center">
                  <span className="font-display text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-destructive">CPU</span>
                  <div className="flex items-center gap-1">
                    <div className="flex gap-[2px]">
                      {Array.from({ length: Math.min(game.cpuDeck.length, 5) }).map((_, i) => (
                        <div key={i} className="w-1 h-3 rounded-full bg-destructive/50" />
                      ))}
                    </div>
                    <span className="font-display text-xl md:text-2xl font-black text-foreground">{game.cpuDeck.length}</span>
                  </div>
                  <span className="text-[9px] md:text-[10px] text-muted-foreground font-body uppercase tracking-wider">cards</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Arena */}
        <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 px-4 py-2 relative">
          {/* Arena glow effect */}
          <div className="arena-glow" />

          <AnimatePresence>
            {game.phase === "result" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 0.3,
                  times: [0, 0.2, 1],
                  ease: "easeOut"
                }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                  background:
                    game.roundResult === "win"
                      ? "radial-gradient(circle, rgba(26,160,255,0.5) 0%, transparent 60%)"
                      : game.roundResult === "lose"
                        ? "radial-gradient(circle, rgba(255,58,50,0.5) 0%, transparent 60%)"
                        : "radial-gradient(circle, rgba(250,204,21,0.5) 0%, transparent 60%)",
                }}
              />
            )}
          </AnimatePresence>

          <BattleImpact
            visible={game.phase === "result"}
            result={game.roundResult}
            variant="football"
          />

          {/* Player card */}
          <motion.div
            animate={
              game.phase === "reveal" || game.phase === "result"
                ? { x: [0, 18, 0], scale: [1, 1.03, 1] }
                : { x: 0, scale: 1 }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-center gap-2 relative z-10"
          >
            <span
              className="font-display text-xs tracking-[0.2em] uppercase text-[#1aa0ff]"
              style={{ textShadow: "0 0 10px rgba(26,160,255,0.38)" }}
            >
              Seu Card
            </span>

            {game.playerCard && (
              <>
                <div className="energy-line w-32 hidden md:block" />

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

                <div className="energy-line w-32 hidden md:block" />
              </>
            )}
          </motion.div>

          {/* Center column */}
          <div className="flex flex-col items-center gap-4 relative z-10">
            {game.phase === "choose" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative flex flex-col items-center justify-center w-[150px] h-[150px]"
              >
                <div className="absolute inset-0 rounded-full border border-white/10 bg-black/18 backdrop-blur-[2px]" />
                <div className="absolute inset-[12px] rounded-full border border-white/6" />

                {/* Top arrow */}
                <div
                  className="absolute top-[18px] flex items-center justify-center"
                  style={{ textShadow: "0 0 8px rgba(255,190,40,0.28)" }}
                >
                  <span className="font-display text-[1.8rem] text-yellow-400 leading-none">^</span>
                </div>

                {/* Center text */}
                <div className="relative z-10 text-center px-5">
                  <p className="font-body text-[0.95rem] text-white/72 leading-snug">
                    {game.turn === "player" ? "Escolha um atributo" : "CPU escolhendo..."}
                  </p>
                </div>

                {/* Bottom arrow */}
                <div
                  className="absolute bottom-[22px] flex items-center justify-center"
                  style={{ textShadow: "0 0 8px rgba(255,190,40,0.28)" }}
                >
                  <span className="font-display text-[1.8rem] text-yellow-400 leading-none">⌄</span>
                </div>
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
                  "px-8 py-3 rounded-lg font-display text-sm font-bold tracking-wider uppercase relative overflow-hidden",
                  "bg-gradient-to-r from-primary/90 to-primary text-primary-foreground",
                  "shadow-[0_0_25px_hsla(43,100%,50%,0.4),0_0_60px_hsla(43,100%,50%,0.15)]",
                  "hover:shadow-[0_0_35px_hsla(43,100%,50%,0.6),0_0_80px_hsla(43,100%,50%,0.25)]",
                  "transition-all duration-300 hover:scale-105 active:scale-95",
                  "border border-primary/30"
                )}
              >
                <span className="relative z-10">Próxima Rodada &#x2192;</span>
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent animate-shimmer"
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
            className="flex flex-col items-center gap-2 relative z-10"
          >
            <span
              className="font-display text-xs tracking-[0.2em] uppercase text-[#ff3a32]"
              style={{ textShadow: "0 0 10px rgba(255,58,50,0.38)" }}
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

        {/* Football Info Panel - Bottom Dashboard */}
        <FootballInfoPanel
          playerScore={game.playerScore}
          cpuScore={game.cpuScore}
          round={game.round}
          maxRounds={game.matchRules.maxRounds}
          pointsToWin={game.matchRules.pointsToWin}
        />

        {/* Game Over overlay */}
        <AnimatePresence>
          {game.phase === "gameover" && (
            <FootballMatchResult
              playerScore={game.playerScore}
              cpuScore={game.cpuScore}
              onPlayAgain={game.restart}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
