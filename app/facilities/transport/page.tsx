import PageHero from "@/components/Common/PageHero";

export default function TransportPage() {
  return (
    <>
      <PageHero
        title="School Transport"
        subtitle="Student transport information and safety arrangements."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Contact the school office for route availability, timings,
              transport fees and current safety procedures.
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
