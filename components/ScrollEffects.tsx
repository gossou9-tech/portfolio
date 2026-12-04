"use client";

import { useEffect } from "react";

function updateActiveLink(id: string) {
  document.querySelectorAll<HTMLElement>(".nav-item").forEach((item) => {
    item.classList.toggle("nav-item-active", item.dataset.target === id);
  });
}

export default function ScrollEffects() {
  useEffect(() => {
    const app = document.getElementById("app");
    const navigationLinks = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    const clickHandlers = new Map<HTMLAnchorElement, (event: MouseEvent) => void>();

    navigationLinks.forEach((link) => {
      const handleClick = (event: MouseEvent) => {
        const targetId = link.getAttribute("href")?.substring(1);
        const targetSection = targetId ? document.getElementById(targetId) : null;

        if (targetSection) {
          event.preventDefault();
          targetSection.scrollIntoView({ behavior: "smooth" });
          updateActiveLink(targetSection.id);
        } else {
          event.preventDefault();
        }
      };

      clickHandlers.set(link, handleClick);
      link.addEventListener("click", handleClick);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveLink(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      },
    );

    document.querySelectorAll<HTMLElement>("section").forEach((section) => {
      sectionObserver.observe(section);
    });

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target as HTMLElement;
            const value = bar.dataset.progress;

            if (value) {
              bar.style.width = `${value}%`;
              observer.unobserve(bar);
            }
          }
        });
      },
      { threshold: 0.2 },
    );

    document.querySelectorAll<HTMLElement>(".progress-fill").forEach((bar) => {
      skillObserver.observe(bar);
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll<HTMLElement>(".reveal-on-scroll").forEach((element) => {
      revealObserver.observe(element);
    });

    app?.classList.remove("opacity-0");

    return () => {
      clickHandlers.forEach((handler, link) => link.removeEventListener("click", handler));
      sectionObserver.disconnect();
      skillObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return null;
}
