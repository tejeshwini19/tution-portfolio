import Section from "./Section";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl p-8 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #E6FFD6 0%, #B8F3A2 45%, #6CC24A 100%)",
        }}
      >
        {/* Glow accents */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/30 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/20 blur-2xl rounded-full" />

        <div className="relative text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
            Ready to see your child learn with confidence?
          </h3>

          <p className="mt-3 text-slate-700 max-w-2xl mx-auto">
            Book a FREE demo class. Understand our teaching style, interact
            with teachers, and see how learning becomes fun and meaningful.
          </p>

          {/* Benefit chips */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center text-sm">
            <span className="px-3 py-1 bg-white/80 rounded-full shadow">
              ✔ Small batches
            </span>
            <span className="px-3 py-1 bg-white/80 rounded-full shadow">
              ✔ Concept clarity
            </span>
            <span className="px-3 py-1 bg-white/80 rounded-full shadow">
              ✔ Personal guidance
            </span>
          </div>

          {/* CTA button */}
          <button className="mt-6 bg-green-700 text-white px-8 py-3 rounded-xl shadow hover:scale-105 transition">
            Call: 9035190111 / 9975985314
          </button>
        </div>
      </motion.div>
    </Section>
  );
}
