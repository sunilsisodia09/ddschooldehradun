
import { school } from "@/data/school";
import SectionHeading from "@/components/Common/SectionHeading";

export default function PrincipalSection() {
  return (
    <section className="section">
      <div className="container principal-grid">
        <div className="principal-image">
          <img
            src="/images/gallery/sch.jpeg"
            alt="School Principal"
          />
        </div>

        <div>
          <SectionHeading
            
            title="Learning with Purpose, Growing with Confidence"
          />

          <blockquote className="principal-quote">
            “{school.principalMessage}”
          </blockquote>

        
       
        </div>
      </div>
    </section>
  );
}
