
import PageHero from "@/components/Common/PageHero";

export default function ExaminationSystemPage() {
  return (
    <>
      <PageHero
        title="Examination System"
        subtitle="Assessment that supports progress and understanding."
      />

      <section className="section">
        <div className="container">
          <div className="prose-card">
            <h2>Student Assessment System</h2>

            <p>
              Student progress is reviewed through classwork, assignments,
              projects, periodic assessments and formal examinations.
              These activities help teachers understand student learning
              and identify areas for improvement.
            </p>

            <h3>Assessment Methods</h3>

            <ul>
              <li>Regular classroom assessments</li>
              <li>Homework and class assignments</li>
              <li>Project work and practical activities</li>
              <li>Periodic tests and examinations</li>
              <li>Student participation and overall progress</li>
            </ul>

            <p>
              The approved assessment schedule and examination policy
              can be obtained from the school office.
            </p>

            <h3>Contact School Office</h3>

            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:01352559361">0135-2559361</a>
            </p>

            <p>
              <strong>Mobile:</strong>{" "}
              <a href="tel:+916399719881">+91 6399719881</a>
            </p>

            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:ddps.dun@gmail.com">
                ddps.dun@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
