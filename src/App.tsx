import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LearningGoals } from './components/LearningGoals';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';

export function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [demoProject, setDemoProject] = useState<Project | null>(null);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'learning', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Navigation Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onExploreProjects={() => scrollToSection('projects')}
          onExploreDemo={() => setDemoProject(PROJECTS[0])}
          onContactClick={() => scrollToSection('contact')}
        />

        <About />

        <SkillsSection />

        <ProjectsSection
          onOpenDemo={(project) => setDemoProject(project)}
        />

        <LearningGoals />

        <ContactSection />
      </main>

      {/* Interactive Project Demo Modal */}
      <ProjectDemoModal
        project={demoProject}
        onClose={() => setDemoProject(null)}
      />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}

export default App;
