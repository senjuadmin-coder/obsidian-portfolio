import { useState, useCallback } from 'react';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProjectArchive } from './components/ProjectArchive';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PROJECTS, ProjectItem } from './data/projects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <CursorProvider>
      <div className="min-h-screen bg-[#0B0C0E] text-[#F5F5F7]">
        {/* Skip Navigation Link for Keyboard & Screen Reader Users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-[#D4FF32] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-medium focus:text-[#0B0C0E]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <FeaturedProjects projects={PROJECTS} onSelectProject={handleSelectProject} />
          <ProjectArchive projects={PROJECTS} onSelectProject={handleSelectProject} />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectDrawer
          project={selectedProject}
          allProjects={PROJECTS}
          onClose={handleCloseDrawer}
          onSelectProject={handleSelectProject}
        />
      </div>
    </CursorProvider>
  );
}
