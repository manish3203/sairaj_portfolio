import React from 'react';
import { Box, Eye, Layers, Move3d } from 'lucide-react';
import { SCROLL_ELEVATION_CHAPTERS } from '../data/portfolioData';

export default function ElevationHud({
  scrollProgress,
  activeModelIndex,
  onSelectModel,
  wireframeMode,
  onToggleWireframe,
  inspectMode,
  onToggleInspect,
}) {
  const activeChapter =
    SCROLL_ELEVATION_CHAPTERS[activeModelIndex] || SCROLL_ELEVATION_CHAPTERS[0];

  const handleJump = (chapter, idx) => {
    onSelectModel(idx);
    const el = document.getElementById(chapter.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="elevation-hud" aria-label="3D Architectural Stage Controls">
      <div className="hud-header">
        <span className="hud-dot" />
        <span className="hud-label">3D STAGE // {activeChapter.datum}</span>
      </div>

      <div className="hud-active-title">{activeChapter.label}</div>

      <div className="hud-ruler">
        <div className="hud-ruler-track">
          <div
            className="hud-ruler-fill"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
        <div className="hud-chapters">
          {SCROLL_ELEVATION_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              className={`hud-chapter-btn ${idx === activeModelIndex ? 'active' : ''}`}
              onClick={() => handleJump(ch, idx)}
              title={`Jump to ${ch.label}`}
            >
              <span className="hud-chapter-datum">{ch.datum}</span>
              <span className="hud-chapter-dot" />
            </button>
          ))}
        </div>
      </div>

      <div className="hud-controls">
        <button
          type="button"
          className={`hud-ctrl-btn ${inspectMode ? 'active' : ''}`}
          onClick={onToggleInspect}
          title="Drag to orbit the 3D architectural model freely"
        >
          <Move3d size={13} />
          <span>{inspectMode ? 'Exit 3D Orbit' : '3D Orbit'}</span>
        </button>

        <button
          type="button"
          className={`hud-ctrl-btn ${wireframeMode ? 'active' : ''}`}
          onClick={onToggleWireframe}
          title="Toggle CAD Wireframe vs Architectural Clay"
        >
          {wireframeMode ? <Box size={13} /> : <Layers size={13} />}
          <span>{wireframeMode ? 'CAD Wire' : 'Clay + Gold'}</span>
        </button>
      </div>

      {inspectMode && (
        <div className="hud-inspect-hint">
          <Eye size={12} />
          <span>Drag anywhere to orbit 3D model</span>
        </div>
      )}
    </aside>
  );
}
