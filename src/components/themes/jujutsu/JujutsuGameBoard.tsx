import { motion, AnimatePresence } from "framer-motion";
import { GameCard } from "@/components/cards/GameCard";
import { TiePileIndicator } from "@/components/game/TiePileIndicator";
import { BattleImpact } from "@/components/game/BattleImpact";
import { JujutsuBackground } from "@/components/themes/jujutsu/JujutsuBackground";
import { JujutsuHUD } from "@/components/themes/jujutsu/JujutsuHUD";
import { JujutsuDuelPanel } from "@/components/themes/jujutsu/JujutsuDuelPanel";
import { JujutsuMatchResult } from "@/components/themes/jujutsu/JujutsuMatchResult";
import { cn } from "@/lib/utils";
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

interface JujutsuGameBoardProps {
    game: GameLogicReturn;
    gameTheme: GameTheme;
    onRequestExit: () => void;
}

export function JujutsuGameBoard({
    game,
    gameTheme,
    onRequestExit,
}: JujutsuGameBoardProps) {
    const playerResult = game.roundResult;
    const cpuResult = game.roundResult === "win" ? "lose" as const : game.roundResult === "lose" ? "win" as const : game.roundResult;

    return (
        <div className="h-screen flex flex-col overflow-hidden relative" style={{
            background: gameTheme.visuals.backgroundGradient
        }}>
            {/* Jujutsu background for Jujutsu */}
            <JujutsuBackground />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                {/* HUD */}
                <JujutsuHUD
                    playerCards={game.playerDeck.length}
                    cpuCards={game.cpuDeck.length}
                    turn={game.turn}
                    round={game.round}
                    phase={game.phase}
                    onExit={onRequestExit}
                />

                {/* Arena */}
                <div className="flex-1 relative px-6 pt-[220px] pb-8 overflow-hidden">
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
                                    ease: "easeOut",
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
                        variant="saints"
                    />

                    {/* [LAYOUT] Estrutura fixa: carta esquerda / centro / carta direita */}
                    <div className="relative z-10 mx-auto grid h-full max-w-[1200px] grid-cols-[300px_240px_300px] items-center justify-center gap-x-16">
                        {/* Player card */}
                        <motion.div
                            animate={
                                game.phase === "reveal" || game.phase === "result"
                                    ? { x: [0, 18, 0], scale: [1, 1.03, 1] }
                                    : { x: 0, scale: 1 }
                            }
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="flex flex-col items-center gap-2 relative z-10 justify-self-start"
                        >
                            <span
                                className="font-display text-xs tracking-[0.28em] uppercase text-[#1aa0ff]"
                                style={{ textShadow: "0 0 10px rgba(26,160,255,0.55)" }}
                            >
                                Seu Card
                            </span>

                            {game.playerCard && (
                                <>
                                    <div className="energy-line w-36 hidden md:block" />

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

                                    <div className="energy-line w-36 hidden md:block" />
                                </>
                            )}
                        </motion.div>

                        {/* Center column */}
                        <div className="flex flex-col items-center gap-5 relative z-10 justify-self-center pt-[40px]">
                            <JujutsuDuelPanel
                                phase={game.phase}
                                turn={game.turn}
                                selectedAttribute={game.selectedAttribute}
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
                                result={game.roundResult}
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
                            className="flex flex-col items-center gap-2 relative z-10 justify-self-end"
                        >
                            <span
                                className="font-display text-xs tracking-[0.28em] uppercase text-[#ff3a32]"
                                style={{ textShadow: "0 0 10px rgba(255,58,50,0.55)" }}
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

                {/* Game Over overlay */}
                <AnimatePresence>
                    {game.phase === "gameover" && (
                        <JujutsuMatchResult
                            playerCards={game.playerDeck.length}
                            cpuCards={game.cpuDeck.length}
                            onRestart={game.restart}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div >
    );
}
