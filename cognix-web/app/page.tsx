
"use client";

import { useState } from "react";

type Theme = "dark" | "light";

const intelligence = [
  { icon: "◈", name: "Reasoning", description: "Think, analyse and solve complex problems." },
  { icon: "⌘", name: "Coding", description: "Build software and explore programming." },
  { icon: "⌬", name: "Research", description: "Explore information and discover insights." },
  { icon: "∑", name: "Learning", description: "Learn subjects from basics to advanced levels." },
  { icon: "✧", name: "Creative Studio", description: "Create stories, ideas and original content." },
  { icon: "▥", name: "Data Intelligence", description: "Understand data and discover patterns." },
];

function BrainLogo() {
  return (
    <svg viewBox="0 0 64 64" width="42" height="42" fill="none">
      <path
        d="M30 12C23 5 12 12 15 21C5 24 8 38 17 40C14 50 25 56 31 49V13M34 12C41 5 52 12 49 21C59 24 56 38 47 40C50 50 39 56 33 49V13"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M18 24H29V33H20M46 24H35V33H44M31 17V46M20 41H29M44 41H35" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="18" cy="24" r="2.5" fill="currentColor"/>
      <circle cx="46" cy="24" r="2.5" fill="currentColor"/>
      <circle cx="20" cy="41" r="2.5" fill="currentColor"/>
      <circle cx="44" cy="41" r="2.5" fill="currentColor"/>
      <circle cx="32" cy="32" r="3" fill="currentColor"/>
    </svg>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const dark = theme === "dark";

  const colors = {
    background: dark ? "#080D18" : "#F5F8FC",
    surface: dark ? "#101827" : "#FFFFFF",
    surfaceAlt: dark ? "#141F30" : "#EDF3FA",
    text: dark ? "#F1F6FF" : "#152238",
    muted: dark ? "#91A1B8" : "#65748B",
    border: dark ? "#233149" : "#DFE7F1",
    accent: "#00BFFF",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: colors.background,
        color: colors.text,
        transition: "background 0.25s, color 0.25s",
      }}
    >
      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; }
        button { font: inherit; cursor: pointer; }
        a { text-decoration: none; color: inherit; }
        .cognix-card {
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .cognix-card:hover {
          transform: translateY(-4px);
          border-color: #00BFFF !important;
          box-shadow: 0 8px 30px rgba(0,191,255,.09);
        }
        .cognix-button:hover {
          box-shadow: 0 0 22px rgba(0,191,255,.3);
          transform: translateY(-1px);
        }
        .cognix-button { transition: .2s ease; }
        @media(max-width:640px) {
          .desktop-nav { display: none !important; }
          .hero-title { font-size: 36px !important; }
          .main-content { padding-left: 20px !important; padding-right: 20px !important; }
          .intelligence-grid { grid-template-columns: 1fr !important; }
          .header-content { padding-left: 18px !important; padding-right: 18px !important; }
        }
      `}</style>

      {/* Navigation */}
      <header
        style={{
          borderBottom: `1px solid ${colors.border}`,
          background: dark ? "rgba(8,13,24,.94)" : "rgba(255,255,255,.94)",
          position: "sticky",
          top: 0,
          zIndex: 10,
          backdropFilter: "blur(16px)",
        }}
      >
        <div
          className="header-content"
          style={{
            maxWidth: 1200,
            margin: "auto",
            padding: "15px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: colors.accent, display: "flex" }}>
              <BrainLogo />
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-1px" }}>
              COGNIX <span style={{ color: colors.accent }}>AI</span>
            </span>
          </a>

          <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28, color: colors.muted, fontSize: 13 }}>
            <a href="#intelligence">Intelligence</a>
            <a href="#about">About</a>
            <a href="#explore">Explore</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => setTheme(dark ? "light" : "dark")}
              aria-label="Switch colour theme"
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              style={{
                background: colors.surfaceAlt,
                color: colors.accent,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                padding: "10px 13px",
                fontSize: 18,
              }}
            >
              {dark ? "☀" : "☾"}
            </button>
            <a
              href="#explore"
              className="cognix-button"
              style={{
                background: colors.accent,
                color: "#06111E",
                padding: "11px 17px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        className="main-content"
        style={{
          maxWidth: 1200,
          margin: "auto",
          padding: "85px 28px 65px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 15px",
            border: `1px solid ${dark ? "#174B68" : "#B5E9FA"}`,
            borderRadius: 30,
            color: colors.accent,
            background: dark ? "rgba(0,191,255,.07)" : "#E8F8FF",
            fontSize: 12,
            fontWeight: 600,
            marginBottom: 27,
          }}
        >
          <span>✦</span> THE FUTURE OF UNIFIED INTELLIGENCE
        </div>

        <h1
          className="hero-title"
          style={{
            fontSize: 30,
            lineHeight: 1.22,
            letterSpacing: "-2px",
            fontWeight: 750,
            margin: "0 auto 17px",
          }}
        >
          One Platform. <span style={{color: colors.accent}}>Multiple Intelligences.</span>
        </h1>

        <p
          style={{
            color: colors.muted,
            fontSize: 15,
            lineHeight: 1.8,
            maxWidth: 570,
            margin: "0 auto 31px",
          }}
        >
          Discover a new way to think, learn, research and create.
          Multiple specialist intelligences, working together in one platform.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 13,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#explore"
            className="cognix-button"
            style={{
              background: colors.accent,
              color: "#06111E",
              padding: "14px 24px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            Explore COGNIX AI →
          </a>
          <a
            href="#intelligence"
            style={{
              border: `1px solid ${colors.border}`,
              color: colors.text,
              padding: "14px 24px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Discover Intelligence
          </a>
        </div>

        {/* Assistant preview */}
        <div
          id="explore"
          style={{
            maxWidth: 720,
            margin: "58px auto 0",
            padding: 22,
            textAlign: "left",
            borderRadius: 18,
            border: `1px solid ${dark ? "#25415A" : "#D5E6F2"}`,
            background: colors.surface,
            boxShadow: dark ? "0 0 45px rgba(0,191,255,.07)" : "0 12px 40px rgba(30,70,120,.07)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 18 }}>
            <div style={{ color: colors.accent, display: "flex" }}>
              <BrainLogo />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>COGNIX AI Assistant</div>
              <div style={{ fontSize: 11, color: colors.muted, marginTop: 4 }}>Your unified intelligence interface</div>
            </div>
            <span style={{ marginLeft: "auto", color: "#26C98A", fontSize: 11 }}>● Online interface</span>
          </div>

          <div
            style={{
              background: colors.surfaceAlt,
              border: `1px solid ${colors.border}`,
              padding: "17px",
              borderRadius: 12,
              color: colors.muted,
              fontSize: 13,
            }}
          >
            Hello! I&apos;m COGNIX AI. What would you like to explore today?
          </div>

          <div
            style={{
              marginTop: 14,
              display: "flex",
              gap: 10,
              alignItems: "center",
              border: `1px solid ${colors.border}`,
              borderRadius: 12,
              padding: "8px 10px 8px 15px",
            }}
          >
            <span style={{ color: colors.muted, fontSize: 13, flex: 1 }}>
              AI conversation will be available soon...
            </span>
            <span
              style={{
                background: colors.accent,
                color: "#06111E",
                borderRadius: 9,
                padding: "9px 13px",
                fontWeight: 700,
              }}
            >
              ↑
            </span>
          </div>
          <p style={{ color: colors.muted, fontSize: 10, margin: "11px 2px 0" }}>
            AI services will be connected during the intelligence development stage.
          </p>
        </div>
      </section>

      {/* Intelligence */}
      <section
        id="intelligence"
        className="main-content"
        style={{
          maxWidth: 1200,
          margin: "auto",
          padding: "35px 28px 85px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 35 }}>
          <div style={{ color: colors.accent, fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>
            SPECIALIST INTELLIGENCE
          </div>
          <h2 style={{ fontSize: 27, letterSpacing: "-.7px", margin: "12px 0 10px" }}>
            Explore Multiple Intelligences
          </h2>
          <p style={{ color: colors.muted, fontSize: 13, lineHeight: 1.7 }}>
            Dedicated capabilities designed to help you accomplish more.
          </p>
        </div>

        <div
          className="intelligence-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 17,
          }}
        >
          {intelligence.map((item) => (
            <div
              className="cognix-card"
              key={item.name}
              style={{
                padding: 23,
                background: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 15,
              }}
            >
              <div
                style={{
                  width: 43,
                  height: 43,
                  borderRadius: 12,
                  display: "grid",
                  placeItems: "center",
                  color: colors.accent,
                  background: dark ? "rgba(0,191,255,.10)" : "#E8F8FF",
                  fontSize: 24,
                  marginBottom: 18,
                }}
              >
                {item.icon}
              </div>
              <h3 style={{ fontSize: 15, margin: "0 0 9px", fontWeight: 700 }}>
                {item.name}
              </h3>
              <p style={{ color: colors.muted, fontSize: 12, lineHeight: 1.8, margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="main-content"
        style={{
          borderTop: `1px solid ${colors.border}`,
          padding: "35px 28px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 21, marginBottom: 10 }}>Build today&apos;s capabilities.</h2>
        <p style={{ color: colors.accent, fontSize: 14, fontWeight: 600 }}>
          Without limiting tomorrow&apos;s possibilities.
        </p>
        <p style={{ color: colors.muted, fontSize: 11, marginTop: 35 }}>
          © 2026 COGNIX AI. An evolving intelligence ecosystem.
        </p>
      </section>
    </main>
  );
}
