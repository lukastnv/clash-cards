import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Turn, GamePhase } from "@/hooks/useGameLogic";
import { JujutsuRoundCounter } from "@/components/themes/jujutsu/JujutsuRoundCounter";

interface JujutsuHUDProps {
    playerCards: number;
    cpuCards: number;
    turn: Turn;
    round: number;
    phase: GamePhase;
    onExit: () => void;
}

export function JujutsuHUD({
    playerCards,
    cpuCards,
    turn,
    round,
    phase,
    onExit,
}: JujutsuHUDProps) {
    return (
        <div className="absolute inset-x-0 top-0 z-30 pointer-events-none">
            {/* Back Button */}
            <div className="absolute top-5 left-6 pointer-events-auto">
                <button
                    onClick={onExit}
                    className={cn(
                        "group relative overflow-hidden px-5 py-3",
                        "font-display text-xs md:text-sm font-black uppercase tracking-[0.18em]",
                        "text-purple-200 bg-black/45 border border-purple-500/45",
                        "shadow-[0_0_18px_rgba(168,85,247,0.28)]",
                        "backdrop-blur-md transition-all duration-300",
                        "hover:text-white hover:border-purple-300/70 hover:bg-purple-500/10",
                        "hover:shadow-[0_0_28px_rgba(168,85,247,0.5)]",
                        "active:scale-95"
                    )}
                    style={{
                        clipPath:
                            "polygon(8% 0, 100% 0, 100% 78%, 94% 100%, 0 100%, 0 22%)",
                    }}
                >
                    <span className="relative z-10">← Sair do Jogo</span>

                    {/* [UPGRADE] brilho atravessando o botão no hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/20 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
                </button>
            </div>

            {/* Title */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-center">
                <div className="relative px-10">
                    {/* [VISUAL] aura atrás do título */}
                    <div className="absolute inset-x-0 top-1/2 h-12 -translate-y-1/2 bg-purple-500/10 blur-2xl" />

                    <h1
                        className="relative font-display text-4xl md:text-6xl font-black uppercase italic tracking-[0.1em] text-white leading-none"
                        style={{
                            // [UPGRADE] glow mais forte no CLASH CARDS
                            textShadow:
                                "0 0 12px #fff, 0 0 30px #a855f7, 0 0 80px #3b82f6",
                            WebkitTextStroke: "1px rgba(168,85,247,0.28)",
                        }}
                    >
                        Clash Cards
                    </h1>

                    <p
                        className="relative mt-2 font-display text-sm md:text-lg uppercase tracking-[0.65em] text-purple-300"
                        style={{
                            textShadow:
                                "0 0 10px rgba(168,85,247,0.9), 0 0 28px rgba(147,51,234,0.6)",
                        }}
                    >
                        Jujutsu Kaisen
                    </p>

                    <p className="relative mt-1 font-display text-xs uppercase tracking-[0.55em] text-purple-400/70">
                        呪術廻戦
                    </p>
                </div>
            </div>

            {/* Player Panel */}
            <HudPanel
                side="player"
                label="Player"
                cards={playerCards}
                active={turn === "player" && phase !== "gameover"}
            />

            {/* CPU Panel */}
            <HudPanel
                side="cpu"
                label="CPU"
                cards={cpuCards}
                active={turn === "cpu" && phase !== "gameover"}
            />

            {/* Round Counter */}
            <div className="absolute top-[180px] left-1/2 -translate-x-1/2">
                <JujutsuRoundCounter round={round} />
            </div>
        </div>
    );
}

interface HudPanelProps {
    side: "player" | "cpu";
    label: string;
    cards: number;
    active: boolean;
}

function HudPanel({ side, label, cards, active }: HudPanelProps) {
    const isPlayer = side === "player";
    const color = isPlayer ? "#1aa0ff" : "#ff3a32";

    return (
        <div
            className={cn(
                "absolute top-[118px] w-[500px]",
                isPlayer ? "left-14" : "right-14"
            )}
        >
            <motion.div
                animate={{
                    boxShadow: active
                        ? `0 0 34px ${color}66, inset 0 0 30px ${color}22`
                        : `0 0 16px ${color}33, inset 0 0 18px ${color}11`,
                }}
                transition={{ duration: 0.35 }}
                className={cn(
                    "relative h-[100px] border backdrop-blur-md overflow-hidden rounded-xl",
                    isPlayer ? "border-blue-500/60" : "border-red-500/60"
                )}
                style={{
                    background: `
                        radial-gradient(circle at ${isPlayer ? "12%" : "88%"} 50%, ${color}22 0%, transparent 42%),
                        linear-gradient(180deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.96) 100%)
                    `,
                }}
            >
                <div
                    className="absolute top-0 h-px w-full"
                    style={{
                        background: isPlayer
                            ? `linear-gradient(to right, ${color}, ${color}88, transparent)`
                            : `linear-gradient(to left, ${color}, ${color}88, transparent)`,
                    }}
                />

                <div
                    className="absolute bottom-0 h-[2px] w-full"
                    style={{
                        background: isPlayer
                            ? `linear-gradient(to right, ${color}, transparent)`
                            : `linear-gradient(to left, ${color}, transparent)`,
                    }}
                />

                {/* [LAYOUT FIX] Player e CPU com ordem correta */}
                <div
                    className={cn(
                        "relative z-10 h-full grid items-center px-6",
                        isPlayer
                            ? "grid-cols-[78px_112px_1px_1fr]"
                            : "grid-cols-[1fr_1px_128px_78px]"
                    )}
                >
                    {isPlayer ? (
                        <>
                            <HudIcon color={color} side={side} />

                            <HudCardCount
                                label={label}
                                cards={cards}
                                color={color}
                                align="left"
                            />

                            <HudDivider color={color} />

                            <FlameMeter cards={cards} color={color} side={side} />
                        </>
                    ) : (
                        <>
                            <FlameMeter cards={cards} color={color} side={side} />

                            <HudDivider color={color} />

                            <HudCardCount
                                label={label}
                                cards={cards}
                                color={color}
                                align="right"
                            />

                            <HudIcon color={color} side={side} />
                        </>
                    )}
                </div>
            </motion.div>

            {/* Turn Label - mais puxado para o centro */}
            <div
                className={cn(
                    "relative -mt-px w-[170px] h-[26px] bg-black/75 border backdrop-blur-md flex items-center gap-2 px-7 rounded-lg",
                    isPlayer
                        ? "ml-[280px] border-blue-500/45"
                        : "ml-auto mr-[280px] border-red-500/45 justify-end"
                )}
                style={{
                    clipPath: "none",
                    boxShadow: active ? `0 0 16px ${color}55` : undefined,
                }}
            >
                <span
                    className={cn("w-2 h-2 rounded-full", active && "animate-pulse")}
                    style={{
                        backgroundColor: color,
                        boxShadow: active ? `0 0 20px ${color}` : undefined,
                    }}
                />

                <span
                    className="font-display text-xs uppercase tracking-[0.12em]"
                    style={{ color }}
                >
                    {isPlayer ? "Seu Turno" : "CPU Turno"}
                </span>
            </div>
        </div>
    );
}

interface HudIconProps {
    color: string;
    side: "player" | "cpu";
}

function HudIcon({ color, side }: HudIconProps) {
    const isPlayer = side === "player";

    return (
        <div
            className={cn(
                "w-16 h-16 rounded-full border flex items-center justify-center text-3xl font-black",
                side === "cpu" && "mr-2",
                side === "player" && "ml-2"
            )}
            style={{
                borderColor: `${color}aa`,
                color,
                boxShadow: `0 0 22px ${color}66, inset 0 0 18px ${color}30`,
                textShadow: `0 0 12px ${color}`,
            }}
        >
            {isPlayer ? "◎" : "✦"}
        </div>
    );
}


interface HudCardCountProps {
    label: string;
    cards: number;
    color: string;
    align: "left" | "right";
}

function HudCardCount({ label, cards, color, align }: HudCardCountProps) {
    return (
        <div
            className={cn(
                "flex flex-col justify-center",
                align === "right"
                    ? "items-center -translate-x"
                    : "items-center translate-x"
            )}
        >
            <p
                className="font-display text-lg font-black uppercase tracking-[0.12em] leading-none"
                style={{
                    color,
                    textShadow: `0 0 12px ${color}`,
                }}
            >
                {label}
            </p>

            <p className="mt-1 font-display text-[2.1rem] font-black text-white leading-[0.82]">
                {cards}
            </p>

            <p className="font-display text-[10px] uppercase tracking-[0.18em] text-white/60 -mt-[1px]">
                Cards
            </p>
        </div>
    );
}

interface HudDividerProps {
    color: string;
}

function HudDivider({ color }: HudDividerProps) {
    return (
        <div
            className="h-[70px] w-px"
            style={{
                background: `linear-gradient(to bottom, transparent, ${color}77, transparent)`,
            }}
        />
    );
}

interface FlameMeterProps {
    cards: number;
    color: string;
    side: "player" | "cpu";
}

function FlameMeter({ cards, color, side }: FlameMeterProps) {
    const isPlayer = side === "player";

    const MAX_VISIBLE = 30;
    const PER_ROW = 15;

    const visibleCount = Math.min(cards, MAX_VISIBLE);
    const overflow = cards - MAX_VISIBLE;

    const rows = Math.ceil(visibleCount / PER_ROW);

    return (
        <div
            className={cn(
                "flex flex-col gap-[4px]",
                isPlayer ? "items-start pl-5" : "items-end pr-5"
            )}
        >
            {Array.from({ length: rows }).map((_, rowIndex) => {
                const start = rowIndex * PER_ROW;
                const end = start + PER_ROW;

                return (
                    <div
                        key={rowIndex}
                        className={cn(
                            "flex items-center gap-[4px]",
                            isPlayer ? "justify-start" : "justify-end"
                        )}
                    >
                        {Array.from({ length: PER_ROW }).map((_, i) => {
                            const index = start + i;
                            const filled = index < visibleCount;

                            return (
                                <div
                                    key={i}
                                    className="relative h-[18px] w-[10px]"
                                    style={{
                                        filter: filled
                                            ? `drop-shadow(0 0 6px ${color})`
                                            : undefined,
                                        opacity: filled ? 1 : 0.15,
                                    }}
                                >
                                    {/* chama */}
                                    <div
                                        className="absolute left-1/2 top-[2px] h-[13px] w-[9px] -translate-x-1/2 rounded-[10px_10px_10px_2px]"
                                        style={{
                                            background: filled
                                                ? `linear-gradient(180deg, #fff 0%, ${color} 40%, transparent 100%)`
                                                : "rgba(255,255,255,0.15)",
                                            transform:
                                                "translateX(-50%) rotate(45deg)",
                                            boxShadow: filled
                                                ? `0 0 8px ${color}`
                                                : undefined,
                                        }}
                                    />

                                    {/* núcleo */}
                                    {filled && (
                                        <div
                                            className="absolute left-1/2 top-[5px] h-[6px] w-[4px] -translate-x-1/2 rounded-[8px_8px_8px_2px]"
                                            style={{
                                                background: `linear-gradient(180deg, white, ${color})`,
                                                transform:
                                                    "translateX(-50%) rotate(45deg)",
                                            }}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                );
            })}

            {/* Overflow */}
            {overflow > 0 && (
                <div
                    className="font-display text-[10px] tracking-wider"
                    style={{
                        color,
                        textShadow: `0 0 8px ${color}`,
                    }}
                >
                    +{overflow}
                </div>
            )}
        </div>
    );
}