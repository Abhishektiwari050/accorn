import { motion } from "motion/react";

const stats = [
  { value: "124", label: "Projects Delivered" },
  { value: "15", label: "Years of Excellence" },
  { value: "32", label: "Industry Awards" },
  { value: "01", label: "Uncompromising Vision" }
];

export function Stats() {
  return (
    <section className="w-full px-6 py-24 bg-dark text-beige border-y border-beige/20 overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.165, 0.84, 0.44, 1] }}
            className={`flex flex-col gap-2 ${index % 2 === 0 ? 'border-r border-beige/20' : ''} md:border-r md:last:border-r-0 px-4 md:px-8`}
          >
            <span className="font-display font-bold text-6xl md:text-8xl text-accent tracking-tighter">
              {stat.value}
            </span>
            <span className="font-mono text-xs tracking-widest uppercase opacity-70">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
