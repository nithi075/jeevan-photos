
import React, { useEffect, useState } from "react";
import "./Hero.css";

import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
import hero5 from "../../assets/hero5.jpg";
import hero6 from "../../assets/hero6.jpg";

const heroImages = [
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
  height = 560,
}) {
  const [current, setCurrent] = useState(0);

  // Auto change every 5 seconds
  useEffect(() => {
    if (heroImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  return (
    <div className="hero-wrapper">
      {/* Image */}
      <div className="hero" style={{ height }}>
        {/* Stacked slides for smooth crossfade */}
        {heroImages.map((image, index) => (
          <div
            key={image}
            className="hero__slide"
            style={{
              backgroundImage: `
                linear-gradient(
                  180deg,
                  rgba(0,0,0,0.25),
                  rgba(0,0,0,0.4)
                ),
                url(${image})
              `,
              opacity: index === current ? 1 : 0,
            }}
          />
        ))}

        {(eyebrow || title || subtitle) && (
          <div className="hero__content">
            {eyebrow && (
              <div className="hero__eyebrow">{eyebrow}</div>
            )}

            {title && (
              <h1 className="hero__title">{title}</h1>
            )}

            {subtitle && (
              <p className="hero__subtitle">{subtitle}</p>
            )}
          </div>
        )}
      </div>

      {/* Controls bar */}
      {heroImages.length > 1 && (
        <div className="hero__controls">
          <button
            className="hero__arrow hero__arrow--left"
            onClick={prevSlide}
            aria-label="Previous image"
          >
            ←
          </button>

          <div className="hero__counter">
            <span className="hero__line" />

            <span>
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(heroImages.length).padStart(2, "0")}
            </span>

            <span className="hero__line" />
          </div>

          <button
            className="hero__arrow hero__arrow--right"
            onClick={nextSlide}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

