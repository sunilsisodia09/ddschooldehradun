
import PageHero from "@/components/Common/PageHero";
import "./teaching-staff.css";

const teachers = [

{
  name: "Himani Kandari",
  designation: " TGT",
  subject: "English",
  qualification: " Postgraduate (M.Com.), B.Ed.",
  image: "/images/staff/hk.jpeg",
},
{
  name: " Arti Thapa",
  designation: " PRT",
  subject: "Mother Teacher",
  qualification: "Graduation + NTT",
  image: "/images/staff/d.jpeg",
},
{
  name: "",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/a.jpeg",
},
{
  name: "",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/as.jpeg",
},
{
  name: "",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/b.jpeg",
},
{
  name: "",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/c.jpeg",
},
{
  name: "",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/cu.jpeg",
},
{
  name: "",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/d.jpeg",
},
{
  name: "",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/e.jpeg",
},
{
  name: "Purnima",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/f.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/fg.jpeg",
},
{
  name: "Purnima",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/g.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/h.jpeg",
},
{
  name: "Purnima",
  designation: " Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/hh.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/i.jpeg",
},
{
  name: "Purnima",
  designation: "Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/j.jpeg",
},
{
  name: "Purnima",
  designation: "Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/l.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/la.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/m.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/mb.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/mj.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/mn.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/po.jpeg",
},
{
  name: "Purnima",
  designation: "Senior Teacher",
  subject: "English",
  qualification: "M.A. English, B.Ed.",
  image: "/images/staff/lk.jpeg",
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
