import React from "react";
import { motion } from "motion/react";

export default function DelicateFlowerCorners() {
  return (
    <>
      {/* Left Corner Delicate Flower */}
      <motion.div
        className="fixed bottom-0 left-0 w-32 h-32 md:w-48 md:h-48 pointer-events-auto z-10 origin-bottom-left"
        whileHover={{
          rotate: [0, -3, 3, -1.5, 1.5, 0],
          transition: { duration: 1.5, ease: "easeInOut" }
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-60 text-verde-folhas"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Stems */}
          <path d="M10 190 C 40 150, 70 140, 80 100" />
          <path d="M10 190 C 30 130, 45 100, 40 70" />
          <path d="M10 190 C 60 160, 90 150, 110 115" />

          {/* Leaves */}
          <path d="M35 150 C 25 140, 20 135, 25 125 C 35 130, 40 140, 35 150 Z" fill="#7A9270" fillOpacity="0.15" />
          <path d="M62 135 C 72 140, 80 145, 78 155 C 68 152, 60 142, 62 135 Z" fill="#7A9270" fillOpacity="0.15" />
          <path d="M28 110 C 18 105, 15 95, 22 90 C 30 92, 32 102, 28 110 Z" fill="#7A9270" fillOpacity="0.15" />

          {/* Flowers (Watercolor style overlay fills) */}
          {/* Main Flower 1 (Db/Pink color accent) */}
          <g transform="translate(80, 100)">
            <circle cx="0" cy="0" r="10" fill="#F6D7DE" fillOpacity="0.6" />
            <path d="M -15,-5 C -25,-15 -15,-25 -5,-15 C 5,-25 15,-15 5,-5 C 15,5 5,15 -5,5 C -15,15 -25,5 -15,-5 Z" fill="#E88DA4" fillOpacity="0.4" />
            <circle cx="0" cy="0" r="4" fill="#CDA56A" />
          </g>

          {/* Flower 2 */}
          <g transform="translate(40, 70)">
            <circle cx="0" cy="0" r="8" fill="#F6D7DE" fillOpacity="0.5" />
            <path d="M -10,-3 C -18,-10 -10,-18 -3,-10 C 3,-18 10,-10 3,-3 C 10,3 3,10 -3,3 C -10,10 -18,3 -10,-3 Z" fill="#E88DA4" fillOpacity="0.35" />
            <circle cx="0" cy="0" r="3" fill="#CDA56A" />
          </g>

          {/* Flower 3 */}
          <g transform="translate(110, 115)">
            <circle cx="0" cy="0" r="6" fill="#F6D7DE" fillOpacity="0.5" />
            <path d="M -8,-2 C -14,-8 -8,-14 -2,-8 C 4,-14 8,-8 2,-2 C 8,2 2,8 -2,2 C -8,8 -14,2 -8,-2 Z" fill="#D86565" fillOpacity="0.3" />
            <circle cx="0" cy="0" r="2" fill="#CDA56A" />
          </g>
        </svg>
      </motion.div>

      {/* Right Corner Delicate Flower */}
      <motion.div
        className="fixed bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 pointer-events-auto z-10 origin-bottom-right"
        whileHover={{
          rotate: [0, 3, -3, 1.5, -1.5, 0],
          transition: { duration: 1.5, ease: "easeInOut" }
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-60 text-verde-folhas"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Stems */}
          <path d="M190 190 C 160 150, 130 140, 120 100" />
          <path d="M190 190 C 170 130, 155 100, 160 70" />
          <path d="M190 190 C 140 160, 110 150, 90 115" />

          {/* Leaves */}
          <path d="M165 150 C 175 140, 180 135, 175 125 C 165 130, 160 140, 165 150 Z" fill="#7A9270" fillOpacity="0.15" />
          <path d="M138 135 C 128 140, 120 145, 122 155 C 132 152, 140 142, 138 135 Z" fill="#7A9270" fillOpacity="0.15" />
          <path d="M172 110 C 182 105, 185 95, 178 90 C 170 92, 168 102, 172 110 Z" fill="#7A9270" fillOpacity="0.15" />

          {/* Flowers */}
          {/* Main Flower 1 */}
          <g transform="translate(120, 100)">
            <circle cx="0" cy="0" r="10" fill="#F6D7DE" fillOpacity="0.6" />
            <path d="M -15,-5 C -25,-15 -15,-25 -5,-15 C 5,-25 15,-15 5,-5 C 15,5 5,15 -5,5 C -15,15 -25,5 -15,-5 Z" fill="#E88DA4" fillOpacity="0.4" />
            <circle cx="0" cy="0" r="4" fill="#CDA56A" />
          </g>

          {/* Flower 2 */}
          <g transform="translate(160, 70)">
            <circle cx="0" cy="0" r="8" fill="#F6D7DE" fillOpacity="0.5" />
            <path d="M -10,-3 C -18,-10 -10,-18 -3,-10 C 3,-18 10,-10 3,-3 C 10,3 3,10 -3,3 C -10,10 -18,3 -10,-3 Z" fill="#E88DA4" fillOpacity="0.35" />
            <circle cx="0" cy="0" r="3" fill="#CDA56A" />
          </g>

          {/* Flower 3 */}
          <g transform="translate(90, 115)">
            <circle cx="0" cy="0" r="6" fill="#F6D7DE" fillOpacity="0.5" />
            <path d="M -8,-2 C -14,-8 -8,-14 -2,-8 C 4,-14 8,-8 2,-2 C 8,2 2,8 -2,2 C -8,8 -14,2 -8,-2 Z" fill="#D86565" fillOpacity="0.3" />
            <circle cx="0" cy="0" r="2" fill="#CDA56A" />
          </g>
        </svg>
      </motion.div>
    </>
  );
}
