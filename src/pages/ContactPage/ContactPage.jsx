
import React, { useState } from "react";
import { motion } from "framer-motion";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import "./ContactPage.css";

// Hero Images
import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
import hero5 from "../../assets/hero5.jpg";
import hero6 from "../../assets/hero6.jpg";

// Contact Image
import contactImage from "../../assets/contact.jpg";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const viewport = {
    once: true,
    amount: 0.2,
  };

  // Different animation styles
  const imageReveal = {
    hidden: {
      opacity: 0,
      x: -80,
      scale: 0.92,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const headingReveal = {
    hidden: {
      opacity: 0,
      x: 70,
      rotate: 2,
    },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const textReveal = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.15,
      },
    },
  };

  const formReveal = {
    hidden: {
      opacity: 0,
      x: 45,
      scale: 0.97,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const locationInfoReveal = {
    hidden: {
      opacity: 0,
      x: -70,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.85,
        ease: "easeOut",
      },
    },
  };

  const mapReveal = {
    hidden: {
      opacity: 0,
      x: 80,
      scale: 0.94,
      rotateY: 8,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div>
      {/* Hero Slider */}
      <Hero
        seeds={[
          hero1,
          hero2,
          hero3,
          hero4,
          hero5,
          hero6,
        ]}
        height={420}
      />

      {/* Contact Section */}
      <div className="contact__wrap">
        {/* Contact Image */}
        <motion.img
          src={contactImage}
          alt="Contact"
          className="contact__image"
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          whileHover={{
            scale: 1.025,
            transition: {
              duration: 0.4,
            },
          }}
        />

        <div>
          {/* Heading */}
          <motion.h2
            className="contact__heading"
            variants={headingReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            Get in Touch
          </motion.h2>

          {/* Description */}
          <motion.p
            className="contact__text"
            variants={textReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            Portrait sessions for product, advertising, brand, and business
            work — tell a little about what you have in mind.
          </motion.p>

          {sent ? (
            <motion.p
              className="contact__sent"
              initial={{
                opacity: 0,
                scale: 0.85,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                ease: "backOut",
              }}
            >
              Message sent. Expect a reply within a day.
            </motion.p>
          ) : (
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();

                if (!form.name || !form.contact || !form.message) return;

                setSent(true);
              }}
              className="contact__form"
              variants={formReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {/* Name */}
              <motion.input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="contact__input"
                whileFocus={{
                  scale: 1.015,
                  x: 4,
                }}
                transition={{
                  duration: 0.2,
                }}
              />

              {/* Contact */}
              <motion.input
                type="text"
                placeholder="Your phone or email"
                value={form.contact}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: e.target.value,
                  })
                }
                className="contact__input"
                whileFocus={{
                  scale: 1.015,
                  x: 4,
                }}
                transition={{
                  duration: 0.2,
                }}
              />

              {/* Message */}
              <motion.textarea
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                className="contact__textarea"
                whileFocus={{
                  scale: 1.01,
                  x: 4,
                }}
                transition={{
                  duration: 0.2,
                }}
              />

              {/* Send Button */}
              <motion.div
                whileHover={{
                  y: -4,
                  scale: 1.03,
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
                  alignSelf: "flex-start",
                }}
              >
                <Btn
                  style={{
                    background: "#29564E",
                    color: "#fff",
                    alignSelf: "flex-start",
                  }}
                  type="submit"
                >
                  Send
                </Btn>
              </motion.div>
            </motion.form>
          )}
        </div>
      </div>

      {/* Location Section */}
      <section className="location__section">
        <div className="location__content">
          {/* Location Information */}
          <motion.div
            className="location__info"
            variants={locationInfoReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.span
              className="location__label"
              initial={{
                opacity: 0,
                letterSpacing: "0.05em",
              }}
              whileInView={{
                opacity: 1,
                letterSpacing: "0.18em",
              }}
              viewport={viewport}
              transition={{
                duration: 0.8,
              }}
            >
              VISIT US
            </motion.span>

            <motion.h2
              className="location__heading"
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.95,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={viewport}
              transition={{
                duration: 0.75,
                delay: 0.1,
              }}
            >
              Our Location
            </motion.h2>

            <motion.p
              className="location__text"
              initial={{
                opacity: 0,
                x: 35,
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
              Come visit us at Jeevan Fine Art Photography. We’d love to
              welcome you and discuss your photography requirements.
            </motion.p>

            <motion.h3
              className="location__place"
              initial={{
                opacity: 0,
                x: -30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={viewport}
              transition={{
                duration: 0.65,
                delay: 0.3,
              }}
            >
              Jeevan Fine Art Photography
            </motion.h3>

            <motion.p
              className="location__address"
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
                duration: 0.6,
                delay: 0.4,
              }}
            >
              Coimbatore, Tamil Nadu
            </motion.p>
          </motion.div>

          {/* Google Map */}
          <motion.div
            className="location__map"
            variants={mapReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            whileHover={{
              scale: 1.015,
            }}
            transition={{
              duration: 0.35,
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.749274615733!2d76.9390781748258!3d11.279832088901161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8ef33ca6343a1%3A0xcd9d925a51548386!2sJeevan%20Fine%20Art%20Photography!5e0!3m2!1sen!2sin!4v1788882026356!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Jeevan Fine Art Photography Location"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

