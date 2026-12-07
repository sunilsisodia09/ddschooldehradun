
import Image from "next/image";
import SectionHeading from "@/components/Common/SectionHeading";
import "./ClassesSection.css";

const learningPoints = [
  {
    title: "Personalised Learning",
    description:
      "At D.D. Public School in Dehradun, we embrace an educational approach that considers the unique needs, interests and abilities of every student. Through competency-based progression, flexible learning environments and personalised instruction, students receive the support they need to grow. This approach also nurtures self-reflection and self-advocacy, empowering students to take an active role in their learning journey.",
  },
  {
    title: "Skill Based Knowledge",
    description:
      "We strive to develop practical experience in our students through activity-based education. Our hands-on learning methods help enhance conceptual understanding, build confidence and encourage independence, preparing students for future academic and professional opportunities.",
  },
  {
    title: "Collaborative Approach",
    description:
      "Our teaching strategies encourage students to work together while respecting one another's ideas and efforts. Collaborative learning helps students gain essential knowledge, develop critical life skills and cultivate positive attitudes, teamwork, empathy and responsible behaviour.",
  },
  {
    title: "Evaluation of Student Development",
    description:
      "We believe in continuous assessment to monitor every student's academic and personal growth. Our evaluation methods help identify each learner's strengths and areas for improvement, enabling personalised guidance that supports every child in achieving their potential.",
  },
];

export default function ClassesSection() {
  return (
    <section className="classes-section">
      <div className="classes-container">
        <div className="classes-layout">

          {/* LEFT CONTENT */}
          <div className="classes-content">
            <div className="classes-heading">
              <span className="classes-eyebrow">
                OUR LEARNING APPROACH
              </span>

              <h2>
                Creating Future Leaders
                <br />
                Through <span>Holistic Development</span>
              </h2>

              <p className="classes-intro">
                At D.D. Public School, we focus on nurturing
                confident, creative and responsible learners
                through a balanced approach to education.
              </p>
            </div>

            <div className="classes-points">
              {learningPoints.map((point, index) => (
                <article
                  className="classes-point"
                  key={point.title}
                >
                  <div className="classes-point-heading">
                    <span className="classes-point-number">
                      0{index + 1}
                    </span>

                    <h3>{point.title}</h3>
                  </div>

                  <p>{point.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="classes-image-column">
            <div className="classes-image-wrapper">
              <Image
                src="/images/classes/learning-environment.jpg"
                alt="Students learning in a school classroom"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 45vw"
                className="classes-main-image"
              />

              <div className="classes-image-overlay" />
            </div>

            <div className="classes-image-caption">
              <span className="classes-caption-icon">✦</span>
              <div>
                <strong>Learning Beyond Classrooms</strong>
                <p>Building knowledge, confidence and character</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
