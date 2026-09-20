
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV } from "../../data/content";
import "./Header.css";

import logo from "../../assets/logo1.png";
import logo2 from "../../assets/logo.png";

export default function Header({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    setPage(id);
    setMenuOpen(false);
  };

  // =========================
  // Header Animation
  // =========================

  const headerVariants = {
    hidden: {
      opacity: 0,
      y: -35,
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

  // =========================
  // Logo Animation
  // =========================

  const logoVariants = {
    hidden: {
      opacity: 0,
      x: -45,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        delay: 0.15,
        ease: "easeOut",
      },
    },
  };

  // =========================
  // Navigation Animation
  // =========================

  const navContainerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.25,
      },
    },
  };

  const navItemVariants = {
    hidden: {
      opacity: 0,
      y: -18,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
  };

  // =========================
  // Mobile Menu
  // =========================

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },

    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        when: "beforeChildren",
        staggerChildren: 0.08,
      },
    },
  };

  const mobileLinkVariants = {
    closed: {
      opacity: 0,
      x: 50,
      rotate: 2,
    },

    open: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const socialVariants = {
    closed: {
      opacity: 0,
      y: 25,
      scale: 0.7,
    },

    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: "backOut",
      },
    },
  };

  return (
    <>
      {/* =========================
          HEADER
      ========================= */}

      <motion.header
        className={`site-header ${
          menuOpen ? "site-header--menu-open" : ""
        }`}
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >

        {/* =========================
            LOGO
        ========================= */}

        <motion.button
          type="button"
          onClick={() => handleNavigation("home")}
          className="site-header__logo"
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          whileHover={{
            x: 4,
          }}
          whileTap={{
            scale: 0.96,
          }}
          aria-label="Jeevan Fine Art Photography - Home"
        >

          {/* DESKTOP LOGO */}
          <img
            src={logo}
            alt="Jeevan Fine Art Photography"
            className="site-header__logo-image site-header__logo-image--desktop"
          />

          {/* MOBILE LOGO */}
          <img
            src={logo2}
            alt="Jeevan Fine Art Photography"
            className="site-header__logo-image site-header__logo-image--mobile"
          />

        </motion.button>


        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}

        <motion.nav
          className="site-header__nav"
          variants={navContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {NAV.map((n) => (
            <motion.button
              type="button"
              key={n.id}
              onClick={() => handleNavigation(n.id)}
              className={
                "site-header__link" +
                (page === n.id
                  ? " site-header__link--active"
                  : "")
              }
              variants={navItemVariants}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.94,
              }}
            >
              {n.label}

              {/* Animated Active Line */}

              {page === n.id && (
                <motion.span
                  className="site-header__active-line"
                  layoutId="header-active-line"
                  initial={{
                    scaleX: 0,
                  }}
                  animate={{
                    scaleX: 1,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                />
              )}
            </motion.button>
          ))}
        </motion.nav>


        {/* =========================
            MOBILE HAMBURGER
        ========================= */}

        <motion.button
          type="button"
          className="site-header__hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          whileTap={{
            scale: 0.85,
          }}
          whileHover={{
            scale: 1.05,
          }}
        >

          <motion.span
            animate={{
              rotate: menuOpen ? 45 : 0,
              y: menuOpen ? 7 : 0,
            }}
            transition={{
              duration: 0.25,
            }}
          />

          <motion.span
            animate={{
              opacity: menuOpen ? 0 : 1,
              x: menuOpen ? 10 : 0,
            }}
            transition={{
              duration: 0.2,
            }}
          />

          <motion.span
            animate={{
              rotate: menuOpen ? -45 : 0,
              y: menuOpen ? -7 : 0,
            }}
            transition={{
              duration: 0.25,
            }}
          />

        </motion.button>

      </motion.header>


      {/* =================================================
          MOBILE MENU
      ================================================= */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu mobile-menu--open"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            aria-hidden={!menuOpen}
          >

            {/* =========================
                CLOSE BUTTON
            ========================= */}

            <motion.button
              type="button"
              className="mobile-menu__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              initial={{
                opacity: 0,
                rotate: -90,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.5,
                delay: 0.15,
                ease: "backOut",
              }}
              whileHover={{
                rotate: 90,
                scale: 1.1,
              }}
              whileTap={{
                scale: 0.85,
              }}
            >
              ×
            </motion.button>


            {/* =========================
                MOBILE NAVIGATION
            ========================= */}

            <motion.nav
              className="mobile-menu__nav"
              initial="closed"
              animate="open"
            >
              {NAV.map((n) => (
                <motion.button
                  type="button"
                  key={n.id}
                  onClick={() => handleNavigation(n.id)}
                  className={
                    page === n.id
                      ? "mobile-menu__link mobile-menu__link--active"
                      : "mobile-menu__link"
                  }
                  variants={mobileLinkVariants}
                  whileHover={{
                    x: 10,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                >
                  {n.label}

                  {page === n.id && (
                    <motion.span
                      className="mobile-menu__active-line"
                      layoutId="mobile-active-line"
                      initial={{
                        scaleX: 0,
                      }}
                      animate={{
                        scaleX: 1,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.nav>


            {/* =================================================
                SOCIAL ICONS
            ================================================= */}

            <motion.div
              className="mobile-menu__socials"
              initial="closed"
              animate="open"
            >

              {/* WHATSAPP */}

              <motion.a
                href="https://wa.me/919944463204"
                aria-label="WhatsApp"
                className="mobile-menu__social mobile-menu__social--whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                variants={socialVariants}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: -4,
                }}
                whileTap={{
                  scale: 0.88,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M20.5 3.5A11.7 11.7 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6.1-3.5-8.3ZM12.1 21.6c-1.7 0-3.4-.5-4.9-1.3l-.4-.2-3.9 1 1-3.8-.3-.4a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.5 5.6 4.9 2 .9 2.8 1 3.8.8.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.1.1-1.3-.2-.2-.4-.3-.7-.4Z"
                  />
                </svg>
              </motion.a>


              {/* INSTAGRAM */}

              <motion.a
                href="https://www.instagram.com/jeevan_wedding"
                aria-label="Instagram"
                className="mobile-menu__social mobile-menu__social--instagram"
                target="_blank"
                rel="noopener noreferrer"
                variants={socialVariants}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: 4,
                }}
                whileTap={{
                  scale: 0.88,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </motion.a>


              {/* YOUTUBE */}

              <motion.a
                href="#youtube"
                aria-label="YouTube"
                className="mobile-menu__social mobile-menu__social--youtube"
                variants={socialVariants}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: -4,
                }}
                whileTap={{
                  scale: 0.88,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a31 31 0 0 0 .5-5.8A31 31 0 0 0 23.5 6.2ZM9.6 15.9V8.1l6.3 3.9-6.3 3.9Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.a>


              {/* PINTEREST */}

              <motion.a
                href="#pinterest"
                aria-label="Pinterest"
                className="mobile-menu__social mobile-menu__social--pinterest"
                variants={socialVariants}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: 4,
                }}
                whileTap={{
                  scale: 0.88,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2a10 10 0 0 0-3.6 19.3c-.1-1.6 0-3.5.4-5.1l1.1-4.6s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.8 1.5 1.7 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2 3.2-4.9 0-2.6-1.9-4.4-4.6-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.3 1.9.8 2.4.1.1.1.2.1.4l-.3 1.1c-.1.4-.4.5-.7.3-1.3-.6-2.1-2.5-2.1-4.1 0-3.4 2.5-6.6 7.3-6.6 3.8 0 6.8 2.7 6.8 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.6-1.3l-.7 2.6c-.3 1.1-1 2.5-1.5 3.4.9.3 1.8.5 2.8.5A10 10 0 1 0 12 2Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.a>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

