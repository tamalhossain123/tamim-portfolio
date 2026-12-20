"use client";

import { ArrowRight } from "lucide-react";
import type { PortfolioData } from "@/lib/types";
import { SectionHead, Splatter } from "@/components/ui/motifs";
import { PaintLottie } from "@/components/ui/PaintLottie";

export function Services({ data }: { data: PortfolioData }) {
  return (
    <section id="services" style={{ background: "var(--bg-2)" }}>
      <PaintLottie src="/lottie/swirl.json" size={270} style={{ top: 10, right: -95, opacity: 0.5 }} />
      <div className="container">
        <SectionHead
          num="07" eyebrow="Services" title="What I Do" accent="for Clients"
          text="Every category of graphic design and UI/UX work — pick a service, or bring the whole project and I will handle it end to end."
        />
        <div className="service-list">
          {data.services.map((s, i) => (
            <a className="service-row" key={s.id} href="#contact" data-reveal data-hover>
              <span className="service-num">/ {String(i + 1).padStart(2, "0")}</span>
              <span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                {s.deliverables && <p className="deliverables">{s.deliverables}</p>}
              </span>
              <span className="service-arrow"><ArrowRight /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ data }: { data: PortfolioData }) {
  return (
    <section id="process">
      <PaintLottie src="/lottie/swirl-drawing.json" size={175} style={{ top: 26, right: "2%", opacity: 0.8 }} />
      <div className="container">
        <SectionHead
          num="08" eyebrow="How I Work" title="A Simple" accent="Process"
          text="No chaos, no surprises. Four clear steps from first message to final files."
          center
        />
        <div className="process-wrap">
          <div className="process-line" aria-hidden="true">
            <div className="process-line-fill" data-process-line />
          </div>
          <div className="process-grid">
            {data.process.map((p, i) => (
              <article className="process-card" key={p.id} data-reveal>
                <div className="step-badge">{String(i + 1).padStart(2, "0")}</div>
                <div className="step-label">Step {i + 1}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tools({ data }: { data: PortfolioData }) {
  return (
    <section id="tools" style={{ background: "var(--bg-2)", paddingTop: "4rem" }}>
      <Splatter color="#FFC24B" size={190} dur={8.1} delay={-2.9} style={{ bottom: -70, left: -80, opacity: 0.4 }} />
      <div className="container">
        <SectionHead
          num="09" eyebrow="My Toolbox" title="Tools I" accent="Work In"
          text="The right tool for each job — vector, raster, interface and video, covered."
        />
        <div className="tools-grid">
          {data.tools.map((t) => (
            <article className="tool-card" key={t.id} data-reveal data-hover>
              <div className="tool-tile" style={{ color: t.color }}>{t.short_label}</div>
              <h3>{t.name}</h3>
              <p>{t.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
