import React, { useState } from "react";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import { img } from "../../data/theme";
import "./ContactPage.css";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  return (
    <div>
      {/* Plain 6 Image Hero Slider */}
      <Hero
        seeds={[
          "contact-hero-1",
          "contact-hero-2",
          "contact-hero-3",
          "contact-hero-4",
          "contact-hero-5",
          "contact-hero-6",
        ]}
        height={420}
      />

      <div className="contact__wrap">
        <img
          src={img("contact-cat", 500, 500)}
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
                  background: "#4d5b3e",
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