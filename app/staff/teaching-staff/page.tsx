
import PageHero from "@/components/Common/PageHero";
import "./teaching-staff.css";

const teachers = [
  {
    name: "Teacher One",
    designation: "Senior Teacher",
    subject: "English",
    qualification: "M.A. English, B.Ed.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Teacher Two",
    designation: "Senior Teacher",
    subject: "Mathematics",
    qualification: "M.Sc. Mathematics, B.Ed.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Teacher Three",
    designation: "Science Teacher",
    subject: "Science",
    qualification: "M.Sc. Science, B.Ed.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Teacher Four",
    designation: "Primary Teacher",
    subject: "Hindi",
    qualification: "M.A. Hindi, D.El.Ed.",
    image:
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Teacher Five",
    designation: "Computer Teacher",
    subject: "Computer Science",
    qualification: "MCA, B.Ed.",
    image:
      "https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Teacher Six",
    designation: "Social Studies Teacher",
    subject: "Social Science",
    qualification: "M.A. History, B.Ed.",
    image:
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=600&q=85",
  },
];

export default function TeachingStaffPage() {
  return (
    <>
      <PageHero
        title="Our Teaching Staff"
        subtitle="Meet the dedicated educators who inspire, guide and support every student's learning journey at DD School."
      />

      <section className="teaching-staff-section">
        <div className="container">
          <div className="teaching-staff-intro">
            <span className="teaching-label">OUR EDUCATORS</span>
            <h2>Dedicated Teachers, Brighter Futures</h2>
            <p>
              Our teachers play an important role in shaping the future of
              students. With dedication, subject knowledge and individual
              attention, they create an encouraging environment where every
              child gets an opportunity to learn and grow.
            </p>
          </div>

          <div className="teaching-staff-highlight">
            <div>
              <span className="teaching-label">THE DD SCHOOL TEAM</span>
              <h2>Learning Begins with Great Teachers</h2>
              <p>
                We believe in interactive teaching, continuous learning,
                individual guidance and strong values. Our educators work
                together to support academic excellence and the overall
                development of students.
              </p>
            </div>

            <div className="teaching-staff-highlight-icon">
              <span>👩‍🏫</span>
              <h3>Inspired Educators</h3>
              <p>Guiding Every Step of Learning</p>
            </div>
          </div>

          <div className="teaching-staff-heading">
            <span className="teaching-label">MEET OUR TEAM</span>
            <h2>Our Teaching Faculty</h2>
            <p>
              Our faculty members are committed to making learning
              meaningful, engaging and enjoyable.
            </p>
          </div>

          <div className="teaching-staff-grid">
            {teachers.map((teacher, index) => (
              <article className="teacher-card" key={teacher.name}>
                <div className="teacher-image">
                  <img src={teacher.image} alt={teacher.name} />
                  <span className="teacher-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="teacher-info">
                  <span className="teacher-subject">{teacher.subject}</span>
                  <h3>{teacher.name}</h3>
                  <p className="teacher-designation">
                    {teacher.designation}
                  </p>

                  <div className="teacher-qualification">
                    <span>QUALIFICATION</span>
                    <p>{teacher.qualification}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="teaching-staff-bottom">
            <span>🎓</span>
            <h2>Teachers Who Make a Difference</h2>
            <p>
              Together, we create a learning environment where knowledge,
              confidence, discipline and curiosity grow every day.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
