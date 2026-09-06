
import React, { useState } from "react";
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
        <img
          src={contactImage}
          alt="Contact"
          className="contact__image"
        />

        <div>
          <h2 className="contact__heading">Get in Touch</h2>

          <p className="contact__text">
            Portrait sessions for product, advertising, brand, and business
            work — tell a little about what you have in mind.
          </p>

          {sent ? (
            <p className="contact__sent">
              Message sent. Expect a reply within a day.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();

                if (!form.name || !form.contact || !form.message) return;

                setSent(true);
              }}
              className="contact__form"
            >
              <input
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
              />

              <input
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
              />

              <textarea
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
              />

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
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

