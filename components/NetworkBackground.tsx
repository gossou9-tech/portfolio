"use client";

import { useEffect, useRef } from "react";

const DESKTOP_POINT_COUNT = 88;
const MOBILE_POINT_COUNT = 30;
const POINT_RADIUS = 1.35;
const POINT_OPACITY = 0.72;
const LINK_OPACITY = 0.4;
const DESKTOP_LINK_DISTANCE = 165;
const MOBILE_LINK_DISTANCE = 120;
const AUTONOMOUS_SPEED_PER_FRAME = 0.6;
const MAX_SPEED_PER_FRAME = 0.65;
const VELOCITY_RETURN = 0.94;
const POINTER_RADIUS = 200;
const POINTER_ACCELERATION = 0.015;
const FOLLOWING_POINT_RATIO = 0.14;
const PULSE_PERIOD_MS = 4600;
const PULSE_RADIUS_VARIATION = 0.26;
const PULSING_POINT_RATIO = 0.24;

type Point = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  pulsePhase: number;
  pulses: boolean;
  followsPointer: boolean;
};

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points: Point[] = [];
    const mouse = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let darkTheme = document.documentElement.classList.contains("dark");
    let frameId: number | null = null;
    let running = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = width < 640 ? MOBILE_POINT_COUNT : DESKTOP_POINT_COUNT;
      points.length = 0;
      for (let index = 0; index < count; index += 1) {
        const baseVx = (Math.random() - 0.5) * AUTONOMOUS_SPEED_PER_FRAME;
        const baseVy = (Math.random() - 0.5) * AUTONOMOUS_SPEED_PER_FRAME;
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          pulsePhase: Math.random() * Math.PI * 2,
          pulses: Math.random() < PULSING_POINT_RATIO,
          followsPointer: Math.random() < FOLLOWING_POINT_RATIO,
        });
      }
    };

    const draw = (timestamp: number) => {
      if (!running) {
        return;
      }

      context.clearRect(0, 0, width, height);
      const color = darkTheme ? "56, 189, 248" : "2, 132, 199";
      const linkDistance = width < 640 ? MOBILE_LINK_DISTANCE : DESKTOP_LINK_DISTANCE;
      const linkDistanceSquared = linkDistance * linkDistance;

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];

        if (mouse.active) {
          const dx = mouse.x - point.x;
          const dy = mouse.y - point.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < POINTER_RADIUS * POINTER_RADIUS && distanceSquared > 0) {
            const distance = Math.sqrt(distanceSquared);
            const direction = point.followsPointer ? 1 : -1;
            const force =
              POINTER_ACCELERATION * (1 - distance / POINTER_RADIUS) * direction;
            point.vx += (dx / distance) * force;
            point.vy += (dy / distance) * force;
          }
        }

        point.vx = point.baseVx + (point.vx - point.baseVx) * VELOCITY_RETURN;
        point.vy = point.baseVy + (point.vy - point.baseVy) * VELOCITY_RETURN;
        point.vx = Math.max(
          -MAX_SPEED_PER_FRAME,
          Math.min(MAX_SPEED_PER_FRAME, point.vx),
        );
        point.vy = Math.max(
          -MAX_SPEED_PER_FRAME,
          Math.min(MAX_SPEED_PER_FRAME, point.vy),
        );
        point.x += point.vx;
        point.y += point.vy;

        if (point.x < 0 || point.x > width) {
          point.vx *= -1;
          point.baseVx *= -1;
        }
        if (point.y < 0 || point.y > height) {
          point.vy *= -1;
          point.baseVy *= -1;
        }

        for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
          const other = points[otherIndex];
          const dx = point.x - other.x;
          const dy = point.y - other.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < linkDistanceSquared) {
            const opacity = LINK_OPACITY * (1 - Math.sqrt(distanceSquared) / linkDistance);
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(${color}, ${opacity})`;
            context.lineWidth = 1.2;
            context.stroke();
          }
        }

        const pulse = point.pulses
          ? (Math.sin((timestamp / PULSE_PERIOD_MS) * Math.PI * 2 + point.pulsePhase) + 1) / 2
          : 0;
        const radiusScale = point.pulses
          ? 1 - PULSE_RADIUS_VARIATION / 2 + PULSE_RADIUS_VARIATION * pulse
          : 1;
        const opacityScale = point.pulses ? 0.86 + pulse * 0.14 : 1;
        context.beginPath();
        context.arc(point.x, point.y, POINT_RADIUS * radiusScale, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, ${POINT_OPACITY * opacityScale})`;
        context.fill();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || document.hidden || reducedMotion.matches) {
        return;
      }
      running = true;
      frameId = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        context.clearRect(0, 0, width, height);
      } else {
        start();
      }
    };

    const themeObserver = new MutationObserver(() => {
      darkTheme = document.documentElement.classList.contains("dark");
    });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotion.addEventListener("change", handleMotionChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.removeEventListener("change", handleMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
