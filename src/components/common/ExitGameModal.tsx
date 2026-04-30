import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ExitGameModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ExitGameModal({ isOpen, onConfirm, onCancel }: ExitGameModalProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="flex flex-col items-center gap-6 p-8 rounded-2xl border border-primary/30 bg-card/90 shadow-[0_0_60px_hsla(43,100%,50%,0.2),0_0_120px_hsla(270,60%,55%,0.1)] max-w-md w-full mx-4"
      >
        {/* Warning Icon */}
        <div className="w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center">
          <div className="w-8 h-8 text-destructive flex items-center justify-center font-display text-4xl">!</div>
        </div>

        {/* Message */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-xl md:text-3xl font-black tracking-wider text-foreground">
            Sair da Partida?
          </h2>
          <p className="font-body text-xl md:text-xl text-muted-foreground leading-relaxed">
            Tem certeza que deseja sair da partida?<br />
            Seu progresso atual será encerrado.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={onCancel}
            className={cn(
              "flex-1 px-6 py-3 rounded-lg font-display text-sm font-bold tracking-wider uppercase",
              "border border-muted/30 bg-muted/10 text-foreground",
              "hover:bg-muted/20 transition-all duration-300",
              "hover:scale-105 active:scale-95"
            )}
          >
            Continuar jogando
          </button>
          <button
            onClick={onConfirm}
            className={cn(
              "flex-1 px-6 py-3 rounded-lg font-display text-sm font-bold tracking-wider uppercase",
              "bg-gradient-to-r from-destructive/90 to-destructive text-destructive-foreground",
              "shadow-[0_0_20px_hsla(0,75%,55%,0.3)] hover:shadow-[0_0_30px_hsla(0,75%,55%,0.5)]",
              "transition-all duration-300 hover:scale-105 active:scale-95",
              "border border-destructive/30"
            )}
          >
            Sair para Home
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
