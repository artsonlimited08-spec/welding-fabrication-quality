export const searchIndex = [
  // ASME Codes
  {
    id: 'asme-section-ix',
    title: 'ASME Section IX',
    category: 'ASME Codes',
    description: 'Welding, Brazing, and Fusing Qualifications — WPS/PQR and welder qualification requirements.',
    keywords: ['WPS', 'PQR', 'welder qualification', 'essential variables', 'P-Numbers', 'F-Numbers', 'A-Numbers', 'QW-250'],
    url: '/asme',
    section: 'asme-section-ix'
  },
  {
    id: 'asme-section-viii-div1',
    title: 'ASME Section VIII, Division 1',
    category: 'ASME Codes',
    description: 'Rules for construction of pressure vessels — design, materials, fabrication, examination, and testing.',
    keywords: ['pressure vessels', 'design by rule', 'design by analysis', 'hydrostatic testing', 'pneumatic testing', 'UW-51', 'UW-52'],
    url: '/asme',
    section: 'asme-section-viii-div1'
  },
  {
    id: 'asme-b31-1',
    title: 'ASME B31.1 — Power Piping',
    category: 'ASME Codes',
    description: 'Requirements for power plant piping systems.',
    keywords: ['power piping', 'design conditions', 'allowable stresses', 'corrosion allowance'],
    url: '/asme',
    section: 'asme-b31-1'
  },
  {
    id: 'asme-b31-3',
    title: 'ASME B31.3 — Process Piping',
    category: 'ASME Codes',
    description: 'Requirements for chemical, petroleum, and refinery piping.',
    keywords: ['process piping', 'fluid service', 'Category D', 'Normal', 'High Purity', 'pressure testing'],
    url: '/asme',
    section: 'asme-b31-3'
  },
  {
    id: 'asme-b31-8',
    title: 'ASME B31.8 — Gas Transmission and Distribution',
    category: 'ASME Codes',
    description: 'Gas Transmission and Distribution Piping Systems.',
    keywords: ['gas piping', 'design factors', 'class locations', 'pressure testing'],
    url: '/asme',
    section: 'asme-b31-8'
  },
  {
    id: 'aws-d1-1',
    title: 'AWS D1.1 — Structural Welding Code Steel',
    category: 'AWS Codes',
    description: 'Structural Welding Code — Steel. Requirements for welding steel structures.',
    keywords: ['structural welding', 'prequalified WPS', 'welder certification', 'inspection', 'acceptance criteria'],
    url: '/asme',
    section: 'aws-d1-1'
  },

  // NDT Methods
  {
    id: 'ndt-rt',
    title: 'Radiographic Testing (RT)',
    category: 'NDT Inspection',
    description: 'Uses X-rays or gamma rays to produce an image of the internal structure of a weld.',
    keywords: ['radiography', 'X-ray', 'gamma ray', 'volumetric', 'porosity', 'slag inclusions', 'lack of fusion', 'film', 'detector'],
    url: '/ndt',
    section: 'ndt-rt'
  },
  {
    id: 'ndt-ut',
    title: 'Ultrasonic Testing (UT)',
    category: 'NDT Inspection',
    description: 'High-frequency sound waves introduced into material; reflections from discontinuities displayed on screen.',
    keywords: ['ultrasonic', 'sound waves', 'volumetric', 'thickness measurement', 'amplitude', 'distance', 'A-scan'],
    url: '/ndt',
    section: 'ndt-ut'
  },
  {
    id: 'ndt-mt',
    title: 'Magnetic Particle Testing (MT)',
    category: 'NDT Inspection',
    description: 'Part magnetized, ferrous particles applied; discontinuities disturb magnetic field.',
    keywords: ['magnetic particle', 'ferromagnetic', 'surface', 'near-surface', 'cracks', 'seams', 'laps', 'linear indication'],
    url: '/ndt',
    section: 'ndt-mt'
  },
  {
    id: 'ndt-pt',
    title: 'Liquid Penetrant Testing (PT)',
    category: 'NDT Inspection',
    description: 'Visible or fluorescent penetrant drawn into surface-breaking defects by capillary action.',
    keywords: ['penetrant', 'capillary action', 'surface-breaking', 'cracks', 'porosity', 'developer', 'fluorescent', 'visible'],
    url: '/ndt',
    section: 'ndt-pt'
  },
  {
    id: 'ndt-vt',
    title: 'Visual Testing (VT)',
    category: 'NDT Inspection',
    description: 'Direct visual examination of weld surface with magnification, lighting, gauges, and borescopes.',
    keywords: ['visual', 'VT', 'surface condition', 'weld profile', 'alignment', 'cleanliness', 'workmanship', 'undercut', 'overlap', 'concavity'],
    url: '/ndt',
    section: 'ndt-vt'
  },

  // Metallurgy Materials
  {
    id: 'metallurgy-carbon-steel',
    title: 'Carbon Steel',
    category: 'Metallurgy',
    description: 'ASTM A36, A516 Gr. 60/70, API 5L Gr. B/X42-X70 — most common fabrication material.',
    keywords: ['carbon steel', 'A36', 'A516', 'API 5L', 'preheat', 'PWHT', 'carbon equivalent', 'hardenability'],
    url: '/metallurgy',
    section: 'metallurgy-carbon-steel'
  },
  {
    id: 'metallurgy-low-alloy',
    title: 'Low-Alloy Steel (Cr-Mo)',
    category: 'Metallurgy',
    description: 'ASTM A387 Gr. 5/11/22, A335 P5/P11/P22 — chromium-molybdenum for high-temperature service.',
    keywords: ['low alloy', 'Cr-Mo', 'chromium molybdenum', 'A387', 'A335', 'P5', 'P11', 'P22', 'PWHT mandatory'],
    url: '/metallurgy',
    section: 'metallurgy-low-alloy'
  },
  {
    id: 'metallurgy-stainless',
    title: 'Stainless Steel (Austenitic & Duplex)',
    category: 'Metallurgy',
    description: 'ASTM A240/A312 304, 304L, 316, 316L, duplex 2205 — control heat input to avoid sensitization.',
    keywords: ['stainless', 'austenitic', 'duplex', '304', '304L', '316', '316L', '2205', 'sensitization', 'carbide precipitation', 'interpass'],
    url: '/metallurgy',
    section: 'metallurgy-stainless'
  },
  {
    id: 'metallurgy-9-nickel',
    title: '9% Nickel Steel',
    category: 'Metallurgy',
    description: 'ASTM A353, A553, A522 Type I — cryogenic service down to -320°F (-196°C) for LNG storage.',
    keywords: ['9% nickel', '9 nickel', 'cryogenic', 'LNG', 'A353', 'A553', 'A522', '-320°F', '-196°C', 'impact tested'],
    url: '/metallurgy',
    section: 'metallurgy-9-nickel'
  },
  {
    id: 'metallurgy-aluminum',
    title: 'Aluminum Alloys',
    category: 'Metallurgy',
    description: 'ASTM B209 5083, 5086, 6061, 5052 — high thermal conductivity, clean oxide layer before welding.',
    keywords: ['aluminum', '5083', '5086', '6061', '5052', 'B209', 'thermal conductivity', 'oxide layer', 'lack of fusion'],
    url: '/metallurgy',
    section: 'metallurgy-aluminum'
  },
  {
    id: 'metallurgy-preheat',
    title: 'Preheat Guidance',
    category: 'Metallurgy',
    description: 'Preheat reduces cooling rate to prevent hydrogen-induced cracking. Based on material grade, thickness, and carbon equivalent.',
    keywords: ['preheat', 'interpass temperature', 'cooling rate', 'hydrogen cracking', 'carbon equivalent'],
    url: '/metallurgy',
    section: 'metallurgy-preheat'
  },
  {
    id: 'metallurgy-pwht',
    title: 'Post-Weld Heat Treatment (PWHT)',
    category: 'Metallurgy',
    description: 'Relieves residual stresses and improves toughness. Required for many Cr-Mo low-alloy steels.',
    keywords: ['PWHT', 'post weld heat treatment', 'residual stress', 'toughness', 'stress relief'],
    url: '/metallurgy',
    section: 'metallurgy-pwht'
  },
  {
    id: 'metallurgy-carbon-equivalent',
    title: 'Carbon Equivalent (CE) Formula',
    category: 'Metallurgy',
    description: 'CE = C + (Mn + Si)/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15 — higher CE means greater hardenability and cracking risk.',
    keywords: ['carbon equivalent', 'CE', 'formula', 'hardenability', 'cracking risk', 'calculator'],
    url: '/metallurgy',
    section: 'metallurgy-carbon-equivalent'
  },

  // Calculators
  {
    id: 'calc-carbon-equivalent',
    title: 'Carbon Equivalent Calculator',
    category: 'Calculators',
    description: 'Estimates hardenability and cracking risk for carbon and low-alloy steels using CE formula.',
    keywords: ['calculator', 'carbon equivalent', 'CE', 'hardenability', 'cracking risk', 'steel'],
    url: '/calculators',
    section: 'calc-carbon-equivalent'
  },
  {
    id: 'calc-heat-input',
    title: 'Heat Input Calculator',
    category: 'Calculators',
    description: 'Calculates heat input from voltage, current, and travel speed (kJ/mm and kJ/in).',
    keywords: ['calculator', 'heat input', 'voltage', 'current', 'travel speed', 'kJ/mm', 'kJ/in'],
    url: '/calculators',
    section: 'calc-heat-input'
  },
  {
    id: 'calc-preheat',
    title: 'Preheat Temperature Calculator',
    category: 'Calculators',
    description: 'Estimates recommended preheat temperature for carbon and low-alloy steels based on CE and thickness.',
    keywords: ['calculator', 'preheat', 'temperature', 'carbon equivalent', 'thickness'],
    url: '/calculators',
    section: 'calc-preheat'
  },
  {
    id: 'calc-weld-volume',
    title: 'Weld Volume & Weight Calculator',
    category: 'Calculators',
    description: 'Estimates weld metal volume and filler weight for fillet and butt joint types.',
    keywords: ['calculator', 'weld volume', 'weld weight', 'filler weight', 'fillet', 'butt joint', 'joint type'],
    url: '/calculators',
    section: 'calc-weld-volume'
  },

  // Certification
  {
    id: 'cert-cwi',
    title: 'AWS Certified Welding Inspector (CWI)',
    category: 'Certification',
    description: 'Part A (fundamentals), Part B (practical), Part C (code book navigation AWS D1.1).',
    keywords: ['CWI', 'certified welding inspector', 'AWS', 'Part A', 'Part B', 'Part C', 'D1.1', 'B5.1'],
    url: '/certification',
    section: 'cert-cwi'
  },
  {
    id: 'cert-api-1104',
    title: 'API 1104 Pipeline Welding Inspector',
    category: 'Certification',
    description: 'WPS/PQR and welder qualification for pipeline construction, radiographic acceptance, hydrostatic testing.',
    keywords: ['API 1104', 'pipeline', 'inspector', 'radiographic', 'hydrostatic testing', 'tie-ins'],
    url: '/certification',
    section: 'cert-api-1104'
  },
  {
    id: 'cert-asme-ix',
    title: 'ASME Section IX Welder/WPS Qualification',
    category: 'Certification',
    description: 'Procedure and performance qualification under ASME BPVC. P-Numbers, F-Numbers, A-Numbers, essential variables.',
    keywords: ['ASME Section IX', 'welder qualification', 'WPS qualification', 'PQR', 'essential variables', 'QW-250'],
    url: '/certification',
    section: 'cert-asme-ix'
  },

  // Key Technical Terms
  {
    id: 'term-wps',
    title: 'WPS — Welding Procedure Specification',
    category: 'Technical Terms',
    description: 'Document specifying welding parameters and variables for production welding.',
    keywords: ['WPS', 'welding procedure specification', 'essential variables', 'supplementary variables', 'nonessential variables', 'qualified'],
    url: '/asme',
    section: 'term-wps'
  },
  {
    id: 'term-pqr',
    title: 'PQR — Procedure Qualification Record',
    category: 'Technical Terms',
    description: 'Record of actual test parameters used to qualify a WPS.',
    keywords: ['PQR', 'procedure qualification record', 'test coupon', 'tensile', 'bend', 'impact'],
    url: '/asme',
    section: 'term-pqr'
  },
  {
    id: 'term-p-number',
    title: 'P-Number (Base Metal Grouping)',
    category: 'Technical Terms',
    description: 'ASME Section IX grouping of base metals with similar welding characteristics.',
    keywords: ['P-Number', 'P Number', 'base metal', 'grouping', 'similar welding characteristics'],
    url: '/asme',
    section: 'term-p-number'
  },
  {
    id: 'term-f-number',
    title: 'F-Number (Filler Metal Grouping)',
    category: 'Technical Terms',
    description: 'ASME Section IX grouping of filler metals based on usability characteristics.',
    keywords: ['F-Number', 'F Number', 'filler metal', 'grouping', 'usability characteristics'],
    url: '/asme',
    section: 'term-f-number'
  },
  {
    id: 'term-a-number',
    title: 'A-Number (Filler Metal Analysis)',
    category: 'Technical Terms',
    description: 'ASME Section IX classification of weld metal chemical composition for procedure qualification.',
    keywords: ['A-Number', 'A Number', 'weld metal', 'chemical composition', 'analysis'],
    url: '/asme',
    section: 'term-a-number'
  },
  {
    id: 'term-essential-variable',
    title: 'Essential Variable',
    category: 'Technical Terms',
    description: 'WPS variable that, when changed, requires requalification of the welding procedure.',
    keywords: ['essential variable', 'requalification', 'WPS change', 'QW-250'],
    url: '/asme',
    section: 'term-essential-variable'
  },
  {
    id: 'term-heat-input',
    title: 'Heat Input',
    category: 'Technical Terms',
    description: 'Energy transferred per unit length of weld (kJ/mm). Affects microstructure, mechanical properties, and distortion.',
    keywords: ['heat input', 'kJ/mm', 'kJ/in', 'microstructure', 'mechanical properties', 'distortion', 'cooling rate'],
    url: '/calculators',
    section: 'term-heat-input'
  },
  {
    id: 'term-interpass',
    title: 'Interpass Temperature',
    category: 'Technical Terms',
    description: 'Maximum temperature of deposited weld metal before next pass is started.',
    keywords: ['interpass temperature', 'maximum temperature', 'next pass', 'cooling rate', 'stainless steel'],
    url: '/metallurgy',
    section: 'term-interpass'
  },
  {
    id: 'term-sensitization',
    title: 'Sensitization (Stainless Steel)',
    category: 'Technical Terms',
    description: 'Chromium carbide precipitation at grain boundaries (800-1600°F) reducing corrosion resistance.',
    keywords: ['sensitization', 'chromium carbide', 'grain boundaries', 'corrosion resistance', '800-1600°F', 'stainless steel'],
    url: '/metallurgy',
    section: 'term-sensitization'
  },
  {
    id: 'term-hydrogen-cracking',
    title: 'Hydrogen-Induced Cracking (HIC)',
    category: 'Technical Terms',
    description: 'Cold cracking caused by hydrogen diffusion in susceptible microstructures under restraint.',
    keywords: ['hydrogen cracking', 'HIC', 'cold cracking', 'diffusible hydrogen', 'preheat', 'PWHT'],
    url: '/metallurgy',
    section: 'term-hydrogen-cracking'
  },
  {
    id: 'term-acceptance-criteria',
    title: 'NDT Acceptance Criteria',
    category: 'Technical Terms',
    description: 'Code-defined limits for indication size, type, and location determining weld acceptability.',
    keywords: ['acceptance criteria', 'NDT', 'indication', 'reject', 'accept', 'ASME UW-52', 'AWS D1.1 Table 6.1'],
    url: '/ndt',
    section: 'term-acceptance-criteria'
  },
];

export const categories = [
  'All',
  'ASME Codes',
  'AWS Codes',
  'NDT Inspection',
  'Metallurgy',
  'Calculators',
  'Certification',
  'Technical Terms',
];

export function searchIndexByQuery(query, categoryFilter = 'All') {
  const q = query.toLowerCase().trim();
  if (!q) return searchIndex.filter(item => categoryFilter === 'All' || item.category === categoryFilter);

  return searchIndex.filter(item => {
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;

    // Support prefix matching (3-4 letters) and fuzzy matching
    const matchesQuery = item.title.toLowerCase().includes(q) ||
                         item.description.toLowerCase().includes(q) ||
                         item.keywords.some(k => k.toLowerCase().includes(q)) ||
                         // Prefix matching for short queries (3+ chars)
                         (q.length >= 3 && (
                           item.title.toLowerCase().startsWith(q) ||
                           item.keywords.some(k => k.toLowerCase().startsWith(q))
                         )) ||
                         // Word boundary matching
                         item.keywords.some(k => k.toLowerCase().split(/\s+/).some(w => w.startsWith(q)));

    return matchesCategory && matchesQuery;
  });
}