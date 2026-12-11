"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SmoothScroll() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  useEffect(() => {
    if (isDashboard) return;
    let isRunning = false;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let lastTime = performance.now();

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;

      const target = e.target as HTMLElement | null;
      if (target) {
        let el: HTMLElement | null = target;
        while (el && el !== document.body && el !== document.documentElement) {
          const style = window.getComputedStyle(el);
          if (
            (style.overflowY === "auto" || style.overflowY === "scroll") &&
            el.scrollHeight > el.clientHeight
          ) {
            return;
          }
          el = el.parentElement;
        }
      }

      e.preventDefault();

      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta));

      if (!isRunning) {
        isRunning = true;
        currentY = window.scrollY;
        lastTime = performance.now();
        requestAnimationFrame(step);
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const diff = targetY - currentY;
      // Calm, unhurried ease-out momentum independent of monitor refresh rate
      const factor = 1 - Math.exp(-5.8 * dt);
      currentY += diff * factor;

      window.scrollTo({ top: currentY, behavior: "instant" });

      if (Math.abs(diff) > 0.4) {
        requestAnimationFrame(step);
      } else {
        currentY = targetY;
        window.scrollTo({ top: targetY, behavior: "instant" });
        isRunning = false;
      }
    };

    const onScroll = () => {
      if (!isRunning) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isDashboard]);

  return null;
}
