import React from 'react';
import { RECOGNITIONS } from '../data/portfolioData';

export default function RecognitionSection() {
  return (
    <section id="recognition" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Technical Documentation &amp; Craft
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Working drawings, <em>software</em> &amp; sketches
            </h2>
          </div>
          <p className="section-lead">
            Site-ready working drawings, 3D visualization workflows (SketchUp,
            Rhino, Lumion), and observational hand sketching.
          </p>
        </div>

        <div className="recognition-table" role="list">
          {RECOGNITIONS.map((item) => (
            <div key={`${item.year}-${item.award}`} className="recognition-row" role="listitem">
              <span className="recognition-year">{item.year}</span>
              <span className="recognition-award">{item.award}</span>
              <span className="recognition-project">{item.project}</span>
              <span className="recognition-org">{item.org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
