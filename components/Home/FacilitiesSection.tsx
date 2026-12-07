
import Link from "next/link";
import {
  Monitor,
  BookOpen,
  FlaskConical,
  Laptop,
  Trophy,
  Bus,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import { facilities } from "@/data/facilities";
import SectionHeading from "@/components/Common/SectionHeading";
import "./FacilitiesSection.css";

const facilityIcons = {
  Monitor,
  BookOpen,
  FlaskConical,
  Laptop,
  Trophy,
  Bus,
};

export default function FacilitiesSection() {
  return (
    <section className="ddps-home-facility-section">
      <div className="ddps-home-facility-container">
        <div className="ddps-home-facility-heading">
          <SectionHeading
            eyebrow="OUR CAMPUS"
            title="Facilities That Support Learning"
            text="A supportive school environment that encourages learning, creativity and all-round development."
          />
        </div>

        <div className="ddps-home-facility-grid">
          {facilities.map((facility, index) => {
            const Icon =
              facilityIcons[
                facility.icon as keyof typeof facilityIcons
              ] || GraduationCap;

            return (
              <article
                className="ddps-home-facility-card"
                key={facility.title}
                style={{
                  backgroundImage: `url("${facility.image}")`,
                }}
              >
                <div className="ddps-home-facility-overlay" />

                <div className="ddps-home-facility-content">
                  <span className="ddps-home-facility-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="ddps-home-facility-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="ddps-home-facility-text">
                    <h3>{facility.title}</h3>
                    <p>{facility.text}</p>
                  </div>

                  <span className="ddps-home-facility-line" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="ddps-home-facility-action">
          <Link
            href="/facilities"
            className="ddps-home-facility-button"
          >
            Explore All Facilities
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
