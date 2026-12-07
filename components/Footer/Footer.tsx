
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

import { school } from "@/data/school";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* SCHOOL BRAND */}
        <div className="footer-about">
          <Link href="/" className="footer-brand">
            <span className="footer-brand-mark">
              DD
            </span>

            <span className="footer-brand-text">
              <strong>D.D. PUBLIC SCHOOL</strong>
              <small>DEHRADUN</small>
            </span>
          </Link>

          <p className="footer-description">
            {school.description ||
              "D.D. Public School is committed to providing quality education and creating a positive learning environment for every student."}
          </p>

          <div className="footer-tagline">
            <GraduationCap size={19} />
            <span>Learning Today, Leading Tomorrow</span>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link href="/about">About Us</Link>
          <Link href="/about/vision-mission">Vision & Mission</Link>
          <Link href="/academics">Academics</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        {/* IMPORTANT LINKS */}
        <div className="footer-column">
          <h3>Useful Information</h3>

          <Link href="/admission">Admissions</Link>
          <Link href="/admission/admission-process">
            Admission Process
          </Link>
          <Link href="/admission/fee-structure">
            Fee Structure
          </Link>
          <Link href="/staff">Our Staff</Link>
          <Link href="/facilities">Facilities</Link>
          <Link href="/news-events">News & Events</Link>
        
        </div>

        {/* CONTACT DETAILS */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>

          <a
            href="https://www.google.com/maps?ll=28.767021,77.999577&z=15&t=m&hl=en-US&gl=US&mapclient=embed&q=D.D.+public+school"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"
          >
            <span className="footer-icon">
              <MapPin size={18} />
            </span>

            <span>
              Near Punjab & Sindh Bank, Garhi Cantt. Chowk,
              Dehradun, Uttarakhand.
            </span>
          </a>

          <a
            href="tel:01352559361"
            className="footer-contact-item"
          >
            <span className="footer-icon">
              <Phone size={18} />
            </span>

            <span>0135-2559361</span>
          </a>

          <a
            href="tel:+916399719881"
            className="footer-contact-item"
          >
            <span className="footer-icon">
              <Phone size={18} />
            </span>

            <span>+91 6399719881</span>
          </a>

          <a
            href="mailto:ddps.dun@gmail.com"
            className="footer-contact-item"
          >
            <span className="footer-icon">
              <Mail size={18} />
            </span>

            <span>ddps.dun@gmail.com</span>
          </a>

          <a
            href="https://www.google.com/maps?ll=28.767021,77.999577&z=15&t=m&hl=en-US&gl=US&mapclient=embed&q=D.D.+public+school"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-directions"
          >
            Get Directions
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">

          <p>
            © {new Date().getFullYear()} D.D. Public School.
            All Rights Reserved.
          </p>

          <p className="footer-bottom-text">
            Designed for Excellence in Education
          </p>

        </div>
      </div>
    </footer>
  );
}
