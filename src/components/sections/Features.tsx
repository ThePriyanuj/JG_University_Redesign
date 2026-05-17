"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Globe2, Briefcase, GraduationCap, Users, Lightbulb, Clock } from "lucide-react";

export default function Features() {
  const features = [
    { text: "NEP 2020 Compliant", icon: ShieldCheck },
    { text: "Industry Expertise", icon: Briefcase },
    { text: "Global Collaborations", icon: Globe2 },
    { text: "Hands-on Tech Training", icon: Lightbulb },
    { text: "On-The-Job Training", icon: GraduationCap },
    { text: "Cross-Sectoral Internships", icon: Users },
    { text: "Capstone Projects", icon: CheckCircle2 },
    { text: "24/7 Facility Access", icon: Clock },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#A01F24] font-bold uppercase tracking-[0.3em] text-xs block mb-4"
          >
            Why Choose Us
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900"
          >
            The <span className="text-[#A01F24]">JG Advantage</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-neutral-50/60 border border-neutral-100/85 hover:bg-white hover:shadow-[0_20px_45px_rgba(160,31,36,0.04)] hover:border-jgu-red/20 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-neutral-100 flex items-center justify-center text-jgu-red mb-6 shadow-sm group-hover:bg-jgu-red group-hover:text-white group-hover:scale-105 group-hover:shadow-[0_8px_20px_rgba(160,31,36,0.2)] transition-all duration-300">
                <feat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-gray-900 group-hover:text-jgu-red transition-colors duration-300 leading-snug">
                {feat.text}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
