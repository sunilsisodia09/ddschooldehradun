
import Link from "next/link";
import PageHero from "@/components/Common/PageHero";
import "./fee-structure.css";

const feeCategories = [
  {
    number: "01",
    title: "Admission Fee",
    description:
      "One-time admission-related charges applicable at the time of enrolment, as per school policy.",
    icon: "🎓",
  },
  {
    number: "02",
    title: "Tuition Fee",
    description:
      "Academic charges for classroom teaching, learning activities and educational support.",
    icon: "📚",
  },
  {
    number: "03",
    title: "Annual Charges",
    description:
      "Applicable annual charges, if any, as communicated by the school for the academic session.",
    icon: "📅",
  },
  {
    number: "04",
    title: "Other Applicable Charges",
    description:
      "Additional charges for applicable facilities or services, as per the school's official fee policy.",
    icon: "🏫",
  },
];

const paymentSteps = [
  {
    number: "01",
    title: "Contact the School Office",
    description:
      "Get the latest class-wise fee details and payment schedule.",
  },
  {
    number: "02",
    title: "Confirm Applicable Charges",
    description:
      "Understand the fee components and payment deadlines for your child's class.",
  },
  {
    number: "03",
    title: "Complete Payment",
    description:
      "Pay through the payment methods officially provided by the school.",
  },
  {
    number: "04",
    title: "Keep Your Receipt",
    description:
      "Collect and retain the payment receipt for your records.",
  },
];

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        title="Fee Structure"
        subtitle="Find information about school fees, payment procedures and important guidelines at DD School."
      />

      <section className="dd-fee-section">
        <div className="container">
          <div className="fee-intro">
            <span className="fee-label">DD SCHOOL ADMISSIONS</span>
            <h2>Transparent Fee Information for Parents</h2>
            <p>
              We understand that fee information is an important part of
              choosing the right school. Our team is available to help
              parents understand the applicable charges, payment schedule
              and fee-related procedures.
            </p>
          </div>

          <div className="fee-banner">
            <div className="fee-banner-content">
              <span className="fee-label">PLAN WITH CONFIDENCE</span>
              <h2>Quality Education, Clear Information</h2>
              <p>
                Contact the DD School admission office for the latest
                class-wise fee structure and details about the current
                academic session.
              </p>
              <Link href="/admission/enquiry" className="fee-button">
                Fee Enquiry <span>→</span>
              </Link>
            </div>

            <div className="fee-banner-image">
              <img
                src="https://images.unsplash.com/photo-1453738773917-9c3eff1db985?auto=format&fit=crop&w=1000&q=85"
                alt="Education books and study materials"
              />
            </div>
          </div>

          <div className="fee-heading">
            <span className="fee-label">FEE COMPONENTS</span>
            <h2>Understanding School Fees</h2>
            <p>
              The following are general fee categories. Actual applicability
              and amounts should be confirmed with the school office.
            </p>
          </div>

          <div className="fee-category-grid">
            {feeCategories.map((item) => (
              <article className="fee-category-card" key={item.number}>
                <div className="fee-card-top">
                  <span className="fee-card-number">{item.number}</span>
                  <span className="fee-card-icon">{item.icon}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="fee-info-panel">
            <div className="fee-info-content">
              <span className="fee-label">IMPORTANT INFORMATION</span>
              <h2>Get the Latest Class-Wise Fee Details</h2>
              <p>
                Fee amounts may differ according to class, academic
                session and applicable facilities. Please contact the
                school office before making any payment.
              </p>

              <ul>
                <li>
                  <span>✓</span> Confirm the current academic session.
                </li>
                <li>
                  <span>✓</span> Ask for class-wise fee details.
                </li>
                <li>
                  <span>✓</span> Check payment dates and instalments.
                </li>
                <li>
                  <span>✓</span> Confirm any additional applicable charges.
                </li>
                <li>
                  <span>✓</span> Always collect an official payment receipt.
                </li>
              </ul>
            </div>

            <div className="fee-info-image">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85"
                alt="Financial planning and fee records"
              />
            </div>
          </div>

          <div className="fee-heading payment-heading">
            <span className="fee-label">PAYMENT GUIDELINES</span>
            <h2>How to Complete Fee Payment</h2>
            <p>
              Follow these general steps and confirm the official payment
              procedure with the school.
            </p>
          </div>

          <div className="fee-payment-grid">
            {paymentSteps.map((step) => (
              <article className="fee-payment-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className="fee-notice">
            <span className="fee-notice-icon">ℹ️</span>
            <div>
              <h3>Fee Policy & Important Notice</h3>
              <p>
                The fee structure, concessions, refunds, late payment
                charges and payment deadlines are subject to the official
                school policy. Please obtain the latest fee details directly
                from DD School. Do not make payments to unauthorised
                individuals or accounts.
              </p>
            </div>
          </div>

          <div className="fee-bottom">
            <span className="fee-label">NEED MORE INFORMATION?</span>
            <h2>We Are Happy to Help</h2>
            <p>
              For class-wise fee details, payment schedules and other
              admission-related questions, contact our school team.
            </p>
            <Link href="/admission/enquiry" className="fee-button">
              Contact Admission Office <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
