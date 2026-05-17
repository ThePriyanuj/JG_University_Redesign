"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Award, Compass } from "lucide-react";

const images = [
  "https://jguni.in/images/Untitled-3.webp",
  "https://jguni.in/images/slider-thumbnail-1.jpg",
  "https://jguni.in/images/Untitled-12.webp",
  "https://jguni.in/images/Untitled-1.webp"
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white">
      {/* Background Cinematic Slideshow */}
      {images.map((img, index) => (
        <motion.div
          key={img}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ 
            opacity: index === currentIndex ? 1 : 0,
            scale: index === currentIndex ? 1.04 : 1
          }}
          transition={{ 
            opacity: { duration: 1.5, ease: "easeInOut" },
            scale: { duration: 5.5, ease: "easeOut" }
          }}
        >
          <img
            src={img}
            alt={`Banner ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}

      {/* Ultra-subtle left-to-right light scrim for text readability (virtually invisible) */}
      <div className="absolute inset-y-0 left-0 w-full md:w-1/2 bg-gradient-to-r from-white/40 via-white/10 to-transparent z-10 pointer-events-none" />

      {/* Bottom Edge Fade: Ultra-minimal feather-light edge softening to blend with white section below */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/90 via-white/15 to-transparent z-10 pointer-events-none" />

      {/* Hero Content Wrapper */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-6 md:space-y-8"
        >
          {/* Large Hero Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7.5xl font-black text-neutral-900 tracking-tighter leading-[0.9] uppercase">
            Shape The <span className="text-transparent bg-clip-text bg-gradient-to-r from-jgu-red via-[#F39C12] to-jgu-gold">Future</span> <br />
            <span className="text-editorial text-3xl md:text-5xl lg:text-6.5xl text-neutral-500 lowercase tracking-normal font-light block mt-1">
              of professional learning.
            </span>
          </h1>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a
              href="#programmes"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-jgu-red hover:bg-red-800 text-white font-extrabold text-[11px] md:text-xs tracking-widest uppercase px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg shadow-jgu-red/10 transition-all duration-300"
            >
              Explore Programmes
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
            
            <motion.a
              href="https://jguni.in/admissions.html"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-neutral-900 hover:bg-black text-white font-extrabold text-[11px] md:text-xs tracking-widest uppercase px-8 py-4 rounded-xl border border-neutral-800/20 shadow-lg shadow-neutral-900/5 transition-all duration-300"
            >
              Admissions 2026
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Cinematic Slide Navigation & Progress Bar Indicator */}
      <div className="absolute left-6 md:left-12 lg:left-24 bottom-12 z-20 flex items-center gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="relative w-12 h-[3px] bg-neutral-200 overflow-hidden transition-all duration-300 hover:bg-neutral-300"
          >
            {index === currentIndex && (
              <motion.div 
                key={currentIndex}
                initial={{ left: "-100%" }}
                animate={{ left: "0%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="absolute inset-0 bg-jgu-red"
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
