import { motion, AnimatePresence } from "framer-motion";
import { GameTheme } from "@/data/themes";
import { cn } from "@/lib/utils";

interface ModeSelectionModalProps {
  isOpen: boolean;
  theme: GameTheme | null;
  onClose: () => void;
  onSelectMode: (mode: "cpu" | "pvp") => void;
}

const ModeSelectionModal = ({ isOpen, theme, onClose, onSelectMode }: ModeSelectionModalProps) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Dark blurred overlay */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />
          
          {/* Centered modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ 
              type: "spring", 
              duration: 0.5, 
              bounce: 0.3 
            }}
            className="relative z-10 w-full max-w-2xl"
          >
            {/* Modal container with glass/neon styling */}
            <div className="glass-card neon-border rounded-2xl p-8 relative overflow-hidden">
              {/* Background glow effects */}
              <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-secondary/20 rounded-full blur-[50px] pointer-events-none" />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                  <motion.h2
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-4xl font-display font-bold neon-text text-primary mb-2"
                  >
                    Escolha o Modo
                  </motion.h2>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-muted-foreground font-body"
                  >
                    {theme?.name}
                  </motion.p>
                </div>

                {/* Mode cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* VS CPU - Available */}
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectMode("cpu")}
                    className="glass-card neon-border rounded-xl p-6 text-center transition-all duration-300 cursor-pointer group relative overflow-hidden"
                  >
                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-4xl mb-3 group-hover:animate-float">🤖</div>
                      <h3 className="text-xl font-display font-bold text-primary mb-2">
                        VS CPU
                      </h3>
                      <p className="text-sm text-muted-foreground font-body">
                        Enfrente a CPU em batalhas estratégicas de cartas
                      </p>
                    </div>
                  </motion.button>

                  {/* Online PvP - Coming Soon */}
                  <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                    className="glass-card neon-border-purple rounded-xl p-6 text-center transition-all duration-300 cursor-not-allowed opacity-60 grayscale relative overflow-hidden"
                  >
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-4xl mb-3">🌐</div>
                      <h3 className="text-xl font-display font-bold text-purple-500 mb-2">
                        Online PvP
                      </h3>
                      <p className="text-sm text-muted-foreground font-body">
                        Desafie jogadores do mundo todo
                      </p>
                      <div className="mt-2 text-xs text-purple-400 font-semibold">
                        Em breve
                      </div>
                    </div>
                  </motion.button>
                </div>

                {/* Back button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="px-6 py-2 glass-card neon-border rounded-lg text-primary font-display font-semibold transition-all duration-300"
                  >
                    Voltar
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModeSelectionModal;
