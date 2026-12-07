
import PageHero from "@/components/Common/PageHero";
import "./achievements.css";

const achievements = [
  {
    number: "01",
    icon: "🏆",
    title: "Academic Excellence",
    description:
      "Encouraging students to achieve strong academic foundations through quality teaching, regular assessments and continuous learning.",
  },
  {
    number: "02",
    icon: "⚽",
    title: "Sports & Athletics",
    description:
      "Promoting physical fitness, teamwork, discipline and sportsmanship through indoor and outdoor sporting activities.",
  },
  {
    number: "03",
    icon: "🎨",
    title: "Arts & Creativity",
    description:
      "Providing opportunities for students to express their creativity through art, music, dance, craft and cultural programmes.",
  },
  {
    number: "04",
    icon: "🌟",
    title: "Leadership & Personality",
    description:
      "Developing confidence, communication skills, responsibility and leadership qualities through student participation.",
  },
  {
    number: "05",
    icon: "🌱",
    title: "Social Responsibility",
    description:
      "Encouraging kindness, environmental awareness, community participation and respect for others.",
  },
  {
    number: "06",
    icon: "💡",
    title: "Innovation & Learning",
    description:
      "Inspiring curiosity, problem-solving, practical knowledge and a positive attitude towards new ideas.",
  },
];

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        title="Our Achievements"
        subtitle="Celebrating learning, talent, dedication and the accomplishments of the DD School community."
      />

      <section className="achievements-section">
        <div className="container">
          <div className="achievements-intro">
            <span className="achievement-label">OUR PRIDE</span>
            <h2>Every Achievement Tells a Story</h2>
            <p>
              At DD School, we believe that every step towards learning and
              personal growth is an achievement. We encourage students to
              discover their talents, overcome challenges and work towards
              excellence in every field.
            </p>
          </div>

          <div className="achievements-highlight">
            <div className="achievement-highlight-content">
              <span className="achievement-label">CELEBRATING SUCCESS</span>
              <h2>Recognising Talent. Inspiring Excellence.</h2>
              <p>
                Our focus goes beyond classroom performance. We celebrate
                dedication, creativity, teamwork, leadership and the
                determination of every student to do better.
              </p>
            </div>

            <div className="achievement-trophy">
              <span>🏆</span>
              <h3>Our Pride, Our Students</h3>
              <p>Every Student Has the Potential to Shine</p>
            </div>
          </div>

          <div className="achievement-heading">
            <span className="achievement-label">AREAS OF EXCELLENCE</span>
            <h2>Where Our Students Shine</h2>
          </div>

          <div className="achievements-grid">
            {achievements.map((item) => (
              <article className="achievement-card" key={item.number}>
                <div className="achievement-card-top">
                  <span className="achievement-card-number">
                    {item.number}
                  </span>
                  <span className="achievement-card-icon">{item.icon}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="achievement-gallery">
            <div className="achievement-gallery-heading">
              <span className="achievement-label">MOMENTS OF PRIDE</span>
              <h2>Celebrating Our School Community</h2>
              <p>
                From classroom learning to competitions and cultural events,
                every experience helps our students grow.
              </p>
            </div>

            <div className="achievement-gallery-grid">
              <div className="achievement-gallery-item">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80"
                  alt="Students celebrating academic success"
                />
                <div>
                  <h3>Academic Celebration</h3>
                  <p>Recognising dedication and hard work</p>
                </div>
              </div>

              <div className="achievement-gallery-item">
                <img
                  src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80"
                  alt="Students participating in sports"
                />
                <div>
                  <h3>Sports & Activities</h3>
                  <p>Building teamwork and confidence</p>
                </div>
              </div>

              <div className="achievement-gallery-item">
                <img
                  src="https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80"
                  alt="Students participating in cultural activities"
                />
                <div>
                  <h3>Cultural Activities</h3>
                  <p>Encouraging creativity and expression</p>
                </div>
              </div>
            </div>
          </div>

          <div className="achievement-bottom">
            <span>⭐</span>
            <h2>Every Student Is an Achiever</h2>
            <p>
              We are proud of our students, teachers and parents who work
              together to make the DD School journey meaningful and successful.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
