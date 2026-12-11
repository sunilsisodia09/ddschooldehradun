
"use client";

import { school } from "@/data/school";
import "./Home.css";

export default function HeroSlider() {
  const videoId = "3ezOx3-oyBU";

  return (
    <section className="hero-slider">
      <iframe
        className="hero-background-video"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
        title="D.D. Public School Background Video"
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="eager"
        fetchPriority="high"
        tabIndex={-1}
      />

      <div className="hero-video-overlay" />

      <div className="container hero-content">
        <span className="eyebrow">
          WELCOME TO {school.shortName}
        </span>

        <h1>
          Where Young Minds
          <br />
          <em>Grow & Shine</em>
        </h1>

        <p>{school.description}</p>

        <div className="hero-actions"></div>
      </div>
    </section>
  );
}
