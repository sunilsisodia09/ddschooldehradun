
import PageHero from "@/components/Common/PageHero";
import EnquiryForm from "@/components/Common/EnquiryForm";

export default function EnquiryPage() {
  return (
    <>
      <PageHero
        title="Admission Enquiry"
        subtitle="Send us your details and our team can get in touch."
      />

      <section className="section">
        <div className="container">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
