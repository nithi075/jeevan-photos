import React from "react";
import Hero from "../../components/Hero/Hero";
import { img } from "../../data/theme";
import { STORIES } from "../../data/content";
import "./StoryDetailPage.css";

export default function StoryDetailPage({ storyId, setPage, openStory }) {
  const story = STORIES.find((s) => s.id === storyId) || STORIES[0];

  const galleryImages = Array.from({ length: 9 }).map(
    (_, i) => `${story.seed}-g${i + 1}`
  );

  const otherStories = STORIES.filter((s) => s.id !== story.id).slice(0, 12);

  return (
    <div>
      <Hero seeds={[`${story.seed}-hero`]} height={420} />

      <div className="story-detail__intro">
        <h1 className="story-detail__title">{story.title}</h1>

        <p className="story-detail__desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
          enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur. Excepteur sint occaecat cupidatat non proident,
          sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>

      <div className="story-detail__gallery">
        <div className="story-detail__grid">
          {galleryImages.map((seed) => (
            <div key={seed} className="story-detail__grid-item">
              <img src={img(seed, 500, 620)} alt={story.title} />
            </div>
          ))}
        </div>

        <div className="story-detail__duo">
          <div className="story-detail__duo-item">
            <img src={img(`${story.seed}-duo1`, 700, 900)} alt={story.title} />
          </div>
          <div className="story-detail__duo-item">
            <img src={img(`${story.seed}-duo2`, 700, 900)} alt={story.title} />
          </div>
        </div>

        <button
          type="button"
          className="story-detail__share"
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: story.title, url: window.location.href });
            } else {
              navigator.clipboard?.writeText(window.location.href);
            }
          }}
        >
          ↗ Share link
        </button>
      </div>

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
              onClick={() => openStory(s.id)}
            >
              <img src={img(s.seed, 460, 340)} alt={s.title} />
              <h4>{s.title}</h4>
              <div className="story-detail__more-tags">{s.tags}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}