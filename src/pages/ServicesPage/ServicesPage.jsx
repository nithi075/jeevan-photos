import React from "react";
import { motion } from "framer-motion";
import Btn from "../../components/Btn/Btn";
import { ONEIRO_STEPS } from "../../data/content";
import "./ServicesPage.css";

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
// storyId = which story opens on "View Portfolio"
// (must match the ids in StoriesPage STORIES)
// =========================

const SERVICES = [
  {
    storyId: "wedding",
    title: "Wedding Photography",
    blurb:
      "Beautifully crafted wedding photography capturing every meaningful moment, emotion, and celebration throughout your special day.",
    description:
      "We capture genuine laughter, emotional moments, family connections, traditional ceremonies, and beautiful details throughout your wedding day.",
    image: weddingImage,
  },

  {
    storyId: "reception",
    title: "Reception Photography",
    blurb:
      "Elegant reception photography focused on celebrations, emotions, family moments, and unforgettable portraits.",
    description:
      "From the couple's grand entrance to family portraits, stage moments, candid interactions, and celebrations, every reception memory is documented beautifully.",
    image: receptionImage,
  },

  {
    storyId: "couple",
    title: "Couple Shoots",
    blurb:
      "Relaxed and romantic couple sessions styled around your unique story, personality, and connection.",
    description:
      "Natural expressions, beautiful locations, creative compositions, and guided poses come together to create timeless couple portraits.",
    image: coupleImage,
  },

  {
    storyId: "maternity",
    title: "Maternity Photography",
    blurb:
      "Elegant maternity portraits celebrating the beauty, emotion, and precious moments of your journey into parenthood.",
    description:
      "A relaxed maternity experience designed to capture the beauty of pregnancy through elegant styling, soft light, natural expressions, and fine-art portraits.",
    image: maternityImage,
  },

  {
    storyId: "candid",
    title: "Candid Photography",
    blurb:
      "Coimbatore's best candid photography — genuine moments captured naturally without forced poses.",
    description:
      "We focus on real emotions, spontaneous laughter, meaningful glances, family interactions, and all those little moments that make your celebration special.",
    image: candidImage,
  },

  {
    storyId: "family",
    title: "Family Photoshoot",
    blurb:
      "Natural and timeless family portraits that beautifully capture the love and connection between your loved ones.",
    description:
      "From intimate family portraits to larger family gatherings, every session is guided naturally to create comfortable and authentic photographs.",
    image: familyImage,
  },
];

// =========================
// Animation Settings
// =========================

const viewport = {
  once: true,
  amount: 0.18,
};

// Hero content
const heroTitle = {
  hidden: {
    opacity: 0,
    y: 70,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroText = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay: 0.25,
      ease: "easeOut",
    },
  },
};

// Service text
const serviceTextLeft = {
  hidden: {
    opacity: 0,
    x: -80,
    rotate: -2,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Service text alternate direction
const serviceTextRight = {
  hidden: {
    opacity: 0,
    x: 80,
    rotate: 2,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Service image
const serviceImageLeft = {
  hidden: {
    opacity: 0,
    x: 90,
    scale: 0.88,
    rotate: 3,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const serviceImageRight = {
  hidden: {
    opacity: 0,
    x: -90,
    scale: 0.88,
    rotate: -3,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Description
const descriptionReveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: 0.2,
    },
  },
};

// ONEIRO heading
const oneiroHeading = {
  hidden: {
    opacity: 0,
    x: -100,
    rotate: -3,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

// ONEIRO step
const stepReveal = {
  hidden: {
    opacity: 0,
    x: 70,
    scale: 0.9,
  },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// CTA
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
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Gallery
const galleryReveal = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.88,
  },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: i * 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ServicesPage({ setPage, openStory }) {

  // "View Portfolio" -> opens that service's story
  const handlePortfolioClick = (storyId) => {

    if (storyId && openStory) {

      openStory(storyId);

    } else {

      setPage("stories");

    }

  };

  return (
    <main className="services">

      {/* =========================
          Services Hero
      ========================= */}

      <section className="services__hero">

        <motion.img
          src={servicesHero}
          alt="Jeevan Fine Art Photography Services"
          className="services__hero-image"
          initial={{
            opacity: 0,
            scale: 1.12,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        <div className="services__hero-overlay" />

        <div className="services__hero-content">

          <motion.h1
            variants={heroTitle}
            initial="hidden"
            animate="visible"
          >
            Photography Services
            <br />
            in Coimbatore
          </motion.h1>

          <motion.p
            variants={heroText}
            initial="hidden"
            animate="visible"
          >
            Wedding photography, reception photography, couple shoots,
            maternity portraits, candid photography, and family
            photoshoots — captured with a fine-art touch.
          </motion.p>

        </div>

      </section>


      {/* =========================
          Services List
      ========================= */}

      <section className="services__list">

        {SERVICES.map((service, i) => {

          const isGreen = i % 2 === 0;

          return (
            <article
              key={service.title}
              className={`services__block ${
                isGreen
                  ? "services__block--green"
                  : "services__block--cream"
              }`}
            >

              <div className="services__block-inner">

                {/* =========================
                    Text
                ========================= */}

                <motion.div
                  className="services__block-text"
                  variants={
                    i % 2 === 0
                      ? serviceTextLeft
                      : serviceTextRight
                  }
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewport}
                >

                  <motion.h2
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={viewport}
                    transition={{
                      duration: 0.7,
                      delay: 0.1,
                    }}
                  >
                    {service.title}
                  </motion.h2>

                  <motion.p
                    className="services__block-blurb"
                    initial={{
                      opacity: 0,
                      x: i % 2 === 0 ? -35 : 35,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={viewport}
                    transition={{
                      duration: 0.7,
                      delay: 0.2,
                    }}
                  >
                    {service.blurb}
                  </motion.p>

                  <motion.div
                    whileHover={{
                      y: -5,
                      scale: 1.04,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 18,
                    }}
                    style={{
                      display: "inline-block",
                    }}
                  >
                    <Btn
                      onClick={() =>
                        handlePortfolioClick(service.storyId)
                      }
                      style={
                        isGreen
                          ? {}
                          : {
                              background: "#29574E",
                              color: "#fff",
                            }
                      }
                    >
                      View Portfolio
                    </Btn>
                  </motion.div>

                </motion.div>


                {/* =========================
                    Image
                ========================= */}

                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="services__block-image"
                  variants={
                    i % 2 === 0
                      ? serviceImageLeft
                      : serviceImageRight
                  }
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewport}
                  whileHover={{
                    scale: 1.045,
                    rotate: 0.5,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                />


                {/* =========================
                    Description
                ========================= */}

                <motion.p
                  className="services__block-description"
                  variants={descriptionReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewport}
                >
                  {service.description}
                </motion.p>

              </div>

            </article>
          );
        })}

      </section>


      {/* =========================
          ONEIRO Experience
      ========================= */}

      <section className="services__oneiro">

        <div className="services__oneiro-inner">

          <motion.h2
            className="services__oneiro-heading"
            variants={oneiroHeading}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            The ONEIRO Experience
          </motion.h2>


          <div className="services__steps">

            {ONEIRO_STEPS.map(([title, desc], i) => (

              <motion.div
                key={title}
                className="services__step"
                custom={i}
                variants={stepReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                whileHover={{
                  y: -8,
                  scale: 1.025,
                }}
                transition={{
                  duration: 0.3,
                }}
              >

                <motion.div
                  className="services__step-title"
                  initial={{
                    opacity: 0,
                    x: -25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={viewport}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12 + 0.15,
                  }}
                >
                  {title}
                </motion.div>

                <motion.div
                  className="services__step-desc"
                  initial={{
                    opacity: 0,
                    x: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={viewport}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12 + 0.25,
                  }}
                >
                  {desc}
                </motion.div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================
          Booking CTA
      ========================= */}

      <motion.section
        className="services__book"
        variants={ctaReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >

        <motion.h2
          className="services__book-heading"
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={viewport}
          transition={{
            duration: 0.7,
          }}
        >
          Book Your Photography Session
          <br />
          in Coimbatore
        </motion.h2>

        <motion.p
          className="services__book-text"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={viewport}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
        >
          Have questions about packages, rates, availability, or
          custom photography requirements? Reach out at
          +91 99444 63204 to plan your session.
        </motion.p>

        <motion.div
          whileHover={{
            scale: 1.06,
            y: -5,
          }}
          whileTap={{
            scale: 0.95,
          }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 18,
          }}
        >
          <Btn onClick={() => setPage("contact")}>
            Get in Touch
          </Btn>
        </motion.div>

      </motion.section>


      {/* =========================
          Bottom Gallery
      ========================= */}

      <section className="services__gallery">

        <motion.img
          src={candidImage}
          alt="Candid Photography"
          custom={0}
          variants={galleryReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          whileHover={{
            scale: 1.06,
            y: -8,
          }}
          transition={{
            duration: 0.4,
          }}
        />

        <motion.img
          src={weddingImage}
          alt="Wedding Photography"
          custom={1}
          variants={galleryReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          whileHover={{
            scale: 1.06,
            y: -8,
          }}
          transition={{
            duration: 0.4,
          }}
        />

        <motion.img
          src={coupleImage}
          alt="Couple Photography"
          custom={2}
          variants={galleryReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          whileHover={{
            scale: 1.06,
            y: -8,
          }}
          transition={{
            duration: 0.4,
          }}
        />

      </section>

    </main>
  );
}