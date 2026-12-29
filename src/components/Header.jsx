import React, { useState } from 'react';
import { Grid, Menu, X } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Typologies', href: '#matrix' },
  { label: 'Selected Works', href: '#works' },
  { label: 'CAD & Craft', href: '#drawings-craft' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ showGrid, onToggleGrid }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label={STUDIO_PROFILE.brandName}>
          <span className="brand-monogram">{STUDIO_PROFILE.monogram}</span>
          <span className="brand-text">
            <span className="brand-name">{STUDIO_PROFILE.brandName}</span>
            <span className="brand-role">{STUDIO_PROFILE.architectName}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`grid-toggle-btn ${showGrid ? 'active' : ''}`}
            onClick={onToggleGrid}
            title="Toggle architectural 12-column blueprint grid"
            aria-pressed={showGrid}
          >
            <Grid size={14} />
            <span>Grid</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
