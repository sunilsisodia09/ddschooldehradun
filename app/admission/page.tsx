import PageHero from "@/components/Common/PageHero";

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        subtitle="We look forward to welcoming your family to our school."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Contact our admissions team to learn about available classes,
              required documents, school visits and the application process.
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
