
import Image from "next/image";
import Link from "next/link";
import {
  Monitor,
  Laptop,
  ShieldCheck,
  Keyboard,
  ArrowRight,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./page.css";

const learningFeatures = [
  {
    icon: Monitor,
    title: "Computer Fundamentals",
    description:
      "Students develop foundational computer knowledge and learn essential digital skills.",
  },
  {
    icon: Laptop,
    title: "Practical Learning",
    description:
      "Learning activities help students become familiar with using computers and technology.",
  },
  {
    icon: ShieldCheck,
    title: "Digital Safety",
    description:
      "Students are encouraged to use technology thoughtfully, responsibly and safely.",
  },
];

export default function ComputerLaboratoryPage() {
  return (
    <>
      <PageHero
        title="Computer Laboratory"
        subtitle="Building digital confidence and responsible technology skills."
      />

      {/* INTRODUCTION */}
      <section className="computer-lab-section">
        <div className="container">
          <div className="computer-lab-grid">
            <div className="computer-lab-image-wrapper">
              <div className="computer-lab-image">
                <Image
                  src="/images/facilities/computer-lab.jpg"
                  alt="Computer laboratory at D.D. Public School"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="computer-lab-image-label">
                <div className="computer-lab-label-icon">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <strong>D.D. Public School</strong>
                  <span>Learning Through Technology</span>
                </div>
              </div>
            </div>

            <div className="computer-lab-content">
              <span className="computer-lab-eyebrow">
                <Lightbulb size={17} />
                DIGITAL LEARNING
              </span>

              <h2>
                Explore the World of
                <span> Technology</span>
              </h2>

              <p>
                The Computer Laboratory at D.D. Public School supports
                students in developing foundational computer skills
                and understanding the role of technology in everyday
                life.
              </p>

              <p>
                Through learning activities and guided practice,
                students become familiar with using computers
                thoughtfully and safely. Our aim is to build digital
                confidence, curiosity and responsible technology
                habits.
              </p>

              <div className="computer-lab-highlight">
                <Keyboard size={23} />
                <div>
                  <strong>Learn. Explore. Create.</strong>
                  <span>
                    Developing essential digital skills for tomorrow.
                  </span>
                </div>
              </div>

              <Link
                href="/contact"
                className="computer-lab-contact-btn"
              >
                Contact School
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING FEATURES */}
      <section className="computer-lab-features-section">
        <div className="container">
          <div className="computer-lab-heading">
            <span>LEARNING THROUGH TECHNOLOGY</span>
            <h2>What Students Learn</h2>
            <p>
              Encouraging students to understand technology and
              develop useful digital skills.
            </p>
          </div>

          <div className="computer-lab-features-grid">
            {learningFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  className="computer-lab-feature-card"
                  key={feature.title}
                >
                  <div className="computer-lab-feature-top">
                    <div className="computer-lab-feature-icon">
                      <Icon size={27} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <div className="computer-lab-feature-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="computer-lab-cta">
        <div className="container computer-lab-cta-inner">
          <div>
            <span>DISCOVER LEARNING AT DDPS</span>
            <h2>Preparing Students for a Digital Future</h2>
            <p>
              Learn more about the learning environment and
              facilities at D.D. Public School.
            </p>
          </div>

          <Link href="/contact" className="computer-lab-cta-btn">
            Get in Touch
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </>
  );
}
