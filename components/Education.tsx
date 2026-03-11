"use client";

import { motion } from "framer-motion";

const EDUCATION = [
  {
    institution: "ASE, Coimbatore",
    degree: "B.Tech · Computer Science and Engineering",
    period: "2022 – 2026",
    score: "CGPA 6.43 / 10",
    board: "Anna University",
    color: "#a8ff78",
    icon: "🎓",
  },
  {
    institution: "Sri Chaitanya",
    degree: "Class XII · MPC",
    period: "2020 – 2022",
    score: "92.7%",
    board: "Telangana State Board · Khammam",
    color: "#78ffd6",
    icon: "📚",
  },
  {
    institution: "Harvest Public School",
    degree: "Class X · MBYPC",
    period: "2018 – 2020",
    score: "86.4%",
    board: "CBSE · Khammam",
    color: "#ffb347",
    icon: "🏫",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-[#78ffd6] mb-3">
            Academic background
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            Education
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
              whileHover={{ scale: 1.01 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 rounded-2xl p-5 sm:p-6"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${edu.color}15` }}
              >
                {edu.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-white">{edu.institution}</h3>
                <p className="text-sm text-[#888] mt-0.5">{edu.degree}</p>
                <p className="text-xs text-[#555] mt-1">{edu.board}</p>
              </div>
              <div className="text-left sm:text-right flex-shrink-0 sm:ml-auto">
                <p className="text-sm font-mono text-[#555]">{edu.period}</p>
                <p
                  className="mt-1 text-lg font-bold"
                  style={{ color: edu.color }}
                >
                  {edu.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
