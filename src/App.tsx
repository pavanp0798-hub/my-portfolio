import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutEducation />
        <Skills />
        <Projects />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
