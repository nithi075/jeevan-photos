/* =============================================
   Kothari Studio — Testimonials
   3 rotating sets of 3 reviews
   ============================================= */

import { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    body: 'Kothari Studio beautifully captured every emotion and little detail of our wedding. From the pre-wedding shoot to the wedding day, the entire team was professional, warm, and incredibly creative. Every photograph feels timeless and brings back the emotions of our special day.',
    couple: 'Theebica + Purushoth',
  },
  {
    id: 2,
    body: 'Choosing Kothari Studio for our engagement, reception, and wedding was one of the best decisions we made. The team understood exactly what we wanted and captured every moment so naturally. The photographs and videos turned out absolutely beautiful.',
    couple: 'Jeevitha + Pawan',
  },
  {
    id: 3,
    body: 'We had such a wonderful experience with Kothari Studio. The team made us feel completely comfortable throughout our pre-wedding shoot and wedding celebrations. Their attention to detail, creativity, and professionalism truly stood out.',
    couple: 'Pratibha + Ashwanth',
  },
  {
    id: 4,
    body: 'From our first conversation to the final delivery, Kothari Studio made the entire experience seamless. The team was friendly, patient, and incredibly talented. Every photograph was beautifully composed, and our wedding album is something we will treasure forever.',
    couple: 'Pooja + Raveen',
  },
  {
    id: 5,
    body: 'Kothari Studio did an amazing job capturing the essence of our celebration. They went beyond simply taking photographs — they captured the emotions, laughter, and little moments that made our wedding truly ours. We absolutely loved the final results.',
    couple: 'Divyashree + Narayanan',
  },
  {
    id: 6,
    body: 'We truly appreciate the effort and patience shown by the Kothari Studio team throughout our wedding. They knew exactly how to capture beautiful candid moments while making everyone feel relaxed. The quality of the photographs and videos was exceptional.',
    couple: 'Subathra + Animesh',
  },
  {
    id: 7,
    body: 'The candid and traditional photography by Kothari Studio was simply exceptional. Every important moment was captured beautifully without ever feeling forced. The cinematography was stunning and brought our wedding memories to life in the most beautiful way.',
    couple: 'Nivya + Manoj',
  },
  {
    id: 8,
    body: 'Our experience with Kothari Studio from the pre-wedding shoot to the wedding was smooth and memorable. The team brought so much creativity and energy to every session. The photographs, films, and reels exceeded our expectations. We would happily recommend them to anyone.',
    couple: 'Aishwarya + Rahul',
  },
  {
    id: 9,
    body: 'Kothari Studio did an outstanding job capturing our wedding. We were extremely happy with both the photographs and videos, especially the wedding film. The entire team was professional, patient, and dedicated throughout the celebrations. Every frame feels special to us.',
    couple: 'Amrin + Saleem Pasha',
  },
]

/* Group into pages of 3 */
const pages = [
  testimonials.slice(0, 3),
  testimonials.slice(3, 6),
  testimonials.slice(6, 9),
]

export default function Testimonials() {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState('next')

  const goTo = (index, dir) => {
    setDirection(dir)
    setPage(index)
  }

  const handlePrev = () => {
    goTo(
      (page - 1 + pages.length) % pages.length,
      'prev'
    )
  }

  const handleNext = () => {
    goTo(
      (page + 1) % pages.length,
      'next'
    )
  }

  return (
    <section
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="testimonials__container">

        {/* Section Heading */}
        <span
          className="section-label"
          id="testimonials-heading"
        >
          Love, In Their Words
        </span>

        <h2 className="testimonials__heading">
          Memories They’ll Treasure Forever
        </h2>

        {/* Testimonials Slider */}
        <div className="testimonials__row">

          {/* Previous Button */}
          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--prev"
            onClick={handlePrev}
            aria-label="Previous testimonials"
          >
            ←
          </button>

          {/* Testimonials Grid */}
          <div
            className="testimonials__grid"
            key={page}
            data-direction={direction}
          >
            {pages[page].map((t) => (
              <article
                key={t.id}
                className="testimonial-card"
              >
                {/* Quote Mark */}
                <span
                  className="testimonial-card__quote"
                  aria-hidden="true"
                >
                  "
                </span>

                {/* Review */}
                <p className="testimonial-card__body">
                  {t.body}
                </p>

                {/* Couple Name */}
                <footer className="testimonial-card__footer">
                  <p className="testimonial-card__couple">
                    {t.couple}
                  </p>
                </footer>
              </article>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--next"
            onClick={handleNext}
            aria-label="Next testimonials"
          >
            →
          </button>

        </div>

        {/* Page Dots */}
        <div
          className="testimonials__dots"
          role="tablist"
          aria-label="Testimonial pages"
        >
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`testimonials__dot${
                i === page
                  ? ' testimonials__dot--active'
                  : ''
              }`}
              onClick={() =>
                goTo(
                  i,
                  i > page ? 'next' : 'prev'
                )
              }
              role="tab"
              aria-selected={i === page}
              aria-label={`Testimonials page ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}