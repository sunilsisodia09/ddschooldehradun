
import PageHero from "@/components/Common/PageHero";
import "./teaching-methodology.css";

export default function TeachingMethodologyPage() {
  return (
    <>
      <PageHero
        title="Teaching Methodology"
        subtitle="Engaging lessons that make learning meaningful."
      />

      <section className="section methodology-section">
        <div className="container">
          <div className="prose-card">
            <span className="methodology-label">OUR APPROACH</span>

            <h2>Learning Through Understanding and Experience</h2>

            <p>
              Our teaching approach combines clear instruction, classroom
              discussion, projects, practical activities, regular feedback
              and opportunities for students to apply what they learn.
            </p>

            <p>
              We aim to create a positive learning environment where students
              can develop knowledge, confidence, creativity and independent
              thinking.
            </p>

            <p>
              Teachers encourage active participation and support students
              according to their individual learning needs.
            </p>

            <p>
              For accurate and updated information about the school&apos;s
              teaching practices, please contact the school office.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

