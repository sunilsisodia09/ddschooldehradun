
"use client";

import { MessageCircle, Phone } from "lucide-react";
import "./FloatingContact.css";

export default function FloatingContact() {
  const phoneNumber = "916399719881";

  const message = encodeURIComponent(
    "Hello D.D. Public School, I want to know more about admissions and school details."
  );

  return (
    <div className="floating-contact">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact-btn whatsapp-btn"
        aria-label="Contact us on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={24} />
        <span>WhatsApp</span>
      </a>

      {/* Calling Button */}
      <a
        href={`tel:+${phoneNumber}`}
        className="floating-contact-btn call-btn"
        aria-label="Call D.D. Public School"
        title="Call Now"
      >
        <Phone size={23} />
        <span>Call Now</span>
      </a>
    </div>
  );
}
