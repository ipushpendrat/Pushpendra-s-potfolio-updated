"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 75;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll progress (0 to 1) over the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 to 1) to frame index (0 to 74)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const getFramePath = (index: number) => {
    const paddedIndex = index.toString().padStart(2, "0");
    return `/sequence/frame_${paddedIndex}_delay-0.066s.png`;
  };

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const promises = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        promises.push(
          new Promise((resolve) => {
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
          })
        );
      }

      const loadedImages = (await Promise.all(promises)) as HTMLImageElement[];
      setImages(loadedImages.filter((img) => img !== null));
      setIsLoaded(true);
    };

    preloadImages();
  }, []);

  const renderCanvas = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || images.length === 0) return;

    const img = images[Math.floor(index)];
    if (!img) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const canvasRatio_current = canvas.width / canvas.height;
    const isMobile = canvasRatio_current < 1; // Portrait orientation
    const zoom = isMobile ? 1.2 : 1.15;
    const imgRatio = img.width / img.height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio_current > imgRatio) {
      drawWidth = canvas.width * zoom;
      drawHeight = (canvas.width / imgRatio) * zoom;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = (canvas.height - drawHeight) * 0.1; 
    } else {
      drawWidth = (canvas.height * imgRatio) * zoom;
      drawHeight = canvas.height * zoom;
      // On mobile (portrait), we center the face (0.5 multiplier).
      // 1.6x zoom is sufficient to crop the "VEO" logo even when centered.
      offsetX = (canvas.width - drawWidth) * (isMobile ? 0.5 : 0.1);
      offsetY = (canvas.height - drawHeight) * 0.1;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Update canvas size on window resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        renderCanvas(frameIndex.get());
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, images]);

  // Render frame on scroll
  useMotionValueEvent(frameIndex, "change", (latest) => {
    renderCanvas(latest);
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="h-full w-full object-cover" 
        />
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50">
            <div className="flex flex-col items-center gap-4">
               <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
               <p className="text-white/60 text-sm font-medium tracking-widest uppercase">Initializing Experience</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
