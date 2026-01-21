import Section from "./Section";
import { motion } from "framer-motion";
import { Brain, Users, BarChart } from "lucide-react";

export default function HighlightCards() {
  const cards = [
    {
      title: "Concept clarity",
      text: "Students understand — not memorize.",
      variant: "light",
      icon: <Brain size={18} />
    },
    {
      title: "Teacher support",
      text: "We explain again… and again… until it clicks.",
      variant: "dark",
      icon: <Users size={18} />
    },
    {
      title: "Visible progress",
      text: "Track improvement with tests & reports.",
      variant: "light",
      icon: <BarChart size={18} />
    }
  ];

  return (
    <Section>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 220 }}
            className={`rounded-2xl border-2 px-6 py-7 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer
              ${
                card.variant === "dark"
                  ? "bg-slate-900 text-white border-slate-800"
                  : "bg-[#E9FFD7] text-slate-900 border-[#C8F5A8]"
              }`}
          >
            <div
              className={`mb-4 h-10 w-10 rounded-full flex items-center justify-center
                ${
                  card.variant === "dark"
                    ? "bg-white/15 text-white"
                    : "bg-white text-slate-800"
                }`}
            >
              {card.icon}
            </div>

            <h3 className="font-semibold text-lg">{card.title}</h3>

            <p className="mt-2 text-sm opacity-90">{card.text}</p>

          </motion.div>
        ))}
      </div>
    </Section>
  );
}
