import React from "react";
import { motion } from "framer-motion";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import "./StoriesPage.css";

/* =========================================================
   WEDDING IMAGES
========================================================= */

import wed1 from "../../assets/stories/wedding/wed1.jpg";
import wed2 from "../../assets/stories/wedding/wed2.jpg";
import wed3 from "../../assets/stories/wedding/wed3.jpg";
import wed4 from "../../assets/stories/wedding/wed4.jpg";
import wed5 from "../../assets/stories/wedding/wed5.jpg";
import wed6 from "../../assets/stories/wedding/wed6.jpg";
import wed7 from "../../assets/stories/wedding/wed7.jpg";
import wed8 from "../../assets/stories/wedding/wed8.jpg";
import wed9 from "../../assets/stories/wedding/wed9.jpg";
import wed10 from "../../assets/stories/wedding/wed10.jpg";
import wed11 from "../../assets/stories/wedding/wed11.jpg";
import wed12 from "../../assets/stories/wedding/wed12.jpg";
import wed13 from "../../assets/stories/wedding/wed13.jpg";
import wed14 from "../../assets/stories/wedding/wed14.jpg";
import wed15 from "../../assets/stories/wedding/wed15.jpg";
import wed16 from "../../assets/stories/wedding/wed16.jpg";
import wed17 from "../../assets/stories/wedding/wed17.jpg";
import wed18 from "../../assets/stories/wedding/wed18.jpg";
import wed19 from "../../assets/stories/wedding/wed19.jpg";
import wed20 from "../../assets/stories/wedding/wed20.jpg";
import wed21 from "../../assets/stories/wedding/wed21.jpg";
import wed22 from "../../assets/stories/wedding/wed22.jpg";
import wed23 from "../../assets/stories/wedding/wed23.jpg";
import wed24 from "../../assets/stories/wedding/wed24.jpg";
import wed25 from "../../assets/stories/wedding/wed25.jpg";
import wed26 from "../../assets/stories/wedding/wed26.jpg";
import wed27 from "../../assets/stories/wedding/wed27.jpg";
import wed28 from "../../assets/stories/wedding/wed28.jpg";
import wed29 from "../../assets/stories/wedding/wed29.jpg";


/* =========================================================
   RECEPTION IMAGES
========================================================= */

import rec1 from "../../assets/stories/reception/rec1.jpg";
import rec2 from "../../assets/stories/reception/rec2.jpg";
import rec3 from "../../assets/stories/reception/rec3.jpg";
import rec4 from "../../assets/stories/reception/rec4.jpg";
import rec5 from "../../assets/stories/reception/rec5.jpg";
import rec6 from "../../assets/stories/reception/rec6.jpg";
import rec7 from "../../assets/stories/reception/rec7.jpg";


/* =========================================================
   COUPLE IMAGES
========================================================= */

import couple1 from "../../assets/stories/couple shoots/couple1.jpg";
import couple2 from "../../assets/stories/couple shoots/couple2.jpg";
import couple3 from "../../assets/stories/couple shoots/couple3.jpg";
import couple4 from "../../assets/stories/couple shoots/couple4.jpg";
import couple5 from "../../assets/stories/couple shoots/couple5.jpg";
import couple6 from "../../assets/stories/couple shoots/couple6.jpg";
import couple7 from "../../assets/stories/couple shoots/couple7.jpg";
import couple8 from "../../assets/stories/couple shoots/couple8.jpg";
import couple9 from "../../assets/stories/couple shoots/couple9.jpg";
import couple10 from "../../assets/stories/couple shoots/couple10.jpg";
import couple11 from "../../assets/stories/couple shoots/couple11.jpg";
import couple12 from "../../assets/stories/couple shoots/couple12.jpg";
import couple13 from "../../assets/stories/couple shoots/couple13.jpg";
import couple14 from "../../assets/stories/couple shoots/couple14.jpg";
import couple15 from "../../assets/stories/couple shoots/couple15.jpg";
import couple16 from "../../assets/stories/couple shoots/couple16.jpg";
import couple17 from "../../assets/stories/couple shoots/couple17.jpg";
import couple18 from "../../assets/stories/couple shoots/couple18.jpg";
import couple19 from "../../assets/stories/couple shoots/couple19.jpg";
import couple20 from "../../assets/stories/couple shoots/couple20.jpg";
import couple21 from "../../assets/stories/couple shoots/couple21.jpg";
import couple22 from "../../assets/stories/couple shoots/couple22.jpg";
import couple23 from "../../assets/stories/couple shoots/couple23.jpg";
import couple24 from "../../assets/stories/couple shoots/couple24.jpg";
import couple25 from "../../assets/stories/couple shoots/couple25.jpg";
import couple26 from "../../assets/stories/couple shoots/couple26.jpg";
import couple27 from "../../assets/stories/couple shoots/couple27.jpg";
import couple28 from "../../assets/stories/couple shoots/couple28.jpg";


/* =========================================================
   ENGAGEMENT IMAGES
========================================================= */

import eng1 from "../../assets/stories/engagement/eng1.jpg";
import eng2 from "../../assets/stories/engagement/eng2.jpg";
import eng3 from "../../assets/stories/engagement/eng3.jpg";
import eng4 from "../../assets/stories/engagement/eng4.jpg";
import eng5 from "../../assets/stories/engagement/eng5.jpg";
import eng6 from "../../assets/stories/engagement/eng6.jpg";
import eng7 from "../../assets/stories/engagement/eng7.jpg";
import eng8 from "../../assets/stories/engagement/eng8.jpg";
import eng9 from "../../assets/stories/engagement/eng9.jpg";
import eng10 from "../../assets/stories/engagement/eng10.jpg";
import eng11 from "../../assets/stories/engagement/eng11.jpg";
import eng12 from "../../assets/stories/engagement/eng12.jpg";
import eng13 from "../../assets/stories/engagement/eng13.jpg";
import eng14 from "../../assets/stories/engagement/eng14.jpg";
import eng15 from "../../assets/stories/engagement/eng15.jpg";


/* =========================================================
   MATERNITY IMAGES
========================================================= */

import mat1 from "../../assets/stories/babyshower/mat1.jpg";
import mat2 from "../../assets/stories/babyshower/mat2.jpg";
import mat3 from "../../assets/stories/babyshower/mat3.jpg";
import mat4 from "../../assets/stories/babyshower/mat4.jpg";
import mat5 from "../../assets/stories/babyshower/mat5.jpg";
import mat6 from "../../assets/stories/babyshower/mat6.jpg";
import mat7 from "../../assets/stories/babyshower/mat7.jpg";
import mat8 from "../../assets/stories/babyshower/mat8.jpg";
import mat9 from "../../assets/stories/babyshower/mat9.jpg";
import mat10 from "../../assets/stories/babyshower/mat10.jpg";
import mat11 from "../../assets/stories/babyshower/mat11.jpg";


/* =========================================================
   CANDID
========================================================= */

import candidImage from "../../assets/cand.jpg";


/* =========================================================
   FAMILY IMAGES
========================================================= */

import fam1 from "../../assets/stories/family/fam1.jpg";
import fam2 from "../../assets/stories/family/fam2.jpg";
import fam3 from "../../assets/stories/family/fam3.jpg";
import fam4 from "../../assets/stories/family/fam4.jpg";
import fam5 from "../../assets/stories/family/fam5.jpg";
import fam6 from "../../assets/stories/family/fam6.jpg";
import fam7 from "../../assets/stories/family/fam7.jpg";
import fam8 from "../../assets/stories/family/fam8.jpg";
import fam9 from "../../assets/stories/family/fam9.jpg";
import fam10 from "../../assets/stories/family/fam10.jpg";
import fam11 from "../../assets/stories/family/fam11.jpg";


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
      wed12,
      wed13,
      wed14,
      wed15,
      wed16,
      wed17,
      wed18,
      wed19,
      wed20,
      wed21,
      wed22,
      wed23,
      wed24,
      wed25,
      wed26,
      wed27,
      wed28,
      wed29,
    ],
  },

  {
    id: "reception",

    title: "Reception Photography",

    tags: "Reception / Photography / Candid",

    image: rec1,

    gallery: [
      rec1,
      rec2,
      rec3,
      rec4,
      rec5,
      rec6,
      rec7,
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
      couple12,
      couple13,
      couple14,
      couple15,
      couple16,
      couple17,
      couple18,
      couple19,
      couple20,
      couple21,
      couple22,
      couple23,
      couple24,
      couple25,
      couple26,
      couple27,
      couple28,
    ],
  },

  {
    id: "engagement",

    title: "Engagement Photography",

    tags: "Engagement / Ceremony / Candid",

    image: eng1,

    gallery: [
      eng1,
      eng2,
      eng3,
      eng4,
      eng5,
      eng6,
      eng7,
      eng8,
      eng9,
      eng10,
      eng11,
      eng12,
      eng13,
      eng14,
      eng15,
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
              couple shoots, engagement photography, maternity
              photography, candid moments, and family portraits
              captured beautifully across Coimbatore and beyond.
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
          receptions to romantic couple sessions, engagements,
          maternity portraits, family photoshoots, and genuine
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
            engagements, maternity sessions, family portraits, and
            candid photography in Coimbatore and across Tamil Nadu.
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