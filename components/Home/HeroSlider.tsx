
"use client";

import { useEffect, useState } from "react";
import { school } from "@/data/school";
import "./Home.css";

export default function HeroSlider() {
  const [loadVideo, setLoadVideo] = useState(false);

  const videoId = "3ezOx3-oyBU";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoadVideo(true);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="hero-slider">

      {/* Cover image visible before video starts */}
     <img
  className="hero-background-poster"
  src="/images/gallery/lib.jpeg"
  alt="D.D. Public School"
  fetchPriority="high"
/>

      {/* Background video */}
      {loadVideo && (
        <iframe
          className="hero-background-video"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
          title="D.D. Public School Background Video"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
      )}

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
