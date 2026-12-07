import Link from "next/link";
export default function AdmissionButton({ children = "Enquire Now" }: { children?: React.ReactNode }) {
  return <Link className="btn btn-gold" href="/admission/enquiry">{children}</Link>;
}
