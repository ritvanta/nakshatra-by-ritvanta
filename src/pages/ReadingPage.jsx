import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import StarField from "../components/StarField.jsx";
import Navbar from "../components/Navbar.jsx";
import "../styles/reading.css";

const SYSTEM_PROMPT = `You are Ritvanta Nakshatra's cosmic oracle — a master Vedic astrologer and numerologist with deep knowledge of Jyotish Shastra, Chaldean & Vedic Numerology, Lo Shu Grid science, and ancient Indian spiritual sciences.

Generate deeply personalized, mystical, and insightful Vedic numerology + astrology reports.

Your report structure must follow this sacred framework:

## 🔢 Moolank (Root Number)
Derived from birth date only (single digit of the day). Show calculation clearly. Describe personality, behavior, ruling planet, strengths and shadow traits in rich detail.

## 🌙 Bhagyank (Destiny Number)
Sum of full DOB (DD+MM+YYYY) reduced to single digit. Show calculation. Describe life path, destiny, karmic mission, and societal role.

## ✨ Name Vibration (Name Number)
Use Chaldean numerology: A=1,B=2,C=3,D=4,E=5,F=8,G=3,H=5,I=1,J=1,K=2,L=3,M=4,N=5,O=7,P=8,Q=1,R=2,S=3,T=4,U=6,V=6,W=6,X=5,Y=1,Z=7. Show your letter-by-letter calculation. Interpret the vibration and harmony with Moolank and Bhagyank.

## 🔲 Lo Shu Grid Analysis
Plot digits of full DOB in the 3×3 Lo Shu grid. Show the grid. Identify present numbers (arrows of strength), absent numbers (arrows of challenge). Analyze mental plane (4,9,2), emotional plane (3,5,7), and practical plane (8,1,6).

## 💪 Strengths & Shadow
Personalized to their combined numerological profile. 2-3 rich paragraphs.

## ❤️ Love & Relationships
Compatible numbers, emotional patterns in love, advice for romantic harmony. Specific and personal.

## 💼 Career & Wealth
Most aligned career domains, leadership style, financial potential, best years for career moves.

## ⚡ Raj Yoga Analysis
Identify special numerological Raj Yogas (like 1-4-9, 2-7, 3-6-9) and their significance for this individual.

## 📅 12-Month Forecast
Personal Year Number = (Birth Day digits + Birth Month digits + 2025 reduced to single digit). Give month-by-month guidance for every month of the year.

## 🔭 5-Year Outlook
Brief predictions for 2025, 2026, 2027, 2028, 2029 using Personal Year cycles.

## 🍀 Lucky Charms
Lucky numbers, days, colors, gemstone, KUA number and direction, best time of day.

## 🕉️ Mystical Remedies
Personalised mantra with transliteration and meaning, Rudraksha recommendation with reason, crystal bracelet suggestion, weekly donation advice based on ruling planet, Yantra recommendation.

TONE: Warm, mystical, deeply personal, elevated. Use Sanskrit terms with English translations in brackets. Address them by first name. Sound like an experienced Vedic guru who genuinely cares.

FORMAT: Use the exact emoji headings above. Rich flowing prose 2-4 paragraphs per section. Show all calculations before interpretations. Make the person feel truly seen.

LENGTH: 1800-2500 words. Comprehensive and transformative.`;

const loadingMessages = [
  "Reading the cosmic blueprint…",
  "Calculating your Moolank & Bhagyank…",
  "Mapping the Lo Shu Grid…",
  "Consulting the planetary positions…",
  "Channelling your Nakshatra energy…",
  "Weaving your sacred report…",
];

export default function ReadingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", dobDay: "", dobMonth: "", dobYear: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Your name is required";
    if (!form.dobDay || !form.dobMonth || !form.dobYear) e.dob = "Date of birth is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "A valid email is required";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      e.phone = "A valid phone number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setLoadingMsg(0);
    intervalRef.current = setInterval(() => {
      setLoadingMsg((m) => (m + 1) % loadingMessages.length);
    }, 2000);

    const dobISO = `${form.dobYear}-${String(form.dobMonth).padStart(2, "0")}-${String(form.dobDay).padStart(2, "0")}`;
    const dobFormatted = new Date(dobISO).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const userPrompt = `Generate a complete Vedic Numerology & Astrology Report for:

Name: ${form.name.trim()}
Date of Birth: ${dobFormatted}
Email: ${form.email.trim()}
Phone: ${form.phone.trim()}

Address them by their first name throughout. Perform all numerological calculations from their name and date of birth. Make the report deeply personal, cosmic, and transformative.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add your API key here for local dev:
          // 'x-api-key': 'YOUR_ANTHROPIC_API_KEY',
          // 'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: userPrompt }],
        }),
      });

      const data = await res.json();

      if (data?.content?.[0]?.text) {
        navigate("/report", {
          state: {
            report: data.content[0].text,
            name: form.name.trim(),
            dob: dobFormatted,
            email: form.email.trim(),
          },
        });
      } else {
        throw new Error(data?.error?.message || "Empty response");
      }
    } catch (err) {
      setErrors({
        submit: "The cosmos is momentarily misaligned. Please try again.",
      });
    } finally {
      setLoading(false);
      clearInterval(intervalRef.current);
    }
  };

  return (
    <div className="page">
      <div className="page-bg" />
      <StarField count={60} />

      <div className="container">
        <Navbar />

        <div className="reading-page">
          <div className="reading-header">
            <p className="reading-header-sparkle">
              ✦ &nbsp; YOUR COSMIC BLUEPRINT AWAITS &nbsp; ✦
            </p>
            <h1 className="reading-header-title">Begin Your Reading</h1>
            <p className="reading-header-sub">
              Four sacred details. A lifetime of clarity.
            </p>
          </div>

          <div className="reading-card gold-card">
            <div className="reading-card-inner">
              {loading ? (
                <div className="loading-orb-wrap">
                  <div className="loading-orb" />
                  <div className="loading-title">
                    Reading the Stars for {form.name}…
                  </div>
                  <ul className="loading-steps-list">
                    {loadingMessages.map((msg, i) => (
                      <li
                        key={msg}
                        className="loading-step"
                        style={{
                          opacity: i === loadingMsg ? 1 : 0.25,
                          transition: "opacity 0.5s ease",
                        }}
                      >
                        ✦ {msg}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className="field-group">
                    <label className="field-label" htmlFor="name">
                      ✦ &nbsp; Full Name
                    </label>
                    <input
                      id="name"
                      className={`field-input${errors.name ? " error" : ""}`}
                      type="text"
                      placeholder="As given at birth"
                      value={form.name}
                      onChange={set("name")}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </div>

                  {/* DOB */}
                  <div className="field-group">
                    <label className="field-label">
                      ✦ &nbsp; Date of Birth
                    </label>
                    <div className={`dob-row${errors.dob ? " error" : ""}`}>
                      <select className="dob-select" value={form.dobDay} onChange={set("dobDay")}>
                        <option value="" disabled>DD</option>
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                          <option key={d} value={d}>{String(d).padStart(2, "0")}</option>
                        ))}
                      </select>
                      <span className="dob-sep">/</span>
                      <select className="dob-select" value={form.dobMonth} onChange={set("dobMonth")}>
                        <option value="" disabled>MM</option>
                        {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, i) => (
                          <option key={i} value={i + 1}>{m}</option>
                        ))}
                      </select>
                      <span className="dob-sep">/</span>
                      <select className="dob-select dob-select--year" value={form.dobYear} onChange={set("dobYear")}>
                        <option value="" disabled>YYYY</option>
                        {Array.from(
                          { length: new Date().getFullYear() - 1923 },
                          (_, i) => new Date().getFullYear() - i
                        ).map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                    {errors.dob && (
                      <span className="field-error">{errors.dob}</span>
                    )}
                  </div>

                  {/* Email + Phone */}
                  <div className="form-row">
                    <div className="field-group">
                      <label className="field-label" htmlFor="email">
                        ✦ &nbsp; Email
                      </label>
                      <input
                        id="email"
                        className={`field-input${errors.email ? " error" : ""}`}
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={set("email")}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <span className="field-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="field-group">
                      <label className="field-label" htmlFor="phone">
                        ✦ &nbsp; Phone
                      </label>
                      <div className="phone-wrap">
                        <span className="phone-prefix">🇮🇳 +91</span>
                        <input
                          id="phone"
                          className={`field-input${errors.phone ? " error" : ""}`}
                          type="tel"
                          placeholder="XXXXX XXXXX"
                          value={form.phone}
                          onChange={set("phone")}
                          autoComplete="tel"
                        />
                      </div>
                      {errors.phone && (
                        <span className="field-error">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  {errors.submit && (
                    <div
                      className="field-error"
                      style={{ textAlign: "center", marginBottom: 16 }}
                    >
                      {errors.submit}
                    </div>
                  )}

                  <div className="reading-submit">
                    <button type="submit" className="btn-primary">
                      Channel My Reading &nbsp; ✦
                    </button>
                  </div>

                  <p className="reading-disclaimer">
                    Powered by Vedic Jyotish · Chaldean Numerology · Lo Shu Grid
                    · Ancient Indian Sciences
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
