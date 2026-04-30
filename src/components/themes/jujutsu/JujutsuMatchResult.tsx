import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface JujutsuMatchResultProps {
    playerCards: number;
    cpuCards: number;
    onRestart: () => void;
}

export function JujutsuMatchResult({
    playerCards,
    cpuCards,
    onRestart,
}: JujutsuMatchResultProps) {
    const playerWon = playerCards > cpuCards;
    const isDraw = playerCards === cpuCards;

    const resultLabel = isDraw ? "Draw" : playerWon ? "Victory" : "Defeat";
    const resultColor = isDraw ? "#facc15" : playerWon ? "#22c55e" : "#ff3a32";

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
        >
            {/* [BACKGROUND FX] aura amaldiçoada atrás do modal */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(circle at center, rgba(168,85,247,0.22), transparent 42%),
                        radial-gradient(circle at 35% 55%, rgba(26,160,255,0.12), transparent 30%),
                        radial-gradient(circle at 65% 55%, rgba(255,58,50,0.12), transparent 30%)
                    `,
                }}
            />

            <motion.div
                initial={{ scale: 0.82, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 180, damping: 18 }}
                className="relative w-[420px] max-w-[90vw] px-8 py-9 overflow-hidden"
            >
                {/* [PANEL] corpo principal angular */}
                <div
                    className="absolute inset-0 bg-black/78 border border-purple-500/45 backdrop-blur-xl"
                    style={{
                        clipPath:
                            "polygon(8% 0, 92% 0, 100% 10%, 100% 90%, 92% 100%, 8% 100%, 0 90%, 0 10%)",
                        boxShadow:
                            "0 0 34px rgba(168,85,247,0.35), 0 0 90px rgba(88,28,135,0.22), inset 0 0 36px rgba(168,85,247,0.16)",
                    }}
                />

                {/* [DECORATION] linhas superiores */}
                <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-purple-400/80 to-transparent" />
                <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

                <div className="relative z-10 flex flex-col items-center text-center">
                    <p className="font-display text-[10px] uppercase tracking-[0.55em] text-purple-300/70 mb-2">
                        呪術決戦
                    </p>

                    <h2
                        className="font-display text-3xl md:text-4xl font-black uppercase tracking-[0.12em] text-white"
                        style={{
                            textShadow:
                                "0 0 12px rgba(255,255,255,0.9), 0 0 32px rgba(168,85,247,0.9), 0 0 70px rgba(124,58,237,0.45)",
                        }}
                    >
                        Match Complete
                    </h2>

                    <p className="mt-4 font-display text-xs uppercase tracking-[0.42em] text-white/45">
                        Placar Final
                    </p>

                    {/* Score */}
                    <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-6 w-full">
                        <ScoreBlock
                            label="Player"
                            value={playerCards}
                            color="#1aa0ff"
                            align="right"
                        />

                        <div className="font-display text-3xl font-black text-white/35">
                            ×
                        </div>

                        <ScoreBlock
                            label="CPU"
                            value={cpuCards}
                            color="#ff3a32"
                            align="left"
                        />
                    </div>

                    {/* Result badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35, type: "spring" }}
                        className={cn(
                            "mt-7 px-8 py-3 border font-display text-xl font-black uppercase tracking-[0.18em]",
                            isDraw ? "text-yellow-300" : playerWon ? "text-emerald-300" : "text-red-400"
                        )}
                        style={{
                            borderColor: `${resultColor}aa`,
                            boxShadow: `0 0 24px ${resultColor}66, inset 0 0 18px ${resultColor}22`,
                            clipPath:
                                "polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%)",
                        }}
                    >
                        {resultLabel}
                    </motion.div>

                    {/* Button */}
                    <button
                        onClick={onRestart}
                        className={cn(
                            "group relative mt-7 px-9 py-3 overflow-hidden",
                            "font-display text-sm font-black uppercase tracking-[0.14em]",
                            "text-black bg-yellow-400 border border-yellow-300/70",
                            "transition-all duration-300 hover:scale-105 active:scale-95",
                            "shadow-[0_0_24px_rgba(250,204,21,0.45)] hover:shadow-[0_0_38px_rgba(250,204,21,0.75)]"
                        )}
                        style={{
                            clipPath:
                                "polygon(8% 0, 92% 0, 100% 18%, 100% 82%, 92% 100%, 8% 100%, 0 82%, 0 18%)",
                        }}
                    >
                        <span className="relative z-10">Jogar Novamente</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

interface ScoreBlockProps {
    label: string;
    value: number;
    color: string;
    align: "left" | "right";
}

function ScoreBlock({ label, value, color, align }: ScoreBlockProps) {
    return (
        <div className={cn(align === "right" ? "text-right" : "text-left")}>
            <p
                className="font-display text-xs uppercase tracking-[0.24em]"
                style={{ color, textShadow: `0 0 12px ${color}` }}
            >
                {label}
            </p>

            <p
                className="font-display text-5xl font-black text-white leading-none mt-1"
                style={{
                    textShadow: `0 0 18px ${color}88`,
                }}
            >
                {value}
            </p>

            <p className="font-display text-[10px] uppercase tracking-[0.2em] text-white/35 mt-1">
                Cards
            </p>
        </div>
    );
}