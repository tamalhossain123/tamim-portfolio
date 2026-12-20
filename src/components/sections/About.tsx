"use client";

import { Award, Download, Globe2, GraduationCap, Languages, MapPin, Palette, PenTool, Shapes } from "lucide-react";
import type { PortfolioData } from "@/lib/types";
import { BrushStroke, SectionHead, Splatter, Squiggle } from "@/components/ui/motifs";
import { PaintLottie } from "@/components/ui/PaintLottie";

const FEATURES = [
  { icon: PenTool, color: "#E3DCFF", title: "Pixel Perfect", text: "Clean alignment, honest spacing and files that are ready for print, screen and developer handoff." },
  { icon: Palette, color: "#CDEED8", title: "High Quality", text: "Eight years and 1500+ projects of craft — every design checked at full size before it leaves my desk." },
  { icon: Shapes, color: "#DDD4FF", title: "Awesome Ideas", text: "One memorable idea per project, executed boldly. Safe design is invisible design." },
];

export function About({ data }: { data: PortfolioData }) {
  const { settings } = data;
  return (
    <section id="about" style={{ background: "var(--bg-2)" }}>
      <Squiggle color="#7C5CFF" width={170} dur={6.1} delay={-2.2} style={{ top: 70, left: "4%" }} />
      <PaintLottie src="/lottie/paint-splash.json" size={340} speed={0.35} style={{ top: -30, right: -90, height: 316, maxWidth: "60vw", opacity: 0.5, filter: "hue-rotate(71deg)" }} />
      <div className="container">
        <div className="about-grid">
          <div className="about-visual" data-reveal>
            <Splatter color="#7C5CFF" size={300} dur={8.8} delay={-4.3} style={{ top: -60, left: -80, opacity: 0.8 }} />
            <div className="about-frame" style={{ position: "relative", zIndex: 2 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={settings.portrait_url || "/images/portrait.png"} alt={`${settings.name} portrait`} />
            </div>
            <div className="about-exp">
              <b>8+ Years</b>
              of design experience
            </div>
          </div>
          <div data-reveal>
            <span className="section-num">03</span>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">{settings.about_heading}</h2>
            <div className="about-copy">
              {settings.about_text.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="about-facts">
              <span className="fact-chip"><MapPin /> Based in Dhaka</span>
              <span className="fact-chip"><Globe2 /> Working worldwide</span>
              <span className="fact-chip"><Languages /> English &amp; Bangla</span>
            </div>
            <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
              <a href="#contact" className="btn btn-primary">Hire Me</a>
              {settings.cv_url && (
                <a href={settings.cv_url} className="btn btn-ghost" download>
                  <Download /> Download CV
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="feature-row">
          {FEATURES.map((f) => (
            <article className="feature-card" key={f.title} data-reveal>
              <div className="blob-icon" style={{ background: f.color }}>
                <f.icon />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience({ data }: { data: PortfolioData }) {
  return (
    <section id="experience">
      <BrushStroke color="#22C55E" width={380} dur={9.2} delay={-3.1} style={{ top: 40, left: -220, opacity: 0.4 }} />
      <div className="container">
        <SectionHead
          num="04" eyebrow="Work Experience" title="Eight Years," accent="Three Chapters"
          text="From freelance beginnings to leading design at company level — the experience behind every project on this page."
        />
        <div className="exp-list">
          {data.experience.map((e) => (
            <article className="exp-row" key={e.id} data-reveal>
              <div className="exp-period">{e.period}</div>
              <div>
                <h3>{e.role}</h3>
                <div className="company">{e.company} · {e.location}</div>
                <p>{e.description}</p>
              </div>
              {e.is_current && <span className="current-pill">CURRENT ROLE</span>}
            </article>
          ))}
        </div>
        <div className="metric-grid">
          {data.metrics.map((m) => (
            <div className="metric-card" key={m.id} data-reveal>
              <div className="num">
                <span data-count={m.value}>{m.value.toLocaleString()}</span>
                {m.suffix}
              </div>
              <div className="lbl">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Training({ data }: { data: PortfolioData }) {
  return (
    <section id="training" style={{ background: "var(--bg-2)" }}>
      <Squiggle color="#2BB3C0" width={160} dur={5.6} delay={-1.2} style={{ top: 60, right: "5%" }} />
      <div className="container">
        <SectionHead
          num="05" eyebrow="Education & Training" title="Always" accent="Learning"
          text="Design tools and trends move fast. These are the foundations I keep building on — real entries are managed from the admin panel."
        />
        <div className="card-grid-3">
          {data.training.map((t, i) => (
            <article className="info-card" key={t.id} data-reveal>
              <div
                className="blob-icon"
                style={{ background: ["#E3DCFF", "#CDEED8", "#DDD4FF"][i % 3], marginBottom: 0 }}
              >
                {i === 2 ? <GraduationCap /> : <Award />}
              </div>
              <h3>{t.title}</h3>
              <div className="meta">{t.institution} · {t.year}</div>
              <p>{t.description}</p>
              {t.certificate_url && (
                <a href={t.certificate_url} target="_blank" rel="noreferrer" style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.9rem" }}>
                  View certificate →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ data }: { data: PortfolioData }) {
  if (!data.testimonials.length) return null;
  return (
    <section id="testimonials">
      <Splatter color="#FF4D8D" size={210} dur={7.5} delay={-5} style={{ top: -60, left: -90, opacity: 0.4 }} />
      <div className="container">
        <SectionHead
          num="06" eyebrow="Testimonials" title="What My" accent="Clients Say"
          text="Real words from real clients will live here — managed from the admin panel."
          center
        />
        <div className="card-grid-3">
          {data.testimonials.map((t) => (
            <article className="info-card testimonial-card" key={t.id} data-reveal>
              <div className="quote-mark">&ldquo;</div>
              <p className="quote">{t.quote}</p>
              <div className="testimonial-who">
                <span className="avatar">
                  {t.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.avatar_url} alt={t.name} />
                  ) : (
                    t.name.charAt(0)
                  )}
                </span>
                <span>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
