import { Wrench, FileCheck, AlertTriangle } from 'lucide-react'

const METHODS = [
  {
    id: 'ndt-rt',
    title: 'Radiographic Testing (RT)',
    abbr: 'RT',
    principle: 'Uses X-rays or gamma rays to produce an image of the internal structure of a weld. Discontinuities absorb radiation differently, appearing as darker areas on the film or detector.',
    standards: 'ASME Section V Article 2; ASME Section VIII Div. 1 UW-51; AWS D1.1',
    acceptance: 'Indications are compared against code-referenced acceptance standards (e.g., ASME Section VIII UW-52, AWS D1.1 Table 6.1).',
    bestFor: 'Volumetric detection of internal discontinuities such as porosity, slag inclusions, and lack of fusion in butt welds.',
  },
  {
    id: 'ndt-ut',
    title: 'Ultrasonic Testing (UT)',
    abbr: 'UT',
    principle: 'High-frequency sound waves are introduced into the material. Reflections from discontinuities or geometry changes are displayed on a screen.',
    standards: 'ASME Section V Article 4; ASME Section VIII Div. 1 UW-53; AWS D1.1',
    acceptance: 'Indications evaluated by amplitude, distance, and compare to code acceptance levels (e.g., ASME Section VIII UW-54).',
    bestFor: 'Volumetric detection of internal and subsurface flaws; also used for thickness measurement.',
  },
  {
    id: 'ndt-mt',
    title: 'Magnetic Particle Testing (MT)',
    abbr: 'MT',
    principle: 'The part is magnetized and ferrous particles are applied. Discontinuities near the surface disturb the magnetic field, causing particles to collect at the flaw.',
    standards: 'ASME Section V Article 7; ASME Section VIII Div. 1 UW-54; AWS D1.1',
    acceptance: 'Any relevant linear indication is typically unacceptable; rounded indications evaluated by size and spacing.',
    bestFor: 'Surface and near-surface discontinuities in ferromagnetic materials — cracks, seams, laps.',
  },
  {
    id: 'ndt-pt',
    title: 'Liquid Penetrant Testing (PT)',
    abbr: 'PT',
    principle: 'A visible or fluorescent penetrant is applied to the surface, drawn into surface-breaking defects by capillary action, then revealed with a developer.',
    standards: 'ASME Section V Article 6; ASME Section VIII Div. 1 UW-54; AWS D1.1',
    acceptance: 'Surface-breaking relevant indications are typically unacceptable.',
    bestFor: 'Surface-breaking discontinuities on non-porous materials — cracks, porosity open to surface.',
  },
  {
    id: 'ndt-vt',
    title: 'Visual Testing (VT)',
    abbr: 'VT',
    principle: 'Direct visual examination of the weld surface, often with magnification, lighting, gauges, and borescopes.',
    standards: 'ASME Section V Article 9; ASME Section VIII Div. 1 UW-54; AWS D1.1',
    acceptance: 'Undercut, overlap, porosity, and concavity limits per code tables and drawing requirements.',
    bestFor: 'Surface condition, weld profile, alignment, cleanliness, and workmanship verification.',
  },
]

export default function NDT() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Wrench className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">NDT Inspection</h1>
      </div>
      <p className="text-slate-600 mb-8">
        Non-destructive testing methods, applicable standards, and acceptance criteria used in weld
        inspection. Reference for engineers, inspectors, and fabricators performing quality verification.
      </p>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
        {METHODS.map((method) => (
          <div key={method.id} id={method.id} className="card">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  {method.title}
                  <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{method.abbr}</span>
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-3"><strong className="text-slate-700">Principle:</strong> {method.principle}</p>
            <p className="text-sm text-slate-600 mb-3"><strong className="text-slate-700">Standards:</strong> {method.standards}</p>
            <p className="text-sm text-slate-600 mb-3"><strong className="text-slate-700">Acceptance:</strong> {method.acceptance}</p>
            <p className="text-sm text-slate-600"><strong className="text-slate-700">Best for:</strong> {method.bestFor}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 card">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-blue-600" />
          Inspection Checklist
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> WPS/PQR available and current
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Welder qualification verified
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Preheat and interpass temperatures recorded
            </li>
          </ul>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Filler material traceability confirmed
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> NDT method and acceptance criteria selected
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Post-weld heat treatment documented
            </li>
          </ul>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Visual inspection completed
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> NDT reports reviewed and signed
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-600">
              <span className="text-slate-300">☐</span> Nonconformances documented
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
