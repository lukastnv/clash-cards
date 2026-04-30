import { motion } from "framer-motion";

interface JujutsuRoundCounterProps {
    round: number;
}

export function JujutsuRoundCounter({ round }: JujutsuRoundCounterProps) {
    return (
        <motion.div
            key={round}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            className="relative w-[150px] h-[128px] flex items-center justify-center"
        >
            {/* [AURA] energia externa roxa */}
            <motion.div
                className="absolute -inset-7"
                animate={{
                    opacity: [0.25, 0.55, 0.25],
                    scale: [0.96, 1.08, 0.96],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    background:
                        "radial-gradient(circle, rgba(168,85,247,0.5), transparent 68%)",
                    filter: "blur(18px)",
                }}
            />

            {/* [FRAME] moldura externa quebrada, substitui o quadrado simples */}
            <div className="absolute -inset-4 pointer-events-none">
                <div className="absolute top-0 left-5 h-px w-16 bg-gradient-to-r from-transparent via-purple-400/70 to-transparent" />
                <div className="absolute top-0 right-5 h-px w-16 bg-gradient-to-r from-transparent via-purple-400/70 to-transparent" />
                <div className="absolute bottom-0 left-5 h-px w-16 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />
                <div className="absolute bottom-0 right-5 h-px w-16 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

                <div className="absolute left-0 top-5 h-16 w-px bg-gradient-to-b from-transparent via-purple-400/60 to-transparent" />
                <div className="absolute right-0 top-5 h-16 w-px bg-gradient-to-b from-transparent via-purple-400/60 to-transparent" />
            </div>

            {/* [BODY] octógono principal */}
            <div
                className="absolute inset-0 bg-black/68 border border-purple-500/55 backdrop-blur-md"
                style={{
                    clipPath:
                        "polygon(18% 0, 82% 0, 100% 24%, 100% 76%, 82% 100%, 18% 100%, 0 76%, 0 24%)",
                    boxShadow:
                        "0 0 30px rgba(168,85,247,0.58), 0 0 70px rgba(124,58,237,0.22), inset 0 0 34px rgba(88,28,135,0.7)",
                }}
            />

            {/* [INNER] detalhe interno */}
            <div
                className="absolute inset-[8px] border border-purple-300/12"
                style={{
                    clipPath:
                        "polygon(18% 0, 82% 0, 100% 24%, 100% 76%, 82% 100%, 18% 100%, 0 76%, 0 24%)",
                }}
            />

            <div className="relative z-10 text-center">
                <p className="font-display text-sm uppercase tracking-[0.28em] text-purple-300">
                    Round
                </p>

                <p
                    className="font-display text-6xl font-black text-purple-400 leading-none"
                    style={{
                        textShadow:
                            "0 0 14px rgba(168,85,247,1), 0 0 42px rgba(124,58,237,0.9)",
                    }}
                >
                    {round}
                </p>
            </div>

            {/* [JAPANESE DETAILS] laterais */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 rotate-90 font-display text-xs tracking-[0.4em] text-purple-400/60">
                第三
            </div>

            <div className="absolute -right-8 top-1/2 -translate-y-1/2 -rotate-90 font-display text-xs tracking-[0.4em] text-purple-400/60">
                回戦
            </div>
        </motion.div>
    );
}