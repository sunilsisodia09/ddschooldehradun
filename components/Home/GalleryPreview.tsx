
"use client";

import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "@/data/gallery";
import SectionHeading from "@/components/Common/SectionHeading";
import "./GalleryPreview.css";

export default function GalleryPreview() {
  const items = galleryItems;

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section gallery-preview-section">
      <div className="container">
        <SectionHeading
          eyebrow="SCHOOL LIFE"
          title="Moments That Make Memories"
          text="Explore memorable moments, activities and celebrations at D.D. Public School."
        />
      </div>

      <div className="gallery-marquee">
        <div className="gallery-marquee-track">
          {[...items, ...items].map((item, index) => (
            <Link
              href="/gallery"
              className="gallery-marquee-item"
              key={`${item.title}-${index}`}
              aria-label={`View gallery: ${item.title}`}
              tabIndex={index >= items.length ? -1 : 0}
            >
              <div className="gallery-marquee-image">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 600px) 280px, 350px"
                  priority={index < 2}
                />
              </div>

              <div className="gallery-marquee-overlay">
                <span>{item.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="gallery-preview-action">
          <Link href="/gallery" className="gallery-preview-btn">
            View Full Gallery →
          </Link>
        </div>
      </div>
    </section>
  );
}
