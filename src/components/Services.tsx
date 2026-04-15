import { motion } from "motion/react";

export function Services() {
  const services = [
    { id: "01", title: "Architecture", desc: "Raw structural design focusing on material honesty and spatial tension." },
    { id: "02", title: "Interior Design", desc: "Utilitarian elegance. Stripping spaces to their core function and aesthetic." },
    { id: "03", title: "Construction", desc: "Uncompromising execution. Concrete, steel, and glass brought together with precision." },
    { id: "04", title: "Consultation", desc: "Strategic spatial planning and material sourcing for brutalist projects." }
  ];

  return (
    <section id="services" className="w-full px-6 py-24 bg-beige overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
            className="font-display font-bold text-4xl uppercase tracking-tight text-dark md:sticky top-24"
          >
            Capabilities
          </motion.h2>
        </div>
        
        <div className="md:col-span-8 flex flex-col">
          {services.map((service, index) => (
            <motion.div 
              key={service.id} 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.165, 0.84, 0.44, 1] }}
              className="border-t border-dark py-8 flex flex-col md:flex-row gap-4 md:gap-12 group hover:bg-dark hover:text-beige transition-colors duration-500 ease-custom px-4 -mx-4"
            >
              <span className="font-mono text-sm tracking-widest text-accent font-bold group-hover:text-neon transition-colors duration-500 ease-custom">
                {service.id}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight group-hover:text-neon transition-colors duration-500 ease-custom">
                  {service.title}
                </h3>
                <p className="font-sans text-sm md:text-base opacity-80 max-w-md">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
            className="border-t border-dark origin-left"
          ></motion.div>
        </div>
      </div>
    </section>
  );
}
