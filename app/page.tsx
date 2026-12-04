import Background from "@/components/Background";
import CardTilt from "@/components/CardTilt";
import Contact from "@/components/Contact";
import CursorSpotlight from "@/components/CursorSpotlight";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Languages from "@/components/Languages";
import MagneticButtons from "@/components/MagneticButtons";
import NetworkBackground from "@/components/NetworkBackground";
import Projects from "@/components/Projects";
import ScrollEffects from "@/components/ScrollEffects";
import ScrollProgress from "@/components/ScrollProgress";
import Sidebar from "@/components/Sidebar";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <NetworkBackground />
      <CursorSpotlight />
      <MagneticButtons />
      <CardTilt />
      <ScrollProgress />
      <Background />
      <Sidebar />
      <main
        id="app"
        className="flex flex-col gap-24 py-10 px-4 md:px-0 max-w-7xl mx-auto w-full relative z-10 transition-opacity duration-500 opacity-0"
      >
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Languages />
        <Contact />
      </main>
      <Footer />
      <ScrollEffects />
    </>
  );
}
