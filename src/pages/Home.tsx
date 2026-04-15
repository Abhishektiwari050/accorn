import { motion } from 'motion/react';
import { Hero } from '../components/Hero';
import { Manifesto } from '../components/Manifesto';
import { CategoryDivider } from '../components/CategoryDivider';
import { ProjectGrid } from '../components/ProjectGrid';
import { Stats } from '../components/Stats';
import { Process } from '../components/Process';

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.165, 0.84, 0.44, 1] }}
    >
      <Hero />
      <Manifesto />
      <Stats />
      <CategoryDivider title="Selected Works" />
      <ProjectGrid />
      <CategoryDivider title="Our Process" />
      <Process />
    </motion.div>
  );
}
