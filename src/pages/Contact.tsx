import { motion } from 'motion/react';
import { Contact as ContactComponent } from '../components/Contact';

export function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.165, 0.84, 0.44, 1] }}
    >
      <ContactComponent />
    </motion.div>
  );
}
