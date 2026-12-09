
import HeroSlider from "@/components/Home/HeroSlider";
import WelcomeSection from "@/components/Home/WelcomeSection";
import AboutPreview from "@/components/Home/AboutPreview";
import PrincipalSection from "@/components/Home/PrincipalSection";
import ClassesSection from "@/components/Home/ClassesSection";
import FacilitiesSection from "@/components/Home/FacilitiesSection";
import AchievementsSection from "@/components/Home/AchievementsSection";
import GalleryPreview from "@/components/Home/GalleryPreview";
import EventsSection from "@/components/Home/EventsSection";
import Testimonials from "@/components/Home/Testimonials";
import AdmissionButton from "@/components/Common/AdmissionButton";

export default function HomePage() {
  return (
    <>
      {/* HERO SLIDER */}
      <HeroSlider />

      {/* WELCOME TO SCHOOL */}
      <WelcomeSection />

      {/* ABOUT DDPS */}
    

      {/* PRINCIPAL MESSAGE */}
      <PrincipalSection />

      {/* CLASSES */}
      <ClassesSection />

      {/* SCHOOL FACILITIES */}
      <FacilitiesSection />

      {/* SCHOOL ACHIEVEMENTS */}
      <AchievementsSection />

      {/* SCHOOL GALLERY */}
      <GalleryPreview />

      {/* NEWS AND EVENTS */}
      <EventsSection />
  {/* <AboutPreview /> */}
      {/* PARENT / STUDENT VIDEO TESTIMONIALS */}
      <Testimonials />

      {/* ADMISSION CALL TO ACTION */}
      <section className="admission-cta">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-content">
              <span className="eyebrow">ADMISSIONS OPEN</span>

              <h2>Give Your Child a Bright Beginning</h2>

              <p>
                Connect with D.D. Public School to learn more about
                admissions, academics and student life.
              </p>
            </div>

            <div className="cta-action">
              <AdmissionButton>
                Enquire Now
              </AdmissionButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
