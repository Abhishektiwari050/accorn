import { motion } from "motion/react";

const processes = [
  { id: "01", title: "Blueprint & Strategy", desc: "We begin by stripping the concept down to its raw functional requirements, ensuring every square foot serves a distinct purpose." },
  { id: "02", title: "Structural Engineering", desc: "Forging the skeleton. We utilize exposed concrete, heavy steel, and brutalist geometries to create unyielding foundations." },
  { id: "03", title: "Material Integration", desc: "Sourcing raw, authentic materials. We let the textures of wood, glass, and stone speak for themselves without artificial masking." },
  { id: "04", title: "Utilitarian Polish", desc: "The final phase. Refining the brutalist aesthetic with neon accents, precise lighting, and uncompromising interior detailing." }
];

export function Process() {
  return (
    <section className="w-full px-6 py-24 bg-beige overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h2 className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tight text-dark md:sticky top-24 mb-8 md:mb-0">
            The<br className="hidden md:block"/>Method
          </h2>
        </div>
        
        <div className="md:col-span-8 flex flex-col">
          {processes.map((process, index) => (
            <motion.div 
              key={process.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.165, 0.84, 0.44, 1] }}
              className="group border-t border-dark py-12 flex flex-col md:flex-row gap-6 md:gap-12 hover:bg-dark hover:text-beige transition-colors duration-500 px-6 -mx-6"
            >
              <span className="font-mono text-2xl md:text-4xl tracking-tighter text-accent font-bold group-hover:text-neon transition-colors">
                {process.id}
              </span>
              <div className="flex flex-col gap-4">
                <h3 className="font-display font-bold text-3xl md:text-4xl uppercase tracking-tight">
                  {process.title}
                </h3>
                <p className="font-sans text-base md:text-lg opacity-80 max-w-xl">
                  {process.desc}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-dark"></div>
        </div>
      </div>
    </section>
  );
}
