import { motion } from 'motion/react';
import { Services as ServicesComponent } from '../components/Services';
import { CategoryDivider } from '../components/CategoryDivider';

export function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.165, 0.84, 0.44, 1] }}
      className="pt-12"
    >
      <CategoryDivider title="Capabilities" />
      <ServicesComponent />
    </motion.div>
  );
}
