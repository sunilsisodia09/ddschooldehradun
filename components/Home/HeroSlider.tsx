
"use client";

import Link from "next/link";
import { school } from "@/data/school";
import "./Home.css";
export default function HeroSlider() {
  return (
    <section className="hero-slider">
      <video
        className="hero-background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/"
      >
        <source src="/videos/vid.mp4" type="video/mp4" />
        Your browser does not support HTML video.
      </video>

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

        <div className="hero-actions">
          <Link href="/admission/enquiry" className="btn btn-gold">
            Start Admission
          </Link>

          <Link href="/about" className="btn btn-outline">
            Explore Our School
          </Link>
        </div>
      </div>
    </section>
  );
}