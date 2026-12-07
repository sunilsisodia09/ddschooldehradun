import PageHero from "@/components/Common/PageHero";

export default function SmartClassesPage() {
  return (
    <>
      <PageHero
        title="Smart Classrooms"
        subtitle="Technology-supported learning experiences."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Digital teaching tools can help explain complex ideas,
              encourage participation and enrich classroom activities.
            </p>
            <p>
              For accurate and updated information, please contact the school office.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
