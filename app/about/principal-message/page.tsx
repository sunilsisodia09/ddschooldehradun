
import PageHero from "@/components/Common/PageHero";
import { school } from "@/data/school";

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHero
        title="Principal's Message"
        subtitle="A message from the Principal of DD School, inspiring every student to learn, grow and achieve."
      />

      <section className="section">
        <div className="container">
          <div className="principal-grid">
            <div className="principal-image">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                alt="Principal of DD School"
              />
            </div>

            <div className="prose-card">
              <span className="eyebrow">MESSAGE FROM THE PRINCIPAL</span>

              <h2>Welcome to DD School</h2>

              <p>
                Education is not just about acquiring knowledge; it is about
                developing character, confidence, creativity and a lifelong
                passion for learning.
              </p>

              <p>
                At DD School, we believe that every child has unique abilities
                and unlimited potential. Our aim is to provide a supportive,
                disciplined and inspiring learning environment where students
                can discover their strengths and achieve their goals.
              </p>

              <p>
                We focus on academic excellence, moral values, sports,
                creativity and overall personality development. Our dedicated
                teachers work continuously to guide students and encourage
                them to become responsible, confident and compassionate
                individuals.
              </p>

              <p>
                We also believe that parents and teachers are important
                partners in a child&apos;s educational journey. Together, we can
                build a strong foundation for a successful future.
              </p>

              <p>
                I warmly welcome all students and parents to be a part of the
                DD School family. Let us work together towards a brighter
                future.
              </p>

              <div className="principal-signature">
                <h3>{school.principal}</h3>
                <p>Principal, DD School</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

