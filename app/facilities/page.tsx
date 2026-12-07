
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bus,
  FlaskConical,
  GraduationCap,
  Laptop,
  Monitor,
  Music,
  Trophy,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./facilities.css";

const facilities = [
  {
    title: "Smart Classrooms",
    category: "Learning",
    description:
      "Well-organised classrooms designed to create an engaging and interactive learning environment.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85",
    icon: Monitor,
  },
  {
    title: "Computer Laboratory",
    category: "Technology",
    description:
      "Students develop essential computer skills and learn to use modern technology responsibly.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    icon: Laptop,
  },
  {
    title: "Science Laboratory",
    category: "Practical Learning",
    description:
      "Practical activities help students understand scientific concepts through observation and experiments.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85",
    icon: FlaskConical,
  },
  {
    title: "Library",
    category: "Knowledge",
    description:
      "A reading environment that encourages curiosity, independent learning and the habit of reading.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
    icon: BookOpen,
  },
  {
    title: "Sports & Games",
    category: "Physical Development",
    description:
      "Sports and physical activities encourage teamwork, discipline, confidence and fitness.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=85",
    icon: Trophy,
  },
  {
    title: "Transport Facility",
    category: "Student Convenience",
    description:
      "School transport facilities help students travel to and from school conveniently.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=85",
    icon: Bus,
  },
  {
    title: "Music & Cultural Activities",
    category: "Creativity",
    description:
      "Creative activities provide opportunities for students to express themselves and explore their talents.",
    image:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1000&q=85",
    icon: Music,
  },
  {
    title: "Activity-Based Learning",
    category: "Overall Development",
    description:
      "Engaging classroom activities help students develop communication, creativity and problem-solving skills.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    icon: GraduationCap,
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Our School Facilities"
        subtitle="A supportive environment for learning, creativity and all-round development."
      />

      <main className="dd-facilities">
        <section className="facilities-intro">
          <div className="container">
            <span className="facilities-eyebrow">LIFE AT D.D. PUBLIC SCHOOL</span>
            <h2>Facilities That Make Learning Better</h2>
            <p>
              At D.D. Public School, we aim to provide a welcoming and
              supportive environment where students can learn, participate,
              discover their interests and develop important life skills.
            </p>
          </div>
        </section>

        <section className="facilities-grid-section">
          <div className="container">
            <div className="facilities-grid">
              {facilities.map((facility, index) => {
                const Icon = facility.icon;

                return (
                  <article className="facility-card" key={facility.title}>
                    <div className="facility-image">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        loading={index < 3 ? "eager" : "lazy"}
                      />
                      <span className="facility-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="facility-content">
                      <div className="facility-category">
                        <Icon size={16} />
                        <span>{facility.category}</span>
                      </div>

                      <h3>{facility.title}</h3>

                      <p>{facility.description}</p>

                      <div className="facility-card-line" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="facilities-highlight">
          <div className="container">
            <div className="highlight-content">
              <div className="highlight-text">
                <span className="facilities-eyebrow">OUR COMMITMENT</span>
                <h2>A Positive Environment for Every Student</h2>
                <p>
                  We believe that education goes beyond textbooks. Our focus
                  is to encourage students to learn, explore, participate and
                  grow in a supportive school environment.
                </p>

                <Link href="/contact" className="facilities-btn">
                  Contact Our School <ArrowRight size={18} />
                </Link>
              </div>

              <div className="highlight-image">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85"
                  alt="Students learning in a classroom"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
