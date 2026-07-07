import React from "react";
import { motion } from "motion/react";

export default function LetterSection() {
  return (
    <div className="w-full flex justify-center py-8 px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="max-w-2xl w-full bg-[#FFFDFC] border border-rosa-claro/20 rounded-md p-6 md:p-14 shadow-md relative overflow-hidden"
      >
        {/* Decorative corner borders */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-rosa-claro/30" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-rosa-claro/30" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-rosa-claro/30" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-rosa-claro/30" />

        {/* Vintage envelope lining watermark */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-repeat-x" style={{
          backgroundImage: "repeating-linear-gradient(45deg, #E88DA4, #E88DA4 10px, transparent 10px, transparent 20px, #7A9270 20px, #7A9270 30px, transparent 30px, transparent 40px)",
          backgroundSize: "40px 6px"
        }} />

        {/* Letter content */}
        <div className="mt-4 space-y-6 text-texto-principal font-serif leading-relaxed text-sm md:text-lg">
          <p className="font-cursive text-3xl md:text-4xl text-rosa mb-2">Querida Mamãe,</p>

          <p className="indent-6 md:indent-8 font-light">
            Hoje é o seu dia, mas a verdade é que quem recebe o maior presente todos os dias somos nós, simplesmente por termos você como nossa mamãe.
          </p>

          <p className="indent-6 md:indent-8 font-light">
            No meio da correria cotidiana, muitas vezes deixamos de dizer o que realmente importa. Esta carta é um pequeno refúgio para te lembrar do tamanho do seu espaço nas nossas vidas. Cada abraço apertado nos momentos difíceis, cada palavra de incentivo e até mesmo as preocupações silenciosas moldaram quem nós somos hoje.
          </p>

          <p className="indent-6 md:indent-8 font-light">
            Você é a nossa maior inspiração. Em cada gesto seu, vemos uma combinação indescritível de doçura, resiliência e elegância. Se hoje nós conseguimos olhar para o futuro com esperança, é porque você é o farol que ilumina nossos caminhos.
          </p>

          <p className="indent-6 md:indent-8 font-light">
            Desejamos que o seu dia seja tão lindo, calmo e acolhedor quanto o sentimento que você espalha por onde passa. Que sua vida continue sendo esse jardim florido que tanto nos encanta.
          </p>

          <div className="pt-10 flex flex-col items-end">
            <p className="text-xs md:text-sm font-sans tracking-widest text-texto-secundario uppercase italic font-light mb-2 text-right">
              Com todo o carinho e amor do mundo,
            </p>
            <p className="font-cursive text-4xl text-vermelho-suave tracking-wide pr-4 select-none">
              Erik
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
