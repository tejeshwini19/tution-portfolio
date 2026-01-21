import { motion } from "framer-motion";

export default function Section({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto px-4 py-14"
    >
      {children}
    </motion.section>
  );
}
