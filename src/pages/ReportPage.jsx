import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import StarField from "../components/StarField.jsx";
import Navbar from "../components/Navbar.jsx";
import "../styles/report.css";

const TOC_SECTIONS = [
  { id: "moolank", label: "🔢 Moolank" },
  { id: "bhagyank", label: "🌙 Bhagyank" },
  { id: "name-vibration", label: "✨ Name Vibration" },
  { id: "lo-shu", label: "🔲 Lo Shu Grid" },
  { id: "strengths", label: "💪 Strengths & Shadow" },
  { id: "love", label: "❤️ Love & Relationships" },
  { id: "career", label: "💼 Career & Wealth" },
  { id: "raj-yoga", label: "⚡ Raj Yoga" },
  { id: "forecast", label: "📅 12-Month Forecast" },
  { id: "five-year", label: "🔭 5-Year Outlook" },
  { id: "lucky", label: "🍀 Lucky Charms" },
  { id: "remedies", label: "🕉️ Remedies" },
];

export default function ReportPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("");
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!bodyRef.current) return;
    const headings = bodyRef.current.querySelectorAll("h2");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [state?.report]);

  const handleShare = async () => {
    const text = `✦ My Ritvanta Nakshatra reading — ${state?.name}\n\nGet yours at ritvantanakshatra.com`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My Nakshatra Reading", text });
      } catch {}
    } else {
      navigator.clipboard.writeText(text);
      alert("Link copied to clipboard!");
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `✦ My Ritvanta Nakshatra Reading ✦\n\nI just got my Vedic cosmic blueprint from Ritvanta Nakshatra. Incredibly accurate!\n\nGet yours: https://ritvantanakshatra.com`,
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  // Assign IDs to h2 headings for scroll-spy
  const components = {
    h2: ({ children, ...props }) => {
      const text = String(children);
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .substring(0, 20);
      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      );
    },
  };

  if (!state?.report) {
    return (
      <div className="page">
        <div className="page-bg" />
        <StarField count={50} />
        <div className="container">
          <Navbar />
          <div className="report-empty">
            <p>No report found. Please generate a reading first.</p>
            <Link to="/reading" className="btn-primary">
              Get a Reading ✦
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-bg" />
      <StarField count={55} />

      <div className="container">
        <Navbar />

        <div className="report-page">
          {/* Sidebar TOC */}
          <aside className="report-toc" aria-label="Table of contents">
            <div className="report-toc-title">Contents</div>
            <ul className="report-toc-list">
              {TOC_SECTIONS.map((s) => (
                <li key={s.id} className="report-toc-item">
                  <a
                    href={`#${s.id}`}
                    className={activeSection === s.id ? "active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(s.id)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main content */}
          <main className="report-main">
            {/* Header */}
            <div className="report-header">
              <div className="report-header-sparkle">✦ &nbsp; ॐ &nbsp; ✦</div>
              <div className="report-header-brand">RITVANTA NAKSHATRA</div>
              <h1 className="report-header-name">{state.name}</h1>
              <div className="report-header-dob">{state.dob}</div>
              <div className="report-header-divider" />
              <div className="report-header-sub">
                Your Sacred Vedic Numerology Report
              </div>
            </div>

            {/* Body */}
            <div className="report-body" ref={bodyRef}>
              <div className="report-markdown">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={components}
                >
                  {state.report}
                </ReactMarkdown>
              </div>
            </div>

            {/* Footer */}
            <div className="report-footer">
              <div className="report-footer-om">✦ &nbsp; ॐ &nbsp; ✦</div>
              <p className="report-footer-text">
                This reading was channeled by{" "}
                <span className="report-footer-brand">Ritvanta Nakshatra</span>
              </p>
              <p className="report-footer-sub">
                May the stars illuminate your path 🌟
              </p>

              <div className="report-footer-actions">
                <button onClick={handleShare} className="btn-primary">
                  Share My Reading &nbsp; ↑
                </button>
                <button onClick={handleWhatsApp} className="btn-outline">
                  Share on WhatsApp
                </button>
                <button
                  onClick={() => navigate("/reading")}
                  className="btn-outline"
                >
                  New Reading
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
