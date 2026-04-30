import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiePileIndicatorProps {
  tiePileCount: number;
}

export function TiePileIndicator({ tiePileCount }: TiePileIndicatorProps) {
  return (
    <AnimatePresence>
      {tiePileCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 25,
            mass: 0.8
          }}
          className="relative z-20"
        >
          <div className="relative flex flex-col items-center">
            {/* Glow effect */}
            <div className={cn(
              "absolute inset-0 rounded-lg blur-xl opacity-60",
              "bg-gradient-to-r from-orange-500/20 via-red-500/20 to-orange-500/20"
            )} />
            
            {/* Main container */}
            <div className={cn(
              "relative px-4 py-2 rounded-lg border",
              "bg-gradient-to-br from-background/90 via-card/80 to-background/90",
              "border-orange-500/30 shadow-[0_0_20px_hsla(25,100%,50%,0.3)]",
              "backdrop-blur-sm"
            )}>
              {/* Title */}
              <div className="text-center mb-1">
                <h3 className="font-display text-[10px] tracking-[0.3em] uppercase text-orange-400 font-bold">
                  Cartas em Disputa
                </h3>
              </div>
              
              {/* Count - main focus */}
              <div className="text-center relative z-10">
                <div className="font-display text-lg font-black text-orange-400 text-glow-orange">
                  {tiePileCount}
                </div>
                <div className="font-display text-[8px] text-muted-foreground uppercase tracking-wider">
                  cartas
                </div>
              </div>
              
              {/* Decorative card stack - positioned as secondary element */}
              <div className="absolute bottom-1 right-1 opacity-30">
                <div className="relative">
                  {/* Stacked cards effect */}
                  {[...Array(Math.min(tiePileCount, 3))].map((_, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 0.3, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className={cn(
                        "absolute w-6 h-8 rounded border",
                        "bg-gradient-to-br from-muted/60 to-muted/80",
                        "border-orange-500/20 shadow-sm",
                        "transform"
                      )}
                      style={{
                        top: `${index * 1}px`,
                        left: `${index * 1}px`,
                        zIndex: 3 - index
                      }}
                    >
                      {/* Card detail lines */}
                      <div className="p-0.5">
                        <div className="w-full h-0.5 bg-orange-500/10 rounded-full mb-0.5" />
                        <div className="w-2/3 h-0.5 bg-orange-500/10 rounded-full mb-0.5" />
                        <div className="w-1/3 h-0.5 bg-orange-500/10 rounded-full" />
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Plus indicator for more cards */}
                  {tiePileCount > 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 0.5, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-orange-500/60 text-white text-[6px] font-bold flex items-center justify-center"
                    >
                      +
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Pulsing aura effect */}
            <motion.div
              className="absolute inset-0 rounded-lg border border-orange-500/20"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
