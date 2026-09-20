
import React from "react";
import { motion } from "framer-motion";

import Hero from "../../components/Hero/Hero";
import "./AboutPage.css";

import aboutCamera from "../../assets/about-camera.jpg";

/* =========================================================
   About Gallery Images
========================================================= */

import gallery01 from "../../assets/about1.jpg";
import gallery02 from "../../assets/about2.jpg";
import gallery03 from "../../assets/about3.jpg";
import gallery05 from "../../assets/about5.jpg";
import gallery06 from "../../assets/about6.jpg";
import gallery07 from "../../assets/about7.jpg";
import gallery08 from "../../assets/about8.jpg";
import gallery09 from "../../assets/about9.jpg";
import gallery10 from "../../assets/about10.jpg";


/* =========================================================
   Animation Variants
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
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


const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -50,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const fadeRight = {
  hidden: {
    opacity: 0,
    x: 50,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


const staggerContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};


const cardAnimation = {
  hidden: {
    opacity: 0,
    y: 35,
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


/* =========================================================
   Reusable Reveal Wrapper
========================================================= */

function Reveal({
  children,
  variants = fadeUp,
  className = "",
  delay = 0,
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.18,
      }}
      transition={{
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}


/* =========================================================
   About Gallery Data
========================================================= */

const aboutGallery = [
  {
    image: gallery01,
    size: "large",
  },

  {
    image: gallery02,
    size: "small",
  },

  {
    image: gallery03,
    size: "small",
  },

  // {
  //   image: gallery04,
  //   size: "wide",
  // },

  {
    image: gallery05,
    size: "small",
  },

  {
    image: gallery06,
    size: "small",
  },

  {
    image: gallery07,
    size: "large",
  },

  // {
  //   image: gallery08,
  //   size: "wide",
  // },

  {
    image: gallery09,
    size: "small",
  },

  {
    image: gallery10,
    size: "small",
  },
];


/* =========================================================
   About Page
========================================================= */

export default function AboutPage() {
  return (
    <div className="about-page">


      {/* =====================================================
          ABOUT HERO
      ===================================================== */}

      <Hero
        eyebrow="THE STORY BEHIND THE LENS"
        title="About Jeevan Fine Art Photography"
        subtitle="Wedding, family, maternity, couple & fine-art photography based in Coimbatore, India."
        height={480}
      />


      {/* =====================================================
          ABOUT INTRO
      ===================================================== */}

      <section className="about__intro">

        <Reveal
          variants={fadeLeft}
          className="about__intro-text"
        >

          <span className="about__eyebrow">
            A PHOTOGRAPHER'S JOURNEY
          </span>

          <h2>
            Experience shaped by people,
            <br />
            light & storytelling.
          </h2>

          <p>
            A photograph is never accidental — it is a deliberate
            harmony of light, composition, emotion, and genuine
            human presence.
          </p>

          <p style={{ marginTop: 14 }}>
            Jeevan Fine Art Photography was built with a simple
            belief: photographs should not only document a moment,
            but preserve the feeling behind it.
          </p>

          <p style={{ marginTop: 14 }}>
            Based in Coimbatore, Jeevan specialises in wedding
            photography, couple portraits, family photography,
            maternity sessions, and fine-art pre-wedding stories.
          </p>

        </Reveal>


        <Reveal
          variants={fadeRight}
          className="about__intro-image-wrap"
        >

          <motion.img
            src={aboutCamera}
            alt="Jeevan Fine Art Photography"
            className="about__intro-image"

            whileHover={{
              scale: 1.035,
            }}

            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          />

        </Reveal>

      </section>


      {/* =====================================================
          10 IMAGE BENTO GALLERY
      ===================================================== */}

      <section className="about__gallery">

        <Reveal
          className="about__gallery-header"
        >

          <span className="about__eyebrow">
            THROUGH THE LENS
          </span>

          <h2>
            Moments,
            <br />
            beautifully remembered.
          </h2>

          <p>
            A collection of stories, emotions, and quiet moments
            captured through the Jeevan Fine Art approach.
          </p>

        </Reveal>


        <motion.div
          className="about__bento-grid"

          variants={staggerContainer}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.12,
          }}
        >

          {aboutGallery.map((item, index) => (

            <motion.div
              key={index}
              className={`about__bento-item about__bento-item--${item.size}`}

              variants={cardAnimation}

              whileHover={{
                scale: 1.018,
              }}

              transition={{
                duration: 0.45,
                ease: "easeOut",
              }}
            >

              <img
                src={item.image}
                alt={`Jeevan Fine Art Photography ${index + 1}`}
                loading="lazy"
              />

              <div className="about__bento-overlay">
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

            </motion.div>

          ))}

        </motion.div>

      </section>


      {/* =====================================================
          PROFESSIONAL JOURNEY
      ===================================================== */}

      <section className="about__journey">

        <Reveal
          className="about__journey-header"
        >

          <span className="about__eyebrow">
            PROFESSIONAL JOURNEY
          </span>

          <h2>
            Years of learning,
            <br />
            observation & experience.
          </h2>

          <p>
            Every stage of the journey has contributed to a more
            thoughtful approach to photography — from understanding
            people and visual presentation to mastering light,
            composition, and storytelling.
          </p>

        </Reveal>


        <motion.div
          className="about__journey-grid"

          variants={staggerContainer}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          {/* MySkin */}

          <motion.div
            className="about__journey-card"

            variants={cardAnimation}

            whileHover={{
              y: -8,
            }}

            transition={{
              duration: 0.3,
            }}
          >

            <span className="about__journey-number">
              01
            </span>

            <h3>
              5 Years with MySkin Director
            </h3>

            <p>
              Five years of working with MySkin Director provided
              valuable hands-on experience in visual presentation,
              lighting, composition, working with people, and
              maintaining a consistent professional standard.
            </p>

            <p>
              This experience helped develop a disciplined eye for
              detail and an understanding of how light and
              presentation can completely transform an image.
            </p>

          </motion.div>


          {/* Anbu Jawahar */}

          <motion.div
            className="about__journey-card"

            variants={cardAnimation}

            whileHover={{
              y: -8,
            }}

            transition={{
              duration: 0.3,
            }}
          >

            <span className="about__journey-number">
              02
            </span>

            <h3>
              Learning with Anbu Jawahar
            </h3>

            <p>
              Jeevan also had the opportunity to work with renowned
              photographer Anbu Jawahar, gaining exposure to
              professional photography workflows and a deeper
              understanding of portraiture, lighting, direction,
              and visual storytelling.
            </p>

            <p>
              Working alongside an experienced photographer added
              another important layer to his creative journey —
              learning to see beyond the obvious and find emotion
              within every frame.
            </p>

          </motion.div>

        </motion.div>

      </section>


      {/* =====================================================
          EXPERIENCE HIGHLIGHTS
      ===================================================== */}

      <motion.section
        className="about__stats"

        variants={staggerContainer}

        initial="hidden"

        whileInView="visible"

        viewport={{
          once: true,
          amount: 0.3,
        }}
      >

        <motion.div
          className="about__stat"
          variants={cardAnimation}
        >
          <strong>5+</strong>

          <span>
            Years of Professional Experience
          </span>
        </motion.div>


        <motion.div
          className="about__stat"
          variants={cardAnimation}
        >
          <strong>02</strong>

          <span>
            Important Professional Experiences
          </span>
        </motion.div>


        <motion.div
          className="about__stat"
          variants={cardAnimation}
        >
          <strong>01</strong>

          <span>
            Distinct Fine-Art Approach
          </span>
        </motion.div>


        <motion.div
          className="about__stat"
          variants={cardAnimation}
        >
          <strong>∞</strong>

          <span>
            Stories Worth Remembering
          </span>
        </motion.div>

      </motion.section>


      {/* =====================================================
          ARTISTIC VISION
      ===================================================== */}

      <section className="about__vision">

        <Reveal>

          <span className="about__eyebrow">
            THE CREATIVE APPROACH
          </span>

          <h2 className="about__vision-heading">
            Artistic Vision & Background
          </h2>

        </Reveal>


        <motion.div
          className="about__vision-grid"

          variants={staggerContainer}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.18,
          }}
        >

          <motion.div
            variants={fadeLeft}
          >

            <h3 className="about__vision-title">
              The Intersection of Art & Precision
            </h3>

            <p className="about__vision-desc">
              A background spanning visual media, photography,
              cinematography, and digital craft brings a structured
              eye to composition, light control, and detail.
            </p>

            <p className="about__vision-desc">
              The focus is on creating timeless, painterly imagery
              rather than simply following passing photography
              trends.
            </p>

          </motion.div>


          <motion.div
            variants={fadeRight}
          >

            <h3 className="about__vision-title">
              Emotion Before Perfection
            </h3>

            <p className="about__vision-desc">
              Perfect photographs are not always the most meaningful
              ones. A genuine smile, a quiet glance, a parent's
              emotion, or the way two people naturally connect can
              become the most valuable part of an image.
            </p>

            <p className="about__vision-desc">
              Every session is therefore approached with the
              intention of creating photographs that feel authentic
              and personal.
            </p>

          </motion.div>

        </motion.div>

      </section>


      {/* =====================================================
          GUIDED EXPERIENCE
      ===================================================== */}

      <section className="about__experience">

        <Reveal
          className="about__experience-content"
        >

          <span className="about__eyebrow">
            THE JEEVAN EXPERIENCE
          </span>

          <h2>
            You don't have to know
            <br />
            how to pose.
          </h2>

          <p>
            Most couples and families feel unsure when they stand
            in front of a camera. That is completely normal.
          </p>

          <p>
            Every session is guided with simple directions,
            natural posing, thoughtful lighting, and an easy-going
            conversation so that clients can relax and simply
            enjoy the moment.
          </p>

          <p>
            The aim is not to make everyone pose the same way.
            It is to understand the people in front of the lens
            and create photographs that feel like them.
          </p>

        </Reveal>

      </section>


      {/* =====================================================
          WHAT WE PHOTOGRAPH
      ===================================================== */}

      {/* <section className="about__services">
{/* 
        <Reveal>

          <span className="about__eyebrow">
            OUR SPECIALITIES
          </span>

          <h2>
            Stories we love to capture
          </h2>

        </Reveal> */}


        {/* <motion.div
          className="about__services-grid"

          variants={staggerContainer}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          <motion.div
            variants={cardAnimation}

            whileHover={{
              y: -5,
            }}
          >

            <span>
              01
            </span>

            <h3>
              Weddings
            </h3>

            <p>
              Emotional moments, elegant portraits, and the
              details that make your wedding uniquely yours.
            </p>

          </motion.div>


          <motion.div
            variants={cardAnimation}

            whileHover={{
              y: -5,
            }}
          >

            <span>
              02
            </span>

            <h3>
              Couples & Pre-Weddings
            </h3>

            <p>
              Romantic, cinematic, and fine-art stories built
              around genuine connection.
            </p>

          </motion.div>


          <motion.div
            variants={cardAnimation}

            whileHover={{
              y: -5,
            }}
          >

            <span>
              03
            </span>

            <h3>
              Maternity
            </h3>

            <p>
              Elegant portraits celebrating the beauty and
              emotion of motherhood.
            </p>

          </motion.div>


          <motion.div
            variants={cardAnimation}

            whileHover={{
              y: -5,
            }}
          >

            <span>
              04
            </span>

            <h3>
              Family Portraits
            </h3>

            <p>
              Natural family photographs that preserve connection,
              personality, and memories.
            </p>

          </motion.div>

        </motion.div> */}

      {/* </section> */} 


      {/* =====================================================
          CLOSING STATEMENT
      ===================================================== */}

      <section className="about__closing">

        <Reveal>

          <span className="about__eyebrow">
            MORE THAN A PHOTOGRAPH
          </span>

          <h2>
            "The best photographs
            <br />
            make you feel something."
          </h2>

          <p>
            Years from now, when you look back at your photographs,
            the goal is for you to remember more than how the image
            looked — you should remember how that moment felt.
          </p>

          <p>
            That is the kind of photography Jeevan Fine Art
            Photography strives to create.
          </p>

        </Reveal>

      </section>

    </div>
  );
}

