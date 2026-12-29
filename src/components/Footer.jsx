import React from 'react';
import { ArrowUp } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          © {CURRENT_YEAR} {STUDIO_PROFILE.brandName} ·{' '}
          {STUDIO_PROFILE.architectName}. All rights reserved.
        </div>

        <div className="footer-links">
          <a href="#works">Works</a>
          <a href="#practice">Practice</a>
          <a href="#disciplines">Disciplines</a>
          <a href="#contact">Contact</a>
          <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <span>Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
