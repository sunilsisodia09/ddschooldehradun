
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  BookOpen,
  Lightbulb,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

import SectionHeading from "@/components/Common/SectionHeading";
import "./AchievementsSection.css";

const achievements = [
 {
  number: "01",
  icon: Trophy,
  title: "Sports & Games",
  description:
    "Encouraging students to participate in sports and physical activities while developing teamwork, discipline, confidence and a healthy competitive spirit.",
  image: "/images/gallery/sports.png",
  imageAlt: "Students participating in sports and games at D.D. Public School",
  category: "SPORTS & FITNESS",
},
  {
    number: "02",
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "Recognising academic progress, learning achievements and the efforts of students who strive to do their best.",
    image: "/images/achievements/academic-achievement.jpg",
    imageAlt: "D.D. Public School academic achievement",
    category: "ACADEMIC GROWTH",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Creative & Cultural Activities",
    description:
      "Encouraging creativity, confidence and talent through cultural programmes, competitions and school activities.",
    image: "/images/achievements/cultural-achievement.jpg",
    imageAlt: "D.D. Public School cultural activity",
    category: "CREATIVITY & TALENT",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: Facebook,
    className: "achievement-facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: Instagram,
    className: "achievement-instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: Youtube,
    className: "achievement-youtube",
  },
];

export default function AchievementsSection() {
  return (
    <section className="section achievements-section">
      <div className="container">
        <SectionHeading
          eyebrow="PRIDE OF DDPS"
          title="Moments That Inspire"
          text="Celebrating achievements, encouraging talent and building a community where every learner gets an opportunity to shine."
        />

        <div className="achievements-decoration">
          <span />
          <Trophy size={22} />
          <span />
        </div>

        <div className="achievements-grid">
          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="achievement-card"
                key={item.number}
              >
                {/* IMAGE TOP */}
                <div className="achievement-image">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />

                  <span className="achievement-image-number">
                    {item.number}
                  </span>
                </div>

                {/* TEXT CONTENT */}
                <div className="achievement-content">
                  <div className="achievement-content-top">
                    <div className="achievement-icon">
                      <Icon size={22} />
                    </div>

                    <span className="achievement-category">
                      {item.category}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  {/* SCHOOL NAME AND SOCIAL ICONS */}
                  <div className="achievement-footer">
                    <span className="achievement-school-name">
                      D.D. Public School
                    </span>

                    <div className="achievement-socials">
                      {socialLinks.map((social) => {
                        const SocialIcon = social.icon;

                        return (
                          <Link
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`achievement-social-link ${social.className}`}
                            aria-label={social.name}
                            title={social.name}
                          >
                            <SocialIcon size={17} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
