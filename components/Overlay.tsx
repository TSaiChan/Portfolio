"use client";

import { useScroll, useTransform, motion } from "framer-motion";

interface OverlaySection {
  startProgress: number;
  endProgress: number;
  content: React.ReactNode;
  alignment: "center" | "left" | "right";
}

function OverlaySectionItem({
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
    ["24px", "-24px"]
  );

  const scale = useTransform(
    scrollYProgress,
    [startProgress, startProgress + quarter, endProgress - quarter, endProgress],
    [0.97, 1, 1, 0.97]
  );

  const alignClass =
    alignment === "left"
      ? "items-start text-left px-5 sm:pl-10 md:pl-16 lg:pl-24"
      : alignment === "right"
      ? "items-end text-right px-5 sm:pr-10 md:pr-16 lg:pr-24"
      : "items-center text-center px-5";

  return (
    <motion.div
      style={{ opacity, y, scale }}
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
        <div className="w-full max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm font-medium tracking-[0.3em] uppercase text-[#a8ff78] mb-3 sm:mb-4 opacity-80">
            Creative Developer
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
            <span className="block text-white">Sai Chandan</span>
            <span className="block text-gradient">Thumma</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-[#888] font-light max-w-md mx-auto">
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
        <div className="max-w-xs sm:max-w-xl md:max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a8ff78] mb-3 sm:mb-4">
            What I do
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            I build
            <br />
            <span className="text-gradient">digital</span>
            <br />
            experiences.
          </h2>
          <p className="mt-4 sm:mt-6 text-sm md:text-base text-[#666] max-w-sm font-light">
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
        <div className="max-w-xs sm:max-w-xl md:max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#78ffd6] mb-3 sm:mb-4">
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
          <p className="mt-4 sm:mt-6 text-sm md:text-base text-[#666] max-w-xs sm:max-w-sm font-light ml-auto">
            Pixel-perfect UI meets rock-solid backend architecture. Built for performance, designed for humans.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {sections.map((section, i) => (
        <OverlaySectionItem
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
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#555]">
          Scroll
        </span>
        <div className="w-px h-10 sm:h-12 bg-gradient-to-b from-[#a8ff78] to-transparent animate-pulse" />
      </motion.div>
    </div>
  );
}
