
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "../../data/content";
import "./FAQ.css";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  // =========================
  // Animation Settings
  // =========================

  const viewport = {
    once: true,
    amount: 0.2,
  };

  const introVariants = {
    hidden: {
      opacity: 0,
      x: -70,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      x: 60,
      y: 20,
    },

    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.75,
        delay: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: (i) => ({
      opacity: 0,
      x: i % 2 === 0 ? -45 : 45,
      y: 20,
    }),

    visible: (i) => ({
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.65,
        delay: i * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <motion.div
      className="faq"
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >

      {/* =========================
          FAQ INTRO
      ========================= */}

      <motion.div className="faq__intro">

        <motion.h2
          className="faq__heading"
          variants={introVariants}
        >
          FAQ
        </motion.h2>

        <motion.p
          className="faq__text"
          variants={textVariants}
        >
          Have a question? Reach out via any of the social platforms
          in the footer and expect a reply within a day.
        </motion.p>

      </motion.div>


      {/* =========================
          FAQ ITEMS
      ========================= */}

      <div>

        {FAQS.map((f, i) => (

          <motion.div
            key={f.q}
            className="faq__item"
            custom={i}
            variants={itemVariants}
            whileHover={{
              x: 4,
            }}
            transition={{
              duration: 0.25,
            }}
          >

            {/* =========================
                QUESTION
            ========================= */}

            <motion.button
              type="button"
              onClick={() =>
                setOpen(open === i ? null : i)
              }
              className="faq__question"
              whileTap={{
                scale: 0.985,
              }}
            >

              <motion.span
                animate={{
                  x: open === i ? 5 : 0,
                }}
                transition={{
                  duration: 0.25,
                }}
              >
                {f.q}
              </motion.span>


              {/* Toggle */}

              <motion.span
                className="faq__toggle"
                animate={{
                  rotate: open === i ? 180 : 0,
                  scale: open === i ? 1.15 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
              >
                {open === i ? "–" : "+"}
              </motion.span>

            </motion.button>


            {/* =========================
                ANSWER
            ========================= */}

            <AnimatePresence initial={false}>

              {open === i && (

                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                  transition={{
                    height: {
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: 0.3,
                    },
                  }}
                  style={{
                    overflow: "hidden",
                  }}
                >

                  <motion.p
                    className="faq__answer"
                    initial={{
                      y: -12,
                    }}
                    animate={{
                      y: 0,
                    }}
                    exit={{
                      y: -8,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    {f.a}
                  </motion.p>

                </motion.div>

              )}

            </AnimatePresence>

          </motion.div>

        ))}

      </div>

    </motion.div>
  );
}

