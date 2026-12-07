
import PageHero from "@/components/Common/PageHero";
import "./management.css";

const managementMembers = [
  {
    role: "School Management",
    title: "Visionary Leadership",
    description:
      "Our school management is committed to providing quality education, modern facilities and a positive learning environment for every student.",
    icon: "🏫",
  },
  {
    role: "Academic Leadership",
    title: "Academic Excellence",
    description:
      "We encourage innovative teaching methods, continuous improvement and academic standards that help students achieve their full potential.",
    icon: "📚",
  },
  {
    role: "Student Development",
    title: "Holistic Growth",
    description:
      "We focus on discipline, confidence, creativity, sportsmanship and moral values alongside classroom education.",
    icon: "🎓",
  },
];

export default function ManagementPage() {
  return (
    <>
      <PageHero
        title="School Management"
        subtitle="Leadership committed to student growth, quality education and responsible school development."
      />

      <section className="management-section">
        <div className="container">
          <div className="management-intro">
            <span className="management-label">ABOUT OUR LEADERSHIP</span>
            <h2>Building a Better Future Together</h2>
            <p>
              At DD School, effective management plays an important role in
              creating a safe, disciplined and inspiring educational
              environment. Our management team works with teachers, parents
              and students to maintain high standards of education and
              institutional development.
            </p>
          </div>

          <div className="management-grid">
            {managementMembers.map((member, index) => (
              <article className="management-card" key={index}>
                <div className="management-icon">{member.icon}</div>
                <span>{member.role}</span>
                <h3>{member.title}</h3>
                <p>{member.description}</p>
              </article>
            ))}
          </div>

          <div className="management-message">
            <div className="management-message-content">
              <span className="management-label">OUR COMMITMENT</span>
              <h2>Education with Values and Vision</h2>
              <p>
                We believe that a successful school is built through strong
                leadership, dedicated educators, active parent participation
                and student-centred learning. Our commitment is to continuously
                improve the educational experience and prepare students for
                the opportunities and challenges of tomorrow.
              </p>
            </div>
            <div className="management-highlight">
              <div>
                <strong>01</strong>
                <span>Quality Education</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Student Safety</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Overall Development</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
