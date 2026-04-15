import { motion } from "motion/react";
import { triggerHapticHover, triggerHapticClick } from "../utils/haptics";

export function Contact() {
  return (
    <section id="contact" className="w-full px-6 py-24 bg-dark text-beige">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
          className="md:col-span-6 flex flex-col gap-8"
        >
          <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tight text-beige">
            Initiate<br/>Project
          </h2>
          <p className="font-mono text-sm tracking-widest text-beige/60 uppercase max-w-sm">
            Ready to build something uncompromising? Enter your details below.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1], delay: 0.2 }}
          className="md:col-span-6"
        >
          <form className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-accent">Name</label>
              <input 
                type="text" 
                id="name" 
                className="bg-transparent border-b border-beige/30 py-2 focus:outline-none focus:border-neon transition-colors duration-500 ease-custom font-sans text-lg"
                placeholder="YOUR NAME"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-xs uppercase tracking-widest text-accent">Email</label>
              <input 
                type="email" 
                id="email" 
                className="bg-transparent border-b border-beige/30 py-2 focus:outline-none focus:border-neon transition-colors duration-500 ease-custom font-sans text-lg"
                placeholder="YOUR EMAIL"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-accent">Project Details</label>
              <textarea 
                id="message" 
                rows={4}
                className="bg-transparent border-b border-beige/30 py-2 focus:outline-none focus:border-neon transition-colors duration-500 ease-custom font-sans text-lg resize-none"
                placeholder="TELL US ABOUT YOUR VISION"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              onMouseEnter={triggerHapticHover}
              onClick={triggerHapticClick}
              className="self-start mt-4 bg-neon text-dark px-8 py-4 uppercase font-bold tracking-wider text-sm hover:bg-transparent hover:text-neon hover:border-neon border border-transparent transition-all duration-500 ease-custom hover:scale-105"
            >
              Submit Inquiry
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
