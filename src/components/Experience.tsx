"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Laptop, GraduationCap, Users, Cpu, Database, Award, Settings, Trophy, CalendarCheck, ShieldCheck, Rocket, UserPlus, Search } from "lucide-react";

const experiences = [
  {
    role: "Deputy Manager – EdTech & IT Services",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "April 2025 – Present",
    description: "Managed IT support operations for LMS, SIS, chatbot systems, and enterprise education platforms. Implemented AI automation solutions to reduce manual administrative workload. Oversaw IT infrastructure management including Wi-Fi networks, biometric systems, and hardware assets.",
    icon: <Settings className="h-6 w-6" />,
    tags: ["LMS/SIS", "AI Automation", "IT Operations"],
  },
  {
    role: "Deputy Manager – Academics",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "April 2024 – April 2025",
    description: "Oversee academic programs to ensure operational efficiency and student success. Led the administration team in managing LMS, SIS, and other learning platforms. Oversaw the end-to-end onboarding of software solutions, ensuring seamless implementation and integration.",
    icon: <GraduationCap className="h-6 w-6" />,
    tags: ["Academic Ops", "LMS Admin", "Strategic Initiatives"],
  },
  {
    role: "Senior Program Administrator",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "April 2023 – April 2024",
    description: "Coordinated multiple academic programs, streamlining operations for improved efficiency. Designed and implemented initiatives to enhance student engagement and retention. Managed program logistics, including scheduling and resource allocation.",
    icon: <CalendarCheck className="h-6 w-6" />,
    tags: ["Program Admin", "Student Engagement", "Logistics"],
  },
  {
    role: "Administration and Operations Executive",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "May 2021 – Sep 2023",
    description: "Oversaw operations and administrative functions for sports and educational programs. Streamlined workflows, managed vendor contracts, procurement, and logistics for events and academic initiatives. Coordinated cross-functional teams for efficient execution.",
    icon: <Briefcase className="h-6 w-6" />,
    tags: ["Ops Management", "Procurement", "Cross-functional"],
  },
  {
    role: "Program Lead - Sports & Events (Intern)",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "Sep 2020 – May 2021",
    description: "Led the execution of sports events, managing registration, scheduling, and coordination. Ensured smooth on-site operations for large-scale events, handling logistics and stakeholder communication. Organized tournaments and engagement activities.",
    icon: <Trophy className="h-6 w-6" />,
    tags: ["Sports Events", "Event Logistics", "Coordination"],
  },
  {
    role: "Operations Intern",
    company: "Big Education",
    location: "Dubai, UAE",
    period: "Feb 2020 - Sep 2020",
    description: "Led the overall planning and execution of the Dubai World Games (DWG), a multi-sport event bringing school students from around the world to Dubai. Coordinated logistics, event operations, and stakeholder management for a successful experience.",
    icon: <Rocket className="h-6 w-6" />,
    tags: ["World Games", "Global Logistics", "Planning"],
  },
  {
    role: "Central Coordinator",
    company: "Sportz Village XP",
    location: "Mumbai, India",
    period: "June 2019 – Jan 2020",
    description: "Facilitated team coordination, optimizing workflows to enhance event efficiency. Oversaw event logistics, scheduling, and participant engagement to ensure a smooth experience for large-scale sporting activities.",
    icon: <Users className="h-6 w-6" />,
    tags: ["Team Coordination", "Event Efficiency", "Participant Engagement"],
  },
  {
    role: "Venue Manager",
    company: "Sports For All (SFA)",
    location: "Mumbai, India",
    period: "Feb 2019 – March 2019",
    description: "Supervised cricket venues for the Mumbai Indian Cricket Tournament 2019. Ensured smooth execution of matches through effective logistics management and on-site vendor/staff coordination.",
    icon: <ShieldCheck className="h-6 w-6" />,
    tags: ["Venue Management", "Tournament Ops", "Supervision"],
  },
  {
    role: "Senior Consultant (Part Time)",
    company: "Herbalife Nutrition",
    location: "Mumbai, India",
    period: "June 2020 – June 2021",
    description: "Advised clients on health and fitness products, enhancing customer engagement and satisfaction. Managed sales targets and implemented marketing strategies to drive revenue growth and promote tailored recommendations.",
    icon: <Search className="h-6 w-6" />,
    tags: ["Consulting", "Marketing Strategy", "Customer Success"],
  },
];

export default function Experience() {
  return (
    <section className="relative z-20 min-h-screen bg-[#121212] px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 md:text-sm">Professional Journey</h3>
          <h2 className="mt-4 text-2xl font-bold text-white md:text-6xl tracking-tight">Driving Excellence in EdTech & Ops.</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass glass-hover group flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-white/5 p-3 text-white ring-1 ring-white/10 group-hover:bg-white/10 group-hover:ring-white/20 transition-all duration-300">
                    {exp.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/25">{exp.period}</span>
                </div>
                <div className="mt-8">
                  <h4 className="text-lg font-bold text-white group-hover:text-white transition-colors leading-tight">{exp.role}</h4>
                  <p className="mt-2 text-xs font-semibold text-white/40 uppercase tracking-wider">{exp.company} • {exp.location}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/60 line-clamp-4 group-hover:line-clamp-none transition-all duration-300">{exp.description}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="rounded-lg bg-white/5 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-white/30 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
