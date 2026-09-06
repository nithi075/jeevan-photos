import React from "react";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import FAQ from "../../components/FAQ/FAQ";

import {
  CATEGORIES,
  SERVICE_HOME_CARDS,
} from "../../data/content";

import "./HomePage.css";

import aboutImage from "../../assets/about.png";


// ==================================================
// STORY ID MAPPING
// ==================================================

const STORY_MAP = {
  "Wedding Photography": "wedding",
  "Reception Photography": "reception",

  "Couple Shoots": "couple",
  "Couple Shoot": "couple",

  "Maternity Photography": "maternity",

  "Candid Photography": "candid",
  "Coimbatore Best Candid Photography": "candid",

  "Family Photography": "family",
  "Family Photoshoot": "family",

  "Birthday Photography": "birthday",
  "Birthday Photoshoot": "birthday",

  "Pre-Wedding Shoots": "couple",
};


// ==================================================
// HOME PAGE
// ==================================================

export default function HomePage({
  setPage,
  openStory,
}) {


  // ==================================================
  // SERVICE PORTFOLIO
  // → EXACT STORY DETAIL
  // ==================================================

  const handlePortfolioClick = (title) => {

    const storyId = STORY_MAP[title];

    if (storyId && openStory) {

      openStory(storyId);

    } else {

      setPage("stories");

    }

  };


  // ==================================================
  // CATEGORY IMAGE
  // → STORIES PAGE
  // ==================================================

  const handleCategoryClick = () => {

    setPage("stories");

  };


  return (
    <div className="home">


      {/* ==================================================
          HERO SLIDER
      ================================================== */}

      <Hero
        height={620}
      />


      {/* ==================================================
          HERO CONTENT
      ================================================== */}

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


        {/* =========================
            BOOK NOW
        ========================= */}

        <Btn
          onClick={() => setPage("contact")}
          style={{
            background: "#fff",
            color: "#29564E",
            marginTop: 28,
          }}
        >
          Book Now: +91 99444 63204
        </Btn>

      </div>


      {/* ==================================================
          HOME CATEGORIES
          3 + 2 GRID
          CLICK → STORIES PAGE
      ================================================== */}

      <section className="home__categories">

        <div className="home__categories-grid">

          {CATEGORIES.map((category) => (

            <button
              key={category.title}
              type="button"
              className="home__category"
              onClick={handleCategoryClick}
              aria-label={`View ${category.title} stories`}
            >

              {/* =========================
                  CATEGORY IMAGE
              ========================= */}

              <img
                src={category.image}
                alt={category.title}
                className="home__category-image"
              />


              {/* =========================
                  CATEGORY TITLE
              ========================= */}

              <span className="home__category-title">
                {category.title}
              </span>

            </button>

          ))}

        </div>

      </section>


      {/* ==================================================
          ABOUT / INTRO
      ================================================== */}

      <section className="home__intro">


        {/* =========================
            ABOUT TEXT
        ========================= */}

        <div>

          <h2 className="home__intro-heading">
            Capturing Love, Beautifully
          </h2>


          <p className="home__intro-text">

            A wedding is a once-in-a-lifetime story — every
            glance, laugh, and quiet moment deserves to be
            remembered. Based in Coimbatore,{" "}

            <strong>
              Jeevan Fine Art Photography
            </strong>{" "}

            offers wedding photography, family photography,
            maternity sessions, and couple shoots that feel
            natural, never staged.

          </p>


          <p className="home__intro-text home__intro-text--spaced">

            From engagement sessions to the big day, maternity
            memories, family portraits, and beyond, every frame
            is crafted with intention to reflect your story,
            styled with a fine-art sensibility.

          </p>


          {/* =========================
              READ MORE
          ========================= */}

          <Btn
            style={{
              background: "#29564E",
              color: "#fff",
              marginTop: 20,
            }}
            onClick={() => setPage("about")}
          >
            Read More
          </Btn>

        </div>


        {/* =========================
            ABOUT IMAGE
        ========================= */}

        <img
          src={aboutImage}
          alt="Jeevan Fine Art Photography"
          className="home__intro-image"
        />

      </section>


      {/* ==================================================
          SERVICES
      ================================================== */}

      <section className="home__services">


        <h2 className="home__services-heading">

          Wedding, Family & Fine Art Photography
          in Coimbatore

        </h2>


        <div className="home__services-grid">


          {SERVICE_HOME_CARDS.map((service) => (

            <div
              key={service.t}
              className="home__service-card"
            >


              {/* =========================
                  SERVICE TITLE
              ========================= */}

              <h3 className="home__services-title">

                {service.t}

              </h3>


              {/* =========================
                  SERVICE DESCRIPTION
              ========================= */}

              <p className="home__services-desc">

                {service.d}

              </p>


              {/* =========================
                  VIEW PORTFOLIO
                  → STORY DETAIL
              ========================= */}

              <Btn
                style={{
                  marginTop: 16,
                }}
                onClick={() =>
                  handlePortfolioClick(service.t)
                }
              >
                View Portfolio
              </Btn>


            </div>

          ))}


        </div>

      </section>


      {/* ==================================================
          FAQ
      ================================================== */}

      <FAQ />


    </div>
  );
}