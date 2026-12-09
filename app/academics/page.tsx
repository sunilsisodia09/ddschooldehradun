
import Link from "next/link";
import {
  CalendarDays,
  FileText,
  Download,
  Bell,
  Trophy,
  BookOpen,
  Phone,
  Mail,
  ArrowRight,
  GraduationCap,
  ClipboardCheck,
  Users,
  Target,
  Award,
  School,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./academics.css";

const documents = [
  {
    title: "Academic Calendar 2026–27",
    description:
      "Download the academic calendar for school activities, holidays, examinations and important dates.",
    file: "/documents/academic-calendar-2026-27.pdf",
    icon: CalendarDays,
    type: "Official Academic Calendar",
  },
  {
    title: "School  Circulars",
    description:
      "Access school announcements, important circulars, holiday information and academic updates.",
    file: "/documents/school-notices.pdf",
    icon: Bell,
    type: "School Information",
  },
  {
    title: "School Diary",
    description:
      "Explore the academic accomplishments and outstanding performances of our students.",
    file: "/documents/academic-achievements.pdf",
    icon: Trophy,
    type: "School Diary",
  },
];

const academicFlow = [
  {
    number: "01",
    title: "Beginning of Academic Session",
    description:
      "The academic session begins with student orientation, classroom introductions and learning preparation.",
  },
  {
    number: "02",
    title: "Classroom Learning",
    description:
      "Regular teaching, interactive lessons, assignments and activities help students develop knowledge and skills.",
  },
  {
    number: "03",
    title: "Periodic Assessments",
    description:
      "Regular class tests, assignments and assessments help monitor student learning and progress.",
  },
  {
    number: "04",
    title: "Term Examinations",
    description:
      "Students participate in scheduled examinations to demonstrate their understanding and academic development.",
  },
  {
    number: "05",
    title: "Results & Parent Interaction",
    description:
      "Academic progress is reviewed and shared with parents to support continuous student improvement.",
  },
  {
    number: "06",
    title: "Annual Evaluation",
    description:
      "The academic year concludes with annual assessments, progress reviews and preparation for the next session.",
  },
];

const academicFeatures = [
  {
    icon: BookOpen,
    title: "Quality Classroom Learning",
    description:
      "A structured learning environment that encourages understanding, curiosity and active participation.",
  },
  {
    icon: Target,
    title: "Continuous Assessment",
    description:
      "Regular assessment and feedback help students identify their strengths and areas for improvement.",
  },
  {
    icon: Users,
    title: "Student Development",
    description:
      "Academic learning is supported by activities that encourage confidence, discipline and teamwork.",
  },
  {
    icon: Award,
    title: "Achievement & Excellence",
    description:
      "Students are encouraged to work hard, develop their abilities and celebrate their achievements.",
  },
];

export default function AcademicCalendarPage() {
  return (
    <>
      <PageHero
        title="Academic Calendar"
        subtitle="Explore the academic year, important school dates, examinations, notices and student achievements at D.D. Public School."
      />

      <main className="academic-page">

        {/* Introduction */}
        <section className="academic-intro container">
          <span className="academic-label">ACADEMIC INFORMATION</span>

          <h2>
            Building Knowledge, Skills & A Bright Future
          </h2>

          <p>
            At D.D. Public School, Dehradun, we believe that education is
            the foundation of a successful future. Our academic approach
            focuses on meaningful classroom learning, regular assessment,
            student participation and overall development.
          </p>

          <p>
            This page provides access to the academic calendar, school
            notices, examination information and important academic
            documents for students and parents.
          </p>

          <div className="academic-intro-points">
            <span><GraduationCap size={19} /> Student-focused learning</span>
            <span><ClipboardCheck size={19} /> Regular assessment</span>
            <span><Trophy size={19} /> Academic achievement</span>
          </div>
        </section>

        {/* PDF Documents */}
        <section className="academic-documents container">
          <div className="academic-section-heading">
            <span className="academic-label">DOWNLOAD CENTRE</span>
            <h2>Academic Calendar & Documents</h2>
            <p>
              Access important school documents and download the official
              PDFs for your reference.
            </p>
          </div>

          <div className="academic-document-grid">
            {documents.map((document) => {
              const Icon = document.icon;

              return (
                <article
                  className="academic-document-card"
                  key={document.title}
                >
                  <div className="academic-document-icon">
                    <Icon size={30} />
                  </div>

                  <span className="academic-document-type">
                    {document.type}
                  </span>

                  <h3>{document.title}</h3>

                  <p>{document.description}</p>

                  <div className="academic-document-actions">
                    <Link
                      href={document.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="academic-view-btn"
                    >
                      <FileText size={17} />
                      View PDF
                    </Link>

                    <a
                      href={document.file}
                      download
                      className="academic-download-btn"
                      aria-label={`Download ${document.title}`}
                    >
                      <Download size={18} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* About academic system */}
        <section className="academic-about-section">
          <div className="container">
            <div className="academic-section-heading">
              <span className="academic-label">LEARNING AT D.D. PUBLIC SCHOOL</span>
              <h2>Our Academic Approach</h2>
              <p>
                We aim to create a positive learning environment where
                students are encouraged to learn, participate and grow
                with confidence.
              </p>
            </div>

            <div className="academic-feature-grid">
              {academicFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article className="academic-feature-card" key={feature.title}>
                    <div className="academic-feature-icon">
                      <Icon size={28} />
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Academic process */}
        <section className="academic-flow-section">
          <div className="container">
            <div className="academic-section-heading">
              <span className="academic-label">ACADEMIC PROCESS</span>
              <h2>How Our Academic Year Works</h2>
              <p>
                An overview of the key stages followed during the school
                academic session.
              </p>
            </div>

            <div className="academic-timeline">
              {academicFlow.map((item) => (
                <div
                  className="academic-timeline-item"
                  key={item.number}
                >
                  <div className="academic-timeline-number">
                    {item.number}
                  </div>

                  <div className="academic-timeline-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic calendar information */}
        <section className="academic-calendar-info container">
          <div className="academic-calendar-info-card">
            <div className="academic-calendar-info-icon">
              <CalendarDays size={38} />
            </div>

            <div>
              <span className="academic-label">PLAN YOUR SCHOOL YEAR</span>
              <h2>Stay Updated With Important Dates</h2>
              <p>
                The academic calendar contains important information
                regarding school activities, holidays, examination
                schedules, parent meetings and other academic events.
                Students and parents are encouraged to check the latest
                approved calendar and school notices regularly.
              </p>

              <Link
                href="/documents/academic-calendar-2026-27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="academic-calendar-cta"
              >
                Open Academic Calendar <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="academic-contact-section container">
          <div className="academic-contact-content">
            <div className="academic-contact-icon">
              <School size={35} />
            </div>

            <div>
              <span className="academic-label">D.D. PUBLIC SCHOOL, DEHRADUN</span>
              <h2>Contact the School Office</h2>
              <p>
                For the latest approved academic calendar, examination
                schedule, holidays, school notices or other academic
                information, please contact the school office.
              </p>
            </div>
          </div>

          <div className="academic-contact-links">
            <a href="tel:01352559361">
              <Phone size={18} />
              0135-2559361
            </a>

            <a href="tel:+916399719881">
              <Phone size={18} />
              +91 6399719881
            </a>

            <a href="mailto:ddps.dun@gmail.com">
              <Mail size={18} />
              ddps.dun@gmail.com
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
