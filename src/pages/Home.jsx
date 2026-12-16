import { Link } from 'react-router-dom'
import { Shield, BookOpen, Wrench, FlaskConical, GraduationCap, Waves } from 'lucide-react'

const FEATURES = [
  {
    title: 'ASME Codes',
    description: 'ASME Section IX, B31.1, B31.3, B31.8 and other pressure piping & boiler codes. Quick-reference tables for WPS, PQR, and welder qualification.',
    icon: BookOpen,
    path: '/asme',
  },
  {
    title: 'NDT Inspection',
    description: 'Radiographic, ultrasonic, magnetic particle, liquid penetrant, and visual examination methods with acceptance criteria.',
    icon: Wrench,
    path: '/ndt',
  },
  {
    title: 'Metallurgy',
    description: 'Material specifications, carbon equivalency, heat treatment, preheat & interpass temperature guidance for carbon, alloy, and stainless steels.',
    icon: FlaskConical,
    path: '/metallurgy',
  },
  {
    title: 'Fabrication Calculators',
    description: 'Heat input, preheat temperature, carbon equivalent, weld volume & weight, and pipe wall thickness calculators for shop and field use.',
    icon: Waves,
    path: '/calculators',
  },
  {
    title: 'Certification Prep',
    description: 'CWI, API 1104, and ASME certification exam prep with practice questions, study guides, and key code references.',
    icon: GraduationCap,
    path: '/certification',
  },
]

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 bg-slate-50/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
            Welding Fabrication Quality
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
            A single technical reference for engineers, inspectors, and fabricators who need reliable
            answers fast. ASME codes, NDT inspection, metallurgy, fabrication calculators, and certification
            prep — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/asme" className="btn-primary">
              Explore ASME Codes
            </Link>
            <Link to="/calculators" className="btn-outline">
              Fabrication Calculators
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <Link
                key={feature.title}
                to={feature.path}
                className="card group"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </Link>
            )
          })}
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 bg-slate-50 rounded-xl p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">What you&rsquo;ll find</h2>
          <ul className="space-y-3 text-sm text-slate-600 max-w-md mx-auto">
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> Welding Procedure Specifications (WPS) and Qualification Records (PQR)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> Material specifications, including 9% nickel steel and low-temperature service
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> NDT inspection requirements and acceptance criteria
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> Code compliance — ASME, AWS, and IS standards
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> Inspection checklists and quality documentation
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✓</span> Material traceability requirements
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
