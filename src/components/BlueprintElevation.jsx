import React from 'react';

/**
 * Renders a crisp architectural elevation & section drawing SVG tailored to each
 * project in Ar. Sairaj Kamble's 2024-2026 portfolio, with authentic datum markers.
 */
export default function BlueprintElevation({ project }) {
  const id = project?.id || '';
  const type = project?.fallbackElevationType || 'pavilion';

  const getDrawingKind = () => {
    if (id.includes('shiva-vishnu')) return 'gopuram';
    if (id.includes('derasars-ceiling')) return 'ceiling';
    if (id.includes('jain-temple-shrine')) return 'shrine';
    if (id.includes('bunglow')) return 'bungalow';
    if (id.includes('2bhk')) return 'interior';
    if (id.includes('industrial')) return 'industrial';
    if (id.includes('high-rise')) return 'skybridge';
    if (type === 'urban') return 'skybridge';
    if (type === 'courtyard') return 'bungalow';
    if (type === 'interior') return 'interior';
    return 'gopuram';
  };

  const kind = getDrawingKind();

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#151a1f',
        color: '#e6dfd3',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '2.95rem 1.1rem 1rem',
        fontFamily: 'var(--font-mono)',
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.66rem',
          letterSpacing: '0.08em',
          color: '#9db1bf',
          borderBottom: '1px solid rgba(157, 177, 191, 0.25)',
          paddingBottom: '0.45rem',
        }}
      >
        <span>DWG NO. A-{project?.index || '01'} // {project?.title?.toUpperCase()}</span>
        <span>{project?.area || 'SCALE 1:100'}</span>
      </div>

      <svg
        viewBox="0 0 800 340"
        style={{ width: '100%', height: 'auto', maxHeight: '80%', margin: 'auto 0' }}
        aria-label={`Architectural elevation drawing for ${project?.title || 'project'}`}
      >
        <defs>
          <pattern id={`techGrid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(157, 177, 191, 0.1)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        <rect width="800" height="340" fill={`url(#techGrid-${id})`} />
        <line x1="35" y1="285" x2="765" y2="285" stroke="#c89f78" strokeWidth="1.5" />
        <text x="40" y="304" fill="#9db1bf" fontSize="10" fontFamily="JetBrains Mono, monospace">
          +0.00M FFL DATUM
        </text>

        {kind === 'gopuram' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.15">
            {/* East Elevation - Shiva Vishnu Temple (+55'-0" Center Vimanam) */}
            <rect x="80" y="210" width="640" height="75" />
            {[115, 160, 205, 250, 550, 595, 640, 685].map((x) => (
              <line key={x} x1={x} y1="210" x2={x} y2="285" stroke="#9db1bf" strokeWidth="0.9" />
            ))}
            {/* Tiered Center Gopuram */}
            <rect x="275" y="170" width="250" height="40" stroke="#c89f78" />
            <rect x="305" y="135" width="190" height="35" />
            <rect x="330" y="103" width="140" height="32" stroke="#c89f78" />
            <rect x="352" y="74" width="96" height="29" />
            <path d="M 366 74 Q 400 38 434 74 Z" stroke="#c89f78" strokeWidth="1.4" />
            {/* Kalasha Finials */}
            {[382, 394, 406, 418].map((x) => (
              <line key={x} x1={x} y1="45" x2={x} y2="55" stroke="#c89f78" strokeWidth="1.3" />
            ))}
            {/* Flanking Side Gopurams */}
            <rect x="135" y="160" width="90" height="50" stroke="#9db1bf" />
            <polygon points="145,160 180,122 215,160" stroke="#c89f78" />
            <rect x="575" y="160" width="90" height="50" stroke="#9db1bf" />
            <polygon points="585,160 620,122 655,160" stroke="#c89f78" />
            {/* Glass Entrance Portal */}
            <rect x="355" y="220" width="90" height="65" stroke="#7da1b5" strokeWidth="1.6" />
            <text x="535" y="55" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              +55&apos;-0&quot; CENTER VIMANAM
            </text>
          </g>
        )}

        {kind === 'ceiling' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.15">
            {/* Jain Derasars Reflected Ceiling Plan */}
            <rect x="110" y="45" width="580" height="225" stroke="#c89f78" strokeWidth="1.5" />
            <rect x="140" y="70" width="520" height="175" stroke="#4ea8a6" strokeWidth="1.2" />
            {[240, 400, 560].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="157" r={i === 1 ? 66 : 46} stroke="#c89f78" />
                <circle cx={cx} cy="157" r={i === 1 ? 44 : 28} stroke="#9db1bf" strokeDasharray="3 3" />
                <circle cx={cx} cy="157" r="10" stroke="#e6dfd3" />
              </g>
            ))}
            <text x="120" y="34" fill="#4ea8a6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              RCP // NAGARA COFFERED LOTUS DOME &amp; COVE LED PLAN
            </text>
          </g>
        )}

        {kind === 'shrine' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.15">
            {/* Triple-bay Jain Shrine 1B Front View */}
            <rect x="120" y="245" width="560" height="40" stroke="#c89f78" />
            <rect x="150" y="135" width="150" height="110" />
            <rect x="315" y="105" width="170" height="140" stroke="#c89f78" />
            <rect x="500" y="135" width="150" height="110" />
            <path d="M 340 105 Q 400 35 460 105 Z" stroke="#c89f78" strokeWidth="1.5" />
            <line x1="400" y1="32" x2="400" y2="55" stroke="#c89f78" strokeWidth="1.5" />
            {[170, 280, 335, 465, 520, 630].map((x) => (
              <line key={x} x1={x} y1="135" x2={x} y2="245" stroke="#9db1bf" />
            ))}
            <text x="530" y="60" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              19&apos;-11&quot; × 10&apos;-4&quot; SHRINE (1A/1B/1C)
            </text>
          </g>
        )}

        {kind === 'bungalow' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.2">
            {/* Satara Cantilevered Bungalow +7.29M */}
            <rect x="200" y="185" width="380" height="100" />
            <rect x="245" y="205" width="130" height="80" stroke="#7da1b5" />
            {/* Cantilevered First Floor */}
            <rect x="165" y="172" width="470" height="13" stroke="#c89f78" strokeWidth="1.6" />
            <rect x="180" y="85" width="430" height="87" />
            {/* Glass Balcony Railing */}
            <rect x="175" y="140" width="450" height="32" stroke="#7da1b5" strokeDasharray="4 2" />
            <rect x="210" y="100" width="120" height="45" stroke="#9db1bf" />
            <rect x="440" y="100" width="120" height="45" stroke="#9db1bf" />
            <line x1="165" y1="85" x2="625" y2="85" stroke="#c89f78" strokeWidth="2" />
            <text x="550" y="68" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              SLAB LVL +7.29M (23&apos;-11&quot;)
            </text>
          </g>
        )}

        {kind === 'interior' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.15">
            {/* 2BHK Flat Reflected Ceiling & Sunk-Slab Layout */}
            <rect x="140" y="55" width="240" height="215" stroke="#c89f78" />
            <rect x="380" y="55" width="270" height="115" />
            <rect x="380" y="170" width="270" height="100" stroke="#4ea8a6" />
            <rect x="165" y="80" width="190" height="165" stroke="#9db1bf" strokeDasharray="4 3" />
            <circle cx="260" cy="162" r="26" stroke="#c89f78" />
            <text x="155" y="42" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              750 SQ.FT 2BHK // FALSE CEILING &amp; SUNK SLAB
            </text>
          </g>
        )}

        {kind === 'industrial' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.15">
            {/* Hydroline 9-Bay Industrial Section */}
            <rect x="90" y="125" width="490" height="160" />
            {[145, 200, 255, 310, 365, 420, 475, 530].map((x) => (
              <line key={x} x1={x} y1="100" x2={x} y2="285" stroke="#9db1bf" strokeWidth="0.9" />
            ))}
            <polygon points="85,125 335,75 585,125" stroke="#c89f78" strokeWidth="1.5" />
            {/* Polycarbonate Daylighting Band */}
            <rect x="105" y="138" width="460" height="28" stroke="#7da1b5" />
            {/* Curved Office Wing */}
            <rect x="580" y="175" width="130" height="110" stroke="#c89f78" />
            <text x="515" y="55" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              78.94M × 53.13M // +15.30M TOP LVL
            </text>
          </g>
        )}

        {kind === 'skybridge' && (
          <g stroke="#e6dfd3" fill="none" strokeWidth="1.2">
            {/* Panvel Twin Skybridge High-Rise */}
            <rect x="100" y="235" width="600" height="50" stroke="#c89f78" />
            <rect x="215" y="45" width="125" height="190" />
            <rect x="460" y="45" width="125" height="190" />
            {/* Dual Skybridges */}
            <rect x="340" y="105" width="120" height="18" stroke="#7da1b5" strokeWidth="1.6" />
            <rect x="340" y="160" width="120" height="18" stroke="#7da1b5" strokeWidth="1.6" />
            {[75, 105, 135, 165, 195].map((y) => (
              <g key={y} stroke="#9db1bf" strokeOpacity="0.55">
                <line x1="215" y1={y} x2="340" y2={y} />
                <line x1="460" y1={y} x2="585" y2={y} />
              </g>
            ))}
            <text x="520" y="34" fill="#c89f78" fontSize="10" fontFamily="JetBrains Mono, monospace">
              1,90,000 SQ.M // TWIN SKYBRIDGE TOWERS
            </text>
          </g>
        )}
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.64rem',
          color: '#7b766d',
          borderTop: '1px solid rgba(157, 177, 191, 0.2)',
          paddingTop: '0.4rem',
        }}
      >
        <span>AR. SAIRAJ KAMBLE // B.V.D.U. PUNE</span>
        <span>ALL DIMENSIONS VERIFIED ON SITE</span>
      </div>
    </div>
  );
}
