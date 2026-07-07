import React from "react";
import { motion } from "motion/react";
import { timelineItems } from "../data";
import { Heart } from "lucide-react";

export default function TimelineSection() {
  return (
    <div className="py-16 px-4 max-w-4xl mx-auto relative">
      <div className="text-center mb-16">
        <h3 className="font-serif text-3xl md:text-4xl text-texto-principal mb-3">
          Nossa Linha do Tempo
        </h3>
        <p className="font-sans text-xs md:text-sm text-texto-secundario max-w-sm mx-auto leading-relaxed">
          Alguns dos marcos mais valiosos que carregaremos para sempre no peito. Obrigado por cada capítulo da nossa história.
        </p>
      </div>

      {/* Timeline spine container */}
      <div className="relative">
        {/* Vertical dotted line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] border-l-2 border-dashed border-rosa-claro/40 -translate-x-1/2 z-0" />

        {/* Timeline Items */}
        <div className="space-y-12 md:space-y-16">
          {timelineItems.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.id}
                className="flex flex-col md:flex-row relative items-start md:items-center z-10"
              >
                {/* Heart Marker */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center bg-fundo-principal w-8 h-8 rounded-full border border-rosa-claro/50 shadow-xs">
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.3 }}
                  >
                    <Heart className="w-4 h-4 fill-rosa text-rosa" />
                  </motion.div>
                </div>

                {/* Content Box */}
                <div
                  className={`w-full md:w-[45%] pl-12 md:pl-0 ${
                    isEven ? "md:mr-auto md:text-right" : "md:ml-auto md:text-left"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="p-6 rounded-xl card-paper inline-block max-w-md w-full bg-fundo-alternativo/20 hover:border-rosa/30 transition-colors duration-300 text-left"
                  >
                    <span className="font-cursive text-2xl text-rosa block mb-1">
                      Capítulo 0{idx + 1}
                    </span>
                    <h4 className="font-serif text-xl text-texto-principal mb-2 leading-tight">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-texto-secundario leading-relaxed font-light">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
