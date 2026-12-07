
import { school } from "@/data/school";
import SectionHeading from "@/components/Common/SectionHeading";

export default function PrincipalSection() {
  return (
    <section className="section">
      <div className="container principal-grid">
        <div className="principal-image">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
            alt="School Principal"
          />
        </div>

        <div>
          <SectionHeading
            eyebrow="A MESSAGE FROM OUR PRINCIPAL"
            title="Learning with Purpose, Growing with Confidence"
          />

          <blockquote className="principal-quote">
            “{school.principalMessage}”
          </blockquote>

          <strong>{school.principal}</strong>
          <p className="muted">Principal</p>
        </div>
      </div>
    </section>
  );
}
