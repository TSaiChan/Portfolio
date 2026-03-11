"use client";

import { motion } from "framer-motion";

const HOBBIES = [
  { icon: "🎬", label: "Film Making" },
  { icon: "🎤", label: "Public Speaking" },
  { icon: "✂️", label: "Editing" },
  { icon: "🏋️", label: "Gyming" },
  { icon: "🥗", label: "Nutrition" },
];

const CERTIFICATIONS = [
  { name: "Masterclass in Generative AI", issuer: "Outskill", icon: "🤖" },
  { name: "Python", issuer: "CodeChef", icon: "🐍" },
  { name: "C Programming", issuer: "CodeChef", icon: "⚙️" },
  { name: "C++ Programming", issuer: "CodeChef", icon: "🔷" },
];

const LANGUAGES = [
  { lang: "English", level: "Professional", pct: 85 },
  { lang: "Telugu", level: "Native", pct: 100 },
  { lang: "Tamil", level: "Elementary", pct: 30 },
  { lang: "Hindi", level: "Elementary", pct: 25 },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-[#a8ff78] mb-3">
            Who I am
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            About me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div className="space-y-5 text-base text-[#777] leading-relaxed">
              <p>
                Hey! I&apos;m{" "}
                <span className="text-white font-semibold">Sai Chandan Thumma</span>, a
                Computer Science student at{" "}
                <span className="text-[#a8ff78]">ASE, Coimbatore</span> (graduating 2026), passionate
                about creating digital products that sit at the intersection of design and engineering.
              </p>
              <p>
                I&apos;ve built everything from gated community management systems to ML-powered mobile
                apps — always pushing the boundaries of what&apos;s possible with modern tech stacks.
                My current obsession is <span className="text-white">React Native + AI integrations</span>.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me behind a camera, at the gym, or deep in
                a rabbit hole about nutrition science.
              </p>
            </div>

            {/* Languages */}
            <div className="mt-10">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#555] mb-5">
                Languages
              </p>
              <div className="space-y-4">
                {LANGUAGES.map((l) => (
                  <div key={l.lang}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-white">{l.lang}</span>
                      <span className="text-xs text-[#555]">{l.level}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg, #a8ff78, #78ffd6)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Hobbies + Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
            className="space-y-10"
          >
            {/* Hobbies */}
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#555] mb-5">
                Beyond the screen
              </p>
              <div className="grid grid-cols-2 gap-3">
                {HOBBIES.map((h, i) => (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, scale: 0.85, y: 15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                    whileHover={{ scale: 1.04 }}
                    className="flex items-center gap-3 p-4 rounded-xl cursor-default"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span className="text-2xl">{h.icon}</span>
                    <span className="text-sm font-medium text-[#999]">{h.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#555] mb-5">
                Certifications
              </p>
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert, i) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span className="text-xl w-8 text-center">{cert.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-[#ccc]">{cert.name}</p>
                      <p className="text-xs text-[#555]">{cert.issuer}</p>
                    </div>
                    <div className="ml-auto">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#a8ff78]/10 text-[#a8ff78] border border-[#a8ff78]/15">
                        Certified
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
