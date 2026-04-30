import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// IMPORT DAS 8 IMAGENS
import bg1 from "@/assets/jujutsu/hud/shibuyajjk.jpg";
import bg2 from "@/assets/jujutsu/hud/dominiodagon.jpeg";
import bg3 from "@/assets/jujutsu/hud/dominiojogo.jpg";
import bg4 from "@/assets/jujutsu/hud/triojjk.jpg";
import bg5 from "@/assets/jujutsu/hud/vermelhogojo.jpg";
import bg6 from "@/assets/jujutsu/hud/season2jjk.jpg";
import bg7 from "@/assets/jujutsu/hud/dominiosukuna.jpg";
import bg8 from "@/assets/jujutsu/hud/dominiogojo.jpg";

const BACKGROUNDS = [bg1, bg2, bg3, bg4, bg5, bg6, bg7, bg8];

export function JujutsuBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % BACKGROUNDS.length);
    }, 8000); // 8 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${BACKGROUNDS[index]})`,
          }}
        />
      </AnimatePresence>

      {/* OVERLAY ESCURO (ESSENCIAL) */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
    </div>
  );
}