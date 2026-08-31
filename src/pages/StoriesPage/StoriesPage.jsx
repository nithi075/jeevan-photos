
import React from "react";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import "./StoriesPage.css";

// =========================
// Own Story Images
// =========================

import weddingImage from "../../assets/wed.jpg";
import receptionImage from "../../assets/rec.jpg";
import coupleImage from "../../assets/coup.jpg";
import maternityImage from "../../assets/mat.jpg";
import candidImage from "../../assets/cand.jpg";
import familyImage from "../../assets/fam.jpg";
import birthdayImage from "../../assets/birth.jpg";


// =========================
// Stories Data
// =========================

const STORIES = [
  {
    id: "wedding",
    title: "Wedding Photography",
    tags: "Wedding / Photography / Coimbatore",
    image: weddingImage,
  },

  {
    id: "reception",
    title: "Reception Photography",
    tags: "Reception / Photography / Candid",
    image: receptionImage,
  },

  {
    id: "couple",
    title: "Couple Shoot",
    tags: "Couple / Romantic / Fine Art",
    image: coupleImage,
  },

  {
    id: "maternity",
    title: "Maternity Photography",
    tags: "Maternity / Portrait / Fine Art",
    image: maternityImage,
  },

  {
    id: "candid",
    title: "Coimbatore Best Candid Photography",
    tags: "Candid / Natural / Wedding",
    image: candidImage,
  },

  {
    id: "family",
    title: "Family Photoshoot",
    tags: "Family / Portrait / Lifestyle",
    image: familyImage,
  },

  {
    id: "birthday",
    title: "Birthday Photoshoot",
    tags: "Birthday / Celebration / Candid",
    image: birthdayImage,
  },
];


export default function StoriesPage({ setPage, openStory }) {
  return (
    <div>

      {/* =========================
          Stories Hero
      ========================= */}

      <Hero
        title="Photography Stories"
        subtitle="Wedding photography, reception photography, couple shoots, maternity photography, candid moments, family portraits, and birthday celebrations captured beautifully across Coimbatore and beyond."
        height={420}
      />


      {/* =========================
          Banner
      ========================= */}

      <div className="stories__banner">

        <h2 className="stories__banner-heading">
          Every Story Deserves to Be Remembered
        </h2>

        <p className="stories__banner-text">
          From beautiful wedding celebrations and elegant receptions
          to romantic couple sessions, maternity portraits, family
          photoshoots, birthdays, and genuine candid moments —
          every session is created to preserve emotions that last
          for a lifetime.
        </p>

      </div>


      {/* =========================
          Stories Grid
      ========================= */}

      <div className="stories__grid-wrap">

        <div className="stories__grid">

          {STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              className="stories__card"
              onClick={() =>
                openStory ? openStory(story.id) : null
              }
            >

              {/* =========================
                  Story Image
              ========================= */}

              <div className="stories__image-wrap">
                <img
                  src={story.image}
                  alt={story.title}
                  className="stories__image"
                />
              </div>


              {/* =========================
                  Story Title
              ========================= */}

              <h4 className="stories__title">
                {story.title}
              </h4>


              {/* =========================
                  Story Tags
              ========================= */}

              <div className="stories__tags">
                {story.tags}
              </div>

            </button>
          ))}

        </div>

      </div>


      {/* =========================
          CTA
      ========================= */}

      <div className="stories__cta">

        <div>

          <h3 className="stories__cta-heading">
            Have a Story You Want Captured?
          </h3>

          <p className="stories__cta-text">
            Available for weddings, receptions, couple shoots,
            maternity sessions, family portraits, birthday
            celebrations, and candid photography in Coimbatore
            and across Tamil Nadu.
          </p>

        </div>

        <Btn onClick={() => setPage("contact")}>
          Inquire About a Shoot
        </Btn>

      </div>

    </div>
  );
}

