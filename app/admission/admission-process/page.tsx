
import Link from "next/link";
import PageHero from "@/components/Common/PageHero";
import "./admission-process.css";

const admissionSteps = [
  {
    number: "01",
    title: "Enquiry & Guidance",
    description:
      "Contact the DD School admission office to learn about available classes, admission requirements and the application process.",
    icon: "ðŸ“ž",
  },
  {
    number: "02",
    title: "School Visit",
    description:
      "Visit the school campus with your family to understand the learning environment and available facilities.",
    icon: "ðŸ«",
  },
  {
    number: "03",
    title: "Application Form",
    description:
      "Collect and complete the admission application form with accurate student and parent information.",
    icon: "ðŸ“",
  },
  {
    number: "04",
    title: "Document Submission",
    description:
      "Submit the required documents to the school office for verification as per the school's admission guidelines.",
    icon: "ðŸ“‚",
  },
  {
    number: "05",
    title: "Interaction / Assessment",
    description:
      "Attend any student interaction or assessment if required for the selected class.",
    icon: "ðŸŽ“",
  },
  {
    number: "06",
    title: "Admission Confirmation",
    description:
      "Complete the applicable admission formalities and receive confirmation from the school office.",
    icon: "âœ…",
  },
];

const documents = [
  "Completed admission application form",
  "Student's birth certificate",
  "Recent passport-size photographs",
  "Previous school's report card, if applicable",
  "Transfer certificate, if applicable",
  "Parent or guardian identity proof",
  "Address proof, if required",
];

export default function AdmissionProcessPage() {
  return (
    <>
      <PageHero
        title="Admission Process"
        subtitle="Your journey towards quality education begins here. Explore the admission process at DD School."
      />

      <section className="admission-process-section">
        <div className="container">
          <div className="admission-welcome">
            <span className="admission-label">WELCOME TO DD SCHOOL</span>
            <h2>Begin Your Child&apos;s Learning Journey With Us</h2>
            <p>
              We welcome parents and students who are looking for a supportive
              environment focused on education, values, confidence and
              overall development. Our admission team is available to guide
              families through the process.
            </p>
          </div>

          <div className="admission-banner">
            <div className="admission-banner-content">
              <span className="admission-label">ADMISSIONS OPEN</span>
              <h2>A Bright Future Starts With the Right Education</h2>
              <p>
                Take the first step towards an enriching school experience.
                Connect with our admission office for information about
                classes, eligibility and current availability.
              </p>
              <Link href="/admission/enquiry" className="admission-cta">
                Enquire Now <span>â†’</span>
              </Link>
            </div>

            <div className="admission-banner-image">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
                alt="Students learning in a classroom"
              />
            </div>
          </div>

          <div className="admission-heading">
            <span className="admission-label">HOW TO APPLY</span>
            <h2>Our Admission Process</h2>
            <p>
              Follow these steps to understand how to apply for admission
              at DD School.
            </p>
          </div>

          <div className="admission-steps-grid">
            {admissionSteps.map((step) => (
              <article className="admission-step-card" key={step.number}>
                <div className="admission-step-top">
                  <span className="admission-step-number">
                    {step.number}
                  </span>
                  <span className="admission-step-icon">{step.icon}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className="admission-documents">
            <div className="documents-content">
              <span className="admission-label">BEFORE YOU APPLY</span>
              <h2>Documents Required</h2>
              <p>
                Parents may be asked to provide the following documents
                during the admission process. The final list should be
                confirmed with the school office.
              </p>

              <ul>
                {documents.map((document, index) => (
                  <li key={index}>
                    <span>âœ“</span>
                    {document}
                  </li>
                ))}
              </ul>
            </div>

            <div className="documents-image">
              <img
                src="https://images.unsplash.com/photo-1453738773917-9c3eff1db985?auto=format&fit=crop&w=900&q=85"
                alt="School admission documents and stationery"
              />
            </div>
          </div>

          <div className="admission-note">
            <span>â„¹ï¸</span>
            <div>
              <h3>Important Admission Information</h3>
              <p>
                Admission eligibility, age criteria, available seats,
                assessment requirements, fees and document requirements
                may vary by class and academic session. Please contact
                the DD School office for the latest official information.
              </p>
            </div>
          </div>

          <div className="admission-bottom">
            <span className="admission-label">TAKE THE NEXT STEP</span>
            <h2>We Are Here to Help You</h2>
            <p>
              Have questions about admissions? Send us an enquiry and
              our team can guide you through the next steps.
            </p>
            <Link href="/admission/enquiry" className="admission-cta">
              Submit Admission Enquiry <span>â†’</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

