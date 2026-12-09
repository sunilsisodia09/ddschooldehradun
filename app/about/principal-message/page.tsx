
import PageHero from "@/components/Common/PageHero";
import { school } from "@/data/school";

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHero
        title="Chairman's Message"
        subtitle="A message from the Principal of DD School, inspiring every student to learn, grow and achieve."
      />

      <section className="section">
        <div className="container">
          <div className="principal-grid">
            <div className="principal-image">
              <img
                src="/images/hero/chairmansira.png"
                alt="Principal of DD School"
              />
            </div>

            <div className="prose-card">
              <span className="eyebrow">MESSAGE FROM THE Chairman</span>

              <h2>Welcome to D.D. School</h2>
               <h3>  D.D. Public School, Dehradun</h3>
              <p>
              
It gives me immense pleasure to share my vision for our school through this newsletter.

              </p>

              <p>
               From its very inception, our institution has been guided by a simple yet powerful belief: quality education should be accessible to every child at an affordable cost. We are committed to creating an environment where academic excellence, character building, and holistic development go hand in hand, ensuring that every student receives the opportunities they deserve to thrive.
              </p>

             


              <div className="principal-signature">
                <h3>MR. JITENDRA YADAV</h3>
                <p>Chairman, D.D. School</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

