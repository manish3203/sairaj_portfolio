import React from 'react';
import { ArrowDownRight, ArrowUpRight, Compass, Move3d } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/portfolioData';
import BlueprintElevation from './BlueprintElevation';
import Scroll3DPlate from './Scroll3DPlate';

export default function Hero({ featuredProject, onSelectProject, onToggleInspect, inspectMode }) {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-top-meta">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {STUDIO_PROFILE.credentials}
          </span>
          <span className="hero-coords">
            <Compass size={14} />
            {STUDIO_PROFILE.location} · {STUDIO_PROFILE.coordinates}
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-editorial-panel">
            <h1 className="hero-headline">
              {STUDIO_PROFILE.headlinePrefix}{' '}
              <em>{STUDIO_PROFILE.headlineEmphasis}</em>{' '}
              {STUDIO_PROFILE.headlineSuffix}
            </h1>
            <p className="hero-subcopy">{STUDIO_PROFILE.heroSubcopy}</p>

            <div className="hero-cta-row">
              <a href="#works" className="btn btn-primary">
                <span>Explore Selected Works</span>
                <ArrowDownRight size={16} />
              </a>
              <button
                type="button"
                className={`btn ${inspectMode ? 'btn-primary' : 'btn-outline'}`}
                onClick={onToggleInspect}
              >
                <Move3d size={16} />
                <span>{inspectMode ? 'Exit 3D Orbit' : 'Orbit 3D Model'}</span>
              </button>
              <a href="#contact" className="btn btn-outline">
                <span>Commission Inquiry</span>
              </a>
            </div>
          </div>

          {featuredProject && (
            <Scroll3DPlate depth={32}>
              <article
                className="hero-visual-card"
                onClick={() => onSelectProject(featuredProject)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(featuredProject);
                  }
                }}
                aria-label={`Open project monograph for ${featuredProject.title}`}
              >
                <div className="hero-visual-media">
                  <BlueprintElevation project={featuredProject} />
                  <span className="project-index-badge">
                    {featuredProject.index} / FEATURED
                  </span>
                </div>
                <div className="hero-visual-caption">
                  <div>
                    <div className="hero-caption-title">{featuredProject.title}</div>
                    <div className="hero-caption-meta">
                      {featuredProject.location} · {featuredProject.year} · {featuredProject.area}
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="var(--accent-terracotta)" />
                </div>
              </article>
            </Scroll3DPlate>
          )}
        </div>
      </div>
    </section>
  );
}
