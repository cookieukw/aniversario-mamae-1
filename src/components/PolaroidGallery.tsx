import React, { useState } from "react";
import { PolaroidMemory } from "../types";
import { polaroidMemories } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { playPaperOpen, playSino } from "../utils/audio";

export default function PolaroidGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidMemory | null>(null);

  const openPhoto = (photo: PolaroidMemory) => {
    playPaperOpen(); // Play gentle paper open ruffle sound
    setSelectedPhoto(photo);
  };

  const closePhoto = () => {
    playSino(); // Play gentle chime sound on close
    setSelectedPhoto(null);
  };

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      {/* Grid of polaroids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        {polaroidMemories.map((photo) => (
          <motion.div
            key={photo.id}
            onClick={() => openPhoto(photo)}
            className="cursor-pointer z-10"
            style={{ rotate: `${photo.rotation}deg` }}
            whileHover={{
              rotate: 0,
              scale: 1.03,
              y: -6,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
          >
            {/* Polaroid frame */}
            <div className="bg-white p-4 pb-7 shadow-md border border-neutral-100 rounded-sm w-64 md:w-56 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-50 rounded-sm relative">
                <img
                  src={photo.imageUrl}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[15%] sepia-[10%] group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
              </div>
              
              <div className="mt-4 text-center">
                <p className="font-cursive text-2xl text-texto-principal tracking-wide leading-none">
                  {photo.caption}
                </p>
                <p className="font-serif italic text-[11px] text-texto-secundario mt-1.5 opacity-70">
                  {photo.date}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Fullscreen elegant modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
            className="fixed inset-0 bg-[#352520]/85 backdrop-blur-xs z-50 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              id="close-lightbox"
              onClick={closePhoto}
              className="absolute top-6 right-6 text-fundo-principal hover:text-rosa transition-colors duration-200"
              title="Fechar"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent close on card click
              className="bg-white p-5 md:p-8 pb-10 md:pb-12 shadow-2xl rounded-sm max-w-xl w-full cursor-default"
            >
              <div className="w-full overflow-hidden bg-neutral-50 rounded-sm">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[60vh] object-contain rounded-sm"
                />
              </div>
              
              <div className="mt-6 text-center">
                <h3 className="font-cursive text-4xl md:text-5xl text-texto-principal tracking-wide">
                  {selectedPhoto.caption}
                </h3>
                <p className="font-serif italic text-sm md:text-base text-texto-secundario mt-2">
                  {selectedPhoto.date}
                </p>
                
                <p className="font-sans text-xs md:text-sm text-texto-secundario max-w-sm mx-auto mt-4 leading-relaxed">
                  "Um pedacinho de saudade transformado em celebração. Obrigado por cada momento inesquecível ao seu lado, mamãe."
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
