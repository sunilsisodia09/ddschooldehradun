
"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Users,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./admission.css";

// Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx9HM0uEBXwsdOfc0qAN3phzzXgrHr7_iu_UQIcabvursCLzC87FKmwNkqL__z00VB_/exec";

const admissionSteps = [
  {
    number: "01",
    title: "Enquiry & Information",
    description:
      "Contact the school office or submit the online enquiry form to receive admission information.",
  },
  {
    number: "02",
    title: "Collect Admission Form",
    description:
      "Obtain the admission form from the school office and complete all required details.",
  },
  {
    number: "03",
    title: "Submit Documents",
    description:
      "Submit the completed form along with the required student and parent documents.",
  },
  {
    number: "04",
    title: "School Interaction",
    description:
      "The school office will guide you about any applicable interaction, assessment or further requirements.",
  },
  {
    number: "05",
    title: "Admission Confirmation",
    description:
      "After verification and approval, the school office will explain the fee payment and admission confirmation process.",
  },
];

const documents = [
  "Recent passport-size photographs of the student",
  "Birth certificate",
  "Previous class report card, if applicable",
  "Transfer certificate, if applicable",
  "Parent or guardian identity proof",
  "Address proof",
];

const initialForm = {
  studentName: "",
  classApplying: "",
  parentName: "",
  phone: "",
  email: "",
  message: "",
};

export default function AdmissionPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setSubmitted(false);
    setError("");

    try {
      const data = new URLSearchParams({
        studentName: form.studentName,
        classApplying: form.classApplying,
        parentName: form.parentName,
        phone: form.phone,
        email: form.email,
        message: form.message,
      });

      // Send enquiry to Google Sheets.
      // no-cors avoids browser CORS blocking for this simple POST.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: data,
      });

      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      console.error("Admission form error:", err);
      setError("Unable to send your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        title="Admissions"
        subtitle="Give your child a strong foundation for a bright and successful future at D.D. Public School, Dehradun."
      />

      <main className="admission-page">
        {/* Admission Introduction */}
        <section className="admission-intro container">
          <div className="admission-intro-content">
            <span className="admission-label">
              WELCOME TO D.D. PUBLIC SCHOOL
            </span>

            <h2>Begin Your Child&apos;s Learning Journey</h2>

            <p>
              We believe that every child deserves a supportive learning
              environment, meaningful opportunities and guidance to grow.
              Contact our school office to learn about admissions, available
              classes and the admission procedure.
            </p>

            <div className="admission-intro-actions">
              <a href="#admission-form" className="admission-primary-btn">
                Apply for Admission <ArrowRight size={18} />
              </a>

              <a href="tel:01352559361" className="admission-outline-btn">
                <Phone size={17} /> Call School
              </a>
            </div>
          </div>

          <div className="admission-intro-card">
            <div className="admission-intro-card-icon">
              <GraduationCap size={48} />
            </div>

            <span>ADMISSIONS OPEN</span>
            <h3>Shape a Brighter Future</h3>

            <p>
              Connect with our admission office for the latest information
              about availability, eligibility and the admission process.
            </p>

            <a href="#admission-form">
              Enquire Now <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* Quick Information */}
        <section className="admission-highlights container">
          <div className="admission-highlight">
            <BookOpen size={28} />
            <div>
              <h3>Learning</h3>
              <p>Student-focused education</p>
            </div>
          </div>

          <div className="admission-highlight">
            <Users size={28} />
            <div>
              <h3>Development</h3>
              <p>Holistic student growth</p>
            </div>
          </div>

          <div className="admission-highlight">
            <CalendarDays size={28} />
            <div>
              <h3>Academic Session</h3>
              <p>Contact office for current dates</p>
            </div>
          </div>
        </section>

        {/* Fee Structure */}
        <section className="admission-fee-section">
          <div className="container admission-fee-inner">
            <div className="admission-fee-icon">
              <FileText size={38} />
            </div>

            <div className="admission-fee-content">
              <span className="admission-label">FEE INFORMATION</span>
              <h2>School Fee Structure</h2>

              <p>
                Download the official fee structure PDF for details about
                applicable school fees. For confirmation of the latest fees,
                payment schedule and other charges, please contact the school
                office.
              </p>
            </div>

            <a
              href="/documents/fee-structure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="admission-download-btn"
            >
              <Download size={19} />
              Download Fee PDF
            </a>
          </div>
        </section>

        {/* Admission Process */}
        <section className="admission-process-section container">
          <div className="admission-section-heading">
            <span className="admission-label">HOW TO JOIN US</span>
            <h2>Admission Process</h2>

            <p>
              Follow these general steps to begin the admission process.
              Contact the school office for the requirements applicable to
              your child.
            </p>
          </div>

          <div className="admission-process-list">
            {admissionSteps.map((step) => (
              <div className="admission-process-item" key={step.number}>
                <div className="admission-step-number">{step.number}</div>

                <div className="admission-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

                <CheckCircle2
                  className="admission-step-check"
                  size={23}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Required Documents */}
        <section className="admission-documents-section">
          <div className="container admission-documents-inner">
            <div className="admission-section-heading">
              <span className="admission-label">BE PREPARED</span>
              <h2>Documents Required</h2>

              <p>
                The following documents may be required during admission.
                Please confirm the final checklist with the school office.
              </p>
            </div>

            <div className="admission-document-grid">
              {documents.map((document) => (
                <div className="admission-document-item" key={document}>
                  <CheckCircle2 size={20} />
                  <span>{document}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admission Enquiry Form */}
        <section
          className="admission-form-section container"
          id="admission-form"
        >
          <div className="admission-form-info">
            <span className="admission-label">TAKE THE FIRST STEP</span>
            <h2>Admission Enquiry Form</h2>

            <p>
              Fill in the details below. Your admission enquiry will be sent
              to the school&apos;s Google Sheet.
            </p>

            <div className="admission-form-contact">
              <div>
                <Phone size={20} />
                <span>+91 6399719881</span>
              </div>

              <div>
                <Mail size={20} />
                <span>ddps.dun@gmail.com</span>
              </div>

              <div>
                <MapPin size={20} />
                <span>Garhi Cantt, Dehradun, Uttarakhand</span>
              </div>
            </div>
          </div>

          <form className="admission-form" onSubmit={handleSubmit}>
            <h3>Student Details</h3>

            <div className="admission-form-grid">
              <label>
                Student Full Name *
                <input
                  type="text"
                  placeholder="Enter student name"
                  value={form.studentName}
                  onChange={(e) =>
                    setForm({ ...form, studentName: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Class Applying For *
                <select
                  value={form.classApplying}
                  onChange={(e) =>
                    setForm({ ...form, classApplying: e.target.value })
                  }
                  required
                >
                  <option value="">Select class</option>
                  <option value="Nursery">Nursery</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>

                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={`Class ${i + 1}`}>
                      Class {i + 1}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Parent / Guardian Name *
                <input
                  type="text"
                  placeholder="Enter parent name"
                  value={form.parentName}
                  onChange={(e) =>
                    setForm({ ...form, parentName: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Mobile Number *
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  pattern="[0-9+\-\s]{10,15}"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </label>

              <label className="admission-full-width">
                Additional Message
                <textarea
                  rows={4}
                  placeholder="Write your query here..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </label>
            </div>

            <button
              type="submit"
              className="admission-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Enquiry"}
              <ArrowRight size={18} />
            </button>

            {submitted && (
              <p className="admission-form-success" role="status">
                Thank you! Your enquiry request has been sent. The school
                will contact you shortly.
              </p>
            )}

            {error && (
              <p className="admission-form-error" role="alert">
                {error}
              </p>
            )}

            <p className="admission-form-note">
              Your submitted details will be used by the school for admission
              enquiry purposes.
            </p>
          </form>
        </section>

        {/* Contact and Map */}
        <section className="admission-contact-section">
          <div className="container">
            <div className="admission-section-heading">
              <span className="admission-label">WE ARE HERE TO HELP</span>
              <h2>Contact D.D. Public School</h2>

              <p>
                Visit the school or contact our office for admission-related
                assistance.
              </p>
            </div>

            <div className="admission-contact-grid">
              <div className="admission-contact-card">
                <Phone size={25} />
                <h3>Call Us</h3>
                <a href="tel:01352559361">0135-2559361</a>
                <a href="tel:+916399719881">+91 6399719881</a>
              </div>

              <div className="admission-contact-card">
                <Mail size={25} />
                <h3>Email Us</h3>
                <a href="mailto:ddps.dun@gmail.com">
                  ddps.dun@gmail.com
                </a>
              </div>

              <div className="admission-contact-card">
                <MapPin size={25} />
                <h3>Visit Us</h3>
                <p>
                  Near Punjab & Sindh Bank, Garhi Cantt. Chowk,
                  Dehradun, Uttarakhand, India.
                </p>
              </div>
            </div>

            <div className="admission-map">
              <iframe
                title="D.D. Public School Dehradun Map"
                src="https://www.google.com/maps?q=Near%20Punjab%20%26%20Sindh%20Bank%2C%20Garhi%20Cantt%20Chowk%2C%20Dehradun%2C%20Uttarakhand&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="admission-bottom-cta">
              <div>
                <h2>Have Questions About Admission?</h2>
                <p>Our school office is ready to assist you.</p>
              </div>

              <a href="tel:01352559361">
                <Phone size={19} />
                Call School
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
