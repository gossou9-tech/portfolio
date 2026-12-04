"use client";

import { useEffect, useRef } from "react";

const SPOTLIGHT_SIZE = 440;
const LERP_FACTOR = 0.14;
const SETTLE_DISTANCE = 0.35;

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) {
      return;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = false;
    let frameId: number | null = null;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let removePointerListeners: (() => void) | null = null;

    const stopAnimation = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const animate = () => {
      frameId = null;
      if (!active || document.hidden) {
        return;
      }

      const distanceX = targetX - x;
      const distanceY = targetY - y;
      x += distanceX * LERP_FACTOR;
      y += distanceY * LERP_FACTOR;
      spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (Math.abs(distanceX) > SETTLE_DISTANCE || Math.abs(distanceY) > SETTLE_DISTANCE) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const scheduleAnimation = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      targetX = event.clientX - SPOTLIGHT_SIZE / 2;
      targetY = event.clientY - SPOTLIGHT_SIZE / 2;
      if (!active) {
        x = targetX;
        y = targetY;
        spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        active = true;
        spotlight.style.opacity = "1";
        return;
      }

      scheduleAnimation();
    };

    const handlePointerLeave = () => {
      active = false;
      spotlight.style.opacity = "0";
      stopAnimation();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else if (active) {
        scheduleAnimation();
      }
    };

    const disable = () => {
      removePointerListeners?.();
      removePointerListeners = null;
      active = false;
      spotlight.style.opacity = "0";
      stopAnimation();
    };

    const synchronizeAvailability = () => {
      disable();
      if (!finePointer.matches || reducedMotion.matches) {
        return;
      }

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      removePointerListeners = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    };

    synchronizeAvailability();
    finePointer.addEventListener("change", synchronizeAvailability);
    reducedMotion.addEventListener("change", synchronizeAvailability);

    return () => {
      finePointer.removeEventListener("change", synchronizeAvailability);
      reducedMotion.removeEventListener("change", synchronizeAvailability);
      disable();
    };
  }, []);

  return <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />;
}
