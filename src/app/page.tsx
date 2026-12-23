import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { BackgroundAura } from "@/components/BackgroundAura";
import { Contact } from "@/components/Contact";
import { EducationAndCerts } from "@/components/EducationAndCerts";
import { Footer } from "@/components/Footer";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <BackgroundAura />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <EducationAndCerts />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
