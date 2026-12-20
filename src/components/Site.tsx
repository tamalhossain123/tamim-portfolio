"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { PortfolioData } from "@/lib/types";
import dynamic from "next/dynamic";

/* Ribbons cursor: WebGL, lazy-loaded so first paint is never blocked. */
const RibbonsCursor = dynamic(() => import("@/components/ui/RibbonsCursor"), {
  ssr: false,
});
import Header from "@/components/sections/Header";
import { Hero, Showreel, Ticker } from "@/components/sections/Hero";
import { Brands, Work } from "@/components/sections/Work";
import { About, Experience, Testimonials, Training } from "@/components/sections/About";
import { Process, Services, Tools } from "@/components/sections/Services";
import { Contact, Footer } from "@/components/sections/Contact";

export default function Site({ data }: { data: PortfolioData }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let rafId = 0;
    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // anchor links through Lenis for a consistent smooth scroll
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const target = document.querySelector(a.getAttribute("href") || "");
        if (target) {
          e.preventDefault();
          lenis?.scrollTo(target as HTMLElement, { offset: -70 });
        }
      };
      document.addEventListener("click", onClick);
      (window as unknown as { __anchorCleanup?: () => void }).__anchorCleanup = () =>
        document.removeEventListener("click", onClick);
    }

    const ctx = gsap.context(() => {
      if (reduced) {
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = Number(el.dataset.count || 0).toLocaleString();
        });
        const line = document.querySelector<HTMLElement>("[data-process-line]");
        if (line) line.style.transform = "scaleX(1)";
        return;
      }

      // hero entrance
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 0.95, stagger: 0.11, ease: "power3.out", delay: 0.1 }
      );

      // scroll reveal
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 46 },
          {
            opacity: 1, y: 0, duration: 0.85, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 87%", once: true },
          }
        );
      });

      // Decorative motifs (splatters, squiggles, brush strokes, badges…)
      // carry continuous CSS motion — see design-system.css / site.css.
      // Pause that motion while a decoration is off-screen.
      const decoIo = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
          }
        },
        { rootMargin: "120px 0px" },
      );
      document
        .querySelectorAll(
          ".splatter, .squiggle, .brush-edge, .paint-lottie, .halftone, .hero-badge, .about-exp, .blob-icon, .step-badge, .tool-tile",
        )
        .forEach((el) => decoIo.observe(el));
      (window as unknown as { __decoCleanup?: () => void }).__decoCleanup = () =>
        decoIo.disconnect();

      // count-up numbers
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString();
          },
        });
      });

      // process connector line draws across the steps
      const line = document.querySelector<HTMLElement>("[data-process-line]");
      if (line) {
        gsap.to(line, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: ".process-wrap", start: "top 75%", end: "bottom 45%", scrub: 0.6 },
        });
      }
    });

    return () => {
      (window as unknown as { __decoCleanup?: () => void }).__decoCleanup?.();
      ctx.revert();
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      (window as unknown as { __anchorCleanup?: () => void }).__anchorCleanup?.();
    };
  }, []);

  return (
    <>
      <RibbonsCursor />
      <Header settings={data.settings} />
      <main>
        <Hero data={data} />
        <Ticker data={data} />
        <Showreel data={data} />
        <Work data={data} />
        <Brands data={data} />
        <About data={data} />
        <Experience data={data} />
        <Training data={data} />
        <Services data={data} />
        <Process data={data} />
        <Tools data={data} />
        <Testimonials data={data} />
        <Contact data={data} />
      </main>
      <Footer data={data} />
    </>
  );
}
