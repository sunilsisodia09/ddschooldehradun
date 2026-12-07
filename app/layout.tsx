
import type { Metadata } from "next";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingContact from "@/components/Common/FloatingContact";

import { school } from "@/data/school";
import "./globals.css";

export const metadata: Metadata = {
  title: `${school.name} | ${school.tagline}`,
  description: school.description,
  keywords: [
    "D.D. Public School",
    "DD Public School Dehradun",
    "School in Garhi Cantt",
    "Best School in Dehradun",
    "School Admissions Dehradun",
  ],
  authors: [{ name: "D.D. Public School" }],
  applicationName: "D.D. Public School",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main>{children}</main>

        <Footer />

        {/* Floating WhatsApp and Call Buttons */}
        <FloatingContact />
      </body>
    </html>
  );
}
