"use client";

import { motion } from "framer-motion";

export default function Campus() {
  const amenities = [
    { name: "IIoT Lab", img: "https://jguni.in/images/lab.png" },
    { name: "R&D + Incubation", img: "https://jguni.in/images/r&d.png" },
    { name: "Tech-enabled Library", img: "https://jguni.in/images/library.png" },
    { name: "Wi-Fi Enabled Campus", img: "https://jguni.in/images/wi-fi-campus.png" }
  ];

  return (
    <section id="campus" className="scroll-mt-24 section-padding bg-neutral-50/50 overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-20">
          <span className="text-jgu-red font-black uppercase tracking-[0.25em] text-[10px] md:text-xs block mb-4">World Class Environment</span>
          <h2 className="h2-premium text-jgu-text">Our Infrastructure & <span className="text-jgu-red">Campus</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Main Campus Image */}
          <div className="aspect-[16/10] rounded-3xl overflow-hidden relative border border-neutral-100 shadow-[0_4px_25px_rgba(0,0,0,0.015)] group cursor-pointer">
            <img 
              src="https://jguni.in/images/campus/3.jpg" 
              alt="Campus" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white z-10">
              <span className="text-[10px] font-black uppercase tracking-widest text-jgu-gold block mb-2">Operational Showcase</span>
              <h3 className="font-black text-2xl tracking-tight">Main Campus</h3>
            </div>
          </div>

          {/* Upcoming Campus Image */}
          <div className="aspect-[16/10] rounded-3xl overflow-hidden relative border border-neutral-100 shadow-[0_4px_25px_rgba(0,0,0,0.015)] group cursor-pointer">
            <img 
              src="https://jguni.in/images/CRM08261-fin.webp" 
              alt="Upcoming Campus" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white z-10">
              <span className="text-[10px] font-black uppercase tracking-widest text-jgu-gold block mb-2">Expansion & Futures</span>
              <h3 className="font-black text-2xl tracking-tight">Upcoming Campus</h3>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-4 bg-white p-8 rounded-3xl border border-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(160,31,36,0.03)] hover:border-jgu-red/10 transition-all duration-500 hover:-translate-y-1 text-center group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-neutral-50/80 border border-neutral-100 flex items-center justify-center p-4 group-hover:bg-jgu-red/5 group-hover:border-jgu-red/10 group-hover:scale-105 transition-all duration-500">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-500" 
                />
              </div>
              <p className="font-bold text-neutral-800 text-sm tracking-tight group-hover:text-jgu-red transition-colors duration-300">{item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
