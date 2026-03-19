"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const sections = [
  {
    text: "Pushpendra Thakur",
    subtext: "Deputy Manager - EdTech & IT Services",
    align: "left",
    scrollRange: [0, 0.2],
  },
  {
    text: "I build digital experiences for education.",
    subtext: "LMS, SIS & AI Automation Initiatives",
    align: "left",
    scrollRange: [0.3, 0.45],
  },
  {
    text: "Bridging the gap between design and technology.",
    subtext: "Leading IT Operations & Innovation",
    align: "right",
    scrollRange: [0.55, 0.75],
  },
];

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      {sections.map((section, index) => {
        const opacity = useTransform(
          scrollYProgress,
          [section.scrollRange[0] - 0.05, section.scrollRange[0], section.scrollRange[1], section.scrollRange[1] + 0.05],
          [0, 1, 1, 0]
        );

        const y = useTransform(
          scrollYProgress,
          [section.scrollRange[0] - 0.05, section.scrollRange[1] + 0.05],
          [20, -20]
        );

        return (
          <motion.div
            key={index}
            style={{ opacity, y }}
            className={`absolute inset-0 flex h-full w-full flex-col px-6 pb-2 md:px-24 md:pb-4 ${
              section.align === "center" ? "items-center justify-end text-center" : 
              section.align === "left" ? "items-start justify-end text-left" : "items-end justify-end text-right"
            }`}
          >
            <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9]">
              {section.text}
            </h2>
            {section.subtext && (
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-white/40 sm:text-base md:text-lg">
                {section.subtext}
              </p>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
