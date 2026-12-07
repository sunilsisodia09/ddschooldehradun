
import PageHero from "@/components/Common/PageHero";
import "./administrative-staff.css";

const staffMembers = [
  {
    name: "Administrative Officer",
    role: "School Administration",
    description:
      "Coordinates daily school operations, administration and institutional activities.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Admission Coordinator",
    role: "Admissions & Enquiries",
    description:
      "Assists parents and students with admission procedures and enquiries.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Office Executive",
    role: "Office & Records",
    description:
      "Supports documentation, student records and daily office activities.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Accounts Executive",
    role: "Accounts & Finance",
    description:
      "Assists with fee records, accounts and other financial documentation.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Front Desk Executive",
    role: "Parent Support",
    description:
      "Welcomes visitors and helps parents with school-related information.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Office Assistant",
    role: "Administrative Support",
    description:
      "Supports daily office coordination and essential administrative work.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
  },
];

export default function AdministrativeStaffPage() {
  return (
    <>
      <PageHero
        title="Administrative Staff"
        subtitle="Meet the dedicated team supporting the smooth functioning of DD School."
      />

      <section className="admin-staff-section">
        <div className="container">
          <div className="admin-staff-intro">
            <span className="admin-label">OUR SUPPORT TEAM</span>
            <h2>Behind Every Successful School</h2>
            <p>
              Our administrative team plays an important role in maintaining
              an organised, welcoming and efficient school environment.
              From admissions and communication to records and office
              management, the team works to support students, parents and
              teachers.
            </p>
          </div>

          <div className="admin-staff-banner">
            <div>
              <span className="admin-label">DD SCHOOL</span>
              <h2>Dedicated Service, Every Day</h2>
              <p>
                We believe that good administration creates a better
                learning environment. Our support team works with
                responsibility, care and professionalism.
              </p>
            </div>

            <div className="admin-banner-icon">
              <span>🏫</span>
              <h3>Our Administrative Team</h3>
              <p>Supporting the School Community</p>
            </div>
          </div>

          <div className="admin-staff-heading">
            <span className="admin-label">MEET OUR TEAM</span>
            <h2>Administrative Department</h2>
            <p>
              The people who help keep school activities organised and
              running smoothly.
            </p>
          </div>

          <div className="admin-staff-grid">
            {staffMembers.map((member, index) => (
              <article className="admin-staff-card" key={member.name}>
                <div className="admin-staff-image">
                  <img src={member.image} alt={member.name} />
                  <span className="admin-staff-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="admin-staff-info">
                  <span className="admin-staff-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="admin-staff-bottom">
            <span>🤝</span>
            <h2>Working Together for Better Education</h2>
            <p>
              Our administrative staff is committed to providing a
              supportive experience for every student and parent.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
