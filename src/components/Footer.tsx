import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { triggerHapticHover, triggerHapticClick } from "../utils/haptics";

export function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 1]);

  return (
    <footer ref={containerRef} className="w-full bg-beige pt-24 pb-6 px-6 flex flex-col gap-24 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Col 1 */}
        <div className="flex flex-col gap-6">
          <h3 className="font-display font-bold text-xl uppercase text-dark">Office</h3>
          <div className="font-sans text-sm text-dark/80 flex flex-col gap-1">
            <p>Accorn Construction & Interiors</p>
            <p>Hazratganj, Lucknow</p>
            <p>Uttar Pradesh, India 226001</p>
          </div>
        </div>

        {/* Col 2 */}
        <div className="flex flex-col gap-6">
          <h3 className="font-display font-bold text-xl uppercase text-dark">Contact</h3>
          <div className="font-sans text-sm text-dark/80 flex flex-col gap-2 md:gap-1">
            <a href="mailto:info@accorn.in" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom py-1 md:py-0 w-fit">info@accorn.in</a>
            <a href="tel:+919876543210" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom py-1 md:py-0 w-fit">+91 98765 43210</a>
          </div>
        </div>

        {/* Col 3 */}
        <div className="flex flex-col gap-6">
          <h3 className="font-display font-bold text-xl uppercase text-dark">Social</h3>
          <div className="font-sans text-sm text-dark/80 flex flex-col gap-2 md:gap-1">
            <a href="#" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom py-1 md:py-0 w-fit">Instagram</a>
            <a href="#" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom py-1 md:py-0 w-fit">LinkedIn</a>
            <a href="#" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="hover:text-neon transition-colors duration-500 ease-custom py-1 md:py-0 w-fit">Twitter</a>
          </div>
        </div>

        {/* Col 4 - Newsletter */}
        <div className="flex flex-col gap-6">
          <h3 className="font-display font-bold text-xl uppercase text-dark">Newsletter</h3>
          <div className="bg-dark p-6 flex flex-col gap-4">
            <p className="font-mono text-xs text-beige/60 uppercase tracking-widest">Subscribe for updates</p>
            <div className="flex border-b border-beige/30 focus-within:border-neon transition-colors duration-500 ease-custom">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                aria-label="Email Address"
                className="bg-transparent text-beige font-sans text-sm py-2 w-full focus:outline-none"
              />
              <button aria-label="Subscribe" onMouseEnter={triggerHapticHover} onClick={triggerHapticClick} className="text-neon font-bold uppercase text-xs tracking-widest hover:text-beige transition-colors duration-500 ease-custom px-2">
                Send
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Massive Ghost Title */}
      <div className="w-full flex justify-center items-center pointer-events-none select-none">
        <motion.h1 
          style={{ y, opacity }}
          className="font-display font-bold text-[15vw] leading-none tracking-[-0.05em] text-gray-light uppercase whitespace-nowrap"
        >
          Accorn
        </motion.h1>
      </div>
      
      {/* Copyright */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 border-t border-dark/20 pt-6 font-mono text-[10px] uppercase tracking-widest text-dark/60 text-center md:text-left">
        <p>© 2026 Accorn Construction & Interiors</p>
        <p>Season 04 // All Rights Reserved</p>
      </div>
    </footer>
  );
}
