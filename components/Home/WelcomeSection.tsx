
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, BookOpen, Users, Trophy } from "lucide-react";

import { school } from "@/data/school";
import "./WelcomeSection.css";

const highlights = [
  {
    icon: GraduationCap,
    title: "Communication & Confidence",
  },
  {
    icon: Users,
    title: "Sports & Arts Integration",
  },
  {
    icon: Trophy,
    title: "Empowering Future Leaders",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
  },
];

export default function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="container">
        <div className="welcome-grid">
          <div className="welcome-content">
            <span className="welcome-eyebrow">
              WELCOME TO OUR SCHOOL
            </span>

            <h2>
              About <span>D.D. Public School</span>
            </h2>

            <p className="welcome-description">
              At DDPS, D.D. Public School, Garhi Cantt., Dehradun,
              our dedicated teachers help students learn and grow.
              We encourage every student to develop confidence,
              creativity and knowledge through meaningful learning
              experiences.
            </p>

            <p className="welcome-description welcome-description-second">
              We believe in learning by doing, where students
              participate, explore their interests and develop
              the skills needed for a bright future.
            </p>

            <div className="welcome-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="welcome-highlight" key={item.title}>
                    <span className="welcome-highlight-icon">
                      <Icon size={23} />
                    </span>

                    <strong>{item.title}</strong>
                  </div>
                );
              })}
            </div>

            <Link href="/about" className="welcome-button">
              Know More
              <ArrowRight size={21} />
            </Link>
          </div>

          <div className="welcome-image-wrapper">
            <div className="welcome-image">
              <Image
                src="/images/about/welcome-school.jpg"
                alt="Students participating in a school activity at D.D. Public School"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="welcome-image-caption">
              <span className="welcome-caption-icon">
                <GraduationCap size={25} />
              </span>

              <div>
                <strong>D.D. Public School</strong>
                <small>Learning Today, Leading Tomorrow</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
