import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import React from "react";
import { triggerHapticHover } from "../utils/haptics";

const projects = [
  {
    id: 1,
    title: "Gomti Nagar HQ",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/5]",
    offset: "md:mt-0"
  },
  {
    id: 2,
    title: "Hazratganj Loft",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    colSpan: "md:col-span-5",
    aspect: "aspect-[3/4]",
    offset: "md:mt-32"
  },
  {
    id: 3,
    title: "Aliganj Pavilion",
    category: "Public Space",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-6",
    aspect: "aspect-square",
    offset: "md:mt-16"
  },
  {
    id: 4,
    title: "Indira Nagar Studio",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    colSpan: "md:col-span-6",
    aspect: "aspect-[4/3]",
    offset: "md:mt-48"
  }
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    triggerHapticHover();
  };

  return (
    <motion.div 
      className={`${project.colSpan} ${project.offset} flex flex-col group cursor-pointer`}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.165, 0.84, 0.44, 1] }}
    >
      <div 
        className={`relative w-full ${project.aspect} overflow-hidden bg-gray-light`}
        style={{ transform: "translateZ(50px)" }}
      >
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover contrast-110 image-hover-scale"
          referrerPolicy="no-referrer"
        />
        
        {/* Neon Interaction Badge */}
        <div className="absolute top-4 right-4 bg-neon text-dark px-3 py-1 opacity-0 translate-y-[-10px] group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-custom z-10">
          <span className="text-[10px] font-bold uppercase tracking-widest">Quick View</span>
        </div>
      </div>
      
      <div 
        className="mt-4 border-b border-dark group-hover:border-neon transition-colors duration-500 ease-custom pb-4 flex justify-between items-end"
        style={{ transform: "translateZ(30px)" }}
      >
        <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight text-dark group-hover:text-neon transition-colors duration-500 ease-custom">
          {project.title}
        </h3>
        <span className="font-mono text-xs tracking-widest text-dark/60 uppercase">
          {project.category}
        </span>
      </div>
    </motion.div>
  );
}

export function ProjectGrid() {
  return (
    <section id="projects" className="w-full px-6 py-24 bg-beige" style={{ perspective: 1000 }}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
