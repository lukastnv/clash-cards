import { cn } from "@/lib/utils";
import type { Turn } from "@/hooks/useGameLogic";

interface ScoreboardProps {
  playerScore: number;
  cpuScore: number;
  round: number;
  maxRounds: number;
  turn: Turn;
}

export function Scoreboard({
  playerScore,
  cpuScore,
  round,
  maxRounds,
  turn,
}: ScoreboardProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      {/* Main scoreboard */}
      <div className="relative w-[600px] max-w-[90vw] h-[92px]">
        {/* SVG frame */}
        <svg
          viewBox="0 0 600 92"
          className="absolute inset-0 w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Main shape */}
            <linearGradient id="scoreFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,14,28,0.42)" />
              <stop offset="20%" stopColor="rgba(0,18,34,0.08)" />
              <stop offset="38%" stopColor="rgba(0,0,0,0.56)" />
              <stop offset="50%" stopColor="rgba(0,0,0,0.78)" />
              <stop offset="62%" stopColor="rgba(0,0,0,0.56)" />
              <stop offset="80%" stopColor="rgba(0,8,8,0.08)" />
              <stop offset="100%" stopColor="rgba(0,8,8,0.42)" />
            </linearGradient>

            {/* Side color glows */}
            <linearGradient id="leftGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,110,220,0.36)" />
              <stop offset="18%" stopColor="rgba(0,130,245,0.22)" />
              <stop offset="42%" stopColor="rgba(0,162,255,0.14)" />
              <stop offset="75%" stopColor="rgba(0,162,255,0.10)" />
              <stop offset="100%" stopColor="rgba(0,162,255,0.02)" />
            </linearGradient>

            <linearGradient id="rightGlow" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(200,20,20,0.36)" />
              <stop offset="18%" stopColor="rgba(230,28,28,0.22)" />
              <stop offset="42%" stopColor="rgba(255,43,43,0.14)" />
              <stop offset="75%" stopColor="rgba(255,43,43,0.10)" />
              <stop offset="100%" stopColor="rgba(255,43,43,0.02)" />
            </linearGradient>

            {/* Neon border */}
            <linearGradient id="scoreStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00a8ff" />
              <stop offset="30%" stopColor="#00a8ff" />
              <stop offset="45%" stopColor="rgba(180,220,255,0.34)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="55%" stopColor="rgba(255,210,210,0.34)" />
              <stop offset="70%" stopColor="#ff2f2f" />
              <stop offset="100%" stopColor="#ff2f2f" />
            </linearGradient>

            {/* Filters */}
            <filter id="outerGlow" x="-12%" y="-45%" width="124%" height="190%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="blueGlow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="
                  0 0 0 0 0
                  0 0 0 0 0.65
                  0 0 0 0 1
                  0 0 0 0.9 0"
              />
            </filter>

            <filter id="redGlow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="
                  0 0 0 0 1
                  0 0 0 0 0.12
                  0 0 0 0 0.12
                  0 0 0 0.9 0"
              />
            </filter>
          </defs>

          {/* Main body shape */}
          <path
            d="M24,8
            H580
            Q590,8 586,18
            L566,80
            Q564,84 556,84
            H48
            Q38,84 36,80
            L12,18
            Q8,8 24,8
            Z"
            fill="url(#scoreFill)"
          />

          {/* Left color wash */}
          <path
            d="M24,8
            H176
            L186,84
            H48
            Q38,84 36,80
            L12,18
            Q8,8 24,8
            Z"
            fill="url(#leftGlow)"
          />

          {/* Right color wash */}
          <path
            d="M430,8
            H580
            Q590,8 586,18
            L566,80
            Q564,84 556,84
            H420
            Z"
            fill="url(#rightGlow)"
          />

          {/* Outer neon frame */}
          <path
            d="M24,8
            H580
            Q590,8 586,18
            L566,80
            Q564,84 556,84
            H48
            Q38,84 36,80
            L12,18
            Q8,8 24,8
            Z"
            fill="none"
            stroke="url(#scoreStroke)"
            strokeWidth="2.2"
            filter="url(#outerGlow)"
          />

          {/* Extra left top glow */}
          <path
            d="M32,8 H86"
            stroke="#00a2ff"
            strokeWidth="1.2"
            filter="url(#blueGlow)"
          />

          {/* Extra right top glow */}
          <path
            d="M518,8 H576"
            stroke="#ff2b2b"
            strokeWidth="1.2"
            filter="url(#redGlow)"
          />
        </svg>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div
            className="flex items-center justify-center gap-7 md:gap-8"
            style={{ transform: "translateX(-23px)" }}
          >
            <span
              className={cn(
                "font-display text-[1rem] md:text-[1.05rem] uppercase tracking-[0.16em] font-bold",
                "text-[#1493ff]"
              )}
              style={{
                textShadow: "0 0 10px rgba(20,147,255,0.42)",
              }}
            >
              PLAYER
            </span>

            <span
              className="font-display text-[3.55rem] md:text-[3.8rem] leading-none font-black text-white"
              style={{
                textShadow: "0 0 8px rgba(255,255,255,0.18)",
              }}
            >
              {playerScore}
            </span>

            <span className="font-display text-[2rem] md:text-[2.2rem] font-black text-white/80 tracking-[0.08em]">
              VS
            </span>

            <span
              className="font-display text-[3.55rem] md:text-[3.8rem] leading-none font-black text-white"
              style={{
                textShadow: "0 0 8px rgba(255,255,255,0.18)",
              }}
            >
              {cpuScore}
            </span>

            <span
              className={cn(
                "font-display text-[1rem] md:text-[1.05rem] uppercase tracking-[0.16em] font-bold",
                "text-[#ff3a32]"
              )}
              style={{
                textShadow: "0 0 10px rgba(255,58,50,0.42)",
              }}
            >
              CPU
            </span>
          </div>
        </div>
      </div>

      {/* Round badge */}
      <div
        className="relative px-7 py-2.5 rounded-[16px] border border-green-400/80 bg-black/18 backdrop-blur-[2px]"
        style={{
          boxShadow: "0 0 8px rgba(74, 222, 128, 0.16)",
        }}
      >
        <div className="absolute inset-0 rounded-[16px] border border-green-300/20 pointer-events-none" />
        <div className="text-center relative z-10">
          <div
            className="font-display text-[0.72rem] uppercase tracking-[0.32em] text-green-300 font-bold"
            style={{ textShadow: "0 0 6px rgba(74,222,128,0.18)" }}
          >
            ROUND
          </div>
          <div
            className="font-display text-[1.65rem] leading-none font-black text-green-200"
            style={{ textShadow: "0 0 8px rgba(74,222,128,0.16)" }}
          >
            {round} / {maxRounds}
          </div>
        </div>
      </div>

      {/* Turn indicator */}
      <div className="flex items-center gap-1.5">
        <div
          className="w-2.5 h-2.5 rounded-full bg-green-400"
          style={{
            boxShadow: "0 0 8px rgba(74, 222, 128, 0.35)",
          }}
        />
        <span
          className="font-display text-[0.92rem] font-bold tracking-[0.08em] text-green-300 uppercase"
          style={{
            textShadow: "0 0 6px rgba(74, 222, 128, 0.16)",
          }}
        >
          {turn === "player" ? "Seu Turno" : "CPU Turno"}
        </span>
      </div>
    </div>
  );
}