
import React from "react";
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
  // Other Stories
  // =========================

  const otherStories = STORIES
    .filter((s) => s.id !== story.id)
    .slice(0, 12);

  return (
    <div>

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

      <div className="story-detail__intro">

        <h1 className="story-detail__title">
          {story.title}
        </h1>

        <p className="story-detail__desc">
          Every moment has its own emotion, story, and beauty.
          Our {story.title.toLowerCase()} sessions are captured
          naturally with a focus on real emotions, beautiful
          compositions, and timeless memories.
        </p>

        <div className="story-detail__tags">
          {story.tags}
        </div>

      </div>

      {/* =========================
          Story Gallery
      ========================= */}

      <div className="story-detail__gallery">

        <div className="story-detail__grid">

          {galleryImages.map((image, index) => (
            <div
              key={`${story.id}-${index}`}
              className="story-detail__grid-item"
            >

              <img
                src={image}
                alt={`${story.title} ${index + 1}`}
              />

            </div>
          ))}

        </div>

        {/* =========================
            Large Duo Images
        ========================= */}

        <div className="story-detail__duo">

          <div className="story-detail__duo-item">

            <img
              src={galleryImages[0]}
              alt={story.title}
            />

          </div>

          <div className="story-detail__duo-item">

            <img
              src={
                galleryImages[1] ||
                galleryImages[0]
              }
              alt={story.title}
            />

          </div>

        </div>

        {/* =========================
            Share
        ========================= */}

        <button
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
        >
          ↗ Share link
        </button>

      </div>

      {/* =========================
          More Stories
      ========================= */}

      <div className="story-detail__more">

        <div className="story-detail__more-heading">
          <span>Portrait Stories</span>
        </div>

        <div className="story-detail__more-grid">

          {otherStories.map((s) => (

            <button
              key={s.id}
              type="button"
              className="story-detail__more-card"
              onClick={() => {

                if (openStory) {
                  openStory(s.id);
                }

              }}
            >

              <img
                src={s.image}
                alt={s.title}
              />

              <h4>
                {s.title}
              </h4>

              <div className="story-detail__more-tags">
                {s.tags}
              </div>

            </button>

          ))}

        </div>

      </div>

      {/* =========================
          Contact CTA
      ========================= */}

      <div className="story-detail__cta">

        <div>

          <h3>
            Want Your Story Captured?
          </h3>

          <p>
            Get in touch with us to plan your
            {` ${story.title.toLowerCase()}`} session.
          </p>

        </div>

        <Btn onClick={() => setPage("contact")}>
          Inquire About a Shoot
        </Btn>

      </div>

    </div>
  );
}

