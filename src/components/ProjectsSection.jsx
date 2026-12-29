import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import BlueprintElevation from './BlueprintElevation';
import Scroll3DPlate from './Scroll3DPlate';

export default function ProjectsSection({
  activeCategory,
  onSelectCategory,
  onSelectProject,
}) {
  const filteredProjects =
    activeCategory === 'All Works'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="works" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Selected Works (2024 – 2026)
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Architectural <em>portfolio</em>
            </h2>
          </div>
          <p className="section-lead">
            All 7 commissions from Ar. Sairaj Kamble’s portfolio — spanning Tamil
            Nadu &amp; Nagara-style temple architecture in the USA (with FRP
            Accessories USA Inc), Satara &amp; Pune residential works, Chakan
            industrial facilities, and Panvel high-rise thesis design.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by typology">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const layoutClass =
              activeCategory === 'All Works'
                ? `project-card--${project.layout || 'half'}`
                : 'project-card--half';

            return (
              <Scroll3DPlate key={project.id} depth={26} className={layoutClass}>
                <article
                  className="project-card"
                  style={{ height: '100%' }}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                >
                  <div className="project-media-wrap">
                    <BlueprintElevation project={project} />
                    <span className="project-index-badge">NO. {project.index}</span>
                    <span className="project-status-badge">{project.status}</span>
                  </div>

                  <div className="project-card-body">
                    <div className="project-meta-row">
                      <span>{project.category} · {project.client}</span>
                      <span>
                        {project.location} · {project.year}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-excerpt">{project.excerpt}</p>

                    <div className="project-footer-row">
                      <span>Spec: {project.area}</span>
                      <span className="project-view-link">
                        <span>Open Dossier</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </article>
              </Scroll3DPlate>
            );
          })}
        </div>
      </div>
    </section>
  );
}
