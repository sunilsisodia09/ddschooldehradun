
import PageHero from "@/components/Common/PageHero";
import { school } from "@/data/school";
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
              <img
                src="/images/staff/principal.jpg"
                alt="Principal of DD School"
              />
              <div className="principal-image-caption">
                <span>PRINCIPAL</span>
                <h3>{school.principal}</h3>
                <p>DD School</p>
              </div>
            </div>

            <div className="principal-profile-content">
              <span className="principal-profile-label">
                LEADERSHIP & VISION
              </span>

              <h2>Leading with Knowledge, Values and Inspiration</h2>

              <p>
                Welcome to DD School. We believe that education is the
                foundation of a successful and meaningful life. Our aim is
                to create an environment where every student feels
                encouraged to learn, explore and achieve their potential.
              </p>

              <p>
                We focus on academic development, discipline, moral values,
                creativity and practical learning. Our dedicated teachers
                work to guide students and help them become confident,
                responsible and independent individuals.
              </p>

              <p>
                We consider parents an important part of the educational
                journey. Their trust, support and cooperation help us create
                a stronger learning community.
              </p>

              <div className="principal-profile-signature">
                <h3>{school.principal}</h3>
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
            <h2>Every Child Has the Potential to Shine.</h2>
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
