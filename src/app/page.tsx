import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { Experience } from "@/components/Experience";
import { EducationCertification } from "@/components/EducationCertification";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <ProjectCarousel />
        <Experience />
        <EducationCertification />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
