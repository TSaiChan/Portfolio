"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollyRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <Navbar />

      {/* Hero — scroll container. 280vh on mobile, 500vh on desktop so the canvas sequence isn't exhausting on small screens. */}
      <div ref={scrollyRef} className="relative" style={{ height: "clamp(280vh, 50vw + 280vh, 500vh)", position: "relative" }}>
        <ScrollyCanvas containerRef={scrollyRef} />

        {/* Overlay lives in its OWN sticky layer, z-10, on top of canvas */}
        <div className="absolute inset-0 pointer-events-none" style={{ height: "500vh" }}>
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <Overlay containerRef={scrollyRef} />
          </div>
        </div>
      </div>

      {/* Below-the-fold content */}
      <main className="relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <About />
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Experience />
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Projects />
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Skills />
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Education />
        <Footer />
      </main>
    </>
  );
}
