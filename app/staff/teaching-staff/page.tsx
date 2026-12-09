
import PageHero from "@/components/Common/PageHero";
import "./teaching-staff.css";

const teachers = [

  {
  name: "Divya goyal ",
  designation: " Coordinator ",
  subject: "Maths",
  qualification: " Msc Maths, MA English, MA Education + B.Ed.",
  image: "/images/staff/div.jpeg",
},
{
  name: "Himani Kandari",
  designation: " TGT",
  subject: "English",
  qualification: " Postgraduate (M.Com.), B.Ed.",
  image: "/images/staff/hk.jpeg",
},
{
  name: "Surbhi Singh ",
  designation: " PRT",
  subject: "Mother Teacher",
  qualification: " B.Sc (microbiology )+ M.Sc (microbiology )+ B.Ed .",
  image: "/images/staff/hk.jpeg",
},
{
  name: "Swati Bhandari ",
  designation: " PRT",
  subject: "EVS , Maths , Hindi , GK",
  qualification: " B.Sc , B.Ed ( M.Sc Botany - pursuing )",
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
  name: "Ankita  ",
  designation: " TGT",
  subject: "Social Science",
  qualification: "M.A.(Political science) , B.Ed.",
  image: "/images/staff/la.jpeg",
},
{
  name: " Aparna",
  designation: " PRT",
  subject: "Hindi and EVS",
  qualification: "Graduation + B.Ed",
  image: "/images/staff/mb.jpeg",
},
{
  name: " Nishtha Limbu ",
  designation: " PRT",
  subject: "English",
  qualification: "M.A. English (B.Ed pursuing)",
  image: "/images/staff/mn.jpeg",
},
{
  name: " Anjali rawat ",
  designation: " PRT",
  subject: "Science",
  qualification: "Masters in science ( zoology)",
  image: "/images/staff/fg.jpeg",
},
{
  name: " Kalyani Sharma  ",
  designation: " PRT",
  subject: "Mother Teacher ( L.K.G)",
  qualification: "M.A ( Eng. literature) + B.Ed",
  image: "/images/staff/b.jpeg",
},
{
  name: "Deepti Bisht  ",
  designation: " PRT",
  subject: "Mother Teacher",
  qualification: "Graduation + NTT",
  image: "/images/staff/c.jpeg",
},
{
  name: "Jayati Gopal Rana  ",
  designation: " PRT",
  subject: "English, Social Science, E.V.S, GK",
  qualification: "GM.A. English + B.Ed ",
  image: "/images/staff/mj.jpeg",
},
{
  name: "Neelam Uniyal   ",
  designation: " PRT",
  subject: "Hindi",
  qualification: "Hindi MA.ShriBhagwatgeeta B.ed",
  image: "/images/staff/g.jpeg",
},
{
  name: "Gaurav Jain  ",
  designation: " TGT",
  subject: "Computer",
  qualification: "M.Tech (CSE) Designation",
  image: "/images/staff/gv.jpeg",
},
{
  name: "Subhadra Sen",
  designation: " PRT",
  subject: "Science, Maths",
  qualification: "MSc (Chemistry)",
  image: "/images/staff/po.jpeg",
},
{
  name: "Hema Pant",
  designation: " TGT",
  subject: "Science",
  qualification: "MSc( Chemistry), BEd",
  image: "/images/staff/j.jpeg",
},
{
  name: "Sakshi Budakoti",
  designation: " TGT",
  subject: "English and Maths",
  qualification: "B.Sc (B.ed and masters pursuing)",
  image: "/images/staff/cu.jpeg",
},
{
  name: "Simran Chandel ",
  designation: " PRT",
  subject: " Computers",
  qualification: "B.A. + B.Ed + M.A. ",
  image: "/images/staff/sak.jpeg",
},
{
  name: "Swati Bhandari",
  designation: " PRT",
  subject: "EVS , Maths , Hindi",
  qualification: "B.Sc , B.Ed ( M.Sc Botany - pursuing )",
  image: "/images/staff/f.jpeg",
},
{
  name: "Sakshi Yadav",
  designation: " TGT",
  subject: "EScience",
  qualification: "M.Sc(Zoology)+ B.Ed",
  image: "/images/staff/divya.jpeg",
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
