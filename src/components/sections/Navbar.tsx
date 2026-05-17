"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Search, Phone, ArrowUpRight, ChevronDown, 
  BookOpen, Building2, Network, Globe2, Sparkles, Newspaper, Award, Mail 
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  
  // Real-time search engine states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{ name: string; type: string; href: string }[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const searchableItems = [
    // Programmes
    { name: "BBA - Bachelor of Business Administration (3 Years)", type: "Programme", href: "#programmes" },
    { name: "BBA (Hons) - International Trade & Finance (4 Years)", type: "Programme", href: "#programmes" },
    { name: "iMBA - Integrated Master of Business Administration (5 Years)", type: "Programme", href: "#programmes" },
    { name: "BCA - Bachelor of Computer Applications", type: "Programme", href: "#programmes" },
    { name: "B.Com - Bachelor of Commerce", type: "Programme", href: "#programmes" },
    { name: "B.Tech - Bachelor of Technology (CSE, Civil, Mechanical)", type: "Programme", href: "#programmes" },
    { name: "MBA - Master of Business Administration (2 Years)", type: "Programme", href: "#programmes" },
    { name: "MCA - Master of Computer Applications", type: "Programme", href: "#programmes" },
    { name: "M.Com - Master of Commerce", type: "Programme", href: "#programmes" },
    { name: "M.Sc - Master of Science (Cyber Security, Data Science)", type: "Programme", href: "#programmes" },
    { name: "Doctoral - Ph.D Programmes", type: "Programme", href: "#programmes" },
    { name: "Executive Certificates (Data Science, Blockchain)", type: "Programme", href: "#programmes" },
    // Infrastructure & Amenities
    { name: "IIoT Laboratory Showcase", type: "Infrastructure", href: "#campus" },
    { name: "R&D and Startup Incubation Center", type: "Infrastructure", href: "#campus" },
    { name: "Tech-enabled Academic Library", type: "Infrastructure", href: "#campus" },
    { name: "Wi-Fi Enabled Campus", type: "Infrastructure", href: "#campus" },
    // Leadership & Faculty
    { name: "M.P Chandran - President, JG University", type: "Leadership", href: "https://jguni.in/our-leaders.html" },
    { name: "Dr. Achyut Dani - Provost, JG University", type: "Leadership", href: "https://jguni.in/our-leaders.html" },
  ];

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const filtered = searchableItems.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) || 
      item.type.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  };

  const navLinks = [
    { 
      name: "Programmes", 
      href: "#programmes",
      icon: BookOpen,
      submenu: [
        { name: "UG Programmes", href: "https://jguni.in/bba.html" },
        { name: "PG Programmes", href: "https://jguni.in/mba.html" },
        { name: "Doctoral (Ph.D)", href: "https://jguni.in/doctoral-programmes.html" },
        { name: "Certificate Courses", href: "https://jguni.in/data-science-ai-ml-&-deep-learning.html" }
      ]
    },
    { name: "Campus", href: "https://jguni.in/campus.html", icon: Building2 },
    { name: "Industry Linkage", href: "https://jguni.in/industry-linkage.html", icon: Network },
    { name: "Collaborations", href: "https://jguni.in/collaborations.html", icon: Globe2 },
    { 
      name: "Discover Us", 
      href: "https://jguni.in/why-us.html",
      icon: Sparkles,
      submenu: [
        { name: "Why Us", href: "https://jguni.in/why-us.html" },
        { name: "Vision & DNA", href: "https://jguni.in/why-us.html#vision" },
        { name: "Our Leaders", href: "https://jguni.in/our-leaders.html" },
        { name: "Faculty", href: "https://jguni.in/faculty.html" },
        { name: "FAQs", href: "https://jguni.in/faq.html" }
      ]
    },
    { 
      name: "Media", 
      href: "https://jguni.in/news.html",
      icon: Newspaper,
      submenu: [
        { name: "News & Events", href: "https://jguni.in/news.html" },
        { name: "Blogs", href: "https://jguni.in/blogs.html" },
        { name: "Student Activities", href: "https://jguni.in/student-activities.html" },
        { name: "Initiatives", href: "https://jguni.in/initiatives-by-jguni.html" },
        { name: "Awards", href: "https://jguni.in/awards-recognition.html" }
      ]
    },
    { name: "Career", href: "https://jguni.in/career.html", icon: Award },
    { name: "Contact Us", href: "https://jguni.in/contact-us.html", icon: Mail },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-3"
            : "bg-white/90 backdrop-blur-sm py-4 border-b border-gray-100/50"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between relative h-16">
          
          {/* Overlapping White Logo Card Box */}
          <a 
            href="#"
            className="absolute left-6 lg:left-12 top-[-16px] bg-white shadow-xl rounded-b-[1.5rem] px-5 py-4 flex items-center justify-center border-x border-b border-gray-100/50 z-50 h-[112px] w-[130px] lg:w-[140px]"
          >
            <img 
              src="/jg-logo.png" 
              alt="JG University Logo" 
              className="h-[80px] w-auto object-contain shrink-0 transition-transform duration-500 hover:scale-105"
            />
          </a>

          {/* Spacer to push menu items to the right */}
          <div className="w-[140px] lg:w-[160px] shrink-0 h-1" />

          {/* Center Navigation Links (Desktop) - Ultra-Minimalist Iconography with Dynamic Tooltips */}
          <div className="hidden xl:flex items-center gap-5 xxl:gap-7 py-2">
            {navLinks.map((link) => (
              <div 
                key={link.name}
                className="relative group py-3"
              >
                <a
                  href={link.href}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-50/50 hover:bg-neutral-100/50 border border-neutral-100 hover:border-jgu-red/20 text-gray-500 hover:text-jgu-red transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.005)] hover:shadow-[0_4px_15px_rgba(160,31,36,0.03)] hover:-translate-y-[1px]"
                  aria-label={link.name}
                >
                  <link.icon className="w-[18px] h-[18px] stroke-[1.8]" />
                </a>

                {/* Custom Modern Floating Tooltip */}
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 mt-1 px-3 py-1.5 bg-neutral-900 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-50 whitespace-nowrap">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 rotate-45" />
                  {link.name}
                </div>

                {/* Dropdown Menu Overlay */}
                {link.submenu && (
                  <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-52 bg-white border border-neutral-100/80 shadow-2xl rounded-2xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 mt-2 pointer-events-auto transform translate-y-2 group-hover:translate-y-0">
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-neutral-100/80 rotate-45" />
                    {link.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-5 py-2 text-[10px] font-bold text-gray-600 hover:bg-neutral-50 hover:text-[#A01F24] transition-all"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Action Controls (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {/* Search Input Box */}
            <div className="relative flex items-center z-50">
              <input
                type="text"
                placeholder="Search programmes..."
                value={searchQuery}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="bg-gray-50/80 border border-gray-200 focus:border-[#A01F24] focus:bg-white text-xs px-4 py-2 pr-8 rounded-full outline-none w-36 xl:w-44 transition-all duration-500 focus:w-48 xl:focus:w-56 text-gray-800"
              />
              {searchQuery ? (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-3 text-gray-400 hover:text-jgu-red cursor-pointer flex items-center justify-center"
                >
                  <X className="w-3 h-3 stroke-[2.5]" />
                </button>
              ) : (
                <Search className="w-3.5 h-3.5 text-gray-400 absolute right-3 pointer-events-none stroke-[2.5]" />
              )}

              {/* Instant Search Results Dropdown Overlay */}
              <AnimatePresence>
                {isFocused && searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-[110%] right-0 w-64 bg-white border border-neutral-100/80 shadow-2xl rounded-2xl p-4 mt-2 max-h-72 overflow-y-auto z-[999] pointer-events-auto"
                  >
                    <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3 text-left">
                      Search Results ({searchResults.length})
                    </div>
                    {searchResults.length > 0 ? (
                      <div className="flex flex-col gap-1.5">
                        {searchResults.map((result, i) => (
                          <a
                            key={i}
                            href={result.href}
                            target={result.href.startsWith("http") ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className="block p-2 rounded-xl hover:bg-neutral-50 text-left transition-colors cursor-pointer group"
                          >
                            <div className="text-[10px] font-black uppercase tracking-widest text-jgu-red mb-0.5">
                              {result.type}
                            </div>
                            <div className="text-[11px] font-bold text-gray-700 group-hover:text-gray-900 leading-snug line-clamp-2">
                              {result.name}
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-neutral-400 text-xs font-medium">
                        No matches found for "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Admission CTA Button (Amber Gradient) */}
            <motion.a
              href="https://jguni.in/admissions.html"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-[#F39C12] to-[#E67E22] hover:from-[#E67E22] hover:to-[#D35400] text-white px-6 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Admission
            </motion.a>
          </div>

          {/* Mobile Menu & Search Icon Buttons */}
          <div className="flex items-center gap-4 xl:hidden">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-700 hover:text-[#A01F24] transition-colors"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 text-gray-800 hover:text-[#A01F24] transition-colors"
            >
              <Menu className="w-7 h-7 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Search Overlay Panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white shadow-lg border-b border-gray-100 p-4 xl:hidden"
          >
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search programmes, courses, campus..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 focus:border-[#A01F24] focus:bg-white text-xs px-4 py-3 pr-10 rounded-xl outline-none text-gray-800 font-semibold"
              />
              {searchQuery ? (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-jgu-red cursor-pointer flex items-center justify-center"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              ) : (
                <Search className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
              )}

              {/* Mobile Results Block */}
              {searchQuery && (
                <div className="mt-4 max-h-60 overflow-y-auto border-t border-neutral-100 pt-3">
                  <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2 text-left">
                    Results ({searchResults.length})
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {searchResults.map((result, i) => (
                        <a
                          key={i}
                          href={result.href}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          target={result.href.startsWith("http") ? "_blank" : "_self"}
                          rel="noopener noreferrer"
                          className="block p-3 rounded-xl bg-neutral-50 hover:bg-neutral-100 text-left transition-colors"
                        >
                          <span className="text-[9px] font-black uppercase tracking-widest text-jgu-red block mb-0.5">{result.type}</span>
                          <span className="text-xs font-bold text-gray-700 block leading-snug">{result.name}</span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-neutral-400 text-xs font-medium">
                      No matches found for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Glassmorphic Slide-in Navigation Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
            />

            {/* Sidebar Body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white/97 backdrop-blur-lg shadow-2xl z-50 p-6 flex flex-col justify-between border-l border-gray-100 overflow-y-auto"
            >
              <div className="space-y-6">
                {/* Header inside drawer */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2 h-10">
                    <img 
                      src="/jg-logo.png" 
                      alt="JG University Logo" 
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-gray-500 hover:text-[#A01F24] rounded-full hover:bg-gray-50 transition-all"
                  >
                    <X className="w-6 h-6 stroke-[2.5]" />
                  </button>
                </div>

                {/* Vertical Links List */}
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <div key={link.name} className="flex flex-col">
                      <div className="flex items-center justify-between py-2 border-b border-gray-50">
                        <a
                          href={link.href}
                          onClick={() => {
                            if (!link.submenu) setIsOpen(false);
                          }}
                          className="text-xs font-black text-gray-800 uppercase tracking-widest hover:text-[#A01F24] transition-colors flex items-center gap-2"
                        >
                          <link.icon className="w-4 h-4 text-gray-400" />
                          <span>{link.name}</span>
                        </a>
                      </div>
                      
                      {/* Nested mobile links */}
                      {link.submenu && (
                        <div className="pl-4 mt-2 mb-3 flex flex-col gap-2 border-l-2 border-neutral-100">
                          {link.submenu.map((sub) => (
                            <a
                              key={sub.name}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsOpen(false)}
                              className="text-[11px] font-bold text-gray-500 hover:text-[#A01F24] transition-colors py-1 flex items-center justify-between"
                            >
                              {sub.name}
                              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTAs inside Drawer */}
              <div className="space-y-4 pt-6 border-t border-gray-100 mt-6">
                <a
                  href="https://jguni.in/admissions.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-gradient-to-r from-[#F39C12] to-[#E67E22] hover:from-[#E67E22] hover:to-[#D35400] text-white py-3.5 rounded-xl font-black uppercase text-center text-xs tracking-widest block transition-all shadow-md active:scale-98"
                >
                  Admissions Open
                </a>
                <a
                  href="tel:+917567756758"
                  className="w-full border border-gray-200 hover:bg-gray-50 text-gray-800 py-3 rounded-xl font-bold text-center text-xs tracking-widest flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#A01F24]" />
                  Call Support
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
