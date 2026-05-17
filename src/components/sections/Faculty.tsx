"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

export default function Faculty() {
  const faculty = [
    {
      name: "Dr. Namika Patel",
      role: "Dean, School of Management",
      img: "https://jguni.in/images/namika2o.webp"
    },
    {
      name: "Prof. Janvi Solanki",
      role: "Lead, School of Computing",
      img: "https://jguni.in/images/janvi-1.jpg"
    },
    {
      name: "Dr. Pratik Darji",
      role: "Professor, Management",
      img: "https://jguni.in/images/pratik-1 (1).jpg"
    },
    {
      name: "Dr. Achyut Dani",
      role: "Provost, JG University",
      img: "https://jguni.in/images/achyut-dani.jpg"
    },
    {
      name: "Dr. M.P. Chandran",
      role: "President, JG University",
      img: "https://jguni.in/images/m-p-chandran.jpg"
    },
    {
      name: "Prof. Jigardan Gadhvi",
      role: "Visiting Faculty, Media & Arts",
      img: "https://jguni.in/images/jigar-dan.jpg"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = faculty.length - visibleCards;

  const next = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  return (
    <section className="section-padding bg-neutral-50/40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4">World Class Mentors</span>
            <h2 className="h2-premium text-jgu-text">
              Our Distinguished <span className="text-jgu-red">Faculty</span>
            </h2>
          </motion.div>
          
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-neutral-200/80 flex items-center justify-center hover:bg-jgu-red hover:text-white hover:border-jgu-red transition-all bg-white shadow-[0_4px_12px_rgba(0,0,0,0.015)] hover:shadow-[0_12px_24px_rgba(160,31,36,0.15)] hover:scale-105 active:scale-95 cursor-pointer text-neutral-600"
              aria-label="Previous faculty"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-neutral-200/80 flex items-center justify-center hover:bg-jgu-red hover:text-white hover:border-jgu-red transition-all bg-white shadow-[0_4px_12px_rgba(0,0,0,0.015)] hover:shadow-[0_12px_24px_rgba(160,31,36,0.15)] hover:scale-105 active:scale-95 cursor-pointer text-neutral-600"
              aria-label="Next faculty"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Window */}
        <div className="overflow-hidden -mx-4 px-4 py-8">
          <motion.div 
            className="flex gap-8"
            animate={{ x: `-${currentIndex * (100 / visibleCards)}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 18 }}
          >
            {faculty.map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % visibleCards) * 0.1 }}
                viewport={{ once: true }}
                className="w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-21.33px)] shrink-0 group relative bg-white p-6 rounded-3xl border border-neutral-100 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.045)] hover:border-neutral-200 transition-all duration-500"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-8">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-102" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-black text-gray-900 mb-2 truncate px-2 group-hover:text-jgu-red transition-colors duration-300">{member.name}</h3>
                  <p className="text-[11px] font-bold text-neutral-400 group-hover:text-jgu-red/80 uppercase tracking-widest truncate px-2 transition-colors duration-300">{member.role}</p>
                  
                  {/* Premium line sliding reveal */}
                  <div className="mt-5 h-[2px] w-12 bg-neutral-100 mx-auto relative overflow-hidden rounded-full">
                    <div className="absolute inset-0 bg-jgu-red translate-x-[-100%] group-hover:translate-x-[0%] transition-transform duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dynamic Carousel Indicator Dots at the bottom */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                idx === currentIndex ? "w-6 bg-jgu-red" : "w-1.5 bg-neutral-200 hover:bg-neutral-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
