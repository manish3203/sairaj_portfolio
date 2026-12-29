import React from 'react';
import { DISCIPLINES } from '../data/portfolioData';

export default function DisciplinesSection() {
  return (
    <section id="disciplines" className="section section--dark">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Scope of Services
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Architectural <em>disciplines</em>
            </h2>
          </div>
          <p className="section-lead">
            From early feasibility studies and masterplanning through bespoke
            interior joinery, our studio stewards every phase of design and
            construction.
          </p>
        </div>

        <div className="disciplines-grid">
          {DISCIPLINES.map((disc) => (
            <article key={disc.code} className="discipline-card">
              <span className="discipline-code">{disc.code}</span>
              <h3 className="discipline-title">{disc.title}</h3>
              <p className="discipline-desc">{disc.description}</p>
              <ul className="discipline-deliverables">
                {disc.deliverables.map((item) => (
                  <li key={item}>+ {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
