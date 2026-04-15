import { Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { triggerHapticHover, triggerHapticClick } from "../utils/haptics";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    triggerHapticClick();
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center pointer-events-none mix-blend-difference text-white">
        <div className="w-1/2 md:w-1/3 pointer-events-auto">
          <Link to="/" className="flex flex-col w-fit group" onMouseEnter={triggerHapticHover} onClick={handleLinkClick}>
            <span className="font-display font-bold text-2xl uppercase tracking-tight leading-none group-hover:text-neon transition-colors duration-500 ease-custom">Accorn</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/70 mt-1 group-hover:text-neon/70 transition-colors duration-500 ease-custom">Construction & Interior</span>
          </Link>
        </div>
        
        <div className="w-1/3 justify-center gap-8 pointer-events-auto hidden md:flex">
          <Link to="/projects" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="text-sm uppercase tracking-widest font-medium hover-underline-neon">Projects</Link>
          <Link to="/services" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="text-sm uppercase tracking-widest font-medium hover-underline-neon">Services</Link>
          <Link to="/contact" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="text-sm uppercase tracking-widest font-medium hover-underline-neon">Contact</Link>
        </div>

        <div className="w-1/2 md:w-1/3 flex justify-end gap-6 pointer-events-auto">
          <button aria-label="Search" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom hidden md:block hover:scale-110">
            <Search size={24} />
          </button>
          <button 
            aria-label="Menu" 
            className="hover:text-neon transition-colors duration-500 ease-custom md:hidden hover:scale-110 p-2 -mr-2"
            onMouseEnter={triggerHapticHover}
            onClick={() => { triggerHapticClick(); setIsOpen(!isOpen); }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.165, 0.84, 0.44, 1] }}
            className="fixed inset-0 z-40 bg-dark text-beige flex flex-col justify-center items-center gap-8"
          >
            <Link to="/" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="font-display text-4xl md:text-5xl uppercase tracking-widest hover:text-neon transition-colors duration-500 ease-custom">Home</Link>
            <Link to="/projects" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="font-display text-4xl md:text-5xl uppercase tracking-widest hover:text-neon transition-colors duration-500 ease-custom">Projects</Link>
            <Link to="/services" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="font-display text-4xl md:text-5xl uppercase tracking-widest hover:text-neon transition-colors duration-500 ease-custom">Services</Link>
            <Link to="/contact" onMouseEnter={triggerHapticHover} onClick={handleLinkClick} className="font-display text-4xl md:text-5xl uppercase tracking-widest hover:text-neon transition-colors duration-500 ease-custom">Contact</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
