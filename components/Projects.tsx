"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "GCMS",
    subtitle: "Gated Community Management System",
    description:
      "Full-stack platform with Admin & User portals enabling payments, maintenance requests, and notifications. Designed optimized PostgreSQL schemas and dashboards with key KPIs.",
    tech: ["PostgreSQL", "Express.js", "React.js", "Node.js"],
    category: "Full-Stack Web · Analytics",
    link: "https://github.com/TSaiChan/gated_comunity",
    color: "#a8ff78",
    icon: "🏢",
  },
  {
    title: "Dynamic Pricing",
    subtitle: "ML-Powered Pricing Predictor",
    description:
      "Machine learning pricing predictor using historical trends and date features. EDA, feature engineering, statistical validation and SQL-powered evaluation tables.",
    tech: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib"],
    category: "Machine Learning · Analytics",
    link: "https://github.com/TSaiChan/CV---CASE-STUDY",
    color: "#78ffd6",
    icon: "📈",
  },
  {
    title: "Digi Goat",
    subtitle: "Full-Stack Livestock Platform",
    description:
      "Digital marketplace for buying and selling goats with separate Admin and Client portals. Inventory tracking, health record management, and purchase flows.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    category: "Full-Stack Web · E-commerce",
    link: "https://github.com/TSaiChan/axiatix-intern",
    color: "#ffb347",
    icon: "🐐",
  },
  {
    title: "AI Nutrition Agent",
    subtitle: "Telegram Bot · LLM-Powered",
    description:
      "AI-powered Telegram bot that parses meal text and returns accurate macro & micronutrient breakdowns using LLMs. Clear, user-friendly nutritional summaries.",
    tech: ["Python", "LLMs", "Telegram API"],
    category: "AI · Data Analytics",
    link: "https://github.com/TSaiChan",
    color: "#ff78c8",
    icon: "🤖",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-[#a8ff78] mb-3">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            Projects
          </h2>
          <p className="mt-4 text-[#666] text-base max-w-md">
            A selection of real-world products I&apos;ve built across web, mobile, and AI.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ scale: 1.02, y: -3 }}
              className="group relative rounded-2xl p-6 sm:p-7 cursor-pointer overflow-hidden block"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 60px ${project.color}15, 0 0 40px ${project.color}10`,
                  border: `1px solid ${project.color}25`,
                }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl"
                  style={{ background: `${project.color}15` }}
                >
                  {project.icon}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-[#555]">View project</span>
                  <svg
                    className="w-4 h-4"
                    style={{ color: project.color }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17L17 7M17 7H7M17 7v10"
                    />
                  </svg>
                </div>
              </div>

              {/* Category pill */}
              <p
                className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2"
                style={{ color: project.color }}
              >
                {project.category}
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-white mb-1 transition-all">
                {project.title}
              </h3>
              <p className="text-sm text-[#555] mb-3 font-medium">{project.subtitle}</p>
              <p className="text-sm text-[#777] leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                    style={{
                      background: `${project.color}10`,
                      color: project.color,
                      border: `1px solid ${project.color}20`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
