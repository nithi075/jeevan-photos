
import React from "react";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import FAQ from "../../components/FAQ/FAQ";
import { CATEGORIES, SERVICE_HOME_CARDS } from "../../data/content";
import "./HomePage.css";

import aboutImage from "../../assets/about.png";

export default function HomePage({ setPage }) {
  return (
    <div>

      {/* =========================
          Hero Slider
      ========================= */}
      <Hero height={620} />


      {/* =========================
          Hero Content
      ========================= */}
      <div className="home__hero-content">

        <h1 className="home__hero-title">
          Fine Art & Wedding
          <br />
          Photography
          <br />
          in Coimbatore
        </h1>

        <p className="home__hero-subtitle">
          Wedding photography, couple shoots, maternity, and
          family photography — capturing genuine moments with
          a fine-art touch.
        </p>

        <Btn
          onClick={() => setPage("contact")}
          style={{
            background: "#fff",
            color: "#4d5b3e",
            marginTop: 28,
          }}
        >
          Book Now: +91 99444 63204
        </Btn>

      </div>


      {/* =========================
          Home Categories
      ========================= */}
      <div className="home__categories">

        <div className="home__categories-grid">

          {CATEGORIES.map((c) => (
            <figure
              key={c.title}
              className="home__category"
            >
              <img
                src={c.image}
                alt={c.title}
              />

              <figcaption>
                {c.title}
              </figcaption>
            </figure>
          ))}

        </div>

      </div>


      {/* =========================
          About / Intro
      ========================= */}
      <div className="home__intro">

        <div>

          <h2 className="home__intro-heading">
            Capturing Love, Beautifully
          </h2>

          <p className="home__intro-text">
            A wedding is a once-in-a-lifetime story — every
            glance, laugh, and quiet moment deserves to be
            remembered. Based in Coimbatore,{" "}
            <strong>Jeevan Fine Art Photography</strong> offers
            wedding photography, family photography,
            maternity sessions, and couple shoots that feel
            natural, never staged.
          </p>

          <p className="home__intro-text home__intro-text--spaced">
            From engagement sessions to the big day, maternity
            memories, family portraits, and beyond, every frame
            is crafted with intention to reflect your story,
            styled with a fine-art sensibility.
          </p>

          <Btn
            style={{
              background: "#4d5b3e",
              color: "#fff",
              marginTop: 20,
            }}
            onClick={() => setPage("about")}
          >
            Read More
          </Btn>

        </div>


        {/* About Image */}
        <img
          src={aboutImage}
          alt="Jeevan Fine Art Photography"
          className="home__intro-image"
        />

      </div>


      {/* =========================
          Services
      ========================= */}
      <div className="home__services">

        <h2 className="home__services-heading">
          Wedding, Family & Fine Art Photography
          in Coimbatore
        </h2>

        <div className="home__services-grid">

          {SERVICE_HOME_CARDS.map((s) => (
            <div key={s.t}>

              <h3 className="home__services-title">
                {s.t}
              </h3>

              <p className="home__services-desc">
                {s.d}
              </p>

              <Btn
                style={{ marginTop: 16 }}
                onClick={() => setPage("services")}
              >
                View Portfolio
              </Btn>

            </div>
          ))}

        </div>

      </div>


      {/* =========================
          FAQ
      ========================= */}
      <FAQ />

    </div>
  );
}

