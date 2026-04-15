import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ children, progress, range }: { children: string, progress: MotionValue<number>, range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1]);
  const isHighlight = children.includes("raw") || children.includes("structural") || children.includes("truth.");
  
  return (
    <span className="relative inline-block mr-[0.25em] mt-1">
      <span className="opacity-20">{children}</span>
      <motion.span 
        style={{ opacity }} 
        className={`absolute left-0 top-0 ${isHighlight ? "text-accent" : "text-dark"}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"]
  });

  const text = "We build spaces that command attention. Stripping away the unnecessary to reveal the raw structural truth. Accorn Construction & Interiors redefines the landscape of Lucknow through uncompromising brutalist design and utilitarian elegance.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="w-full px-6 py-32 md:py-48 bg-beige overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 border-t border-dark pt-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-dark/60">
            Manifesto
          </h2>
        </div>
        <div className="md:col-span-8">
          <p className="font-display font-medium text-3xl md:text-5xl leading-tight uppercase text-dark md:indent-[3rem]">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + (1 / words.length);
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
