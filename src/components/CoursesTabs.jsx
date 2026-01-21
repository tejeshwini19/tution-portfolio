import { useState } from "react";
import { motion } from "framer-motion";
import CourseModal from "./CourseModal";
import { BookOpen } from "lucide-react";

const tabs = [
  "Preschool",
  "Primary",
  "Middle School",
  "High School",
  "Foundation"
];

export default function CoursesTabs() {
  const [active, setActive] = useState(0);
  const [modal, setModal] = useState({ open: false, data: null });

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-2">Courses</h2>

      <p className="text-slate-600 mb-6">
        Choose a category to explore programs, schedules and details.
      </p>

      {/* TABS */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-4 py-2 rounded-full border transition text-sm md:text-base
              ${
                active === i
                  ? "bg-green-600 text-white shadow"
                  : "bg-white hover:bg-green-50"
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* COURSES GRID */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((x) => (
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            key={x}
            className="p-6 rounded-2xl border-2 border-[#C8F5A8] bg-white shadow-sm cursor-pointer relative overflow-hidden"
            onClick={() =>
              setModal({
                open: true,
                data: {
                  title: `Class Program ${x}`,
                  subtitle: "Sample program overview",
                  description:
                    "This program focuses on strong fundamentals, practice-based learning, and confidence building. Includes worksheets, tests, and revision sessions.",
                },
              })
            }
          >
            {/* gradient background accent */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, #E8FFD2 0%, #B9F2A4 45%, #7CD96C 100%)",
              }}
            />

            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-white shadow flex items-center justify-center text-lg mb-3">
                <BookOpen size={18} />
              </div>

              <h4 className="font-semibold text-lg">Class Program {x}</h4>

              <p className="text-sm text-slate-600 mt-1">
                Click to view course details
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <CourseModal
        open={modal.open}
        course={modal.data}
        onClose={() => setModal({ open: false })}
      />
    </section>
  );
}
