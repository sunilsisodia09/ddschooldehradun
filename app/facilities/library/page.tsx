import PageHero from "@/components/Common/PageHero";

export default function LibraryPage() {
  return (
    <>
      <PageHero
        title="Library"
        subtitle="A welcoming space for reading, research and imagination."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Our library programme encourages reading habits, information
              skills and independent exploration.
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
