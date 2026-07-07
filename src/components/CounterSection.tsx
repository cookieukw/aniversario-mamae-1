import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";

export default function CounterSection() {
  const birthDate = "1987-07-07";
  const [daysCount, setDaysCount] = useState(0);

  // Motion values for smooth number roll animation
  const countMotion = useMotionValue(0);
  const roundedCount = useTransform(countMotion, (latest) => Math.round(latest).toLocaleString("pt-BR"));

  const calculateDays = (dateStr: string) => {
    const birth = new Date(dateStr);
    const today = new Date();
    
    // Set both to midnight to count pure days
    birth.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    const diffTime = Math.abs(today.getTime() - birth.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    const targetDays = calculateDays(birthDate);
    setDaysCount(targetDays);

    // Animate countMotion from 0 to targetDays
    const controls = animate(countMotion, targetDays, {
      duration: 2.0,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [countMotion]);

  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-4">
      <div className="max-w-xl w-full card-paper p-6 md:p-12 rounded-2xl relative overflow-hidden text-center bg-fundo-alternativo/40 border border-rosa-claro/50">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rosa-claro via-rosa to-rosa-claro" />
        
        <p className="font-serif italic text-base md:text-xl text-texto-secundario mb-4">
          Cada momento ao seu lado é uma dádiva...
        </p>

        {/* Counter area */}
        <div className="my-6">
          <motion.div 
            className="text-4xl md:text-6xl font-serif font-semibold text-vermelho-suave tracking-tight mb-2 select-none"
            layout
          >
            <motion.span>{roundedCount}</motion.span>
          </motion.div>
          
          <p className="text-xs md:text-base font-sans tracking-wide uppercase text-texto-secundario font-medium">
            Dias de puro amor, risadas e ensinamentos.
          </p>
        </div>

        <p className="text-xs md:text-sm text-texto-secundario max-w-sm mx-auto leading-relaxed">
          Obrigado por iluminar nossos caminhos e guiar cada um dos nossos passos desde o primeiro dia.
        </p>


      </div>
    </div>
  );
}
