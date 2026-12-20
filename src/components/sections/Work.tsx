"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { PortfolioData } from "@/lib/types";
import { BrushStroke, SectionHead, Splatter } from "@/components/ui/motifs";

export function Work({ data }: { data: PortfolioData }) {
  const [filter, setFilter] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const cats = ["All", ...data.categories.map((c) => c.name)];
  const projects =
    filter === "All" ? data.projects : data.projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      gridRef.current.children,
      { opacity: 0, y: 34, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.07, ease: "power3.out", overwrite: true }
    );
  }, [filter]);

  return (
    <section id="work">
      <BrushStroke color="#FFC24B" width={400} flip dur={10.5} style={{ top: 60, right: -210, opacity: 0.5 }} />
      <div className="container">
        <SectionHead
          num="01" eyebrow="Selected Work" title="My Amazing" accent="Works"
          text="Branding, social campaigns, posters and interfaces — a selection from 1500+ delivered projects. Filter by category to explore."
          center
        />
        <div className="filter-row" role="tablist" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={`filter-btn ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="work-grid" ref={gridRef}>
          {projects.map((p) => {
            const card = (
              <>
                <div className="work-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image_url || "/images/work/brand-identity.svg"} alt={p.title} loading="lazy" />
                  <div className="work-chips">
                    <span className="chip cat">{p.category}</span>
                    <span className="chip">{p.year}</span>
                  </div>
                  <div className="work-caption">
                    {p.title}
                    <small>{p.category}</small>
                  </div>
                </div>
                <div className="work-body">
                  <span className="client">{p.client}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </>
            );
            return p.link_url ? (
              <a key={p.id} className="work-card" href={p.link_url} target="_blank" rel="noreferrer" data-hover>
                {card}
              </a>
            ) : (
              <article key={p.id} className="work-card" data-hover>{card}</article>
            );
          })}
        </div>
        {projects.length === 0 && (
          <p style={{ textAlign: "center" }}>No projects in this category yet — add them from the admin panel.</p>
        )}
      </div>
    </section>
  );
}

export function Brands({ data }: { data: PortfolioData }) {
  const brands = [...data.brands, ...data.brands];
  return (
    <div className="brands-band">
      <Splatter color="#FF4D8D" size={180} dur={7.8} delay={-1.6} style={{ top: -80, right: "4%", opacity: 0.4 }} />
      <div className="container" style={{ marginBottom: "1.6rem", position: "relative", zIndex: 2 }}>
        <span className="section-num">02</span>
        <span className="eyebrow">Brands I&apos;ve Worked With</span>
      </div>
      <div className="marquee" aria-label="Client brands">
        <div className="marquee-track" style={{ animationDuration: "38s" }}>
          {brands.map((b, i) => (
            <span className="brand-tile" key={`${b.id}-${i}`}>
              {b.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.logo_url} alt={b.name} loading="lazy" />
              ) : (
                b.name
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
