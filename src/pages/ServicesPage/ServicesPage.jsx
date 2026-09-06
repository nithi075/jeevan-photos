
import React from "react";
import Btn from "../../components/Btn/Btn";
import { GREEN } from "../../data/theme";
import { ONEIRO_STEPS } from "../../data/content";
import "./ServicesPage.css";

// =========================
// Scroll Animation Hook
// =========================

import useScrollReveal from "../../hooks/useScrollReveal";

// =========================
// Own Service Images
// =========================

import servicesHero from "../../assets/services/services-hero.jpg";

import weddingImage from "../../assets/services/wedding.jpg";
import receptionImage from "../../assets/services/reception.jpg";
import coupleImage from "../../assets/services/couple.jpg";
import maternityImage from "../../assets/services/maternity.jpg";
import candidImage from "../../assets/services/candid.jpg";
import familyImage from "../../assets/services/family.jpg";

// =========================
// Service Data
// =========================

const SERVICES = [
  {
    title: "Wedding Photography",
    blurb:
      "Beautifully crafted wedding photography capturing every meaningful moment, emotion, and celebration throughout your special day.",
    description:
      "We capture genuine laughter, emotional moments, family connections, traditional ceremonies, and beautiful details throughout your wedding day.",
    image: weddingImage,
  },

  {
    title: "Reception Photography",
    blurb:
      "Elegant reception photography focused on celebrations, emotions, family moments, and unforgettable portraits.",
    description:
      "From the couple's grand entrance to family portraits, stage moments, candid interactions, and celebrations, every reception memory is documented beautifully.",
    image: receptionImage,
  },

  {
    title: "Couple Shoots",
    blurb:
      "Relaxed and romantic couple sessions styled around your unique story, personality, and connection.",
    description:
      "Natural expressions, beautiful locations, creative compositions, and guided poses come together to create timeless couple portraits.",
    image: coupleImage,
  },

  {
    title: "Maternity Photography",
    blurb:
      "Elegant maternity portraits celebrating the beauty, emotion, and precious moments of your journey into parenthood.",
    description:
      "A relaxed maternity experience designed to capture the beauty of pregnancy through elegant styling, soft light, natural expressions, and fine-art portraits.",
    image: maternityImage,
  },

  {
    title: "Candid Photography",
    blurb:
      "Coimbatore's best candid photography — genuine moments captured naturally without forced poses.",
    description:
      "We focus on real emotions, spontaneous laughter, meaningful glances, family interactions, and all those little moments that make your celebration special.",
    image: candidImage,
  },

  {
    title: "Family Photoshoot",
    blurb:
      "Natural and timeless family portraits that beautifully capture the love and connection between your loved ones.",
    description:
      "From intimate family portraits to larger family gatherings, every session is guided naturally to create comfortable and authentic photographs.",
    image: familyImage,
  },
];

export default function ServicesPage({ setPage }) {

  // Scroll animation activate
  useScrollReveal();

  return (
    <main className="services">

      {/* =========================
          Services Hero
      ========================= */}

      <section className="services__hero">

        <img
          src={servicesHero}
          alt="Jeevan Fine Art Photography Services"
          className="services__hero-image"
        />

        <div className="services__hero-overlay" />

        <div className="services__hero-content">

          <h1>
            Photography Services
            <br />
            in Coimbatore
          </h1>

          <p>
            Wedding photography, reception photography, couple shoots,
            maternity portraits, candid photography, and family
            photoshoots — captured with a fine-art touch.
          </p>

        </div>

      </section>


      {/* =========================
          Services List
      ========================= */}

      <section className="services__list">

        {SERVICES.map((service, i) => (

          <article
            key={service.title}
            className={`services__block ${
              i % 2 === 0
                ? "services__block--green"
                : "services__block--cream"
            }`}
          >

            <div className="services__block-inner">

              {/* Text */}

              <div
                className="services__block-text scroll-reveal-left"
              >

                <h2>
                  {service.title}
                </h2>

                <p className="services__block-blurb">
                  {service.blurb}
                </p>

                <Btn
                  onClick={() => setPage("contact")}
                  style={
                    i % 2 === 0
                      ? {}
                      : {
                          background: GREEN,
                          color: "#fff",
                        }
                  }
                >
                  View Portfolio
                </Btn>

              </div>


              {/* Image */}

              <img
                src={service.image}
                alt={service.title}
                className="services__block-image scroll-reveal-image"
              />


              {/* Description */}

              <p className="services__block-description scroll-reveal">
                {service.description}
              </p>

            </div>

          </article>

        ))}

      </section>


      {/* =========================
          ONEIRO Experience
      ========================= */}

      <section className="services__oneiro">

        <div className="services__oneiro-inner">

          <h2 className="services__oneiro-heading scroll-reveal-left">
            The ONEIRO Experience
          </h2>

          <div className="services__steps">

            {ONEIRO_STEPS.map(([title, desc], i) => (

              <div
                key={title}
                className={`services__step scroll-reveal-right reveal-delay-${Math.min(
                  i + 1,
                  4
                )}`}
              >

                <div className="services__step-title">
                  {title}
                </div>

                <div className="services__step-desc">
                  {desc}
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================
          Booking CTA
      ========================= */}

      <section className="services__book scroll-reveal">

        <h2 className="services__book-heading">
          Book Your Photography Session
          <br />
          in Coimbatore
        </h2>

        <p className="services__book-text">
          Have questions about packages, rates, availability, or
          custom photography requirements? Reach out at
          +91 99444 63204 to plan your session.
        </p>

        <Btn onClick={() => setPage("contact")}>
          Get in Touch
        </Btn>

      </section>


      {/* =========================
          Bottom Gallery
      ========================= */}

      <section className="services__gallery">

        <img
          src={candidImage}
          alt="Candid Photography"
          className="scroll-reveal-image"
        />

        <img
          src={weddingImage}
          alt="Wedding Photography"
          className="scroll-reveal-image reveal-delay-2"
        />

        <img
          src={coupleImage}
          alt="Couple Photography"
          className="scroll-reveal-image reveal-delay-3"
        />

      </section>

    </main>
  );
}

