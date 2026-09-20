import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Hero.css";

import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
import hero5 from "../../assets/hero5.jpg";
import hero6 from "../../assets/hero6.jpg";


const defaultHeroImages = [
  hero1,
  hero2,
  hero3,
  hero4,
  hero5,
  hero6,
];


export default function Hero({
  eyebrow,
  title,
  subtitle,
  seeds,
}) {

  /* =======================================================
     HERO IMAGES
  ======================================================= */

  const heroImages =
    seeds && seeds.length > 0
      ? seeds
      : defaultHeroImages;


  const [current, setCurrent] = useState(0);


  /* =======================================================
     AUTO SLIDE
  ======================================================= */

  useEffect(() => {

    if (heroImages.length <= 1) return;

    const timer = setInterval(() => {

      setCurrent(
        (prev) =>
          (prev + 1) % heroImages.length
      );

    }, 5000);


    return () => clearInterval(timer);

  }, [heroImages.length]);


  /* =======================================================
     SLIDE CONTROLS
  ======================================================= */

  const nextSlide = () => {

    setCurrent(
      (prev) =>
        (prev + 1) % heroImages.length
    );

  };


  const prevSlide = () => {

    setCurrent(
      (prev) =>
        (prev - 1 + heroImages.length) %
        heroImages.length
    );

  };


  /* =======================================================
     IMAGE ANIMATION
  ======================================================= */

  const imageVariants = {

    initial: {
      opacity: 0,
      scale: 1.08,
      x: 20,
    },

    animate: {
      opacity: 1,
      scale: 1,
      x: 0,

      transition: {

        opacity: {
          duration: 1.1,
          ease: "easeInOut",
        },

        scale: {
          duration: 6,
          ease: "easeOut",
        },

        x: {
          duration: 6,
          ease: "easeOut",
        },

      },
    },

    exit: {

      opacity: 0,

      scale: 1.03,

      transition: {

        opacity: {
          duration: 0.8,
          ease: "easeInOut",
        },

        scale: {
          duration: 0.8,
        },

      },
    },

  };


  /* =======================================================
     EYEBROW ANIMATION
  ======================================================= */

  const eyebrowVariants = {

    hidden: {
      opacity: 0,
      x: -50,
      letterSpacing: "0.05em",
    },

    visible: {

      opacity: 1,

      x: 0,

      letterSpacing: "0.18em",

      transition: {

        duration: 0.8,

        delay: 0.15,

        ease: "easeOut",

      },

    },

  };


  /* =======================================================
     TITLE ANIMATION
  ======================================================= */

  const titleVariants = {

    hidden: {
      opacity: 0,
      y: 65,
      scale: 0.94,
      rotate: -1.5,
    },

    visible: {

      opacity: 1,

      y: 0,

      scale: 1,

      rotate: 0,

      transition: {

        duration: 1,

        delay: 0.25,

        ease: [0.22, 1, 0.36, 1],

      },

    },

  };


  /* =======================================================
     SUBTITLE ANIMATION
  ======================================================= */

  const subtitleVariants = {

    hidden: {
      opacity: 0,
      x: 70,
      y: 20,
    },

    visible: {

      opacity: 1,

      x: 0,

      y: 0,

      transition: {

        duration: 0.85,

        delay: 0.45,

        ease: "easeOut",

      },

    },

  };


  /* =======================================================
     CONTROLS ANIMATION
  ======================================================= */

  const controlsVariants = {

    hidden: {
      opacity: 0,
      y: 25,
    },

    visible: {

      opacity: 1,

      y: 0,

      transition: {

        duration: 0.7,

        delay: 0.35,

      },

    },

  };


  /* =======================================================
     RETURN
  ======================================================= */

  return (

    <div className="hero-wrapper">


      {/* ===================================================
          HERO
      =================================================== */}

      <div
        className="hero"
      >


        {/* ================================================
            HERO IMAGE
        ================================================ */}

        <AnimatePresence initial={false}>

          <motion.div
            key={heroImages[current]}

            className="hero__slide"

            variants={imageVariants}

            initial="initial"

            animate="animate"

            exit="exit"

            style={{
              backgroundImage: `
                linear-gradient(
                  180deg,
                  rgba(0,0,0,0.18),
                  rgba(0,0,0,0.42)
                ),
                url(${heroImages[current]})
              `,
            }}
          />

        </AnimatePresence>


        {/* =================================================
            HERO CONTENT
        ================================================= */}

        {(eyebrow || title || subtitle) && (

          <div className="hero__content">


            {/* ============================================
                EYEBROW
            ============================================ */}

            {eyebrow && (

              <motion.div
                className="hero__eyebrow"

                variants={eyebrowVariants}

                initial="hidden"

                animate="visible"

                key={`eyebrow-${current}`}
              >
                {eyebrow}
              </motion.div>

            )}


            {/* ============================================
                TITLE
            ============================================ */}

            {title && (

              <motion.h1
                className="hero__title"

                variants={titleVariants}

                initial="hidden"

                animate="visible"

                key={`title-${current}`}
              >
                {title}
              </motion.h1>

            )}


            {/* ============================================
                SUBTITLE
            ============================================ */}

            {subtitle && (

              <motion.p
                className="hero__subtitle"

                variants={subtitleVariants}

                initial="hidden"

                animate="visible"

                key={`subtitle-${current}`}
              >
                {subtitle}
              </motion.p>

            )}

          </div>

        )}


        {/* =================================================
            DESKTOP / MOBILE CONTROLS
        ================================================= */}

        {heroImages.length > 1 && (

          <motion.div
            className="hero__controls"

            variants={controlsVariants}

            initial="hidden"

            animate="visible"
          >


            {/* ============================================
                PREVIOUS
            ============================================ */}

            <motion.button
              type="button"

              className="
                hero__arrow
                hero__arrow--left
              "

              onClick={prevSlide}

              aria-label="Previous image"

              whileHover={{
                x: -5,
                scale: 1.12,
              }}

              whileTap={{
                scale: 0.88,
              }}

              transition={{
                type: "spring",
                stiffness: 350,
                damping: 18,
              }}
            >
              ←
            </motion.button>


            {/* ============================================
                COUNTER
            ============================================ */}

            <motion.div
              className="hero__counter"

              initial={{
                opacity: 0,
                scale: 0.8,
              }}

              animate={{
                opacity: 1,
                scale: 1,
              }}

              transition={{
                duration: 0.6,
                delay: 0.45,
              }}
            >


              <span className="hero__line" />


              <AnimatePresence mode="wait">

                <motion.span
                  key={current}

                  initial={{
                    opacity: 0,
                    y: 12,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    y: -12,
                  }}

                  transition={{
                    duration: 0.3,
                  }}
                >

                  {String(current + 1).padStart(2, "0")}
                  {" / "}
                  {String(heroImages.length).padStart(2, "0")}

                </motion.span>

              </AnimatePresence>


              <span className="hero__line" />

            </motion.div>


            {/* ============================================
                NEXT
            ============================================ */}

            <motion.button
              type="button"

              className="
                hero__arrow
                hero__arrow--right
              "

              onClick={nextSlide}

              aria-label="Next image"

              whileHover={{
                x: 5,
                scale: 1.12,
              }}

              whileTap={{
                scale: 0.88,
              }}

              transition={{
                type: "spring",
                stiffness: 350,
                damping: 18,
              }}
            >
              →
            </motion.button>

          </motion.div>

        )}

      </div>

    </div>

  );

}