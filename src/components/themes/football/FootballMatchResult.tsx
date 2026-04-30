import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FootballMatchResultProps {
  playerScore: number;
  cpuScore: number;
  onPlayAgain: () => void;
}

export function FootballMatchResult({ playerScore, cpuScore, onPlayAgain }: FootballMatchResultProps) {
  const result = playerScore > cpuScore ? "VICTORY" : playerScore < cpuScore ? "DEFEAT" : "DRAW";
  const resultColor = playerScore > cpuScore ? "text-win" : playerScore < cpuScore ? "text-lose" : "text-draw";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="flex flex-col items-center gap-6 p-8 rounded-2xl border border-primary/30 bg-card/90 shadow-[0_0_60px_hsla(43,100%,50%,0.2),0_0_120px_hsla(270,60%,55%,0.1)]"
      >
        {/* Match Result Title */}
        <h2 className="font-display text-2xl md:text-3xl font-black tracking-wider text-primary text-glow-gold uppercase">
          APITA O JUIZ!
        </h2>

        {/* Final Score Display */}
        <div className="flex flex-col items-center gap-4">
          <div className="font-display text-sm tracking-[0.3em] uppercase text-muted-foreground">
            Placar Final
          </div>
          
          <div className="flex items-center gap-8 md:gap-12">
            <div className="flex flex-col items-center">
              <span className="font-display text-xs tracking-[0.3em] uppercase text-primary/80">PLAYER</span>
              <span className="font-display text-4xl md:text-5xl font-black text-foreground text-glow-gold">
                {playerScore}
              </span>
            </div>
            
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-5xl font-black text-muted-foreground/90 tracking-wider">×</span>
            </div>
            
            <div className="flex flex-col items-center">
              <span className="font-display text-xs tracking-[0.3em] uppercase text-destructive/80">CPU</span>
              <span className="font-display text-4xl md:text-5xl font-black text-foreground text-glow-red">
                {cpuScore}
              </span>
            </div>
          </div>
        </div>

        {/* Result Label */}
        <div className={cn(
          "font-display text-xl md:text-2xl font-black tracking-widest uppercase px-6 py-2 rounded-lg border-2",
          result === "VICTORY" && "border-win bg-win/10 text-win shadow-[0_0_20px_hsla(145,70%,45%,0.3)]",
          result === "DEFEAT" && "border-lose bg-lose/10 text-lose shadow-[0_0_20px_hsla(0,75%,55%,0.3)]",
          result === "DRAW" && "border-draw bg-draw/10 text-draw shadow-[0_0_20px_hsla(43,100%,50%,0.3)]"
        )}>
          {result}
        </div>

        {/* Play Again Button */}
        <button
          onClick={onPlayAgain}
          className={cn(
            "px-8 py-3 rounded-lg font-display text-sm font-bold tracking-wider uppercase",
            "bg-gradient-to-r from-primary/90 to-primary text-primary-foreground",
            "shadow-[0_0_20px_hsla(43,100%,50%,0.3)] hover:shadow-[0_0_30px_hsla(43,100%,50%,0.5)]",
            "transition-all duration-300 hover:scale-105 active:scale-95"
          )}
        >
          Jogar Novamente
        </button>
      </motion.div>
    </motion.div>
  );
}
