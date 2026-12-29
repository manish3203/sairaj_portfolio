import React, { useEffect, useState } from 'react';
import { PRACTICE_METRICS, PROJECTS } from './data/portfolioData';
import Architectural3DStage from './components/Architectural3DStage';
import ElevationHud from './components/ElevationHud';
import Header from './components/Header';
import Hero from './components/Hero';
import TypologyMatrix3D from './components/TypologyMatrix3D';
import ProjectsSection from './components/ProjectsSection';
import WorkingDrawings3DSection from './components/WorkingDrawings3DSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [showGrid, setShowGrid] = useState(false);

  // 3D Stage States
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeModelIndex, setActiveModelIndex] = useState(0);
  const [manualModelLock, setManualModelLock] = useState(false);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [inspectMode, setInspectMode] = useState(false);

  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.max(0, Math.min(1, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      if (!manualModelLock) {
        if (progress < 0.16) setActiveModelIndex(0); // Cover High-Rise Tower
        else if (progress < 0.38) setActiveModelIndex(1); // Dravidian Gopuram & Shrine
        else if (progress < 0.58) setActiveModelIndex(2); // Satara Bungalow
        else if (progress < 0.78) setActiveModelIndex(3); // Hydroline Industrial Truss
        else setActiveModelIndex(4); // Panvel Twin Skybridge Thesis
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [manualModelLock]);

  const handleSelectModel = (idx) => {
    setManualModelLock(true);
    setActiveModelIndex(idx);
    window.setTimeout(() => setManualModelLock(false), 1800);
  };

  return (
    <>
      <Architectural3DStage
        scrollProgress={scrollProgress}
        activeModelIndex={activeModelIndex}
        wireframeMode={wireframeMode}
        inspectMode={inspectMode}
      />

      {showGrid && (
        <div className="blueprint-grid-overlay" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="blueprint-grid-col" />
          ))}
        </div>
      )}

      <Header showGrid={showGrid} onToggleGrid={() => setShowGrid((prev) => !prev)} />

      <ElevationHud
        scrollProgress={scrollProgress}
        activeModelIndex={activeModelIndex}
        onSelectModel={handleSelectModel}
        wireframeMode={wireframeMode}
        onToggleWireframe={() => setWireframeMode((prev) => !prev)}
        inspectMode={inspectMode}
        onToggleInspect={() => setInspectMode((prev) => !prev)}
      />

      <main className={`stage-foreground ${inspectMode ? 'is-dimmed-for-orbit' : ''}`}>
        <Hero
          featuredProject={featuredProject}
          onSelectProject={setSelectedProject}
          inspectMode={inspectMode}
          onToggleInspect={() => setInspectMode((prev) => !prev)}
        />

        <div className="metrics-strip">
          {PRACTICE_METRICS.map((metric) => (
            <div key={metric.label} className="metric-cell">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>

        <TypologyMatrix3D
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <ProjectsSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        <WorkingDrawings3DSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        key={selectedProject?.id || 'closed'}
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </>
  );
}
