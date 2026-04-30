import { cn } from "@/lib/utils";

interface FootballInfoPanelProps {
  playerScore: number;
  cpuScore: number;
  round: number;
  maxRounds: number;
  pointsToWin: number;
}

export function FootballInfoPanel({
  playerScore,
  cpuScore,
  round,
  maxRounds,
  pointsToWin,
}: FootballInfoPanelProps) {
  const currentRound = Math.min(round + 1, maxRounds);
  const scoreText = `${playerScore} - ${cpuScore}`;

  return (
    <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
      <div
        className={cn(
          "w-[760px] max-w-[90vw]",
          "rounded-[18px] border border-white/10",
          "bg-black/22 backdrop-blur-[3px]",
          "shadow-[0_0_18px_rgba(0,0,0,0.22)]"
        )}
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch">
          {/* Left block */}
          <div className="flex items-center gap-4 px-6 py-4">
            {/* Icon */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/5">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-green-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 21h8" />
                <path d="M12 17v4" />
                <path d="M7 4h10" />
                <path d="M17 4h2v3a7 7 0 0 1-14 0V4h2" />
                <path d="M5 9H3a2 2 0 0 1-2-2V5h4" />
                <path d="M19 9h2a2 2 0 0 0 2-2V5h-4" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="font-display text-[0.92rem] font-bold uppercase tracking-[0.12em] text-green-300">
                Condição de Vitória
              </span>
              <span className="font-body text-[1rem] text-white/92">
                {pointsToWin} pontos - Melhor de {maxRounds} rounds
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="my-4 w-px bg-white/12" />

          {/* Right block */}
          <div className="flex items-center gap-4 px-6 py-4">
            {/* Icon */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/5">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-green-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M8 5v14" />
                <path d="M16 5v14" />
                <path d="M3 12h18" />
                <circle cx="12" cy="12" r="2.2" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="font-display text-[0.92rem] font-bold uppercase tracking-[0.12em] text-green-300">
                Placar Atual
              </span>
              <span className="font-display text-[1.7rem] leading-none font-black text-white tabular-nums">
                {scoreText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}