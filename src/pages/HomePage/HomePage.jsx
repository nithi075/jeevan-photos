import React from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import FAQ from "../../components/FAQ/FAQ";

import { SERVICE_HOME_CARDS } from "../../data/content";

import { STORIES } from "../StoriesPage/StoriesPage";

import "./HomePage.css";

import aboutImage from "../../assets/about.png";

import video1 from "../../assets/video1.mp4";
import video2 from "../../assets/video2.mp4";
import video3 from "../../assets/video3.mp4";
import video4 from "../../assets/video4.mp4";


// ==================================================
// WEDDING VIDEOS
// ==================================================

const WEDDING_VIDEOS = [
  { id: "v1", src: video1, label: "Wedding film 1" },
  { id: "v2", src: video2, label: "Wedding film 2" },
  { id: "v3", src: video3, label: "Wedding film 3" },
  { id: "v4", src: video4, label: "Wedding film 4" },
];


// ==================================================
// HOME CATEGORIES
// Same 6 categories as the stories folders.
// Image + story id are taken from STORIES, so when
// you change images in StoriesPage this updates too.
// ==================================================

const HOME_CATEGORY_LIST = [
  { id: "wedding", title: "Wedding" },
  { id: "reception", title: "Reception" },
  { id: "couple", title: "Couple Shoots" },
  { id: "engagement", title: "Engagement" },
  { id: "maternity", title: "Maternity" },
  { id: "family", title: "Family" },
];

const HOME_CATEGORIES = HOME_CATEGORY_LIST.map((item) => {

  const story = STORIES.find((s) => s.id === item.id);

  return {
    ...item,
    image: story ? story.image : undefined,
  };

}).filter((item) => item.image);


// ==================================================
// STORY ID MAPPING
// (used by the "View Portfolio" buttons in Services)
// ==================================================

const STORY_MAP = {
  "Wedding Photography": "wedding",
  "Reception Photography": "reception",

  "Couple Shoots": "couple",
  "Couple Shoot": "couple",

  "Engagement Photography": "engagement",
  "Engagement Shoots": "engagement",
  "Engagement Shoot": "engagement",

  "Maternity Photography": "maternity",

  "Candid Photography": "candid",
  "Coimbatore Best Candid Photography": "candid",

  "Family Photography": "family",
  "Family Photoshoot": "family",

  "Pre-Wedding Shoots": "couple",
};


// ==================================================
// VIEWPORT
// ==================================================

const viewport = {
  once: true,
  amount: 0.18,
};


// ==================================================
// MOTION VARIANTS
// ==================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 55,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const fadeDown = {
  hidden: {
    opacity: 0,
    y: -45,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -70,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const fadeRight = {
  hidden: {
    opacity: 0,
    x: 70,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const scaleReveal = {
  hidden: {
    opacity: 0,
    scale: 0.88,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};


const rotateReveal = {
  hidden: {
    opacity: 0,
    rotate: -8,
    scale: 0.85,
  },

  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


// ==================================================
// STAGGER CONTAINERS
// ==================================================

const staggerFast = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};


const staggerMedium = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};


const staggerSlow = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};


// ==================================================
// WORD REVEAL
// ==================================================

const wordReveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


// ==================================================
// SERVICE CARD
// ==================================================

const serviceCard = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


// ==================================================
// TESTIMONIAL CARD
// ==================================================

const testimonialCard = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


// ==================================================
// HOME PAGE
// ==================================================

export default function HomePage({
  setPage,
  openStory,
}) {

  const shouldReduceMotion = useReducedMotion();


  // ==================================================
  // SERVICE PORTFOLIO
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
  // CATEGORY  ->  opens that category's story
  // (Wedding click => Wedding story)
  // ==================================================

  const handleCategoryClick = (storyId) => {

    if (storyId && openStory) {

      openStory(storyId);

    } else {

      setPage("stories");

    }

  };


  // ==================================================
  // WORDS
  // ==================================================

  const heroWords = [
    "Fine",
    "Art",
    "&",
    "Wedding",
    "Photography",
  ];


  return (
    <div className="home">


      {/* ==================================================
          HERO
      ================================================== */}

      <Hero
        height={620}
      />


      {/* ==================================================
          HERO CONTENT
      ================================================== */}

      <motion.div
        className="home__hero-content"

        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
              }
        }

        animate={
          shouldReduceMotion
            ? {}
            : {
                opacity: 1,
              }
        }

        transition={{
          duration: 0.8,
        }}
      >

        {/* =========================
            HERO TITLE
        ========================= */}

        <motion.h1
          className="home__hero-title"

          variants={staggerMedium}

          initial="hidden"

          animate="visible"
        >

          {heroWords.map((word, index) => (

            <React.Fragment key={`${word}-${index}`}>

              <motion.span
                variants={
                  index % 2 === 0
                    ? fadeLeft
                    : fadeRight
                }

                style={{
                  display: "inline-block",
                  marginRight: "0.25em",
                }}
              >
                {word}
              </motion.span>

              {index === 4 && (
                <br />
              )}

            </React.Fragment>

          ))}


          <motion.span
            variants={fadeUp}

            style={{
              display: "inline-block",
            }}
          >
            in Coimbatore
          </motion.span>

        </motion.h1>


        {/* =========================
            HERO SUBTITLE
        ========================= */}

        <motion.p
          className="home__hero-subtitle"

          variants={fadeUp}

          initial="hidden"

          animate="visible"

          transition={{
            delay: 0.8,
          }}
        >
          Wedding photography, couple shoots, maternity, and
          family photography — capturing genuine moments with
          a fine-art touch.
        </motion.p>


        {/* =========================
            BOOK NOW
        ========================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: 25,
            scale: 0.94,
          }}

          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}

          transition={{
            delay: 1.05,
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}

          whileHover={{
            y: -4,
            scale: 1.025,
          }}

          whileTap={{
            scale: 0.96,
          }}

          style={{
            display: "inline-block",
          }}
        >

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

        </motion.div>

      </motion.div>


      {/* ==================================================
          CATEGORIES
      ================================================== */}

      <section className="home__categories">

        <motion.div
          className="home__categories-grid"

          variants={staggerSlow}

          initial="hidden"

          whileInView="visible"

          viewport={viewport}
        >

          {HOME_CATEGORIES.map((category, index) => (

            <motion.button
              key={category.id}

              type="button"

              className="home__category"

              onClick={() => handleCategoryClick(category.id)}

              aria-label={`View ${category.title} stories`}

              variants={
                index % 3 === 0
                  ? fadeLeft
                  : index % 3 === 1
                    ? fadeUp
                    : fadeRight
              }

              whileHover={{
                y: -7,
              }}

              whileTap={{
                scale: 0.97,
              }}
            >

              {/* =========================
                  IMAGE
              ========================= */}

              <motion.img
                src={category.image}

                alt={category.title}

                className="home__category-image"

                initial={{
                  scale: 1.12,
                }}

                whileInView={{
                  scale: 1,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  scale: 1.07,
                  filter: "brightness(0.8)",
                }}

                transition={{
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />


              {/* =========================
                  TITLE
              ========================= */}

              <motion.span
                className="home__category-title"

                variants={fadeUp}

                whileHover={{
                  y: -2,
                  opacity: 0.7,
                }}
              >
                {category.title}
              </motion.span>

            </motion.button>

          ))}

        </motion.div>

      </section>


      {/* ==================================================
          ABOUT / INTRO
      ================================================== */}

      <section className="home__intro">


        {/* =========================
            TEXT
        ========================= */}

        <motion.div

          variants={staggerMedium}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.25,
          }}
        >

          <motion.h2
            className="home__intro-heading"

            variants={fadeLeft}
          >
            Capturing Love, Beautifully
          </motion.h2>


          <motion.p
            className="home__intro-text"

            variants={fadeRight}
          >
            A wedding is a once-in-a-lifetime story — every
            glance, laugh, and quiet moment deserves to be
            remembered. Based in Coimbatore,{" "}

            <strong>
              Jeevan Fine Art Photography
            </strong>{" "}

            offers wedding photography, family photography,
            maternity sessions, and couple shoots that feel
            natural, never staged.
          </motion.p>


          <motion.p
            className="home__intro-text home__intro-text--spaced"

            variants={fadeLeft}
          >
            From engagement sessions to the big day, maternity
            memories, family portraits, and beyond, every frame
            is crafted with intention to reflect your story,
            styled with a fine-art sensibility.
          </motion.p>


          {/* =========================
              READ MORE
          ========================= */}

          <motion.div

            variants={scaleReveal}

            whileHover={{
              y: -3,
              scale: 1.025,
            }}

            whileTap={{
              scale: 0.97,
            }}

            style={{
              display: "inline-block",
            }}
          >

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

          </motion.div>

        </motion.div>


        {/* =========================
            IMAGE
        ========================= */}

        <motion.div

          variants={scaleReveal}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.2,
          }}

          style={{
            overflow: "hidden",
          }}
        >

          <motion.img
            src={aboutImage}

            alt="Jeevan Fine Art Photography"

            className="home__intro-image"

            initial={{
              scale: 1.15,
            }}

            whileInView={{
              scale: 1,
            }}

            viewport={{
              once: true,
            }}

            whileHover={{
              scale: 1.055,
            }}

            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          />

        </motion.div>

      </section>


      {/* ==================================================
          WEDDING VIDEOS
          (below About, above Services)
      ================================================== */}

      <section className="home__videos">

        <div className="home__videos-container">


          {/* =========================
              EYEBROW
          ========================= */}

          <motion.span
            className="home__videos-eyebrow"

            variants={fadeRight}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            WEDDING FILMS
          </motion.span>


          {/* =========================
              HEADING
          ========================= */}

          <motion.h2
            className="home__videos-heading"

            variants={fadeLeft}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            Moments in Motion
          </motion.h2>


          {/* =========================
              INTRO
          ========================= */}

          <motion.p
            className="home__videos-intro"

            variants={fadeUp}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            A glimpse of the emotions, traditions, and
            celebrations we have had the joy of capturing.
          </motion.p>


          {/* =========================
              VIDEO GRID
          ========================= */}

          <motion.div
            className="home__videos-grid"

            variants={staggerMedium}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.12,
            }}
          >

            {WEDDING_VIDEOS.map((video) => (

              <motion.div
                key={video.id}

                className="home__video-card"

                variants={scaleReveal}

                whileHover={{
                  y: -6,
                }}

                transition={{
                  duration: 0.35,
                }}
              >

                <video
                  className="home__video"

                  src={video.src}

                  aria-label={video.label}

                  autoPlay

                  controls

                  muted

                  loop

                  playsInline

                  preload="metadata"
                />

              </motion.div>

            ))}

          </motion.div>

        </div>

      </section>


      {/* ==================================================
          SERVICES
      ================================================== */}

      <section className="home__services">


        {/* =========================
            HEADING
        ========================= */}

        <motion.h2
          className="home__services-heading"

          variants={fadeDown}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          Wedding, Family & Fine Art Photography
          in Coimbatore
        </motion.h2>


        {/* =========================
            SERVICE GRID
        ========================= */}

        <motion.div
          className="home__services-grid"

          variants={staggerMedium}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.12,
          }}
        >

          {SERVICE_HOME_CARDS.map((service, index) => (

            <motion.div
              key={service.t}

              className="home__service-card"

              variants={serviceCard}

              whileHover={{
                y: -8,
              }}

              transition={{
                duration: 0.35,
              }}
            >

              {/* =========================
                  TITLE
              ========================= */}

              <motion.h3
                className="home__services-title"

                variants={
                  index % 2 === 0
                    ? fadeLeft
                    : fadeRight
                }
              >
                {service.t}
              </motion.h3>


              {/* =========================
                  DESCRIPTION
              ========================= */}

              <motion.p
                className="home__services-desc"

                variants={fadeUp}
              >
                {service.d}
              </motion.p>


              {/* =========================
                  BUTTON
              ========================= */}

              <motion.div

                whileHover={{
                  x: 5,
                }}

                whileTap={{
                  scale: 0.96,
                }}

                style={{
                  display: "inline-block",
                }}
              >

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

              </motion.div>

            </motion.div>

          ))}

        </motion.div>

      </section>


      {/* ==================================================
          TESTIMONIALS
      ================================================== */}

      <section className="home__testimonials">

        <div className="home__testimonials-container">


          {/* =========================
              EYEBROW
          ========================= */}

          <motion.span
            className="home__testimonials-eyebrow"

            variants={fadeRight}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            KIND WORDS
          </motion.span>


          {/* =========================
              HEADING
          ========================= */}

          <motion.h2
            className="home__testimonials-heading"

            variants={fadeLeft}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            Stories Our Clients Love
          </motion.h2>


          {/* =========================
              INTRO
          ========================= */}

          <motion.p
            className="home__testimonials-intro"

            variants={fadeUp}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            Every celebration is different, and every story
            deserves to be remembered beautifully.
          </motion.p>


          {/* =========================
              CARDS
          ========================= */}

          <motion.div
            className="home__testimonials-grid"

            variants={staggerMedium}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.2,
            }}
          >


            {/* TESTIMONIAL 1 */}

            <motion.article
              className="home__testimonial-card"

              variants={fadeLeft}

              whileHover={{
                y: -7,
                rotate: -0.5,
              }}
            >

              <motion.span
                className="home__testimonial-quote"

                variants={rotateReveal}

                initial="hidden"

                whileInView="visible"

                viewport={{
                  once: true,
                }}
              >
                “
              </motion.span>


              <motion.p
                className="home__testimonial-body"

                variants={fadeUp}
              >
                Jeevan captured every beautiful moment of our
                wedding so naturally. The photographs feel
                timeless and full of emotion. We absolutely
                loved every frame.
              </motion.p>


              <div className="home__testimonial-footer">

                <motion.span
                  className="home__testimonial-client"

                  variants={fadeRight}
                >
                  Arun & Priya
                </motion.span>

              </div>

            </motion.article>


            {/* TESTIMONIAL 2 */}

            <motion.article
              className="home__testimonial-card"

              variants={fadeUp}

              whileHover={{
                y: -7,
                rotate: 0.5,
              }}
            >

              <motion.span
                className="home__testimonial-quote"

                variants={rotateReveal}

                initial="hidden"

                whileInView="visible"

                viewport={{
                  once: true,
                }}

                transition={{
                  delay: 0.15,
                }}
              >
                “
              </motion.span>


              <motion.p
                className="home__testimonial-body"

                variants={fadeUp}
              >
                From the first conversation to the final
                photographs, everything was so comfortable
                and professional. The candid moments are
                our favourites.
              </motion.p>


              <div className="home__testimonial-footer">

                <motion.span
                  className="home__testimonial-client"

                  variants={fadeLeft}
                >
                  Karthik & Divya
                </motion.span>

              </div>

            </motion.article>


            {/* TESTIMONIAL 3 */}

            <motion.article
              className="home__testimonial-card"

              variants={fadeRight}

              whileHover={{
                y: -7,
                rotate: -0.5,
              }}
            >

              <motion.span
                className="home__testimonial-quote"

                variants={rotateReveal}

                initial="hidden"

                whileInView="visible"

                viewport={{
                  once: true,
                }}

                transition={{
                  delay: 0.3,
                }}
              >
                “
              </motion.span>


              <motion.p
                className="home__testimonial-body"

                variants={fadeUp}
              >
                We wanted photographs that felt real rather
                than posed, and that is exactly what we
                received. Beautiful work and wonderful
                memories.
              </motion.p>


              <div className="home__testimonial-footer">

                <motion.span
                  className="home__testimonial-client"

                  variants={fadeRight}
                >
                  Vishnu & Meera
                </motion.span>

              </div>

            </motion.article>


          </motion.div>

        </div>

      </section>


      {/* ==================================================
          FAQ
      ================================================== */}

      <FAQ />


    </div>
  );
}