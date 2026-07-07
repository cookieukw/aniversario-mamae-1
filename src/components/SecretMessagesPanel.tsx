import React, { useState } from "react";
import { secretMessages } from "../data";
import { SecretMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, X } from "lucide-react";
import { playSino, playPaperOpen } from "../utils/audio";

export default function SecretMessagesPanel() {
  const [activeMessage, setActiveMessage] = useState<SecretMessage | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const handleHeartClick = (msg: SecretMessage) => {
    playPaperOpen();
    setActiveMessage(msg);
    if (!foundIds.includes(msg.id)) {
      setFoundIds([...foundIds, msg.id]);
    }
  };

  const closeMessage = () => {
    playSino();
    setActiveMessage(null);
  };

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 relative">
      <div className="text-center mb-8">
        <h3 className="font-serif text-2xl md:text-3xl text-texto-principal mb-2">
          Mensagens Secretas
        </h3>
        <p className="font-sans text-xs md:text-sm text-texto-secundario max-w-md mx-auto">
          Encontre os corações escondidos no campo abaixo e clique em cada um para revelar pequenos sussurros de gratidão e carinho.
        </p>
        <p className="text-[11px] font-mono text-rosa mt-2 font-medium">
          Corações descobertos: {foundIds.length} de {secretMessages.length}
        </p>
      </div>

      {/* Secret Field Area (like a vintage paper envelope background) */}
      <div className="h-[450px] w-full rounded-2xl relative overflow-hidden bg-[#FFFBF9] border border-rosa-claro/30 shadow-xs paper-texture">
        {/* Subtle grid lines matching a hand-drawn map */}
        <div className="absolute inset-0 opacity-[0.03] border-2 border-dashed border-texto-principal m-4 rounded-xl pointer-events-none" />

        {/* Scattered interactive hearts */}
        {secretMessages.map((msg) => {
          const isFound = foundIds.includes(msg.id);
          return (
            <motion.button
              key={msg.id}
              id={`secret-heart-${msg.id}`}
              onClick={() => handleHeartClick(msg)}
              className="absolute pointer-events-auto p-2 group focus:outline-none"
              style={{
                left: `${msg.x}%`,
                top: `${msg.y}%`,
              }}
              initial={{
                x: "-50%",
                y: "-50%",
                rotate: msg.rotation,
              }}
              whileHover={{
                scale: 1.2,
                rotate: msg.rotation + 15,
                transition: { duration: 0.2 }
              }}
            >
              {/* Heart container */}
              <div className="relative">
                <Heart
                  className={`transition-all duration-300`}
                  style={{
                    width: `${msg.size}px`,
                    height: `${msg.size}px`,
                    fill: isFound ? "#E88DA4" : "rgba(232, 141, 164, 0.15)",
                    stroke: isFound ? "#E88DA4" : "#E88DA4",
                    strokeWidth: 1.5,
                  }}
                />
                {/* Micro particle sparkles for undiscovered ones */}
                {!isFound && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rosa opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rosa/55"></span>
                  </span>
                )}
                {/* Popover hint on hover */}
                <span className="absolute left-1/2 -bottom-6 -translate-x-1/2 whitespace-nowrap bg-texto-principal text-[10px] text-fundo-principal px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none font-serif italic z-10 shadow-sm border border-fundo-alternativo/10">
                  {msg.hint}
                </span>
              </div>
            </motion.button>
          );
        })}

        {/* Informative placeholder if field is empty */}
        {foundIds.length === 0 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center pointer-events-none animate-pulse">
            <p className="text-[10px] uppercase tracking-widest text-texto-secundario/50">
              Procure pelas pulsações discretas...
            </p>
          </div>
        )}
      </div>

      {/* Secret Card Popup Overlay */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMessage}
            className="fixed inset-0 bg-[#352520]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, y: 10, rotate: -1 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, y: 10, rotate: -1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFAF8] border border-rosa-claro p-8 rounded-xl shadow-xl max-w-sm w-full text-center relative card-paper"
            >
              {/* Paper corner detail */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-rosa-claro/30 rounded-tr-xl pointer-events-none" />

              <button
                id="close-secret"
                onClick={closeMessage}
                className="absolute top-4 right-4 text-texto-secundario hover:text-rosa transition-colors duration-150"
                title="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-4 text-vermelho-suave">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Heart className="w-8 h-8 fill-vermelho-suave" />
                </motion.div>
              </div>

              <p className="font-serif italic text-texto-secundario text-xs uppercase tracking-widest mb-3">
                {activeMessage.hint}
              </p>

              <p className="font-serif text-xl md:text-2xl text-texto-principal leading-relaxed px-2 my-4">
                "{activeMessage.content}"
              </p>

              <div className="w-16 h-[1px] bg-rosa-claro/50 mx-auto mt-6" />
              <p className="font-cursive text-2xl text-rosa mt-3 leading-none">
                Com amor eterno...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
