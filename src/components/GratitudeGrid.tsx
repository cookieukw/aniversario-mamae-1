import React from "react";
import { gratitudeCards } from "../data";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function GratitudeGrid() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h3 className="font-serif text-3xl md:text-4xl text-texto-principal mb-3">
          Motivos para Agradecer
        </h3>
        <p className="font-sans text-sm text-texto-secundario max-w-md mx-auto leading-relaxed">
          Embora nós pudéssemos listar um milhão de razões, aqui estão alguns dos maiores motivos pelos quais nossos corações transbordam de gratidão por você.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gratitudeCards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{
              y: -4,
              borderColor: "rgba(232, 141, 164, 0.4)",
              transition: { duration: 0.2 }
            }}
            className="p-6 md:p-8 rounded-xl border border-rosa-claro/20 bg-[#FFFDFC] card-paper flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <div className="flex items-center gap-2 text-rosa mb-4">
                <Heart className="w-4 h-4 fill-rosa-claro/40" />
                <span className="text-[10px] tracking-widest uppercase font-mono text-texto-secundario font-semibold">
                  Mamãe, obrigado por...
                </span>
              </div>

              <h4 className="font-serif text-xl md:text-2xl text-texto-principal mb-3 leading-tight">
                {card.title}
              </h4>

              <p className="font-sans text-xs md:text-sm text-texto-secundario leading-relaxed font-light">
                {card.reason}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <span className="font-cursive text-2xl text-rosa-claro select-none">
                {`0${idx + 1}`}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
