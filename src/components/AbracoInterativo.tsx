import React, { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { playHeartbeat, playSino } from "../utils/audio";

interface FallingHeart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  color: string;
}

export default function AbracoInterativo() {
  const [isAbraçado, setIsAbraçado] = useState(false);
  const [showText, setShowText] = useState(false);
  const [rain, setRain] = useState<FallingHeart[]>([]);

  const darAbraço = () => {
    setIsAbraçado(true);
    playHeartbeat(); // First deep organic heartbeat sound

    // Schedule subsequent heartbeats to mimic a rhythmic heart rate
    const heartbeatInterval = setInterval(() => {
      if (isAbraçado) {
        playHeartbeat();
      }
    }, 1200);

    // Show emotional text after 1.5 seconds
    setTimeout(() => {
      setShowText(true);
      playSino(); // soft bell chime when text reveals
    }, 1800);

    // Generate warm heart shower particles
    const colors = ["#E88DA4", "#F6D7DE", "#D86565", "#CDA56A"];
    const generated: FallingHeart[] = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 16 + 10,
      duration: Math.random() * 4 + 3, // fast but gentle fall
      delay: Math.random() * 3 + 1,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setRain(generated);

    // Auto clear interval on close
    return () => clearInterval(heartbeatInterval);
  };

  // Re-play heartbeats periodically while active
  useEffect(() => {
    let timer: number;
    if (isAbraçado) {
      timer = window.setInterval(() => {
        playHeartbeat();
      }, 1400);
    }
    return () => clearInterval(timer);
  }, [isAbraçado]);

  const resetAbraço = () => {
    playSino();
    setIsAbraçado(false);
    setShowText(false);
    setRain([]);
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <div className="text-center max-w-lg">
        <h3 className="font-serif text-3xl md:text-4xl text-texto-principal mb-3">
          Um Gesto Final
        </h3>
        <p className="font-sans text-xs md:text-sm text-texto-secundario mb-8 max-w-sm mx-auto leading-relaxed">
          Para encerrar esta pequena homenagem, preparamos algo que transcende a distância. Clique no botão abaixo e sinta nosso carinho.
        </p>

        <motion.button
          id="abracar-button"
          onClick={darAbraço}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="px-8 py-4 bg-vermelho-suave text-fundo-principal rounded-full shadow-md font-serif italic text-lg tracking-wide hover:bg-vermelho-suave/95 transition-all duration-300 flex items-center gap-3 mx-auto border border-rosa-claro/20 cursor-pointer"
        >
          <Heart className="w-5 h-5 fill-fundo-principal" />
          <span>Receber um abraço</span>
        </motion.button>
      </div>

      {/* Giant Fullscreen Hug Overlay */}
      <AnimatePresence>
        {isAbraçado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#241714] z-50 flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Falling Hearts Rain */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {rain.map((h) => (
                <motion.div
                  key={h.id}
                  initial={{ y: "-10%", x: `${h.x}%`, rotate: h.rotation, opacity: 0 }}
                  animate={{
                    y: "110%",
                    x: `${h.x + (Math.random() * 20 - 10)}%`,
                    rotate: h.rotation + 360,
                    opacity: [0, 0.7, 0.7, 0]
                  }}
                  transition={{
                    duration: h.duration,
                    delay: h.delay,
                    ease: "linear",
                    repeat: Infinity
                  }}
                  className="absolute"
                  style={{ width: h.size, height: h.size }}
                >
                  <svg viewBox="0 0 24 24" fill={h.color}>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </motion.div>
              ))}
            </div>

            {/* Giant beating heart */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1, 1.15, 1],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-vermelho-suave drop-shadow-[0_0_25px_rgba(216,101,101,0.35)] cursor-pointer mb-8"
              onClick={() => playHeartbeat()}
            >
              <Heart className="w-32 h-32 md:w-44 md:h-44 fill-vermelho-suave" />
            </motion.div>

            {/* Hug Text Content */}
            <AnimatePresence>
              {showText && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-md px-4"
                >
                  <h4 className="font-cursive text-4xl md:text-5xl text-fundo-alternativo mb-4 leading-none">
                    Com todo o amor...
                  </h4>
                  
                  <p className="font-serif text-xl md:text-2xl text-rosa-claro leading-relaxed mb-6 font-light">
                    te enviamos o maior abraço do mundo agora.
                  </p>

                  <p className="font-sans text-xs text-texto-secundario/80 leading-relaxed max-w-xs mx-auto mb-10">
                    Sinta as batidas deste coração pertinho de você, lembrando o quanto você é amada e especial para nós.
                  </p>

                  <motion.button
                    id="reset-abraco-button"
                    onClick={resetAbraço}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 border border-rosa-claro/30 rounded-full text-xs text-rosa-claro hover:text-fundo-principal hover:border-rosa-claro transition-colors duration-200 cursor-pointer"
                  >
                    Guardar abraço no coração
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
