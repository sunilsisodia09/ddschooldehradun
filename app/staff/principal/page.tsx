
import Image from "next/image";
import PageHero from "@/components/Common/PageHero";
import "./principal.css";

const responsibilities = [
  {
    icon: "🎓",
    title: "Academic Leadership",
    description:
      "Guiding teachers and supporting quality teaching and learning across the school.",
  },
  {
    icon: "🌟",
    title: "Student Development",
    description:
      "Encouraging discipline, confidence, creativity and the overall development of every student.",
  },
  {
    icon: "🤝",
    title: "Parent Partnership",
    description:
      "Building strong communication and cooperation between parents, teachers and the school.",
  },
  {
    icon: "🏫",
    title: "School Management",
    description:
      "Promoting a safe, supportive and well-organised environment for the entire school community.",
  },
];

export default function PrincipalPage() {
  return (
    <>
      <PageHero
        title="Our Principal"
        subtitle="Meet the educational leader guiding DD School towards excellence."
      />

      <section className="principal-profile-section">
        <div className="container">
          <div className="principal-profile">
            <div className="principal-profile-image">
              <Image
                src="/images/staff/prin.png"
                alt="Principal of DD School"
                width={600}
                height={750}
                priority
                className="principal-photo"
              />

              <div className="principal-image-caption">
                <span>PRINCIPAL</span>
                <h3>MS. VINEETA TOMAR</h3>
                <p>DD School</p>
              </div>
            </div>

            <div className="principal-profile-content">
              <span className="principal-profile-label">
                LEADERSHIP &amp; VISION
              </span>

              <h2>
                Leading with Knowledge, Values and Inspiration
              </h2>

              <p>
                Education, in its truest sense, is not merely about
                academic achievement; it is about nurturing happy,
                confident, and compassionate individuals. My vision
                for education is to ensure that every child realizes
                that happiness is their right and that learning
                should be a joyful journey rather than a source of
                stress.
              </p>

              <p>
                While academic excellence remains important, it is
                the development of core values, character, and
                essential life skills that truly empowers a learner
                to navigate the challenges and opportunities that
                life presents. Resilience, empathy, critical
                thinking, adaptability, and integrity are qualities
                that prepare children not only for examinations but
                for life itself.
              </p>

              <p>
                In today&apos;s rapidly changing world, particularly
                for Generation Alpha, children face unprecedented
                levels of stress, distractions, and competition. It
                is therefore imperative that we, as educators,
                parents, and all stakeholders, work together with a
                shared sense of purpose to create a supportive
                environment where children can thrive emotionally,
                socially, and intellectually.
              </p>

              <p>
                Building responsible and productive global citizens
                requires far more than formal education alone. It
                demands a collective commitment to safeguarding
                childhood, fostering well-being, and encouraging
                every child to discover their unique potential
                without fear or undue pressure.
              </p>

              <p>
                As we continue this journey together, let us strive
                to create a learning community where every child
                feels valued, inspired, and empowered to become the
                very best version of themselves.
              </p>

              <div className="principal-profile-signature">
                <h4>Warm regards,</h4>
                <h3>MS. VINEETA TOMAR</h3>
                <span>Principal, DD School</span>
              </div>
            </div>
          </div>

          <div className="principal-responsibilities">
            <div className="principal-section-heading">
              <span className="principal-profile-label">
                OUR LEADERSHIP
              </span>

              <h2>Role of the Principal</h2>

              <p>
                Supporting students, teachers and families through
                responsible educational leadership.
              </p>
            </div>

            <div className="principal-responsibility-grid">
              {responsibilities.map((item) => (
                <article
                  className="principal-responsibility-card"
                  key={item.title}
                >
                  <div className="principal-responsibility-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="principal-quote">
            <span>“</span>

            <h2>
              Every Child Has the Potential to Shine.
            </h2>

            <p>
              Our responsibility is to provide the right guidance,
              opportunities and encouragement to help every student
              discover their strengths.
            </p>

            <strong>Principal, DD School</strong>
          </div>
        </div>
      </section>
    </>
  );
}
