"use client";

import { useRef, useState } from "react";
import {
  ArrowDown, Download, Facebook, Linkedin, Mail, MapPin,
  MessageCircle, Play, Sparkle,
} from "lucide-react";
import type { PortfolioData } from "@/lib/types";
import { Splatter, Squiggle } from "@/components/ui/motifs";
import { PaintLottie } from "@/components/ui/PaintLottie";

export function Hero({ data }: { data: PortfolioData }) {
  const { settings, stats } = data;
  const visualRef = useRef<HTMLDivElement>(null);
  const [first, ...restParts] = settings.name.split(" ");
  const rest = restParts.join(" ");
  const wa = settings.whatsapp.replace(/[^0-9]/g, "");
  const waIntl = wa.startsWith("880") ? wa : `880${wa.replace(/^0/, "")}`;

  const onMove = (e: React.MouseEvent) => {
    const el = visualRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    el.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => {
      const depth = Number(layer.dataset.depth || 10);
      layer.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  };

  return (
    <section className="hero" id="home" onMouseMove={onMove}>
      <PaintLottie src="/lottie/paint-stroke.json" size={460} speed={0.35} style={{ top: 40, left: -170, height: 264, maxWidth: "72vw", opacity: 0.9, filter: "hue-rotate(71deg) saturate(1.1)" }} />
      <Squiggle color="#7C5CFF" width={170} dur={5.2} style={{ top: 150, right: "6%" }} />
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="availability" data-hero>
              <span className="dot" /> {settings.availability}
            </span>
            <p className="eyebrow" data-hero style={{ display: "flex", marginTop: "1.4rem" }}>
              Hello, I&apos;m
            </p>
            <h1 data-hero>
              {first}{" "}
              <span className="line2">
                {rest}
                <svg className="brush-underline" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="draw-path"
                    pathLength={100}
                    d="M4 16 C 80 6, 190 4, 296 12"
                    stroke="#FFC24B" strokeWidth="9" strokeLinecap="round" fill="none"
                  />
                </svg>
              </span>
            </h1>
            <p className="hero-role" data-hero>
              A <span className="accent">{settings.title}</span>
            </p>
            <p className="hero-intro" data-hero>{settings.hero_intro}</p>
            <div className="hero-actions" data-hero>
              <a href="#work" className="btn btn-primary">
                View My Work <ArrowDown />
              </a>
              {settings.cv_url ? (
                <a href={settings.cv_url} className="btn btn-ghost" download>
                  <Download /> Download CV
                </a>
              ) : (
                <a href="#contact" className="btn btn-ghost">
                  <Mail /> Let&apos;s Talk
                </a>
              )}
            </div>
            <div className="hero-socials" data-hero>
              <a className="social-btn" href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a className="social-btn" href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
              <a className="social-btn" href={`https://wa.me/${waIntl}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
              <a className="social-btn" href={`mailto:${settings.email}`} aria-label="Email"><Mail /></a>
            </div>
          </div>

          <div className="hero-visual" ref={visualRef} data-hero>
            <Splatter color="#7C5CFF" size={430} dur={9.5} style={{ top: -70, right: -90 }} />
            <Splatter color="#22C55E" size={170} dur={7.2} delay={-2.4} style={{ bottom: -30, left: -70, opacity: 0.75 }} />
            <PaintLottie src="/lottie/paint-brush.json" size={150} style={{ top: -62, left: -66, zIndex: 3, transform: "rotate(-8deg)" }} />
            <div data-depth="10" style={{ transition: "transform 0.35s ease-out", position: "relative", zIndex: 2 }}>
              <div className="portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={settings.portrait_url || "/images/portrait.png"} alt={settings.name} />
              </div>
            </div>
            <div className="hero-badge exp">
              <b>8+</b>
              <small>Years of Experience</small>
            </div>
            <div className="hero-badge loc">
              <MapPin />
              <span>
                Dhaka, Bangladesh
                <small>Working worldwide</small>
              </span>
            </div>
          </div>
        </div>

        <div className="hero-stats" data-reveal>
          {stats.map((s) => (
            <div className="hero-stat" key={s.id}>
              <div className="num">
                <span data-count={s.value}>{s.value.toLocaleString()}</span>
                <em>{s.suffix}</em>
              </div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Ticker({ data }: { data: PortfolioData }) {
  const items = [...data.ticker, ...data.ticker];
  return (
    <div className="ticker-band marquee" aria-label="Skills">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span className="ticker-item" key={`${t.id}-${i}`}>
            {t.label} <Sparkle />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Showreel({ data }: { data: PortfolioData }) {
  const { settings } = data;
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="showreel" style={{ paddingBottom: "1rem" }}>
      <Splatter color="#7C5CFF" size={220} dur={8.4} delay={-3.7} style={{ top: 10, left: -110, opacity: 0.55 }} />
      <div className="container">
        <div className="showreel-panel halftone" data-reveal>
          {settings.showreel_url && playing ? (
            <video ref={videoRef} src={settings.showreel_url} controls autoPlay playsInline />
          ) : (
            <div className="showreel-inner">
              <p className="eyebrow" style={{ justifyContent: "center" }}>Showreel</p>
              <div className="big">
                DESIGN THAT <span>MOVES</span>
                <br />
                PEOPLE
              </div>
              <p style={{ maxWidth: "52ch", margin: "1rem auto 0" }}>
                {settings.showreel_url
                  ? "Press play — a short look at recent branding, campaign and interface work."
                  : "Showreel coming soon. Upload the video from the admin panel and it will play right here."}
              </p>
              <button
                className="play-btn"
                aria-label={settings.showreel_url ? "Play showreel" : "Showreel coming soon"}
                onClick={() => settings.showreel_url && setPlaying(true)}
              >
                <Play fill="currentColor" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
