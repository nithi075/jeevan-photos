import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "../../components/Hero/Hero";
import Btn from "../../components/Btn/Btn";
import { STORIES } from "../StoriesPage/StoriesPage";
import video1 from "../../assets/video1.mp4";
import video2 from "../../assets/video2.mp4";
import video3 from "../../assets/video3.mp4";
import video4 from "../../assets/video4.mp4";
import "./StoryDetailPage.css";


/* =========================================================
   MASONRY HELPERS
========================================================= */

/* number of columns based on screen width */

function useColumnCount() {

  const get = () => {
    if (typeof window === "undefined") return 3;
    return window.innerWidth < 1100 ? 2 : 3;
  };

  const [count, setCount] = useState(get);

  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return count;
}


/* read natural image ratio so columns stay balanced */

function useAspects(images) {

  const [aspects, setAspects] = useState({});

  useEffect(() => {

    let cancelled = false;

    images.forEach((src) => {

      const img = new Image();

      img.onload = () => {
        if (cancelled) return;

        setAspects((prev) =>
          prev[src]
            ? prev
            : { ...prev, [src]: img.naturalWidth / img.naturalHeight }
        );
      };

      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [images]);

  return aspects;
}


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
  // (duplicate images removed)
  // =========================

  // Wedding videos are inserted between the photos.
  // Other story galleries remain image-only.
  const galleryItems = useMemo(() => {
    const images = [...new Set(story.gallery || [story.image])].map((src, index) => ({
      type: "image",
      src,
      id: `image-${index}`,
    }));

    if (story.id !== "wedding") return images;

    const videos = [
      { type: "video", src: video1, id: "wedding-video-1", label: "Wedding film 1" },
      { type: "video", src: video2, id: "wedding-video-2", label: "Wedding film 2" },
      { type: "video", src: video3, id: "wedding-video-3", label: "Wedding film 3" },
      { type: "video", src: video4, id: "wedding-video-4", label: "Wedding film 4" },
    ];

    const result = [];
    const insertAfter = [6, 13, 20, 27];

    images.forEach((item, index) => {
      result.push(item);
      if (insertAfter.includes(index + 1) && videos.length) {
        result.push(videos.shift());
      }
    });

    // If the gallery has fewer images than expected, still include all videos.
    result.push(...videos);
    return result;
  }, [story]);

  // =========================
  // Masonry Columns
  // left-to-right, next image always goes
  // into the shortest column
  // =========================

  const columnCount = useColumnCount();

  const galleryImageSources = useMemo(
    () => galleryItems.filter((item) => item.type === "image").map((item) => item.src),
    [galleryItems]
  );
  const aspects = useAspects(galleryImageSources);

  const columns = useMemo(() => {

    const cols = Array.from({ length: columnCount }, () => ({
      height: 0,
      items: [],
    }));

    galleryItems.forEach((item, index) => {

      const ratio = item.type === "video" ? 16 / 9 : (aspects[item.src] || 1.5);

      let target = cols[0];

      cols.forEach((c) => {
        if (c.height < target.height - 0.001) target = c;
      });

      target.items.push({ item, index });

      target.height += 1 / ratio;
    });

    return cols;

  }, [galleryItems, aspects, columnCount]);

  // =========================
  // Lightbox
  // =========================

  const [activeIndex, setActiveIndex] = useState(null);
  const total = galleryItems.length;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );

  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  // Story maarina lightbox close aaganum
  useEffect(() => {
    setActiveIndex(null);
  }, [storyId]);

  // Keyboard + scroll lock
  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  // =========================
  // Other Stories
  // =========================

  const otherStories = STORIES
    .filter((s) => s.id !== story.id)
    .slice(0, 12);

  // =========================
  // Viewport
  // =========================

  const viewport = {
    once: true,
    amount: 0.15,
  };

  // =========================
  // Intro Animations
  // =========================

  const introTitle = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.94,
      rotate: -1.5,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const introDescription = {
    hidden: {
      opacity: 0,
      x: 70,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.15,
        ease: "easeOut",
      },
    },
  };

  const introTags = {
    hidden: {
      opacity: 0,
      y: 25,
      letterSpacing: "0.04em",
    },

    visible: {
      opacity: 1,
      y: 0,
      letterSpacing: "0.12em",
      transition: {
        duration: 0.7,
        delay: 0.3,
      },
    },
  };

  // =========================
  // More Stories
  // =========================

  const moreCardVariants = {
    hidden: (index) => ({
      opacity: 0,
      y: index % 2 === 0 ? 60 : -40,
      x: index % 3 === 0 ? -35 : index % 3 === 1 ? 0 : 35,
      scale: 0.9,
    }),

    visible: (index) => ({
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  // =========================
  // CTA
  // =========================

  const ctaVariants = {
    hidden: {
      opacity: 0,
      y: 80,
      scale: 0.94,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="story-detail">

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

      <motion.div
        className="story-detail__intro"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >

        <motion.h1
          className="story-detail__title"
          variants={introTitle}
        >
          {story.title}
        </motion.h1>

        <motion.p
          className="story-detail__desc"
          variants={introDescription}
        >
          Every moment has its own emotion, story, and beauty.
          Our {story.title.toLowerCase()} sessions are captured
          naturally with a focus on real emotions, beautiful
          compositions, and timeless memories.
        </motion.p>

        <motion.div
          className="story-detail__tags"
          variants={introTags}
        >
          {story.tags}
        </motion.div>

      </motion.div>


      {/* =========================
          Story Gallery (Masonry)
      ========================= */}

      <div className="story-detail__gallery">

        <div
          className="story-detail__masonry"
          key={`${story.id}-${columnCount}`}
        >

          {columns.map((col, c) => (

            <div className="story-detail__masonry-col" key={c}>

              {col.items.map(({ item, index }) => (

                <motion.div
                  key={`${story.id}-${item.id}`}
                  className={`story-detail__piece ${item.type === "video" ? "story-detail__piece--video" : ""}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setActiveIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  aria-label={`Open ${item.type === "video" ? item.label : `${story.title} image ${index + 1}`}`}
                >

                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                        aspectRatio: "16 / 9",
                        objectFit: "cover",
                        borderRadius: "inherit",
                      }}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={`${story.title} ${index + 1}`}
                      loading="lazy"
                      draggable={false}
                    />
                  )}

                </motion.div>

              ))}

            </div>

          ))}

        </div>


        {/* =========================
            Share
        ========================= */}

        <motion.button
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
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={viewport}
          whileHover={{
            y: -4,
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.94,
          }}
          transition={{
            duration: 0.5,
          }}
        >
          ↗ Share link
        </motion.button>

      </div>


      {/* =========================
          More Stories
      ========================= */}

      <div className="story-detail__more">

        <motion.div
          className="story-detail__more-heading"
          initial={{
            opacity: 0,
            x: -70,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={viewport}
          transition={{
            duration: 0.8,
          }}
        >
          <span>Portrait Stories</span>
        </motion.div>


        <div className="story-detail__more-grid">

          {otherStories.map((s, index) => (

            <motion.button
              key={s.id}
              type="button"
              className="story-detail__more-card"
              custom={index}
              variants={moreCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              onClick={() => {

                if (openStory) {
                  openStory(s.id);
                }

              }}
              whileHover={{
                y: -10,
                scale: 1.025,
              }}
              whileTap={{
                scale: 0.96,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
              }}
            >

              <motion.div
                style={{
                  overflow: "hidden",
                }}
              >

                <motion.img
                  src={s.image}
                  alt={s.title}
                  whileHover={{
                    scale: 1.08,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

              </motion.div>

              <motion.h4
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={viewport}
                transition={{
                  duration: 0.5,
                  delay: 0.15,
                }}
              >
                {s.title}
              </motion.h4>

              <motion.div
                className="story-detail__more-tags"
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -15 : 15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={viewport}
                transition={{
                  duration: 0.45,
                  delay: 0.25,
                }}
              >
                {s.tags}
              </motion.div>

            </motion.button>

          ))}

        </div>

      </div>


      {/* =========================
          Contact CTA
      ========================= */}

 


      {/* =========================
          Lightbox
      ========================= */}

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
            >
              ✕
            </button>

            <div className="lightbox__counter">
              {activeIndex + 1} / {total}
            </div>

            {total > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
              >
                ‹
              </button>
            )}

            <AnimatePresence mode="wait">
              {galleryItems[activeIndex]?.type === "video" ? (
                <motion.video
                  key={activeIndex}
                  className="lightbox__img"
                  src={galleryItems[activeIndex].src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  style={{ maxWidth: "90vw", maxHeight: "82vh", objectFit: "contain" }}
                />
              ) : (
                <motion.img
                  key={activeIndex}
                  className="lightbox__img"
                  src={galleryItems[activeIndex].src}
                  alt={`${story.title} ${activeIndex + 1}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.5}
                  onDragEnd={(e, info) => {
                    if (info.offset.x < -80) showNext();
                    else if (info.offset.x > 80) showPrev();
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              )}
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
              >
                ›
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}