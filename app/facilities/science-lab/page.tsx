import PageHero from "@/components/Common/PageHero";

export default function ScienceLabPage() {
  return (
    <>
      <PageHero
        title="Science Laboratory"
        subtitle="Learning science through observation and practical exploration."
      />
      <section className="section">
        <div className="container">
          <div className="prose-card">
            <p>
              Practical activities help students connect scientific ideas
              with the world around them.
            </p>
            <p>
              Add verified lab details and safety arrangements here.
              For accurate and updated information, please contact the school office.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
