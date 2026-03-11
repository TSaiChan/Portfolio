"use client";

import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    company: "Home Ideas Technologies",
    role: "App Developer / Full-Stack Developer Intern",
    period: "Sep 2025 – Present",
    location: "Coimbatore",
    type: "Internship",
    color: "#a8ff78",
    bullets: [
      "Started as a Full-Stack Developer contributing to HIT Furnish — building and integrating core features.",
      "Trained an ML model to detect windows and seamlessly apply virtual curtains within the app.",
      "Developed a standalone mobile app, HIT Hardwares, from scratch.",
      "Used React Native, Node.js, WatermelonDB for offline data, and AWS for cloud deployment.",
    ],
    tech: ["React Native", "Node.js", "WatermelonDB", "AWS", "Machine Learning"],
  },
  {
    company: "Indominus Labs Private Limited",
    role: "Web Developer Intern",
    period: "Jan 2025 – Jul 2025",
    location: "Chennai · Remote",
    type: "Internship",
    color: "#78ffd6",
    bullets: [
      "Developed and deployed a Gated Community Management System using React.js and Node.js.",
      "Implemented database operations and authentication using PostgreSQL.",
      "Built responsive UI components and integrated REST APIs for seamless data flow.",
      "Deployed and managed the application using Railway and Render.",
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "Railway", "Render"],
  },
  {
    company: "Axiatix Consulting Services",
    role: "Full Stack Developer Intern",
    period: "2024",
    location: "Remote",
    type: "Internship",
    color: "#ffb347",
    bullets: [
      "Developed a digital platform for buying and selling goats with separate Admin and Client portals.",
      "Built the frontend using React.js — responsive and user-friendly interfaces.",
      "Developed the backend using Node.js and integrated MySQL for secure data management.",
      "Implemented features for goat listings, health detail updates, and admin management.",
    ],
    tech: ["React.js", "Node.js", "MySQL", "Express.js"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-[#78ffd6] mb-3">
            Career
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            Experience
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line — desktop only */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-[#a8ff78] via-[#78ffd6] to-transparent hidden md:block"
          />

          <div className="flex flex-col gap-6 md:gap-8">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.company}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="relative md:pl-20"
              >
                {/* Timeline dot — desktop only */}
                <div
                  className="absolute left-4 top-6 w-7 h-7 rounded-full border-2 items-center justify-center hidden md:flex"
                  style={{
                    borderColor: exp.color,
                    background: `${exp.color}15`,
                    boxShadow: `0 0 12px ${exp.color}40`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: exp.color }}
                  />
                </div>

                {/* Card */}
                <div
                  className="rounded-2xl p-5 sm:p-7 group hover:scale-[1.01] transition-transform duration-300"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-5">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{exp.company}</h3>
                      <p className="text-sm sm:text-base font-medium" style={{ color: exp.color }}>
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-1 flex-wrap">
                      <span className="text-sm text-[#555] font-mono">{exp.period}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#444]">{exp.location}</span>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{
                            background: `${exp.color}15`,
                            color: exp.color,
                            border: `1px solid ${exp.color}25`,
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="mb-5 space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-sm text-[#777] leading-relaxed">
                        <span style={{ color: exp.color }} className="mt-1.5 flex-shrink-0">
                          ▸
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: `${exp.color}08`,
                          color: exp.color,
                          border: `1px solid ${exp.color}18`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
