"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import type { PortfolioData } from "@/lib/types";
import { Spiral } from "@/components/ui/motifs";
import { PaintLottie } from "@/components/ui/PaintLottie";

type FormState = { name: string; email: string; subject: string; message: string };
const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

export function Contact({ data }: { data: PortfolioData }) {
  const { settings } = data;
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "err"; text: string }>({
    kind: "idle", text: "",
  });
  const wa = settings.whatsapp.replace(/[^0-9]/g, "");
  const waIntl = wa.startsWith("880") ? wa : `880${wa.replace(/^0/, "")}`;

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "sending", text: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setForm(EMPTY);
      setStatus({ kind: "ok", text: json.message || "Message sent. I usually reply within a day or two." });
    } catch (err) {
      setStatus({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not send. Please email me directly instead.",
      });
    }
  };

  const lines = [
    { icon: Mail, label: "Email me at", value: settings.email, href: `mailto:${settings.email}`, bg: "#E3DCFF" },
    { icon: Phone, label: "Call / WhatsApp", value: settings.phone, href: `tel:+${waIntl}`, bg: "#CDEED8" },
    { icon: MapPin, label: "Based in", value: settings.location, href: undefined, bg: "#DDD4FF" },
  ];

  return (
    <section id="contact">
      <Spiral color="#FFC24B" size={150} dur={7.4} delay={-2.6} style={{ top: 30, left: "2%", opacity: 0.7 }} />
      <div className="container">
        <div className="contact-panel" data-reveal>
          <PaintLottie src="/lottie/paint-goop.json" size={320} style={{ bottom: -70, left: -60, opacity: 0.7, filter: "hue-rotate(78deg)" }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <span className="eyebrow">Contact</span>
            <h2>
              Let&apos;s work
              <br />
              <span className="accent">together</span>
            </h2>
            <p style={{ marginTop: "1.1rem", maxWidth: "46ch" }}>
              Have a brand to build, a campaign to launch or an interface to design?
              Tell me about it — I usually reply within a day or two.
            </p>
            <div className="contact-info">
              {lines.map((l) => (
                <div className="contact-line" key={l.label}>
                  <span className="blob-icon" style={{ background: l.bg }}><l.icon /></span>
                  <span>
                    <small>{l.label}</small>
                    {l.href ? <a href={l.href}><b>{l.value}</b></a> : <b>{l.value}</b>}
                  </span>
                </div>
              ))}
            </div>
            <div className="hero-socials">
              <a className="social-btn" href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a className="social-btn" href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
              <a className="social-btn" href={`https://wa.me/${waIntl}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={submit} style={{ position: "relative", zIndex: 2 }}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="cf-name">Your name *</label>
                <input id="cf-name" value={form.name} onChange={set("name")} required placeholder="Full name" />
              </div>
              <div className="field">
                <label htmlFor="cf-email">Your email *</label>
                <input id="cf-email" type="email" value={form.email} onChange={set("email")} required placeholder="you@example.com" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cf-subject">Subject</label>
              <input id="cf-subject" value={form.subject} onChange={set("subject")} placeholder="e.g. Logo & brand identity project" />
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message *</label>
              <textarea id="cf-message" value={form.message} onChange={set("message")} required placeholder="Tell me about your project, timeline and budget…" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"} style={{ justifySelf: "start" }}>
              {status.kind === "sending" ? "Sending…" : "Send Message"} <Send />
            </button>
            {status.text && (
              <p className={`form-note ${status.kind === "ok" ? "ok" : status.kind === "err" ? "err" : ""}`} role="status">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer({ data }: { data: PortfolioData }) {
  const { settings } = data;
  const wa = settings.whatsapp.replace(/[^0-9]/g, "");
  const waIntl = wa.startsWith("880") ? wa : `880${wa.replace(/^0/, "")}`;
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-row">
          <a href="#home" className="logo" style={{ fontSize: "1.3rem" }}>
            <span className="mark">{settings.name.charAt(0)}</span>
            {settings.name.split(" ")[0]}
            <em>{settings.name.split(" ").slice(1).join(" ")}</em>
          </a>
          <p>
            © {new Date().getFullYear()} {settings.name} — {settings.title}. All rights reserved.
          </p>
          <nav className="footer-links" aria-label="Footer">
            <a href={`mailto:${settings.email}`}>Email</a>
            <a href={settings.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={settings.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href="#home">Back to top ↑</a>
          </nav>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${waIntl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle /> <span>WhatsApp me</span>
      </a>
      <ToTop />
    </>
  );
}

function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`to-top ${show ? "show" : ""}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp />
    </button>
  );
}
