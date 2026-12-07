
import PageHero from "@/components/Common/PageHero";
import "./contact.css";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We would be happy to hear from you."
      />

      <section className="contact-section section">
        <div className="container">
          {/* Introduction */}
          <div className="contact-intro">
            <span className="contact-label">GET IN TOUCH</span>
            <h2>We Are Here to Help You</h2>
            <p>
              Have questions about admissions, academics or school
              activities? Contact D.D. Public School. Our team will
              be happy to assist you.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Visit Our School</h3>
              <p>
                Near Punjab &amp; Sindh Bank,
                <br />
                Garhi Cantt. Chowk,
                <br />
                Dehradun, Uttarakhand, India
              </p>
              <a
                href="https://www.google.com/maps?ll=28.767021,77.999577&z=15&t=m&hl=en-US&gl=US&mapclient=embed&q=D.D.+public+school"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Get Directions →
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3>Call the School</h3>
              <p>
                Speak with our school office for assistance.
              </p>

              <a
                href="tel:01352559361"
                className="contact-link"
              >
                0135-2559361
              </a>

              <a
                href="tel:+916399719881"
                className="contact-link"
              >
                +91-6399719881
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h3>Email Us</h3>
              <p>
                Send your questions and enquiries to our official
                school email address.
              </p>

              <a
                href="mailto:ddps.dun@gmail.com"
                className="contact-link"
              >
                ddps.dun@gmail.com
              </a>
            </div>
          </div>

          {/* School Details and Map */}
          <div className="contact-details">
            <div className="contact-details-content">
              <span className="contact-label">
                D.D. PUBLIC SCHOOL
              </span>

              <h2>Visit Our Campus</h2>

              <p>
                We welcome parents and visitors to connect with our
                school office for information, appointments and
                admission enquiries.
              </p>

              <div className="detail-row">
                <span>📍</span>
                <div>
                  <strong>School Address</strong>
                  <p>
                    Near Punjab &amp; Sindh Bank, Garhi Cantt. Chowk,
                    Dehradun, Uttarakhand, India
                  </p>
                </div>
              </div>

              <div className="detail-row">
                <span>☎️</span>
                <div>
                  <strong>Phone Numbers</strong>
                  <p>0135-2559361 / +91-6399719881</p>
                </div>
              </div>

              <div className="detail-row">
                <span>✉️</span>
                <div>
                  <strong>Email Address</strong>
                  <p>ddps.dun@gmail.com</p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps?ll=28.767021,77.999577&z=15&t=m&hl=en-US&gl=US&mapclient=embed&q=D.D.+public+school"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button"
              >
                Open Google Maps →
              </a>
            </div>

            {/* Google Maps - No extra package required */}
            <div className="contact-map">
              <iframe
                src="https://maps.google.com/maps?q=28.767021,77.999577&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="D.D. Public School Location"
                allowFullScreen
              />
            </div>
          </div>

          {/* Enquiry Banner */}
          <div className="contact-banner">
            <div>
              <span>ADMISSIONS &amp; GENERAL ENQUIRIES</span>
              <h2>Have a Question?</h2>
              <p>
                Get in touch with D.D. Public School for admission
                guidance and other school-related information.
              </p>
            </div>

            <a
              href="/admission/enquiry"
              className="contact-button"
            >
              Enquire Now →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
