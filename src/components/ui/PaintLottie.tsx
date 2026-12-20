"use client";

/**
 * Decorative paint Lottie (Tamal-supplied animations in /public/lottie).
 * Lazy: the player + JSON load only when the decoration nears the viewport,
 * playback pauses off-screen, and prefers-reduced-motion shows a still frame.
 */
import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

export function PaintLottie({
  src,
  size = 260,
  speed = 1,
  style,
  className = "",
}: {
  /** Path under /public, e.g. "/lottie/paint-stroke.json" */
  src: string;
  size?: number;
  speed?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let anim: AnimationItem | null = null;
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = async () => {
      if (anim || cancelled) return;
      const lottie = (await import("lottie-web")).default;
      if (cancelled) return;
      anim = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: src,
      });
      anim.setSpeed(speed);
      if (reduced) {
        anim.addEventListener("DOMLoaded", () =>
          anim?.goToAndStop(Math.floor(anim.totalFrames * 0.55), true),
        );
      } else if (el.dataset.visible === "1") {
        anim.play();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          el.dataset.visible = entry.isIntersecting ? "1" : "0";
          if (entry.isIntersecting) {
            void load();
            if (!reduced) anim?.play();
          } else {
            anim?.pause();
          }
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      anim?.destroy();
    };
  }, [src, speed]);

  return (
    <div
      ref={ref}
      className={`paint-lottie ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    />
  );
}
