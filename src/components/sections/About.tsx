"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 section-padding bg-white overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Side (lg:col-span-5) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block">
              Discover JG University
            </span>
            <h2 className="h2-premium text-jgu-text leading-[1.05] tracking-tighter">
              Excellence <br />
              <span className="text-jgu-red text-editorial">by Choice.</span>
            </h2>
            <p className="text-neutral-500 text-base leading-relaxed font-medium">
              JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand, thus enabling its students to get into employment or self-employment seamlessly. It is a UGC approved University sponsored by the ASIA Charitable Trust, which has been in the field of education since 1965, successfully managing 17 colleges and 3 schools.
            </p>
          </motion.div>
 
          {/* Videos Side (lg:col-span-7) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col sm:flex-row gap-6 justify-center lg:justify-end"
          >
            {/* Video 1 */}
            <a 
              href="https://www.youtube.com/watch?v=QuRupPh1kAU"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full sm:w-[320px] aspect-video rounded-3xl overflow-hidden border border-neutral-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group cursor-pointer transition-all duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
            >
              <img 
                src="https://img.youtube.com/vi/QuRupPh1kAU/hqdefault.jpg" 
                alt="Campus Showcase Thumbnail" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-out" 
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-all duration-700" />
              
              {/* Frosted glass play button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/25 text-white rounded-full flex items-center justify-center pl-1 shadow-xl group-hover:scale-110 group-hover:bg-jgu-red group-hover:border-jgu-red transition-all duration-500">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M8 5v14l11-7z"/></svg>
              </div>
              
              {/* Video Title Details overlay */}
              <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center text-white z-25 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[10px] font-black uppercase tracking-widest">Campus Showcase</span>
                <span className="text-[10px] text-gray-300 font-medium">01:45</span>
              </div>
            </a>
 
            {/* Video 2 */}
            <a 
              href="https://www.youtube.com/watch?v=P5sIw2tbjYQ"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full sm:w-[320px] aspect-video rounded-3xl overflow-hidden border border-neutral-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group cursor-pointer transition-all duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
            >
              <img 
                src="https://img.youtube.com/vi/P5sIw2tbjYQ/hqdefault.jpg" 
                alt="Provost Message Thumbnail" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-out" 
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-all duration-700" />
              
              {/* Frosted glass play button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/25 text-white rounded-full flex items-center justify-center pl-1 shadow-xl group-hover:scale-110 group-hover:bg-jgu-red group-hover:border-jgu-red transition-all duration-500">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M8 5v14l11-7z"/></svg>
              </div>
              
              {/* Video Title Details overlay */}
              <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center text-white z-25 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[10px] font-black uppercase tracking-widest">Provost Message</span>
                <span className="text-[10px] text-gray-300 font-medium">02:15</span>
              </div>
            </a>
          </motion.div>
 
        </div>
      </div>
    </section>
  );
}
