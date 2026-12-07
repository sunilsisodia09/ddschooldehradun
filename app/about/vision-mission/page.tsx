
import PageHero from "@/components/Common/PageHero";
import {
  Eye,
  Target,
  HeartHandshake,
  Sparkles,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import "./vision-mission.css";

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        title="Vision & Mission"
        subtitle="Our purpose, our commitment and the values that shape tomorrow's leaders."
      />

      <main className="vm-page">

        {/* INTRO SECTION */}
        <section className="vm-intro">
          <div className="container">
            <span className="vm-eyebrow">
              <Sparkles size={16} />
              OUR PURPOSE & DIRECTION
            </span>

            <h2 className="vm-main-heading">
              Building a Better Future Through
              <span> Quality Education</span>
            </h2>

            <p className="vm-intro-text">
              At our school, we believe that education is more than
              academic achievement. It is about developing confidence,
              character, creativity and the ability to make a positive
              difference in the world.
            </p>
          </div>
        </section>

        {/* VISION AND MISSION CARDS */}
        <section className="vm-cards-section">
          <div className="container">
            <div className="vm-cards-grid">

              {/* VISION CARD */}
              <article className="vm-card vm-vision-card">
                <div className="vm-card-top">
                  <div className="vm-card-icon">
                    <Eye size={34} strokeWidth={1.8} />
                  </div>

                  <span className="vm-card-number">01</span>
                </div>

                <span className="vm-card-label">
                  OUR ASPIRATION
                </span>

                <h2>Our Vision</h2>

                <div className="vm-card-divider" />

                <p>
                  To nurture thoughtful, confident, capable and
                  compassionate learners who are prepared to face
                  the challenges of tomorrow and contribute
                  positively to society.
                </p>

                <div className="vm-card-bottom">
                  <div className="vm-card-small-icon">
                    <GraduationCap size={20} />
                  </div>

                  <span>Inspiring Excellence, Shaping Futures</span>
                </div>

                <div className="vm-card-decoration" />
              </article>

              {/* MISSION CARD */}
              <article className="vm-card vm-mission-card">
                <div className="vm-card-top">
                  <div className="vm-card-icon">
                    <Target size={34} strokeWidth={1.8} />
                  </div>

                  <span className="vm-card-number">02</span>
                </div>

                <span className="vm-card-label">
                  OUR COMMITMENT
                </span>

                <h2>Our Mission</h2>

                <div className="vm-card-divider" />

                <p>
                  To provide meaningful and inclusive learning
                  experiences, encourage curiosity and creativity,
                  promote honesty and integrity, and build a
                  supportive partnership between students,
                  teachers and families.
                </p>

                <div className="vm-card-bottom">
                  <div className="vm-card-small-icon">
                    <BookOpen size={20} />
                  </div>

                  <span>Learning Today, Leading Tomorrow</span>
                </div>

                <div className="vm-card-decoration" />
              </article>

            </div>
          </div>
        </section>

        {/* TAGLINE SECTION */}
        <section className="vm-tagline-section">
          <div className="container">
            <div className="vm-tagline-card">

              <div className="vm-tagline-icon">
                <HeartHandshake size={35} />
              </div>

              <span className="vm-tagline-label">
                THE VALUES THAT GUIDE US
              </span>

              <h2>
                Learn with Purpose.
                <span> Grow with Confidence.</span>
                Lead with Character.
              </h2>

              <p>
                Every child has the potential to achieve greatness.
                We are committed to creating an environment where
                every learner feels valued, inspired and empowered
                to reach their full potential.
              </p>

              <div className="vm-tagline-bottom">
                <span />
                <strong>EDUCATION • VALUES • EXCELLENCE</strong>
                <span />
              </div>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}
