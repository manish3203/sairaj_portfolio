import React, { useState } from 'react';
import { Compass, Layers, PenTool, Sparkles } from 'lucide-react';
import {
  SKETCH_STUDIES,
  SOFTWARE_STACK,
  WORKING_DRAWING_SHEETS,
} from '../data/portfolioData';
import Scroll3DPlate from './Scroll3DPlate';

export default function WorkingDrawings3DSection() {
  const [exploded, setExploded] = useState(true);

  return (
    <section id="drawings-craft" className="section section--craft">
      <div className="container">
        {/* Part 1: Working Drawings (Page 17) */}
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Sheet 16 // Technical Working Drawings
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Site-ready <em>CAD detailing</em>
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
            <p className="section-lead">
              Practical training working drawings executed with Prashant Deshmukh &amp;
              Associates for Hydrolines Pvt. Ltd. and Ross Process Equipment Pvt. Ltd.
            </p>
            <button
              type="button"
              className={`btn ${exploded ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setExploded((prev) => !prev)}
            >
              <Layers size={15} />
              <span>{exploded ? '3D Exploded Layers: ON' : 'Flatten CAD Sheets'}</span>
            </button>
          </div>
        </div>

        <div className={`cad-3d-grid ${exploded ? 'is-exploded' : ''}`}>
          {WORKING_DRAWING_SHEETS.map((sheet, idx) => (
            <Scroll3DPlate key={sheet.id} depth={30} className={`cad-sheet-wrap cad-sheet--${idx}`}>
              <article className="cad-sheet-card">
                <div className="cad-sheet-top">
                  <span className="cad-client">{sheet.client}</span>
                  <span className="cad-scale">{sheet.scale}</span>
                </div>
                <h3 className="cad-sheet-title">{sheet.title}</h3>
                <ul className="cad-sheet-list">
                  {sheet.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="cad-sheet-footer">
                  <span>{sheet.firm}</span>
                  <span>B.V.D.U. PUNE</span>
                </div>
              </article>
            </Scroll3DPlate>
          ))}
        </div>

        {/* Part 2: Softwares for 3D & Rendering (Page 18) */}
        <div className="craft-subblock">
          <div className="craft-subhead">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Sheet 17 // Softwares for 3D &amp; Rendering
            </span>
            <h3 className="craft-subtitle">
              Digital modeling &amp; <em>visualization</em> stack
            </h3>
          </div>

          <div className="software-3d-grid">
            {SOFTWARE_STACK.map((sw) => (
              <Scroll3DPlate key={sw.name} depth={22}>
                <div className="software-3d-card">
                  <div className="software-badge">
                    <Compass size={13} />
                    <span>{sw.badge}</span>
                  </div>
                  <div className="software-name">{sw.name}</div>
                  <div className="software-role">{sw.role}</div>
                  <p className="software-projects">{sw.projects}</p>
                </div>
              </Scroll3DPlate>
            ))}
          </div>
        </div>

        {/* Part 3: Observational Graphite Sketches (Page 19) */}
        <div className="craft-subblock">
          <div className="craft-subhead craft-subhead--row">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Sheet 18 // Hand-Drafted Fine Art
              </span>
              <h3 className="craft-subtitle">
                Observational <em>sketches</em>
              </h3>
            </div>
            <a
              href="https://instagram.com/sai_kamble2002"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <PenTool size={14} />
              <span>@sai_kamble2002</span>
            </a>
          </div>

          <div className="sketch-3d-grid">
            {SKETCH_STUDIES.map((sketch, i) => (
              <Scroll3DPlate key={sketch.title} depth={18}>
                <div className="sketch-3d-card">
                  <div className="sketch-index">STUDY // 0{i + 1}</div>
                  <div className="sketch-art-plate" aria-hidden="true">
                    <Sparkles size={16} className="sketch-spark" />
                    <span className="sketch-monogram">{sketch.title.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <h4 className="sketch-title">{sketch.title}</h4>
                  <div className="sketch-meta">
                    <span>{sketch.medium}</span>
                    <span>{sketch.study}</span>
                  </div>
                </div>
              </Scroll3DPlate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
