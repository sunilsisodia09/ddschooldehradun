
import Link from "next/link";
import PageHero from "@/components/Common/PageHero";
import { academicLevels } from "@/data/academics";
import "./academics.css";

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academics"
        subtitle="A balanced learning journey from Pre-School to Class 10."
      />

      <section className="academics-section section">
        <div className="container">
          <div className="academics-heading">
            <span className="academics-label">OUR ACADEMIC PROGRAMMES</span>
            <h2>Learning at Every Stage</h2>
            <p>
              At D.D. Public School, we aim to provide a supportive
              learning environment where students develop knowledge,
              confidence, creativity and essential life skills.
            </p>
          </div>

          <div className="class-grid">
            {academicLevels.map((item) => (
              <article className="class-card" key={item.title}>
                <div className="class-icon">{item.icon}</div>

                <span className="class-range">{item.range}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link href={item.href} className="class-link">
                  Explore Programme <span>→</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="academics-bottom">
            <div>
              <span>DD PUBLIC SCHOOL</span>
              <h2>Building Strong Foundations for Tomorrow</h2>
              <p>
                We encourage curiosity, discipline and continuous
                learning to help students prepare for future opportunities.
              </p>
            </div>

            <Link href="/admission/enquiry" className="academics-button">
              Admission Enquiry →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
