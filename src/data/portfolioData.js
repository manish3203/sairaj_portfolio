export const STUDIO_PROFILE = {
  brandName: 'SAIRAJ KAMBLE',
  monogram: 'SK',
  architectName: 'Ar. Sairaj Kamble',
  credentials: 'B.Arch (B.V.D.U. Pune) · Architectural Portfolio 2024–2026',
  location: 'Pune & Satara, Maharashtra · USA Commissions',
  coordinates: '18.5204° N, 73.8567° E',
  headlinePrefix: 'Selected Works in',
  headlineEmphasis: 'sacred, residential',
  headlineSuffix: '& industrial architecture.',
  heroSubcopy:
    'Architectural portfolio of Ar. Sairaj Kamble (2024–2026), spanning Tamil Nadu and Nagara-style temple architecture in the USA, contemporary bungalows, interior design, industrial plants, and high-rise mixed-use masterplanning.',
  email: 'sairajkamble19102002@gmail.com',
  phone: '+91 9373277853',
  instagram: '@sai_kamble2002',
  address: 'Pune, Maharashtra, India',
  availability: 'Available for architectural design, 3D visualization & working drawings',
};

export const PRACTICE_METRICS = [
  { value: '07', label: 'Selected Projects' },
  { value: '2024–26', label: 'Portfolio Period' },
  { value: 'USA & IN', label: 'Project Geographies' },
  { value: '5+', label: 'Typologies Covered' },
];

export const PROJECT_CATEGORIES = [
  'All Works',
  'Religious',
  'Residential',
  'Interior',
  'Industrial',
  'Thesis & Mixed-Use',
];

export const PROJECTS = [
  {
    id: 'shiva-vishnu-temple',
    index: '01',
    title: 'Shiva Vishnu Temple',
    category: 'Religious',
    location: 'California, USA',
    year: '2025–2026',
    area: '55\'-0" Center Vimanam',
    status: 'Designed (FRP USA)',
    featured: true,
    layout: 'featured',
    image: '/images/project-pavilion.jpg',
    fallbackElevationType: 'pavilion',
    client: 'Mr. Mayur Shaha',
    role: 'Temple Architecture & Elevation Detailing (with FRP Accessories USA Inc)',
    excerpt:
      'Grand Tamil Nadu-style Dravidian temple architecture featuring tiered Rajagopurams, East & West elevations (Scale 1:100), and a contemporary glass facade entrance.',
    narrative:
      'Designed in collaboration with FRP Accessories USA Inc for California, the Shiva Vishnu Temple translates classical Tamil Nadu Dravidian proportions into precision-engineered elevations. The East Gopuram rises to +52\'-4" and the Center Vimanam to +55\'-0", balanced by a 16\'-4" wide glazed entrance portal.',
    materials: ['Architectural FRP Ornamentation', 'Carved Stone Cladding', 'Low-Iron Glass Facade', 'Precast Structural Core'],
    program: [
      'East Gopuram (+52\'-4") & Center Vimanam (+55\'-0")',
      'Sanctum & Circumambulatory Mandapa',
      'East & West Symmetrical Elevations (Scale 1:100)',
    ],
    climateStrategy:
      'High-durability FRP ornamental cornices and deep recessed window bays engineered for California seismic and solar conditions.',
  },
  {
    id: 'bunglow-design-satara',
    index: '02',
    title: 'Residential Bungalow Design',
    category: 'Residential',
    location: 'Satara, Maharashtra',
    year: '2024–2025',
    area: '1,200 sq.ft',
    status: 'Under Construction',
    featured: false,
    layout: 'standard',
    image: '/images/project-courtyard.jpg',
    fallbackElevationType: 'courtyard',
    client: 'Mr. Aniket Shirke',
    role: 'Architect — Concept, Working & Center-Line Drawings',
    excerpt:
      'A crisp two-storey cantilevered residence with double-height glazing, glass-railed first-floor balcony, terrace garden, and complete structural center-line documentation.',
    narrative:
      'Developed on a compact footprint in Satara, the residence maximizes openness through a sheltered ground-floor porch, living/dining hall, and kitchen/utility core. Above, two bedrooms open onto a 24\'-3" wide glass-railed balcony and a 24\'-3" × 12\'-4" terrace garden.',
    materials: ['Exposed Plaster & Concrete', 'Toughened Glass Railing', 'Aluminum Sliding Glazing', 'RCC Frame Structure'],
    program: [
      'Ground Floor: Porch, Living/Dining (11\'-6" × 18\'-3"), Kitchen & Utility',
      'First Floor: Two Bedrooms (11\'-6" × 13\'-9"), Balcony & Terrace Garden',
      'Complete Electrical, Lighting & Center-Line Plan (Scale 1:10)',
    ],
    climateStrategy:
      'Deep cantilevered first-floor overhang shades the ground-floor porch and sliding glazing from harsh afternoon sun.',
  },
  {
    id: '2bhk-flat-interior',
    index: '03',
    title: '2BHK Flat Interior Design',
    category: 'Interior',
    location: 'Pune, Maharashtra',
    year: '2024–2025',
    area: '750 sq.ft',
    status: 'Completed / Visualized',
    featured: false,
    layout: 'half',
    image: '/images/project-interior.jpg',
    fallbackElevationType: 'interior',
    client: 'Mr. Avdoot Jadhav',
    role: 'Interior Designer — 3D Visualization & Working Drawings',
    excerpt:
      'Warm contemporary apartment interior featuring marble-veined TV paneling, teal L-shaped upholstery, cove-lit false ceilings, and detailed toilet & tiling layouts.',
    narrative:
      'Every square foot of this 750 sq.ft Pune residence is optimized with custom storage, integrated cove-lit gypsum ceilings, a compact modular kitchen in matte charcoal, and a dedicated mandir unit. Full working drawings cover furniture dimensions, false ceiling levels, and bathroom plumbing/tiling.',
    materials: ['Marble-Veined Laminate', 'Teal Textured Upholstery', 'Matte Charcoal Acrylic', 'Warm Cove LED Lighting'],
    program: [
      'Living & Dining with Custom TV Console & Mandir Unit',
      'Master & Guest Bedrooms with Bay Window Seating',
      'Detailed False Ceiling & Sunk-Slab Bathroom Tiling Plans',
    ],
    climateStrategy:
      'Light-reflective wall finishes and recessed warm LED cove lighting maximize spatial brightness in a compact urban plan.',
  },
  {
    id: 'industrial-chakan-pune',
    index: '04',
    title: 'Industrial Facility — Hydroline Pvt. Ltd.',
    category: 'Industrial',
    location: 'Chakan, Pune, Maharashtra',
    year: '2024–2025',
    area: '7,500 sq.m',
    status: 'Built / Executed',
    featured: false,
    layout: 'half',
    image: '/images/project-terracotta.jpg',
    fallbackElevationType: 'urban',
    client: 'Hydroline Pvt. Ltd. (Prashant Deshmukh & Associates)',
    role: 'Architectural Trainee — Site Plan, Sections & Working Drawings',
    excerpt:
      'Large-span industrial manufacturing facility (78.94m × 53.13m) with lower & upper ground production bays, polycarbonate daylighting, and 1,400 sq.m open space.',
    narrative:
      'Executed with Prashant Deshmukh and Associates in Chakan MIDC, the facility organizes heavy production across 9.17m–10.00m structural bays alongside a curved contemporary office frontage, 800 sq.m amenity block, and dedicated future expansion zone.',
    materials: ['Pre-Engineered Steel & RCC', 'Polycarbonate Daylighting Panels', 'Structural Glazing', 'Fluted Metal Cladding'],
    program: [
      'Lower & Upper Ground Production Areas (78.94m × 53.13m)',
      'Curved Administrative & Reception Wing',
      '1,400 sq.m Open Space & 800 sq.m Amenity Zone',
    ],
    climateStrategy:
      'North-south polycarbonate facade bands flood the production floor with diffused daylight, minimizing daytime artificial lighting.',
  },
  {
    id: 'jain-derasars-ceiling',
    index: '05',
    title: 'Jain Derasars Ceiling',
    category: 'Religious',
    location: 'New Jersey, USA',
    year: '2025–2026',
    area: 'Custom Mandapa',
    status: 'Executed (FRP USA)',
    featured: false,
    layout: 'standard',
    image: '/images/project-pavilion.jpg',
    fallbackElevationType: 'pavilion',
    client: 'Mr. Mayur Ganger',
    role: 'Sacred Ceiling & Lighting Coordination (FRP Accessories USA Inc)',
    excerpt:
      'Intricate Nagara-style coffered temple ceiling and carved lotus dome panels illuminated by glowing LED coves and precision directional track lighting.',
    narrative:
      'Designed for a Jain Derasar in New Jersey, this sacred interior integrates modular carved FRP ceiling medallions, geometric border friezes, and multi-layered cove and directional downlighting to accentuate every relief detail.',
    materials: ['Carved FRP Coffered Panels', 'Marble-Finish Stone', 'Warm Cove LED Strips', 'Directional Track Spots'],
    program: [
      'Central Carved Dome & Concentric Mandapa Coffers',
      'Perimeter Ornamental Frieze & Cornice Band',
      'Integrated Cove, Can Downlight & Track Lighting Plan',
    ],
    climateStrategy:
      'Lightweight precision-molded FRP panels enable intricate traditional carving with rapid, low-load overhead installation.',
  },
  {
    id: 'jain-temple-shrine',
    index: '06',
    title: 'Jain Temple Shrine',
    category: 'Religious',
    location: 'USA',
    year: '2025–2026',
    area: '19\'-11" × 10\'-4" Elevation',
    status: 'Designed (FRP USA)',
    featured: false,
    layout: 'standard',
    image: '/images/project-interior.jpg',
    fallbackElevationType: 'interior',
    client: 'Mr. Vipul Shaha',
    role: 'Shrine Architecture & Measured Elevations (FRP Accessories USA Inc)',
    excerpt:
      'Nagara-style triple-bay sacred shrine featuring carved pillars, bracket capitals, glowing circular dome soffits, and 1A/1B/1C measured orthographic drawings.',
    narrative:
      'A bespoke triple-bay Jain shrine composed of a central crowned shikhar (10\'-4" overall height) flanked by twin side pavilions. Measured front and side orthographic views detail every pillar base, bracket capital, and carved balustrade.',
    materials: ['Carved White FRP & Stone', 'Gilded Capital Accents', 'Recessed Warm Cove Lighting', 'Polished Marble Plinth'],
    program: [
      'Central Shikhar Pavilion & Twin Flanking Bays',
      'Carved Balustrade & Pedestal Plinths',
      'Full Front & Side Orthographic Drawings (1A, 1B, 1C)',
    ],
    climateStrategy:
      'Modular dry-fix assembly allows precise indoor installation with concealed warm LED illumination.',
  },
  {
    id: 'mixed-use-high-rise-thesis',
    index: '07',
    title: 'Mixed-Use High Rise Building Design',
    category: 'Thesis & Mixed-Use',
    location: 'Panvel, Maharashtra',
    year: '2024–2025',
    area: '1,90,000 sq.m',
    status: 'B.Arch Thesis Project',
    featured: false,
    layout: 'featured',
    image: '/images/project-terracotta.jpg',
    fallbackElevationType: 'urban',
    client: 'Academic Thesis — B.V.D.U. College of Architecture',
    role: 'Lead Architectural Designer',
    excerpt:
      'Twin high-rise towers linked by skybridges atop a sweeping horizontal commercial podium, integrating landscaped plazas, sports courts, and vertical communities.',
    narrative:
      'Positioned in Panvel’s rapidly urbanizing growth corridor, this 1,90,000 sq.m mixed-use development pairs a porous multi-level retail podium with twin residential/commercial towers connected by mid-air skybridges and green refuge terraces.',
    materials: ['Terracotta & Diagrid Facade', 'Double-Glazed Curtain Wall', 'RCC Core & Outriggers', 'Permeable Podium Landscape'],
    program: [
      'Multi-Level Commercial & Retail Podium',
      'Twin High-Rise Towers with Skybridge Connectors',
      'Site Masterplan with Sports Court & Landscaped Plazas',
    ],
    climateStrategy:
      'Twin-tower orientation and skybridge voids channel prevailing coastal breezes across the podium and upper residential levels.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    num: '01',
    title: 'Tradition Meets Contemporary Precision',
    description:
      'From Tamil Nadu Gopurams and Nagara-style Jain Derasars in the USA to modern Indian residences, each work balances cultural authenticity with buildable engineering.',
  },
  {
    num: '02',
    title: 'End-to-End Technical Documentation',
    description:
      'Trained at Prashant Deshmukh & Associates, every concept is backed by center-line plans, staircase & window details, and site-ready working drawings.',
  },
  {
    num: '03',
    title: '3D Visualization & Hand Craft',
    description:
      'Combining SketchUp, Rhino, and Lumion workflows with observational graphite sketching to communicate spatial atmosphere clearly to clients.',
  },
];

export const DISCIPLINES = [
  {
    code: 'DISC // 01',
    title: 'Sacred & Temple Architecture',
    description:
      'Tamil Nadu & Nagara-style temple elevations, carved FRP ceiling mandapas, and bespoke indoor shrines for international commissions.',
    deliverables: [
      'Gopuram & Shikhar Elevations',
      'FRP Ceiling & Lighting Plans',
      'Orthographic Shrine Details',
      '3D Rhino & SketchUp Models',
    ],
  },
  {
    code: 'DISC // 02',
    title: 'Residential & Bungalows',
    description:
      'Climate-responsive private bungalows and villas from spatial planning and 3D renders to structural center-line and electrical layouts.',
    deliverables: [
      'Floor Plans & Front Elevations',
      'Center-Line Structural Plans',
      'Electrical & Lighting Layouts',
      'Site Execution Coordination',
    ],
  },
  {
    code: 'DISC // 03',
    title: 'Interior Architecture',
    description:
      'Compact and luxury residential interiors with custom millwork, false ceiling choreography, modular kitchens, and wet-area tiling plans.',
    deliverables: [
      '3D Lumion Visualizations',
      'False Ceiling & Cove Details',
      'Toilet & Tiling Plan Layouts',
      'Custom Furniture Detailing',
    ],
  },
  {
    code: 'DISC // 04',
    title: 'Industrial & High-Rise',
    description:
      'Large-span industrial plants and mixed-use urban towers integrating daylighting, circulation efficiency, and working drawing packages.',
    deliverables: [
      'Industrial Site Masterplans',
      'Staircase & Glazing Details',
      'Mixed-Use Podium & Tower Plans',
      'Working Drawing Sets',
    ],
  },
];

export const RECOGNITIONS = [
  {
    year: '2025–26',
    award: 'Working Drawings — Hydroline Pvt. Ltd.',
    project: 'Window Details, Fixed Glass External Wall & Staircase 01',
    org: 'Prashant Deshmukh & Associates',
  },
  {
    year: '2025–26',
    award: 'Working Drawings — Ross Process Equipment Pvt. Ltd.',
    project: 'Toilet Details, Plumbing Sections & Tiling Plan Layout',
    org: 'Prashant Deshmukh & Associates',
  },
  {
    year: '2024–26',
    award: '3D Modeling & Visualization Stack',
    project: 'SketchUp · Rhino · Lumion · AutoCAD',
    org: 'Core Architectural Toolset',
  },
  {
    year: '2024–25',
    award: 'B.Arch Thesis — Mixed-Use High Rise (1,90,000 sq.m)',
    project: 'Panvel Urban Growth Corridor',
    org: 'B.V.D.U. College of Architecture, Pune',
  },
  {
    year: 'Ongoing',
    award: 'Fine Art & Observational Graphite Sketches',
    project: 'Wildlife, Avian & Portrait Studies (@sai_kamble2002)',
    org: 'Hand-Drafted Portfolio',
  },
];

export const TYPOLOGY_HEXAGONS = [
  {
    id: 'industrial',
    label: 'INDUSTRIAL PROJECT',
    category: 'Industrial',
    subtitle: '7,500 SQ.M · CHAKAN MIDC',
    code: 'TYP // 01',
    accent: '#c89f78',
  },
  {
    id: 'religious',
    label: 'RELIGIOUS PROJECT',
    category: 'Religious',
    subtitle: 'USA COMMISSIONS · DRAVIDIAN & NAGARA',
    code: 'TYP // 02',
    accent: '#b69161',
  },
  {
    id: 'thesis',
    label: 'THESIS PROJECT',
    category: 'Thesis & Mixed-Use',
    subtitle: '1,90,000 SQ.M · PANVEL HIGH-RISE',
    code: 'TYP // 03',
    accent: '#d47a55',
  },
  {
    id: 'residential',
    label: 'RESIDENTIAL PROJECT',
    category: 'Residential',
    subtitle: '1,200 SQ.FT · SATARA BUNGALOW',
    code: 'TYP // 04',
    accent: '#9db1bf',
  },
  {
    id: 'interior',
    label: 'INTERIOR PROJECT',
    category: 'Interior',
    subtitle: '750 SQ.FT · 2BHK PUNE',
    code: 'TYP // 05',
    accent: '#4ea8a6',
  },
];

export const WORKING_DRAWING_SHEETS = [
  {
    id: 'hydroline-window',
    client: 'HYDROLINES PVT. LTD.',
    title: 'Window & Fixed Glass External Wall Details',
    scale: 'SCALE 1:10',
    firm: 'Prashant Deshmukh & Associates',
    highlights: [
      'Detail at A, H, F & D — 5mm Thk Mirror Glass',
      'Aluminium Anodized Box Section & 10mm Groove',
      '18mm Granite Sill & 20mm External Plaster',
    ],
  },
  {
    id: 'hydroline-staircase',
    client: 'HYDROLINES PVT. LTD.',
    title: 'Staircase 01 — Plans, Section AA’ & Nosing Detail',
    scale: 'SCALE 1:50 / 1:5',
    firm: 'Prashant Deshmukh & Associates',
    highlights: [
      'Lower Ground (+0.00m) to Staircase Cap (+15.30m)',
      '75mm Dia S.S. Handrail & 18mm Granite Tread',
      '30mm Wide Strip Etched in Granite Nosing',
    ],
  },
  {
    id: 'ross-toilet',
    client: 'ROSS PROCESS EQUIPMENT PVT. LTD.',
    title: 'Toilet Details — Plan, Sections & Tiling Layout',
    scale: 'SCALE 1:25',
    firm: 'Prashant Deshmukh & Associates',
    highlights: [
      'Gents & Ladies Toilet Tiling Plan Layout',
      'Sunk-Slab Plumbing, Diverter & Spout Datum',
      'B.V.D.U. College of Architecture Practical Training',
    ],
  },
];

export const SOFTWARE_STACK = [
  {
    name: 'SKETCHUP',
    role: '3D Massing & Temple Geometry',
    projects: 'Dravidian Gopuram Wireframes, Mandapa Volumes & Site Context',
    badge: '3D MODELING',
  },
  {
    name: 'RHINO',
    role: 'NURBS & Ornamental Relief',
    projects: 'Nagara Pillars, Carved Swan & Elephant Bas-Reliefs, FRP Tooling',
    badge: 'PARAMETRIC',
  },
  {
    name: 'LUMION',
    role: 'Photorealistic Lighting & Render',
    projects: 'Satara Bungalow, 2BHK Interior, Chakan Industrial & Panvel Towers',
    badge: 'VISUALIZATION',
  },
];

export const SKETCH_STUDIES = [
  { title: 'Kingfisher with Catch', medium: 'Graphite on Paper', study: 'Avian Texture Study' },
  { title: 'Yawning Infant', medium: 'Charcoal & Graphite', study: 'Expressive Portrait' },
  { title: 'Perched Sparrow', medium: 'Fine Graphite', study: 'Feather & Form Study' },
  { title: 'Himalayan Vulture', medium: 'Tonal Graphite', study: 'Plumage & Proportion' },
  { title: 'Expressive Caricature', medium: 'Graphite Shading', study: 'Facial Anatomy' },
  { title: 'Bengal Tiger Gaze', medium: 'Mixed Graphite & Pastel', study: 'Contrast & Emerald Iris' },
];

export const SCROLL_ELEVATION_CHAPTERS = [
  { id: 'hero', label: 'COVER // SKETCH TOWER', datum: '+0.00M', model: 'tower' },
  { id: 'matrix', label: 'MATRIX // TYPOLOGIES', datum: '+12.50M', model: 'temple' },
  { id: 'works', label: 'WORKS // 01–07', datum: '+55\'-0"', model: 'bungalow' },
  { id: 'practice', label: 'CAD // WORKING DWGS', datum: '+15.30M', model: 'industrial' },
  { id: 'contact', label: 'THESIS // +190M', datum: '+190.0M', model: 'skybridge' },
];
