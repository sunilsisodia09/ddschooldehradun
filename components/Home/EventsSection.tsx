
"use client";

import { useState } from "react";
import { Plus, Minus, CalendarDays } from "lucide-react";

import { events } from "@/data/events";
import SectionHeading from "@/components/Common/SectionHeading";
import "./EventsSection.css";

export default function EventsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleEvent = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section events-section">
      <div className="container">
        <SectionHeading
          eyebrow="LIFE AT D.D. PUBLIC SCHOOL"
          title="News & Upcoming Events"
          text="Discover school activities, celebrations, achievements and important updates."
        />

        <div className="events-accordion">
          {events.map((event, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                className={`event-accordion-item ${isOpen ? "active" : ""}`}
                key={`${event.title}-${index}`}
              >
                <button
                  type="button"
                  className="event-accordion-header"
                  onClick={() => toggleEvent(index)}
                  aria-expanded={isOpen}
                  aria-controls={`event-content-${index}`}
                >
                  <span className="event-accordion-title">
                    {event.title}
                  </span>

                  <span className="event-accordion-icon">
                    {isOpen ? (
                      <Minus size={25} strokeWidth={3} />
                    ) : (
                      <Plus size={25} strokeWidth={3} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="event-accordion-content"
                    id={`event-content-${index}`}
                  >
                    <div className="event-accordion-date">
                      <CalendarDays size={17} />
                      <span>{event.date}</span>
                    </div>

                    <p>{event.description}</p>

                    <span className="event-school-name">
                      D.D. Public School
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {events.length === 0 && (
            <div className="events-empty">
              No news or events available right now.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
