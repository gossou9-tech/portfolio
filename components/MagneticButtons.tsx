"use client";

import { useEffect } from "react";

const BUTTON_SELECTOR = '#hero a[href="#projects"], #hero a[download]';
const MAX_OFFSET_PX = 5;

export default function MagneticButtons() {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLElement>(BUTTON_SELECTOR));
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let removeButtonListeners: (() => void) | null = null;

    const clearTransforms = () => {
      buttons.forEach((button) => button.style.removeProperty("transform"));
    };

    const disable = () => {
      removeButtonListeners?.();
      removeButtonListeners = null;
      clearTransforms();
    };

    const synchronizeAvailability = () => {
      disable();
      if (!finePointer.matches || reducedMotion.matches) {
        return;
      }

      const cleanups = buttons.map((button) => {
        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType === "touch") {
            return;
          }

          const bounds = button.getBoundingClientRect();
          const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * MAX_OFFSET_PX * 2;
          const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * MAX_OFFSET_PX * 2;
          button.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
        };
        const handlePointerLeave = () => button.style.removeProperty("transform");

        button.addEventListener("pointermove", handlePointerMove);
        button.addEventListener("pointerleave", handlePointerLeave);
        return () => {
          button.removeEventListener("pointermove", handlePointerMove);
          button.removeEventListener("pointerleave", handlePointerLeave);
        };
      });

      removeButtonListeners = () => cleanups.forEach((cleanup) => cleanup());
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

  return null;
}
