"use client";
import { useState, type FormEvent } from "react";

export default function EnquiryForm() {
  const [status, setStatus] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit enquiry.");
      setStatus("Thank you! Your enquiry has been received.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <div className="form-grid">
      <label>Parent / Guardian Name<input name="parentName" required placeholder="Your full name" /></label>
      <label>Phone Number<input name="phone" required type="tel" placeholder="Your phone number" /></label>
      <label>Email Address<input name="email" type="email" placeholder="Your email address" /></label>
      <label>Student Name<input name="studentName" required placeholder="Student's name" /></label>
      <label>Class Applying For<select name="classApplying" required defaultValue=""><option value="" disabled>Select class</option>{["Pre-School","Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"].map((x)=><option key={x}>{x}</option>)}</select></label>
      <label className="full-field">Message<textarea name="message" rows={4} placeholder="Write your message (optional)" /></label>
    </div>
    <button className="btn btn-gold" type="submit">Submit Enquiry</button>{status && <p className="form-status" role="status">{status}</p>}
  </form>;
}
