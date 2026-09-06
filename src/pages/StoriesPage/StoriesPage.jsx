
import React from "react";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import "./StoriesPage.css";

// =========================
// Own Story Images
// =========================

// Wedding
import weddingImage from "../../assets/wed.jpg";

// Reception
import receptionImage from "../../assets/rec.jpg";

// =========================
// Couple Images
// =========================

import couple1 from "../../assets/stories/couple1.jpg";
import couple2 from "../../assets/stories/couple2.jpg";
import couple3 from "../../assets/stories/couple3.jpg";
import couple4 from "../../assets/stories/couple4.jpg";
import couple5 from "../../assets/stories/couple5.jpg";
import couple6 from "../../assets/stories/couple6.jpg";
import couple7 from "../../assets/stories/couple7.jpg";
import couple8 from "../../assets/stories/couple8.jpg";
import couple9 from "../../assets/stories/couple9.jpg";
import couple10 from "../../assets/stories/couple10.jpg";
import couple11 from "../../assets/stories/couple11.jpg";

// Maternity
import maternityImage from "../../assets/mat.jpg";

// Candid
import candidImage from "../../assets/cand.jpg";

// Family
import familyImage from "../../assets/fam.jpg";

// Birthday
import birthdayImage from "../../assets/birth.jpg";

// =========================
// Stories Data
// =========================

export const STORIES = [
  // =========================
  // Wedding
  // =========================

  {
    id: "wedding",
    title: "Wedding Photography",
    tags: "Wedding / Photography / Coimbatore",
    image: weddingImage,

    gallery: [
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
      weddingImage,
    ],
  },

  // =========================
  // Reception
  // =========================

  {
    id: "reception",
    title: "Reception Photography",
    tags: "Reception / Photography / Candid",
    image: receptionImage,

    gallery: [
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
      receptionImage,
    ],
  },

  // =========================
  // Couple
  // =========================

  {
    id: "couple",
    title: "Couple Shoot",
    tags: "Couple / Romantic / Fine Art",

    // First image shown on Stories card
    image: couple1,

    // Couple detail page gallery
    gallery: [
      couple1,
      couple2,
      couple3,
      couple4,
      couple5,
      couple6,
      couple7,
      couple8,
      couple9,
      couple10,
      couple11,
    ],
  },

  // =========================
  // Maternity
  // =========================

  {
    id: "maternity",
    title: "Maternity Photography",
    tags: "Maternity / Portrait / Fine Art",
    image: maternityImage,

    gallery: [
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
      maternityImage,
    ],
  },

  // =========================
  // Candid
  // =========================

  {
    id: "candid",
    title: "Coimbatore Best Candid Photography",
    tags: "Candid / Natural / Wedding",
    image: candidImage,

    gallery: [
      candidImage,
      candidImage,
      candidImage,
      candidImage,
      candidImage,
      candidImage,
      candidImage,
      candidImage,
      candidImage,
    ],
  },

  // =========================
  // Family
  // =========================

  {
    id: "family",
    title: "Family Photoshoot",
    tags: "Family / Portrait / Lifestyle",
    image: familyImage,

    gallery: [
      familyImage,
      familyImage,
      familyImage,
      familyImage,
      familyImage,
      familyImage,
      familyImage,
      familyImage,
      familyImage,
    ],
  },

  // =========================
  // Birthday
  // =========================

  {
    id: "birthday",
    title: "Birthday Photoshoot",
    tags: "Birthday / Celebration / Candid",
    image: birthdayImage,

    gallery: [
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
      birthdayImage,
    ],
  },
];

// =========================
// Stories Page
// =========================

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
              onClick={() => {
                if (openStory) {
                  openStory(story.id);
                }
              }}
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

