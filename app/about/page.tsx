
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  Building2,
  ShieldCheck,
  Trophy,
  Palette,
  Bus,
  FlaskConical,
  BookOpen,
  Sparkles,
  Target,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./about.css";

const aboutSections = [
  {
    icon: HeartHandshake,
    number: "01",
    title: "Your Journey Begins Here",
    description:
      "Choosing DDPS means choosing a future where your child's potential is recognized, nurtured and celebrated. Join us at D.D. Public School, where education is not just a journey but a memorable experience that lasts a lifetime.",
  },
  {
    icon: Building2,
    number: "02",
    title: "State-of-the-Art Facilities",
    description:
      "DDPS takes pride in providing excellent facilities to enhance the overall learning experience of our students. Our well-equipped classrooms, libraries and sports facilities create an environment where students can explore, learn and grow.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Our Commitment",
    description:
      "At DDPS, we are committed to a safe, values-driven learning environment where every child is known, supported and challenged. We focus on concept clarity through activity-based teaching, regular feedback and targeted remedial support and enrichment.",
  },
  {
    icon: Trophy,
    number: "04",
    title: "Academic Excellence",
    description:
      "Our school offers classes from PG to Class 10, supporting learners at every stage. Qualified and caring teachers spark curiosity and build strong foundations. We nurture academic excellence alongside integrity, helping students grow into confident and responsible individuals.",
  },
];

const schoolFeatures = [
  { icon: ShieldCheck, title: "Safe Campus" },
  { icon: Trophy, title: "Achievements & Olympiads" },
  { icon: Palette, title: "Sports & Arts" },
  { icon: Bus, title: "School Transport" },
  { icon: FlaskConical, title: "Practical Learning" },
  { icon: BookOpen, title: "Library & Learning Resources" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our School"
        subtitle="Discover D.D. Public School, Dehradun — where learning, values and individual potential come together."
        backgroundImage="/images/page-hero-bg.jpg"
      />

      {/* ABOUT DDPS */}
      <section className="about-school-section">
        <div className="container">
          <div className="about-school-grid">
            <div className="about-school-content">
              <span className="about-school-eyebrow">
                <Sparkles size={17} />
                WELCOME TO DDPS
              </span>

              <h2>
                About D.D. Public School,
                <span> Dehradun</span>
              </h2>

              <h3>Who We Are</h3>

              <p>
                Founded in 2018, D.D. Public School (DDPS) nurtures
                young minds with a caring, values-driven CBSE
                environment. We focus on strong basics, clear concepts
                and real-life application so every child learns with
                joy, purpose and discipline.
              </p>

              <p>
                We blend <strong>activity-based learning</strong> with
                structured practice, ensuring concept clarity in
                languages, mathematics and sciences. Classrooms are
                supported by labs, library access and smart tools,
                helping students connect theory to everyday life
                through projects, demonstrations and discussions.
              </p>

              <div className="about-school-features">
                {schoolFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      className="about-school-feature"
                      key={feature.title}
                    >
                      <span className="about-feature-icon">
                        <Icon size={19} />
                      </span>
                      <strong>{feature.title}</strong>
                    </div>
                  );
                })}
              </div>

              <Link
                href="https://ddpsdehradun.in/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-enquire-button"
              >
                Enquire Today
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="about-school-image-wrapper">
              <div className="about-school-image">
                <Image
                  src="/images/about/about-school.jpg"
                  alt="Students participating in activities at D.D. Public School, Dehradun"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="about-image-label">
                <div className="about-image-label-icon">
                  <HeartHandshake size={25} />
                </div>

                <div>
                  <strong>D.D. Public School</strong>
                  <span>Learning, Growing & Achieving Together</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT DETAILS */}
      <section className="about-details-section">
        <div className="container">
          <div className="about-details-heading">
            <span className="about-school-eyebrow">GET TO KNOW US</span>
            <h2>What Makes Our School Special?</h2>
            <p>
              Our approach brings together meaningful learning,
              supportive teaching and opportunities for every child
              to develop.
            </p>
          </div>

          <div className="about-details-grid">
            {aboutSections.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-detail-card"
                  key={item.number}
                >
                  <div className="about-detail-top">
                    <div className="about-detail-icon">
                      <Icon size={27} />
                    </div>

                    <span className="about-detail-number">
                      {item.number}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="about-detail-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION CTA */}
      <section className="about-learning-section">
        <div className="container">
          <div className="about-learning-content">
            <div className="about-learning-icon">
              <Target size={34} />
            </div>

            <div className="about-learning-text">
              <span>OUR VISION FOR EVERY LEARNER</span>
              <h2>Learning Today, Leading Tomorrow</h2>
              <p>
                We aim to help children build knowledge, confidence,
                integrity and essential life skills through a
                supportive and engaging school experience.
              </p>
            </div>

            <Link href="/contact" className="about-contact-button">
              Contact Us
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
