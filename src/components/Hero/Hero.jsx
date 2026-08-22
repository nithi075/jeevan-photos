import { useState, useEffect } from 'react'
import './Hero.css'

import hero1 from '../../assets/hero1.jpg'
import hero2 from '../../assets/hero2.jpg'
import hero3 from '../../assets/hero3.jpg'
import hero4 from '../../assets/hero4.jpg'
import hero5 from '../../assets/hero5.jpg'
import hero6 from '../../assets/hero6.jpg'

const slides = [
  {
    id: 1,
    src: hero1,
    alt: 'Kothari Studio — creative portrait photography',
  },
  {
    id: 2,
    src: hero2,
    alt: 'Kothari Studio — professional model photography',
  },
  {
    id: 3,
    src: hero3,
    alt: 'Kothari Studio — product photography',
  },
  {
    id: 4,
    src: hero4,
    alt: 'Kothari Studio — fashion and lifestyle photography',
  },
  {
    id: 5,
    src: hero5,
    alt: 'Kothari Studio — event photography',
  },
  {
    id: 6,
    src: hero6,
    alt: 'Kothari Studio — creative brand photography',
  },
]

const INTERVAL = 5000

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return

    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, INTERVAL)

    return () => clearInterval(id)
  }, [paused])

  const goTo = (i) => {
    setCurrent(i)
    setPaused(true)

    setTimeout(() => {
      setPaused(false)
    }, INTERVAL * 2)
  }

  return (
    <section
      className="hero"
      aria-label="Kothari Studio photography slideshow"
    >

      {/* =========================================
          Slides
          ========================================= */}
      <div className="hero__slides">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`hero__slide${
              i === current
                ? ' hero__slide--active'
                : ''
            }`}
            aria-hidden={i !== current}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="hero__slide-img"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* =========================================
          Dark Overlay
          ========================================= */}
      <div
        className="hero__overlay"
        aria-hidden="true"
      />

      {/* =========================================
          Hero Content
          ========================================= */}
      <div className="hero__content">

        <p className="hero__eyebrow">
          Freelance Photographer • Creative • Visual Storyteller
        </p>

        <h1 className="hero__heading">
          Creating Images
          <br />
          That Make An Impact
        </h1>

        <p className="hero__description">
          From portraits and model shoots to product photography,
          fashion, brands, and events — I create bold, authentic,
          and visually striking photographs that bring your ideas
          to life.
        </p>

        <a
          href="#contact"
          className="btn btn-light hero__cta"
        >
          Let’s Work Together
        </a>

      </div>

      {/* =========================================
          Slide Navigation Dots
          ========================================= */}
      <div
        className="hero__dots"
        role="tablist"
        aria-label="Photography portfolio slides"
      >
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`hero__dot${
              i === current
                ? ' hero__dot--active'
                : ''
            }`}
            onClick={() => goTo(i)}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* =========================================
          Scroll Hint
          ========================================= */}
      <div
        className="hero__scroll-hint"
        aria-hidden="true"
      >
        <span className="hero__scroll-line" />
      </div>

    </section>
  )
}