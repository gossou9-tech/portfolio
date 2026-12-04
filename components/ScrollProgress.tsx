"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [enabled, setEnabled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId: number | null = null;
    let listening = false;
    let resizeObserver: ResizeObserver | null = null;

    const updateProgress = () => {
      frameId = null;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      setProgress(Math.max(0, Math.min(progress, 1)));
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        setEnabled(false);
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", scheduleUpdate);
        resizeObserver?.disconnect();
        resizeObserver = null;
        listening = false;
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        return;
      }

      if (!listening) {
        setEnabled(true);
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        resizeObserver = new ResizeObserver(scheduleUpdate);
        resizeObserver.observe(document.documentElement);
        resizeObserver.observe(document.body);
        listening = true;
        updateProgress();
      }
    };

    reducedMotion.addEventListener("change", handleMotionChange);
    handleMotionChange();

    return () => {
      reducedMotion.removeEventListener("change", handleMotionChange);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-primary"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
