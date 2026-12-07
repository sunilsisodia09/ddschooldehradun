import PageHero from "@/components/Common/PageHero";
import StaffGrid from "@/components/Staff/StaffGrid";

export default function StaffPage() {
  return (
    <>
      <PageHero
        title="Our Staff"
        subtitle="Meet the people who support learning and student wellbeing."
      />
      <section className="section">
        <div className="container">
          <StaffGrid />
        </div>
      </section>
    </>
  );
}
