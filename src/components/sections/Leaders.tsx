"use client";

import { motion } from "framer-motion";
import { Quote, ArrowRight } from "lucide-react";

export default function Leaders() {
  const leaders = [
    {
      name: "M.P Chandran",
      role: "President, JG University",
      desc: "Postgraduate in management with more than 30 years of senior and board-level experience. Chairperson of the Education Task Force and Chairman of ASIA Charitable Trust.",
      img: "https://jguni.in/images/m-p-chandran.jpg",
      color: "from-jgu-red/20 to-red-950/10"
    },
    {
      name: "Dr. Achyut Dani",
      role: "Provost, JG University",
      desc: "Doctorate in management with over 21 years of academic and industry expertise. Fellow member of the Committee for Review of Education and Training (CRET) of ICAI.",
      img: "https://jguni.in/images/achyut-dani.jpg",
      color: "from-jgu-gold/25 to-yellow-900/10"
    }
  ];

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4"
          >
            Visionary Leadership
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="h2-premium text-jgu-text"
          >
            Guided by <span className="text-jgu-red">Experience</span>
          </motion.h2>
        </div>

        <div className="space-y-12">
          {leaders.map((leader, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center bg-white p-8 md:p-12 rounded-[2.5rem] border border-neutral-100 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.03)] hover:border-neutral-200 transition-all duration-[0.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group`}
            >
              <div className="relative shrink-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${leader.color} rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <img 
                  src={leader.img} 
                  alt={leader.name} 
                  className="relative w-64 h-80 object-cover rounded-[2rem] border border-neutral-100 shadow-[0_15px_35px_rgba(0,0,0,0.04)] grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                />
              </div>

              <div className="flex-1 space-y-6 text-center md:text-left">
                <Quote className="w-12 h-12 text-[#A01F24] opacity-[0.07] mx-auto md:mx-0" />
                <div>
                  <h3 className="text-3xl font-black text-gray-900 mb-2">{leader.name}</h3>
                  <p className="text-xs font-bold text-jgu-red uppercase tracking-widest">{leader.role}</p>
                </div>
                <p className="text-lg text-neutral-500 leading-relaxed italic font-medium">
                  "{leader.desc}"
                </p>
                <div className="flex justify-center md:justify-start">
                  <a 
                    href="https://jguni.in/our-leaders.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-jgu-red hover:text-jgu-red/90 cursor-pointer uppercase tracking-widest text-xs transition-all border-b border-transparent hover:border-jgu-red pb-1"
                  >
                    <span>Read Full Message</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
