import { motion, useScroll, useTransform } from "motion/react";
import { Canvas3D } from "./Canvas3D";
import { triggerHapticHover, triggerHapticClick } from "../utils/haptics";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section className="relative w-full min-h-screen bg-beige p-4 md:p-6 pt-24 md:pt-32 grid grid-cols-1 md:grid-cols-12 md:grid-rows-8 gap-4 md:gap-5 overflow-hidden">
      <Canvas3D />
      
      {/* Massive Headline */}
      <div className="md:col-span-9 md:row-span-4 flex flex-col justify-center font-display font-bold leading-[0.8] tracking-[-0.06em] text-dark z-10 py-8 md:py-0">
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
          className="text-[13vw] md:text-[10vw] uppercase"
        >
          Timeless
        </motion.h1>
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1], delay: 0.1 }}
          className="text-[13vw] md:text-[10vw] uppercase ml-[5vw] md:ml-[140px] text-accent"
        >
          Structures
        </motion.h1>
      </div>

      {/* Metadata */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="md:col-span-3 md:row-span-2 border-t border-dark pt-2 flex flex-col gap-1 font-mono text-[10px] tracking-widest text-dark uppercase z-10"
      >
        <p>Location: 26.8467° N, 80.9462° E</p>
        <p>Lucknow, UP — India</p>
        <p>Season 04 // Brutalist Architecture & Space Design</p>
      </motion.div>

      {/* Background Image -> Bento Main */}
      <motion.div 
        style={{ y }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="md:col-span-7 md:row-span-4 relative overflow-hidden bg-gray-light flex items-end p-6 md:p-8 z-0 min-h-[50vh] md:min-h-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Brutalist Architecture" 
          className="absolute inset-0 w-full h-full object-cover contrast-110 opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 text-white font-display font-bold text-4xl uppercase leading-tight">
          Defining<br/>Spaces.
        </div>
      </motion.div>

      {/* Bento Side Top */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="md:col-span-5 md:row-span-2 border border-dark p-5 flex flex-col justify-between z-10"
      >
        <div className="inline-block px-2 py-1 bg-neon text-dark font-mono text-[10px] font-bold uppercase w-fit">
          New Release
        </div>
        <p className="font-sans text-lg leading-tight font-medium text-dark mt-4">
          Transcending the ordinary. We shape environments that inspire, endure, and command attention through uncompromising design.
        </p>
        <div className="font-mono text-[11px] text-dark uppercase mt-4">
          PROJECT ID: 482-B
        </div>
      </motion.div>

      {/* Bento Side Bottom (Start Project CTA) */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="md:col-span-5 md:row-span-2 bg-dark text-beige p-5 flex flex-col justify-between z-10 group cursor-pointer"
        onMouseEnter={triggerHapticHover}
        onClick={triggerHapticClick}
      >
        <div className="inline-block px-2 py-1 bg-accent text-white font-mono text-[10px] font-bold uppercase w-fit group-hover:bg-neon group-hover:text-dark transition-colors duration-500 ease-custom">
          Enquiry
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <div className="font-display text-2xl font-bold uppercase group-hover:text-neon transition-colors duration-500 ease-custom">Start Project</div>
            <div className="font-sans text-xs opacity-70">Booking for Q3 2026</div>
          </div>
          <button className="w-[60px] h-[60px] rounded-full border border-beige flex items-center justify-center text-xl group-hover:bg-neon group-hover:text-dark group-hover:border-neon group-hover:scale-110 transition-all duration-500 ease-custom">
            →
          </button>
        </div>
      </motion.div>

    </section>
  );
}
