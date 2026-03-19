"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Award, Book, Quote, Trophy } from "lucide-react";

const education = [
  {
    degree: "MBA in International Business & MSc in Project Management",
    institution: "Currently Pursuing",
    description: "Specializing in global operations and large-scale project leadership.",
    icon: <GraduationCap className="h-6 w-6 text-white" />,
  },
  {
    degree: "Bachelor's in Management Studies, Sport Management",
    institution: "University of Mumbai",
    period: "Completed 2021",
    description: "Foundation in management, logistics, and event operations.",
    icon: <Book className="h-6 w-6 text-white" />,
  },
];

const skills = [
  "LMS & SIS Administration", "AI Automation", "IT Infrastructure", 
  "Process Optimization", "Academic Administration", "Stakeholder Management",
  "Logistics & Procurement", "Team Leadership"
];

const summaryText = "Results-driven professional with 5+ years of experience in academic operations and educational technology. Skilled in leading digital transformation across multi-campus institutions, implementing enterprise systems (SIS, LMS, mobile platforms), and driving AI-enabled classroom solutions. Proven track record of scaling projects that impact 1900+ students and 600+ staff, enhancing efficiency, student outcomes, and institutional growth.";

export default function About() {
  const summaryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: summaryRef,
    offset: ["start end", "end start"]
  });

  const words = summaryText.split(" ");

  return (
    <section className="relative z-20 bg-[#121212] px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Interactive Professional Summary */}
        <div ref={summaryRef} className="glass mb-16 overflow-hidden rounded-3xl p-6 md:mb-32 md:p-16">
          <div className="flex flex-col gap-8 md:gap-12">
            <div className="flex items-center gap-4">
               <div className="h-1px w-12 bg-white/20" />
               <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 md:text-xs">Professional Summary</h3>
            </div>
            
            <div className="relative">
              <Quote className="absolute -left-6 -top-6 h-12 w-12 text-white/5 md:-left-12 md:-top-12 md:h-20 md:w-20" />
              <div className="flex flex-col gap-6">
                <h4 className="text-xl md:text-3xl font-bold text-white tracking-tight leading-none bg-gradient-to-r from-white via-white to-white/40 bg-clip-text">
                  EdTech Strategist | Digital Transformation Leader | Academic Operations Expert
                </h4>
                <p className="flex flex-wrap gap-x-2 gap-y-1 text-base font-medium leading-relaxed text-white/20 md:text-xl lg:text-2xl tracking-wide">
                  {words.map((word, i) => {
                    const start = i / words.length;
                    const end = (i + 1) / words.length;
                    const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
                    
                    // Highlights for key metrics and terms
                    const highlights = ["5+", "1900+", "600+", "SIS,", "LMS,", "AI-enabled", "transformation", "multi-campus"];
                    const isHighlighted = highlights.some(h => word.includes(h));

                    return (
                      <motion.span 
                        key={i} 
                        style={{ opacity }} 
                        className={`text-white ${isHighlighted ? "font-black text-white" : "opacity-80"}`}
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </p>
              </div>
            </div>
            
            <motion.div 
               initial={{ width: 0 }}
               whileInView={{ width: "100%" }}
               transition={{ duration: 1.5, ease: "circOut" }}
               viewport={{ once: true }}
               className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" 
            />
          </div>
        </div>

        <div className="grid gap-16 md:gap-24 lg:grid-cols-2">
          {/* Education */}
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             viewport={{ once: true }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 px-2 border-l-2 border-white/20">Education</h3>
            <div className="mt-8 md:mt-12 space-y-8">
              {education.map((item, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 group-hover:bg-white/10 group-hover:ring-white/20 transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-white/90 transition-colors uppercase tracking-tight">{item.degree}</h4>
                    <p className="text-sm text-white/40 font-medium">{item.institution} {item.period && `• ${item.period}`}</p>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-16 md:space-y-24">
            {/* Skills */}
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 px-2 border-l-2 border-white/20">Core Expertise</h3>
              <div className="mt-8 md:mt-12 flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="glass flex items-center gap-2 rounded-xl px-4 py-3 transition-all duration-300 hover:bg-white/10 hover:border-white/20 group"
                  >
                    <Award className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white/90">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Awards & Certifications */}
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 px-2 border-l-2 border-white/20">Awards & Certificates</h3>
              <div className="mt-8 md:mt-12 space-y-6">
                 <div className="glass p-5 rounded-2xl flex items-start gap-4 ring-1 ring-white/5 hover:ring-white/20 transition-all duration-500">
                   <div className="h-10 w-10 flex-shrink-0 bg-white/5 rounded-lg flex items-center justify-center">
                     <Trophy className="h-5 w-5 text-white/40" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-white tracking-tight uppercase">Best Project Manager Award</h4>
                     <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Academy by Serosoft</p>
                   </div>
                 </div>
                 
                 <div className="glass p-5 rounded-2xl flex items-start gap-4 ring-1 ring-white/5 hover:ring-white/20 transition-all duration-500">
                   <div className="h-10 w-10 flex-shrink-0 bg-white/5 rounded-lg flex items-center justify-center">
                     <Award className="h-5 w-5 text-white/40" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-white tracking-tight uppercase">Brand Management: Aligning Business, Brand, and Behaviour</h4>
                     <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">University of London (via Coursera)</p>
                   </div>
                 </div>

                 <div className="glass p-5 rounded-2xl flex items-start gap-4 ring-1 ring-white/5 hover:ring-white/20 transition-all duration-500">
                   <div className="h-10 w-10 flex-shrink-0 bg-white/5 rounded-lg flex items-center justify-center">
                     <Award className="h-5 w-5 text-white/40" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-white tracking-tight uppercase">The Fundamentals of Digital Marketing</h4>
                     <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Google Digital Garage</p>
                   </div>
                 </div>

                 <div className="glass p-5 rounded-2xl flex items-start gap-4 ring-1 ring-white/5 hover:ring-white/20 transition-all duration-500">
                   <div className="h-10 w-10 flex-shrink-0 bg-white/5 rounded-lg flex items-center justify-center">
                     <Award className="h-5 w-5 text-white/40" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-white tracking-tight uppercase">Advanced Competitive Strategy</h4>
                     <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Ludwig Maximilian University of Munich (via Coursera)</p>
                   </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
