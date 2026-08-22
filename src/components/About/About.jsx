import './About.css'

import video1 from '../../assets/about1.mp4'
import video2 from '../../assets/about2.mp4'

export default function About() {
  return (
    <section
      className="about"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about__container">

        {/* ---- Video Column ---- */}
        <div className="about__images">

          <div className="about__img-primary">
            <video
              className="about__video"
              autoPlay
              muted
              loop
              playsInline
            >
              <source
                src={video1}
                type="video/mp4"
              />
            </video>
          </div>

          <div className="about__img-secondary">
            <video
              className="about__video"
              autoPlay
              muted
              loop
              playsInline
            >
              <source
                src={video2}
                type="video/mp4"
              />
            </video>
          </div>

          <span
            className="about__frame"
            aria-hidden="true"
          />

        </div>

        {/* ---- Text Column ---- */}
        <div className="about__text">

          <span className="section-label">
            Meet Kothari Studio
          </span>

          <h2
            className="about__heading"
            id="about-heading"
          >
            Turning Ideas Into
            <br />
            Visual Stories
          </h2>

          <p className="about__body">
            Kothari Studio is a freelance photography and
            iPhone content creation studio based in Chennai.
            We create clean, creative, and impactful visuals
            for individuals, brands, creators, and businesses.
          </p>

          <p className="about__body">
            From model and portrait shoots to product
            photography, lifestyle content, brand campaigns,
            and indoor or outdoor sessions, every shoot is
            approached with a focus on natural expressions,
            creative direction, and attention to detail.
          </p>

          <p className="about__body">
            With 65+ shoots and experience working with
            brands and creators, our goal is simple —
            to create photographs and content that look
            authentic, feel premium, and make your story
            stand out.
          </p>

          {/* Services */}
          <div className="about__services">

            <span className="about__service">
              Portraits
            </span>

            <span className="about__service">
              Model Shoots
            </span>

            <span className="about__service">
              Product Shoots
            </span>

            <span className="about__service">
              iPhone Content
            </span>

            <span className="about__service">
              Brand Content
            </span>

            <span className="about__service">
              Indoor & Outdoor
            </span>

          </div>

          <a
            href="#contact"
            className="btn about__cta"
          >
            Let’s Work Together

            <span
              className="about__cta-arrow"
              aria-hidden="true"
            >
              →
            </span>
          </a>

        </div>

      </div>
    </section>
  )
}