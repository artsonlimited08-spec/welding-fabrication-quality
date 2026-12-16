import { BookOpen, FileText, ChevronRight } from 'lucide-react'

const CODES = [
  {
    id: 'asme-section-ix',
    title: 'ASME Section IX',
    summary: 'Welding, Brazing, and Fusing Qualifications — WPS/PQR and welder qualification requirements.',
    items: [
      'QW numbers for base metals (P-Numbers) and filler metals (F-Numbers)',
      'Welding procedure specification (WPS) essential, supplementary, and nonessential variables',
      'Procedure qualification record (PQR) requirements',
      'Welder and welding operator qualification tests',
    ],
  },
  {
    id: 'asme-section-viii-div1',
    title: 'ASME Section VIII, Div. 1',
    summary: 'Rules for construction of pressure vessels — design, materials, fabrication, examination, and testing.',
    items: [
      'Design by rule and design by analysis',
      'Material allowable stresses (Section II, Part D)',
      'NDT requirements (RT, UT, MT, PT, VT)',
      'Hydrostatic and pneumatic testing',
    ],
  },
  {
    id: 'asme-b31-1',
    title: 'ASME B31.1',
    summary: 'Power Piping — requirements for power plant piping systems.',
    items: [
      'Design conditions, allowable stresses, and corrosion allowance',
      'Welding requirements and welder qualification',
      'Examination and testing requirements',
    ],
  },
  {
    id: 'asme-b31-3',
    title: 'ASME B31.3',
    summary: 'Process Piping — requirements for chemical, petroleum, and refinery piping.',
    items: [
      'Fluid service categories (Category D, Normal, High Purity)',
      'Welding, examination, and inspection requirements',
      'Pressure testing and leak testing',
    ],
  },
  {
    id: 'asme-b31-8',
    title: 'ASME B31.8',
    summary: 'Gas Transmission and Distribution Piping Systems.',
    items: [
      'Design factors, class locations, and allowable stresses',
      'Welding procedures and welder qualification',
      'Pressure testing requirements',
    ],
  },
  {
    id: 'aws-d1-1',
    title: 'AWS D1.1',
    summary: 'Structural Welding Code — Steel. Requirements for welding steel structures.',
    items: [
      'Prequalified welding procedures (WPS)',
      'Welder qualification and welder certification',
      'Inspection and acceptance criteria',
    ],
  },
]

const QUICK_LINKS = [
  { label: 'WPS Template', href: '#' },
  { label: 'PQR Form', href: '#' },
  { label: 'P-Number Table', href: '#' },
  { label: 'F-Number Table', href: '#' },
  { label: 'A-Number Table', href: '#' },
]

export default function ASME() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">ASME Codes &amp; Standards</h1>
      </div>
      <p className="text-slate-600 mb-8">
        Quick-reference guide to the most commonly used ASME and AWS codes for pressure vessels, piping,
        and structural welding. Each code entry links to its core qualification and inspection requirements.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CODES.map((code) => (
          <div key={code.id} id={code.id} className="card">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              {code.title}
            </h3>
            <p className="text-sm text-slate-600 mb-4">{code.summary}</p>
            <ul className="space-y-2 mb-4">
              {code.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <ChevronRight className="w-3 h-3 text-blue-600 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 card">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          Quick Reference Tables
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {QUICK_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="block px-4 py-3 bg-slate-50 rounded-lg text-sm text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-900">
        <strong>Disclaimer:</strong> Summaries are for reference only. Always consult the current edition
        of the governing code and your company&rsquo;s quality manual for design and fabrication decisions.
      </div>
    </div>
  )
}
