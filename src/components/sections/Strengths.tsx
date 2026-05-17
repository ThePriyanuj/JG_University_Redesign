"use client";

import { motion } from "framer-motion";

const strengths = [
  {
    title: "Interdisciplinary Approach",
    desc: "Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures and methods of understanding",
    icon: "https://jguni.in/images/opportunities.png"
  },
  {
    title: "Immersive & Experiential Learning",
    desc: "Exposure to real-life projects to develop hands-on expertise",
    icon: "https://jguni.in/images/mortarboard.png"
  },
  {
    title: "Whole Brain Learning Pedagogy",
    desc: "Pedagogy that empower learners to acquire future-proof technical skills and moulds them into creative thinkers",
    icon: "https://jguni.in/images/learning.png"
  },
  {
    title: "Faculty from Academia & Industry",
    desc: "Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience",
    icon: "https://jguni.in/images/presentation.png"
  }
];

export default function Strengths() {
  return (
    <section className="section-padding bg-neutral-50/50 overflow-hidden">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4">Core Competencies</span>
          <h2 className="h2-premium text-jgu-text">Our Key <span className="text-jgu-red">Strengths</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {strengths.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start gap-6 bg-white p-8 rounded-[2rem] border border-neutral-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(160,31,36,0.03)] hover:border-jgu-red/10 transition-all duration-500 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center bg-neutral-50/80 border border-neutral-100 group-hover:bg-jgu-red/5 group-hover:border-jgu-red/10 transition-all duration-500">
                <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-jgu-red transition-colors duration-300">{item.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm font-medium">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
