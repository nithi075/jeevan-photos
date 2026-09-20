import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import { STORIES } from "../StoriesPage/StoriesPage";
import "./StoryDetailPage.css";

export default function StoryDetailPage({
  storyId,
  setPage,
  openStory,
}) {
  // =========================
  // Find Selected Story
  // =========================

  const story =
    STORIES.find((s) => s.id === storyId) || STORIES[0];

  // =========================
  // Gallery Images
  // =========================

  const galleryImages = story.gallery || [story.image];

  // =========================
  // Lightbox
  // =========================

  const [activeIndex, setActiveIndex] = useState(null);
  const total = galleryImages.length;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );

  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  // Story maarina lightbox close aaganum
  useEffect(() => {
    setActiveIndex(null);
  }, [storyId]);

  // Keyboard + scroll lock
  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  // =========================
  // Other Stories
  // =========================

  const otherStories = STORIES
    .filter((s) => s.id !== story.id)
    .slice(0, 12);

  // =========================
  // Viewport
  // =========================

  const viewport = {
    once: true,
    amount: 0.15,
  };

  // =========================
  // Intro Animations
  // =========================

  const introTitle = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.94,
      rotate: -1.5,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const introDescription = {
    hidden: {
      opacity: 0,
      x: 70,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.15,
        ease: "easeOut",
      },
    },
  };

  const introTags = {
    hidden: {
      opacity: 0,
      y: 25,
      letterSpacing: "0.04em",
    },

    visible: {
      opacity: 1,
      y: 0,
      letterSpacing: "0.12em",
      transition: {
        duration: 0.7,
        delay: 0.3,
      },
    },
  };

  // =========================
  // Gallery Animation
  // =========================

  const galleryVariants = {
    hidden: (index) => {
      const directions = [
        {
          x: -70,
          y: 40,
          rotate: -3,
        },
        {
          x: 70,
          y: 20,
          rotate: 3,
        },
        {
          x: -40,
          y: 70,
          rotate: 2,
        },
        {
          x: 50,
          y: 60,
          rotate: -2,
        },
      ];

      return {
        opacity: 0,
        scale: 0.88,
        ...directions[index % directions.length],
      };
    },

    visible: (index) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,

      transition: {
        duration: 0.8,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  // =========================
  // Duo Image Animation
  // =========================

  const duoLeft = {
    hidden: {
      opacity: 0,
      x: -90,
      scale: 0.9,
      rotate: -2,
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

  const duoRight = {
    hidden: {
      opacity: 0,
      x: 90,
      scale: 0.9,
      rotate: 2,
    },

    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // =========================
  // More Stories
  // =========================

  const moreCardVariants = {
    hidden: (index) => ({
      opacity: 0,
      y: index % 2 === 0 ? 60 : -40,
      x: index % 3 === 0 ? -35 : index % 3 === 1 ? 0 : 35,
      scale: 0.9,
    }),

    visible: (index) => ({
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  // =========================
  // CTA
  // =========================

  const ctaVariants = {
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

  return (
    <div className="story-detail">

      {/* =========================
          Detail Hero
      ========================= */}

      <Hero
        seeds={[story.image]}
        height={420}
      />


      {/* =========================
          Story Intro
      ========================= */}

      <motion.div
        className="story-detail__intro"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >

        <motion.h1
          className="story-detail__title"
          variants={introTitle}
        >
          {story.title}
        </motion.h1>

        <motion.p
          className="story-detail__desc"
          variants={introDescription}
        >
          Every moment has its own emotion, story, and beauty.
          Our {story.title.toLowerCase()} sessions are captured
          naturally with a focus on real emotions, beautiful
          compositions, and timeless memories.
        </motion.p>

        <motion.div
          className="story-detail__tags"
          variants={introTags}
        >
          {story.tags}
        </motion.div>

      </motion.div>


      {/* =========================
          Story Gallery
      ========================= */}

      <div className="story-detail__gallery">

        <div className="story-detail__grid">

          {galleryImages.map((image, index) => (

            <motion.div
              key={`${story.id}-${index}`}
              className="story-detail__grid-item"
              custom={index}
              variants={galleryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              whileHover={{
                scale: 1.035,
                y: -6,
              }}
              transition={{
                duration: 0.35,
              }}
              onClick={() => setActiveIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              aria-label={`Open ${story.title} image ${index + 1}`}
            >

              <motion.img
                src={image}
                alt={`${story.title} ${index + 1}`}
                initial={{
                  scale: 1.08,
                }}
                whileInView={{
                  scale: 1,
                }}
                viewport={viewport}
                whileHover={{
                  scale: 1.07,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

            </motion.div>

          ))}

        </div>


        {/* =========================
            Large Duo Images
        ========================= */}

        <div className="story-detail__duo">

          <motion.div
            className="story-detail__duo-item"
            variants={duoLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            whileHover={{
              scale: 1.025,
              y: -5,
            }}
            onClick={() => setActiveIndex(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(0);
              }
            }}
            aria-label={`Open ${story.title} image 1`}
          >

            <motion.img
              src={galleryImages[0]}
              alt={story.title}
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.5,
              }}
            />

          </motion.div>


          <motion.div
            className="story-detail__duo-item"
            variants={duoRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            whileHover={{
              scale: 1.025,
              y: -5,
            }}
            onClick={() => setActiveIndex(galleryImages[1] ? 1 : 0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(galleryImages[1] ? 1 : 0);
              }
            }}
            aria-label={`Open ${story.title} image 2`}
          >

            <motion.img
              src={
                galleryImages[1] ||
                galleryImages[0]
              }
              alt={story.title}
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.5,
              }}
            />

          </motion.div>

        </div>


        {/* =========================
            Share
        ========================= */}

        <motion.button
          type="button"
          className="story-detail__share"
          onClick={() => {

            if (navigator.share) {

              navigator.share({
                title: story.title,
                url: window.location.href,
              });

            } else {

              navigator.clipboard?.writeText(
                window.location.href
              );

            }

          }}
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={viewport}
          whileHover={{
            y: -4,
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.94,
          }}
          transition={{
            duration: 0.5,
          }}
        >
          ↗ Share link
        </motion.button>

      </div>


      {/* =========================
          More Stories
      ========================= */}

      <div className="story-detail__more">

        <motion.div
          className="story-detail__more-heading"
          initial={{
            opacity: 0,
            x: -70,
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
          <span>Portrait Stories</span>
        </motion.div>


        <div className="story-detail__more-grid">

          {otherStories.map((s, index) => (

            <motion.button
              key={s.id}
              type="button"
              className="story-detail__more-card"
              custom={index}
              variants={moreCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              onClick={() => {

                if (openStory) {
                  openStory(s.id);
                }

              }}
              whileHover={{
                y: -10,
                scale: 1.025,
              }}
              whileTap={{
                scale: 0.96,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
              }}
            >

              <motion.div
                style={{
                  overflow: "hidden",
                }}
              >

                <motion.img
                  src={s.image}
                  alt={s.title}
                  whileHover={{
                    scale: 1.08,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

              </motion.div>

              <motion.h4
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={viewport}
                transition={{
                  duration: 0.5,
                  delay: 0.15,
                }}
              >
                {s.title}
              </motion.h4>

              <motion.div
                className="story-detail__more-tags"
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -15 : 15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={viewport}
                transition={{
                  duration: 0.45,
                  delay: 0.25,
                }}
              >
                {s.tags}
              </motion.div>

            </motion.button>

          ))}

        </div>

      </div>


      {/* =========================
          Contact CTA
      ========================= */}

      <motion.div
        className="story-detail__cta"
        variants={ctaVariants}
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
              duration: 0.65,
            }}
          >
            Want Your Story Captured?
          </motion.h3>

          <motion.p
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
            Get in touch with us to plan your
            {` ${story.title.toLowerCase()}`} session.
          </motion.p>

        </motion.div>


        {/* CTA Button */}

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


      {/* =========================
          Lightbox
      ========================= */}

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
            >
              ✕
            </button>

            <div className="lightbox__counter">
              {activeIndex + 1} / {total}
            </div>

            {total > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
              >
                ‹
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                className="lightbox__img"
                src={galleryImages[activeIndex]}
                alt={`${story.title} ${activeIndex + 1}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -80) showNext();
                  else if (info.offset.x > 80) showPrev();
                }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
              >
                ›
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}