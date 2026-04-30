import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Turn } from "@/hooks/useGameLogic";
import playerEmblem from "@/assets/saints-player-emblem.png";
import cpuEmblem from "@/assets/saints-cpu-emblem.png";

interface SaintsHUDProps {
  playerCards: number;
  cpuCards: number;
  round: number;
  turn: Turn;
  onExit: () => void;
}

export function SaintsHUD({
  playerCards,
  cpuCards,
  round,
  turn,
  onExit,
}: SaintsHUDProps) {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none">
      {/* Exit */}
      <button
        onClick={onExit}
        className={cn(
          "pointer-events-auto absolute left-[3.5%] top-[3.5%]",
          "rounded-lg border border-yellow-400/35 bg-black/45 px-5 py-2",
          "font-display text-[11px] uppercase tracking-[0.18em] text-yellow-100/80",
          "backdrop-blur-md transition-all duration-300",
          "hover:border-yellow-300/70 hover:bg-yellow-400/10 hover:text-yellow-200"
        )}
      >
        ← Sair do Jogo
      </button>

      {/* Title */}
      <div className="absolute left-1/2 top-[2.2%] -translate-x-1/2 text-center">
        <h1
          className="font-display text-[64px] font-black uppercase italic tracking-[0.13em] text-yellow-200 leading-none"
          style={{
            textShadow:
              "0 0 8px rgba(250,204,21,0.95), 0 0 24px rgba(250,204,21,0.58), 0 0 54px rgba(250,204,21,0.28)",
          }}
        >
          Clash Cards
        </h1>

        <p className="mt-2 font-display text-[15px] uppercase tracking-[0.48em] text-yellow-100/70">
          Saints Edition
        </p>
      </div>

      {/* Player HUD */}
      <SaintsPanel
        side="player"
        label="Player"
        cards={playerCards}
        active={turn === "player"}
      />

      {/* CPU HUD */}
      <SaintsPanel
        side="cpu"
        label="CPU"
        cards={cpuCards}
        active={turn === "cpu"}
      />

      {/* Round */}
      <motion.div
        key={round}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        className="absolute left-[47.6%] top-[15%] -translate-x-1/2"
      >
        <div className="relative flex h-[70px] w-[90px] flex-col items-center justify-center">

          {/* Base */}
          <div className="absolute inset-0 rounded-xl bg-black/65 backdrop-blur-md border border-yellow-400/40" />

          {/* Glow interno */}
          <div className="absolute inset-[2px] rounded-lg border border-yellow-300/20" />

          {/* Glow externo */}
          <div className="absolute inset-0 rounded-xl shadow-[0_0_18px_rgba(250,204,21,0.25)]" />

          {/* Label */}
          <span className="relative z-10 font-display text-[9px] uppercase tracking-[0.26em] text-yellow-200/75">
            Rodada
          </span>

          {/* Número */}
          <span
            className="relative z-10 font-display text-[28px] font-black text-yellow-300 leading-none"
            style={{
              textShadow:
                "0 0 8px rgba(250,204,21,0.9), 0 0 18px rgba(250,204,21,0.5)",
            }}
          >
            {round}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

interface SaintsPanelProps {
  side: "player" | "cpu";
  label: string;
  cards: number;
  active: boolean;
}

function SaintsPanel({ side, label, cards, active }: SaintsPanelProps) {
  // Define se o painel é do Player ou da CPU
  const isPlayer = side === "player";

  // Cor principal de cada lado
  const color = isPlayer ? "#1aa0ff" : "#ff3a32";

  // Emblema correspondente
  const emblem = isPlayer ? playerEmblem : cpuEmblem;

  // Texto do indicador de turno
  const turnLabel = isPlayer ? "• Seu turno" : "• Turno CPU";

  return (
    <div
      className={cn(
        // Posição e largura geral do painel
        "absolute top-[9%] w-[230px]",
        isPlayer ? "left-[18%]" : "right-[18%]"
      )}
    >
      <motion.div
        // Destaque visual quando é o turno ativo
        animate={{
          opacity: active ? 1 : 0.86,
          scale: active ? 1.015 : 1,
        }}
        transition={{ duration: 0.25 }}
        className="relative h-[68px] overflow-hidden rounded-lg border bg-black/65 backdrop-blur-md"
        style={{
          borderColor: active ? `${color}cc` : `${color}70`,
          boxShadow: active
            ? `0 0 28px ${color}88, 0 0 54px ${color}33, inset 0 0 18px ${color}28`
            : `0 0 10px ${color}30, inset 0 0 10px ${color}12`,
        }}
      >
        {/* Borda interna fina */}
        <div
          className="absolute inset-[2px] rounded-md border"
          style={{
            borderColor: active ? `${color}55` : `${color}20`,
          }}
        />

        {/* Glow radial no lado do ícone */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${isPlayer ? "18%" : "82%"
              } 50%, ${color}${active ? "30" : "18"}, transparent 62%)`,
          }}
        />

        {/* Conteúdo interno */}
        <div
          className={cn(
            "relative z-10 flex h-full items-center gap-2 px-3",
            isPlayer ? "justify-start" : "justify-end"
          )}
        >
          {isPlayer ? (
            <>
              {/* Player: Ícone > Dados > Indicador */}
              <PanelIcon emblem={emblem} color={color} />

              <div className="translate-x-[8px]">
                <PanelInfo
                  label={label}
                  cards={cards}
                  color={color}
                  align="left"
                />
              </div>

              <div className="ml-auto translate-x-[2px]">
                <TurnIndicator active={active} label={turnLabel} color={color} />
              </div>
            </>
          ) : (
            <>
              {/* CPU: Indicador > Dados > Ícone */}
              <TurnIndicator active={active} label={turnLabel} color={color} />

              <PanelInfo
                label={label}
                cards={cards}
                color={color}
                align="right"
              />

              <PanelIcon emblem={emblem} color={color} />
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function PanelIcon({ emblem, color }: { emblem: string; color: string }) {
  return (
    <div
      className="flex h-[42px] w-[42px] shrink-0 items-center justify-center"
      style={{
        filter: `drop-shadow(0 0 8px ${color})`,
      }}
    >
      <img
        src={emblem}
        alt=""
        className="h-full w-full object-contain"
        draggable={false}
      />
    </div>
  );
}

function PanelInfo({
  label,
  cards,
  color,
  align,
}: {
  label: string;
  cards: number;
  color: string;
  align: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "flex w-[68px] flex-col justify-center leading-none",
        align === "left" ? "items-start" : "items-end"
      )}
    >
      <span
        className={cn(
          "font-display text-[12px] font-black uppercase tracking-[0.14em]",
          align === "right" ? "self-center" : ""
        )}
        style={{
          color,
          textShadow: `0 0 8px ${color}`,
        }}
      >
        {label}
      </span>

      <div className={cn("mt-[3px] flex w-full flex-col", align === "left" ? "items-center" : "items-center")}>
        <span className="font-display text-[24px] font-black leading-none text-white">
          {cards}
        </span>

        <span className="mt-[2px] font-display text-[7px] uppercase tracking-[0.14em] text-white/50">
          Cards
        </span>
      </div>
    </div>
  );
}

function TurnIndicator({
  active,
  label,
  color,
}: {
  active: boolean;
  label: string;
  color: string;
}) {
  return (
    <div
      className={cn(
        "flex min-w-[68px] items-center justify-center gap-1.5",
        active ? "opacity-100" : "opacity-0"
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: color,
          boxShadow: `0 0 8px ${color}`,
        }}
      />

      <span
        className="font-display text-[8px] uppercase tracking-[0.08em] whitespace-nowrap"
        style={{
          color,
          textShadow: `0 0 8px ${color}`,
        }}
      >
        {label.replace("• ", "")}
      </span>
    </div>
  );
}