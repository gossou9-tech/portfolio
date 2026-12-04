"use client";

import { useEffect } from "react";

export default function CardTilt() {
  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("#projects article.glass-card"),
    );
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let removeCardListeners: (() => void) | null = null;

    const clearTransforms = () => {
      cards.forEach((card) => card.style.removeProperty("transform"));
    };

    const disableTilt = () => {
      removeCardListeners?.();
      removeCardListeners = null;
      clearTransforms();
    };

    const enableTilt = () => {
      disableTilt();
      if (!finePointer.matches || reducedMotion.matches) {
        return;
      }

      const cleanups = cards.map((card) => {
        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType === "touch") {
            return;
          }

          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          const rotateX = (0.5 - y) * 16;
          const rotateY = (x - 0.5) * 16;

          card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) ` +
            "translateY(var(--project-hover-lift, 0px)) translateY(var(--reveal-offset, 0px))";
        };
        const handlePointerLeave = () => card.style.removeProperty("transform");

        card.addEventListener("pointermove", handlePointerMove);
        card.addEventListener("pointerleave", handlePointerLeave);

        return () => {
          card.removeEventListener("pointermove", handlePointerMove);
          card.removeEventListener("pointerleave", handlePointerLeave);
        };
      });

      removeCardListeners = () => cleanups.forEach((cleanup) => cleanup());
    };

    enableTilt();
    finePointer.addEventListener("change", enableTilt);
    reducedMotion.addEventListener("change", enableTilt);

    return () => {
      finePointer.removeEventListener("change", enableTilt);
      reducedMotion.removeEventListener("change", enableTilt);
      disableTilt();
    };
  }, []);

  return null;
}
