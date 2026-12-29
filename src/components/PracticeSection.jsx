import React from 'react';
import { PHILOSOPHY_PILLARS, STUDIO_PROFILE } from '../data/portfolioData';

export default function PracticeSection() {
  return (
    <section id="practice" className="section">
      <div className="container">
        <div className="practice-grid">
          <div>
            <div className="studio-photo-frame">
              <img
                src="/images/studio-atelier.jpg"
                alt="Atelier Sai architectural studio table with basswood models and drawings"
              />
              <div className="studio-photo-caption">
                <span>ATELIER WORKBENCH // PUNE</span>
                <span>SCALE MODELS &amp; MATERIAL ARCHIVE</span>
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              About the Architect
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Precision in <em>drafting</em>, clarity in <em>form</em>.
            </h2>
            <p className="section-lead">
              {STUDIO_PROFILE.architectName} is an architect trained at B.V.D.U.
              College of Architecture, Pune, with practical experience at Prashant
              Deshmukh &amp; Associates and international temple design with FRP
              Accessories USA Inc.
            </p>

            <div className="philosophy-list">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div key={pillar.num} className="philosophy-item">
                  <span className="philosophy-num">{pillar.num}</span>
                  <div>
                    <h3 className="philosophy-title">{pillar.title}</h3>
                    <p className="philosophy-desc">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
