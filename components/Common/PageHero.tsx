
import Link from "next/link";
import type { CSSProperties } from "react";
import "./PageHero.css";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function PageHero({
  title,
  subtitle,
  backgroundImage,
}: PageHeroProps) {
  const heroStyle = backgroundImage
    ? ({
        "--page-hero-image": `url("${backgroundImage}")`,
      } as CSSProperties)
    : undefined;

  return (
    <section className="page-hero" style={heroStyle}>
      <div className="page-hero-overlay" />

      <div className="page-hero-circle page-hero-circle-one" />
      <div className="page-hero-circle page-hero-circle-two" />

      <div className="container page-hero-container">
        <div className="page-hero-content">
          <div className="page-hero-eyebrow">
            <span />
            D.D. PUBLIC SCHOOL
            <span />
          </div>

          <h1>{title}</h1>

          {subtitle && (
            <p className="page-hero-subtitle">{subtitle}</p>
          )}

          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">{title}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
