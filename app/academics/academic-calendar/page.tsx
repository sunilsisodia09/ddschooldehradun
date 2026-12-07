
import PageHero from "@/components/Common/PageHero";

export default function AcademicCalendarPage() {
  return (
    <>
      <PageHero
        title="Academic Calendar"
        subtitle="Important dates and activities across the school year."
      />

      <section className="section">
        <div className="container">
          <div className="prose-card">
            <h2>Academic Calendar</h2>

            <p>
              Please contact the school office for the latest approved
              academic calendar, holidays, examination dates and parent
              meeting schedule.
            </p>

            <p>
              For accurate and updated information, please contact the
              school office.
            </p>

            <div className="academic-calendar-contact">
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
        </div>
      </section>
    </>
  );
}
