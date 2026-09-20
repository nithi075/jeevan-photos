import React from "react";
import { motion } from "framer-motion";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import "./StoriesPage.css";

/* =========================================================
   WEDDING IMAGES
========================================================= */

import wed1 from "../../assets/stories/wed1.jpg";
import wed2 from "../../assets/stories/wed2.jpg";
import wed3 from "../../assets/stories/wed3.jpg";
import wed4 from "../../assets/stories/wed4.jpg";
import wed5 from "../../assets/stories/wed5.jpg";
import wed6 from "../../assets/stories/wed6.jpg";
import wed7 from "../../assets/stories/wed7.jpg";
import wed8 from "../../assets/stories/wed8.jpg";
import wed9 from "../../assets/stories/wed9.jpg";
import wed10 from "../../assets/stories/wed10.jpg";
import wed11 from "../../assets/stories/wed11.jpg";


/* =========================================================
   RECEPTION
========================================================= */

import receptionImage from "../../assets/rec.jpg";


/* =========================================================
   COUPLE IMAGES
========================================================= */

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


/* =========================================================
   MATERNITY IMAGES
========================================================= */

import mat1 from "../../assets/stories/mat1.jpg";
import mat2 from "../../assets/stories/mat2.jpg";
import mat3 from "../../assets/stories/mat3.jpg";
import mat4 from "../../assets/stories/mat4.jpg";
import mat5 from "../../assets/stories/mat5.jpg";
import mat6 from "../../assets/stories/mat6.jpg";
import mat7 from "../../assets/stories/mat7.jpg";
import mat8 from "../../assets/stories/mat8.jpg";
import mat9 from "../../assets/stories/mat9.jpg";
import mat10 from "../../assets/stories/mat10.jpg";
import mat11 from "../../assets/stories/mat11.jpg";


/* =========================================================
   CANDID
========================================================= */

import candidImage from "../../assets/cand.jpg";


/* =========================================================
   FAMILY IMAGES
========================================================= */

import fam1 from "../../assets/stories/fam1.jpg";
import fam2 from "../../assets/stories/fam2.jpg";
import fam3 from "../../assets/stories/fam3.jpg";
import fam4 from "../../assets/stories/fam4.jpg";
import fam5 from "../../assets/stories/fam5.jpg";
import fam6 from "../../assets/stories/fam6.jpg";
import fam7 from "../../assets/stories/fam7.jpg";
import fam8 from "../../assets/stories/fam8.jpg";
import fam9 from "../../assets/stories/fam9.jpg";
import fam10 from "../../assets/stories/fam10.jpg";
import fam11 from "../../assets/stories/fam11.jpg";


/* =========================================================
   BIRTHDAY
========================================================= */

import birthdayImage from "../../assets/birth.jpg";


/* =========================================================
   STORIES DATA
========================================================= */

export const STORIES = [
  {
    id: "wedding",

    title: "Wedding Photography",

    tags: "Wedding / Photography / Coimbatore",

    image: wed1,

    gallery: [
      wed1,
      wed2,
      wed3,
      wed4,
      wed5,
      wed6,
      wed7,
      wed8,
      wed9,
      wed10,
      wed11,
    ],
  },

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

  {
    id: "couple",

    title: "Couple Shoot",

    tags: "Couple / Romantic / Fine Art",

    image: couple1,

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

  {
    id: "maternity",

    title: "Maternity Photography",

    tags: "Maternity / Portrait / Fine Art",

    image: mat1,

    gallery: [
      mat1,
      mat2,
      mat3,
      mat4,
      mat5,
      mat6,
      mat7,
      mat8,
      mat9,
      mat10,
      mat11,
    ],
  },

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

  {
    id: "family",

    title: "Family Photoshoot",

    tags: "Family / Portrait / Lifestyle",

    image: fam1,

    gallery: [
      fam1,
      fam2,
      fam3,
      fam4,
      fam5,
      fam6,
      fam7,
      fam8,
      fam9,
      fam10,
      fam11,
    ],
  },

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


/* =========================================================
   VIEWPORT
========================================================= */

const viewport = {
  once: true,
  amount: 0.18,
};


/* =========================================================
   HERO ANIMATION
========================================================= */

const heroImageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.12,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


/* =========================================================
   BANNER ANIMATION
========================================================= */

const bannerHeadingReveal = {
  hidden: {
    opacity: 0,
    x: -80,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const bannerTextReveal = {
  hidden: {
    opacity: 0,
    x: 70,
    y: 25,
  },

  visible: {
    opacity: 1,
    x: 0,
    y: 0,

    transition: {
      duration: 0.8,
      delay: 0.15,
    },
  },
};


/* =========================================================
   STORY CARD ANIMATION
========================================================= */

const cardVariants = {
  hidden: (i) => {

    const directions = [
      { x: -70, y: 30, rotate: -2 },
      { x: 0, y: 70, rotate: 2 },
      { x: 70, y: 30, rotate: 2 },
      { x: -60, y: 60, rotate: -2 },
      { x: 60, y: 60, rotate: 2 },
      { x: 0, y: 80, rotate: -2 },
      { x: -70, y: 40, rotate: 2 },
    ];

    return {
      opacity: 0,

      ...directions[
        i % directions.length
      ],

      scale: 0.9,
    };
  },

  visible: (i) => ({

    opacity: 1,

    x: 0,

    y: 0,

    rotate: 0,

    scale: 1,

    transition: {
      duration: 0.8,

      delay:
        (i % 3) * 0.12,

      ease:
        [0.22, 1, 0.36, 1],
    },

  }),
};


/* =========================================================
   CTA
========================================================= */

const ctaReveal = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.94,
  },

  visible: {
    opacity: 1,

    y: 0,

    scale: 1,

    transition: {
      duration: 0.9,

      ease:
        [0.22, 1, 0.36, 1],
    },
  },
};


/* =========================================================
   STORIES PAGE
========================================================= */

export default function StoriesPage({
  setPage,
  openStory,
}) {

  return (

    <div className="stories">


      {/* =================================================
          HERO
      ================================================= */}

      <section className="stories__hero-motion">

        <motion.div
          variants={heroImageReveal}
          initial="hidden"
          animate="visible"
        >

          <Hero
            title="Photography Stories"

            subtitle="
              Wedding photography, reception photography,
              couple shoots, maternity photography, candid
              moments, family portraits, and birthday
              celebrations captured beautifully across
              Coimbatore and beyond.
            "

            height={420}
          />

        </motion.div>

      </section>


      {/* =================================================
          BANNER
      ================================================= */}

      <motion.div
        className="stories__banner"

        initial="hidden"

        whileInView="visible"

        viewport={viewport}
      >

        <motion.h2
          className="stories__banner-heading"

          variants={bannerHeadingReveal}
        >
          Every Story Deserves to Be Remembered
        </motion.h2>


        <motion.p
          className="stories__banner-text"

          variants={bannerTextReveal}
        >
          From beautiful wedding celebrations and elegant
          receptions to romantic couple sessions, maternity
          portraits, family photoshoots, birthdays, and genuine
          candid moments — every session is created to preserve
          emotions that last for a lifetime.
        </motion.p>

      </motion.div>


      {/* =================================================
          STORIES GRID
      ================================================= */}

      <div className="stories__grid-wrap">

        <div className="stories__grid">

          {STORIES.map((story, i) => (

            <motion.button
              key={story.id}

              type="button"

              className="stories__card"

              custom={i}

              variants={cardVariants}

              initial="hidden"

              whileInView="visible"

              viewport={viewport}

              onClick={() => {

                if (openStory) {
                  openStory(story.id);
                }

              }}

              whileHover={{
                y: -10,
                scale: 1.025,
              }}

              whileTap={{
                scale: 0.97,
              }}

              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
              }}
            >


              {/* =================================================
                  IMAGE
              ================================================= */}

              <div className="stories__image-wrap">


                <motion.img
                  src={story.image}

                  alt={story.title}

                  className="stories__image"

                  initial={{
                    scale: 1.1,
                  }}

                  whileInView={{
                    scale: 1,
                  }}

                  viewport={viewport}

                  transition={{
                    duration: 0.7,

                    ease:
                      [0.22, 1, 0.36, 1],
                  }}
                />


                {/* =================================================
                    PURE CSS HOVER OVERLAY

                    IMPORTANT:
                    This is intentionally a normal div.
                    No Framer Motion opacity is used here.
                ================================================= */}

                <div className="stories__image-overlay">

                  <div className="stories__overlay-content">

                    <span className="stories__overlay-label">
                      VIEW STORY
                    </span>


                    <span className="stories__overlay-arrow">
                      →
                    </span>

                  </div>

                </div>


              </div>


              {/* =================================================
                  TITLE
              ================================================= */}

              <motion.h4
                className="stories__title"

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={viewport}

                transition={{
                  duration: 0.55,
                  delay: 0.15,
                }}
              >
                {story.title}
              </motion.h4>


              {/* =================================================
                  TAGS
              ================================================= */}

              <motion.div
                className="stories__tags"

                initial={{
                  opacity: 0,

                  x:
                    i % 2 === 0
                      ? -20
                      : 20,
                }}

                whileInView={{
                  opacity: 1,
                  x: 0,
                }}

                viewport={viewport}

                transition={{
                  duration: 0.5,
                  delay: 0.25,
                }}
              >
                {story.tags}
              </motion.div>

            </motion.button>

          ))}

        </div>

      </div>


      {/* =================================================
          CTA
      ================================================= */}

      <motion.div
        className="stories__cta"

        variants={ctaReveal}

        initial="hidden"

        whileInView="visible"

        viewport={viewport}
      >


        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          viewport={viewport}

          transition={{
            duration: 0.8,
          }}
        >

          <motion.h3
            className="stories__cta-heading"

            initial={{
              opacity: 0,
              y: 25,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={viewport}

            transition={{
              duration: 0.65,
            }}
          >
            Have a Story You Want Captured?
          </motion.h3>


          <motion.p
            className="stories__cta-text"

            initial={{
              opacity: 0,
              y: 25,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={viewport}

            transition={{
              duration: 0.65,
              delay: 0.15,
            }}
          >
            Available for weddings, receptions, couple shoots,
            maternity sessions, family portraits, birthday
            celebrations, and candid photography in Coimbatore
            and across Tamil Nadu.
          </motion.p>

        </motion.div>


        {/* =================================================
            CTA BUTTON
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: 60,
            scale: 0.9,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}

          viewport={viewport}

          transition={{
            duration: 0.75,
            delay: 0.2,
          }}

          whileHover={{
            scale: 1.06,
            y: -5,
          }}

          whileTap={{
            scale: 0.95,
          }}
        >

          <Btn onClick={() => setPage("contact")}>
            Inquire About a Shoot
          </Btn>

        </motion.div>

      </motion.div>

    </div>
  );
}