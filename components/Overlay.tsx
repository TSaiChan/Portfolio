"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

interface OverlaySection {
  startProgress: number;
  endProgress: number;
  content: React.ReactNode;
  alignment: "center" | "left" | "right";
}

function OverlaySection({
  section,
  scrollYProgress,
}: {
  section: OverlaySection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const { startProgress, endProgress, content, alignment } = section;
  const midPoint = (startProgress + endProgress) / 2;
  const quarter = (endProgress - startProgress) / 4;

  const opacity = useTransform(
    scrollYProgress,
    [
      startProgress,
      startProgress + quarter,
      midPoint,
      endProgress - quarter,
      endProgress,
    ],
    [0, 1, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [startProgress, endProgress],
    ["30px", "-30px"]
  );

  const alignClass =
    alignment === "left"
      ? "items-start text-left pl-8 md:pl-16 lg:pl-24"
      : alignment === "right"
      ? "items-end text-right pr-8 md:pr-16 lg:pr-24"
      : "items-center text-center";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none ${alignClass}`}
    >
      {content}
    </motion.div>
  );
}

export default function Overlay({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const sections: OverlaySection[] = [
    {
      startProgress: 0,
      endProgress: 0.22,
      alignment: "center",
      content: (
        <div className="px-4 max-w-4xl mx-auto">
          <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-[#a8ff78] mb-4 opacity-80">
            Creative Developer
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
            <span className="block text-white">Sai Chandan</span>
            <span className="block text-gradient">Thumma</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-[#888] font-light max-w-md mx-auto">
            Full‑Stack · Mobile · ML Engineer
          </p>
        </div>
      ),
    },
    {
      startProgress: 0.28,
      endProgress: 0.54,
      alignment: "left",
      content: (
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a8ff78] mb-4">
            What I do
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            I build
            <br />
            <span className="text-gradient">digital</span>
            <br />
            experiences.
          </h2>
          <p className="mt-6 text-sm md:text-base text-[#666] max-w-sm font-light">
            From scalable web platforms to ML-powered mobile apps — I bring ideas to life at every layer of the stack.
          </p>
        </div>
      ),
    },
    {
      startProgress: 0.58,
      endProgress: 0.84,
      alignment: "right",
      content: (
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#78ffd6] mb-4">
            My philosophy
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            Bridging
            <br />
            <span style={{
              background: "linear-gradient(135deg, #78ffd6, #a8ff78)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>design</span>
            <br />
            &amp; engineering.
          </h2>
          <p className="mt-6 text-sm md:text-base text-[#666] max-w-sm font-light ml-auto">
            Pixel-perfect UI meets rock-solid backend architecture. Built for performance, designed for humans.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {sections.map((section, i) => (
        <OverlaySection
          key={i}
          section={section}
          scrollYProgress={scrollYProgress}
        />
      ))}

      {/* Scroll indicator */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]),
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#555]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#a8ff78] to-transparent animate-pulse" />
      </motion.div>
    </div>
  );
}
