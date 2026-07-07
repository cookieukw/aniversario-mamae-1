import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, BookOpen, ChevronDown } from "lucide-react";
import FloatingHearts from "./components/FloatingHearts";
import DelicateFlowerCorners from "./components/DelicateFlowerCorners";
import SkyElements from "./components/SkyElements";
import MusicController from "./components/MusicController";
import LetterSection from "./components/LetterSection";
import CounterSection from "./components/CounterSection";
import TimelineSection from "./components/TimelineSection";
import PolaroidGallery from "./components/PolaroidGallery";
import SecretMessagesPanel from "./components/SecretMessagesPanel";
import GratitudeGrid from "./components/GratitudeGrid";
import AbracoInterativo from "./components/AbracoInterativo";
import { playPaperOpen, playSino } from "./utils/audio";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const handleOpenLetter = () => {
    playPaperOpen();
    setIsOpened(true);
    
    // Smoothly scroll down to the letter once opened
    setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="relative min-h-screen bg-fundo-principal text-texto-principal overflow-x-hidden paper-texture selection:bg-rosa-claro select-none pb-20">
      
      {/* Noise background from Bold Typography theme */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')`
        }} 
      />
      
      {/* Gentle background sky elements (clouds, birds, leaves) */}
      <SkyElements />

      {/* Gentle floating hearts and petals */}
      <FloatingHearts count={10} />

      {/* Interactive flower illustrations in corners */}
      <DelicateFlowerCorners />

      {/* Elegant audio player */}
      <MusicController />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* SECTION 1: HERO / THE SEALED ENVELOPE (Unopened state) */
          <motion.div
            key="sealed"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="flex flex-col items-center justify-center min-h-screen w-full px-4 z-20 relative"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="max-w-lg w-full text-center py-12 px-6 md:px-8 rounded-2xl bg-white border border-rosa-claro/15 shadow-xl relative"
            >
              {/* Responsive envelope flap aesthetic */}
              <div className="absolute top-0 left-0 w-full h-[80px] bg-fundo-alternativo/30 pointer-events-none rounded-t-2xl" style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }} />

              {/* Gold wax seal drawing */}
              <div className="flex justify-center mb-6 mt-4">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenLetter}
                  className="w-20 h-20 rounded-full bg-dourado/15 border-2 border-dourado/40 flex items-center justify-center cursor-pointer relative shadow-sm hover:border-dourado group transition-colors duration-300"
                >
                  {/* Wax emblem pattern */}
                  <div className="absolute inset-1 rounded-full border border-dashed border-dourado/30" />
                  <Heart className="w-8 h-8 fill-vermelho-suave text-vermelho-suave group-hover:scale-110 transition-transform duration-300" />
                </motion.div>
              </div>

              <h1 className="font-cursive text-5xl md:text-7xl text-texto-principal mb-2 tracking-wide leading-none">
                Feliz Aniversário
              </h1>
              <h2 className="font-serif text-3xl md:text-4xl text-rosa mb-6 font-light">
                Mamãe ❤️
              </h2>

              <p className="font-serif italic text-sm md:text-base text-texto-secundario/90 mb-10 max-w-sm mx-auto leading-relaxed">
                "Hoje nós queremos te entregar algo muito maior que um presente. Uma lembrança viva de tudo o que você representa para nós."
              </p>

              {/* Action Button */}
              <motion.button
                id="open-letter-button"
                onClick={handleOpenLetter}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 bg-[#FFFDFC] text-texto-principal border border-rosa-claro/60 rounded-full shadow-sm text-sm font-serif tracking-wide hover:border-rosa hover:text-rosa transition-all duration-300 flex items-center gap-2.5 mx-auto cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-rosa" />
                <span>Abrir nossa carta</span>
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          /* SECTION 2: OPENED STATE - THE COMPLETE JOURNEY */
          <motion.div
            key="opened"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col items-center w-full min-h-screen z-10 relative pt-12"
          >
            {/* 2.1: Intro greeting header */}
            <header className="text-center max-w-xl px-4 mb-8">
              <span className="font-serif text-xs tracking-widest uppercase text-texto-secundario font-semibold">
                Feito exclusivamente para você
              </span>
              <h1 className="font-cursive text-5xl md:text-6xl text-vermelho-suave mt-2 leading-none">
                Nossa querida mamãe...
              </h1>
              <div className="w-12 h-[1px] bg-rosa-claro/50 mx-auto mt-4" />
            </header>

            {/* 2.2: The Letter itself (Carta) */}
            <section ref={letterRef} id="carta" className="w-full py-6">
              <LetterSection />
            </section>

            {/* Down arrow invitation */}
            <div className="flex justify-center my-6 text-rosa/50 animate-bounce">
              <ChevronDown className="w-6 h-6" />
            </div>

            {/* 2.3: Day Counter (Contador) */}
            <section id="contador" className="w-full py-8 bg-fundo-alternativo/30">
              <CounterSection />
            </section>

            {/* 2.4: Timeline (Linha do Tempo) */}
            <section id="timeline" className="w-full py-8">
              <TimelineSection />
            </section>

            {/* 2.5: Polaroid Gallery (Galeria) */}
            <section id="galeria" className="w-full py-8 bg-fundo-alternativo/30">
              <div className="text-center mb-8 px-4">
                <h3 className="font-serif text-3xl md:text-4xl text-texto-principal mb-2">
                  Álbum de Lembranças
                </h3>
                <p className="font-sans text-xs md:text-sm text-texto-secundario max-w-sm mx-auto">
                  Instantes congelados no tempo que aquecem nossos corações. Clique em cada retrato para recordar.
                </p>
              </div>
              <PolaroidGallery />
            </section>

            {/* 2.6: Secret Messages (Mensagens Secretas) */}
            <section id="mensagens" className="w-full py-8">
              <SecretMessagesPanel />
            </section>

            {/* 2.7: Gratitude Section (Agradecimento) */}
            <section id="agradecimento" className="w-full py-8 bg-fundo-alternativo/20">
              <GratitudeGrid />
            </section>

            {/* 2.8: Final Interative Section (Abraço final) */}
            <section id="final" className="w-full py-12">
              <div className="max-w-xl mx-auto text-center px-6">
                <div className="flex justify-center mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart className="w-12 h-12 text-vermelho-suave fill-vermelho-suave/10" />
                  </motion.div>
                </div>
                
                <h2 className="font-cursive text-5xl md:text-6xl text-texto-principal mb-3">
                  Feliz Aniversário, Mamãe
                </h2>
                
                <p className="font-serif italic text-lg md:text-xl text-rosa mb-6 font-light">
                  "Obrigado por tudo. Nós te amamos infinitamente."
                </p>
              </div>

              <AbracoInterativo />
            </section>


          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
