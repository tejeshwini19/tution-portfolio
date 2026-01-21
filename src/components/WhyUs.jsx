import Section from "./Section";
import { motion } from "framer-motion";
import { FileText, HelpCircle, BarChart3, Rocket } from "lucide-react";

export default function WhyUs() {
  const items = [
    {
      title: "Daily practice worksheets",
      icon: <FileText size={18} />
    },
    {
      title: "Doubt solving sessions",
      icon: <HelpCircle size={18} />
    },
    {
      title: "Weekly tests + feedback",
      icon: <BarChart3 size={18} />
    },
    {
      title: "Foundation + enrichment programs",
      icon: <Rocket size={18} />
    }
  ];

  return (
    <Section>
      <div className="max-w-4xl">
        <h2 className="text-3xl font-bold mb-3">Why parents choose us</h2>

        <p className="text-slate-600 mb-8">
          Not just syllabus. We build discipline, curiosity and confidence —
          step by step.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="p-6 rounded-2xl border-2 border-[#C8F5A8] bg-white shadow-sm relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, #E8FFD2 0%, #B9F2A4 45%, #7CD96C 100%)"
              }}
            />

            <div className="relative">
              <div className="h-10 w-10 rounded-full flex items-center justify-center bg-white shadow mb-3">
                {item.icon}
              </div>

              <h4 className="font-semibold">{item.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
