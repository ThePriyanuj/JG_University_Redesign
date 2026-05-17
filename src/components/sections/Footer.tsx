"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-neutral-950 text-white pt-24 pb-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <span className="font-black text-3xl tracking-tighter text-white">
              JG <span className="text-jgu-red">UNIVERSITY</span>
            </span>
            <p className="text-neutral-400 text-sm leading-relaxed font-medium">
              JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a 
                href="https://www.facebook.com/JGUnIIndia" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:bg-jgu-red hover:border-jgu-red hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/jguniversity" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:bg-jgu-red hover:border-jgu-red hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com/_JGUniversity" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:bg-jgu-red hover:border-jgu-red hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/company/99373780/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:bg-jgu-red hover:border-jgu-red hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCyR1OyKN8l2Srj5G0H1WRyg/featured" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:bg-jgu-red hover:border-jgu-red hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-neutral-300 mb-6">Quick Links</h4>
            <ul className="space-y-3 text-neutral-400 text-sm font-medium">
              <li><a href="https://jguni.in/why-us.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">About Us <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="https://jguni.in/admissions.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Admissions <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="#programmes" className="hover:text-jgu-red transition-colors">Programmes</a></li>
              <li><a href="https://jguni.in/campus.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Campus <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="https://jguni.in/contact-us.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Contact <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-neutral-300 mb-6">Programmes</h4>
            <ul className="space-y-3 text-neutral-400 text-sm font-medium">
              <li><a href="https://jguni.in/bba.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Undergraduate <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="https://jguni.in/mba.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Postgraduate <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="https://jguni.in/doctoral-programmes.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Doctoral <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
              <li><a href="https://jguni.in/data-science-ai-ml-&-deep-learning.html" target="_blank" rel="noopener noreferrer" className="hover:text-jgu-red transition-colors flex items-center gap-1.5">Certificate Courses <ExternalLink className="w-3 h-3 opacity-60" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-neutral-300 mb-6">Contact Us</h4>
            <ul className="space-y-3 text-neutral-400 text-sm font-medium leading-relaxed">
              <li>ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054, Gujarat</li>
              <li>Email: <a href="mailto:connect@jguni.in" className="hover:text-jgu-red transition-colors">connect@jguni.in</a></li>
              <li>Phone: <a href="tel:+917567756758" className="hover:text-jgu-red transition-colors">+91 7567 7567 58</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
          <p>&copy; {new Date().getFullYear()} JG University. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <a href="https://jguni.in/privacy-policy.html" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300 transition-colors flex items-center gap-1">Privacy Policy <ExternalLink className="w-2.5 h-2.5 opacity-60" /></a>
            <a href="https://jguni.in/terms-conditions.html" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300 transition-colors flex items-center gap-1">Terms & Conditions <ExternalLink className="w-2.5 h-2.5 opacity-60" /></a>
            <a href="https://jguni.in/JG%20University%20Guidelines.html" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300 transition-colors flex items-center gap-1">Mandatory Disclosure <ExternalLink className="w-2.5 h-2.5 opacity-60" /></a>
            <a href="https://jguni.in/A_Handbook_on_Basics_of_Cyber_Hygiene.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300 transition-colors flex items-center gap-1">Cyber Hygiene Handbook <ExternalLink className="w-2.5 h-2.5 opacity-60" /></a>
            <a href="https://n2nsolution.co/" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300 transition-colors flex items-center gap-1">Powered by N2N Solutions <ExternalLink className="w-2.5 h-2.5 opacity-60" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
