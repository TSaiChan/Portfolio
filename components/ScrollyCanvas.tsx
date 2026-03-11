"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import React from "react";

const TOTAL_FRAMES = 40;
const FRAME_PATH = (i: number) =>
  `/sequence/ezgif-frame-${String(i).padStart(3, "0")}.png`;

interface ScrollyCanvasProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

export default function ScrollyCanvas({ containerRef }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Object-fit: cover — crop to fill viewport
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  function updateCanvasSize() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(lastFrameRef.current < 0 ? 0 : lastFrameRef.current);
  }

  // Preload all frames
  useEffect(() => {
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        if (i === 1) {
          updateCanvasSize();
        }
      };
      images.push(img);
    }

    imagesRef.current = images;
    updateCanvasSize();

    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Continuous rAF loop — reads scroll value every frame for butter-smooth
  // scrubbing in both scroll directions (no event latency).
  useEffect(() => {
    let rafId: number;

    const render = () => {
      const progress = scrollYProgress.get();
      const frameIndex = Math.min(
        Math.floor(progress * (TOTAL_FRAMES - 1) + 0.5),
        TOTAL_FRAMES - 1
      );

      if (lastFrameRef.current !== frameIndex) {
        lastFrameRef.current = frameIndex;
        drawFrame(frameIndex);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollYProgress]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: "#0d0d0d" }}
      />
    </div>
  );
}
