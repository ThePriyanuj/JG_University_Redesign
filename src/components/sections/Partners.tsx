"use client";

import { motion } from "framer-motion";

const partners = [
  "https://jguni.in/images/coding.png",
  "https://jguni.in/images/ibm.png",
  "https://jguni.in/images/isro.png",
  "https://jguni.in/images/sac.png",
  "https://jguni.in/images/yudiz.png",
  "https://jguni.in/images/dev.png",
  "https://jguni.in/images/aventure.png",
  "https://jguni.in/images/samy.png",
  "https://jguni.in/images/asian-african.png",
  "https://jguni.in/images/virtual-height.png"
];

export default function Partners() {
  return (
    <section id="partners" className="scroll-mt-24 py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4">
          Academic & Technology Integrations
        </span>
        <h2 className="h2-premium text-jgu-text">
          Academic & Technology <span className="text-jgu-red">Partners</span>
        </h2>
      </div>
      
      {/* Infinite Scroll Marquee with Edge Vignettes */}
      <div className="relative w-full flex overflow-x-hidden before:absolute before:inset-y-0 before:left-0 before:w-20 md:before:w-40 before:bg-gradient-to-r before:from-white before:to-transparent before:z-10 after:absolute after:inset-y-0 after:right-0 after:w-20 md:after:w-40 after:bg-gradient-to-l after:from-white after:to-transparent after:z-10">
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center px-8">
          {[...partners, ...partners].map((src, idx) => (
            <a 
              key={idx}
              href="https://jguni.in/industry-linkage.html"
              target="_blank"
              rel="noopener noreferrer"
              className="block shrink-0"
            >
              <img 
                src={src} 
                alt={`Partner ${idx}`} 
                className="h-10 md:h-12 w-auto object-contain grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer" 
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
