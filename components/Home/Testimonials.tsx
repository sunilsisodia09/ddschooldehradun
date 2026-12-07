
"use client";

import { useEffect, useState } from "react";
import {
  Play,
  X,
  Video,
  Quote,
  GraduationCap,
  Users,
  Volume2,
  Pause,
} from "lucide-react";

import SectionHeading from "@/components/Common/SectionHeading";
import "./Testimonials.css";

interface Testimonial {
  id: number;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  icon: typeof Quote;
  name: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    title: "A Parent's Experience",
    category: "Parent Video Review",
    description:
      "A parent shares their experience of the school's learning environment, care and overall development of students.",
    videoUrl: "/videos/review.mp4",
    thumbnail: "/images/reviews/parent-review.jpg",
    icon: Quote,
    name: "Parent of a Student",
  },
    {
    id: 2,
    title: "A Parent's Experience",
    category: "Parent Video Review",
    description:
      "A parent shares their experience of the school's learning environment, care and overall development of students.",
    videoUrl: "/videos/review.mp4",
    thumbnail: "/images/reviews/parent-review.jpg",
    icon: Quote,
    name: "Parent of a Student",
  },
  {
    id: 3,
    title: "Our Teacher's Perspective",
    category: "Teacher Video Review",
    description:
      "A teacher shares insights about teaching, student development and the school's educational environment.",
    videoUrl: "",
    thumbnail: "/images/reviews/teacher-review.jpg",
    icon: Users,
    name: "Faculty Member",
  },
];

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/
  );

  return match?.[1] || "";
}

function getEmbedUrl(url: string) {
  if (!url) return "";

  const youtubeId = getYouTubeId(url);

  if (youtubeId) {
    return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;
  }

  const vimeoMatch = url.match(
    /(?:vimeo\.com\/(?:video\/)?)(\d+)/
  );

  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }

  return "";
}

function isDirectVideo(url: string) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

function getThumbnail(item: Testimonial) {
  if (item.thumbnail) return item.thumbnail;

  const youtubeId = getYouTubeId(item.videoUrl);

  if (youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
  }

  return "";
}

export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const [failedImages, setFailedImages] = useState<number[]>([]);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!activeVideo) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const openVideo = (item: Testimonial) => {
    setMuted(false);
    setActiveVideo(item);
  };

  const closeVideo = () => {
    setActiveVideo(null);
    setMuted(true);
  };

  return (
    <section className="section testimonial-section" id="video-reviews">
      <div className="container">

        <div className="testimonial-heading">
          <SectionHeading
            eyebrow="REAL STORIES • REAL EXPERIENCES"
            title="Hear What Our School Family Says"
            light
          />

          <p className="testimonial-intro">
            Discover genuine experiences from parents, students and
            teachers of D.D. Public School.
          </p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => {
            const Icon = item.icon;
            const thumbnail = getThumbnail(item);
            const directVideo = isDirectVideo(item.videoUrl);

            const hasVideo = Boolean(
              item.videoUrl &&
                (directVideo || getEmbedUrl(item.videoUrl))
            );

            const showImage =
              thumbnail && !failedImages.includes(item.id);

            return (
              <article
                className="testimonial-card"
                key={item.id}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="testimonial-video">

                  {directVideo ? (
                    <video
                      className="testimonial-preview-video"
                      src={item.videoUrl}
                      poster={thumbnail || undefined}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                    />
                  ) : showImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnail}
                      alt={item.title}
                      className="testimonial-thumbnail"
                      onError={() =>
                        setFailedImages((previous) =>
                          previous.includes(item.id)
                            ? previous
                            : [...previous, item.id]
                        )
                      }
                    />
                  ) : (
                    <div className="testimonial-placeholder">
                      <Icon size={55} strokeWidth={1.3} />
                      <span>D.D. PUBLIC SCHOOL</span>
                    </div>
                  )}

                  <div className="testimonial-video-overlay" />

                  {hasVideo ? (
                    <button
                      type="button"
                      className="testimonial-play"
                      onClick={() => openVideo(item)}
                      aria-label={`Watch ${item.title}`}
                    >
                      <Play size={25} fill="currentColor" />
                    </button>
                  ) : (
                    <div className="testimonial-coming-soon">
                      <Video size={17} />
                      Coming Soon
                    </div>
                  )}

                  <span className="testimonial-video-label">
                    <Video size={14} />
                    VIDEO REVIEW
                  </span>

                  {directVideo && (
                    <span className="testimonial-live-label">
                      <span className="testimonial-live-dot" />
                      LIVE PREVIEW
                    </span>
                  )}
                </div>

                <div className="testimonial-content">
                  <span className="testimonial-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="testimonial-footer">
                    <div className="testimonial-person">
                      <div className="testimonial-person-icon">
                        <Icon size={19} />
                      </div>
                      <span>{item.name}</span>
                    </div>

                    {hasVideo && (
                      <button
                        type="button"
                        className="testimonial-watch"
                        onClick={() => openVideo(item)}
                      >
                        Watch Video
                        <Play size={14} fill="currentColor" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="testimonial-bottom">
          <Volume2 size={20} />
          <span>
            Every experience tells a story. Thank you to our school family
            for being a part of our journey.
          </span>
        </div>
      </div>

      {activeVideo && (
        <div
          className="testimonial-modal"
          onClick={closeVideo}
          role="presentation"
        >
          <div
            className="testimonial-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="testimonial-modal-header">
              <div>
                <span>DD PUBLIC SCHOOL • VIDEO REVIEWS</span>
                <h3>{activeVideo.title}</h3>
              </div>

              <button
                type="button"
                className="testimonial-modal-close"
                onClick={closeVideo}
                aria-label="Close video"
              >
                <X size={25} />
              </button>
            </div>

            <div className="testimonial-player">
              {isDirectVideo(activeVideo.videoUrl) ? (
                <video
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  className="testimonial-player-video"
                >
                  Your browser does not support video playback.
                </video>
              ) : (
                <iframe
                  src={getEmbedUrl(activeVideo.videoUrl)}
                  title={activeVideo.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
