
import PageHero from "@/components/Common/PageHero";
import "./history.css";

const milestones = [
  {
    year: "Our Beginning",
    title: "A Vision for Education",
    description:
      "DD School was established with a vision to provide quality education and create opportunities for students to learn, grow and succeed.",
  },
  {
    year: "Academic Growth",
    title: "Building Strong Foundations",
    description:
      "With the support of dedicated teachers and families, the school continues to focus on academic excellence, discipline and student development.",
  },
  {
    year: "Beyond Classrooms",
    title: "Learning Through Activities",
    description:
      "The school encourages sports, cultural activities, creativity and practical learning to support the all-round development of students.",
  },
  {
    year: "Our Future",
    title: "Moving Towards Excellence",
    description:
      "DD School continues to work towards creating responsible, confident and capable learners prepared for tomorrow.",
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        title="Our History"
        subtitle="Discover the journey, values and vision behind DD School."
      />

      <section className="history-section">
        <div className="container">
          <div className="history-intro">
            <span className="history-label">OUR JOURNEY</span>
            <h2>A Journey of Learning and Growth</h2>
            <p>
              Every institution has a story built through dedication,
              commitment and a shared vision. DD School believes in making
              education meaningful by developing knowledge, confidence,
              discipline and strong values among students.
            </p>
          </div>

          <div className="history-feature">
            <div className="history-feature-content">
              <span className="history-label">THE DD SCHOOL STORY</span>
              <h2>Growing Together, Inspiring Tomorrow</h2>
              <p>
                Our journey reflects our commitment to providing a positive
                learning environment where every student is encouraged to
                explore new ideas, discover individual strengths and achieve
                personal and academic goals.
              </p>
              <p>
                With the cooperation of our management, teachers, parents
                and students, we continue to build a learning community
                based on trust, respect and excellence.
              </p>
            </div>

            <div className="history-feature-icon">
              <span>🏫</span>
              <h3>DD School</h3>
              <p>Learning Today, Leading Tomorrow</p>
            </div>
          </div>

          <div className="history-timeline-heading">
            <span className="history-label">OUR PROGRESS</span>
            <h2>Our Journey & Milestones</h2>
          </div>

          <div className="history-timeline">
            {milestones.map((item, index) => (
              <div className="history-timeline-item" key={index}>
                <div className="history-timeline-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="history-timeline-content">
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="history-bottom">
            <h2>Our Story Continues...</h2>
            <p>
              We look forward to creating many more milestones through
              education, innovation and the achievements of our students.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
