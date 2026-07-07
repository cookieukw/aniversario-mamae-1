import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

type SkyElementType = "cloud" | "leaf" | "bird" | "none";

export default function SkyElements() {
  const [activeElement, setActiveElement] = useState<SkyElementType>("none");
  const [startY, setStartY] = useState(20); // vertical start percentage

  useEffect(() => {
    // Controller to launch one element at a time with a gentle gap in between
    let timeoutId: number;

    const launchElement = () => {
      const types: SkyElementType[] = ["cloud", "leaf", "bird"];
      const chosenType = types[Math.floor(Math.random() * types.length)];
      setStartY(Math.random() * 40 + 10); // Random height between 10% and 50%
      setActiveElement(chosenType);
    };

    // Start first launch after a short initial delay
    timeoutId = window.setTimeout(launchElement, 4000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleAnimationComplete = () => {
    setActiveElement("none");
    // Launch next element in 8 to 15 seconds for a slow, peaceful rhythm
    const delay = Math.random() * 7000 + 8000;
    setTimeout(() => {
      const types: SkyElementType[] = ["cloud", "leaf", "bird"];
      const chosenType = types[Math.floor(Math.random() * types.length)];
      setStartY(Math.random() * 40 + 10);
      setActiveElement(chosenType);
    }, delay);
  };

  return (
    <div className="absolute inset-x-0 top-0 h-[60vh] pointer-events-none overflow-hidden z-0">
      {activeElement === "cloud" && (
        <motion.div
          initial={{ x: "-150px", y: `${startY}%`, opacity: 0 }}
          animate={{ x: "100vw", opacity: [0, 0.4, 0.4, 0] }}
          transition={{ duration: 40, ease: "linear" }}
          onAnimationComplete={handleAnimationComplete}
          className="absolute w-36 h-20 text-fundo-alternativo opacity-40"
        >
          {/* Detailed delicate cloud SVG */}
          <svg viewBox="0 0 100 60" fill="currentColor">
            <path d="M 20,40 
                     A 15,15 0 0,1 35,20 
                     A 18,18 0 0,1 68,18 
                     A 15,15 0 0,1 85,38 
                     A 12,12 0 0,1 75,55 
                     L 25,55 
                     A 12,12 0 0,1 20,40 Z" />
          </svg>
        </motion.div>
      )}

      {activeElement === "leaf" && (
        <motion.div
          initial={{ x: "-50px", y: `${startY}%`, rotate: 0, opacity: 0 }}
          animate={{
            x: "100vw",
            y: [`${startY}%`, `${startY + 15}%`, `${startY - 10}%`, `${startY + 5}%`],
            rotate: [0, 180, 360, 540],
            opacity: [0, 0.5, 0.5, 0]
          }}
          transition={{ duration: 28, ease: "easeInOut" }}
          onAnimationComplete={handleAnimationComplete}
          className="absolute w-8 h-8 text-verde-folhas opacity-50"
        >
          {/* Leaf SVG */}
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 8c.98 0 1.86.3 2.62.82L19.5 10c-.78-.54-1.68-.82-2.5-.82-2.53 0-4.5 1.97-4.5 4.5 0 .82.28 1.72.82 2.5l-1.18.12C11.3 15.54 11 14.66 11 13.68c0-3.13 2.55-5.68 5.68-5.68h.32M17 6h-.32C12.44 6 9 9.44 9 13.68c0 1.25.3 2.4.82 3.4L4.1 22.82c-.39.39-.39 1.02 0 1.41.2.2.45.29.71.29.26 0 .51-.1.71-.29l5.72-5.72c1 .52 2.15.82 3.4.82 4.24 0 7.68-3.44 7.68-7.68V11c0-2.76-2.24-5-5-5z" />
          </svg>
        </motion.div>
      )}

      {activeElement === "bird" && (
        <motion.div
          initial={{ x: "-50px", y: `${startY}%`, opacity: 0 }}
          animate={{
            x: "100vw",
            y: [`${startY}%`, `${startY - 8}%`, `${startY + 4}%`, `${startY}%`],
            opacity: [0, 0.6, 0.6, 0]
          }}
          transition={{ duration: 22, ease: "linear" }}
          onAnimationComplete={handleAnimationComplete}
          className="absolute w-8 h-6 text-texto-secundario opacity-40"
        >
          {/* Bird flapping wings */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.path
              d="M 2,12 C 6,6 12,12 12,12 C 12,12 18,6 22,12"
              animate={{ d: [
                "M 2,12 C 6,6 12,12 12,12 C 12,12 18,6 22,12",
                "M 2,16 C 6,12 12,12 12,12 C 12,12 18,12 22,16",
                "M 2,8 C 6,10 12,12 12,12 C 12,12 18,10 22,8",
                "M 2,12 C 6,6 12,12 12,12 C 12,12 18,6 22,12"
              ] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
