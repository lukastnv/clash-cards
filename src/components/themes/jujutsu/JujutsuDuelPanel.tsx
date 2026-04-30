import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { GamePhase, RoundResult, Turn } from "@/hooks/useGameLogic";
import type { Attribute } from "@/data/cards";

interface JujutsuDuelPanelProps {
    phase: GamePhase;
    turn: Turn;
    selectedAttribute: Attribute | null;
    playerValue: number | null;
    cpuValue: number | null;
    result: RoundResult;
}

export function JujutsuDuelPanel({
    phase,
    turn,
    selectedAttribute,
    playerValue,
    cpuValue,
    result,
}: JujutsuDuelPanelProps) {
    const isChoose = phase === "choose";
    const isRevealOrResult = phase === "reveal" || phase === "result";

    return (
        <div className="flex flex-col items-center gap-4 relative z-10">
            <AnimatePresence mode="wait">
                {isChoose && (
                    <motion.div
                        key="choose-core"
                        initial={{ opacity: 0, scale: 0.85, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -8 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="relative flex items-center justify-center w-[170px] h-[170px]"
                    >
                        {/* [AURA] energia roxa externa */}
                        <motion.div
                            className="absolute -inset-8 rounded-full"
                            animate={{
                                opacity: [0.25, 0.6, 0.25],
                                scale: [0.95, 1.08, 0.95],
                            }}
                            transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(168,85,247,0.42), transparent 70%)",
                                filter: "blur(18px)",
                            }}
                        />

                        {/* [RING] anel principal */}
                        <motion.div
                            className="absolute inset-0 rounded-full border border-purple-400/60 bg-black/35 backdrop-blur-[3px]"
                            animate={{
                                boxShadow: [
                                    "0 0 20px rgba(168,85,247,0.35), inset 0 0 22px rgba(88,28,135,0.35)",
                                    "0 0 36px rgba(168,85,247,0.75), inset 0 0 34px rgba(88,28,135,0.65)",
                                    "0 0 20px rgba(168,85,247,0.35), inset 0 0 22px rgba(88,28,135,0.35)",
                                ],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* [RING] anel interno */}
                        <div className="absolute inset-[14px] rounded-full border border-purple-300/20" />

                        {/* [DETAIL] cortes/linhas laterais */}
                        <div className="absolute left-1/2 top-[-18px] h-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-400/70 to-transparent" />
                        <div className="absolute left-1/2 bottom-[-18px] h-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-400/70 to-transparent" />

                        {/* seta superior */}
                        <motion.div
                            className="absolute top-[20px] text-purple-300"
                            animate={{ y: [-2, 2, -2], opacity: [0.75, 1, 0.75] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                            style={{
                                textShadow: "0 0 12px rgba(168,85,247,0.9)",
                            }}
                        >
                            <span className="font-display text-3xl leading-none">⌃</span>
                        </motion.div>

                        {/* texto central */}
                        <div className="relative z-10 text-center px-5">
                            <p className="font-display text-[13px] uppercase tracking-[0.18em] text-purple-200/80">
                                属性を
                            </p>

                            <p className="mt-1 font-display text-[13px] uppercase tracking-[0.16em] text-white/85 leading-snug">
                                {turn === "player"
                                    ? "Escolha um atributo"
                                    : "CPU Escolhendo..."}
                            </p>
                        </div>

                        {/* seta inferior */}
                        <motion.div
                            className="absolute bottom-[18px] text-purple-300"
                            animate={{ y: [2, -2, 2], opacity: [0.75, 1, 0.75] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                            style={{
                                textShadow: "0 0 12px rgba(168,85,247,0.9)",
                            }}
                        >
                            <span className="font-display text-3xl leading-none">⌄</span>
                        </motion.div>
                    </motion.div>
                )}

                {isRevealOrResult && (
                    <motion.div
                        key="duel-values"
                        initial={{ opacity: 0, scale: 0.9, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-[260px] h-[90px] flex items-center justify-center"
                    >
                        {/* [AURA] brilho roxo do VS */}
                        <div
                            className="absolute -inset-6"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(168,85,247,0.32), transparent 70%)",
                                filter: "blur(18px)",
                            }}
                        />

                        {/* [PANEL] corpo angular */}
                        <div
                            className="absolute inset-0 bg-black/70 border border-purple-500/40 backdrop-blur-md"
                            style={{
                                clipPath:
                                    "polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%)",
                                boxShadow:
                                    "0 0 24px rgba(168,85,247,0.35), inset 0 0 24px rgba(88,28,135,0.45)",
                            }}
                        />

                        <div className="relative z-10 grid grid-cols-[1fr_auto_1fr] items-center w-full px-7">
                            <ValueBlock
                                value={playerValue}
                                side="player"
                                result={result}
                            />

                            <div className="px-5">
                                <p
                                    className="font-display text-4xl font-black text-white leading-none"
                                    style={{
                                        textShadow:
                                            "0 0 12px rgba(255,255,255,0.8), 0 0 28px rgba(168,85,247,0.7)",
                                    }}
                                >
                                    VS
                                </p>
                            </div>

                            <ValueBlock
                                value={cpuValue}
                                side="cpu"
                                result={
                                    result === "win"
                                        ? "lose"
                                        : result === "lose"
                                          ? "win"
                                          : result
                                }
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface ValueBlockProps {
    value: number | null;
    side: "player" | "cpu";
    result: RoundResult;
}

function ValueBlock({ value, side, result }: ValueBlockProps) {
    const color = side === "player" ? "#1aa0ff" : "#ff3a32";

    return (
        <div className={cn("text-center", side === "player" ? "text-right" : "text-left")}>
            <p
                className="font-display text-2xl font-black leading-none"
                style={{
                    color,
                    textShadow: `0 0 14px ${color}aa`,
                }}
            >
                {value ?? "--"}
            </p>

            {result && (
                <p
                    className={cn(
                        "mt-1 font-display text-[9px] uppercase tracking-[0.2em]",
                        result === "win"
                            ? "text-emerald-300"
                            : result === "lose"
                              ? "text-red-300"
                              : "text-yellow-300"
                    )}
                >
                    {result === "win" ? "Win" : result === "lose" ? "Lose" : "Tie"}
                </p>
            )}
        </div>
    );
}