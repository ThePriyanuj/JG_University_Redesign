"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Programmes() {
  const categories = [
    { 
      title: "Undergraduate", 
      img: "https://jguni.in/images/ug-programmes.jpg", 
      defaultUrl: "https://jguni.in/bba.html",
      programmes: [
        { name: "BBA", href: "https://jguni.in/bba.html" },
        { name: "BCA", href: "https://jguni.in/bca.html" },
        { name: "B.Com", href: "https://jguni.in/bcom.html" },
        { name: "B.Tech", href: "https://jguni.in/b-tech.html" },
      ]
    },
    { 
      title: "Postgraduate", 
      img: "https://jguni.in/images/pg-programmes.jpg", 
      defaultUrl: "https://jguni.in/mba.html",
      programmes: [
        { name: "MBA", href: "https://jguni.in/mba.html" },
        { name: "MCA", href: "https://jguni.in/mca.html" },
        { name: "M.Com", href: "https://jguni.in/mcom.html" },
        { name: "M.Sc", href: "https://jguni.in/msc-cyber.html" },
      ]
    },
    { 
      title: "Doctoral", 
      img: "https://jguni.in/images/phd-programmes.jpg", 
      defaultUrl: "https://jguni.in/doctoral-programmes.html",
      programmes: [
        { name: "Commerce", href: "https://jguni.in/doctoral-programmes.html" },
        { name: "Management", href: "https://jguni.in/doctoral-programmes.html" },
      ]
    },
    { 
      title: "Certificate Courses", 
      img: "https://jguni.in/images/certificate-courses.jpg", 
      defaultUrl: "https://jguni.in/data-science-ai-ml-&-deep-learning.html",
      programmes: [
        { name: "Data Science", href: "https://jguni.in/data-science-ai-ml-&-deep-learning.html" },
        { name: "Blockchain", href: "https://jguni.in/blockchain.html" },
      ]
    },
  ];

  return (
    <section id="programmes" className="scroll-mt-24 section-padding bg-white">
      <div className="section-container">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-jgu-red font-bold uppercase tracking-widest text-[10px] mb-4 block"
            >
              Academic Excellence
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="h2-premium text-jgu-text"
            >
              Future-Proof <span className="text-jgu-red">Programmes</span> <br />
              <span className="text-editorial">Tailored for Industry 4.0</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pb-2"
          >
            <a 
              href="https://jguni.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-jgu-text group border-b border-gray-100 pb-2 transition-all hover:border-jgu-red"
            >
              View All Schools
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group"
            >
              <a 
                href={cat.defaultUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative block aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-gray-100 mb-6 shadow-premium transition-all duration-700 group-hover:shadow-2xl cursor-pointer"
              >
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute bottom-8 left-8 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Explore School of</p>
                  <h3 className="text-2xl font-black tracking-tighter">{cat.title}</h3>
                </div>
              </a>
              <div className="px-4">
                <a 
                  href={cat.defaultUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex justify-between items-center mb-3 group cursor-pointer"
                >
                  <h3 className="text-xl font-black text-jgu-text group-hover:text-jgu-red transition-colors duration-300 tracking-tight">
                    {cat.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-jgu-text group-hover:bg-jgu-red group-hover:text-white group-hover:border-jgu-red transition-all duration-500 transform group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>
                <div className="flex flex-wrap gap-1.5">
                  {cat.programmes.map((prog, idx) => (
                    <a 
                      key={idx}
                      href={prog.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold text-jgu-text-muted bg-neutral-100/70 border border-neutral-200/50 rounded-full px-2.5 py-0.5 uppercase tracking-wider transition-all duration-300 hover:bg-jgu-red hover:text-white hover:border-jgu-red"
                    >
                      {prog.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
