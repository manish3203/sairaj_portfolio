import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import BlueprintElevation from './BlueprintElevation';

export default function ProjectModal({ project, allProjects, onClose, onSelectProject }) {
  const [viewMode, setViewMode] = useState('elevation');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            MONOGRAPH // NO. {project.index} · {project.category}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => onSelectProject(prevProject)}
              title={`Previous: ${prevProject.title}`}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => onSelectProject(nextProject)}
              title={`Next: ${nextProject.title}`}
              aria-label="Next project"
            >
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project monograph"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
            }}
          >
            <div>
              <h2
                id="modal-project-title"
                className="section-title"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--ink-muted)',
                  marginTop: '0.35rem',
                }}
              >
                {project.location} · Completed {project.year} · {project.status}
              </p>
            </div>

            <div className="modal-view-switcher" role="group" aria-label="Visual mode">
              <button
                type="button"
                className={`modal-view-btn ${viewMode === 'photo' ? 'active' : ''}`}
                onClick={() => setViewMode('photo')}
              >
                Perspective
              </button>
              <button
                type="button"
                className={`modal-view-btn ${viewMode === 'elevation' ? 'active' : ''}`}
                onClick={() => setViewMode('elevation')}
              >
                Section / Elevation
              </button>
            </div>
          </div>

          <div className="modal-visual-stage">
            {viewMode === 'elevation' || imgError ? (
              <BlueprintElevation project={project} />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgError(true)}
              />
            )}
          </div>

          <div className="modal-details-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-muted)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Architectural Narrative
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.75, color: 'var(--ink-secondary)' }}>
                  {project.narrative}
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-muted)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Passive Climate Strategy
                </h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
                  {project.climateStrategy}
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-muted)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Primary Material Palette
                </h3>
                <div className="material-chips">
                  {project.materials.map((mat) => (
                    <span key={mat} className="material-chip">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--ink-muted)',
                  marginBottom: '0.75rem',
                }}
              >
                Project Specifications
              </h3>
              <div className="spec-table">
                <div className="spec-row">
                  <span className="spec-key">Client</span>
                  <span className="spec-val">{project.client}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Role</span>
                  <span className="spec-val">{project.role}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Built Area</span>
                  <span className="spec-val">{project.area}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Year</span>
                  <span className="spec-val">{project.year}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Status</span>
                  <span className="spec-val">{project.status}</span>
                </div>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--ink-muted)',
                  marginTop: '1.5rem',
                  marginBottom: '0.65rem',
                }}
              >
                Spatial Program
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  fontSize: '0.88rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                {project.program.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
