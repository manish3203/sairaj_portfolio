import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { TYPOLOGY_HEXAGONS } from '../data/portfolioData';
import Scroll3DPlate from './Scroll3DPlate';

/**
 * Interactive 3D Hexagonal Typology Matrix inspired by Page 2 of Ar. Sairaj Kamble's portfolio.
 */
export default function TypologyMatrix3D({ activeCategory, onSelectCategory }) {
  const handleSelect = (category) => {
    onSelectCategory(category);
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="matrix" className="section section--matrix">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Sheet 01 // Typology Matrix
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Five <em>architectural</em> disciplines
            </h2>
          </div>
          <p className="section-lead">
            Select any 3D hexagonal node from the portfolio index to filter and
            inspect commissions across sacred, residential, interior, industrial,
            and thesis high-rise typologies.
          </p>
        </div>

        <div className="hex-matrix-grid">
          {TYPOLOGY_HEXAGONS.map((hex, idx) => {
            const isActive = activeCategory === hex.category;
            return (
              <Scroll3DPlate
                key={hex.id}
                depth={28}
                className={`hex-card-wrap hex-card-wrap--${idx}`}
              >
                <button
                  type="button"
                  className={`hex-node ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelect(hex.category)}
                  style={{ '--hex-accent': hex.accent }}
                >
                  <div className="hex-node-inner">
                    <span className="hex-code">{hex.code}</span>
                    <h3 className="hex-title">{hex.label}</h3>
                    <p className="hex-subtitle">{hex.subtitle}</p>
                    <span className="hex-cta">
                      <span>Filter Works</span>
                      <ArrowDownRight size={13} />
                    </span>
                  </div>
                </button>
              </Scroll3DPlate>
            );
          })}
        </div>
      </div>
    </section>
  );
}
