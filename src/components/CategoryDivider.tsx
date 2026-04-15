import { motion } from "motion/react";

export function CategoryDivider({ title }: { title: string }) {
  return (
    <div className="w-full border-y border-gray-light py-2 overflow-hidden bg-beige">
      <motion.h2 
        initial={{ x: "-10%" }}
        whileInView={{ x: "0%" }}
        viewport={{ once: false, margin: "-50px" }}
        transition={{ duration: 1, ease: [0.165, 0.84, 0.44, 1] }}
        className="font-display font-bold text-[12vw] leading-[0.8] tracking-[-0.04em] text-brown uppercase whitespace-nowrap text-center"
      >
        {title}
      </motion.h2>
    </div>
  );
}
