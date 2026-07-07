import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Particle {
  id: number;
  x: number; // horizontal start percentage (0-100)
  size: number; // size in pixels
  duration: number; // float speed
  delay: number; // start delay
  rotation: number; // initial rotation
  type: "heart" | "petal" | "leaf";
  color: string;
}

export default function FloatingHearts({ count = 8 }: { count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const types: ("heart" | "petal" | "leaf")[] = ["heart", "petal", "leaf"];
    const colors = [
      "#E88DA4", // Rosa
      "#F6D7DE", // Rosa claro
      "#D86565", // Vermelho suave
      "#CDA56A", // Dourado
      "#7A9270", // Verde folhas
    ];

    const generated: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 14 + 10, // 10px to 24px
      duration: Math.random() * 15 + 15, // 15s to 30s for slow and calm floating
      delay: Math.random() * 5,
      rotation: Math.random() * 360,
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setParticles(generated);
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              y: "105%",
              x: `${p.x}%`,
              opacity: 0,
              rotate: p.rotation,
            }}
            animate={{
              y: "-10%",
              x: [
                `${p.x}%`,
                `${p.x + (Math.random() * 12 - 6)}%`,
                `${p.x + (Math.random() * 12 - 6)}%`,
              ],
              opacity: [0, 0.6, 0.6, 0],
              rotate: p.rotation + (Math.random() * 180 - 90),
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
              delay: p.delay,
            }}
            className="absolute"
            style={{ width: p.size, height: p.size }}
          >
            {p.type === "heart" && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full opacity-60">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
            {p.type === "petal" && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full opacity-50">
                <path d="M12 2C8 6 4 10 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8c0-4-4-8-8-12z" />
              </svg>
            )}
            {p.type === "leaf" && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full opacity-40">
                <path d="M17 8c.98 0 1.86.3 2.62.82L19.5 10c-.78-.54-1.68-.82-2.5-.82-2.53 0-4.5 1.97-4.5 4.5 0 .82.28 1.72.82 2.5l-1.18.12C11.3 15.54 11 14.66 11 13.68c0-3.13 2.55-5.68 5.68-5.68h.32M17 6h-.32C12.44 6 9 9.44 9 13.68c0 1.25.3 2.4.82 3.4L4.1 22.82c-.39.39-.39 1.02 0 1.41.2.2.45.29.71.29.26 0 .51-.1.71-.29l5.72-5.72c1 .52 2.15.82 3.4.82 4.24 0 7.68-3.44 7.68-7.68V11c0-2.76-2.24-5-5-5z" />
              </svg>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
