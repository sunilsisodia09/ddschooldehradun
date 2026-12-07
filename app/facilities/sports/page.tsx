import PageHero from "@/components/Common/PageHero";

export default function SportsPage() {
  return (
    <>
      <PageHero
        title="Sports & Physical Education"
        subtitle="Promoting fitness, teamwork and sportsmanship."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Physical education gives students opportunities to build
              healthy habits, confidence, discipline and cooperation.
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
