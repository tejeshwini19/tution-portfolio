import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Target, BookOpen, BarChart } from "lucide-react";

const container = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.15, duration: 0.6 }
  }
};

const word = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Hero() {
  const navigate = useNavigate();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      className="py-10 md:py-20 lg:py-24 relative overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, #E6FFD6 0%, #B8F3A2 45%, #6CC24A 100%)
        `
      }}
    >

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 md:items-center gap-6 md:gap-10 px-4 relative">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="backdrop-blur-xl bg-white/40 border border-white/60 rounded-2xl p-4 md:p-8 shadow-xl"
        >
          <motion.h1
            variants={word}
            className="text-4xl md:text-5xl font-bold leading-tight text-slate-900"
          >
            Smarter learning.
            <br />
            Stronger foundation.
          </motion.h1>

          <motion.p variants={word} className="mt-4 text-slate-700 text-lg">
            A complete after-school support system — from Preschool to 12th.
            Confidence, results, discipline… all in one place.
          </motion.p>

          <motion.div variants={word} className="mt-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white/80 rounded-full text-sm shadow flex items-center gap-2">
              <Target size={16} /> Concept-based teaching
            </span>

            <span className="px-3 py-1 bg-white/80 rounded-full text-sm shadow flex items-center gap-2">
              <BookOpen size={16} /> Worksheets & practice
            </span>

            <span className="px-3 py-1 bg-white/80 rounded-full text-sm shadow flex items-center gap-2">
              <BarChart size={16} /> Weekly progress tracking
            </span>
          </motion.div>

          <motion.div variants={word} className="mt-7 flex flex-wrap gap-4">
            <button
              className="bg-green-700 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition"
              onClick={() => navigate("/contact")}
            >
              Book Free Demo
            </button>

            <button
              className="bg-white px-6 py-3 rounded-lg shadow border hover:bg-green-50 transition"
              onClick={() => navigate("/courses")}
            >
              See Courses
            </button>
          </motion.div>
        </motion.div>

        {/* IMAGE SIDE */}
        <motion.div
          ref={ref}
          style={{ y }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative md:justify-self-end"
        >
          <div className="bg-white rounded-2xl shadow overflow-hidden w-full h-56 sm:h-64 md:h-auto">
            <img
              src="/hero.jpg"
              alt="Students studying"
              className="w-full h-full object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute -bottom-3 left-2 md:-bottom-6 md:-left-4 bg-white/90 shadow-lg rounded-lg px-3 py-2 md:px-4 md:py-3 text-xs md:text-sm"
          >
            ⭐ Trusted by parents
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
            className="absolute top-2 right-2 md:top-6 md:-right-4 bg-white/90 shadow-lg rounded-lg px-3 py-2 md:px-4 md:py-3 text-xs md:text-sm"
          >
            📈 Proven improvement
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
