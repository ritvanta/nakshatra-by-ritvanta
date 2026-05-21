import React from "react";
import { Link } from "react-router-dom";
import StarField from "../components/StarField.jsx";
import Navbar from "../components/Navbar.jsx";
import "../styles/landing.css";

const features = [
  {
    symbol: "ज्यो",
    name: "Vedic Jyotish",
    desc: "Ancient Indian planetary science. Nakshatras, dashas, yogas, and your karmic blueprint decoded from your birth moment.",
  },
  {
    symbol: "अं",
    name: "Chaldean Numerology",
    desc: "Every name carries a vibration. We decode your Moolank, Bhagyank, and Name Number using the oldest numerological system.",
  },
  {
    symbol: "洛",
    name: "Lo Shu Grid",
    desc: "A sacred 3×3 energetic map built from your birth date. Reveals your mental, emotional, and practical planes.",
  },
  {
    symbol: "⚡",
    name: "Raj Yoga Analysis",
    desc: "Special power combinations encoded in your chart. Discover which yogas are active and how to consciously harness them.",
  },
  {
    symbol: "📅",
    name: "12-Month Forecast",
    desc: "Month-by-month guidance using your Personal Year Number. Know what the cosmos has planned for every season ahead.",
  },
  {
    symbol: "🕉",
    name: "Mystical Remedies",
    desc: "Personalised mantras, Rudraksha, crystals, and rituals — practical tools to align your energy with cosmic forces.",
  },
];

const steps = [
  {
    num: "①",
    title: "Enter Details",
    desc: "Your name, date of birth, email & phone",
  },
  {
    num: "②",
    title: "Cosmos Reads",
    desc: "AI channels Vedic wisdom for your chart",
  },
  {
    num: "③",
    title: "Report Reveals",
    desc: "2000+ words of personalised guidance",
  },
  {
    num: "④",
    title: "Transform",
    desc: "Live aligned with your cosmic blueprint",
  },
];

const proofStats = [
  { num: "10,000+", label: "Readings delivered" },
  { num: "18+", label: "Countries reached" },
  { num: "4.9 ★", label: "Average rating" },
  { num: "98%", label: "Would recommend" },
];

export default function LandingPage() {
  return (
    <div className="page">
      <div className="page-bg" />
      <StarField />

      <div className="container">
        <Navbar />

        {/* Hero */}
        <section className="hero">
          <div className="mandala-wrap" aria-hidden="true">
            <svg
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="250"
                cy="250"
                r="240"
                stroke="#C9A96E"
                strokeWidth="0.5"
              />
              <circle
                cx="250"
                cy="250"
                r="200"
                stroke="#C9A96E"
                strokeWidth="0.5"
              />
              <circle
                cx="250"
                cy="250"
                r="160"
                stroke="#C9A96E"
                strokeWidth="0.5"
              />
              <circle
                cx="250"
                cy="250"
                r="120"
                stroke="#C9A96E"
                strokeWidth="0.5"
              />
              <circle
                cx="250"
                cy="250"
                r="80"
                stroke="#C9A96E"
                strokeWidth="0.5"
              />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                (deg) => (
                  <line
                    key={deg}
                    x1="250"
                    y1="10"
                    x2="250"
                    y2="490"
                    stroke="#C9A96E"
                    strokeWidth="0.3"
                    transform={`rotate(${deg} 250 250)`}
                  />
                ),
              )}
              {[0, 45, 90, 135].map((deg) => (
                <polygon
                  key={deg}
                  points="250,130 330,320 170,320"
                  stroke="#C9A96E"
                  strokeWidth="0.4"
                  fill="none"
                  transform={`rotate(${deg} 250 250)`}
                />
              ))}
            </svg>
          </div>

          <p className="hero-sparkle">
            ✦ &nbsp; THE ANCIENT SCIENCE OF LIGHT &nbsp; ✦
          </p>
          <h1 className="hero-title">RITVANTA</h1>
          <p className="hero-subtitle">N A K S H A T R A</p>
          <p className="hero-tagline">
            Where Ancient Stars Meet Your Soul's Blueprint
          </p>
          <div className="hero-cta-group">
            <Link to="/reading" className="btn-primary">
              Reveal My Cosmic Blueprint &nbsp;✦
            </Link>
            <Link to="/about" className="btn-outline">
              Meet the Guide
            </Link>
          </div>

          <div className="hero-scroll-hint" aria-hidden="true">
            <span>SCROLL</span>
            <div className="hero-scroll-line" />
          </div>
        </section>

        {/* Social Proof */}
        <div className="divider-om">✦ &nbsp;&nbsp; ॐ &nbsp;&nbsp; ✦</div>
        <section className="social-proof">
          {proofStats.map((s) => (
            <div key={s.label} className="proof-stat">
              <span className="proof-num">{s.num}</span>
              <span className="proof-label">{s.label}</span>
            </div>
          ))}
        </section>

        {/* Features */}
        <section className="features">
          <div className="section-label">✦ What your reading covers</div>
          <div className="section-title">Six pillars of cosmic wisdom</div>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.name} className="feature-card">
                <div className="feature-symbol">{f.symbol}</div>
                <div className="feature-name">{f.name}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="how-it-works">
          <div className="section-label text-center">✦ The process</div>
          <div className="section-title text-center">How Nakshatra works</div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div key={s.num} className="step">
                <div className="step-num">{s.num}</div>
                <div className="step-title">{s.title}</div>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="cta-banner">
          <span className="cta-banner-om">ॐ</span>
          <p className="cta-banner-title">
            "The stars do not compel — they reveal. Are you ready to listen?"
          </p>
          <Link to="/reading" className="btn-primary">
            Begin Your Reading &nbsp; ✦
          </Link>
        </section>
      </div>
    </div>
  );
}
