"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    text: "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. It fills me with pride to say that I am an alumnus of JG. The faculty members were more than just teachers; they served as mentors...",
    img: "https://jguni.in/images/jigar-dan.jpg"
  },
  {
    name: "Parth Rupareliya",
    role: "Art Director",
    text: "I am honored to share my experience as an alumnus of JG. My time at JG was one of my most fulfilling and life-changing experiences. They offer an exceptional academic curriculum that emphasizes both theoretical and practical learning.",
    img: "https://jguni.in/images/parth-ruparelia.jpg"
  },
  {
    name: "Parth Raval",
    role: "Creative Producer, Colors Gujarati",
    text: "I am pleased to state that my career has been significantly shaped by the education I received at JG. The demanding academic programme and top-notch teachers enabled me to establish a solid foundation in my field of study.",
    img: "https://jguni.in/images/parth-raval.jpg"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="scroll-mt-24 section-padding bg-white overflow-hidden">
      <div className="section-container relative">
        <div className="text-center mb-20">
          <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4">Voice of Our Alumni</span>
          <h2 className="h2-premium text-jgu-text">JG Alumni <span className="text-jgu-red">Testimonials</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto bg-neutral-50/40 rounded-[2.5rem] p-8 md:p-16 shadow-[0_4px_30px_rgba(0,0,0,0.015)] border border-neutral-100/80">
          <Quote className="absolute top-8 left-8 w-16 h-16 text-[#A01F24] opacity-[0.05]" />
          
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center relative z-10"
          >
            <p className="text-lg md:text-2xl text-neutral-600 font-serif italic mb-10 leading-relaxed max-w-3xl mx-auto">
              "{testimonials[current].text}"
            </p>
            <div className="flex items-center gap-4">
              <img 
                src={testimonials[current].img} 
                alt={testimonials[current].name} 
                className="w-14 h-14 rounded-full object-cover border border-neutral-200/80 shadow-[0_8px_20px_rgba(0,0,0,0.05)]" 
              />
              <div className="text-left">
                <h4 className="font-black text-gray-900 text-base tracking-tight">{testimonials[current].name}</h4>
                <p className="text-[#A01F24] font-black text-[10px] uppercase tracking-widest">{testimonials[current].role}</p>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-8 z-20">
            <button 
              onClick={prev} 
              className="w-12 h-12 bg-white border border-neutral-200/80 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.015)] text-neutral-600 hover:text-white hover:bg-jgu-red hover:border-jgu-red hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-8 z-20">
            <button 
              onClick={next} 
              className="w-12 h-12 bg-white border border-neutral-200/80 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.015)] text-neutral-600 hover:text-white hover:bg-jgu-red hover:border-jgu-red hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
