import React from "react";
import { Link } from "react-router-dom";
import StarField from "../components/StarField.jsx";
import Navbar from "../components/Navbar.jsx";
import "../styles/about.css";

const methods = [
  {
    symbol: "ज्यो",
    name: "Vedic Jyotish",
    desc: "Ancient Indian science of light. Planetary positions, nakshatras, dashas and yogas from your birth chart reveal your karmic blueprint.",
  },
  {
    symbol: "अं",
    name: "Chaldean Numerology",
    desc: "Every name carries a vibration. Using Chaldean values — the oldest numerological system — I decode what your name and birth date reveal.",
  },
  {
    symbol: "洛",
    name: "Lo Shu Grid",
    desc: "A sacred 3×3 energetic map built from your birth date. Reveals your mental, emotional, and practical planes — your hidden strengths and lessons.",
  },
  {
    symbol: "नक्ष",
    name: "Nakshatra Mapping",
    desc: "The 27 lunar mansions of Vedic astrology. Your birth nakshatra is the soul's true signature — revealing temperament, dharma, and calling.",
  },
  {
    symbol: "यो",
    name: "Raj Yoga Analysis",
    desc: "Special planetary combinations indicating elevated destiny. I identify the yogas in your chart and show you how to consciously activate them.",
  },
  {
    symbol: "✦",
    name: "Remedial Science",
    desc: "Mantras, Rudraksha, gemstones, yantras, and rituals — practical, personalised tools to harmonise your energy with cosmic forces.",
  },
];

const testimonials = [
  {
    initials: "PR",
    name: "PRIYA R.",
    city: "Mumbai",
    text: "My Nakshatra reading was unlike anything I had experienced. Every word felt written about me specifically. The 12-month forecast has been uncannily accurate.",
  },
  {
    initials: "AK",
    name: "ARJUN K.",
    city: "Bengaluru",
    text: "The Lo Shu Grid analysis revealed patterns in my life I had never been able to articulate. Like seeing myself from the outside — with compassion.",
  },
  {
    initials: "SM",
    name: "SNEHA M.",
    city: "Delhi",
    text: "I was sceptical at first. But the Moolank and Bhagyank analysis described my career struggles with such precision. Deeply transformative.",
  },
  {
    initials: "RV",
    name: "ROHAN V.",
    city: "Pune",
    text: "The remedies suggested have genuinely shifted something in my energy. Three months later my career and relationships are both flourishing.",
  },
];

const mediaFeatures = [
  "TIMES OF INDIA",
  "HINDUSTAN TIMES",
  "YOUR STORY",
  "FEMINA",
  "RADIO MIRCHI",
  "INC42",
];

export default function AboutPage() {
  return (
    <div className="page">
      <div className="page-bg" />
      <StarField count={70} />

      <div className="container">
        <Navbar />

        {/* Hero */}
        <section className="about-hero">
          <div>
            <div className="about-hero-label">✦ THE GUIDE BEHIND THE STARS</div>
            <h1 className="about-hero-name">
              Your Name
              <br />
              Here
            </h1>
            <div className="about-hero-role">
              VEDIC ASTROLOGER & NUMEROLOGIST
            </div>
            <p className="about-hero-bio">
              "The stars do not compel — they reveal. My calling is to help you
              read what the cosmos has always been whispering about you."
            </p>
            <div className="about-stats">
              <div>
                <div className="about-stat-num">12+</div>
                <div className="about-stat-label">Years of practice</div>
              </div>
              <div>
                <div className="about-stat-num">10K+</div>
                <div className="about-stat-label">Readings delivered</div>
              </div>
              <div>
                <div className="about-stat-num">18+</div>
                <div className="about-stat-label">Countries reached</div>
              </div>
            </div>
          </div>

          <div className="about-photo-wrap">
            <div className="about-photo-frame">
              <div className="photo-corner tl" />
              <div className="photo-corner tr" />
              <div className="photo-corner bl" />
              <div className="photo-corner br" />
              {/* Replace with: <img src="/your-photo.jpg" alt="Your Name" /> */}
              <div className="about-photo-placeholder">
                <div className="about-photo-placeholder-icon">✦</div>
                <div className="about-photo-placeholder-text">
                  ADD YOUR
                  <br />
                  PHOTO HERE
                </div>
              </div>
            </div>
            <div className="photo-badge">
              <div className="photo-badge-num">✦</div>
              <div className="photo-badge-text">VEDIC</div>
            </div>
          </div>
        </section>

        <div className="divider-om">✦ &nbsp;&nbsp; ॐ &nbsp;&nbsp; ✦</div>

        {/* Story */}
        <section className="about-story">
          <div className="section-label">✦ Origin Story</div>
          <div className="section-title">How the stars found me</div>
          <div className="about-story-grid">
            <div className="about-story-text">
              <p>
                My journey into Vedic astrology was not chosen — it chose me.
                Growing up in [your city], I was drawn to the ancient texts of
                my ancestors, fascinated by the way the cosmos seemed to hold a
                mirror to the human soul.
              </p>
              <p>
                After years of formal study under [your guru / institution], I
                began to see patterns that went beyond prediction — I saw
                purpose. Every chart told a story. Every number held a
                vibration. Every soul was already mapped in the stars at the
                moment of its first breath.
              </p>
              <p>
                I founded Ritvanta to bring this ancient wisdom into the hands
                of modern seekers — those who feel the pull of something deeper
                and are ready to meet themselves in full.
              </p>
              <p>
                Over [X] years, I have sat with thousands of charts spanning [X]
                countries. Each one still humbles me. The universe encodes more
                wisdom into a birth date than most of us will uncover in a
                lifetime.
              </p>
            </div>

            <blockquote className="about-story-quote">
              <p>
                "I have sat with thousands of charts, but every single one still
                humbles me. The universe encodes more wisdom into a birth date
                than most of us will uncover in a lifetime."
              </p>
              <cite>— YOUR NAME, Founder of Ritvanta</cite>
            </blockquote>
          </div>
        </section>

        {/* Methodology */}
        <section className="about-method">
          <div className="section-label">✦ The Practice</div>
          <div className="section-title">How I read the cosmos</div>
          <div className="method-grid">
            {methods.map((m) => (
              <div key={m.name} className="method-card">
                <div className="method-symbol">{m.symbol}</div>
                <div className="method-name">{m.name}</div>
                <p className="method-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="about-testi">
          <div className="section-label">✦ Voices</div>
          <div className="section-title">What seekers say</div>
          <div className="testi-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="testi-card">
                <div className="testi-stars">★★★★★</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.initials}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-loc">{t.city}, India</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Media */}
        <section className="about-media">
          <div className="section-label">✦ As Featured In</div>
          <div className="section-title">Media & recognition</div>
          <div className="media-strip">
            {mediaFeatures.map((m) => (
              <div key={m} className="media-badge">
                {m}
              </div>
            ))}
          </div>
          <p className="media-note">
            ✦ Replace with your actual media features
          </p>
        </section>

        {/* Mission */}
        <section className="about-mission">
          <span className="mission-om">ॐ</span>
          <div
            className="section-label text-center"
            style={{ marginBottom: 18 }}
          >
            ✦ The Mission
          </div>
          <p className="mission-text">
            "To make the ancient sciences of Jyotish and Numerology accessible
            to every soul seeking clarity — not as superstition, but as a sacred
            map of the self."
          </p>
          <Link to="/reading" className="btn-primary">
            Get Your Reading &nbsp; ✦
          </Link>
        </section>
      </div>
    </div>
  );
}
