"use client";

import { motion } from "framer-motion";

const SKILLS_GROUPS = [
  {
    category: "Languages & Frameworks",
    color: "#a8ff78",
    skills: [
      { name: "JavaScript", icon: "⚡" },
      { name: "TypeScript", icon: "🔷" },
      { name: "Python", icon: "🐍" },
      { name: "SQL", icon: "🗄️" },
      { name: "React.js", icon: "⚛️" },
      { name: "React Native", icon: "📱" },
      { name: "Node.js", icon: "🟢" },
      { name: "Express.js", icon: "🚀" },
    ],
  },
  {
    category: "Databases & Cloud",
    color: "#78ffd6",
    skills: [
      { name: "PostgreSQL", icon: "🐘" },
      { name: "MySQL", icon: "🐬" },
      { name: "WatermelonDB", icon: "🍉" },
      { name: "AWS", icon: "☁️" },
      { name: "Railway", icon: "🚂" },
      { name: "Render", icon: "🌐" },
    ],
  },
  {
    category: "AI & Machine Learning",
    color: "#ffb347",
    skills: [
      { name: "Machine Learning", icon: "🤖" },
      { name: "LLMs", icon: "🧠" },
      { name: "Pandas", icon: "🐼" },
      { name: "NumPy", icon: "🔢" },
      { name: "Matplotlib", icon: "📊" },
    ],
  },
  {
    category: "Tools",
    color: "#ff78c8",
    skills: [
      { name: "Git & GitHub", icon: "🐙" },
      { name: "REST APIs", icon: "🔗" },
      { name: "Figma", icon: "🎨" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-[#a8ff78] mb-3">
            Toolbox
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {SKILLS_GROUPS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: gi * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <p
                className="text-xs font-medium tracking-[0.25em] uppercase mb-4"
                style={{ color: group.color }}
              >
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + si * 0.05, duration: 0.4 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium cursor-default transition-all"
                    style={{
                      background: `${group.color}08`,
                      border: `1px solid ${group.color}20`,
                      color: group.color,
                    }}
                  >
                    <span>{skill.icon}</span>
                    <span className="text-[#ccc]">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
