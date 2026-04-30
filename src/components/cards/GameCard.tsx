import { type CardData, type Attribute, TIER_LABELS } from "@/data/cards";
import { type GameTheme } from "@/data/themeTypes";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GameCardProps {
  card: CardData;
  theme: GameTheme;
  hidden?: boolean;
  selectedAttribute?: Attribute | null;
  onSelectAttribute?: (attr: Attribute) => void;
  interactive?: boolean;
  highlightResult?: "win" | "lose" | "draw" | null;
  team?: "player" | "cpu" | null;
}

const tierStyles: Record<string, string> = {
  bronze: "from-amber-700/60 via-amber-900/40 to-amber-950/60 border-amber-600/50",
  silver: "from-slate-300/30 via-slate-500/20 to-slate-700/40 border-slate-400/50",
  gold: "from-yellow-400/40 via-amber-500/30 to-yellow-700/50 border-yellow-400/60",
  divine: "from-purple-400/40 via-violet-600/30 to-purple-900/50 border-purple-400/60",
  judge: "from-red-900/60 via-orange-800/40 to-red-950/70 border-red-700/60",
  specter: "from-slate-900/70 via-purple-900/50 to-black/80 border-purple-800/60",
};

const tierGlow: Record<string, string> = {
  bronze: "shadow-[0_0_15px_hsla(30,60%,45%,0.3)]",
  silver: "shadow-[0_0_15px_hsla(220,10%,70%,0.3)]",
  gold: "shadow-[0_0_20px_hsla(43,100%,50%,0.4)]",
  divine: "shadow-[0_0_20px_hsla(270,80%,65%,0.4)]",
  judge: "shadow-[0_0_25px_hsla(0,80%,40%,0.5)]",
  specter: "shadow-[0_0_25px_hsla(280,70%,30%,0.6)]",

  "classe-4": "shadow-[0_0_12px_rgba(148,163,184,0.25)]",
  "classe-3": "shadow-[0_0_14px_rgba(59,130,246,0.3)]",
  "classe-2": "shadow-[0_0_16px_rgba(139,92,246,0.35)]",
  "classe-1": "shadow-[0_0_18px_rgba(239,68,68,0.35)]",
  "classe-especial": "shadow-[0_0_24px_rgba(168,85,247,0.45)]",
};

const tierBadgeColor: Record<string, string> = {
  bronze: "bg-amber-700 text-amber-100",
  silver: "bg-slate-400 text-slate-900",
  gold: "bg-yellow-500 text-yellow-950",
  divine: "bg-purple-500 text-purple-100",
  judge: "bg-red-800 text-red-100",
  specter: "bg-slate-900 text-purple-200",

  "classe-4": "bg-slate-600 text-slate-100",
  "classe-3": "bg-blue-700 text-blue-100",
  "classe-2": "bg-violet-700 text-violet-100",
  "classe-1": "bg-red-700 text-red-100",
  "classe-especial": "bg-purple-600 text-purple-100 shadow-[0_0_12px_rgba(168,85,247,0.55)]",
};

const getTierLabel = (tier: string) => {
  const labels: Record<string, string> = {
    bronze: "Bronze",
    silver: "Prata",
    gold: "Ouro",
    divine: "Divino",
    judge: "Juiz",
    specter: "Espectro",
    legendary: "Lendário",

    "classe-4": "Classe 4",
    "classe-3": "Classe 3",
    "classe-2": "Classe 2",
    "classe-1": "Classe 1",
    "classe-especial": "Especial",
  };

  return labels[tier] ?? tier;
};

export function GameCard({ card, theme, hidden, selectedAttribute, onSelectAttribute, interactive, highlightResult, team }: GameCardProps) {
  const isFootballTheme = theme.id === "football";
  const isJujutsuTheme = theme.id === "jujutsu";
  const isPlayerTeam = team === "player";
  const isCpuTeam = team === "cpu";
  const teamColor = isPlayerTeam ? "#1aa0ff" : isCpuTeam ? "#ff3a32" : "#a855f7";

  if (hidden) {
    return (
      <motion.div
        initial={{ opacity: 0, rotateY: -8, scale: 0.92 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={cn(
          "w-[240px] h-[360px] md:w-[280px] md:h-[420px]",
          "relative overflow-hidden flex items-center justify-center",
          isJujutsuTheme ? "rounded-2xl" : "rounded-[18px]",
          isJujutsuTheme
            ? "bg-[linear-gradient(180deg,rgba(10,5,18,0.96),rgba(3,2,8,0.98))] border border-red-500/70 shadow-[0_0_32px_rgba(255,58,50,0.36),inset_0_0_34px_rgba(127,29,29,0.25)]"
            : "bg-[linear-gradient(180deg,rgba(6,10,20,0.92),rgba(3,6,14,0.96))] border border-red-500/70 shadow-[0_0_18px_rgba(255,45,45,0.28)]"
        )}
        style={undefined}
      >
        {/* [JUJUTSU HIDDEN] textura diagonal escura */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 13px)",
          }}
        />

        {/* [JUJUTSU HIDDEN] aura vermelha da CPU */}
        {isJujutsuTheme && (
          <>
            <div className="absolute -right-16 top-10 h-44 w-44 rounded-full bg-red-500/20 blur-3xl" />
            <div className="absolute -left-16 bottom-10 h-44 w-44 rounded-full bg-purple-500/18 blur-3xl" />

            <div className="absolute inset-[7px] rounded-xl border border-red-400/30 pointer-events-none" />

            <motion.div
              className="absolute inset-0"
              animate={{ opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background:
                  "radial-gradient(circle, rgba(255,58,50,0.22), transparent 58%)",
              }}
            />
          </>
        )}

        {!isJujutsuTheme && (
          <>
            <div className="absolute inset-[6px] rounded-[14px] border border-red-400/25 pointer-events-none" />
            <div className="absolute inset-0 rounded-[18px] shadow-[inset_0_0_20px_rgba(255,40,40,0.12)] pointer-events-none" />
          </>
        )}

        <div
          className={cn(
            "relative z-10 font-display select-none",
            isJujutsuTheme
              ? "text-7xl md:text-8xl text-red-300/80"
              : "text-5xl md:text-6xl text-white/75 tracking-widest"
          )}
          style={
            isJujutsuTheme
              ? {
                textShadow:
                  "0 0 14px rgba(255,58,50,0.95), 0 0 42px rgba(168,85,247,0.55)",
              }
              : undefined
          }
        >
          ?
        </div>

        <div
          className={cn(
            "absolute bottom-4 left-0 right-0 text-center font-display uppercase",
            isJujutsuTheme
              ? "text-sm text-red-300 tracking-[0.35em]"
              : "text-lg text-red-400 tracking-[0.12em]"
          )}
          style={{ textShadow: "0 0 10px rgba(255,58,50,0.5)" }}
        >
          CPU
        </div>

        {isJujutsuTheme && (
          <div className="absolute top-4 left-0 right-0 text-center font-display text-[10px] text-purple-300/65 tracking-[0.45em] uppercase">
            Cursed Entity
          </div>
        )}
      </motion.div>
    );
  }

  const resultBorder = highlightResult === "win"
    ? "ring-2 ring-win shadow-[0_0_25px_hsla(145,70%,45%,0.4)]"
    : highlightResult === "lose"
      ? "ring-2 ring-lose shadow-[0_0_25px_hsla(0,75%,55%,0.4)]"
      : highlightResult === "draw"
        ? "ring-2 ring-draw shadow-[0_0_25px_hsla(43,100%,50%,0.3)]"
        : "";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale:
          highlightResult === "win"
            ? 1.08
            : highlightResult === "lose"
              ? 0.94
              : 1,
        filter:
          highlightResult === "lose"
            ? "brightness(0.7)"
            : "brightness(1)",
      }}
      style={undefined}

      whileHover={{ scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "w-[240px] h-[360px] md:w-[280px] md:h-[420px]",
        isJujutsuTheme ? "rounded-2xl" : "rounded-[18px]",
        "relative overflow-hidden flex flex-col",
        isJujutsuTheme
          ? "bg-[linear-gradient(180deg,rgba(9,5,18,0.96),rgba(2,2,8,0.98))] border"
          : "bg-gradient-to-br",
        isFootballTheme
          ? "bg-[linear-gradient(180deg,rgba(6,10,20,0.96),rgba(3,6,14,0.98))] border"
          : isJujutsuTheme
            ? isPlayerTeam
              ? "border-blue-400/80 shadow-[0_0_28px_rgba(26,160,255,0.34),inset_0_0_24px_rgba(26,160,255,0.12)]"
              : "border-red-500/80 shadow-[0_0_28px_rgba(255,58,50,0.34),inset_0_0_24px_rgba(255,58,50,0.12)]"
            : tierStyles[card.tier],
        isFootballTheme
          ? isPlayerTeam
            ? "border-blue-500/80 shadow-[0_0_18px_rgba(0,162,255,0.26)]"
            : "border-red-500/80 shadow-[0_0_18px_rgba(255,43,43,0.26)]"
          : isJujutsuTheme
            ? ""
            : tierGlow[card.tier],
        resultBorder
      )}
    >
      {/* Enhanced dual-layer border for Football cards */}
      {isFootballTheme && (
        <>
          <div
            className={cn(
              "absolute inset-0 rounded-[18px] border-[1.5px] z-20 pointer-events-none",
              isPlayerTeam ? "border-[#1aa0ff]" : "border-[#ff3a32]"
            )}
            style={{
              boxShadow: isPlayerTeam
                ? "0 0 14px rgba(26,160,255,0.42), inset 0 0 14px rgba(26,160,255,0.08)"
                : "0 0 14px rgba(255,58,50,0.42), inset 0 0 14px rgba(255,58,50,0.08)",
            }}
          />
          <div
            className={cn(
              "absolute inset-[5px] rounded-[14px] border-[2px] z-20 pointer-events-none",
              isPlayerTeam ? "border-[#7fd0ff]/18" : "border-[#ff8a84]/18"
            )}
          />
        </>
      )}

      {/* [JUJUTSU STYLE] borda dupla angular + aura por time */}
      {isJujutsuTheme && (
        <>
          <div
            className="absolute inset-[1px] z-20 pointer-events-none border rounded-2xl"
            style={{
              borderColor: `${teamColor}cc`,
              boxShadow: `0 0 18px ${teamColor}88, inset 0 0 18px ${teamColor}22`,
            }}
          />

          <div
            className="absolute inset-[6px] z-20 pointer-events-none border rounded-xl"
            style={{
              borderColor: `${teamColor}33`,
            }}
          />

          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background: `
          radial-gradient(circle at ${isPlayerTeam ? "25%" : "75%"} 18%, ${teamColor}33, transparent 35%),
          linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85) 100%)
        `,
            }}
          />

          <motion.div
            className="absolute inset-0 z-[2] pointer-events-none"
            animate={{ opacity: [0.18, 0.38, 0.18] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background: `radial-gradient(circle, ${teamColor}22, transparent 62%)`,
            }}
          />
        </>
      )}

      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent bg-[length:200%_100%] animate-shimmer pointer-events-none z-10" />

      {/* Tier badge */}
      <div className={cn(
        "absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full font-display text-[10px] tracking-wider uppercase",
        isFootballTheme
          ? isPlayerTeam
            ? "bg-blue-600/90 text-blue-100 border border-blue-400/60 shadow-[0_0_10px_hsla(210,80%,50%,0.4)]"
            : "bg-red-600/90 text-red-100 border border-red-400/60 shadow-[0_0_10px_hsla(0,84%,60%,0.4)]"
          : isJujutsuTheme
            ? isPlayerTeam
              ? "bg-blue-950/90 text-blue-200 border border-blue-400/70 shadow-[0_0_14px_rgba(26,160,255,0.45)]"
              : "bg-red-950/90 text-red-200 border border-red-400/70 shadow-[0_0_14px_rgba(255,58,50,0.45)]"
            : tierBadgeColor[card.tier]
      )}>
        {getTierLabel(card.tier)}
      </div>

      {/* Image area - More prominent for Football */}
      <div
        className={cn(
          "relative overflow-hidden",
          isJujutsuTheme && "rounded-t-2xl",
          isFootballTheme ? "h-[58%]" : isJujutsuTheme ? "h-[67%]" : "h-[55%]"
        )}
      >
        {isFootballTheme && !hidden && (
          <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 rounded-full bg-black/55 border border-white/10 px-2 py-1">
            <span className="text-[0.9rem] leading-none">⚽</span>
            <span className="font-body text-[0.78rem] text-white/90 leading-none max-w-[110px] truncate">
              {card.name}
            </span>
          </div>
        )}

        <img
          src={card.image}
          alt={card.name}
          className={cn(
            "w-full h-full object-cover",
            isFootballTheme ? "object-cover object-top" : "object-top"
          )}
          loading="lazy"
        />

        {/* Overlay da imagem */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t",
          isFootballTheme
            ? "from-black/95 via-black/25 to-transparent"
            : isJujutsuTheme
              ? "from-black/95 via-black/25 to-transparent"
              : "from-background/90 via-transparent to-transparent"
        )} />
      </div>

      {/* Info area */}
      <div
        className={cn(
          "flex-1 px-3 pt-2 pb-2 flex flex-col relative z-10",
          isJujutsuTheme
            ? "bg-[linear-gradient(180deg,rgba(8,5,18,0.96),rgba(2,2,8,0.98))]"
            : "bg-[linear-gradient(180deg,rgba(5,8,16,0.92),rgba(2,4,10,0.96))]"
        )}
      >
        <div className="mb-0">
          <h3
            className={cn(
              "font-display font-bold leading-tight",
              isFootballTheme
                ? "text-[1.15rem] md:text-[1.3rem] text-white leading-[0.95]"
                : isJujutsuTheme
                  ? "text-[1.15rem] md:text-[1.2rem] text-white leading-none tracking-wide"
                  : "text-sm md:text-base text-foreground"
            )}
          >
            {card.name}
          </h3>

          <p
            className={cn(
              "font-body",
              isFootballTheme
                ? "text-[0.78rem] text-white/60 leading-tight"
                : isJujutsuTheme
                  ? "text-[12px] md:text-[14px] text-white/60 leading-tight mt-1"
                  : "text-[10px] md:text-xs text-muted-foreground"
            )}
          >
            {card.title}
          </p>
        </div>

        {/* Stats */}
        {isFootballTheme ? (
          <div className="space-y-[0.01rem]">
            {theme.attributes.map((attr) => {
              const isSelected = selectedAttribute === attr;
              const isClickable = interactive && !selectedAttribute;
              const statValue = card.stats[attr];
              const maxStat = 99;
              const statPercentage = (statValue / maxStat) * 100;

              return (
                <button
                  key={attr}
                  disabled={!isClickable}
                  onClick={() => isClickable && onSelectAttribute?.(attr as any)}
                  className={cn(
                    "relative group w-full transition-all duration-200 rounded-md px-1 py-[2px]",
                    isClickable && "cursor-pointer hover:bg-yellow-400/8",
                    !isClickable && !isSelected && "cursor-default"
                  )}
                >
                  <div className="flex items-center justify-between mb-[2px]">
                    <span
                      className={cn(
                        "text-[0.8rem] font-body tracking-wide transition-colors duration-200",
                        isSelected
                          ? isPlayerTeam
                            ? "text-blue-100 font-bold"
                            : "text-red-100 font-bold"
                          : isClickable
                            ? "text-white/88 group-hover:text-yellow-300"
                            : "text-white/75"
                      )}
                    >
                      {theme.attributeLabels[attr]}
                    </span>

                    <span
                      className={cn(
                        "font-display font-bold text-[0.8rem] tabular-nums transition-colors duration-200",
                        isSelected
                          ? "text-white"
                          : isClickable
                            ? "text-white/90 group-hover:text-yellow-200"
                            : "text-white/85"
                      )}
                    >
                      {statValue}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "h-[7px] rounded-full overflow-hidden relative",
                      isSelected
                        ? isPlayerTeam
                          ? "bg-blue-900/90 border-2 border-cyan-300 shadow-[0_0_18px_rgba(20,147,255,0.9),inset_0_0_16px_rgba(20,147,255,0.35)]"
                          : "bg-red-900/90 border-2 border-red-300 shadow-[0_0_18px_rgba(255,58,50,0.9),inset_0_0_16px_rgba(255,58,50,0.35)]"
                        : isPlayerTeam
                          ? "bg-blue-950/80 border border-blue-700/25"
                          : "bg-red-950/80 border border-red-700/25"
                    )}
                  >
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        isSelected
                          ? isPlayerTeam
                            ? "bg-gradient-to-r from-cyan-300 via-blue-300 to-blue-500 shadow-[0_0_12px_rgba(20,147,255,0.9)]"
                            : "bg-gradient-to-r from-red-300 via-red-400 to-red-500 shadow-[0_0_12px_rgba(255,58,50,0.9)]"
                          : isPlayerTeam
                            ? "bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300"
                            : "bg-gradient-to-r from-red-500 via-red-400 to-red-300"
                      )}
                      style={{ width: `${statPercentage}%` }}
                    />

                    {isSelected && (
                      <>
                        <div
                          className={cn(
                            "absolute inset-0 rounded-full border",
                            isPlayerTeam
                              ? "border-blue-300/70 bg-blue-300/30"
                              : "border-red-300/70 bg-red-300/30"
                          )}
                        />
                        <div
                          className={cn(
                            "absolute inset-0 rounded-full bg-gradient-to-r",
                            isPlayerTeam
                              ? "from-blue-400/40 to-transparent"
                              : "from-red-400/40 to-transparent"
                          )}
                        />
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : isJujutsuTheme ? (
          <div className="mt-3 space-y-[4px]">
            {theme.attributes.map((attr) => {
              const isSelected = selectedAttribute === attr;
              const isClickable = interactive && !selectedAttribute;
              const statValue = card.stats[attr];

              return (
                <button
                  key={attr}
                  disabled={!isClickable}
                  onClick={() => isClickable && onSelectAttribute?.(attr as any)}
                  className={cn(
                    "relative group w-full h-[24px] rounded-md border px-2",
                    "flex items-center justify-between transition-all duration-200",
                    "bg-black/35",
                    isClickable && "cursor-pointer hover:bg-purple-500/10",
                    !isClickable && !isSelected && "cursor-default"
                  )}
                  style={{
                    borderColor: isSelected ? `${teamColor}dd` : `${teamColor}55`,
                    boxShadow: isSelected
                      ? `0 0 14px ${teamColor}88, inset 0 0 10px ${teamColor}22`
                      : `inset 0 0 8px ${teamColor}11`,
                  }}
                >
                  {/* detalhe lateral */}
                  <span
                    className="mr-2 h-3 w-3 rounded-sm border"
                    style={{
                      borderColor: `${teamColor}aa`,
                      background: `${teamColor}22`,
                      boxShadow: isSelected ? `0 0 8px ${teamColor}` : undefined,
                    }}
                  />

                  <span
                    className={cn(
                      "flex-1 text-left font-display text-[11px] uppercase tracking-[0.08em]",
                      isSelected ? "text-white" : "text-white/75",
                      isClickable && "group-hover:text-white"
                    )}
                  >
                    {theme.attributeLabels[attr]}
                  </span>

                  <span
                    className="ml-2 font-display text-[15px] font-black tabular-nums"
                    style={{
                      color: isSelected ? "#ffffff" : teamColor,
                      textShadow: `0 0 8px ${teamColor}`,
                    }}
                  >
                    {statValue}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1">
            {theme.attributes.map((attr) => {
              const isSelected = selectedAttribute === attr;
              const isClickable = interactive && !selectedAttribute;

              return (
                <button
                  key={attr}
                  disabled={!isClickable}
                  onClick={() => isClickable && onSelectAttribute?.(attr as any)}
                  className={cn(
                    "w-full flex items-center justify-between px-2 py-0.5 rounded text-xs md:text-sm font-body transition-all duration-200",
                    isSelected
                      ? "bg-primary/20 border border-primary/50 text-primary font-bold scale-[1.02]"
                      : "bg-muted/20 border border-transparent text-foreground/80",
                    isClickable && "hover:bg-primary/10 hover:border-primary/30 cursor-pointer",
                    !isClickable && !isSelected && "cursor-default"
                  )}
                >
                  <span className="tracking-wide">{theme.attributeLabels[attr]}</span>
                  <span className={cn("font-display font-bold", isSelected && "text-glow-gold")}>
                    {card.stats[attr]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div >
  );
}
