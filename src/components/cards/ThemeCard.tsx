import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { GameTheme } from "@/data/themes";

interface ThemeCardProps {
  theme: GameTheme;
  image?: string;
  isAvailable?: boolean;
}

export function ThemeCard({ theme, image, isAvailable = true }: ThemeCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isAvailable) {
      navigate(theme.route);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={isAvailable ? { 
        scale: 1.05,
        y: -2
      } : { scale: 1.02 }}
      whileTap={isAvailable ? { scale: 0.98 } : {}}
      onClick={handleClick}
      className={cn(
        "relative w-full h-52 rounded-xl overflow-hidden transition-all duration-300 group",
        isAvailable 
          ? "platform-glass-card cursor-pointer"
          : "platform-locked-card cursor-not-allowed"
      )}
      style={{
        boxShadow: isAvailable 
          ? theme.id === 'saints' 
            ? '0 0 10px hsla(43, 100%, 50%, 0.6), inset 0 0 5px hsla(43, 100%, 50%, 0.1)'
            : theme.id === 'football'
            ? '0 0 10px hsla(142, 100%, 50%, 0.6), inset 0 0 5px hsla(142, 100%, 50%, 0.1)'
            : '0 0 10px hsla(170, 100%, 50%, 0.6), inset 0 0 5px hsla(170, 100%, 50%, 0.1)'
          : 'none'
      }}
    >
      {/* Dark glass background */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      
      {/* Theme-specific subtle gradient */}
      <div className={cn(
        "absolute inset-0 opacity-30",
        theme.id === 'saints' && "bg-gradient-to-br from-amber-500/20 via-transparent to-orange-500/10",
        theme.id === 'football' && "bg-gradient-to-br from-green-500/20 via-transparent to-emerald-500/10",
        !isAvailable && "bg-gradient-to-br from-muted/20 via-transparent to-muted/10"
      )} />

      {/* Content - style centered layout */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center p-4 text-center">
        {/* Icon/emblem - centered */}
        <div className={cn(
          "w-12 h-12 rounded-lg mb-3 flex items-center justify-center",
          isAvailable 
            ? "bg-background/80 backdrop-blur-sm border border-white/20"
            : "bg-background/60 backdrop-blur-sm border border-white/10"
        )}>
          <div className={cn(
            "w-6 h-6 rounded",
            theme.id === 'saints' && "bg-amber-500",
            theme.id === 'football' && "bg-green-500",
            !isAvailable && "bg-muted/60"
          )} />
        </div>

        {/* Title - centered */}
        <h3 className={cn(
          "font-display text-sm font-bold tracking-wider uppercase mb-1 leading-tight",
          isAvailable 
            ? "text-white"
            : "text-muted-foreground"
        )}>
          {theme.name}
        </h3>
        
        {/* Description - centered, smaller */}
        <p className="font-body text-[10px] text-white/70 line-clamp-2 leading-tight">
          {theme.description}
        </p>
      </div>

      {/* Hover effects - style cyan glow */}
      {isAvailable && (
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent" />
        </div>
      )}
    </motion.div>
  );
}
