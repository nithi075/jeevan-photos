
import React from "react";
import Hero from "../../components/Hero/Hero";
import { ABOUT_GRID } from "../../data/content";
import "./AboutPage.css";

import aboutCamera from "../../assets/about-camera.jpg";

export default function AboutPage() {
  return (
    <div>

      {/* =========================
          About Hero
      ========================= */}
      <Hero
        eyebrow=""
        title="About Jeevan Fine Art Photography"
        subtitle="Wedding, family, maternity, couple & fine-art photography based in Coimbatore, India."
        height={480}
      />


      {/* =========================
          About Intro
      ========================= */}
      <div className="about__intro">

        <div className="about__intro-text">

          <p>
            A photograph is never accidental — it's a deliberate
            harmony of directional light, spatial composition, and
            genuine human presence.
          </p>

          <p style={{ marginTop: 14 }}>
            Photography here is less about documenting an event and
            more about capturing emotion, connection, and quiet joy.
            Based in Coimbatore, sessions span wedding photography,
            family portraits, maternity sessions, couple shoots,
            and fine-art pre-wedding stories.
          </p>

        </div>


        {/* Own Image */}
        <img
          src={aboutCamera}
          alt="Jeevan Fine Art Photography"
          className="about__intro-image"
        />

      </div>


      {/* =========================
          Artistic Vision
      ========================= */}
      <div className="about__vision">

        <h2 className="about__vision-heading">
          Artistic Vision & Background
        </h2>

        <div className="about__vision-grid">

          <div>
            <h3 className="about__vision-title">
              The Intersection of Art & Precision
            </h3>

            <p className="about__vision-desc">
              A background spanning visual media, photography,
              cinematography, and digital craft brings a structured
              eye to composition, light control, and detail —
              chasing timeless, painterly imagery over passing
              trends.
            </p>
          </div>


          <div>
            <h3 className="about__vision-title">
              The Guided Experience
            </h3>

            <p className="about__vision-desc">
              Most couples and families feel unsure in front of a
              lens. Subtle directional lighting, natural styling,
              and easy conversation guide every client, step by
              step, through poses and expressions.
            </p>
          </div>

        </div>

      </div>


      {/* =========================
          About Grid
      ========================= */}
      <div className="about__grid">

        {ABOUT_GRID.map(([t, d]) => (
          <div key={t}>

            <h4 className="about__grid-title">
              {t}
            </h4>

            <p className="about__grid-desc">
              {d}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

