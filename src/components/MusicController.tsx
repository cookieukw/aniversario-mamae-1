import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { startMusic, stopMusic, playSino } from "../utils/audio";
import { motion } from "motion/react";

export default function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    playSino(); // play a gentle chime sound on click
    if (isPlaying) {
      stopMusic();
      setIsPlaying(false);
    } else {
      startMusic();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 pointer-events-auto">
      <motion.button
        id="toggle-music-button"
        onClick={toggleMusic}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full card-paper text-texto-secundario shadow-sm border border-rosa-claro/40 bg-fundo-principal/90 backdrop-blur-sm transition-all duration-300 group hover:border-rosa hover:text-texto-principal"
      >
        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-rosa" />
          ) : (
            <VolumeX className="w-4 h-4 text-texto-secundario" />
          )}
        </div>
        
        <span className="text-xs font-serif italic tracking-wide select-none">
          {isPlaying ? "Música ambiente ativa" : "Tocar melodia suave"}
        </span>

        {/* Bouncing audio wave bars if playing */}
        {isPlaying && (
          <div className="flex items-center gap-0.5 h-3">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-0.5 bg-rosa rounded-full"
                animate={{
                  height: ["20%", "100%", "20%"]
                }}
                transition={{
                  duration: 1 + i * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ height: "4px" }}
              />
            ))}
          </div>
        )}
      </motion.button>
    </div>
  );
}
